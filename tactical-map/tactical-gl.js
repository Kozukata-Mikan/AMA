/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,Kc=1,tf=2;var ls=1,ef=2,js=3,ki=0,xn=1,Ue=2,cs=0,Ks=1,jr=2,$c=3,Qc=4,Ga=5;var hs=100,nf=101,sf=102,rf=103,of=104,af=200,Ha=201,lf=202,cf=203,th=204,Kr=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,yf=214,sa=0,ra=1,oa=2,Bs=3,aa=4,la=5,ca=6,ha=7,Wa=0,_f=1,vf=2,ii=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var lh=300,us=301,$s=302,Xa=303,qa=304,Ii=1e3,ti=1001,ua=1002,on=1003,Mf=1004;var $r=1005;var We=1006,Ya=1007;var yn=1008;var Sn=1009,ch=1010,hh=1011,Qs=1012,Za=1013,Jn=1014,Bn=1015,jn=1016,Ja=1017,ja=1018,fs=1020,uh=35902,fh=35899,dh=1021,ph=1022,Kn=1023,mi=1026,_i=1027,zi=1028,Ka=1029,Vi=1030,$a=1031;var Qa=1033,Qr=33776,to=33777,eo=33778,no=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,io=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,yl=37816,_l=37817,vl=37818,Ml=37819,bl=37820,Sl=37821,wl=36492,Tl=36494,Al=36495,El=36283,Cl=36284,so=36285,Rl=36286;var xr=2300,fa=2301,na=2302,zc=2303,Vc=2400,Gc=2401,Hc=2402;var bf=3200;var ro=0,Sf=1,vi="",Pn="srgb",yr="srgb-linear",_r="linear",Pe="srgb";var ia=7680;var wf=519,Tf=512,Af=513,Ef=514,mh=515,Cf=516,Rf=517,gh=518,xh=519,Pf=35044,wn=35048;var yh="300 es",On=2e3,ks=2001;function tm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function em(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){let n=vr("canvas");return n.style.display="block",n}var xu={},zs=null;function _h(...n){let t="THREE."+n.shift();zs?zs("log",t,...n):console.log(t,...n)}function Lf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=Lf(n);let t="THREE."+n.shift();if(zs)zs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=Lf(n);let t="THREE."+n.shift();if(zs)zs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fr(...n){let t=n.join(" ");t in xu||(xu[t]=!0,oe(...n))}function Df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nf={[sa]:sa,[oa]:ca,[aa]:aa,[Bs]:la,[ra]:ra,[ca]:oa,[ha]:ha,[la]:Bs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,dr=Math.PI/180,Vs=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function vh(n,t){return(n%t+t)%t}function nm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function im(n,t,e){return n!==t?(e-n)/(t-n):0}function pr(n,t,e){return(1-e)*n+e*t}function sm(n,t,e,i){return pr(n,t,1-Math.exp(-e*i))}function rm(n,t=1){return t-Math.abs(vh(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function am(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cm(n,t){return n+Math.random()*(t-n)}function hm(n){return n*(.5-Math.random())}function um(n){n!==void 0&&(yu=n);let t=yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(n){return n*dr}function dm(n){return n*Vs}function pm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function mm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(n,t){if(t.constructor===Float32Array)return n;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ff(n,t){if(t.constructor===Float32Array)return n;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Mi={DEG2RAD:dr,RAD2DEG:Vs,generateUUID:ds,clamp:_e,euclideanModulo:vh,mapLinear:nm,inverseLerp:im,lerp:pr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:fm,radToDeg:dm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:Mh,setQuaternionFromProperEuler:gm,normalize:Ff,denormalize:Uf},Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*S;g<0&&(f=-f,d=-d,p=-p,S=-S,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+S*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+S*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new V,_u=new cn,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],S=s[0],g=s[3],m=s[6],v=s[1],M=s[4],x=s[7],_=s[2],w=s[5],y=s[8];return r[0]=o*S+a*v+l*_,r[3]=o*g+a*M+l*w,r[6]=o*m+a*x+l*y,r[1]=c*S+h*v+u*_,r[4]=c*g+h*M+u*w,r[7]=c*m+h*x+u*y,r[2]=f*S+d*v+p*_,r[5]=f*g+d*M+p*w,r[8]=f*m+d*x+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=u*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=f*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new fe,vu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:t,whitePoint:i,transfer:_r,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var Se=xm();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=vr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var _m=0,_c=new V,Mn=class n extends qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=We,o=yn,a=Kn,l=Sn,c=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ds(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=lh;Mn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],S=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,_=(m+1)/2,w=(h+f)/4,y=(u+S)/4,b=(p+g)/4;return M>x&&M>_?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=y/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=b/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=y/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-S)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mr=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,S,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,S,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-S*c,e[9]=-a*l,e[2]=S-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,S=c*u;e[0]=f+S*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=S+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,S=c*u;e[0]=f-S*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,S=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+S,e[1]=l*u,e[5]=S*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=S-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-S*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+S,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,Mm)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ti.crossVectors(i,Cn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ti.crossVectors(i,Cn)),Ti.normalize(),Io.crossVectors(Cn,Ti),s[0]=Ti.x,s[4]=Io.x,s[8]=Cn.x,s[1]=Ti.y,s[5]=Io.y,s[9]=Cn.y,s[2]=Ti.z,s[6]=Io.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],S=i[6],g=i[10],m=i[14],v=i[3],M=i[7],x=i[11],_=i[15],w=s[0],y=s[4],b=s[8],E=s[12],T=s[1],R=s[5],P=s[9],I=s[13],A=s[2],L=s[6],B=s[10],U=s[14],F=s[3],k=s[7],G=s[11],W=s[15];return r[0]=o*w+a*T+l*A+c*F,r[4]=o*y+a*R+l*L+c*k,r[8]=o*b+a*P+l*B+c*G,r[12]=o*E+a*I+l*U+c*W,r[1]=h*w+u*T+f*A+d*F,r[5]=h*y+u*R+f*L+d*k,r[9]=h*b+u*P+f*B+d*G,r[13]=h*E+u*I+f*U+d*W,r[2]=p*w+S*T+g*A+m*F,r[6]=p*y+S*R+g*L+m*k,r[10]=p*b+S*P+g*B+m*G,r[14]=p*E+S*I+g*U+m*W,r[3]=v*w+M*T+x*A+_*F,r[7]=v*y+M*R+x*L+_*k,r[11]=v*b+M*P+x*B+_*G,r[15]=v*E+M*I+x*U+_*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],S=t[7],g=t[11],m=t[15],v=l*d-c*f,M=a*d-c*u,x=a*f-l*u,_=o*d-c*h,w=o*f-l*h,y=o*u-a*h;return e*(S*v-g*M+m*x)-i*(p*v-g*_+m*w)+s*(p*M-S*_+m*y)-r*(p*x-S*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],S=t[13],g=t[14],m=t[15],v=e*a-i*o,M=e*l-s*o,x=e*c-r*o,_=i*l-s*a,w=i*c-r*a,y=s*c-r*l,b=h*S-u*p,E=h*g-f*p,T=h*m-d*p,R=u*g-f*S,P=u*m-d*S,I=f*m-d*g,A=v*I-M*P+x*R+_*T-w*E+y*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=(a*I-l*P+c*R)*L,t[1]=(s*P-i*I-r*R)*L,t[2]=(S*y-g*w+m*_)*L,t[3]=(f*w-u*y-d*_)*L,t[4]=(l*T-o*I-c*E)*L,t[5]=(e*I-s*T+r*E)*L,t[6]=(g*x-p*y-m*M)*L,t[7]=(h*y-f*x+d*M)*L,t[8]=(o*P-a*T+c*b)*L,t[9]=(i*T-e*P-r*b)*L,t[10]=(p*w-S*x+m*v)*L,t[11]=(u*x-h*w-d*v)*L,t[12]=(a*E-o*R-l*b)*L,t[13]=(e*R-i*E+s*b)*L,t[14]=(S*M-p*_-g*v)*L,t[15]=(h*_-u*M+f*v)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,S=o*h,g=o*u,m=a*u,v=l*c,M=l*h,x=l*u,_=i.x,w=i.y,y=i.z;return s[0]=(1-(S+m))*_,s[1]=(d+x)*_,s[2]=(p-M)*_,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+M)*y,s[9]=(g-v)*y,s[10]=(1-(f+S))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,S;if(l)p=r/(o-r),S=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ks)p=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=On,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,S;if(l)p=1/(o-r),S=o/(o-r);else if(a===On)p=-2/(o-r),S=-(o+r)/(o-r);else if(a===ks)p=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new V,Gn=new ce,vm=new V(0,0,0),Mm=new V(1,1,1),Ti=new V,Io=new V,Cn=new V,bu=new ce,Su=new cn,ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,wu=new V,Ts=new cn,ci=new ce,Lo=new V,sr=new V,Sm=new V,wm=new cn,Tu=new V(1,0,0),Au=new V(0,1,0),Eu=new V(0,0,1),Cu={type:"added"},Tm={type:"removed"},As={type:"childadded",child:null},vc={type:"childremoved",child:null},Ke=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new ei,i=new cn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new fe}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lo.copy(t):Lo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(sr,Lo,this.up):ci.lookAt(Lo,sr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ci),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),As.child=t,this.dispatchEvent(As),As.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new V(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,i),m=this._getHandJoint(c,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=vh(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let i=Of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return Se.workingToColorSpace(fn.copy(this),t),Math.round(_e(fn.r*255,0,255))*65536+Math.round(_e(fn.g*255,0,255))*256+Math.round(_e(fn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Pn){Se.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Do);let i=pr(Ai.h,Do.h,e),s=pr(Ai.s,Do.s,e),r=pr(Ai.l,Do.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Vt;Vt.NAMES=Of;var Sr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new V,hi=new V,bc=new V,ui=new V,Es=new V,Cs=new V,Ru=new V,Sc=new V,wc=new V,Tc=new V,Ac=new De,Ec=new De,Cc=new De,Pi=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),hi.subVectors(i,e),bc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(hi),l=Hn.dot(bc),c=hi.dot(hi),h=hi.dot(bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ac.setScalar(0),Ec.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,i),Cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),hi.subVectors(t,e),Hn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,i),Cs.subVectors(r,i),Sc.subVectors(t,i);let l=Es.dot(Sc),c=Cs.dot(Sc);if(l<=0&&c<=0)return e.copy(i);wc.subVectors(t,s);let h=Es.dot(wc),u=Cs.dot(wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Es,o);Tc.subVectors(t,r);let d=Es.dot(Tc),p=Cs.dot(Tc);if(p>=0&&d<=p)return e.copy(r);let S=d*c-l*p;if(S<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Cs,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Ru.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ru,a);let m=1/(g+S+f);return o=S*m,a=f*m,e.copy(i).addScaledVector(Es,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Uo.subVectors(this.max,rr),Rs.subVectors(t.a,rr),Ps.subVectors(t.b,rr),Is.subVectors(t.c,rr),Ei.subVectors(Ps,Rs),Ci.subVectors(Is,Ps),ji.subVectors(Rs,Is);let e=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!Rc(e,Rs,Ps,Is,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,Rs,Ps,Is,Uo))?!1:(Fo.crossVectors(Ei,Ci),e=[Fo.x,Fo.y,Fo.z],Rc(e,Rs,Ps,Is,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,No=new bn,Rs=new V,Ps=new V,Is=new V,Ei=new V,Ci=new V,ji=new V,rr=new V,Uo=new V,Fo=new V,Ki=new V;function Rc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ki.fromArray(n,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new V,Oo=new Bt,Em=0,Ye=class extends qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.array)}};var wr=class extends Ye{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Tr=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cm=new bn,or=new V,Pc=new V,an=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Pc)),this.expandByPoint(or.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Fn=new ce,Ic=new Ke,Ls=new V,Rn=new bn,ar=new bn,sn=new V,Te=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Rn.min,ar.min),Rn.expandByPoint(sn),sn.addVectors(Rn.max,ar.max),Rn.expandByPoint(sn)):(Rn.expandByPoint(ar.min),Rn.expandByPoint(ar.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),sn.add(Ls)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new V,l[E]=new V;let h=new V,u=new V,f=new V,d=new Bt,p=new Bt,S=new Bt,g=new V,m=new V;function v(E,T,R){c[E]=c[T]=c[R]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),S.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),S.sub(d);let P=1/(p.x*S.y-S.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-S.x).multiplyScalar(P),a[E].add(g),a[T].add(g),a[R].add(g),l[E].add(m),l[T].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let R=M[E],P=R.start,I=R.count;for(let A=P,L=P+I;A<L;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new V,_=new V,w=new V,y=new V;function b(E){w.fromBufferAttribute(s,E),y.copy(w);let T=a[E];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),_.crossVectors(y,T);let P=_.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,P)}for(let E=0,T=i.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new V,Pm=new V,Im=new fe,In=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lc.subVectors(i,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lm=0,ni=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Ks,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=Kr,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new In().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new V,Dc=new V,Bo=new V,ko=new V,ns=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dc.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=ko.dot(this.direction),l=-ko.dot(Bo),c=ko.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dc).addScaledVector(Bo,f),d}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,S=e.y-o.y,g=e.z-o.z,m=i.x-o.x,v=i.y-o.y,M=i.z-o.z,x=Math.abs(l),_=Math.abs(c),w=Math.abs(h),y,b,E,T,R,P,I,A,L,B,U,F;if(x>=_&&x>=w?(E=l,P=u,L=p,F=m,l>=0?(y=c,b=h,T=f,R=d,I=S,A=g,B=v,U=M):(y=h,b=c,T=d,R=f,I=g,A=S,B=M,U=v)):_>=w?(E=c,P=f,L=S,F=v,c>=0?(y=h,b=l,T=d,R=u,I=g,A=p,B=M,U=m):(y=l,b=h,T=u,R=d,I=p,A=g,B=m,U=M)):(E=h,P=d,L=g,F=M,h>=0?(y=l,b=c,T=u,R=f,I=p,A=S,B=m,U=v):(y=c,b=l,T=f,R=u,I=S,A=p,B=v,U=m)),E===0)return null;let k=y/E,G=b/E,W=1/E,H=T-k*P,J=R-G*P,z=I-k*L,Z=A-G*L,et=B-k*F,At=U-G*F,St=et*Z-At*z,Nt=H*At-J*et,jt=z*J-Z*H;if(s){if(St<0||Nt<0||jt<0)return null}else if((St<0||Nt<0||jt<0)&&(St>0||Nt>0||jt>0))return null;let Lt=St+Nt+jt;if(Lt===0)return null;let _t=W*(St*P+Nt*L+jt*F);return(Lt>0?_t<0:_t>0)?null:this.at(_t/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pu=new ce,$i=new ns,zo=new an,Iu=new V,Vo=new V,Go=new V,Ho=new V,Nc=new V,Wo=new V,Lu=new V,Xo=new V,Be=class extends Ke{constructor(t=new Te,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Nc.fromBufferAttribute(u,t),o?Wo.addScaledVector(Nc,h):Wo.addScaledVector(Nc.sub(e),h))}e.add(Wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(zo.containsPoint($i.origin)===!1&&($i.intersectSphere(zo,Iu)===null||$i.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,S=f.length;p<S;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,_=M;x<_;x+=3){let w=a.getX(x),y=a.getX(x+1),b=a.getX(x+2);s=qo(this,m,t,i,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let g=p,m=S;g<m;g+=3){let v=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=qo(this,o,t,i,c,h,u,v,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,S=f.length;p<S;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,_=M;x<_;x+=3){let w=x,y=x+1,b=x+2;s=qo(this,m,t,i,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=p,m=S;g<m;g+=3){let v=g,M=g+1,x=g+2;s=qo(this,o,t,i,c,h,u,v,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dm(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Vo),n.getVertexPosition(l,Go),n.getVertexPosition(c,Ho);let h=Dm(n,t,e,i,Vo,Go,Ho,Lu);if(h){let u=new V;Pi.getBarycoord(Lu,Vo,Go,Ho,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,u,new Bt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,u,new Bt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Pi.getNormal(Vo,Go,Ho,f.normal),h.face=f,h.barycoord=u}return h}var Yn=class extends Mn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ce,Du=new ce,Yo=[],Nu=new bn,Nm=new ce,lr=new Be,cr=new an,gi=class extends Be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),Nu.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),cr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Du.multiplyMatrices(i,Ds),lr.matrixWorld=Du,lr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(s*this.count),s,this.count,zi,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new an,Um=new Bt(.5,.5),Zo=new V,dn=class{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,o=new In){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],S=r[9],g=r[10],m=r[11],v=r[12],M=r[13],x=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,m-p,_-v).normalize(),s[1].setComponents(c+o,d+h,m+p,_+v).normalize(),s[2].setComponents(c+a,d+u,m+S,_+M).normalize(),s[3].setComponents(c-a,d-u,m-S,_-M).normalize(),i)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,d-f,m-g,_-x).normalize();else if(s[4].setComponents(c-l,d-f,m-g,_-x).normalize(),e===On)s[5].setComponents(c+l,d+f,m+g,_+x).normalize();else if(e===ks)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Um.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new ce,ga=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dn),i[s].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new dn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xi=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xa=new V,ya=new V,Fu=new ce,hr=new ns,Jo=new an,Uc=new V,Ou=new V,_a=class extends Ke{constructor(t=new Te,e=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xa.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xa.distanceTo(ya);t.setAttribute("lineDistance",new ae(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;Fu.copy(s).invert(),hr.copy(t.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let S=d,g=p-1;S<g;S+=c){let m=h.getX(S),v=h.getX(S+1),M=jo(this,t,hr,l,m,v,S);M&&e.push(M)}if(this.isLineLoop){let S=h.getX(p-1),g=h.getX(d),m=jo(this,t,hr,l,S,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let S=d,g=p-1;S<g;S+=c){let m=jo(this,t,hr,l,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){let S=jo(this,t,hr,l,p-1,d,p-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),ya.fromBufferAttribute(a,r),e.distanceSqToSegment(xa,ya,Uc,Ou)>i)return;Uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uc);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bu=new V,ku=new V,Li=class extends _a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Bu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bu.distanceTo(ku);t.setAttribute("lineDistance",new ae(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Er=class extends Mn{constructor(t=[],e=us,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends Mn{constructor(t,e,i=Jn,s,r,o,a=on,l=on,c,h=mi,u=1){if(h!==mi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends yi{constructor(t,e=Jn,i=us,s,r,o=on,a=on,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(S,g,m,v,M,x,_,w,y,b,E){let T=x/y,R=_/b,P=x/2,I=_/2,A=w/2,L=y+1,B=b+1,U=0,F=0,k=new V;for(let G=0;G<B;G++){let W=G*R-I;for(let H=0;H<L;H++){let J=H*T-P;k[S]=J*v,k[g]=W*M,k[m]=A,c.push(k.x,k.y,k.z),k[S]=0,k[g]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(H/y),u.push(1-G/b),U+=1}}for(let G=0;G<b;G++)for(let W=0;W<y;W++){let H=f+W+L*G,J=f+W+L*(G+1),z=f+(W+1)+L*(G+1),Z=f+(W+1)+L*G;l.push(H,J,Z),l.push(J,z,Z),F+=6}a.addGroup(d,F,E),d+=F,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pr=class n extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var va=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new V,x=new V,_=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],x),d(e[w+2],_),l(M,x,_,v)}function l(v,M,x,_){let w=_+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let E=v.clone().lerp(x,b/w),T=M.clone().lerp(x,b/w),R=w-b;for(let P=0;P<=R;P++)P===0&&b===w?y[b][P]=E:y[b][P]=E.clone().lerp(T,P/R)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let T=Math.floor(E/2);E%2===0?(f(y[b][T+1]),f(y[b+1][T]),f(y[b][T])):(f(y[b][T+1]),f(y[b+1][T+1]),f(y[b+1][T]))}}function c(v){let M=new V;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(v),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let x=g(v)/2/Math.PI+.5,_=m(v)/Math.PI+.5;o.push(x,1-_)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],x=o[v+2],_=o[v+4],w=Math.max(M,x,_),y=Math.min(M,x,_);w>.9&&y<.1&&(M<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let v=new V,M=new V,x=new V,_=new V,w=new Bt,y=new Bt,b=new Bt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),_.copy(v).add(M).add(x).divideScalar(3);let R=g(_);S(w,T+0,v,R),S(y,T+2,M,R),S(b,T+4,x,R)}}function S(v,M,x,_){_<0&&v.x===1&&(o[M]=v.x-1),x.x===0&&x.z===0&&(o[M]=_/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Nn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends Xs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var zu=new V,Vu=new V,Fc=new Sh,Oc=new Sh,Bc=new Sh,ba=class extends Nn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),p<1e-4&&(p=S),g<1e-4&&(g=S),Fc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,S,g),Oc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,S,g),Bc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,S,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Fm(n,t){let e=1-n;return e*e*t}function Om(n,t){return 2*(1-n)*n*t}function Bm(n,t){return n*n*t}function mr(n,t,e,i){return Fm(n,t)+Om(n,e)+Bm(n,i)}function km(n,t){let e=1-n;return e*e*e*t}function zm(n,t){let e=1-n;return 3*e*e*n*t}function Vm(n,t){return 3*(1-n)*n*n*t}function Gm(n,t){return n*n*n*t}function gr(n,t,e,i,s){return km(n,t)+zm(n,e)+Vm(n,i)+Gm(n,s)}var Ir=class extends Nn{constructor(t=new Bt,e=new Bt,i=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends Nn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends Nn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Nn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},is=class extends Nn{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Nn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Gu(a,l.x,c.x,h.x,u.x),Gu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:ba,CubicBezierCurve:Ir,CubicBezierCurve3:Sa,EllipseCurve:Xs,LineCurve:Lr,LineCurve3:wa,QuadraticBezierCurve:is,QuadraticBezierCurve3:Ta,SplineCurve:Dr}),Aa=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Nr=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Lr(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new is(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ir(this.currentPoint.clone(),new Bt(t,e),new Bt(i,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Dr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Xs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ss=class extends Nr{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Nr().fromJSON(s))}return this}};function Hm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Zm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ur(r,o,e,a,l,c,0),o}function Bf(n,t,e,i,s){let r;if(s===r0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Hu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Hu(o/i|0,n[o],n[o+1],r);return r&&qs(r,r.next)&&(Or(r),r=r.next),r}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qs(e,e.next)||ze(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Qm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Xm(n,i,s,r):Wm(n)){t.push(l.i,n.i,c.i),Or(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=qm(rs(n),t),Ur(n,t,e,i,s,r,2)):o===2&&Ym(n,t,e,i,s,r):Ur(rs(n),t,e,i,s,r,1);break}}}function Wm(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ur(s,a,r,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),S=Math.max(a,l,c),g=Math.max(h,u,f),m=Xc(d,p,t,e,i),v=Xc(S,g,t,e,i),M=n.prevZ,x=n.nextZ;for(;M&&M.z>=m&&x&&x.z<=v;){if(M.x>=d&&M.x<=S&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ur(a,h,l,u,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=S&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ur(a,h,l,u,c,f,x.x,x.y)&&ze(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=S&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&ur(a,h,l,u,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=S&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ur(a,h,l,u,c,f,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qs(i,s)&&zf(i,e,e.next,s)&&Fr(i,s)&&Fr(s,i)&&(t.push(i.i,e.i,s.i),Or(e),Or(e.next),e=n=s),e=e.next}while(e!==n);return rs(e)}function Ym(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n0(o,a)){let l=Vf(o,a);o=rs(o,o.next),l=rs(l,l.next),Ur(o,t,e,i,s,r,0),Ur(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Zm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Bf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(e0(c))}s.sort(Jm);for(let r=0;r<s.length;r++)e=jm(s[r],e);return e}function Jm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function jm(n,t){let e=Km(n,t);if(!e)return t;let i=Vf(e,n);return rs(i,i.next),rs(e,e.next)}function Km(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(qs(n,e))return e;do{if(qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&kf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Fr(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$m(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function $m(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function Qm(n,t,e,i){let s=n;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Xc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function e0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function kf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ur(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&kf(n,t,e,i,s,r,o,a)}function n0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!i0(n,t)&&(Fr(n,t)&&Fr(t,n)&&s0(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||qs(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qs(n,t){return n.x===t.x&&n.y===t.y}function zf(n,t,e,i){let s=$o(ze(n,t,e)),r=$o(ze(n,t,i)),o=$o(ze(e,i,n)),a=$o(ze(e,i,t));return!!(s!==r&&o!==a||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||o===0&&Ko(e,n,i)||a===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $o(n){return n>0?1:n<0?-1:0}function i0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fr(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function s0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vf(n,t){let e=qc(n.i,n.x,n.y),i=qc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hu(n,t,e,i){let s=qc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Yc=class{static triangulate(t,e,i=2){return Hm(t,e,i)}},ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wu(t),Xu(i,t);let o=t.length;e.forEach(Wu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xu(i,e[l]);let a=Yc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Br=class n extends Te{constructor(t=new ss([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:o0,M,x=!1,_,w,y,b;if(m){M=m.getSpacedPoints(h),x=!0,f=!1;let K=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(h,K),w=new V,y=new V,b=new V}f||(g=0,d=0,p=0,S=0);let E=a.extractPoints(c),T=E.shape,R=E.holes;if(!ts.isClockWise(T)){T=T.reverse();for(let K=0,bt=R.length;K<bt;K++){let ft=R[K];ts.isClockWise(ft)&&(R[K]=ft.reverse())}}function I(K){let ft=10000000000000001e-36,Pt=K[0];for(let wt=1;wt<=K.length;wt++){let Ft=wt%K.length,Gt=K[Ft],ne=Gt.x-Pt.x,Wt=Gt.y-Pt.y,re=ne*ne+Wt*Wt,$=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Tt=ft*$*$;if(re<=Tt){K.splice(Ft,1),wt--;continue}Pt=Gt}}I(T),R.forEach(I);let A=R.length,L=T;for(let K=0;K<A;K++){let bt=R[K];T=T.concat(bt)}function B(K,bt,ft){return bt||ue("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(bt,ft)}let U=T.length;function F(K,bt,ft){let Pt,wt,Ft,Gt=K.x-bt.x,ne=K.y-bt.y,Wt=ft.x-K.x,re=ft.y-K.y,$=Gt*Gt+ne*ne,Tt=Gt*re-ne*Wt;if(Math.abs(Tt)>Number.EPSILON){let xt=Math.sqrt($),it=Math.sqrt(Wt*Wt+re*re),Y=bt.x-ne/xt,at=bt.y+Gt/xt,ht=ft.x-re/it,yt=ft.y+Wt/it,D=((ht-Y)*re-(yt-at)*Wt)/(Gt*re-ne*Wt);Pt=Y+Gt*D-K.x,wt=at+ne*D-K.y;let C=Pt*Pt+wt*wt;if(C<=2)return new Bt(Pt,wt);Ft=Math.sqrt(C/2)}else{let xt=!1;Gt>Number.EPSILON?Wt>Number.EPSILON&&(xt=!0):Gt<-Number.EPSILON?Wt<-Number.EPSILON&&(xt=!0):Math.sign(ne)===Math.sign(re)&&(xt=!0),xt?(Pt=-ne,wt=Gt,Ft=Math.sqrt($)):(Pt=Gt,wt=ne,Ft=Math.sqrt($/2))}return new Bt(Pt/Ft,wt/Ft)}let k=[];for(let K=0,bt=L.length,ft=bt-1,Pt=K+1;K<bt;K++,ft++,Pt++)ft===bt&&(ft=0),Pt===bt&&(Pt=0),k[K]=F(L[K],L[ft],L[Pt]);let G=[],W,H=k.concat();for(let K=0,bt=A;K<bt;K++){let ft=R[K];W=[];for(let Pt=0,wt=ft.length,Ft=wt-1,Gt=Pt+1;Pt<wt;Pt++,Ft++,Gt++)Ft===wt&&(Ft=0),Gt===wt&&(Gt=0),W[Pt]=F(ft[Pt],ft[Ft],ft[Gt]);G.push(W),H=H.concat(W)}let J;if(g===0)J=ts.triangulateShape(L,R);else{let K=[],bt=[];for(let ft=0;ft<g;ft++){let Pt=ft/g,wt=d*Math.cos(Pt*Math.PI/2),Ft=p*Math.sin(Pt*Math.PI/2)+S;for(let Gt=0,ne=L.length;Gt<ne;Gt++){let Wt=B(L[Gt],k[Gt],Ft);Nt(Wt.x,Wt.y,-wt),Pt===0&&K.push(Wt)}for(let Gt=0,ne=A;Gt<ne;Gt++){let Wt=R[Gt];W=G[Gt];let re=[];for(let $=0,Tt=Wt.length;$<Tt;$++){let xt=B(Wt[$],W[$],Ft);Nt(xt.x,xt.y,-wt),Pt===0&&re.push(xt)}Pt===0&&bt.push(re)}}J=ts.triangulateShape(K,bt)}let z=J.length,Z=p+S;for(let K=0;K<U;K++){let bt=f?B(T[K],H[K],Z):T[K];x?(y.copy(_.normals[0]).multiplyScalar(bt.x),w.copy(_.binormals[0]).multiplyScalar(bt.y),b.copy(M[0]).add(y).add(w),Nt(b.x,b.y,b.z)):Nt(bt.x,bt.y,0)}for(let K=1;K<=h;K++)for(let bt=0;bt<U;bt++){let ft=f?B(T[bt],H[bt],Z):T[bt];x?(y.copy(_.normals[K]).multiplyScalar(ft.x),w.copy(_.binormals[K]).multiplyScalar(ft.y),b.copy(M[K]).add(y).add(w),Nt(b.x,b.y,b.z)):Nt(ft.x,ft.y,u/h*K)}for(let K=g-1;K>=0;K--){let bt=K/g,ft=d*Math.cos(bt*Math.PI/2),Pt=p*Math.sin(bt*Math.PI/2)+S;for(let wt=0,Ft=L.length;wt<Ft;wt++){let Gt=B(L[wt],k[wt],Pt);Nt(Gt.x,Gt.y,u+ft)}for(let wt=0,Ft=R.length;wt<Ft;wt++){let Gt=R[wt];W=G[wt];for(let ne=0,Wt=Gt.length;ne<Wt;ne++){let re=B(Gt[ne],W[ne],Pt);x?Nt(re.x,re.y+M[h-1].y,M[h-1].x+ft):Nt(re.x,re.y,u+ft)}}}et(),At();function et(){let K=s.length/3;if(f){let bt=0,ft=U*bt;for(let Pt=0;Pt<z;Pt++){let wt=J[Pt];jt(wt[2]+ft,wt[1]+ft,wt[0]+ft)}bt=h+g*2,ft=U*bt;for(let Pt=0;Pt<z;Pt++){let wt=J[Pt];jt(wt[0]+ft,wt[1]+ft,wt[2]+ft)}}else{for(let bt=0;bt<z;bt++){let ft=J[bt];jt(ft[2],ft[1],ft[0])}for(let bt=0;bt<z;bt++){let ft=J[bt];jt(ft[0]+U*h,ft[1]+U*h,ft[2]+U*h)}}i.addGroup(K,s.length/3-K,0)}function At(){let K=s.length/3,bt=0;St(L,bt),bt+=L.length;for(let ft=0,Pt=R.length;ft<Pt;ft++){let wt=R[ft];St(wt,bt),bt+=wt.length}i.addGroup(K,s.length/3-K,1)}function St(K,bt){let ft=K.length;for(;--ft>=0;){let Pt=ft,wt=ft-1;wt<0&&(wt=K.length-1);for(let Ft=0,Gt=h+g*2;Ft<Gt;Ft++){let ne=U*Ft,Wt=U*(Ft+1),re=bt+Pt+ne,$=bt+wt+ne,Tt=bt+wt+Wt,xt=bt+Pt+Wt;Lt(re,$,Tt,xt)}}}function Nt(K,bt,ft){l.push(K),l.push(bt),l.push(ft)}function jt(K,bt,ft){_t(K),_t(bt),_t(ft);let Pt=s.length/3,wt=v.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Ct(wt[0]),Ct(wt[1]),Ct(wt[2])}function Lt(K,bt,ft,Pt){_t(K),_t(bt),_t(Pt),_t(bt),_t(ft),_t(Pt);let wt=s.length/3,Ft=v.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Ct(Ft[0]),Ct(Ft[1]),Ct(Ft[3]),Ct(Ft[1]),Ct(Ft[2]),Ct(Ft[3])}function _t(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ct(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return a0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wc[s.type]().fromJSON(s)),new n(i,t.options)}},o0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Bt(r,o),new Bt(a,l),new Bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],S=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Bt(o,1-l),new Bt(c,1-u),new Bt(f,1-p),new Bt(S,1-m)]:[new Bt(a,1-l),new Bt(h,1-u),new Bt(d,1-p),new Bt(g,1-m)]}};function a0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var kr=class n extends va{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Zn=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],S=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let M=0;M<c;M++){let x=M*u-r;p.push(x,-v,0),S.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,x=v+c*(m+1),_=v+1+c*(m+1),w=v+1+c*m;d.push(M,x,w),d.push(x,_,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class n extends Te{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new V,p=new Bt;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let S=0;S<s;S++){let g=S*(i+1);for(let m=0;m<i;m++){let v=m+g,M=v,x=v+i+1,_=v+i+2,w=v+1;a.push(M,x,w),a.push(x,_,w)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ys=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,d=[],p=[],S=[],g=[];for(let m=0;m<=i;m++){let v=[],M=m/i,x=o+M*a,_=t*Math.cos(x),w=Math.sqrt(t*t-_*_),y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;u.x=-w*Math.cos(T),u.y=_,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),g.push(E+y,1-M),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=h[m][v+1],x=h[m][v],_=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&d.push(M,x,w),(m!==i-1||l<Math.PI)&&d.push(x,_,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new V,d=new V,p=new V;for(let S=0;S<=i;S++){let g=o+S/i*a;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let m=(s+1)*S+g-1,v=(s+1)*(S-1)+g-1,M=(s+1)*(S-1)+g,x=(s+1)*S+g;l.push(m,v,x),l.push(v,M,x)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function qu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function l0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Gf={clone:ps,merge:pn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gr=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var os=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Di=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Di{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-i;break;case Hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*i-e;break;case Hc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),S=p*p,g=S*p,m=-f*g+2*f*S-f*p,v=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*S+.5*p,x=d*g-d*S;for(let _=0;_!==a;++_)r[_]=m*o[h+_]+v*o[c+_]+M*o[l+_]+x*o[u+_];return r}},Ia=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},La=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Di{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),S=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*S+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let S=o[c+p],g=o[l+p],m=d*f+p*2,v=u[m],M=u[m+1],x=t*f+p*2,_=h[x],w=h[x+1],y=f0(i,e,v,_,s);r[p]=Hf(y,S,M,w,g)}return r}};function Hf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function u0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function f0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Hf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=u0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qo(t.settings)&&(i.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qo(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qo(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&em(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let S=e[u+p];if(S!==e[f+p]||S!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=fa;var Ni=class extends Un{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=xr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Un{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new Ba,ka=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kc=new ce,Ju=new V,ju=new V,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dn,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ta=new V,ea=new cn,Qn=new V,qr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ta,ea,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ta,ea,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new V,Ku=new Bt,$u=new Bt,rn=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,$u),e.subVectors($u,Ku)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fi=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends za{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var as=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Us=-90,Fs=1,Zs=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let o=new rn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new rn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new rn(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new rn(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Va=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",d0=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",p0="[^"+Th.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),_0=new RegExp("^"+m0+g0+x0+y0+"$"),v0=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=_0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Jc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);var Js=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Zr=class extends Li{constructor(t=10,e=10,i=4473924,s=8947848){i=new Vt(i),s=new Vt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=e;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let S=f===r?i:s;S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3}let h=new Te;h.setAttribute("position",new ae(l,3)),h.setAttribute("color",new ae(c,3));let u=new xi({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Jr=class extends qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Eh(n,t,e,i){let s=M0(i);switch(e){case dh:return n*t;case zi:return n*t/s.components*s.byteLength;case Ka:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case $a:return n*t*2/s.components*s.byteLength;case ph:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case Qa:return n*t*4/s.components*s.byteLength;case Qr:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(n,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(n,8)*Math.max(t,8)/2;case sl:case rl:case al:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case io:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wl:case Tl:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case El:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case so:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M0(n){switch(n){case Sn:case ch:return{byteLength:1,components:1};case Qs:case hh:case jn:return{byteLength:2,components:1};case Ja:case ja:return{byteLength:2,components:4};case Jn:case Za:case Bn:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function S0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],S=u[d];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++f,u[f]=S)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let S=u[d];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform float backgroundBlurriness;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,V1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,j1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:w0,alphahash_pars_fragment:T0,alphamap_fragment:A0,alphamap_pars_fragment:E0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:N0,beginnormal_vertex:U0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:G0,color_fragment:H0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:q0,common:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:j0,emissivemap_fragment:K0,emissivemap_pars_fragment:$0,colorspace_fragment:Q0,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:wg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:zg,normal_fragment_begin:Vg,normal_fragment_maps:Gg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:jg,opaque_fragment:Kg,packing:$g,premultiplied_alpha_fragment:Qg,project_vertex:t1,dithering_fragment:e1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:a1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:h1,skinning_vertex:u1,skinnormal_vertex:f1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:y1,uv_pars_fragment:_1,uv_pars_vertex:v1,uv_vertex:M1,worldpos_vertex:b1,background_vert:S1,background_frag:w1,backgroundCube_vert:T1,backgroundCube_frag:A1,cube_vert:E1,cube_frag:C1,depth_vert:R1,depth_frag:P1,distance_vert:I1,distance_frag:L1,equirect_vert:D1,equirect_frag:N1,linedashed_vert:U1,linedashed_frag:F1,meshbasic_vert:O1,meshbasic_frag:B1,meshlambert_vert:k1,meshlambert_frag:z1,meshmatcap_vert:V1,meshmatcap_frag:G1,meshnormal_vert:H1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:Z1,meshtoon_vert:J1,meshtoon_frag:j1,points_vert:K1,points_frag:$1,shadow_vert:Q1,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},$t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ri={basic:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:pn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:pn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:pn([$t.points,$t.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:pn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:pn([$t.common,$t.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:pn([$t.sprite,$t.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:pn([$t.common,$t.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:pn([$t.lights,$t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ri.physical={uniforms:pn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Pl={r:0,b:0,g:0},ix=new ce,dd=new fe;dd.set(-1,0,0,0,1,0,0,0,1);function sx(n,t,e,i,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let x=v.backgroundBlurriness>0;M=t.get(M,x)}return M}function p(v){let M=!1,x=d(v);x===null?g(o,a):x&&x.isColor&&(g(x,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,M){let x=d(M);x&&x.isCubeTexture?(c===void 0&&(c=new Be(new Ws(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:ps(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Pe,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new Zn(2,2),new Ze({name:"BackgroundMaterial",uniforms:ps(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Se.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(Pl,wh(n)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:S,dispose:m}}function rx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,P,I,A,L){let B=!1,U=u(R,A,I,P);r!==U&&(r=U,c(r.object)),B=d(R,A,I,L),B&&p(R,A,I,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(R,P,I,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,P,I,A){let L=A.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let U=R.isInstancedMesh===!0?R.id:0,F=B[U];F===void 0&&(F={},B[U]=F);let k=F[I.id];k===void 0&&(k={},F[I.id]=k);let G=k[L];return G===void 0&&(G=f(l()),k[L]=G),G}function f(R){let P=[],I=[],A=[];for(let L=0;L<e;L++)P[L]=0,I[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:A,object:R,attributes:{},index:null}}function d(R,P,I,A){let L=r.attributes,B=P.attributes,U=0,F=I.getAttributes();for(let k in F)if(F[k].location>=0){let W=L[k],H=B[k];if(H===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),W===void 0||W.attribute!==H||H&&W.data!==H.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function p(R,P,I,A){let L={},B=P.attributes,U=0,F=I.getAttributes();for(let k in F)if(F[k].location>=0){let W=B[k];W===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));let H={};H.attribute=W,W&&W.data&&(H.data=W.data),L[k]=H,U++}r.attributes=L,r.attributesNum=U,r.index=A}function S(){let R=r.newAttributes;for(let P=0,I=R.length;P<I;P++)R[P]=0}function g(R){m(R,0)}function m(R,P){let I=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;I[R]=1,A[R]===0&&(n.enableVertexAttribArray(R),A[R]=1),L[R]!==P&&(n.vertexAttribDivisor(R,P),L[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let I=0,A=P.length;I<A;I++)P[I]!==R[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function M(R,P,I,A,L,B,U){U===!0?n.vertexAttribIPointer(R,P,I,L,B):n.vertexAttribPointer(R,P,I,A,L,B)}function x(R,P,I,A){S();let L=A.attributes,B=I.getAttributes(),U=P.defaultAttributeValues;for(let F in B){let k=B[F];if(k.location>=0){let G=L[F];if(G===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(G=R.instanceColor)),G!==void 0){let W=G.normalized,H=G.itemSize,J=t.get(G);if(J===void 0)continue;let z=J.buffer,Z=J.type,et=J.bytesPerElement,At=Z===n.INT||Z===n.UNSIGNED_INT||G.gpuType===Za;if(G.isInterleavedBufferAttribute){let St=G.data,Nt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,jt=G.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt,St.meshPerAttribute);R.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)g(k.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Lt=0;Lt<k.locationSize;Lt++)M(k.location+Lt,H/k.locationSize,Z,W,Nt*et,(jt+H/k.locationSize*Lt)*et,At)}else{if(G.isInstancedBufferAttribute){for(let St=0;St<k.locationSize;St++)m(k.location+St,G.meshPerAttribute);R.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let St=0;St<k.locationSize;St++)g(k.location+St);n.bindBuffer(n.ARRAY_BUFFER,z);for(let St=0;St<k.locationSize;St++)M(k.location+St,H/k.locationSize,Z,W,H*et,H/k.locationSize*St*et,At)}}else if(U!==void 0){let W=U[F];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(k.location,W);break;case 3:n.vertexAttrib3fv(k.location,W);break;case 4:n.vertexAttrib4fv(k.location,W);break;default:n.vertexAttrib1fv(k.location,W)}}}}v()}function _(){E();for(let R in i){let P=i[R];for(let I in P){let A=P[I];for(let L in A){let B=A[L];for(let U in B)h(B[U].object),delete B[U];delete A[L]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let I in P){let A=P[I];for(let L in A){let B=A[L];for(let U in B)h(B[U].object),delete B[U];delete A[L]}}delete i[R.id]}function y(R){for(let P in i){let I=i[P];for(let A in I){let L=I[A];if(L[R.id]===void 0)continue;let B=L[R.id];for(let U in B)h(B[U].object),delete B[U];delete L[R.id]}}}function b(R){for(let P in i){let I=i[P],A=R.isInstancedMesh===!0?R.id:0,L=I[A];if(L!==void 0){for(let B in L){let U=L[B];for(let F in U)h(U[F].object),delete U[F];delete L[B]}delete I[A],Object.keys(I).length===0&&delete i[P]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function ox(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ax(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Kn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Sn&&y!==Bn&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,maxSamples:_,samples:w}}function lx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new In,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,M=v*4,x=m.clippingState||null;l.value=x,x=h(p,f,M,d);for(let _=0;_!==M;++_)x[_]=e[_];m.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=l.value,p!==!0||g===null){let m=d+S*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==S;++M,x+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var lo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===yn&&(e.minFilter=We),new Zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xf=256,cx=3,hx=20,pd=256,md=16,ux=3,fx=new V,dx=new Vt,Ll=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new Be(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(dx));let g=new Zs(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,Mh(t))}_fromTexture(t,e){t.mapping===us||t.mapping===$s?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qf(t,!1,!1),i=Math.log2(t)-cx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/md);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ux)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(pd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function qf(n,t,e){return new lo(n,{minFilter:yn,generateMipmaps:t,type:jn,colorSpace:yr,depthBuffer:e})}function co(n,t,e){return new Ze({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:xn,blending:cs,depthTest:!1,depthWrite:!1})}function px(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function mx(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function gx(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function Yf(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xa||d===qa)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let S=new lo(p.height);return S.fromEquirectangularTexture(n,f),t.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Xa||d===qa,S=d===us||d===$s;if(p||S){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Ll(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new Ll(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Xa?f.mapping=us:d===qa&&(f.mapping=$s),f}function l(f){let d=0,p=6;for(let S=0;S<p;S++)f[S]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fr("WebGLRenderer: "+i+" extension not supported."),s}}}function _x(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let S=r.get(p);S&&(t.remove(S),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let g in S)t.update(S[g],n.ARRAY_BUFFER)}function u(p){let S=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=S!==null?S.array.length:g.array.length/3-1,M=g.count>=65535?Ar:Tr,x=new M(Math.ceil(v/3)*6,1),_=x.array;if(S!==null){let y=S.array;m=S.version;for(let b=0,E=0;b<v;b+=3){let T=y[b+0],R=y[b+1],P=y[b+2];_[E++]=T,_[E++]=R,_[E++]=R,_[E++]=P,_[E++]=P,_[E++]=T}}else{m=g.version;for(let y=0,b=0;y<v;y+=3){let E=y+0,T=y+1,R=y+2;_[b++]=E,_[b++]=T,_[b++]=T,_[b++]=R,_[b++]=R,_[b++]=E}}x.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,x)}function f(p){let S=r.get(p);if(S){let g=p.index;g!==null&&S.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let S=s[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function vx(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let S=0;for(let g=0;g<d;g++)S+=f[g];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bx(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),S===!0&&(M=3);let x=a.attributes.position.count*M,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*_*4*u),y=new Mr(w,x,_,u);y.type=Bn,y.needsUpdate=!0;let b=M*4;for(let T=0;T<u;T++){let R=g[T],P=m[T],I=v[T],A=x*_*4*T;for(let L=0;L<R.count;L++){let B=L*b;d===!0&&(s.fromBufferAttribute(R,L),w[A+B+0]=s.x,w[A+B+1]=s.y,w[A+B+2]=s.z,w[A+B+3]=0),p===!0&&(s.fromBufferAttribute(P,L),w[A+B+4]=s.x,w[A+B+5]=s.y,w[A+B+6]=s.z,w[A+B+7]=0),S===!0&&(s.fromBufferAttribute(I,L),w[A+B+8]=s.x,w[A+B+9]=s.y,w[A+B+10]=s.z,w[A+B+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Bt(x,_)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Sx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wx={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Tx(n,t,e,i,s,r){let o=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),d=new Fi(-1,1,1,-1,0,1),p=null,S=null,g=!1,m,v=null,M=[],x=!1;this.setSize=function(_,w){o.setSize(_,w),a!==null&&a.setSize(_,w),l!==null&&l.setSize(_,w);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(_,w)}},this.setEffects=function(_){M=_,x=M.length>0&&M[0].isRenderPass===!0;let w=o.width,y=o.height;M.length>0&&a===null&&(a=new gn(w,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(w,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new yi(w,y),r===!0&&(c.format=_i,c.type=fs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let T=M[E];T.setSize&&T.setSize(w,y),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(_,w){if(g||_.toneMapping===ii&&M.length===0)return!1;if(v=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return x===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=ii,!0},this.hasRenderPass=function(){return x},this.end=function(_,w){_.toneMapping=m,g=!0;let y=o,b=a;for(let E=0;E<M.length;E++){let T=M[E];T.enabled!==!1&&(T.render(_,b,y,w),T.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(p!==_.outputColorSpace||S!==_.toneMapping){p=_.outputColorSpace,S=_.toneMapping,u.defines={},Se.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let E=wx[S];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(v),_.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var gd=new Mn,xd=new yi(1,1),yd=new Cr(1),_d=new Mr,vd=new ma,Md=new Er,Jf=[],jf=[],Kf=new Float32Array(16),$f=new Float32Array(9),Qf=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nl(n,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Qe(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),Qe(e,i)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Qe(e,i)}}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function Ul(n){return n.version===0&&(n.compareFunction=xh,n.needsUpdate=!0),n}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ul(xd):r=gd,e.setTexture2D(t||r,s)}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vd,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ul(yd):r=Md,e.setTextureCube(t||r,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_d,s)}function Xx(n){switch(n){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Yx(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function Zx(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function Jx(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function jx(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kx(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $x(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qx(n,t){n.uniform1iv(this.addr,t)}function ty(n,t){n.uniform2iv(this.addr,t)}function ey(n,t){n.uniform3iv(this.addr,t)}function ny(n,t){n.uniform4iv(this.addr,t)}function iy(n,t){n.uniform1uiv(this.addr,t)}function sy(n,t){n.uniform2uiv(this.addr,t)}function ry(n,t){n.uniform3uiv(this.addr,t)}function oy(n,t){n.uniform4uiv(this.addr,t)}function ay(n,t,e){let i=this.cache,s=t.length,r=Nl(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ul(xd):o=gd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ly(n,t,e){let i=this.cache,s=t.length,r=Nl(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function cy(n,t,e){let i=this.cache,s=t.length,r=Nl(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ul(yd):o=Md;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function hy(n,t,e){let i=this.cache,s=t.length,r=Nl(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function uy(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return jx;case 35675:return Kx;case 35676:return $x;case 5124:case 35670:return Qx;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var Ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},Ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function fy(n,t,e){let i=n.name,s=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),o=Ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){td(e,c===void 0?new Ph(a,n,t):new Ih(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Lh(a),td(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dy=37297,py=0;function my(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nd=new fe;function gy(n){Se._getMatrix(nd,Se.workingColorSpace,n);let t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case _r:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+my(n.getShaderSource(t),a)}else return r}function xy(n,t){let e=gy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function _y(n,t){let e=yy[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new V;function vy(){Se.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function by(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ao(n){return n!==""}function sd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(wy,Ty)}function Ty(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(Ay,Ey)}function Ey(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Cy={[ls]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Ry(n){return Cy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[$s]:"ENVMAP_MODE_REFRACTION"};function Iy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ly={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function Dy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ly[n.combine]||"ENVMAP_BLENDING_NONE"}function Ny(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ry(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iy(e),u=Dy(e),f=My(e),d=by(r),p=s.createProgram(),S,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),g.length>0&&(g+=`
`)):(S=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),g=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ve.tonemapping_pars_fragment:"",e.toneMapping!==ii?_y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=Dh(o),o=sd(o,e),o=rd(o,e),a=Dh(a),a=sd(a,e),a=rd(a,e),o=od(o),a=od(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+S+o,M=m+g+a,x=ed(s,s.VERTEX_SHADER,v),_=ed(s,s.FRAGMENT_SHADER,M);s.attachShader(p,x),s.attachShader(p,_),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(_)||"",A=R.trim(),L=P.trim(),B=I.trim(),U=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,x,_);else{let k=id(s,x,"vertex"),G=id(s,_,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+k+`
`+G)}else A!==""?oe("WebGLProgram: Program Info Log:",A):(L===""||B==="")&&(F=!1);F&&(T.diagnostics={runnable:U,programLog:A,vertexShader:{log:L,prefix:S},fragmentShader:{log:B,prefix:g}})}s.deleteShader(x),s.deleteShader(_),y=new tr(s,p),b=Sy(s,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,dy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=py++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=_,this}var Uy=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uh(t),e.set(t,i)),i}},Uh=class{constructor(t){this.id=Uy++,this.code=t,this.usedTimes=0}};function Fy(n){return n===Vi||n===io||n===so}function Oy(n,t,e,i,s,r){let o=new br,a=new Nh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,E,T,R,P){let I=T.fog,A=R.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||L,B),F=f[y.type],k=i.precision;y.precision!==null&&(k=i.getMaxPrecision(y.precision),k!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let G=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,W=G!==void 0?G.length:0,H=0;A.morphAttributes.position!==void 0&&(H=1),A.morphAttributes.normal!==void 0&&(H=2),A.morphAttributes.color!==void 0&&(H=3);let J,z,Z,et;if(F){let Ot=ri[F];J=Ot.vertexShader,z=Ot.fragmentShader}else{J=y.vertexShader,z=y.fragmentShader;let Ot=a.getVertexShaderStage(y),se=a.getFragmentShaderStage(y);a.update(y,Ot,se),Z=Ot.id,et=se.id}let At=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Nt=R.isInstancedMesh===!0,jt=R.isBatchedMesh===!0,Lt=!!y.map,_t=!!y.matcap,Ct=!!U,K=Ct&&U.isPMREMTexture===!0,bt=!!y.aoMap,ft=!!y.lightMap,Pt=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,Ft=!!y.displacementMap,Gt=!!y.emissiveMap,ne=!!y.metalnessMap,Wt=!!y.roughnessMap,re=y.anisotropy>0,$=y.clearcoat>0,Tt=y.diffuseRoughness>0,xt=y.dispersion>0,it=y.retroreflectivity>0,Y=y.iridescence>0,at=y.sheen>0,ht=y.transmission>0,yt=re&&!!y.anisotropyMap,D=$&&!!y.clearcoatMap,C=$&&!!y.clearcoatNormalMap,q=$&&!!y.clearcoatRoughnessMap,gt=Tt&&!!y.diffuseRoughnessMap,st=Y&&!!y.iridescenceMap,lt=Y&&!!y.iridescenceThicknessMap,tt=at&&!!y.sheenColorMap,rt=at&&!!y.sheenRoughnessMap,nt=!!y.specularMap,ct=!!y.specularColorMap,O=!!y.specularIntensityMap,pt=ht&&!!y.transmissionMap,Q=ht&&!!y.thicknessMap,mt=!!y.gradientMap,Mt=!!y.alphaMap,It=y.alphaTest>0,Ut=!!y.alphaHash,Yt=!!y.extensions,Et=ii;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Et=n.toneMapping);let kt=K?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Qt={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:z,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:jt,batchingColor:jt&&R._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&R.instanceColor!==null,instancingMorph:Nt&&R.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:_t,envMap:Ct,envMapMode:Ct&&U.mapping,envMapPMREM:K,envMapMaxLod:K?kt.length-1:null,envMapSize:K?kt[0].width:null,aoMap:bt,lightMap:ft,bumpMap:Pt,normalMap:wt,displacementMap:Ft,emissiveMap:Gt,normalMapObjectSpace:wt&&y.normalMapType===Sf,normalMapTangentSpace:wt&&y.normalMapType===ro,packedNormalMap:wt&&y.normalMapType===ro&&Fy(y.normalMap.format),metalnessMap:ne,roughnessMap:Wt,anisotropy:re,anisotropyMap:yt,clearcoat:$,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:q,diffuseRoughness:Tt,diffuseRoughnessMap:gt,dispersion:xt,retroreflection:it,iridescence:Y,iridescenceMap:st,iridescenceThicknessMap:lt,sheen:at,sheenColorMap:tt,sheenRoughnessMap:rt,specularMap:nt,specularColorMap:ct,specularIntensityMap:O,transmission:ht,transmissionMap:pt,thicknessMap:Q,gradientMap:mt,opaque:y.transparent===!1&&y.blending===Ks&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:It,alphaHash:Ut,combine:y.combine,mapUv:Lt&&d(y.map.channel),aoMapUv:bt&&d(y.aoMap.channel),lightMapUv:ft&&d(y.lightMap.channel),bumpMapUv:Pt&&d(y.bumpMap.channel),normalMapUv:wt&&d(y.normalMap.channel),displacementMapUv:Ft&&d(y.displacementMap.channel),emissiveMapUv:Gt&&d(y.emissiveMap.channel),metalnessMapUv:ne&&d(y.metalnessMap.channel),roughnessMapUv:Wt&&d(y.roughnessMap.channel),anisotropyMapUv:yt&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(y.sheenRoughnessMap.channel),specularMapUv:nt&&d(y.specularMap.channel),specularColorMapUv:ct&&d(y.specularColorMap.channel),specularIntensityMapUv:O&&d(y.specularIntensityMap.channel),transmissionMapUv:pt&&d(y.transmissionMap.channel),thicknessMapUv:Q&&d(y.thicknessMap.channel),alphaMapUv:Mt&&d(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(wt||re),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!A.attributes.uv&&(Lt||Mt),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:H,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&Se.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Se.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ue,flipSided:y.side===xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function S(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)b.push(E),b.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(g(b,y),m(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function g(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=f[y.type],E;if(b){let T=ri[b];E=Gf.clone(T.uniforms)}else E=y.uniforms;return E}function M(y,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new Ny(n,b,y,s),c.push(E),h.set(b,E)),E}function x(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function _(y){a.remove(y)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:v,acquireProgram:M,releaseProgram:x,releaseShaderCache:_,programs:c,dispose:w}}function By(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ky(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,S,g,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=S,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,S,g,m,v){v.reversedDepth===!0&&(g=-g);let M=a(f,d,p,S,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,S,g,m){let v=a(f,d,p,S,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||ky),i.length>1&&i.sort(d||ld),s.length>1&&s.sort(d||ld)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hy=0;function Wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xy(n){let t=new Vy,e=Gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new ce,o=new ce;function a(c){let h=0,u=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,p=0,S=0,g=0,m=0,v=0,M=0,x=0,_=0,w=0,y=0,b=0,E=0,T=0;c.sort(Wy);for(let P=0,I=c.length;P<I;P++){let A=c[P],L=A.color,B=A.intensity,U=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Vi?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*B,u+=L.g*B,f+=L.b*B;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],B);T++}else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,W=e.get(A);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=F;let H=G.getViewportCount();for(let J=0;J<H;J++)i.sunShadowMatrix[S+J]=G.getMatrix(J),i.sunShadowCascade[S+J]=G._cascadeData[J];S+=H,p++}i.sun[d]=k,d++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,W=e.get(A);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=A.shadow.matrix,_++}i.directional[g]=k,g++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(L).multiplyScalar(B),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[v]=k;let G=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,G.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[v]=G.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=F,y++}v++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(L).multiplyScalar(B),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[M]=k,M++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let G=A.shadow,W=e.get(A);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=A.shadow.matrix,w++}i.point[m]=k,m++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(B),k.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[x]=k,x++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==x||R.numSunShadows!==p||R.numDirectionalShadows!==_||R.numPointShadows!==w||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=x,R.numSunShadows=p,R.numDirectionalShadows=_,R.numPointShadows=w,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=T,i.version=Hy++)}function l(c,h){let u=0,f=0,d=0,p=0,S=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let x=c[v];if(x.isSunLight){let _=i.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=i.rectArea[S];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function hd(n){let t=new Xy(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hd(n),t.set(s,[a])):r>=o.length?(a=new hd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,Jy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],jy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ud=new ce,oo=new V,Rh=new V;function Ky(n,t,e){let i=new dn,s=new Bt,r=new Bt,o=new De,a=new Ca,l=new Ra,c={},h=e.maxTextureSize,u={[ki]:xn,[xn]:ki,[Ue]:Ue},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Be(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(w,y,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ef&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(L=>L.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,L=w.length;A<L;A++){let B=w[A],U=B.shadow;if(U===void 0){oe("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let F=U.getFrameExtents();s.multiply(F),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,U.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===js){if(B.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new gn(s.x,s.y,{format:Vi,type:jn,minFilter:We,magFilter:We,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new yi(s.x,s.y,Bn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else B.isPointLight?(U.map=new lo(s.x),U.map.depthTexture=new Cr(s.x,Jn)):(U.map=new gn(s.x,s.y),U.map.depthTexture=new yi(s.x,s.y,Jn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=mi,this.type===ls?(U.map.depthTexture.compareFunction=k?gh:mh,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let G=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,b);let W=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let H=0;H<G;H++){let J=U.getCamera(H);if(B.isPointLight){let z=U.camera,Z=U.matrix,et=B.distance||z.far;et!==z.far&&(z.far=et,z.updateProjectionMatrix()),oo.setFromMatrixPosition(B.matrixWorld),z.position.copy(oo),Rh.copy(z.position),Rh.add(Jy[H]),z.up.copy(jy[H]),z.lookAt(Rh),z.updateMatrixWorld(),Z.makeTranslation(-oo.x,-oo.y,-oo.z),ud.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ud,z.coordinateSystem,z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,H),n.clear();else{H===0&&(n.setRenderTarget(U.map),n.clear());let z=U.getViewport(H);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),P.viewport(o)}i=U.getFrustum(H),x(y,b,J,B,W,this.type)}U.isPointLightShadow!==!0&&this.type===js&&v(U,b),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,T,R)};function v(w,y){let b=t.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:Vi,type:jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,d,S,null)}function M(w,y,b,E){let T=null,R=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)T=R;else if(T=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=T.uuid,I=y.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let L=A[I];L===void 0&&(L=T.clone(),A[I]=L,y.addEventListener("dispose",_)),T=L}if(T.visible=y.visible,T.wireframe=y.wireframe,E===js?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:u[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=b}return T}function x(w,y,b,E,T,R){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===js)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let A=t.update(w),L=w.material;if(Array.isArray(L)){let B=A.groups;for(let U=0,F=B.length;U<F;U++){let k=B[U],G=L[k.materialIndex];if(G&&G.visible){let W=M(w,G,E,R);w.onBeforeShadow(n,w,y,b,A,W,k),n.renderBufferDirect(b,null,A,W,w,k),w.onAfterShadow(n,w,y,b,A,W,k)}}}else if(L.visible){let B=M(w,L,E,R);w.onBeforeShadow(n,w,y,b,A,B,null),n.renderBufferDirect(b,null,A,B,w,null),w.onAfterShadow(n,w,y,b,A,B,null)}}let I=w.children;for(let A=0,L=I.length;A<L;A++)x(I[A],y,b,E,T,R)}function _(w){w.target.removeEventListener("dispose",_);for(let b in c){let E=c[b],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function $y(n,t){function e(){let O=!1,pt=new De,Q=null,mt=new De(0,0,0,0);return{setMask:function(Mt){Q!==Mt&&!O&&(n.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,It,Ut,Yt,Et){Et===!0&&(Mt*=Yt,It*=Yt,Ut*=Yt),pt.set(Mt,It,Ut,Yt),mt.equals(pt)===!1&&(n.clearColor(Mt,It,Ut,Yt),mt.copy(pt))},reset:function(){O=!1,Q=null,mt.set(-1,0,0,0)}}}function i(){let O=!1,pt=!1,Q=null,mt=null,Mt=null;return{setReversed:function(It){if(pt!==It){let Ut=t.get("EXT_clip_control");It?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),pt=It;let Yt=Mt;Mt=null,this.setClear(Yt)}},getReversed:function(){return pt},setTest:function(It){It?St(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(It){Q!==It&&!O&&(n.depthMask(It),Q=It)},setFunc:function(It){if(pt&&(It=Nf[It]),mt!==It){switch(It){case sa:n.depthFunc(n.NEVER);break;case ra:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case la:n.depthFunc(n.GEQUAL);break;case ca:n.depthFunc(n.GREATER);break;case ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=It}},setLocked:function(It){O=It},setClear:function(It){Mt!==It&&(Mt=It,pt&&(It=1-It),n.clearDepth(It))},reset:function(){O=!1,Q=null,mt=null,Mt=null,pt=!1}}}function s(){let O=!1,pt=null,Q=null,mt=null,Mt=null,It=null,Ut=null,Yt=null,Et=null;return{setTest:function(kt){O||(kt?St(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(kt){pt!==kt&&!O&&(n.stencilMask(kt),pt=kt)},setFunc:function(kt,Qt,Ot){(Q!==kt||mt!==Qt||Mt!==Ot)&&(n.stencilFunc(kt,Qt,Ot),Q=kt,mt=Qt,Mt=Ot)},setOp:function(kt,Qt,Ot){(It!==kt||Ut!==Qt||Yt!==Ot)&&(n.stencilOp(kt,Qt,Ot),It=kt,Ut=Qt,Yt=Ot)},setLocked:function(kt){O=kt},setClear:function(kt){Et!==kt&&(n.clearStencil(kt),Et=kt)},reset:function(){O=!1,pt=null,Q=null,mt=null,Mt=null,It=null,Ut=null,Yt=null,Et=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],S=null,g=!1,m=null,v=null,M=null,x=null,_=null,w=null,y=null,b=new Vt(0,0,0),E=0,T=!1,R=null,P=null,I=null,A=null,L=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,F=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=F>=2);let G=null,W={},H=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),z=new De().fromArray(H),Z=new De().fromArray(J);function et(O,pt,Q,mt){let Mt=new Uint8Array(4),It=n.createTexture();n.bindTexture(O,It),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<Q;Ut++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(pt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return It}let At={};At[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(Bs),Pt(!1),wt(Kc),St(n.CULL_FACE),bt(cs);function St(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Nt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function jt(O,pt){return f[O]!==pt?(n.bindFramebuffer(O,pt),f[O]=pt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Lt(O,pt){let Q=p,mt=!1;if(O){Q=d.get(pt),Q===void 0&&(Q=[],d.set(pt,Q));let Mt=O.textures;if(Q.length!==Mt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Ut=Mt.length;It<Ut;It++)Q[It]=n.COLOR_ATTACHMENT0+It;Q.length=Mt.length,mt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,mt=!0);mt&&n.drawBuffers(Q)}function _t(O){return S!==O?(n.useProgram(O),S=O,!0):!1}let Ct={[hs]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};Ct[rf]=n.MIN,Ct[of]=n.MAX;let K={[af]:n.ZERO,[Ha]:n.ONE,[lf]:n.SRC_COLOR,[th]:n.SRC_ALPHA,[pf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[hf]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[Kr]:n.ONE_MINUS_SRC_ALPHA,[df]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[mf]:n.CONSTANT_COLOR,[gf]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(O,pt,Q,mt,Mt,It,Ut,Yt,Et,kt){if(O===cs){g===!0&&(Nt(n.BLEND),g=!1);return}if(g===!1&&(St(n.BLEND),g=!0),O!==Ga){if(O!==m||kt!==T){if((v!==hs||_!==hs)&&(n.blendEquation(n.FUNC_ADD),v=hs,_=hs),kt)switch(O){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jr:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",O);break}else switch(O){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",O);break}M=null,x=null,w=null,y=null,b.set(0,0,0),E=0,m=O,T=kt}return}Mt=Mt||pt,It=It||Q,Ut=Ut||mt,(pt!==v||Mt!==_)&&(n.blendEquationSeparate(Ct[pt],Ct[Mt]),v=pt,_=Mt),(Q!==M||mt!==x||It!==w||Ut!==y)&&(n.blendFuncSeparate(K[Q],K[mt],K[It],K[Ut]),M=Q,x=mt,w=It,y=Ut),(Yt.equals(b)===!1||Et!==E)&&(n.blendColor(Yt.r,Yt.g,Yt.b,Et),b.copy(Yt),E=Et),m=O,T=!1}function ft(O,pt){O.side===Ue?Nt(n.CULL_FACE):St(n.CULL_FACE);let Q=O.side===xn;pt&&(Q=!Q),Pt(Q),O.blending===Ks&&O.transparent===!1?bt(cs):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;a.setTest(mt),mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(O){R!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),R=O)}function wt(O){O!==Qu?(St(n.CULL_FACE),O!==P&&(O===Kc?n.cullFace(n.BACK):O===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),P=O}function Ft(O){O!==I&&(U&&n.lineWidth(O),I=O)}function Gt(O,pt,Q){O?(St(n.POLYGON_OFFSET_FILL),(A!==pt||L!==Q)&&(A=pt,L=Q,o.getReversed()&&(pt=-pt,Q=-Q),n.polygonOffset(pt,Q))):Nt(n.POLYGON_OFFSET_FILL)}function ne(O){O?St(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=n.TEXTURE0+B-1),G!==O&&(n.activeTexture(O),G=O)}function re(O,pt,Q){Q===void 0&&(G===null?Q=n.TEXTURE0+B-1:Q=G);let mt=W[Q];mt===void 0&&(mt={type:void 0,texture:void 0},W[Q]=mt),(mt.type!==O||mt.texture!==pt)&&(G!==Q&&(n.activeTexture(Q),G=Q),n.bindTexture(O,pt||At[O]),mt.type=O,mt.texture=pt)}function $(){let O=W[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function it(){try{n.texSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function Y(){try{n.texSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function ht(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function yt(){try{n.texStorage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function D(){try{n.texStorage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function C(){try{n.texImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function q(){try{n.texImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function gt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function st(O,pt){u[O]!==pt&&(n.pixelStorei(O,pt),u[O]=pt)}function lt(O){z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function tt(O){Z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function rt(O,pt){let Q=c.get(pt);Q===void 0&&(Q=new WeakMap,c.set(pt,Q));let mt=Q.get(O);mt===void 0&&(mt=n.getUniformBlockIndex(pt,O.name),n.uniformBlockBinding(pt,mt,mt),Q.set(O,mt))}function nt(O,pt,Q){let Mt=c.get(pt).get(O);l[Mt]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,Q),l[Mt]=Q)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,W={},f={},l={},d=new WeakMap,p=[],S=null,g=!1,m=null,v=null,M=null,x=null,_=null,w=null,y=null,b=new Vt(0,0,0),E=0,T=!1,R=null,P=null,I=null,A=null,L=null,z.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Nt,bindFramebuffer:jt,drawBuffers:Lt,useProgram:_t,setBlending:bt,setMaterial:ft,setFlipSided:Pt,setCullFace:wt,setLineWidth:Ft,setPolygonOffset:Gt,setScissorTest:ne,activeTexture:Wt,bindTexture:re,unbindTexture:$,compressedTexImage2D:Tt,compressedTexImage3D:xt,texImage2D:C,texImage3D:q,pixelStorei:st,getParameter:gt,updateUBOMapping:rt,uniformBlockBinding:nt,texStorage2D:yt,texStorage3D:D,texSubImage2D:it,texSubImage3D:Y,compressedTexSubImage2D:at,compressedTexSubImage3D:ht,scissor:lt,viewport:tt,reset:ct}}function Qy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,S=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return g?new OffscreenCanvas(D,C):vr("canvas")}function v(D,C,q){let gt=1,st=yt(D);if((st.width>q||st.height>q)&&(gt=q/Math.max(st.width,st.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(gt*st.width),tt=Math.floor(gt*st.height);f===void 0&&(f=m(lt,tt));let rt=C?m(lt,tt):f;return rt.width=lt,rt.height=tt,rt.getContext("2d").drawImage(D,0,0,lt,tt),oe("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+lt+"x"+tt+")."),rt}else return"data"in D&&oe("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function M(D){return D.generateMipmaps}function x(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,C,q,gt,st,lt=!1){if(D!==null){if(n[D]!==void 0)return n[D];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let tt;gt&&(tt=t.get("EXT_texture_norm16"),tt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=C;if(C===n.RED&&(q===n.FLOAT&&(rt=n.R32F),q===n.HALF_FLOAT&&(rt=n.R16F),q===n.UNSIGNED_BYTE&&(rt=n.R8),q===n.UNSIGNED_SHORT&&tt&&(rt=tt.R16_EXT),q===n.SHORT&&tt&&(rt=tt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.R8UI),q===n.UNSIGNED_SHORT&&(rt=n.R16UI),q===n.UNSIGNED_INT&&(rt=n.R32UI),q===n.BYTE&&(rt=n.R8I),q===n.SHORT&&(rt=n.R16I),q===n.INT&&(rt=n.R32I)),C===n.RG&&(q===n.FLOAT&&(rt=n.RG32F),q===n.HALF_FLOAT&&(rt=n.RG16F),q===n.UNSIGNED_BYTE&&(rt=n.RG8),q===n.UNSIGNED_SHORT&&tt&&(rt=tt.RG16_EXT),q===n.SHORT&&tt&&(rt=tt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RG8UI),q===n.UNSIGNED_SHORT&&(rt=n.RG16UI),q===n.UNSIGNED_INT&&(rt=n.RG32UI),q===n.BYTE&&(rt=n.RG8I),q===n.SHORT&&(rt=n.RG16I),q===n.INT&&(rt=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),q===n.UNSIGNED_INT&&(rt=n.RGB32UI),q===n.BYTE&&(rt=n.RGB8I),q===n.SHORT&&(rt=n.RGB16I),q===n.INT&&(rt=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),q===n.UNSIGNED_INT&&(rt=n.RGBA32UI),q===n.BYTE&&(rt=n.RGBA8I),q===n.SHORT&&(rt=n.RGBA16I),q===n.INT&&(rt=n.RGBA32I)),C===n.RGB&&(q===n.UNSIGNED_SHORT&&tt&&(rt=tt.RGB16_EXT),q===n.SHORT&&tt&&(rt=tt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),C===n.RGBA){let nt=lt?_r:Se.getTransfer(st);q===n.FLOAT&&(rt=n.RGBA32F),q===n.HALF_FLOAT&&(rt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(rt=nt===Pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&tt&&(rt=tt.RGBA16_EXT),q===n.SHORT&&tt&&(rt=tt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(D,C){let q;return D?C===null||C===Jn||C===fs?q=n.DEPTH24_STENCIL8:C===Bn?q=n.DEPTH32F_STENCIL8:C===Qs&&(q=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Jn||C===fs?q=n.DEPTH_COMPONENT24:C===Bn?q=n.DEPTH_COMPONENT32F:C===Qs&&(q=n.DEPTH_COMPONENT16),q}function b(D,C){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==We?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=new WeakRef(D);i.get(D).__ref=C,p.add(C),S.register(D,C,C)}function T(D){let C=i.get(D).__ref;C!==void 0&&(p.delete(C),S.unregister(C))}function R(D){I(D.target)}function P(D){A(D.target)}function I(D){D.removeEventListener("dispose",R),T(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",P),T(D),F(D)}function L(){for(let D of p){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):I(C))}p.clear(),u.clear()}function B(D){let C=i.get(D);if(C.__webglInit===void 0)return;let q=D.source,gt=d.get(q);if(gt){let st=gt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&U(D),Object.keys(gt).length===0&&d.delete(q)}i.remove(D)}function U(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let q=D.source,gt=d.get(q);delete gt[C.__cacheKey],o.memory.textures--}function F(D){let C=i.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&I(q),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let lt=0;lt<C.__webglFramebuffer[st].length;lt++)n.deleteFramebuffer(C.__webglFramebuffer[st][lt]);else n.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)n.deleteFramebuffer(C.__webglFramebuffer[st]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let gt=D.textures;for(let st=0,lt=gt.length;st<lt;st++){let tt=i.get(gt[st]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(gt[st])}i.remove(D)}let k=0;function G(){k=0}function W(){return k}function H(D){k=D}function J(){let D=k;return D>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function z(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function Z(D,C){let q=i.get(D);if(D.isVideoTexture&&at(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let gt=D.image;if(gt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,D,C);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function et(D,C){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ft(q,D,C);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function At(D,C){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ft(q,D,C);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function St(D,C){let q=i.get(D);if(D.version>0&&q.__version!==D.version){Pt(q,D,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}let Nt={[Ii]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},jt={[on]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[yn]:n.LINEAR_MIPMAP_LINEAR},Lt={[Tf]:n.NEVER,[xh]:n.ALWAYS,[Af]:n.LESS,[mh]:n.LEQUAL,[Ef]:n.EQUAL,[gh]:n.GEQUAL,[Cf]:n.GREATER,[Rf]:n.NOTEQUAL};function _t(D,C){if(C.type===Bn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===We||C.magFilter===Ya||C.magFilter===$r||C.magFilter===yn||C.minFilter===We||C.minFilter===Ya||C.minFilter===$r||C.minFilter===yn)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Nt[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Nt[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Nt[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,jt[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,jt[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===on||C.minFilter!==$r&&C.minFilter!==yn||C.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ct(D,C){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",R),E(C));let gt=C.source,st=d.get(gt);st===void 0&&(st={},d.set(gt,st));let lt=z(C);if(lt!==D.__cacheKey){st[lt]===void 0&&(st[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[lt].usedTimes++;let tt=st[D.__cacheKey];tt!==void 0&&(st[D.__cacheKey].usedTimes--,tt.usedTimes===0&&U(C)),D.__cacheKey=lt,D.__webglTexture=st[lt].texture}return q}function K(D,C,q){return Math.floor(Math.floor(D/q)/C)}function bt(D,C,q,gt){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,q,gt,C.data);else{lt.sort((O,pt)=>O.start-pt.start);let tt=0;for(let O=1;O<lt.length;O++){let pt=lt[tt],Q=lt[O],mt=pt.start+pt.count,Mt=K(Q.start,C.width,4),It=K(pt.start,C.width,4);Q.start<=mt+1&&Mt===It&&K(Q.start+Q.count-1,C.width,4)===Mt?pt.count=Math.max(pt.count,Q.start+Q.count-pt.start):(++tt,lt[tt]=Q)}lt.length=tt+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let O=0,pt=lt.length;O<pt;O++){let Q=lt[O],mt=Math.floor(Q.start/4),Mt=Math.ceil(Q.count/4),It=mt%C.width,Ut=Math.floor(mt/C.width),Yt=Mt,Et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,It,Ut,Yt,Et,q,gt,C.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function ft(D,C,q){let gt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(gt=n.TEXTURE_3D);let st=Ct(D,C),lt=C.source;e.bindTexture(gt,D.__webglTexture,n.TEXTURE0+q);let tt=i.get(lt);if(lt.version!==tt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Et=Se.getPrimaries(Se.workingColorSpace),kt=C.colorSpace===vi?null:Se.getPrimaries(C.colorSpace),Qt=C.colorSpace===vi||Et===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let nt=v(C.image,!1,s.maxTextureSize);nt=ht(C,nt);let ct=r.convert(C.format,C.colorSpace),O=r.convert(C.type),pt=w(C.internalFormat,ct,O,C.normalized,C.colorSpace,C.isVideoTexture);_t(gt,C);let Q,mt=C.mipmaps,Mt=C.isVideoTexture!==!0,It=tt.__version===void 0||st===!0,Ut=lt.dataReady,Yt=b(C,nt);if(C.isDepthTexture)pt=y(C.format===_i,C.type),It&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,pt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,pt,nt.width,nt.height,0,ct,O,null));else if(C.isDataTexture)if(mt.length>0){Mt&&It&&e.texStorage2D(n.TEXTURE_2D,Yt,pt,mt[0].width,mt[0].height);for(let Et=0,kt=mt.length;Et<kt;Et++)Q=mt[Et],Mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Q.width,Q.height,ct,O,Q.data):e.texImage2D(n.TEXTURE_2D,Et,pt,Q.width,Q.height,0,ct,O,Q.data);C.generateMipmaps=!1}else Mt?(It&&e.texStorage2D(n.TEXTURE_2D,Yt,pt,nt.width,nt.height),Ut&&bt(C,nt,ct,O)):e.texImage2D(n.TEXTURE_2D,0,pt,nt.width,nt.height,0,ct,O,nt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Mt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,pt,mt[0].width,mt[0].height,nt.depth);for(let Et=0,kt=mt.length;Et<kt;Et++)if(Q=mt[Et],C.format!==Kn)if(ct!==null)if(Mt){if(Ut)if(C.layerUpdates.size>0){let Qt=Eh(Q.width,Q.height,C.format,C.type);for(let Ot of C.layerUpdates){let se=Q.data.subarray(Ot*Qt/Q.data.BYTES_PER_ELEMENT,(Ot+1)*Qt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,Ot,Q.width,Q.height,1,ct,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,nt.depth,ct,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,pt,Q.width,Q.height,nt.depth,0,Q.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,nt.depth,ct,O,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,pt,Q.width,Q.height,nt.depth,0,ct,O,Q.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Mt&&It&&e.texStorage2D(n.TEXTURE_2D,Yt,pt,mt[0].width,mt[0].height);for(let Et=0,kt=mt.length;Et<kt;Et++)Q=mt[Et],C.format!==Kn?ct!==null?Mt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,Q.width,Q.height,ct,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,pt,Q.width,Q.height,0,Q.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Q.width,Q.height,ct,O,Q.data):e.texImage2D(n.TEXTURE_2D,Et,pt,Q.width,Q.height,0,ct,O,Q.data)}else if(C.isDataArrayTexture)if(Mt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,pt,nt.width,nt.height,nt.depth),Ut)if(C.layerUpdates.size>0){let Et=Eh(nt.width,nt.height,C.format,C.type);for(let kt of C.layerUpdates){let Qt=nt.data.subarray(kt*Et/nt.data.BYTES_PER_ELEMENT,(kt+1)*Et/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,nt.width,nt.height,1,ct,O,Qt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ct,O,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,pt,nt.width,nt.height,nt.depth,0,ct,O,nt.data);else if(C.isData3DTexture)Mt?(It&&e.texStorage3D(n.TEXTURE_3D,Yt,pt,nt.width,nt.height,nt.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ct,O,nt.data)):e.texImage3D(n.TEXTURE_3D,0,pt,nt.width,nt.height,nt.depth,0,ct,O,nt.data);else if(C.isFramebufferTexture){if(It)if(Mt)e.texStorage2D(n.TEXTURE_2D,Yt,pt,nt.width,nt.height);else{let Et=nt.width,kt=nt.height;for(let Qt=0;Qt<Yt;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,pt,Et,kt,0,ct,O,null),Et>>=1,kt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let Et=n.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),nt.parentNode!==Et){Et.appendChild(nt),u.add(C),Et.onpaint=kt=>{let Qt=kt.changedElements;for(let Ot of u)Qt.includes(Ot.image)&&(Ot.needsUpdate=!0)},Et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let Qt=n.RGBA,Ot=n.RGBA,se=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qt,Ot,se,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Mt&&It){let Et=yt(mt[0]);e.texStorage2D(n.TEXTURE_2D,Yt,pt,Et.width,Et.height)}for(let Et=0,kt=mt.length;Et<kt;Et++)Q=mt[Et],Mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,ct,O,Q):e.texImage2D(n.TEXTURE_2D,Et,pt,ct,O,Q);C.generateMipmaps=!1}else if(Mt){if(It){let Et=yt(nt);e.texStorage2D(n.TEXTURE_2D,Yt,pt,Et.width,Et.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,O,nt)}else e.texImage2D(n.TEXTURE_2D,0,pt,ct,O,nt);M(C)&&C.mipmapsAutoUpdate===!0&&x(gt),tt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Pt(D,C,q){if(C.image.length!==6)return;let gt=Ct(D,C),st=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let lt=i.get(st);if(st.version!==lt.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);let tt=Se.getPrimaries(Se.workingColorSpace),rt=C.colorSpace===vi?null:Se.getPrimaries(C.colorSpace),nt=C.colorSpace===vi||tt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ct=C.isCompressedTexture||C.image[0].isCompressedTexture,O=C.image[0]&&C.image[0].isDataTexture,pt=[];for(let Ot=0;Ot<6;Ot++)!ct&&!O?pt[Ot]=v(C.image[Ot],!0,s.maxCubemapSize):pt[Ot]=O?C.image[Ot].image:C.image[Ot],pt[Ot]=ht(C,pt[Ot]);let Q=pt[0],mt=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),It=w(C.internalFormat,mt,Mt,C.normalized,C.colorSpace),Ut=C.isVideoTexture!==!0,Yt=lt.__version===void 0||gt===!0,Et=st.dataReady,kt=b(C,Q);_t(n.TEXTURE_CUBE_MAP,C);let Qt;if(C.isDepthTexture){if(It=y(C.format===_i,C.type),Yt)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,Q.width,Q.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,Q.width,Q.height,0,mt,Mt,null)}else if(ct){Ut&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,It,Q.width,Q.height);for(let Ot=0;Ot<6;Ot++){Qt=pt[Ot].mipmaps;for(let se=0;se<Qt.length;se++){let de=Qt[se];C.format!==Kn?mt!==null?Ut?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,0,0,de.width,de.height,mt,de.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,It,de.width,de.height,0,de.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,0,0,de.width,de.height,mt,Mt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,It,de.width,de.height,0,mt,Mt,de.data)}}}else{if(Qt=C.mipmaps,Ut&&Yt){Qt.length>0&&kt++;let Ot=yt(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,It,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(O){Ut?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,pt[Ot].width,pt[Ot].height,mt,Mt,pt[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,pt[Ot].width,pt[Ot].height,0,mt,Mt,pt[Ot].data);for(let se=0;se<Qt.length;se++){let ge=Qt[se].image[Ot].image;Ut?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,0,0,ge.width,ge.height,mt,Mt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,It,ge.width,ge.height,0,mt,Mt,ge.data)}}else{Ut?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,mt,Mt,pt[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,mt,Mt,pt[Ot]);for(let se=0;se<Qt.length;se++){let de=Qt[se];Ut?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,0,0,mt,Mt,de.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,It,mt,Mt,de.image[Ot])}}}M(C)&&C.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),lt.__version=st.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function wt(D,C,q,gt,st,lt){let tt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),nt=w(q.internalFormat,tt,rt,q.normalized,q.colorSpace),ct=i.get(C),O=i.get(q);if(O.__renderTarget=C,!ct.__hasExternalTextures){let pt=Math.max(1,C.width>>lt),Q=Math.max(1,C.height>>lt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,lt,nt,pt,Q,C.depth,0,tt,rt,null):e.texImage2D(st,lt,nt,pt,Q,0,tt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Y(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,st,O.__webglTexture,0,it(C)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,st,O.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(D,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let gt=C.depthTexture,st=gt&&gt.isDepthTexture?gt.type:null,lt=y(C.stencilBuffer,st),tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(C),lt,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(C),lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,lt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,D)}else{let gt=C.textures;for(let st=0;st<gt.length;st++){let lt=gt[st],tt=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),nt=w(lt.internalFormat,tt,rt,lt.normalized,lt.colorSpace);Y(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(C),nt,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(C),nt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,nt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(D,C,q){let gt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(C.depthTexture);st.__renderTarget=C;let lt=gt?C.depthTexture.image[0]:C.depthTexture.image;(!st.__webglTexture||lt.width!==C.width||lt.height!==C.height)&&(lt.width=C.width,lt.height=C.height,C.depthTexture.needsUpdate=!0),gt?St(C.depthTexture,0):Z(C.depthTexture,0);let tt=st.__webglTexture,rt=it(C),nt=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ct=C.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===mi)Y(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,nt,tt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,ct,nt,tt,0);else if(C.depthTexture.format===_i)Y(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,nt,tt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,ct,nt,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(D){let C=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let gt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),gt){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,gt.removeEventListener("dispose",st)};gt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=gt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Gt(C.__webglFramebuffer[gt],D,gt);else D.texture.mipmaps.length>0?Gt(C.__webglFramebuffer[0],D,0):Gt(C.__webglFramebuffer,D,0);else if(q){C.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[gt]),C.__webglDepthbuffer[gt]===void 0)C.__webglDepthbuffer[gt]=n.createRenderbuffer(),Ft(C.__webglDepthbuffer[gt],D,!1);else{let st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ft(C.__webglDepthbuffer,D,!1);else{let st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(D,C,q){let gt=i.get(D);C!==void 0&&wt(gt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ne(D)}function re(D){let C=D.texture,q=i.get(D),gt=i.get(C);D.addEventListener("dispose",P),E(D);let st=D.textures,lt=D.isWebGLCubeRenderTarget===!0,tt=st.length>1;if(tt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=C.version,o.memory.textures++),lt){q.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0){q.__webglFramebuffer[rt]=[];for(let nt=0;nt<C.mipmaps.length;nt++)q.__webglFramebuffer[rt][nt]=n.createFramebuffer()}else q.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){q.__webglFramebuffer=[];for(let rt=0;rt<C.mipmaps.length;rt++)q.__webglFramebuffer[rt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(tt)for(let rt=0,nt=st.length;rt<nt;rt++){let ct=i.get(st[rt]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Y(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let rt=0;rt<st.length;rt++){let nt=st[rt];q.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[rt]);let ct=r.convert(nt.format,nt.colorSpace),O=r.convert(nt.type),pt=w(nt.internalFormat,ct,O,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),Q=it(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,pt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,q.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),_t(n.TEXTURE_CUBE_MAP,C);for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)wt(q.__webglFramebuffer[rt][nt],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,nt);else wt(q.__webglFramebuffer[rt],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(C)?x(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let rt=0,nt=st.length;rt<nt;rt++){let ct=st[rt],O=i.get(ct),pt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,O.__webglTexture),_t(pt,ct),wt(q.__webglFramebuffer,D,ct,n.COLOR_ATTACHMENT0+rt,pt,0),M(ct)&&x(pt)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,gt.__webglTexture),_t(rt,C),C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)wt(q.__webglFramebuffer[nt],D,C,n.COLOR_ATTACHMENT0,rt,nt);else wt(q.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,rt,0);M(C)?x(rt):C.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ne(D)}function $(D){let C=D.textures;for(let q=0,gt=C.length;q<gt;q++){let st=C[q];if(M(st)&&st.mipmapsAutoUpdate===!0){let lt=_(D),tt=i.get(st).__webglTexture;e.bindTexture(lt,tt),x(lt),e.unbindTexture()}}}let Tt=[];function xt(D){if(D.samples>0){if(Y(D)===!1){let C=D.textures,q=D.width,gt=D.height,st=n.COLOR_BUFFER_BIT,lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=i.get(D),rt=C.length>1;if(rt)for(let ct=0;ct<C.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let ct=0;ct<C.length;ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);let O=i.get(C[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,q,gt,0,0,q,gt,st,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Tt.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let ct=0;ct<C.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);let O=i.get(C[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function it(D){return Math.min(s.maxSamples,D.samples)}function Y(D){let C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function at(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function ht(D,C){let q=D.colorSpace,gt=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==yr&&q!==vi&&(Se.getTransfer(q)===Pe?(gt!==Kn||st!==Sn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",q)),C}function yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=G,this.getTextureUnits=W,this.setTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=et,this.setTexture3D=At,this.setTextureCube=St,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Y,this.dispose=L}function t_(n,t){function e(i,s=vi){let r,o=Se.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ch)return n.BYTE;if(i===hh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===ph)return n.RGB;if(i===Kn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===zi)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===$a)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===Qr||i===to||i===eo||i===no)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol||i===al||i===ll||i===io||i===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===al)return r.COMPRESSED_R11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===_l||i===vl||i===Ml||i===bl||i===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Tl||i===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wl)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===Cl||i===so||i===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===El)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ze({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends qn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,S=typeof XRWebGLBinding<"u",g=new Fh,m={},v=e.getContextAttributes(),M=null,x=null,_=[],w=[],y=new Bt,b=null,E=null,T=new rn;T.viewport=new De;let R=new rn;R.viewport=new De;let P=[T,R],I=new Va,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=_[z];return Z===void 0&&(Z=new Hs,_[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=_[z];return Z===void 0&&(Z=new Hs,_[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=_[z];return Z===void 0&&(Z=new Hs,_[z]=Z),Z.getHandSpace()};function B(z){let Z=w.indexOf(z.inputSource);if(Z===-1)return;let et=_[Z];et!==void 0&&(et.update(z.inputSource,z.frame,c||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",F);for(let z=0;z<_.length;z++){let Z=w[z];Z!==null&&(w[z]=null,_[z].disconnect(Z))}A=null,L=null,g.reset();for(let z in m)delete m[z];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,x=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,At=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?_i:mi,At=v.stencil?fs:Jn);let Nt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new gn(f.textureWidth,f.textureHeight,{format:Kn,type:Sn,depthTexture:new yi(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(z){for(let Z=0;Z<z.removed.length;Z++){let et=z.removed[Z],At=w.indexOf(et);At>=0&&(w[At]=null,_[At].disconnect(et))}for(let Z=0;Z<z.added.length;Z++){let et=z.added[Z],At=w.indexOf(et);if(At===-1){for(let Nt=0;Nt<_.length;Nt++)if(Nt>=w.length){w.push(et),At=Nt;break}else if(w[Nt]===null){w[Nt]=et,At=Nt;break}if(At===-1)break}let St=_[At];St&&St.connect(et)}}function k(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Z=z.near,et=z.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(et=g.depthFar)),I.near=R.near=T.near=Z,I.far=R.far=T.far=et,(A!==I.near||L!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),A=I.near,L=I.far),I.layers.mask=z.layers.mask|6,T.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let At=z.parent,St=I.cameras;k(I,At);for(let Nt=0;Nt<St.length;Nt++)k(St[Nt],At);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),G(z,I,At)};function G(z,Z,et){et===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return m[z]};let W=null;function H(z,Z){if(h=Z.getViewerPose(c||o),p=Z,h!==null){let et=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let At=!1;et.length!==I.cameras.length&&(I.cameras.length=0,At=!0);for(let Lt=0;Lt<et.length;Lt++){let _t=et[Lt],Ct=null;if(d!==null)Ct=d.getViewport(_t);else{let bt=u.getViewSubImage(f,_t);Ct=bt.viewport,Lt===0&&(t.setRenderTargetTextures(x,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(x))}let K=P[Lt];K===void 0&&(K=new rn,K.layers.enable(Lt),K.viewport=new De,P[Lt]=K),K.matrix.fromArray(_t.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(_t.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Lt===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),At===!0&&I.cameras.push(K)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let Lt=u.getDepthInformation(et[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(St&&St.includes("camera-access")&&S){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<et.length;Lt++){let _t=et[Lt].camera;if(_t){let Ct=m[_t];Ct||(Ct=new Rr,m[_t]=Ct);let K=u.getCameraImage(_t);Ct.sourceTexture=K}}}}for(let et=0;et<_.length;et++){let At=w[et],St=_[et];At!==null&&St!==void 0&&St.update(At,Z,c||o)}W&&W(z,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let J=new fd;J.setAnimationLoop(H),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}},i_=new ce,bd=new fe;bd.set(-1,0,0,0,1,0,0,0,1);function s_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,wh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,x=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(n,t,e,i){let s={},r={};function o(v,M){let x=M.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,M){let x=s[v.id];x===void 0&&(p(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(v,_);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=n.createBuffer(),x=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,x,_),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],x=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,y=x.length;w<y;w++){let b=x[w];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)h(b[E],w,E,_);else h(b,w,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,x,_){if(f(v,M,x,_)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let E=0;E<y.length;E++){let T=y[E],R=S(T,!0);u(T,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,x){typeof v=="number"||typeof v=="boolean"?M[x]=v:v.isMatrix3?(M[x]=v.elements[0],M[x+1]=v.elements[1],M[x+2]=v.elements[2],M[x+3]=0,M[x+4]=v.elements[3],M[x+5]=v.elements[4],M[x+6]=v.elements[5],M[x+7]=0,M[x+8]=v.elements[6],M[x+9]=v.elements[7],M[x+10]=v.elements[8],M[x+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-x),x):v.toArray(M,x)}function f(v,M,x,_){let w=v.value,y=M+"_"+x;if(Array.isArray(w)){_[y]===void 0&&(_[y]=[]);let b=_[y],E=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(E=!0);return E}return d(w,_,y)}function d(v,M,x){if(M[x]===void 0)return typeof v=="number"||typeof v=="boolean"?M[x]=v:ArrayBuffer.isView(v)?M[x]=v.slice():M[x]=v.clone(),!0;{let _=M[x];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return M[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function p(v){let M=v.uniforms,x=0,_=16;for(let y=0,b=M.length;y<b;y++){let E=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,R=E.length;T<R;T++){let P=E[T],I=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(M[y])||Array.isArray(P.value),L=x;for(let U=0,F=I.length;U<F;U++){let k=I[U],G=S(k,A),W=x%_,H=W%G.boundary,J=W+H;x+=H,J!==0&&_-J<G.storage&&(x+=_-J),U===0&&(L=x),x+=G.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((x-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let w=x%_;return w>0&&(x+=_-w),v.__size=x,v.__cache={},this}function S(v,M){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let M=v.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function a_(){return si===null&&(si=new Yn(o_,16,16,Vi,jn),si.name="DFG_LUT",si.minFilter=We,si.magFilter=We,si.wrapS=ti,si.wrapT=ti,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Dl=class{constructor(t={}){let{canvas:e=If(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let S=d,g=new Set([Qa,$a,Ka]),m=new Set([Sn,Jn,Qs,fs,Ja,ja]),v=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},_=null,w=null,y=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,P=null,I=null,A=null,L=null;this._outputColorSpace=Pn;let B=0,U=0,F=null,k=-1,G=null,W=new De,H=new De,J=null,z=new Vt(0),Z=0,et=e.width,At=e.height,St=1,Nt=null,jt=null,Lt=new De(0,0,et,At),_t=new De(0,0,et,At),Ct=!1,K=new dn,bt=new ga,ft=!1,Pt=!1,wt=new ce,Ft=new V,Gt=new De,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function re(){return F===null?St:1}let $=i;function Tt(N,X){return e.getContext(N,X)}let xt,it,Y,at,ht,yt,D,C,q,gt,st,lt,tt,rt,nt,ct,O,pt,Q,mt,Mt,It,Ut;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),$===null){let X="webgl2";if($=Tt(X,N),$===null)throw Tt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(N){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ue("WebGLRenderer: "+N.message),N}function Yt(){xt=new yx($),xt.init(),Mt=new t_($,xt),it=new ax($,xt,t,Mt),Y=new $y($,xt),it.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),I=$.createFramebuffer(),A=$.createFramebuffer(),L=$.createFramebuffer(),at=new Mx($),ht=new By,yt=new Qy($,xt,Y,ht,it,Mt,at),D=new xx(T),C=new S0($),It=new rx($,C),q=new _x($,C,at,It),gt=new Sx($,q,C,It,at),pt=new bx($,it,yt),nt=new lx(ht),st=new Oy(T,D,xt,it,It,nt),lt=new s_(T,ht),tt=new zy,rt=new qy(xt),O=new sx(T,D,Y,gt,p,l),ct=new Ky(T,gt,it),Ut=new r_($,at,it,Y),Q=new ox($,xt,at),mt=new vx($,xt,at),at.programs=st.programs,T.capabilities=it,T.extensions=xt,T.properties=ht,T.renderLists=tt,T.shadowMap=ct,T.state=Y,T.info=at}S!==Sn&&(E=new Tx(S,e.width,e.height,a,s,r));let Et=new Oh(T,$);this.xr=Et,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let N=xt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(N){N!==void 0&&(St=N,this.setSize(et,At,!1))},this.getSize=function(N){return N.set(et,At)},this.setSize=function(N,X,dt=!0){if(Et.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}et=N,At=X,e.width=Math.floor(N*St),e.height=Math.floor(X*St),dt===!0&&(e.style.width=N+"px",e.style.height=X+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(et*St,At*St).floor()},this.setDrawingBufferSize=function(N,X,dt){et=N,At=X,St=dt,e.width=Math.floor(N*dt),e.height=Math.floor(X*dt),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(S===Sn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(W)},this.getViewport=function(N){return N.copy(Lt)},this.setViewport=function(N,X,dt,ot){N.isVector4?Lt.set(N.x,N.y,N.z,N.w):Lt.set(N,X,dt,ot),Y.viewport(W.copy(Lt).multiplyScalar(re()).round())},this.getScissor=function(N){return N.copy(_t)},this.setScissor=function(N,X,dt,ot){N.isVector4?_t.set(N.x,N.y,N.z,N.w):_t.set(N,X,dt,ot),Y.scissor(H.copy(_t).multiplyScalar(re()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(N){Y.setScissorTest(Ct=N)},this.setOpaqueSort=function(N){Nt=N},this.setTransparentSort=function(N){jt=N},this.getClearColor=function(N){return N.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,dt=!0){let ot=0;if(N){let ut=!1;if(F!==null){let Ht=F.texture.format;ut=g.has(Ht)}if(ut){let Ht=F.texture.type,Rt=m.has(Ht),vt=O.getClearColor(),Dt=O.getClearAlpha(),qt=vt.r,Jt=vt.g,le=vt.b;Rt?(v[0]=qt,v[1]=Jt,v[2]=le,v[3]=Dt,$.clearBufferuiv($.COLOR,0,v)):(M[0]=qt,M[1]=Jt,M[2]=le,M[3]=Dt,$.clearBufferiv($.COLOR,0,M))}else ot|=$.COLOR_BUFFER_BIT}X&&(ot|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ot|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&$.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),O.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),ht.dispose(),D.dispose(),gt.dispose(),q.dispose(),It.dispose(),Ut.dispose(),st.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ge),Et.removeEventListener("sessionend",ln),Le.stop()};function kt(N){N.preventDefault(),_h("WebGLRenderer: Context Lost."),R=!0}function Qt(){_h("WebGLRenderer: Context Restored."),R=!1;let N=at.autoReset,X=ct.enabled,dt=ct.autoUpdate,ot=ct.needsUpdate,ut=ct.type;Yt(),at.autoReset=N,ct.enabled=X,ct.autoUpdate=dt,ct.needsUpdate=ot,ct.type=ut}function Ot(N){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function se(N){let X=N.target;X.removeEventListener("dispose",se),de(X)}function de(N){ge(N),ht.remove(N)}function ge(N){let X=ht.get(N).programs;X!==void 0&&(X.forEach(function(dt){st.releaseProgram(dt)}),N.isShaderMaterial&&st.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,dt,ot,ut,Ht){X===null&&(X=ne);let Rt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,vt=zt(N,X,dt,ot,ut);Y.setMaterial(ot,Rt);let Dt=dt.index,qt=1;if(ot.wireframe===!0){if(Dt=q.getWireframeAttribute(dt),Dt===void 0)return;qt=2}let Jt=dt.drawRange,le=dt.attributes.position,Kt=Jt.start*qt,he=(Jt.start+Jt.count)*qt;Ht!==null&&(Kt=Math.max(Kt,Ht.start*qt),he=Math.min(he,(Ht.start+Ht.count)*qt)),Dt!==null?(Kt=Math.max(Kt,0),he=Math.min(he,Dt.count)):le!=null&&(Kt=Math.max(Kt,0),he=Math.min(he,le.count));let Ae=he-Kt;if(Ae<0||Ae===1/0)return;It.setup(ut,ot,vt,dt,Dt);let Me,be=Q;if(Dt!==null&&(Me=C.get(Dt),be=mt,be.setIndex(Me)),ut.isMesh)ot.wireframe===!0?(Y.setLineWidth(ot.wireframeLinewidth*re()),be.setMode($.LINES)):be.setMode($.TRIANGLES);else if(ut.isLine){let Xe=ot.linewidth;Xe===void 0&&(Xe=1),Y.setLineWidth(Xe*re()),ut.isLineSegments?be.setMode($.LINES):ut.isLineLoop?be.setMode($.LINE_LOOP):be.setMode($.LINE_STRIP)}else ut.isPoints?be.setMode($.POINTS):ut.isSprite&&be.setMode($.TRIANGLES);if(ut.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))be.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Xe=ut._multiDrawStarts,te=ut._multiDrawCounts,ke=ut._multiDrawCount,pe=Dt?C.get(Dt).bytesPerElement:1,Vn=ht.get(ot).currentProgram.getUniforms();for(let He=0;He<ke;He++)Vn.setValue($,"_gl_DrawID",He),be.render(Xe[He]/pe,te[He])}else if(ut.isInstancedMesh)be.renderInstances(Kt,Ae,ut.count);else if(dt.isInstancedBufferGeometry){let Xe=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,te=Math.min(dt.instanceCount,Xe);be.renderInstances(Kt,Ae,te)}else be.render(Kt,Ae)};function Je(N,X,dt,ot){P!==null&&N.isNodeMaterial&&P.setObject(ot,N),ft===!0&&nt.setState(N,dt,!1),N.transparent===!0&&N.side===Ue&&N.forceSinglePass===!1?(N.side=xn,N.needsUpdate=!0,Ji(N,X,ot),N.side=ki,N.needsUpdate=!0,Ji(N,X,ot),N.side=Ue):Ji(N,X,ot)}this.compile=function(N,X,dt=null){dt===null&&(dt=N),P!==null&&P.renderStart(N,X,dt),w=rt.get(dt),w.init(X),b.push(w),dt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(X.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),N!==dt&&N.traverseVisible(function(ut){ut.isLight&&ut.layers.test(X.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Pt),ft===!0&&nt.setGlobalState(this.clippingPlanes,X),P!==null&&ct.render(w.state.shadowsArray,dt,X);let ot=new Set;return N.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Ht=ut.material;if(Ht)if(Array.isArray(Ht))for(let Rt=0;Rt<Ht.length;Rt++){let vt=Ht[Rt];Je(vt,dt,X,ut),ot.add(vt)}else Je(Ht,dt,X,ut),ot.add(Ht)}),w=b.pop(),P!==null&&P.renderEnd(),ot},this.compileAsync=function(N,X,dt=null){let ot=this.compile(N,X,dt);return new Promise(ut=>{function Ht(){if(ot.forEach(function(Rt){let Dt=ht.get(Rt).currentProgram;(Dt===void 0||Dt.isReady())&&ot.delete(Rt)}),ot.size===0){ut(N);return}setTimeout(Ht,10)}xt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let je=null;function nn(N){je&&je(N)}function Ge(){Le.stop()}function ln(){Le.start()}let Le=new fd;Le.setAnimationLoop(nn),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(N){je=N,Et.setAnimationLoop(N),N===null?Le.stop():Le.start()},Et.addEventListener("sessionstart",Ge),Et.addEventListener("sessionend",ln),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(N,X);let dt=Et.enabled===!0&&Et.isPresenting===!0,ot=E!==null&&(F===null||dt)&&E.begin(T,F);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(X),X=Et.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,X,F),w=rt.get(N,b.length),w.init(X),w.state.textureUnits=yt.getTextureUnits(),b.push(w),wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?bt.setFromArrayCamera(X):K.setFromProjectionMatrix(wt,On,X.reversedDepth),Pt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Pt),_=tt.get(N,y.length),_.init(),y.push(_),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Rt=T.xr.getDepthSensingMesh();Rt!==null&&Re(Rt,X,-1/0,T.sortObjects)}Re(N,X,0,T.sortObjects),_.finish(),P!==null&&P.updateLights(w.state.lightsArray),T.sortObjects===!0&&_.sort(Nt,jt),Wt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Wt&&O.addToRenderList(_,N),this.info.autoReset===!0&&this.info.reset(),ft===!0&&nt.beginShadows();let ut=w.state.shadowsArray;if(ct.render(ut,N,X),ft===!0&&nt.endShadows(),(ot&&E.hasRenderPass())===!1){let Rt=_.opaque,vt=_.transmissive;if(w.setupLights(),X.isArrayCamera){let Dt=X.cameras;if(vt.length>0)for(let qt=0,Jt=Dt.length;qt<Jt;qt++){let le=Dt[qt];wi(Rt,vt,N,le)}Wt&&O.render(N);for(let qt=0,Jt=Dt.length;qt<Jt;qt++){let le=Dt[qt];Ee(_,N,le,le.viewport)}}else vt.length>0&&wi(Rt,vt,N,X),Wt&&O.render(N),Ee(_,N,X)}F!==null&&U===0&&(yt.updateMultisampleRenderTarget(F),yt.updateRenderTargetMipmap(F)),ot&&E.end(T),N.isScene===!0&&N.onAfterRender(T,N,X),It.resetDefaultState(),k=-1,G=null,b.pop(),b.length>0?(w=b[b.length-1],yt.setTextureUnits(w.state.textureUnits),ft===!0&&nt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?_=y[y.length-1]:_=null,P!==null&&P.renderEnd()};function Re(N,X,dt,ot){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)dt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let Rt=X.isArrayCamera?bt:K;if(!N.frustumCulled||N.intersectsFrustum(Rt)){ot&&Gt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(wt);let vt=gt.update(N),Dt=N.material;Dt.visible&&_.push(N,vt,Dt,dt,Gt.z,null,X)}}else if(N.isMesh||N.isLine||N.isPoints){let Rt=X.isArrayCamera?bt:K;if(!N.frustumCulled||N.intersectsFrustum(Rt)){let vt=gt.update(N),Dt=N.material;if(ot&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Gt.copy(N.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Gt.copy(vt.boundingSphere.center)),Gt.applyMatrix4(N.matrixWorld).applyMatrix4(wt)),Array.isArray(Dt)){let qt=vt.groups;for(let Jt=0,le=qt.length;Jt<le;Jt++){let Kt=qt[Jt],he=Dt[Kt.materialIndex];he&&he.visible&&_.push(N,vt,he,dt,Gt.z,Kt,X)}}else Dt.visible&&_.push(N,vt,Dt,dt,Gt.z,null,X)}}}let Ht=N.children;for(let Rt=0,vt=Ht.length;Rt<vt;Rt++)Re(Ht[Rt],X,dt,ot)}function Ee(N,X,dt,ot){let{opaque:ut,transmissive:Ht,transparent:Rt}=N;w.setupLightsView(dt),ft===!0&&nt.setGlobalState(T.clippingPlanes,dt),ot&&Y.viewport(W.copy(ot)),ut.length>0&&bs(ut,X,dt),Ht.length>0&&bs(Ht,X,dt),Rt.length>0&&bs(Rt,X,dt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function wi(N,X,dt,ot){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ot.id]===void 0){let Kt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ot.id]=new gn(1,1,{generateMipmaps:!0,type:Kt?jn:Sn,minFilter:yn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Ht=w.state.transmissionRenderTarget[ot.id],Rt=ot.viewport||W;Ht.setSize(Rt.z*T.transmissionResolutionScale,Rt.w*T.transmissionResolutionScale);let vt=T.getRenderTarget(),Dt=T.getActiveCubeFace(),qt=T.getActiveMipmapLevel();T.setRenderTarget(Ht),T.getClearColor(z),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Wt&&O.render(dt);let Jt=T.toneMapping;T.toneMapping=ii;let le=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),w.setupLightsView(ot),ft===!0&&nt.setGlobalState(T.clippingPlanes,ot),bs(N,dt,ot),yt.updateMultisampleRenderTarget(Ht),yt.updateRenderTargetMipmap(Ht),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let he=0,Ae=X.length;he<Ae;he++){let Me=X[he],{object:be,geometry:Xe,material:te,group:ke}=Me;if(te.side===Ue&&be.layers.test(ot.layers)){let pe=te.side;te.side=xn,te.needsUpdate=!0,Ro(be,dt,ot,Xe,te,ke),te.side=pe,te.needsUpdate=!0,Kt=!0}}Kt===!0&&(yt.updateMultisampleRenderTarget(Ht),yt.updateRenderTargetMipmap(Ht))}T.setRenderTarget(vt,Dt,qt),T.setClearColor(z,Z),le!==void 0&&(ot.viewport=le),T.toneMapping=Jt}function bs(N,X,dt){let ot=X.isScene===!0?X.overrideMaterial:null;for(let ut=0,Ht=N.length;ut<Ht;ut++){let Rt=N[ut],{object:vt,geometry:Dt,group:qt}=Rt,Jt=Rt.material;Jt.allowOverride===!0&&ot!==null&&(Jt=ot),vt.layers.test(dt.layers)&&Ro(vt,X,dt,Dt,Jt,qt)}}function Ro(N,X,dt,ot,ut,Ht){P!==null&&ut.isNodeMaterial&&P.setObject(N,ut),N.onBeforeRender(T,X,dt,ot,ut,Ht),N.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ut.onBeforeRender(T,X,dt,ot,N,Ht),ut.transparent===!0&&ut.side===Ue&&ut.forceSinglePass===!1?(ut.side=xn,ut.needsUpdate=!0,T.renderBufferDirect(dt,X,ot,ut,N,Ht),ut.side=ki,ut.needsUpdate=!0,T.renderBufferDirect(dt,X,ot,ut,N,Ht),ut.side=Ue):T.renderBufferDirect(dt,X,ot,ut,N,Ht),N.onAfterRender(T,X,dt,ot,ut,Ht)}function Po(N){let X=0;for(let dt of N)dt.texture!==null&&X++;return X}function Ji(N,X,dt){X.isScene!==!0&&(X=ne);let ot=ht.get(N),ut=w.state.lights,Ht=w.state.shadowsArray,Rt=ut.state.version,vt=st.getParameters(N,ut.state,Ht,X,dt,w.state.lightProbeGridArray),Dt=st.getProgramCacheKey(vt),qt=ot.programs;ot.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,ot.fog=X.fog;let Jt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ot.envMap=D.get(N.envMap||ot.environment,Jt),ot.envMapRotation=ot.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,qt===void 0&&(N.addEventListener("dispose",se),qt=new Map,ot.programs=qt,ot.programVariants=new Map);let le=qt.get(Dt);if(le!==void 0){if(ot.currentProgram===le&&ot.lightsStateVersion===Rt)return Xt(N,vt),le}else vt.uniforms=st.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,dt,vt),N.onBeforeCompile(vt,T),le=st.acquireProgram(vt,Dt),qt.set(Dt,le),ot.uniforms=vt.uniforms;let Kt=ot.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=nt.uniform),Xt(N,vt),ot.needsLights=ie(N),ot.lightsStateVersion=Rt,ot.needsLights&&(Kt.ambientLightColor.value=ut.state.ambient,Kt.lightProbe.value=ut.state.probe,Kt.sunLights.value=ut.state.sun,Kt.sunLightShadows.value=ut.state.sunShadow,Kt.directionalLights.value=ut.state.directional,Kt.directionalLightShadows.value=ut.state.directionalShadow,Kt.spotLights.value=ut.state.spot,Kt.spotLightShadows.value=ut.state.spotShadow,Kt.rectAreaLights.value=ut.state.rectArea,Kt.ltc_1.value=ut.state.rectAreaLTC1,Kt.ltc_2.value=ut.state.rectAreaLTC2,Kt.pointLights.value=ut.state.point,Kt.pointLightShadows.value=ut.state.pointShadow,Kt.hemisphereLights.value=ut.state.hemi,Kt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Kt.sunShadowCascade.value=ut.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ut.state.spotLightMatrix,Kt.spotLightMap.value=ut.state.spotLightMap,Kt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ot.numLightProbeGrids=Po(w.state.lightProbeGridArray),ot.currentProgram=le,ot.uniformsList=null,le}function j(N,X,dt,ot,ut){let Ht=ht.get(N),Rt=Ht.currentProgram.id+","+ot+","+ut,vt=Ht.programVariants.get(Rt);return vt===void 0?(vt=Ji(N,X,dt),Ht.programVariants.set(Rt,vt)):(Ht.currentProgram=vt,Ht.uniformsList=null,Ht.outputColorSpace=ot,Ht.toneMapping=ut),vt}function Zt(N){if(N.uniformsList===null){let X=N.currentProgram.getUniforms();N.uniformsList=tr.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function Xt(N,X){let dt=ht.get(N);dt.outputColorSpace=X.outputColorSpace,dt.batching=X.batching,dt.batchingColor=X.batchingColor,dt.instancing=X.instancing,dt.instancingColor=X.instancingColor,dt.instancingMorph=X.instancingMorph,dt.skinning=X.skinning,dt.morphTargets=X.morphTargets,dt.morphNormals=X.morphNormals,dt.morphColors=X.morphColors,dt.morphTargetsCount=X.morphTargetsCount,dt.numClippingPlanes=X.numClippingPlanes,dt.numIntersection=X.numClipIntersection,dt.vertexAlphas=X.vertexAlphas,dt.vertexTangents=X.vertexTangents,dt.toneMapping=X.toneMapping}function zt(N,X,dt,ot,ut){X.isScene!==!0&&(X=ne),yt.resetTextureUnits();let Ht=X.fog,Rt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?X.environment:null,vt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Se.workingColorSpace,Dt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,qt=D.get(ot.envMap||Rt,Dt),Jt=ot.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,le=!!dt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Kt=!!dt.morphAttributes.position,he=!!dt.morphAttributes.normal,Ae=!!dt.morphAttributes.color,Me=ii;ot.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Me=T.toneMapping);let be=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Xe=be!==void 0?be.length:0,te=ht.get(ot),ke=w.state.lights;if(ft===!0&&(Pt===!0||N!==G)){let we=N===G&&ot.id===k;nt.setState(ot,N,we)}let pe=!1,Vn=!1;ot.version===te.__version?te.needsLights&&te.lightsStateVersion!==ke.state.version||ut.isBatchedMesh&&te.batching===!1||!ut.isBatchedMesh&&te.batching===!0||ut.isBatchedMesh&&te.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&te.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&te.instancing===!1||!ut.isInstancedMesh&&te.instancing===!0||ut.isSkinnedMesh&&te.skinning===!1||!ut.isSkinnedMesh&&te.skinning===!0||ut.isInstancedMesh&&te.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&te.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&te.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&te.instancingMorph===!1&&ut.morphTexture!==null||te.envMap!==qt||ot.fog===!0&&te.fog!==Ht||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==nt.numPlanes||te.numIntersection!==nt.numIntersection)||te.vertexAlphas!==Jt||te.vertexTangents!==le||te.morphTargets!==Kt||te.morphNormals!==he||te.morphColors!==Ae||te.morphTargetsCount!==Xe||te.numLightProbeGrids!==Po(w.state.lightProbeGridArray)?pe=!0:(te.outputColorSpace!==vt||te.toneMapping!==Me)&&(Vn=!0):(pe=!0,te.__version=ot.version);let He=te.currentProgram;(pe===!0||Vn===!0)&&(He=Vn===!0?j(ot,X,ut,vt,Me):Ji(ot,X,ut),P&&ot.isNodeMaterial&&P.onUpdateProgram(ot,He,te));let En=!1,$n=!1,mn=!1,ye=He.getUniforms(),Fe=te.uniforms;if(Y.useProgram(He.program)&&(En=!0,$n=!0,mn=!0),ot.id!==k&&(k=ot.id,$n=!0),En||G!==N){Y.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ye.setValue($,"projectionMatrix",N.projectionMatrix),ye.setValue($,"viewMatrix",N.matrixWorldInverse);let Oe=ye.map.cameraPosition;Oe!==void 0&&Oe.setValue($,Ft.setFromMatrixPosition(N.matrixWorld)),it.logarithmicDepthBuffer&&ye.setValue($,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ye.setValue($,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,$n=!0,mn=!0)}if(te.needsLights&&(ke.state.sunShadowMap.length>0&&ye.setValue($,"sunShadowMap",ke.state.sunShadowMap,yt),ke.state.directionalShadowMap.length>0&&ye.setValue($,"directionalShadowMap",ke.state.directionalShadowMap,yt),ke.state.spotShadowMap.length>0&&ye.setValue($,"spotShadowMap",ke.state.spotShadowMap,yt),ke.state.pointShadowMap.length>0&&ye.setValue($,"pointShadowMap",ke.state.pointShadowMap,yt)),ut.isSkinnedMesh){ye.setOptional($,ut,"bindMatrix"),ye.setOptional($,ut,"bindMatrixInverse");let we=ut.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ye.setValue($,"boneTexture",we.boneTexture,yt))}ut.isBatchedMesh&&(ye.setOptional($,ut,"batchingTexture"),ye.setValue($,"batchingTexture",ut._matricesTexture,yt),ye.setOptional($,ut,"batchingIdTexture"),ye.setValue($,"batchingIdTexture",ut._indirectTexture,yt),ye.setOptional($,ut,"batchingColorTexture"),ut._colorsTexture!==null&&ye.setValue($,"batchingColorTexture",ut._colorsTexture,yt));let vn=dt.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&pt.update(ut,dt,He),($n||te.receiveShadow!==ut.receiveShadow)&&(te.receiveShadow=ut.receiveShadow,ye.setValue($,"receiveShadow",ut.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&X.environment!==null&&(Fe.envMapIntensity.value=X.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=a_()),$n){if(ye.setValue($,"toneMappingExposure",T.toneMappingExposure),te.needsLights&&ee(Fe,mn),Ht&&ot.fog===!0&&lt.refreshFogUniforms(Fe,Ht),lt.refreshMaterialUniforms(Fe,ot,St,At,w.state.transmissionRenderTarget[N.id]),te.needsLights&&te.numLightProbeGrids>0){let we=x,Oe=0;for(let li of w.state.lightProbeGridArray)li.texture!==null&&(we.textures[Oe]=li.texture,we.min[Oe]=li.boundingBox.min,we.max[Oe]=li.boundingBox.max,we.resolution[Oe]=li.resolution,Oe++);for(let li in we)we[li].length=Oe;Fe.probesSH.value=we.textures,Fe.probesMin.value=we.min,Fe.probesMax.value=we.max,Fe.probesResolution.value=we.resolution}tr.upload($,Zt(te),Fe,yt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(tr.upload($,Zt(te),Fe,yt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ye.setValue($,"center",ut.center),ye.setValue($,"modelViewMatrix",ut.modelViewMatrix),ye.setValue($,"normalMatrix",ut.normalMatrix),ye.setValue($,"modelMatrix",ut.matrixWorld),ot.uniformsGroups!==void 0){let we=ot.uniformsGroups;for(let Oe=0,li=we.length;Oe<li;Oe++){let gu=we[Oe];Ut.update(gu,He),Ut.bind(gu,He)}}return He}function ee(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.sunLights.needsUpdate=X,N.sunLightShadows.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function ie(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(N,X,dt){let ot=ht.get(N);ot.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),ht.get(N.texture).__webglTexture=X,ht.get(N.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:dt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){let dt=ht.get(N);dt.__webglFramebuffer=X,dt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,dt=0){F=N,B=X,U=dt;let ot=null,ut=!1,Ht=!1;if(N){let vt=ht.get(N);if(vt.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer($.FRAMEBUFFER,vt.__webglFramebuffer),W.copy(N.viewport),H.copy(N.scissor),J=N.scissorTest,Y.viewport(W),Y.scissor(H),Y.setScissorTest(J),k=-1;return}else if(vt.__webglFramebuffer===void 0)yt.setupRenderTarget(N);else if(vt.__hasExternalTextures)yt.rebindTextures(N,ht.get(N.texture).__webglTexture,ht.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Jt=N.depthTexture;if(vt.__boundDepthTexture!==Jt){if(Jt!==null&&ht.has(Jt)&&(N.width!==Jt.image.width||N.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(N)}}let Dt=N.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ht=!0);let qt=ht.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?ot=qt[X][dt]:ot=qt[X],ut=!0):N.samples>0&&yt.useMultisampledRTT(N)===!1?ot=ht.get(N).__webglMultisampledFramebuffer:Array.isArray(qt)?ot=qt[dt]:ot=qt,W.copy(N.viewport),H.copy(N.scissor),J=N.scissorTest}else W.copy(Lt).multiplyScalar(St).floor(),H.copy(_t).multiplyScalar(St).floor(),J=Ct;if(dt!==0&&(ot=I),Y.bindFramebuffer($.FRAMEBUFFER,ot)&&Y.drawBuffers(N,ot),Y.viewport(W),Y.scissor(H),Y.setScissorTest(J),ut){let vt=ht.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt.__webglTexture,dt)}else if(Ht){let vt=X;for(let Dt=0;Dt<N.textures.length;Dt++){let qt=ht.get(N.textures[Dt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Dt,qt.__webglTexture,dt,vt)}}else if(N!==null&&dt!==0){let vt=ht.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vt.__webglTexture,dt)}k=-1};function xe(N){let X=ht.get(N);return(X.__readFormat!==N.format||X.__readType!==N.type)&&(X.__readFormat=N.format,X.__readType=N.type,X.__formatReadable=it.textureFormatReadable(N.format),X.__typeReadable=it.textureTypeReadable(N.type)),X}this.readRenderTargetPixels=function(N,X,dt,ot,ut,Ht,Rt,vt=0){if(!(N&&N.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){Y.bindFramebuffer($.FRAMEBUFFER,Dt);try{let qt=N.textures[vt],Jt=qt.format,le=qt.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+vt);let Kt=xe(qt);if(Kt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-ot&&dt>=0&&dt<=N.height-ut&&$.readPixels(X,dt,ot,ut,Mt.convert(Jt),Mt.convert(le),Ht)}finally{let qt=F!==null?ht.get(F).__webglFramebuffer:null;Y.bindFramebuffer($.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(N,X,dt,ot,ut,Ht,Rt,vt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(X>=0&&X<=N.width-ot&&dt>=0&&dt<=N.height-ut){Y.bindFramebuffer($.FRAMEBUFFER,Dt);let qt=N.textures[vt],Jt=qt.format,le=qt.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+vt);let Kt=xe(qt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,he),$.bufferData($.PIXEL_PACK_BUFFER,Ht.byteLength,$.STREAM_READ),$.readPixels(X,dt,ot,ut,Mt.convert(Jt),Mt.convert(le),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Ae=F!==null?ht.get(F).__webglFramebuffer:null;Y.bindFramebuffer($.FRAMEBUFFER,Ae);let Me=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Df($,Me,4),$.bindBuffer($.PIXEL_PACK_BUFFER,he),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ht),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(he),$.deleteSync(Me),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,dt=0){let ot=Math.pow(2,-dt),ut=Math.floor(N.image.width*ot),Ht=Math.floor(N.image.height*ot),Rt=X!==null?X.x:0,vt=X!==null?X.y:0;yt.setTexture2D(N,0),$.copyTexSubImage2D($.TEXTURE_2D,dt,0,0,Rt,vt,ut,Ht),Y.unbindTexture()},this.copyTextureToTexture=function(N,X,dt=null,ot=null,ut=0,Ht=0){let Rt,vt,Dt,qt,Jt,le,Kt,he,Ae,Me=N.isCompressedTexture?N.mipmaps[Ht]:N.image;if(dt!==null)Rt=dt.max.x-dt.min.x,vt=dt.max.y-dt.min.y,Dt=dt.isBox3?dt.max.z-dt.min.z:1,qt=dt.min.x,Jt=dt.min.y,le=dt.isBox3?dt.min.z:0;else{let ye=Math.pow(2,-ut);Rt=Math.floor(Me.width*ye),vt=Math.floor(Me.height*ye),N.isDataArrayTexture?Dt=Me.depth:N.isData3DTexture?Dt=Math.floor(Me.depth*ye):Dt=1,qt=0,Jt=0,le=0}ot!==null?(Kt=ot.x,he=ot.y,Ae=ot.z):(Kt=0,he=0,Ae=0);let be=Mt.convert(X.format),Xe=Mt.convert(X.type),te;X.isData3DTexture?(yt.setTexture3D(X,0),te=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),te=$.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),te=$.TEXTURE_2D),Y.activeTexture($.TEXTURE0),Y.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),Y.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Y.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let ke=Y.getParameter($.UNPACK_ROW_LENGTH),pe=Y.getParameter($.UNPACK_IMAGE_HEIGHT),Vn=Y.getParameter($.UNPACK_SKIP_PIXELS),He=Y.getParameter($.UNPACK_SKIP_ROWS),En=Y.getParameter($.UNPACK_SKIP_IMAGES);Y.pixelStorei($.UNPACK_ROW_LENGTH,Me.width),Y.pixelStorei($.UNPACK_IMAGE_HEIGHT,Me.height),Y.pixelStorei($.UNPACK_SKIP_PIXELS,qt),Y.pixelStorei($.UNPACK_SKIP_ROWS,Jt),Y.pixelStorei($.UNPACK_SKIP_IMAGES,le);let $n=N.isDataArrayTexture||N.isData3DTexture,mn=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){let ye=ht.get(N),Fe=ht.get(X),vn=ht.get(ye.__renderTarget),we=ht.get(Fe.__renderTarget);Y.bindFramebuffer($.READ_FRAMEBUFFER,vn.__webglFramebuffer),Y.bindFramebuffer($.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Dt;Oe++)$n&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ht.get(N).__webglTexture,ut,le+Oe),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ht.get(X).__webglTexture,Ht,Ae+Oe)),$.blitFramebuffer(qt,Jt,qt+Rt,Jt+vt,Kt,he,Kt+Rt,he+vt,$.DEPTH_BUFFER_BIT,$.NEAREST);Y.bindFramebuffer($.READ_FRAMEBUFFER,null),Y.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ut!==0||N.isRenderTargetTexture||ht.has(N)){let ye=ht.get(N),Fe=ht.get(X);Y.bindFramebuffer($.READ_FRAMEBUFFER,A),Y.bindFramebuffer($.DRAW_FRAMEBUFFER,L);for(let vn=0;vn<Dt;vn++)$n?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ye.__webglTexture,ut,le+vn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ye.__webglTexture,ut),mn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Fe.__webglTexture,Ht,Ae+vn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Fe.__webglTexture,Ht),ut!==0?$.blitFramebuffer(qt,Jt,qt+Rt,Jt+vt,Kt,he,Kt+Rt,he+vt,$.COLOR_BUFFER_BIT,$.NEAREST):mn?$.copyTexSubImage3D(te,Ht,Kt,he,Ae+vn,qt,Jt,Rt,vt):$.copyTexSubImage2D(te,Ht,Kt,he,qt,Jt,Rt,vt);Y.bindFramebuffer($.READ_FRAMEBUFFER,null),Y.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else mn?N.isDataTexture||N.isData3DTexture?$.texSubImage3D(te,Ht,Kt,he,Ae,Rt,vt,Dt,be,Xe,Me.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(te,Ht,Kt,he,Ae,Rt,vt,Dt,be,Me.data):$.texSubImage3D(te,Ht,Kt,he,Ae,Rt,vt,Dt,be,Xe,Me):N.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ht,Kt,he,Rt,vt,be,Xe,Me.data):N.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ht,Kt,he,Me.width,Me.height,be,Me.data):$.texSubImage2D($.TEXTURE_2D,Ht,Kt,he,Rt,vt,be,Xe,Me);Y.pixelStorei($.UNPACK_ROW_LENGTH,ke),Y.pixelStorei($.UNPACK_IMAGE_HEIGHT,pe),Y.pixelStorei($.UNPACK_SKIP_PIXELS,Vn),Y.pixelStorei($.UNPACK_SKIP_ROWS,He),Y.pixelStorei($.UNPACK_SKIP_IMAGES,En),Ht===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(te),Y.unbindTexture()},this.initRenderTarget=function(N){ht.get(N).__webglFramebuffer===void 0&&yt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?yt.setTextureCube(N,0):N.isData3DTexture?yt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?yt.setTexture2DArray(N,0):yt.setTexture2D(N,0),Y.unbindTexture()},this.resetState=function(){B=0,U=0,F=null,Y.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var ho=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],l_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Fl(n,t){return l_[t]?.[n]??"#8b989d"}var uo=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function c_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var iS=Float32Array.from({length:65536},(n,t)=>c_(t));var fo=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],h_=ho[0];function Sd(){let n=[],t=[],e=new V,i=new cn;function s(f,d,p,S="hull"){n.push(...f,...d,...p),t.push(S)}function r(f,d,p,S,g){s(f,d,p,g),s(f,p,S,g)}function o(f,d="hull"){let p=f[0].length;for(let S=1;S<f.length;S++)for(let g=0;g<p;g++){let m=(g+1)%p;r(f[S-1][g],f[S-1][m],f[S][m],f[S][g],typeof d=="function"?d(g,S):d)}for(let S of[f[0],f.at(-1)])for(let g=2;g<p;g++)s(S[0],S[g-1],S[g],typeof d=="function"?d(0,0):d)}function a(f,d,p,S,g,m,v="steel",M=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([_,w])=>[f+_*S*.5*(x?M:1),d+x*g,p+w*m*.5*(x?M:1)])),v)}function l(f,d,p,S="ink",g=4){e.set(...d).sub(new V(...f)).normalize(),i.setFromUnitVectors(new V(0,1,0),e),o([f,d].map(m=>Array.from({length:g},(v,M)=>{let x=(M+.5)*Math.PI*2/g;return new V(Math.cos(x)*p,0,Math.sin(x)*p).applyQuaternion(i).add(new V(...m)).toArray()})),S)}function c(f,d,p,S,g,m,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([M,x])=>Array.from({length:10},(_,w)=>{let y=w*Math.PI/5;return[f+S*x*Math.cos(y),d+g*x*Math.sin(y),p+M*m]})),v)}function h(f,d,p,S){a(f,d,p,.18*S,.13*S,1.4*S,"white"),a(f,d+.06*S,p-.14*S,1.4*S,.055*S,.28*S,"light"),a(f,d+.09*S,p+.55*S,.64*S,.06*S,.14*S,"mark"),a(f,d+.12*S,p-.27*S,.12*S,.035*S,.27*S,"ink")}function u(f=h_){let d=new Te,p=[],S=new Vt;for(let g of t){let m=fo.indexOf(g);S.set(m<0?g:f[m]);for(let v=0;v<3;v++)p.push(S.r,S.g,S.b)}return d.setAttribute("position",new ae(n,3)),d.setAttribute("color",new ae(p,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:h,geometry:u}}var lS=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ve=[-1,1];function Gi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var Tn=(n,t)=>n-(t-1)/2,wd={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function u_(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(h,u,f,d,p,S)=>n.quad(t(h-d,f,u-p),t(h+d,f,u-p),t(h+d,f,u+p),t(h-d,f,u+p),S);for(let h=0;h<s;h++){let u=Tn(h%r,r)*a,f=Tn(Math.floor(h/r),o)*l;c(u,f,.163,.43*a,.42*l,"light"),s<=12&&(c(u,f,.166,.34*a,.32*l,"facet"),c(u,f-.31*l,.168,.19*a,.049*l,"steel"))}}function f_(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,h=(f,d,p)=>t(f,c+.54*p+d,p-.54*d),u=f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,p])=>h(d*o*r*1.12,p*l*a*1.22,f));n.skin([u(-.42),u(.4),u(.49)],(f,d)=>d?d===2?"steel":f===2?"hull":"facet":"light");for(let f=0;f<i;f++){let d=Tn(f%r,r)*o*2.15,p=Tn(Math.floor(f/r),l)*a*2.36,S=(g,m)=>h(d+g*o*.76,p+m*a*.78,.496);n.quad(S(-1,-1),S(1,-1),S(1,1),S(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=Tn(l%r,r)*o*2.15,h=.43+Math.floor(l/r)*a*2.36,u=(f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,S])=>t(c+p*o*d,h+.54*f+S*a*d,f-.54*S*a*d));n.skin([u(-.42,.9),u(-.36,1),u(.41,1),u(.49,1),u(.49,.72)],(f,d)=>d?d===1?"steel":d===2?f===2?"hull":"facet":"light":"ink")}}function d_(n,t,e,i,s){let r=(a,l,c,h)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,h-.12],[.61*l,h],[-.61*l,h],[-.86*l,h-.12],[-l,c+.19]].map(([u,f])=>t(u,a,f));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=Tn(a,i)*o*2.24,c=(u,f,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,S])=>t(l+p*o*f,.33+.12*u+S*d,u));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(u,f)=>f?u===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(u,f)=>f?f===1?"steel":f===3?"ink":u===2?"light":"facet":"ink");let h=(u,f)=>t(l+u*o*(.83-.32*f),.33+.12*(.52+.79*f)+.082-.027*f,.52+.79*f);n.quad(h(-.26,0),h(.26,0),h(.26,1),h(-.26,1),"glass")}}function Hi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:h}=t,u=(x,_,w)=>[e+r*(a*x+o*w),i+_*r,s+r*(a*w-o*x)],f=(x,_,w,y,b,E,T,R=1)=>n.box(...u(x,_,w),r*(o?E:y),r*b,r*(o?y:E),T,R),d=(x,_,w,y,b=5)=>n.tube(u(...x),u(..._),r*w,y,b),p=Math.min(8,c),S=(x,_)=>Tn(x,_)*Math.min(.242,.728/_),g=l==="lobbed",m=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){f(0,0,0,.95,.025,.85,"steel");for(let x of Ve)f(.32*x,.024,0,.04,.013,.63,"white");f(0,.024,-.3,.65,.012,.046,"light");return}if(f(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){f(0,.11,0,.29,.16,.7,"steel");for(let x of Ve)f(.12*x,.26,.12,.07,.08,1.28,"light");f(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(f(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),f(0,.54,0,1.05,.28,.15,"light",.88),f(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(f(0,.1,0,.51,.24,1.18,"white",1.17),f(0,.34,0,.43,.02,.93,"deck")):(f(0,.11,0,.94,.46,.68,"facet",.92),f(0,.57,0,.88,.065,.64,"light"),f(0,.636,0,.26,.014,.63,wd[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&f(0,.637,0,.62,.015,.23,wd[l]));return}if(l==="computer")return u_(n,u,f,c);if(l==="radar")return f_(n,u,f,p,h);if(t.railgun)return d_(n,u,f,p,h);if(!h&&c>8){f(0,.11,0,.94,.29,.78,"facet",.9),f(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),_=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/_);for(let y=0;y<x;y++){let b=Tn(y%_,_)*.79/_,E=Tn(Math.floor(y/_),w)*.65/w,T=.53/_,R=.43/w;n.quad(u(b-T/2,.438,E-R/2),u(b+T/2,.438,E-R/2),u(b+T/2,.438,E+R/2),u(b-T/2,.438,E+R/2),"light")}return}if(l==="inertial"){f(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,p),_=Math.min(4,x);for(let w=0;w<x;w++){let y=Tn(w%_,_)*.81/_,b=.36+.15*Math.floor(w/_);d([y,b,-.4],[y,b+.24,.45],.072,"light",4),d([y,b+.24,.45],[y,b+.27,.55],.074,"facet",4)}return}if(l==="underwater"){f(0,.11,0,.9,.15,.59,"steel");let x=Math.min(p,4);for(let _=0;_<p;_++){let w=Tn(_%x,x)*.78/x,y=.29+.19*Math.floor(_/x);d([w,y,-.5],[w,y,.49],.096,"light",6),d([w,y,.49],[w,y,.54],.075,"ink",6)}return}let v=(x,_,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([y,b])=>u(y*_,x,b*w)),M=g?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(M,.4,.3)],(x,_)=>_?x===4?"ink":_===2?"hull":"facet":"light"),f(0,M+.002,-.12,.48,.015,.062,"facet"),h){f(0,M+.025,.14,.78,.11,.46,"steel");for(let x of Ve)d([.2*x,M,.18],[.2*x,M+.24,.9],.06,"ink");return}for(let x=0;x<p;x++){let _=S(x,p),w=g?.31:.2,y=Math.min(.054,.24/p),b=m?1.42:g?1.19:.96,E=T=>[_,w+T*(g?.3:.094),.2+(b-.2)*T];d(E(0),E(.31),y*1.24,"steel"),d(E(.3),E(1),y,m?"light":g?"facet":"ink",6),d(E(.83),E(.93),y*1.21,m?"glass":"white",5)}}var ms=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],p_={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Bh={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function m_(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",h=p_[s],u=ms.map((f,d)=>{let p=e*h[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),S=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let g=d===0?.48:d===1?.27:d===2?.095:0;return[[-p,i+S,f],[p,i+S,f],[p*1.035,i-.1,f+g*.23],[p*1.09,.092,f+g*.78],[p*.83,.015,f+g],[p*.6,-.15,f*.96+g],[-p*.6,-.15,f*.96+g],[-p*.83,.015,f+g],[-p*1.09,.092,f+g*.78],[-p*1.035,i-.1,f+g*.23]]}return[[-p,i+S,f],[p,i+S,f],[p*.97,i-.1,f],[p*.85,.092,f],[p*.73,.015,f],[p*.5,-.15,f*.96],[-p*.5,-.15,f*.96],[-p*.73,.015,f],[-p*.85,.092,f],[-p*.97,i-.1,f]]});n.skin(u,(f,d)=>d?f===0?o?"facet":"deck":f===1||f===9?"hull":f===3||f===7?"ink":f===2||f===8?a?"steel":"facet":"steel":"facet");for(let f=0;f<u.length-1;f++)for(let d of[0,1]){let[p,S,g]=u[f][d],[m,v,M]=u[f+1][d];n.quad([p,S+.005,g],[m,v+.005,M],[m*.955,v+.005,M],[p*.955,S+.005,g],"hull");let x=d?1:-1,_=(w,y)=>{let b=w[d?3:8],E=w[d?4:7];return[b[0]+(E[0]-b[0])*y+x*.003,.092-.077*y,b[2]+(E[2]-b[2])*y]};n.quad(_(u[f],.02),_(u[f+1],.02),_(u[f+1],.24),_(u[f],.24),"facet")}if(!c)for(let f of[2,3,5,6,7]){let[d,p,S]=u[f][1],g=d*.92;n.quad([-g,p+.004,S],[g,p+.004,S],[g,p+.004,S+.012],[-g,p+.004,S+.012],"facet")}for(let f of Ve){let d=f>0?1:0,p=(g,m)=>{let v=g+.056*m;return[(u[2][d][0]*(1-v)+u[3][d][0]*v)*(o?1.09-.055*m:.85+.12*m)+f*.009,.092+(i-.192)*m,ms[2]+v*(ms[3]-ms[2])]};if(t.domain!=="land")for(let[g,m]of[[.037,.146],[.191,.235]])n.quad(p(g,.05),p(m,.05),p(m,.98),p(g,.98),"mark");let S=(g,m)=>[(u[7][d][0]*(1-g)+u[8][d][0]*g)*(1+(o?.035:-.03)*m)+f*.004,i-.1*m,ms[7]+g*(ms[8]-ms[7])];for(let g of[.13,.32,.51,.7])n.quad(S(g,.28),S(g+.064,.28),S(g+.064,.64),S(g,.64),"steel");if(a&&!o){let g=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([m,v])=>[[v,.12],[v+.073,.19],[v+.078,i-.14],[v,i-.11]].map(([M,x])=>[M*e*f,x,m]));n.skin(g,(m,v)=>m===2?"light":v===2?"steel":"facet")}}}function Td(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ve)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ve){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function kh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function g_(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,p)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([S,g])=>[e+S*a*p,i+d*l,-.15+g*.58*p]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,p)=>p?p===1?"steel":p===4?"glass":p===5?"light":d%2?"hull":"facet":"light");let h=c(.75,.895),u=c(.83,.915);for(let d=0;d<8;d++){let p=(S,g)=>S[d].map((m,v)=>m+(S[(d+1)%8][v]-m)*g);for(let S of[.31,.67])n.quad(p(h,S),p(h,S+.048),p(u,S+.048),p(u,S),"steel")}for(let d of Ve)for(let p of Ve)kh(n,(S,g,m)=>{let v=.94-.077*g;return[e+d*(a*(.655+.31*S)*v+m),i+(.445+g*.195)*l,-.15+p*(.58*(.655-.31*S)*v+m)]});let f=i+.92*l;n.box(e,f,-.15,a,.39,.49,"hull",.5),n.box(e,f+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,f+.45,-.15],[e,f+.68,-.15],.026,"ink"),n.box(e,f+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ve)n.box(e+d*a*.6,f+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,f,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,f+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ve)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");Gi(t.bridge,4).forEach((d,p)=>{let S=p%2?1:-1,g=i+.23,m=.05+Math.floor(p/2)*.4;n.box(e+S*a*.93,g-.072,m,a*.61,.072,.35,"steel"),Hi(n,d,e+S*a*.99,g,m,r?.205:.306,S,0)})}function x_(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",h=s==="combat",u=o?.793:0,f=o?-.23:-.32;if(t.modern)return g_(n,t,u,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,p=o?.99:1,S=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),g=(_,w,y,b,E,T=1)=>n.box(u,e+_*S,f,d*w,b*S,p*y,E,T);n.box(u,e,0,d*1.26,.19,1.45,"facet",.91),n.box(u,e+.18,0,d*1.19,.055,1.36,"steel"),g(.285,1,.65,.3,"hull",.72),g(.55,.96,.62,.13,"steel",.89),g(.67,.87,.54,.16,"hull",.81),g(.82,1,.6,.1,"ink");for(let _=-1;_<=1;_++)n.box(u+_*.294*d,e+.92*S,f,.225*d,.039*S,.628,"glass");for(let _ of Ve)n.box(u+_*.504*d,e+.92*S,f-.108,.018,.036*S,.26,"glass");if(g(.97,1.09,.63,.071,"light",.97),g(1.04,.63,.43,.095,"hull",.86),c){g(1.13,.68,.42,.2,"facet",.72),g(1.32,.7,.46,.078,"ink"),g(1.39,.72,.5,.047,"light");for(let _ of Ve)n.tube([u+_*.32,e+.43,f-.29],[u+_*.32,e+.93,f-.19],.034,"steel"),n.box(u+_*.37,e+.55,f-.27,.105,.34,.15,"light",.64)}let m=e+(c?1.44:1.13)*S,v=m+(a?.8:.43+r*.046),M=h?.25:.06;if(n.tube([u,m,f],[u,v,f+M],.038,"ink"),!l){for(let _ of Ve)n.tube([u+d*_*.28,m-.08,f+.065],[u,v-.12,f+M-.02],.018,"light");n.box(u,v-.12,f+M-.02,a?1.22:.76,.041,.061,"steel"),n.box(u,v-.081,f+M-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(u,v+.15,f+.05,.3,.17,.289,"white"),n.box(u,v-.4,f,.91,.06,.14,"light")):n.box(u,v+.05,f+M,.05,.11,.055,"light")}if(l)for(let _ of Ve){let w=[i*_*.62,e+.95,1];n.tube([.28*_,e,.34],w,.059,"hull"),n.tube([.28*_,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*_,e,.34,.15,.58,.22,"steel")}else{let _=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<_;w++){let y=_===1?.36:.174+.354*w,b=o?.14:_===1?.2:.166;n.tube([u,e+.18,y],[u,e+.67,y+.079],b,"hull",7),n.tube([u,e+.54,y+.056],[u,e+.621,y+.071],b+.009,"facet",7),n.tube([u,e+.65,y+.079],[u,e+.758,y+.093],b+.017,"ink",7)}}Gi(t.bridge,4).forEach((_,w)=>{let y=w%2?1:-1;Hi(n,_,u+y*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,y,0)})}function Ad(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,h,u,f,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let p=t[c].filter(_=>!o||!["parking-stand","preparation-area","runway"].includes(_.kind)),S=c==="mid"||c==="mid2",g=c==="tail",m=Gi(p,S?4:6),v=m.length,M=S?Math.min(2,v):g?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let x=Math.ceil(v/M);m.forEach((_,w)=>{let y=Math.floor(w/M),b=Math.min(v-y*M,M),E=w%M,T=S||g||o||a||_.kind==="computer"?0:(_.railgun?.32:.25)*y,R=x===1?(f+u)*.5:f-y*(f-u)/(x-1),P=g?e*1.29:S?e*1.58:s==="recon"&&h<0?e*1.025:1.54*e,I=Math.min(a&&!o?e*.96/M:1/0,d*(s==="combat"?.84:1),P/M,x===1?1:(f-u)/(x-1)*1.07),A=Tn(E,b)*I*(o?1.26:1.07),L=h*R;T&&n.box(A,i,L,.8*I,T,.61*I,"facet",.9),Hi(n,_,A,i+T,L,I,0,h)})}let l=Gi(t.beam,10);for(let[c,h]of l.entries()){let u=c%2?1:-1,f=Math.ceil((l.length-c%2)/2),d=Tn(Math.floor(c/2),f)*Math.min(.79,3.16/Math.max(1,f-1)),p=u*(o?1.11:e*(s==="recon"?.8:.94)),S=o?.345:a?.235:.354;n.box(p,i-.16,d,.39,.16,.487,"facet",1.06),n.box(p,i-.061,d,.421,.06,.51,"hull"),Hi(n,h,p,i,d,S,u,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let h=o?-.53+.78*(c%2):c%2?-.37:.37,u=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(h,i,u,.44,.01,.48,"shadow");let f=i+(o?.018:.2),d=o?.37:.235;n.box(h,f,u,.18*d,.13*d,1.4*d,"hull"),n.box(h,f+.06*d,u-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(h,f+.09*d,u+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(h,f+.12*d,u-.27*d,.12*d,.035*d,.27*d,"ink")}}function y_(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let h=Math.PI*c/6;return[Math.cos(h)*e*a,i+Math.sin(h)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ve){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ve)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ve){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])kh(n,(l,c,h)=>[o*(.48+h),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Gi(o,3);l.forEach((c,h)=>Hi(n,c,Tn(h,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Gi(o,4).forEach((c,h)=>Hi(n,c,h%2?.47:-.47,-.33,a+(h>=2?.44:0),.3,h%2?1:-1,0));Gi(t.bridge,2).forEach((o,a)=>Hi(n,o,0,i+e,a*.44,.39))}function __(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Bh[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,h=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([g,m])=>Array.from({length:10},(v,M)=>{let x=M*Math.PI/5;return[r*m*Math.cos(x),a+o*m*Math.sin(x),g]}));n.skin(h,(g,m)=>m?g===2?"hull":g===1||g===3?"facet":g<5?"steel":"ink":"ink");let u=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(u.map(([g,m])=>[[-m*r,l,g],[m*r,l,g],[m*r*1.17,a+.13,g],[-m*r*1.17,a+.13,g]]),(g,m)=>m&&g===0?"steel":"facet");for(let g of Ve){let m=(M,x)=>[g*(r*(1-.191*x)+.003),a+o*.588*x,M+.065*x];for(let[M,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(m(M,.15),m(x,.15),m(x,.99),m(M,.99),"mark");for(let[M,x]of[[-2.95,.43],[3.05,.45]]){let _=g*(r+x);n.quad([0,a,M-.14],[_,a+.041,M+.08],[_,a+.041,M+.29],[0,a,M+.31],"facet"),n.quad([0,a,M-.14],[_,a+.041,M+.08],[_,a+.055,M+.115],[0,a,M-.093],"light")}n.quad([0,a,2.84],[0,a+g*.63,3.26],[0,a+g*.61,3.53],[0,a,3.68],"steel");let v=g*r*.72;n.tube([v,a-.082,2.6],[v,a-.12,3.83],.049,"steel",5);for(let M=0;M<3;M++){let x=(w,y,b)=>[v+Math.sin(w)*y,a-.12+Math.cos(w)*y,b],_=M*2*Math.PI/3;n.quad(x(_,.02,3.8),x(_+.38,.142,3.76),x(_+.93,.146,3.8),x(_+1.1,.024,3.84),"facet")}}for(let g of Ve){let m=g<0?t.fore:[...t.aft,...t.tail],v=Math.min(8,m.reduce((M,x)=>M+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let M=0;M<v;M++){let x=(M%2?1:-1)*r*(g<0?.23:.28),_=g<0?-4.006:3.86,w=a+(.5*(Math.ceil(v/2)-1)-Math.floor(M/2))*.073;n.tube([x,w,_-g*.22],[x,w,_],.041,"facet",6),n.tube([x,w,_],[x,w,_+g*.009],.032,"ink",6)}}let f=s?Td(n,l,t):l,d=s?.793:0,p=(g,m,v,M)=>[[-.43,v],[.43,v],[1,v+.18],[1,M-.28],[.24,M],[-.24,M],[-1,M-.28],[-1,v+.18]].map(([x,_])=>[d+x*m,f+g,_]);if(n.skin([p(-.04,r*.58,-.76,.79),p(.43,r*.46,-.68,.61),p(.515,r*.46,-.68,.61),p(.58,r*.41,-.65,.56)],(g,m)=>m?m===1?"facet":m===2?g<=2||g===7?"glass":"ink":"hull":"steel"),t.modern)for(let g of Ve)for(let m of[-.29,.12])kh(n,(v,M,x)=>[d+g*(r*(.518-.04*M)+x),f+.21+.16*M,m+.178*v]);for(let g of[-.24,.021]){let m=f+(g<0?1.04:.93);n.tube([d,f+.55,g],[d,m,g],.034,"steel"),n.box(d,m-.048,g-.038,.068,.056,.144,"light")}Gi(t.bridge,4).forEach((g,m)=>Hi(n,g,d+(m%2?1:-1)*r*.29,f+.58,m<2?-.48:.21,r*.54));let S=g=>g.filter(m=>m.kind!=="underwater");Ad(n,{...t,fore:S(t.fore),aft:S(t.aft),tail:S(t.tail)},s?Bh.carrier:r,f)}function v_(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ve)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,h,u=0)=>[r+e*u,h,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([h,u])=>o(h,u,c));n.skin([l(-.497),l(0)],(c,h)=>h&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let h=(u,f,d)=>o(c*.548+Math.cos(u*Math.PI/4)*f,.27+Math.sin(u*Math.PI/4)*f,d);for(let u=0;u<8;u++)n.quad(h(u,.223,.003),h(u+1,.223,.003),h(u+1,.168,.025),h(u,.168,.025),"steel"),n.tri(h(u,.168,.025),h(u+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let h=c*.159;n.quad(o(h-.033,.013,.002),o(h+.033,.013,.002),o(h+.033,.068,.002),o(h-.033,.068,.002),"steel")}for(let c of Ve)for(let[h,u,f,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let p=(S,g,m)=>o(c*(S+.005),g,m);n.quad(p(h,u,-.488),p(f,d,-.488),p(f,d,.01),p(h,u,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(h,u)=>o(h+.082*u,.4+.208*u,.039-.01*u);for(let[h,u]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(h,0),c(u,0),c(u,1),c(h,1),"mark")}}}function Ed(n,t){if(!t)return;if(t.domain==="air")return y_(n,t);if(t.domain==="submarine")return __(n,t);let e=t.domain==="land",i=n.positions.length,s=Bh[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(m_(n,t,s,r),t.hull==="carrier"&&(r=Td(n,r,t)),x_(n,t,r,s),Ad(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;v_(n,s)}}var po=[-1,1];function Cd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:h,defense:u,stores:f,pods:d,bay:p}=t,S=a==="drone"||a==="land-drone",g=a==="seaplane",m=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",M=!!t.stealth,x=!l&&!M&&t.forwardSwept,_=Math.min(16,t.engines),w=l?2.55+(c-4)*.048:m?.94:M?1.25+c*.034:(v?1.43:1.67)+c*.044,y=l?.32:m?.265:M?.302:.184+.014*c;function b(A,L,B,U){o(B.map(([F,k,G,W=0])=>[[A-k,L+W,F],[A-k*.56,L+W+G,F],[A+k*.56,L+W+G,F],[A+k,L+W,F],[A+k*.64,L+W-G,F],[A-k*.64,L+W-G,F]]),U)}let E=(A,L)=>L?A<=2?"hull":A===4?"steel":"facet":"steel";l?b(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):M&&m?b(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):M?b(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,y,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):m?b(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):b(0,0,[[-1.38,.026,.038],[-1.06,y*.78,.14],[-.62,y,.2],[.06,y,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),S?(b(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):b(0,m?.13:.14,m?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(L,B)=>B?L<=2?"glass":"steel":"ink");let T=m?.96:l?.958:v?.9:.88,R=M&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[T,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:M&&m?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:M?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[T,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:m?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function P(A){let L=Math.max(1,R.findIndex(k=>k[0]>=A)),B=R[L-1],U=R[L],F=(A-B[0])/(U[0]-B[0]);return B.map((k,G)=>k+(U[G]-k)*F)}for(let A of po){let L=function([k,G,W,H,J]){let z=A*w*k,Z=W-G;return[[z,H,G],[z,H+J*.75,G+Z*.115],[z,H+J,G+Z*.43],[z,H+J*.37,W-Z*.17],[z,H,W],[z,H-J*.72,G+Z*.55],[z,H-J*.49,G+Z*.12]]},B=T-(m?.075:l?.041:.047),U=[...R,P(B),...m&&!x?[P(T)]:[]].sort((k,G)=>k[0]-G[0]),F=U.map(L);if(o(F,(k,G)=>{if(!G)return"steel";let W=U[G][0];return W>B&&W<=T?"mark":W>T&&k===0?"light":M?["facet","steel","hull","steel","facet","steel","facet"][k]:["light","hull","hull","facet","facet","steel","steel"][k]}),!m)for(let k=1;k<F.length;k++){if(U[k-1][0]<(l?.42:.41)||U[k][0]>B)continue;let G=(J,z)=>{let Z=J[3],et=J[4];return[Z[0],Z[1]+.002+z*(et[1]-Z[1]),Z[2]+z*(et[2]-Z[2])]},W=F[k-1],H=F[k];i(G(W,0),G(H,0),G(H,.055),G(W,.055),"steel")}if(M&&!l&&!m){let k=[A*.114,.06,.614],G=[A*.671,.079,1.057],W=[A*.589,.071,1.319],H=[A*.112,.065,1.136];e(k,G,H,"facet"),e(G,W,H,"steel");let J=[A*.29,-.047,-.734],z=[A*.39,.055,-.41];i([A*.063,.022,-1.21],J,z,[A*.09,.034,-.61],"facet"),i(J,[A*.398,.06,-.443],[A*.33,-.099,-.4],[A*.148,-.11,-.629],"ink")}else if(!l){x&&!m&&(i([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.53,.08,-.61],[A*.09,.057,-.58],"hull"),e([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.17,.098,-.77],"light"));let k=m?.39:v?.59:.705;i([0,.1,.73],[A*k,.148,1.04],[A*k,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*k,.149,1.04],[A*k*.56,.169,1.003],"facet")}if(g){let k=A*.51;b(k,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],G=>G===1?"hull":"steel"),r([k,-.39,-.52],[k*.72,-.01,-.34],.03,"steel"),r([k,-.39,.23],[k*.74,0,.13],.03,"steel")}}if(M&&!l)for(let A of po){let L=(F,k)=>[A*((m?.031:.181)+F*.63),(m?.223:.076)+F,k+(m?.34:0)],B=L(.337,.884),U=L(.337,1.14);e(L(0,.34),B,U,"steel"),e(L(0,.34),U,L(0,1.041),"facet"),i(B,L(.382,.958),L(.382,1.153),U,"mark")}else if(!l){let A=m?1.69:1.31,L=m?.19:.077,B=v?.11:.014;for(let U of v?po:[1]){let F=(H,J)=>[U*(B+H*(v?.36:0)),L+H,J],G=F(.421,A-.61+.322468085106383),W=F(.421,A+.028-.421*.078/.47);i(F(0,A-.61),G,W,F(0,A+.028),"hull"),i(G,F(.47,A-.25),F(.47,A-.05),W,"mark")}}for(let A=0;A<_;A++){let L=Math.floor(_/2),B=_%2===1&&A===_-1;if(M){let et=B?0:(l?.136:m?.235:.195)+(A>>1)*(l?.072:m?.285:.183),[,At,St,Nt,jt]=P(et),Lt=(A%2?-1:1)*et*w,_t=B?.139:l?.087:m?.115:.114,Ct=B?l?.153:m?.245:.033:Nt+jt*.71,K=B?m?-.37:l?-.12:.11:At+(St-At)*.124,bt=B?l?.875:m?.513:1.294:St+(l?.036:m?.174:et<.24?.541:.138);b(Lt,Ct,[[K,_t*.84,_t*.48],[K+.074,_t,_t*.8],[bt-.138,_t*.86,_t*.58],[bt,_t*.8,_t*.32]],(ft,Pt)=>Pt?Pt===1?"facet":ft===1?"steel":"facet":"ink"),s(Lt,Ct-_t*.11,bt+.002,_t*1.27,_t*.22,.01,"tip");continue}let U=B?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,L-1),[,F,,k,G]=P(U),W=(A%2?-1:1)*U*w,H=l?Math.min(.118,.745/Math.max(1,L)):B?.145:.122,J=B?l?.08:m?-.08:x?.32:-1.32:F-.12,z=B&&l?.221:B&&m?.301:B?0:l?k+G+H*.42:k+.022,Z=x&&!m?B?.96:.6-U*.7-J:H*(l?5.6:3.95);b(W,z,[[J,H*.84,H*.83],[J+.045,H,H],[J+Z*.62,H,H*.88],[J+Z,H*.67,H*.59]],(et,At)=>At?At===1?"light":et===1?"facet":et<3?"steel":"ink":"ink"),b(W,z,[[J-.009,H*.57,H*.56],[J-.004,H*.57,H*.56]],"ink"),s(W,z-H*.22,J+Z,H*.72,H*.28,.017,"tip")}if(m){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let L=A*Math.PI/2+.33,B=(U,F)=>[Math.cos(L)*U-Math.sin(L)*F,.555,-.1+Math.sin(L)*U+Math.cos(L)*F];i(B(0,-.056),B(1.39,-.04),B(1.39,.045),B(0,.056),"steel"),i(B(1.39,-.04),B(1.55,-.04),B(1.55,.045),B(1.39,.045),"mark")}}for(let[A,L]of h.entries()){let B=A===0&&h.length%2===1,U=A-h.length%2,F=B?0:(l?.285:.42)+Math.floor(U/2)*(l?.165:.119),k=(U%2?-1:1)*F*w,[,G,,W,H]=P(F),J=B?l?-1.31:m?-1.18:-1.38:G,z=B?-.066:W-H*.4;s(k,z-.04,J-.045,.14,.082,.254,"steel",.82);for(let Z=0;Z<L;Z++){let et=k+(Z-(L-1)*.5)*.033;r([et,z,J-.126],[et,z,J-.365],.016,"steel"),r([et,z,J-.33],[et,z,J-.373],.019,"light")}}for(let[A,L]of u.entries()){let B=A===0,U=B?0:A%2?1:-1,F=U*y*.97,k=B?m?.305:.183:.058,G=B?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(F,k-.066,G,.158,.14,.16,"facet",.74),s(F,k+.07,G,.095,.015,.09,"light");for(let W=0;W<L;W++){let H=(W-(L-1)*.5)*.033,J=[F+(B?H:0),k+.033,G+(B?0:H)],z=[F+U*.325+(B?H:0),k+.127,G+(B?.36:.156)+(B?0:H)];r(J,z,.016,"steel"),r(J.map((Z,et)=>Z*.12+z[et]*.88),z,.019,"light")}}if(p){let A=l?.226:.146,L=l?-.226:m?-.341:-.243;s(0,L,-.114,A*2,.124,1.154,"ink");for(let B of po){s(B*A,L-.005,-.114,.05,.099,1.166,"steel");let U=B*(p==="closed"?.006:A*.76),F=L-(p==="closed"?.009:A*1.04);i([B*A,L,-.691],[U,F,-.691],[U,F,.462],[B*A,L,.462],p==="closed"?"facet":"hull"),p==="open"&&s(B*A*.78,L-.013,-.106,.016,.012,.876,"tip")}}let I=[...f,...d];for(let A=0;A<I.length;A++){let L=I[A],B=!p&&I.length%2===1&&A===0,U=A-(p?0:I.length%2),F=U%2?-1:1,k=B?0:(l?.233:.281)+Math.floor(U/2)*.139,G=k*w*F,[,W,H,J]=P(k),z=B?-.126:W+(H-W)*.42,Z=B?m?-.52:-.366:J-(m?.244:.223),et=L==="torpedo"?.485:L==="tank"?.383:L==="pod"?.251:.285;if(r([G,J,z],[G,Z,z],.027,"steel"),b(G,Z,[[z-et,.019,.019],[z-et*.67,.067,.067],[z+et*.61,.06,.06],[z+et,.03,.03]],(At,St)=>St===1&&L==="pod"?"glass":St===1&&At===1?"tip":L==="tank"?"hull":L==="pod"?"steel":"facet"),L!=="pod"&&L!=="tank")for(let At of po)e([G,Z,z+et],[G+At*.109,Z,z+et],[G,Z,z+et*.44],"steel")}}function Rd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,h,u,f,d]}=t,p=[-1,1];function S(_,w,y){for(let b of p)for(let E of[-.41,.29,.59])i([_+b*.23,.135,w+E],[_+b*.4,.135,w+E],.143,"ink",6);e(_,.17,w,.72,.18,1.54,"steel"),e(_,.32,w-.44,.71,.41,.55,"hull",.87),e(_,.49,w-.45,.72,.137,.54,"ink",.89),e(_,.625,w-.45,.68,.062,.51,"hull"),e(_-.148,.687,w-.45,.092,.012,.47,"mark");for(let b of p)e(_+.25*b,.33,w-.72,.105,.08,.024,"glass");if(y==="supply"){e(_,.33,w+.29,.69,.44,.92,"deck",.82);for(let b of p)e(_,.34,w+.28+.28*b,.71,.46,.075,"steel",.85)}else if(y==="command"||y==="signal")e(_,.33,w+.29,.68,.39,.87,"facet"),e(_,.7,w+.29,.71,.056,.87,"light"),e(_,.75,w+.29,.15,.24,.15,"ink"),i([_-.25,.56,w+.42],[_-.25,1.56,w+.52],.018,"steel"),i([_-.25,1.54,w+.52],[_-.25,1.59,w+.52],.032,"tip"),e(_,1,w+.29,.8,.17,.11,"facet",.87),y==="signal"&&i([_,1.06,w+.29],[_,1.25,w+.24],.41,"light",8);else if(y==="medic")e(_,.32,w+.23,.75,.54,1,"white",.95),e(_,.861,w+.23,.18,.017,.59,"tip"),e(_,.862,w+.23,.55,.017,.18,"tip");else if(y==="drone"){e(_,.35,w+.28,.71,.11,.9,"steel");for(let b of p)for(let E of p)i([_,1.33,w+.25],[_+b*.45,1.37,w+.25+E*.36],.04,"hull"),e(_+b*.45,1.4,w+.25+E*.36,.48,.02,.054,"ink");e(_,1.3,w+.25,.34,.18,.46,"light",.55)}else{let b=y==="sam";e(_,.32,w+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[_+E*.209,.57,w+.64],R=[_+E*.209,b?1.54:1.02,w-(b?.015:.37)];i(T,R,.137,"hull",4),i(R,[R[0],R[1]+.06,R[2]-.06],.119,E?"steel":"light",4)}}}function g(_,w,y){let b=y==="heavy"?1.33:y==="cruiser"?.88:1,E=y==="spg",T=b*.5;for(let A of p){s([.65,1.08].map(L=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([B,U])=>[_+L*A*T,U,w+B])),L=>L===4?"facet":"ink");for(let L=-1;L<=1;L++)e(_+A*T*.88,.245,w+.51*L,T*.49,.19,.49,L?"steel":"facet",.88);e(_+A*T*1.117,.26,w,.013,.116,.209,"mark")}e(_,.21,w,T*2,.325,1.71,"facet",.84),e(_,.48,w,T*1.76,.079,1.61,"hull",.95);for(let A of p)e(_+A*T*.65,.49,w-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(_,.56,w+.46+.09*A,T*.94,.014,.059,"ink");let R=E?.26:-.065;e(_,.55,w+R,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,L])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([B,U])=>[_+B*T*L*.89,A,w+R+U*L*(E?.57:.49)])),(A,L)=>L===2?"light":A===0?"steel":"hull"),e(_+.095,.92,w+R,.29,.1,.23,"steel",.87),e(_+.095,1.02,w+R,.24,.025,.14,"facet");let P=E?-1.67:-1.46,I=E?1.38:.9;i([_,.74,w+R-.24],[_,I,w+P],.065,"steel",6),i([_,I-(E?.07:.016),w+P+.13],[_,I,w+P],.092,"ink",6),i([_,I,w+P],[_,I+.004,w+P-.038],.079,"shadow",6),e(_-T*.42,.892,w+R+.05,.087,.043,.34,"mark",.96)}function m(_,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([b,E,T,R,P,I,A])=>[[-T,E],[T,E],[P,R],[P,I-.09],[A,I],[-A,I],[-P,I-.09],[-P,R]].map(([L,B])=>[_+L,B,w+b])),b=>b===4?"hull":b===3||b===5?"light":"facet"),e(_,.594,w-1.12,.69,.06,.063,"hull",.84);for(let b of p){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(T=>E.map(([R,P])=>[_+T*b,P,w+R])),"ink");for(let T=-3;T<=3;T++){let R=w+T*.252,P=Math.abs(T)===3?.253:.15,I=A=>[_+b*.493,P+.11*Math.sin(A*Math.PI/4),R+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(I(A),I(A+1),[_+b*.515,P,R],"steel")}e(_+b*.493,.33,w,.079,.085,1.69,"hull"),e(_+b*.52,.424,w-.3,.012,.118,.186,"mark"),e(_+b*.35,.56,w-.91,.093,.048,.066,"glass"),i([_+b*.389,.408,w+.96],[_+b*.389,.408,w+1.03],.082,"ink",6),e(_+b*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(_+b*.166,.698,w+.397,.27,.019,.645,"hull"),e(_+b*.079,.717,w+.397,.033,.021,.164,"steel")}e(_,.218,w+.99,.574,.395,.042,"ink"),e(_,.235,w+1.01,.535,.353,.036,"hull",.96),e(_,.242,w+1.03,.594,.055,.058,"steel"),e(_,.497,w+1.045,.19,.031,.027,"steel"),i([_+.18,.66,w-.297],[_+.18,.739,w-.297],.208,"ink",8),e(_+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(_+.18,.9,w-.238,.21,.033,.129,"light"),i([_+.18,.815,w-.43],[_+.18,.895,w-.953],.034,"steel",6),i([_-.231,.66,w-.452],[_-.231,.748,w-.452],.142,"steel",8),e(_-.231,.731,w-.452,.193,.04,.16,"light",.89),e(_-.231,.694,w-.579,.149,.037,.036,"glass");for(let b=0;b<3;b++)e(_-.222,.67,w-.241+.076*b,.265,.013,.039,"ink")}function v(_,w,y){for(let b of p)i([_+.23*b,.17,w],[_+.44*b,.17,w],.189,"ink",7),i([_,.32,w],[_+b*.54,.04,w+.78],.074,"steel");if(e(_,.27,w,.62,.15,.56,"facet",.85),e(_,.41,w-.12,.74,.42,.095,"hull",.65),y)for(let b of p)i([_+b*.16,.44,w],[_+b*.16,1.29,w-.74],.064,"mark");else i([_,.47,w],[_,.86,w-1.13],.078,"ink",6)}function M(_,w,y){for(let b=-1;b<=1;b++){let E=_+b*.32,T=w+Math.abs(b)*.21;for(let R of p)i([E+R*.075,.01,T+.06*R],[E+R*.043,.29,T],.055,"ink");if(e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,y==="engineer"?"light":"steel",.7),y==="engineer"){e(E,.303,T+.13,.201,.252,.134,"deck",.88),e(E,.383,T+.13,.21,.046,.15,"steel"),i([E-.095,.5,T],[E-.122,.293,T-.044],.05,"facet"),i([E+.095,.5,T],[E+.125,.372,T],.05,"facet"),i([E+.125,.372,T],[E+.15,.369,T-.12],.047,"hull"),i([E+.15,.116,T-.188],[E+.15,.698,T-.035],.025,"deck"),b?(e(E+.15,.058,T-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,T-.035,.112,.033,.04,"steel")):i([E+.15,.73,T-.203],[E+.15,.659,T+.128],.045,"steel");continue}i([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(y==="mountain"||y==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),y==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function x(_,w){if(["tank","heavy","cruiser","spg"].includes(o))g(_,w,o);else if(o==="marine")m(_,w);else if(["at","artillery"].includes(o))v(_,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))S(_,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let y of p){e(_+y*.31,.28,w,.31,.33,.82,"deck"),e(_+y*.31,.57,w-.32,.205,.35,.31,"steel"),e(_+y*.31,.61,w,.23,.42,.26,"hull");for(let b of p)e(_+y*.31,0,w+b*.26,.166,.32,.088,"ink")}else M(_,w,o)}if(l)for(let _=0;_<a;_++)x([0,-1.46,1.46][_],_?-.96:-1.82);c&&v(-2.29,.94,!1),f&&S(0,.38,"command"),h&&S(-1.02,1.92,"ssm"),u&&S(1.82,1.22,"sam"),d&&S(.38,2.28,"supply")}var Pd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],M_=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Id(n,t,e=0){let i=ho[e].map(uo);if(n==="army")for(let s=0;s<3;s++)i[s]=uo(Pd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=uo(n==="army"&&s<3?Pd[1][s]:ho[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*M_[s]))}return i[7]=uo(Fl(e,t)),i}var Ld=n=>Fl(0,n)??"#8b989d";function b_({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var S_={navy:Ed,air:Cd,army:Rd,ballistic:b_};function Ol(n){let t=Sd(),e=S_[n.branch];if(!e)return;e(t,n);let i=Id(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(fo.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new wr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function zh(n,t=!1){let e=new os({vertexColors:!0,flatShading:!0,side:Ue,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594-alpha",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover,amaSoot;varying float role,cloud,scorch;varying vec3 paintPoint;
`+i.vertexShader.replace("#include <color_vertex>",`
    role=paintRole;cloud=amaCover;scorch=amaSoot;
    paintPoint=position;
    // Retain Three's vertex alpha initialization. Replacing only RGB
    // leaves vColor.a undefined on transparent meshes (including a
    // future casualty long before the hit in a legacy replay).
    #include <color_vertex>
    #ifdef USE_INSTANCING_COLOR
      vColor.rgb=abs(role-7.)<0.2?instanceColor:color.rgb;
    #endif
  `),i.fragmentShader=`
  varying float role,cloud,scorch;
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
    if(scorch>0.){
      // Char reuses the same local coordinates as paint wear. Faction
      // panels, glass, armour and decks all cool down on the same model.
      float dark=dot(outgoingLight,vec3(.25,.6,.15))*.14;
      float ash=clamp(scorch*(1.07+weathering*1.7),0.,1.);
      outgoingLight=mix(outgoingLight,vec3(.035,.027,.024)+dark,ash);
    }
    #include <opaque_fragment>
  `)},e}var w_=n=>n.branch==="army"?["side","top","angle"]:["side","top"],T_={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function A_(n,t){let e=Ol(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of w_(n.plan)){let a=E_(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:h}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,h)}}return r}finally{e.dispose()}}function E_(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,h=-1/0,u=i==="angle"?Math.PI*35/180:0,f=i==="angle"?Math.PI*27/180:0,d=Math.cos(u),p=Math.sin(u),S=Math.cos(f),g=Math.sin(f);for(let y=0;y<s.length;y+=3){let b=n[y]*(r?1:o),E=n[y+1]*(r?Math.sqrt(o):o),T=n[y+2]*o,R=T*d-b*p,P=-b*d-T*p,I=i==="top"?-b:-E*S+P*g,A=i==="top"?E:P*S+E*g;s[y]=R,s[y+1]=I,s[y+2]=A,a=Math.min(a,R),l=Math.max(l,R),c=Math.min(c,I),h=Math.max(h,I)}if(!(l>a&&h>c))return null;let m=Math.min(1056/(l-a),(r?440:558)/(h-c)),v=Math.ceil((l-a)*m)+10,M=Math.ceil((h-c)*m)+10,x=new Float32Array(v*M).fill(-1/0),_=new Uint8Array(v*M);for(let y=0;y<s.length;y+=3)s[y]=(s[y]-a)*m+4.5,s[y+1]=(s[y+1]-c)*m+4.5,s[y+2]*=m;for(let y=0;y<s.length;y+=9){let b=s[y],E=s[y+1],T=s[y+2],R=s[y+3],P=s[y+4],I=s[y+5],A=s[y+6],L=s[y+7],B=s[y+8],U=R-b,F=P-E,k=I-T,G=A-b,W=L-E,H=B-T,J=U*W-G*F;if(Math.abs(J)<1e-7)continue;let z=1/J,Z=Math.ceil(Math.min(b,R,A)),et=Math.floor(Math.max(b,R,A)),At=Math.ceil(Math.min(E,P,L)),St=Math.floor(Math.max(E,P,L)),Nt=(k*W-F*H)*z,jt=(U*H-k*G)*z,Lt=(.43*Nt+.72*jt+.52)/Math.hypot(1,Nt,jt),_t=Math.min(244,Math.max(52,Math.round(43+(T_[fo[t[y/3]]]??.58)*160+51*Lt)));for(let Ct=At;Ct<=St;Ct++)for(let K=Z;K<=et;K++){let bt=((K-b)*W-(Ct-E)*G)*z,ft=(U*(Ct-E)-F*(K-b))*z;if(bt<-1e-5||ft<-1e-5||bt+ft>1.00001)continue;let Pt=Ct*v+K,wt=T+bt*k+ft*H;wt<x[Pt]-1e-5||(x[Pt]=wt,_[Pt]=_t)}}let w=new Uint8ClampedArray(v*M*4);for(let y=v;y<_.length-v;y++){if(!_[y])continue;let b=x[y],E=!_[y-1]||!_[y+1]||!_[y-v]||!_[y+v],T=b-Math.min(x[y-1],x[y+1],x[y-v],x[y+v])>2.3,R=Math.abs(2*b-x[y-1]-x[y+1])+Math.abs(2*b-x[y-v]-x[y+v])>1.2,P=E?254:T?235:R?214:_[y],I=y*4;w[I]=Math.max(3,P-20),w[I+1]=P+7,w[I+2]=P+23,w[I+3]=255}return{width:v,height:M,pixels:w}}var Vh=Math.PI*2,C_=[16774316,16765529,16751150,16145444,14629908],R_=[3157298,4012352,5261386,6641755,7694699];function Dd(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,h=Math.sqrt(c)*t.size,u=c*t.size,f=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+f)*.47,p=t.flood?.18:0,S=u*(.37*Math.cos(p)+d*Math.sin(p)),g=s.x-a*S,m=s.y+h*(d*Math.cos(p)-.37*Math.sin(p)),v=s.z+l*S,M=h*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,_=Math.ceil((t.heavy?16:10)*i);for(let y=0;y<_&&!n.full;y++){let b=(x+e*(t.heavy?.32:.54)+y/_)%1,E=.036+b*.095,T=b*b*(t.heavy?1.12:.58),R=M*(.065+.142*b)*(1-b**5)*(t.heavy?1.45:.89),P=(t.fire?.41:.09)+b*(t.heavy?2.05:1.12),I=Vh*(x+.31*y+.17*b);n.puff(g+M*(E*Math.cos(I)+T),m+M*P,v+M*(E*Math.sin(I)+.3*T),R,R_[Math.min(4,Math.floor(b*3)+y%2)],1.28)}if(!t.fire)return;let w=Math.ceil(i*25);for(let y=0;y<w&&!n.full;y++){let b=(x+e*(1.07+.11*(y%4))+y/w)%1,E=Vh*(x+.382*y+.018*Math.sin(b*Vh)),T=(.073+.04*(y%3))*(1-.4*b),R=(1-b*.89)*(.086+.018*(y%3))*M,P=T*Math.cos(E),I=T*Math.sin(E);n.puff(g+M*(P*l-I*a+b*b*.14),m+M*(.092+b*(.53+.1*(y%3))),v+M*(P*a+I*l),R,C_[Math.min(4,Math.floor(b*5))],1.8+.52*Math.sin(y))}}var P_=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],mo=new Map;for(let n of P_)for(let[t,e]of n.options)mo.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function I_(){return{day:1,time:"12:00",weather:"clear"}}function L_(n){if(n===void 0)return I_();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!mo.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...F_(n.climate)}}var Ud=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Fd(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Od(n){return L_({time:n,weather:"clear"}),Fd(Ud(n))}function Gh(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Fd((Ud(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Bd(n,t){let e=mo.get(Gh(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var D_=["white","blue","yellow","orange","red"],N_=24;function U_(n){if(!n||typeof n!="object"||Array.isArray(n)||!mo.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function F_(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>N_||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(U_)}}}function O_(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Gh(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function Nd(n){return n==="high-temperature"||n==="icing"?0:D_.indexOf(mo.get(n)?.level)}function kd(n,t,e=t,i=O_(n)){let s=Gh(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Nd(l.weather)>=Nd(s)&&(s=l.weather)}return s}var Bl=n=>globalThis.amaTranslate?.(n)??n,zd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},B_='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Vd={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},kl=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function k_(n,t,e){let i=kl(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Vd[o]??Vd[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+B_;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Hh(n,t,e,i,s=!1){let r=k_(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=kl(o+20,a+20),c=l.getContext("2d"),h=r.getContext("2d");h.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function u(f,d,p,S,g,m){h.fillStyle=f,h.fillRect(0,0,r.width,r.height),c.globalAlpha=S,c.shadowColor=g,c.shadowBlur=m,c.drawImage(r,10+d,10+p,o,a)}return u("#0c0619",0,1,1,"#090417",5),u("#140822",0,1,.9,"#100916",3),u("#d560bc",-1,0,.46,"#be86f0",9),u("#65a3db",1,0,.44,"#6daedc",4),u(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var z_=n=>String(n).padStart(2,"0"),Wh=(n,t,e)=>Math.max(t,Math.min(n,e));function zl(n,t=!1){let e=kl(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let x=document.getElementById("gazeExit");if(x){let _=Hh(Bl("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),w=Hh("<","#f3daff",0,2,!0),y=kl(_.w+38,Math.max(26,_.h+18)),b=y.getContext("2d");b.drawImage(w.sprite,0,Math.round((y.height-14)/2)-10),b.drawImage(_.sprite,19,-1),x.replaceChildren(y)}}n.append(e);let r=[],o=[],a=0,l=!1,c,h,u,f,d,p;function S(x,_,w=15,y=1,b=!1){let E=[x,_,w,y,b].join("|"),T=s.get(E);return T||(T=Hh(x,_,w,y,b),s.size>=280&&s.delete(s.keys().next().value),s.set(E,T)),T}function g(x,_,w){if(_=Math.round(_)-10,w=Math.round(w)-10,!t){i.drawImage(x.sprite,_,w);return}let y=o[a++]??={};y.sprite===x.sprite&&y.x===_&&y.y===w||(l=!0,y.sprite=x.sprite,y.x=_,y.y=w)}function m(x,_,w,y,b){if(c=x,h=_,f=b,d=b*2,u=0,p=c<670||h<410,a=0,l=e.width!==c||e.height!==h,l?(e.width=c,e.height=h):t||i.clearRect(0,0,c,h),r.length=0,t||r.push([c-181,0,c,Math.max(70,h*.05+48)]),!w?.time||c<235||h<135)return;let E=Math.round(Wh(c*.04,16,70)),T=Math.round(Wh(h*.06,15,68)),R=kd({weather:w.base},y,y,w.fronts??[]),P=Od(w.time).label,I=Bd(R).label,A="DAY "+z_(w.day??1),L=t||p,B=S(w.time,"#fff4ff",0,L?3:4,!0),U=S(A,"#eedaff",0,L?1.55:2,!0),F=S(Bl(I)+"  /  "+Bl(P),"#f6e8ff",15,L?1:1.2),k=T+U.h+(L?7:11);g(U,E,T),g(B,E,k),g(F,E-1,k+B.h+(L?4:10));let G=A+" "+w.time+" "+I+" "+P;e.dataset.weather!==G&&(e.dataset.weather=G),r.push([0,0,E+Math.max(B.w,F.w)+20,k+B.h+F.h+17])}function v(x,_,w,y,b=20,E=!1){if(!w||u>=f||x<0||_<0||x>c||_>h||d--<=0)return;let T=zd[y]??zd.unknown,R=Math.max(5,Math.min(32,Math.floor((c-28)/18)));w=Bl(w);let P=w.length>R?Array.from(w).slice(0,R-1).join("")+"\u2026":w,I=S(P,T,16,t||p?1:1.17),A=t?12:16,L=E?[[x-I.w/2,h-49]]:[[x+A,_-b-I.h],[x-A-I.w,_-b-I.h],[x+A,_+b],[x-A-I.w,_+b],[x-I.w/2,_-b-I.h-20],[x-I.w/2,_+b+20]];for(let[B,U]of L){let F=Math.round(B),k=Math.round(U);if(!(F<8||k<9||F+I.w>c-7||k+I.h>h-8)&&!r.some(G=>F<G[2]+6&&F+I.w>G[0]-6&&k<G[3]+2&&k+I.h>G[1]-2)){if(r.push([F,k,F+I.w,k+I.h]),!t&&!E){let G=k>_,W=G?1:-1,H=Wh(x,F+2,F+I.w-2),J=G?k-2:k+I.h+1;i.fillStyle=T,i.globalAlpha=.6;let z=Math.max(1,Math.abs(J-_));for(let Z=5;Z<z;Z++)i.fillRect(Math.round(x+(H-x)*Z/z),Math.round(_+W*Z),1,1);i.globalAlpha=1}g(I,F,k),u++;break}}}function M(){if(t&&(l||a!==o.length)){o.length=a,i.clearRect(0,0,c,h);for(let _ of o)i.drawImage(_.sprite,_.x,_.y)}let x=String(u);e.dataset.labels!==x&&(e.dataset.labels=x)}return{start:m,caption:v,finish:M,dispose(){s.clear(),e.remove()}}}var V_=2*Math.PI,Xh=n=>n-Math.floor(n),kn=n=>Xh(Math.sin(n*47.175+6.198)*7153.791),G_=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function qh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Vl(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function H_(n,t,e,i){Vl(n,t,e,i*5.5,"128,173,238",.38),Vl(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,V_),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=kn(r),a=kn(r+250);Vl(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+kn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function W_(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+kn(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Xh(a);if(c>.36)continue;let h=c/.36,u=Math.sin(Math.PI*h),f=t*(.17+.8*kn(l+83)-s*.03)-r*.18*h,d=e*(.025+kn(l+89)*.32+.46*h),p=r*(.043+.084*kn(l+55))*(.31+u),S=-p*(.29+kn(l+67)*.26),g=n.createLinearGradient(f,d,f+p,d+S);g.addColorStop(0,"#f4fbff"),g.addColorStop(.17,"#a4d9ff"),g.addColorStop(1,"#7d97ed00"),n.strokeStyle=g,n.beginPath(),n.moveTo(f,d),n.lineTo(f+p,d+S),n.globalAlpha=u*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=u,n.lineWidth=1.1,n.stroke(),Vl(n,f,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(f-1,d-1,2.2,2)}n.globalAlpha=1}function X_(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,h=c*8+r*4.5,u=h+.5*Math.sin(h*1.8+i*.29)+.16*Math.sin(4*h-i*.21)+i*.1,f=e*(.54-.14*r+.125*Math.sin(u)+.045*Math.cos(u*3+i*.24)+.036*Math.sin(h*3.7+i*.5)),d=.68+.12*Math.sin(h*62+i)+.14*Math.sin(h*183-i*.71)+.06*Math.sin(h*29+i*.34),p=e*(.58+.22*Math.sin(u*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(u*1.5)),n.setTransform(1,0,(l/t-.5)*p*.44,p,l,f),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Gd(n){let t,e,i="";function s(r,o,a,l,c,h){let u=r.weather;if(!G_(u)||!l||!c){t&&(t.hidden=!0),i="";return}let f=o.matrixWorld.elements,d=f[0]-f[2],p=qh(r.solar,o),S=u==="aurora"?h==="low"?7:15:30,g=!r.motion||u==="full-moon"?0:Math.floor(a*S),m=[u,l,c,g,d.toFixed(3),p.toFixed(4),r.night.toFixed(3),h].join("/");if(i===m)return;i=m,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=u;let v=Math.min(1,(h==="low"?750:h==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let M=e.createLinearGradient(0,0,0,c);M.addColorStop(0,"#060a21e0"),M.addColorStop(.35,"#10162e99"),M.addColorStop(.74,"#20254424"),M.addColorStop(1,"#21274700"),e.fillStyle=M,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let _=kn(x+601),w=.55+1.2*kn(x+150);e.globalAlpha=(1-_)*(.32+.62*kn(x)),e.fillRect(l*Xh(kn(x+66)-d*.09),c*_*.85,w,w)}e.globalAlpha=1,u==="full-moon"&&H_(e,p*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),u==="aurora"&&X_(e,l,c,g/S,d),u==="meteor-shower"&&W_(e,l,c,g/S,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Gl=`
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
`;function nr(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var q_=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Hd=new Map;for(let n of q_)for(let[t,e]of n.options)Hd.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Y_=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Z_(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function go(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Z_((Y_(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var J_=["white","blue","yellow","orange","red"],Hl=24;function j_(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||go(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function gs(n){return n==="high-temperature"||n==="icing"?0:J_.indexOf(Hd.get(n)?.level)}function Wd(n,t,e=t,i=j_(n)){let s=go(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&gs(l.weather)>=gs(s)&&(s=l.weather)}return s}var Yh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Wl=(n,t,e)=>n+(t-n)*e;function K_(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Wl(n>>s&255,t>>s&255,e))<<s;return i}function $_(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=Yh.findIndex(u=>u[0]>e),s=Yh[i-1],r=Yh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((u,f)=>(f<4?K_:Wl)(u,r[f+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],h=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*h,c,-Math.sin(l)*h],night:Wl(s[7],r[7],o),dusk:Wl(s[8],r[8],o)}}var Q_={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Xd=new Map(Object.entries(Q_).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function bi(n){return Xd.get(n)??Xd.get("clear")}function Xl(n){if(!n?.time)return n;let t=go(n.base,n.time),e=i=>go(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Zh(n,t){return n=Xl(n),n?.showEffects===!1?"clear":Wd({weather:n?.base??"clear"},t,t,n?.fronts??[])}function ql(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=Xl(n),r=gs(t),o=s.filter(a=>a.radius>0&&gs(a.weather)>=r).sort((a,l)=>gs(a.weather)-gs(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Wi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function qd(n,t={x:0,y:0},e=0){let i=Zh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=$_(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...bi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Wi(e):0}}var xs=4200,xo=n=>n-Math.floor(n),yo=Mi.clamp;function Yl(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var Yd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function tv(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...bi(t.weather)}})}function Zd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?yo(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Jh(){let n=new an,t=new dn,e=new ce,i=[],s=[],r=0,o=0,a=0;function l(h,u=xs,f){if(r=yo(Math.floor(u),0,xs),i=[],s=[],!(!h||!r)){o=h.width/2,a=h.height/2,i=tv(f??ql(h));for(let d of i)!Yd[d.weather]||d.blockers.some(p=>Math.hypot(p.x-d.x,p.y-d.y)+d.radius<=p.radius)||s.push({...d,rate:Yd[d.weather],weight:0})}}function c(h,u,f,d,p,S){if(!s.length||!(f>0))return 0;S?.motion===!1&&(h=0);let g=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let m=Wi(h),v=0,M=0;for(let x of s){let _=x.global?1:Math.min(1,x.radius/f),w=x.global||Math.hypot(u.x-x.x,u.y-x.y)<=f+x.radius;x.weight=w?x.rate*Math.max(.025,_*_):0,v+=x.weight}for(let x of s){if(!x.weight||M>=r)continue;let _=x.weather,w=x.snow,y=_==="typhoon",b=Math.min(f,500),E=x.global?f:Math.min(x.radius,f),T=x.global?u.x:yo(u.x,x.x-x.radius+E,x.x+x.radius-E),R=x.global?u.y:yo(u.y,x.y-x.radius+E,x.y+x.radius-E),P=Math.min(160,f*.38);if(_==="thunderstorm"&&m>.16&&M+16<=r){let U=Math.floor(h/6),F=Math.min(E*.14,P*.18),k=T+Math.sin(U*7.7)*F,G=R+Math.cos(U*1.7)*F,W=k,H=G,J=P;for(let z=1;z<=16;z++){let Z=k+Math.sin(z*3.91+U)*F*.17+Math.sin(z*.56)*F*.4,et=G+Math.cos(z*2.4+U)*F*.21,At=P*(1-z/16);Math.abs(Z)<=o&&Math.abs(et)<=a&&Math.abs(W)<=o&&Math.abs(H)<=a&&Zd(x,W,H,Z,et)&&(p(W,J,H,Z,At,et,_,m,!0),M++),W=Z,H=et,J=At}}let I=Math.min(r-M,Math.ceil(r*x.weight/Math.max(1,v))),A=Math.max(.035,b*(w?.0014+.0014*x.wind:.011+x.wind*.009)),L=(w?.45:.18)+x.wind*(w?1.7:.64),B=h*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+L);for(let U=0;U<I;U++){let F=Yl(U+xs+1),k=xo(Yl(U+1)+B*(.83+.34*F)),G=(1-k)*P,W=x.dx,H=x.dy,J,z,Z=Yl(U+2*xs+1),et=Yl(U+3*xs+1),At=(k-.5)*L*P;if(y){let _t=T+(2*xo(Z-T/(2*E))-1)*E-x.x,Ct=R+(2*xo(et-R/(2*E))-1)*E-x.y,K=Math.hypot(_t,Ct),bt=At/(K+P*.12);if(K<.06*E)continue;let ft=Math.sin(bt),Pt=Math.cos(bt);J=x.x+_t*Pt-Ct*ft,z=x.y+_t*ft+Ct*Pt,W=(x.y-z)/K,H=(J-x.x)/K}else{let _t=w?Math.sin(U+h*2.9)*A*3.7:0;J=T+(2*xo(Z+(At*W+_t*H-T)/(2*E))-1)*E,z=R+(2*xo(et+(At*H-_t*W-R)/(2*E))-1)*E}if(Math.abs(J)>o||Math.abs(z)>a||(n.center.set(J,G,z),d&&!t.intersectsSphere(n)))continue;let St=g?yo(.5+((J-u.x)*g[8]+(z-u.y)*g[10])/f,0,1):.5,Nt=A*(.44+.58*St+.54*F),jt=J-Nt*L*W,Lt=z-Nt*L*H;Math.abs(jt)>o||Math.abs(Lt)>a||!Zd(x,J,z,jt,Lt)||(p(J,G,z,jt,G+Nt,Lt,_,.25+.34*St+.4*F,!1),M++)}}return M}return{configure:l,paint:c,get fields(){return i}}}var _o={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function ev(){let n=new Yn(nr(),128,128,zi);n.wrapS=n.wrapT=Ii,n.minFilter=yn,n.magFilter=We,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new as,e=new Zn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Hl+1;function s(g){let m=new Dn(new Float32Array(i*3*4),4);return t.setAttribute(g,m),m}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new Bt},extent:{value:new Bt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Vt},flash:{value:0}},h=new Ze({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),u=new Be(t,h);u.frustumCulled=!1,u.renderOrder=2;let f=new Vt,d=new Vt;function p(g,m,v){c.extent.value.set(g.width*.5,g.height*.5);let M=v<=640?1:v<=2400?2:3,x=0;for(let[_,w]of m.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*_);let y=_o[w.weather];if(!y)continue;let[b,E,T,R]=y,P=R===4?1:M,I=1-(1-E)**(1/P);f.set(b);for(let A=0;A<P;A++){let L=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*L,w.dy*L,w.first,w.last),a.setXYZW(x,f.r,f.g,f.b,I),l.setXYZW(x,T*(A+.23)/P,R,A,+!!w.global),x++}}t.instanceCount=x;for(let _ of[r,o,a,l])_.needsUpdate=!0}function S(g,m,v,M){M?.motion===!1&&(g=0),c.clock.value=g,c.range.value=Math.max(.01,v),c.focus.value.set(m.x,m.y),c.flash.value=Wi(g),c.light.value.set(16777215).lerp(d.set(M?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(M?.night??0))}return{mesh:u,configure:p,paint:S,dispose(){h.dispose(),t.dispose(),n.dispose()}}}function jh(n){let t=Jh(),e,i,s="",r=0,o=0,a=!1,l=new Vt(9816550),c=new Vt(16120319),h=new Vt(14085119);function u(){let g=new Te;for(let m of["position","color"])g.setAttribute(m,new Ye(new Float32Array(xs*6),3).setUsage(wn));e=new Li(g,new xi({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=ev(),n.add(e,i.mesh)}function f(g,m=xs){let v=m+"|"+JSON.stringify(g);v!==s&&(s=v,t.configure(g,m),a=t.fields.some(M=>_o[M.weather]),a&&(e||u(),i.configure(g,t.fields,m)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(g,m,v,M,x,_,w,y,b){let{position:E,color:T}=e.geometry.attributes,R=2*r++;E.setXYZ(R,g,m,v),E.setXYZ(R+1,M,x,_);let P=b?h:w.includes("snow")||w==="blizzard"?c:l,I=b?y*1.8:y*(1-o*.53)*(P===c?1.32:1),A=P===l?I*.28:I;T.setXYZ(R,P.r*I,P.g*I,P.b*I),T.setXYZ(R+1,P.r*A,P.g*A,P.b*A)}function p(g,m,v,M,x){if(!a)return;o=x?.night??0,r=0,i.paint(g,m,v,x),t.paint(g,m,v,M,d,x);let _=e.geometry;if(e.visible=r>0,_.setDrawRange(0,r*2),r)for(let w of[_.attributes.position,_.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function S(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:f,paint:p,get count(){return r},active:()=>a,dispose:S}}function Kh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,h=e-s,u=c*c*(3-2*c),f=h*h*(3-2*h);return((n[a+r]*(1-u)+n[a+o]*u)*(1-f)+(n[l+r]*(1-u)+n[l+o]*u)*f)/255-.5}function Jd(){let n=Jh(),t=new ce,e=nr(),i=new V,s=new V,r=new V,o=Array.from({length:5},()=>[]),a,l,c,h,u,f,d=0,p,S,g,m;function v(T,R,P,I,A,L){(T!==a||l!==L)&&(l=L,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=R,h=Math.max(1,P),f=A,u=f.motion===!1?0:I,m=Wi(u)}function M(T,R){let P=n.fields;for(let I=P.length-1;I>=0;I--){let A=P[I];if(A.global||(T-A.x)**2+(R-A.y)**2<=A.radius**2)return A}}function x(T,R,P,I,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/P-1,1-2*(R+.5)/I,A).applyMatrix4(t),M(i.x,i.z)}function _(T){if(T.global)return 1;let R=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-Mi.smoothstep(R,.47,1)}function w(T,R,P,I,A,L,B){if(!n.fields.length)return;t.copy(A).invert();let U=A.elements;for(let F=0,k=Math.min(2600,Math.floor(P*I/300));F<k;F++){let G=F*6,W=Math.floor((L[G]*256+L[G+1])*P/65536),H=Math.floor((L[G+2]*256+L[G+3])*I/65536),J=x(W,H,P,I,R[H*P+W]);if(!J||J.wind<.2||L[G+4]>255*J.wind)continue;let z=-J.dy,Z=J.dx;J.weather==="typhoon"&&(z=i.x-J.x,Z=i.z-J.y);let et=(z*U[0]+Z*U[8])*P,At=-(z*U[1]+Z*U[9])*I,St=Math.hypot(et,At)||1,Nt=Math.max(0,Math.sin(F*1.53+u*(.7+J.wind*2))),jt=(69+52*(J.weather==="sea-tide"))*_(J)*Nt*J.wind*(1-f.night*.68);if(!(jt<2))for(let Lt=0;Lt<2+J.wind*L[G+5]/34;Lt++){let _t=W+Math.round(Lt*et/St),Ct=H+Math.round(Lt*At/St);if(_t<0||_t>=P||Ct<0||Ct>=I||R[Ct*P+_t]===2)break;if(B?.[Ct*P+_t])continue;let K=(Ct*P+_t)*4;T[K]+=jt*.7,T[K+1]+=jt*.91,T[K+2]+=jt}}}function y(T,R,P){let I=Math.min(144,Math.ceil(R/9)),A=Math.min(88,Math.ceil(P/9));p||(p=document.createElement("canvas"),S=p.getContext("2d")),(!g||p.width!==I||p.height!==A)&&(p.width=I,p.height=A,g=S.createImageData(I,A));let L=g.data;L.fill(0);for(let B=0;B<A;B++)for(let U=0;U<I;U++){let F=Math.floor((U+.5)*R/I),k=Math.floor((B+.5)*P/A),G=x(F,k,R,P,T[k*R+F]);if(!G||!_o[G.weather])continue;let[W,H,J,z]=_o[G.weather],Z=(i.x-G.x)/h,et=(i.z-G.y)/h,At=(Z*G.dx+et*G.dy)*8-u*(.18+G.wind*.7),St=(Z*G.dy-et*G.dx)*5,Nt=Kh(e,At,St),jt=1+.54*Nt+.31*Kh(e,At*3.3,St*2.4+Nt)+.15*Kh(e,St*6,At*7)+(z===3?.18*Math.sin(Math.atan2(et,Z)*4-Math.hypot(Z,et)*44-u*2):0),Lt=Math.max(.18,1-i.y/(J*h+1)),_t=z===2?m:0,Ct=1-.64*f.night+.45*_t,K=(B*I+U)*4;L[K]=(W>>16)*Ct,L[K+1]=(W>>8&255)*(Ct-.1*f.dusk),L[K+2]=(W&255)*(Ct+.13*f.night-.19*f.dusk),L[K+3]=255*_(G)*Math.min(.86,(H*jt+_t*.2)*Math.min(1,Lt))}S.putImageData(g,0,0)}function b(T,R,P,I,A){d=0;for(let L of o)L.length=0;n.fields.length&&(t.copy(I).invert(),y(T,R,P),n.paint(u,c,h,A,(L,B,U,F,k,G,W,H,J)=>{if(s.set(L,B,U).applyMatrix4(I),r.set(F,k,G).applyMatrix4(I),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let z=(1+s.x)*R/2,Z=(1-s.y)*P/2;if(z<0||z>=R||Z<0||Z>=P||s.z>T[Math.floor(Z)*R+Math.floor(z)]+1e-6)return;let et=J?4:(bi(W).snow?2:0)+(H>.58?1:0);o[et].push(z,Z,(1+r.x)*R/2,(1-r.y)*P/2),d++},f))}function E(T,R,P){if(n.fields.length){T.save(),T.drawImage(p,0,0,R,P),T.lineCap="round";for(let I=0;I<o.length;I++){let A=o[I];if(A.length){T.beginPath();for(let L=0;L<A.length;L+=4)T.moveTo(A[L],A[L+1]),T.lineTo(A[L+2],A[L+3]);I===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*m,T.stroke()),T.strokeStyle=I<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][I],T.globalAlpha=I===4?m:[.24,.48,.54,.84][I]*(1-.37*f.night),T.stroke()}}T.restore()}}return{set:v,waves:w,prepare:b,draw:E,at:M,sample:x,get count(){return d},get flash(){return m}}}var Jl,ir,nv=n=>Math.max(0,Math.min(1,n)),tn=n=>(n=nv(n),n*n*(3-2*n)),$h=(n,t,e)=>n+(t-n)*e;function bo(n,t){let e=Math.imul(n+187,374761393)+Math.imul(t-357,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function vo(n,t){let e=Math.floor(n),i=Math.floor(t),s=tn(n-e),r=tn(t-i);return $h($h(bo(e,i),bo(e+1,i),s),$h(bo(e,i+1),bo(e+1,i+1),s),r)}function iv(n,t,e){for(let i=0;i<96;i++){let s=(i+.5)/96*2-1,r=(e+.5)/96,o=r*2-1,a=37*t,l=vo(s*5+a,o*4),c=vo(s*11+a,o*9),h=vo(s*23+a,o*16),u=bo(i+a,e),f=h*.3+l*.37+u*.12+c*.21,d,p;if(t===3){let g=Math.sqrt(s*s+o*o)+(f-.5)*.16;d=(.75*(1-tn(g/.49))+.35*(1-tn(Math.abs(g-.69)/.18))+.41*(1-tn(Math.abs(g-.79)/.043))+.25*(1-tn(Math.abs(g-.5)/.09)))*(.3+.85*tn((f-.23)/.52)),p=.42+.52*f}else{let g=vo(s*13+a,r*4)*.39+vo(s*27+a,r*8)*.23+f*.38,m=Math.abs(s+.14*r*Math.sin(6*r+a)+.07*(l-.5)),v=(t===2?.84-.24*r:.72-.45*r)+.34*(g-.5),M=1-tn((m-v*.38)/(.67*v+.13)),x=1-tn((r-.61-(g-.52)*.63-(l-.5)*.13+m*.12)/.32),_=(1-tn(m/.99))*(1-tn((r-.53)/.46))*tn((f-.5)/.25);d=(M*x*(.67+.26*g+.18*f)+.45*_)*tn(r/.065),p=.3+.33*g+.3*f+.15*r+.092*s}let S=4*((e+(t>>1)*96)*192+i+(t&1)*96);n[S]=135+138*p,n[S+1]=169+99*p,n[S+2]=191+78*p,n[S+3]=255*d*tn((1-Math.abs(s))/.08)*tn((1-Math.abs(o))/.08)}}var Zl,Mo=0;function Qh(n){if(!Jl){for(Zl??=new Uint8ClampedArray(36864*4);Mo<384;){if(n&&Mo%4===0&&n.timeRemaining()<2){requestIdleCallback(Qh);return}iv(Zl,Math.floor(Mo/96),Mo%96),Mo++}Jl=new Uint8Array(Zl.buffer),Zl=null}}typeof globalThis.requestIdleCallback=="function"&&requestIdleCallback(Qh);function tu(){return Jl||Qh(),Jl}function eu(){if(!ir){ir=document.createElement("canvas"),ir.width=ir.height=192;let n=ir.getContext("2d"),t=n.createImageData(192,192);t.data.set(tu()),n.putImageData(t,0,0)}return ir}var So=96;function jd(n,t,e,i,s,r){return function(a,l,c,h,u=!1,f=1){if(l>=1.7)return;let d=l/(u?1.13:1),p=.5+.5*Math.sin(61.93*h+.72),S=c*(u?1.42:.79+.33*p),g=1-Math.exp(-8.7*d),m=1-tn((d-.34)/.79),v=S*(.46+.65*g+d*.42),M=S*(.33+4.61*g)*m,x=1-tn((l-.44)/1.26),_=S*(.96+3.88*(1-Math.exp(-1.66*l))+.93*l);if(n(12,a,i,_,16777215,x*.61,3),d<1.07&&n(12,a,i,S*(.68+1.01*g+d*.52),16777215,.82*m,3),u&&l<.31&&n(1,a,null,c*(4.3+3*g),11591153,.82*(1-l/.31)),M>.04*S&&r()){let y=S*(p-.5)*g*1.02;e.set(a.x+y,a.y+M,a.z+y*.63),n(11,a,e,v,16777215,m*.9,h%2);let b=f<.5?2:4;for(let E=0;E<b&&r();E++){let T=h*1.74+E*2.4,R=.5+.5*Math.sin(E*1.8+3.24*h+.4),P=d-.018*(E+1),I=.64+.31*R,A=P/I;if(A<0||A>=1)continue;let L=(1-Math.exp(-8*A))*(1-tn((A-.23)/.77)),B=S*(.29+(1-R)*2.7+1.09*g)*(1-Math.exp(-4*A)),U=Math.cos(T),F=Math.sin(T);t.set(a.x+B*U*.23,a.y,a.z+B*F*.23),e.set(a.x+B*U+y*.38,a.y+S*(1.88+2.42*R)*L,a.z+B*F),n(11,t,e,v*(E===2?.98:.69),16777215,.74*(1-A*A),E%3)}r()&&(e.set(a.x+y*.8,a.y+M*.56,a.z),n(11,a,e,S*(1.28+1.04*g+d),16777215,m*.5,2))}if(f<.45||d<.07||d>1.26)return;let w=Math.ceil(s.density*f*21);for(let y=0;y<w&&r();y++){let b=2.39996*y+1.52*h,E=.5+.5*Math.sin(h*2.93+y*77.6),T=.5+.5*Math.sin(b*6.275+.2),R=(d-.042*(y%5))/(.53+.55*E);if(R<0||R>=1)continue;let P=S*(.37+(.8+3.89*T)*(1.23-.58*E)*R);t.set(a.x+P*Math.cos(b),a.y+S*(.76+4.18*E)*4*R*(1-R),a.z+P*Math.sin(b)),n(13,t,null,S*(.019+.047*T),15923711,.78*(1-R*R)*tn(R*4),0)}}}var sv=n=>Math.min(1,Math.max(0,n)),rv=[4185343,12255231,3179007,8385279],ov=[16744992,16768116,16732180,16757281],Kd=(n,t)=>t||n==="ray"||n==="computer",jl=n=>1-Math.exp(-Math.max(0,n+.009)*17);function $d(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?rv:ov;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,h=.5+.5*Math.sin(l*4.33+1),u=.5+.5*Math.cos(l*3.11+1),f=a%3===0,d=a%6===1,p=d?.84+.116*u:f?.26+.14*h:.37+.25*u,S=t/p;if(S>=1)continue;let g=c*2.399963+.27*Math.sin(c*8.25)+(f?0:.41*(u-.5)),m=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(f?0:(h-.5)*.29)),v=Math.sqrt(1-m*m),M=Math.cos(g)*v,x=Math.sin(g)*v,w=(f?6.3+9.3*h:d?8.4+10*u:4.1+9.9*h)*(d?.4*(1-Math.exp(-t*10))+.6*S:.63*(1-Math.exp(-t*13))+.37*S),y=w*(1-(d?.085+.33*Math.exp(-t*13):(f?.94:.42)*(1-S*S)*(1-.78*S))),b=(f?.85+.42*u:d?.27:.24+.22*h)*(1-.68*S),E=(d?.93:f?1.34:1.08)*(1-S*S)*(1-.45*S);r(M*y,m*y,x*y,M*w,m*w,x*w,b,o[a%4],E)}}function Qd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,h=Math.hypot(l,c);if(h<.4||a<.004)return;let u=-c/h,f=l/h;function d(p,S,g){let m=l*.16,v=c*.16,M=u*p,x=f*p;n.globalAlpha=sv(S),n.fillStyle=g,n.beginPath(),n.moveTo(t,e),n.lineTo(t+m+M,e+v+x),n.lineTo(i,s),n.lineTo(t+m-M,e+v-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var ep=n=>Math.max(0,Math.min(1,n)),Xi=n=>(n=ep(n),n*n*(3-2*n)),tp={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function np(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function ip(n,t,e,i,s){if(!n||t<=0||t>=tp[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,h=a?2304825:o?9747666:10389875;for(let u=0;u<l;u++){let f=u*2.399963+e*.92,d=.5+.5*Math.sin(f*6.2),p=.5+.5*Math.cos(f*2.86),S=.025+u%3*.076+d*.06,g=t-S;if(g<=0)continue;let m=tp[n]*(u%3===1?.75:.87+.13*p)-S,v=Xi(g/.24)*(1-Xi((g/m-.28)/.72));if(v<.004)continue;let M=1-Math.exp(-g*1.56),x=f+g*(u%2?-.56:.66),_=.32+M*(.98+1.56*d)+g*.54,w=_*Math.cos(x),y=_*Math.sin(x);if(r){s(w,.4+g*(4+3*p),y,.32+.37*d,8642047,.58*v,f);continue}let b=u%3!==1,E=a?1.8+M*(b?3+3*p:1.5)+g*(b?1.6:.92):o?1.1+M*(2+p*3)-g*.66:.9+g*(1.25+p),T=g*(a?2.92:1.9)*(.77+.41*p),R=(.64+M*(1.15+1.39*d)+g*.64)*(a?1.19:1),P=u%4===2,I=P?c:a&&u%4===3?5464177:h,A=(P?.32:a?.68:.43)*v;s(w+T,E+Math.sin(x)*M*.63,y+T*.27,R,I,A,f+g*.31)}}var wo=new Map,oi=64,av;function lv(){let n=new Float64Array(oi*oi*3),t=(s,r)=>{let o=Math.imul(s+71,374761393)+Math.imul(r+13,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},e=(s,r,o)=>s+(r-s)*o,i=(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=Xi(s-o),c=Xi(r-a);return e(e(t(o,a),t(o+1,a),l),e(t(o,a+1),t(o+1,a+1),l),c)};for(let s=0;s<oi;s++)for(let r=0;r<oi;r++){let o=(r+.5)/oi*2-1,a=(s+.5)/oi*2-1,l=Math.hypot(o,a),c=.54*i(o*3,a*3)+.28*i(o*6,a*6)+.18*i(o*13,a*13),h=(1-Xi((l-.15+.78*(c-.5))/.7))*(1-Xi((l-.85)/.15)),u=.7+.54*c,f=47*Xi((.12-a)*1.44)*Xi(l*2.1)*c*1.8,d=(s*oi+r)*3;n[d]=u,n[d+1]=f,n[d+2]=255*h*(.57+c*.52)}return n}function cv(n){let t=document.createElement("canvas");t.width=t.height=oi;let e=t.getContext("2d"),i=e.createImageData(oi,oi),s=i.data,r=av??=lv();for(let o=0,a=0;o<s.length;o+=4,a+=3){let l=r[a],c=r[a+1];s[o]=(n>>16)*l+c,s[o+1]=(n>>8&255)*l+c,s[o+2]=(n&255)*l+c,s[o+3]=r[a+2]}return e.putImageData(i,0,0),t}function sp(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=wo.get(s);a||(wo.size>=64&&wo.delete(wo.keys().next().value),wo.set(s,a=cv(s))),n.save(),n.globalAlpha=ep(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var rp=new V,me=new V,ys=new V,Kl=new V,qi=new V,op=new V,hv=new V(0,1,0),uv=new V(1,0,0),nu=new Vt,Yi=n=>Math.max(0,Math.min(1,n)),fv=Float64Array.from({length:33},(n,t)=>Math.cos(t*Math.PI/16)),dv=Float64Array.from({length:33},(n,t)=>Math.sin(t*Math.PI/16));function ap(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let h=c>1152?Math.ceil(c/960):1,u=1152,f=48;function d(g){g.applyMatrix4(e.matrixWorldInverse);let m=e.isPerspectiveCamera?-g.z:1;return m<=0||(g.applyMatrix4(e.projectionMatrix),Math.abs(g.z)>1)?0:(g.x=i*(1+g.x)*.5,g.y=s*(1-g.y)*.5,s*.5*e.projectionMatrix.elements[5]/m)}function p(g,m,v,M,x,_,w){n.beginPath(),n.moveTo(g,m),n.lineTo(v,M),n.strokeStyle=_,n.lineWidth=x,n.globalAlpha=Yi(w),n.stroke()}function S(g,m,v,M,x,_,w){let y=v-g,b=M-m,E=Math.hypot(y,b);if(E<.25)return;let T=-b*x/E,R=y*x/E,P=n.createLinearGradient(g-T,m-R,g+T,m+R);for(let I of[-.5,.5])P.addColorStop(.5+I,_+"00"),P.addColorStop(.5+I*.6,_+"0b"),P.addColorStop(.5+I*.39,_+"19"),P.addColorStop(.5+I*.29,"#ff380955"),P.addColorStop(.5+I*.18,"#ff4c0d89"),P.addColorStop(.5+I*.128,"#ff9c30ac"),P.addColorStop(.5+I*.095,"#ffc73fcc"),P.addColorStop(.5+I*.066,"#ffda7de0"),P.addColorStop(.5+I*.042,"#fffffc");n.lineCap="butt",p(g,m,v,M,x*2,P,w),p(g,m,v,M,Math.max(.7,x*.104),"#fffde8",w*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let g=0;g<c&&u;g++){let m=l.getY(g),v=l.getZ(g),M=l.getX(g);if(h>1&&g%h&&m!==1&&m!==7&&m!==11)continue;ys.fromBufferAttribute(r,g);let x=d(rp.copy(ys));if(!x)continue;let _=Math.min(Math.max(i,s),M*x);if(_<.25)continue;let{x:w,y}=rp,b=m===11||m===0||m>=5&&m<=8;if(!b&&(w<-_||w>i+_||y<-_||y>s+_))continue;if(u--,m===14){n.globalCompositeOperation="source-over",n.globalAlpha=Yi(v*.81),n.fillStyle="#30251f",n.beginPath(),n.ellipse(w,y,_*.8,_*.37,0,0,Math.PI*2),n.fill();continue}if(m===11||m===12||m===13){if(n.globalCompositeOperation="source-over",n.globalAlpha=Yi(v),m===13)n.fillStyle="#ebfaff",n.fillRect(w-_*.6,y-_,.99*_,1.48*_);else if(n.drawImage){let T=l.getW(g),R=So;n.save(),m===11?(me.fromBufferAttribute(o,g).add(ys),d(me)&&(n.transform(_,0,me.x-w,me.y-y,w,y),n.drawImage(eu(),(T&1)*R,(T>>1)*R,R,R,-1,0,2,1))):(me.copy(ys),me.x+=M,d(me)&&(qi.copy(ys),qi.z+=M,d(qi)&&(n.transform(me.x-w,me.y-y,qi.x-w,qi.y-y,w,y),n.drawImage(eu(),R,R,R,R,-1,-1,2,2)))),n.restore()}continue}if(nu.fromBufferAttribute(a,g),n.globalCompositeOperation=m===4?"source-over":"lighter",n.drawImage&&(m===4||m===2&&l.getW(g)!==0)){sp(n,w,y,_,nu.getHex(),v,l.getW(g));continue}let E="#"+nu.getHexString();if(m===10){let T=n.createRadialGradient(w,y,0,w,y,_);T.addColorStop(0,"#fff1b8"),T.addColorStop(.16,E+"bb"),T.addColorStop(.35,E+"32"),T.addColorStop(1,E+"00"),n.globalAlpha=Yi(v),n.fillStyle=T,n.fillRect(w-_,y-_,2*_,2*_);continue}if(b){me.fromBufferAttribute(o,g).add(ys);let T=d(me);if(!T)continue;if(m===7){let R=(_+Math.min(Math.max(i,s),M*T))*.5;f>0&&n.createLinearGradient?(f--,S(w,y,me.x,me.y,R,E,v)):(p(w,y,me.x,me.y,Math.max(1,R*.56),E,v*.36),p(w,y,me.x,me.y,Math.max(.9,R*.26),"#ffb93c",v*.54),p(w,y,me.x,me.y,Math.max(.7,R*.11),"#fffffc",v));continue}if(m===8){p(w,y,me.x,me.y,Math.max(1,_*.93),E,v*.21),p(w,y,me.x,me.y,Math.max(.8,_*.39),E,v*.58),p(w,y,me.x,me.y,Math.max(.6,_*.14),"#e7ffff",v);continue}if(m===6){p(w,y,me.x,me.y,Math.max(1,_*1.45),E,v*.21),p(w,y,me.x,me.y,Math.max(.65,_*.42),E,v*.54);continue}if(m===5&&n.fill){Qd(n,w,y,me.x,me.y,_,E,v);continue}p(w,y,me.x,me.y,Math.max(1,_*1.5),E,v*.14),p(w,y,me.x,me.y,Math.max(.75,_*.58),E,v*.55),p(w,y,me.x,me.y,Math.max(.54,_*.18),"#fffcf5",v*.87)}else if(m===3){Kl.fromBufferAttribute(o,g).normalize(),qi.crossVectors(Kl,Math.abs(Kl.y)>.98?uv:hv).normalize(),op.crossVectors(Kl,qi),n.beginPath();let T=!0;for(let R=0;R<=32;R++){if(me.copy(ys).addScaledVector(qi,.91*M*fv[R]).addScaledVector(op,.91*M*dv[R]),!d(me)){T=!0;continue}T?n.moveTo(me.x,me.y):n.lineTo(me.x,me.y),T=!1}n.strokeStyle=E,l.getW(g)<-1?(c<=384&&(n.lineWidth=Math.max(2.4,_*.23),n.globalAlpha=Yi(v*.17),n.stroke()),n.globalAlpha=Yi(v*.94),n.lineWidth=Math.max(1.2,_*.075)):(n.globalAlpha=Yi(v*.72),n.lineWidth=Math.max(.65,_*.028)),n.stroke()}else{let T=m===4,R=m===1,P=n.createRadialGradient(w,y,0,w,y,_);P.addColorStop(0,T?E:"#fffef2"),P.addColorStop(R?.14:.34,E+(T?"9a":R?"c0":"cb")),P.addColorStop(.64,E+(T?"43":"15")),P.addColorStop(1,E+"00"),n.globalAlpha=Yi(v),n.fillStyle=P,n.fillRect(w-_,y-_,2*_,2*_),R&&_>3&&(p(w-_*.73,y,w+_*.73,y,.7,E,v*.28),p(w-_*.22,y,w+_*.22,y,.8,"#ffffff",v*.69))}}n.restore()}function Ql(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new Dl({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return xv(document.createElement("canvas"))}function cp(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function pv(n,t,e,i,s=!1){function r(o,a,l,c,h,u,f){if(u<=h)return;let d=o.z>=-1&&a.z>=-1&&l.z>=-1&&c.z>=-1&&o.z<=1&&a.z<=1&&l.z<=1&&c.z<=1,p=(a.x-o.x)/(a.y-o.y),S=(a.z-o.z)/(a.y-o.y),g=(c.x-l.x)/(c.y-l.y),m=(c.z-l.z)/(c.y-l.y);for(let v=h;v<u;v++){let M=v+.5-o.y,x=v+.5-l.y,_=o.x+M*p,w=l.x+x*g,y=o.z+M*S,b=l.z+x*m;if(w<_){let L=_,B=y;_=w,w=L,y=b,b=B}let E=Math.max(0,Math.ceil(_-.5)),T=Math.min(n,Math.ceil(w-.5));if(E>=T)continue;let R=(b-y)/(w-_),P=y+(E+.5-_)*R,I=v*n+T,A=typeof f=="number"?f:f[v];if(d)for(let L=v*n+E;L<I;L++,P+=R)P<i[L]&&(i[L]=P,e[L]=A);else for(let L=v*n+E;L<I;L++,P+=R)P<i[L]&&P>=-1&&P<=1&&(i[L]=P,e[L]=A)}}return function(a,l,c,h){if(a.y>l.y){let p=a;a=l,l=p}if(l.y>c.y){let p=c;c=l,l=p}if(a.y>l.y){let p=a;a=l,l=p}let u=s?a.row:Math.max(0,Math.ceil(a.y-.5)),f=s?l.row:Math.ceil(l.y-.5),d=s?c.row:Math.min(t,Math.ceil(c.y-.5));u>=d||(f>u&&r(a,l,a,c,u,Math.min(f,d),h),f<d&&r(l,c,a,c,Math.max(f,u),d,h))}}var mv=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,lp=new Vt,_s;function iu(n){if(n<=0)return 0;if(n>=1)return 255;if(!_s){_s=new Uint8Array(16385);for(let e=0;e<_s.length;e++)_s[e]=lp.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return _s[t]===_s[t+1]?_s[t]:lp.setRGB(n,0,0).getHex()>>>16}function $l(n,t){let e=iu(n.r)<<16|iu(n.g)<<8|iu(n.b),i=Math.round(t*255);return mv?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function gv(n,t,e,i,s,r,o,a,l=0,c,h,u=0){let f=Math.min(2048,Math.floor(e*i/350)),d=Math.min(e*.34,i*.58);for(let p=0;p<f;p++){let S=p*5,g=s[S]*i/256+s[S+1]*i/65536|0,m=(s[S+2]+s[S+3]-255)/255,v=r+d*m|0;if(v+6<0||v>=e)continue;let M=c?.(v,g,e,i,t[g*e+Math.max(0,v)]),x=1-Math.abs(m),_=s[S+4]/255,w=.72+.28*Math.cos(l*(1+3*(M?.wind??.13))+p*1.61),y=u?.5+.5*Math.sin(l*1.27+m*6.2+g*.041):0,b=(w+u*(.12+.75*y*y))*o*(1-.9*(M?.cover??0))*x*x*(1-.79*g/i)*(.17+.83*_*_);for(let E=Math.max(0,v),T=Math.min(e,v+1+_*5);E<T;E++){let R=g*e+E;t[R]===2||h?.[R]||(n[R*4]+=b*a.r,n[R*4+1]+=b*a.g,n[R*4+2]+=b*a.b)}}}function xv(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new ce,i=new ce,s=new ce,r=new V,o=new V,a=new V,l=new V,c=new Vt,h=new Vt,u=new Vt,f=new fe,d=new V(-.46,.82,.34).normalize(),p=[],S=new dn,g=new an,m=1,v,M,x,_,w,y,b=[null,null],E=new Vt,T=new V,R,P,I,A,L,B=!1,U=[];function F(_t){let Ct=U.length===_t.length;U.length=_t.length;for(let K=0;K<_t.length;K++){let bt=_t[K],ft=U[K]??={},Pt=bt.instanceMatrix?.version,wt=bt.instanceColor?.version,Ft=bt.count,Gt=bt.material.opacity;(ft.mesh!==bt||ft.matrix!==Pt||ft.color!==wt||ft.count!==Ft||ft.opacity!==Gt||!ft.world?.equals(bt.matrixWorld))&&(Ct=!1,ft.mesh=bt,ft.matrix=Pt,ft.color=wt,ft.count=Ft,ft.opacity=Gt,(ft.world??=new ce).copy(bt.matrixWorld))}return Ct}function k(_t){return!_t||v*M>21e5?(B=!1,null):(A??={vp:new ce,color:new Uint32Array(v*M),water:new Float32Array(v*M),terrain:new Float32Array(v*M)},A)}function G(_t,Ct,K,bt,ft){P!==ft&&(B=!1),P=ft,I=P.motion===!1?0:bt,R??=Jd(),R.set(_t,Ct,K,I,P,n.dataset.quality),d.fromArray(P.solar),d.y=Math.max(.12,d.y),d.normalize()}function W(_t,Ct){A=null,B=!1,v=n.width=Math.max(1,Math.floor(_t*m)),M=n.height=Math.max(1,Math.floor(Ct*m)),x=t.createImageData(v,M),w=new Uint32Array(x.data.buffer),_=new Float32Array(v*M),y=pv(v,M,w,_,!0)}function H(_t){_t.row=Math.min(M,Math.max(0,Math.ceil(_t.y-.5))),_t.column=Math.min(v,Math.max(0,Math.ceil(_t.x-.5)))}function J(_t,Ct){let K=s.elements,bt=v*.5,ft=M*.5;if(K[3]===0&&K[7]===0&&K[11]===0&&K[15]===1&&Ct)for(let Pt=0,wt=0;wt<Ct.length;Pt++,wt+=3){let Ft=Ct[wt],Gt=Ct[wt+1],ne=Ct[wt+2],Wt=p[Pt]??=new V;Wt.x=(1+(K[0]*Ft+K[4]*Gt+K[8]*ne+K[12]))*bt,Wt.y=(1-(K[1]*Ft+K[5]*Gt+K[9]*ne+K[13]))*ft,Wt.z=K[2]*Ft+K[6]*Gt+K[10]*ne+K[14],H(Wt)}else if(Ct)for(let Pt=0,wt=0;wt<Ct.length;Pt++,wt+=3){let Ft=Ct[wt],Gt=Ct[wt+1],ne=Ct[wt+2],Wt=p[Pt]??=new V,re=1/(K[3]*Ft+K[7]*Gt+K[11]*ne+K[15]);Wt.x=(1+(K[0]*Ft+K[4]*Gt+K[8]*ne+K[12])*re)*bt,Wt.y=(1-(K[1]*Ft+K[5]*Gt+K[9]*ne+K[13])*re)*ft,Wt.z=(K[2]*Ft+K[6]*Gt+K[10]*ne+K[14])*re,H(Wt)}else{let Pt=_t.count;for(let wt=0;wt<Pt;wt++){let Ft=p[wt]??=new V;Ft.fromBufferAttribute(_t,wt),Ft.applyMatrix4(s),Ft.x=(1+Ft.x)*bt,Ft.y=(1-Ft.y)*ft,H(Ft)}}}let z=new Float32Array(0),Z=new V,et=new V;function At(_t,Ct){z.length<_t.count&&(z=new Float32Array(_t.count));let K=i.elements,bt=s.elements;for(let ft=0;ft<_t.count;ft++){let Pt=_t.getX(ft),wt=_t.getY(ft),Ft=_t.getZ(ft);z[ft]=(K[1]*Pt+K[5]*wt+K[9]*Ft+K[13]+Ct)/(bt[3]*Pt+bt[7]*wt+bt[11]*Ft+bt[15])}}function St(_t,Ct,K,bt){let ft=z[_t],Pt=z[Ct],wt=z[K],Ft=p[_t],Gt=p[Ct],ne=p[K];if(ft>=0&&Pt>=0&&wt>=0){y(Ft,Gt,ne,bt);return}ft<0&&Pt<0&&wt<0||(Pt<0==wt<0?Nt(Ft,Gt,ne,ft,Pt,wt,bt):wt<0==ft<0?Nt(Gt,ne,Ft,Pt,wt,ft,bt):Nt(ne,Ft,Gt,wt,ft,Pt,bt))}function Nt(_t,Ct,K,bt,ft,Pt,wt){Z.lerpVectors(_t,Ct,bt/(bt-ft)),H(Z),et.lerpVectors(_t,K,bt/(bt-Pt)),H(et),bt>=0?y(_t,Z,et,wt):(y(Ct,K,Z,wt),y(Z,K,et,wt))}function jt(_t,Ct){_t.save();for(let K of Ct){let bt=K.geometry,ft=bt.attributes.position,Pt=bt.attributes.color;s.multiplyMatrices(e,K.matrixWorld),_t.globalAlpha=K.material.opacity;for(let wt=bt.drawRange.start,Ft=Math.min(ft.count,wt+bt.drawRange.count,wt+8e3);wt+1<Ft;wt+=2)o.fromBufferAttribute(ft,wt).applyMatrix4(s),a.fromBufferAttribute(ft,wt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(_t.strokeStyle=(Pt?u.fromBufferAttribute(Pt,wt):K.material.color).getStyle(),_t.beginPath(),_t.moveTo((1+o.x)*v/2,(1-o.y)*M/2),_t.lineTo((1+a.x)*v/2,(1-a.y)*M/2),_t.stroke())}_t.restore()}function Lt(_t,Ct,K=!1){if(!x)return;_t.updateMatrixWorld(),Ct.updateMatrixWorld(),e.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse);let bt=Ct.projectionMatrix.elements,ft=K==="duel"&&(bt[8]||bt[9]);B&&!ft&&!A.vp.equals(e)&&(B=!1),S.setFromProjectionMatrix(e);let Pt=[],wt=[],Ft=[],Gt=[],ne=[],Wt=ft?null:k(K),re=!!Wt&&K==="incident",$=!!Wt&&K==="duel";Wt&&Wt.duel!==$&&(B=!1,Wt.duel=$),Wt&&Wt.incident!==re&&(B=!1,Wt.incident=re),_t.traverseVisible(Y=>{if(Y.isLineSegments&&Ft.push(Y),!Y.isMesh)return;let at=Y.geometry;re&&Y.parent?.userData.chartDamage?ne.push(Y):Y.userData.surface?Pt.push(Y):at.isInstancedBufferGeometry&&at.attributes.style&&at.attributes.origin?Gt.push(at):Y.material.isShaderMaterial||wt.push(Y)});let Tt=Pt.find(Y=>Y.userData.surface==="water")?.material.uniforms;function xt(Y){let at=Y.geometry,ht=Y.material,yt=at.attributes.position,D=at.attributes.color;if(!yt||!yt.count||!ht.visible)return;let C=Y.userData.surface==="water",q=at.attributes.paintRole,gt=q&&ht.userData.appearance.value,st=P?.dusk??gt?.x??0,lt=P?.night??gt?.y??0,tt=at.index?.array,rt=at.drawRange.start,nt=Math.min(rt+at.drawRange.count,tt?.length??yt.count),ct=!yt.isInterleavedBufferAttribute&&yt.itemSize===3&&!yt.normalized&&!yt.isFloat16BufferAttribute?yt.array:null,O=!C&&ht.isMeshBasicMaterial&&!q,pt;Y.userData.fixedLight&&P&&((L?.geometry!==at||L.light!==P)&&(L={geometry:at,light:P,ink:new Uint32Array(nt/3)}),pt=L.ink),at.boundingSphere||at.computeBoundingSphere();for(let Q=0,mt=Y.isInstancedMesh?Y.count:1;Q<mt;Q++){if(Y.isInstancedMesh){if(Y.getMatrixAt(Q,i),i.premultiply(Y.matrixWorld),!S.intersectsSphere(g.copy(at.boundingSphere).applyMatrix4(i)))continue}else i.copy(Y.matrixWorld);!O&&!C&&f.getNormalMatrix(i);let Mt=O?null:R?.at(i.elements[12],i.elements[14]),It=at.attributes.amaSoot?.getX(Q)??0;q&&T.setFromMatrixPosition(i).sub(Ct.position).normalize(),s.multiplyMatrices(e,i),J(yt,ct);let Ut=at.attributes.amaWater?.getX(Q);Ut&&At(yt,Ut),Y.instanceColor?Y.getColorAt(Q,h):h.copy(ht.color??Tt.sea.value);for(let Yt=rt;Yt+2<nt;Yt+=3){let Et=tt?tt[Yt]:Yt,kt=tt?tt[Yt+1]:Yt+1,Qt=tt?tt[Yt+2]:Yt+2,Ot=p[Et],se=p[kt],de=p[Qt];if(Math.max(Ot.z,se.z,de.z)>1||Ot.row===se.row&&se.row===de.row||Ot.column===se.column&&se.column===de.column)continue;if(pt&&pt[Yt/3]){y(Ot,se,de,pt[Yt/3]);continue}if(u.copy(h),O){D&&ht.vertexColors&&u.multiply(c.fromBufferAttribute(D,Et));let Ge=$l(u,ht.opacity);Ut?St(Et,kt,Qt,Ge):y(Ot,se,de,Ge);continue}let ge=R&&Y.userData.surface?R.at((yt.getX(Et)+yt.getX(kt)+yt.getX(Qt))/3,(yt.getZ(Et)+yt.getZ(kt)+yt.getZ(Qt))/3):Mt,Je=R?ge?.cover??0:gt?.z??0,je=ge?.weather==="thunderstorm"?R.flash:0;if(C){let Ge=yt.getY(Et)>0||yt.getY(kt)>0||yt.getY(Qt)>0;if(u.multiplyScalar(Tt.tint.value*(Ge?1.65:1)*(1-.32*Je)),ge?.weather==="aurora"){let Le=.5+.38*Math.sin((Ot.x+se.x+de.x)/v*2.7+I*.12);u.g+=Le*.044,u.b+=Le*.032}if(je&&u.lerp(Tt.haze.value,.34*je),Ct.userData?.directed&&(!ge||ge.global)&&ge?.weather!=="aurora"){let Le=Ge?1:0,Re=b[Le]??={base:new Vt,fog:new Vt,cover:NaN,alpha:NaN};if(Re.colors?.length!==M||!Re.base.equals(u)||!Re.fog.equals(Tt.haze.value)||Re.alpha!==Tt.alpha.value||Re.cover!==Je){Re.colors?.length!==M&&(Re.colors=new Uint32Array(M)),Re.base.copy(u),Re.fog.copy(Tt.haze.value),Re.alpha=Tt.alpha.value,Re.cover=Je;for(let Ee=0;Ee<M;Ee++)Re.colors[Ee]=$l(E.copy(u).lerp(Re.fog,(.17+.17*Je)*(1-(Ee+.5)/M)**3),Re.alpha)}y(Ot,se,de,Re.colors);continue}let ln=Math.min(1,Math.max(0,1-(Ot.y+se.y+de.y)/(3*M)));u.lerp(Tt.haze.value,(.17+.17*Je)*ln**3)}else{if(q){let Ge=q.getX(Et);Ge!==7&&u.fromBufferAttribute(D,Et),o.fromBufferAttribute(yt,Et),a.fromBufferAttribute(yt,kt),l.fromBufferAttribute(yt,Qt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),r.dot(T)>0&&r.negate();let ln=.46+.31*r.y,Le=Math.max(0,r.dot(d))*(1-.49*Je),Re=.061*Math.pow(1+r.dot(T),3),Ee=1-lt*.65+je*.42,wi=st*(1-Je*.63);Ge!==7?(u.r=(u.r*(ln*.92+Le*(1+.56*wi))+Re)*Ee,u.g=(u.g*(ln+Le*(1-.32*wi))+Re)*Ee,u.b=(u.b*(ln*1.13+Le*(1-.71*wi))+Re)*Ee,Ge===6&&(u.r+=.094,u.g+=.049,u.b+=.04)):u.multiplyScalar(1-lt*.37),It>0&&u.multiplyScalar(1-.83*It)}else D&&ht.vertexColors&&u.multiply(c.fromBufferAttribute(D,Et));if(!q&&!ht.isMeshBasicMaterial)if(o.fromBufferAttribute(yt,Et),a.fromBufferAttribute(yt,kt),l.fromBufferAttribute(yt,Qt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(f),P){let Ge=(.21+.4*Math.max(0,r.y))*(1-.8*lt)*(1-.23*Je)+je*.48,ln=.56*P.palette[4]*Math.max(0,r.dot(d))*(1-.69*Je);u.r*=Ge*(.92-.19*lt)+ln*(1+.42*st),u.g*=Ge+ln*(1-.32*st),u.b*=Ge*(1.13+.38*lt)+ln*(1-.66*st)}else u.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}let nn=$l(u,C?Tt.alpha.value:ht.opacity);pt&&(pt[Yt/3]=nn),Ut?St(Et,kt,Qt,nn):y(Ot,se,de,nn)}}}function it(Y,at){if(!Tt?.windField||Tt.alpha.value<=0)return;let ht=r.copy(Tt.solar.value).transformDirection(Ct.matrixWorldInverse),yt=P?.weather==="full-moon",D=v*(yt?qh(P.solar,Ct):.5+Math.max(-.47,Math.min(.47,.285*ht.x/Math.max(.46,-ht.z)))),C=yt?225:186*(1-.58*(P?.night??0))*(.21+.79*Mi.smoothstep(-ht.z,-.36,.65)),q=Tt.windField.value.image.data;R?.waves(x.data,Y,v,M,e,q,at),gv(x.data,Y,v,M,q,D,C,Tt.lightTint.value,I,R?.sample,at,Tt.fineSun?.value||0)}if(Wt&&(K==="replay"||K==="duel")&&!F(wt)&&(B=!1),Wt&&B)w.set(Wt.color),re&&_.set(Wt.hulls),it(Wt.water,$?Wt.covered:null),R?.prepare(Wt.terrain,v,M,e,Ct);else{if(Tt){let Y=Tt.high.value,at=Tt.haze.value;for(let ht=0;ht<64;ht++)w.fill($l(u.copy(Y).lerp(at,Math.min(1,ht/28)),1),Math.floor(ht*M/64)*v,Math.floor((ht+1)*M/64)*v)}else w.fill(0);_.fill(2);for(let Y of Pt)Y.userData.surface==="water"&&xt(Y);Wt?Wt.water.set(_):it(_);for(let Y of Pt)Y.userData.surface!=="water"&&xt(Y);Wt&&Wt.terrain.set(_),R?.prepare(_,v,M,e,Ct),_.fill(2);for(let Y of wt)xt(Y);if(Wt){if($){let Y=Wt.covered??=new Uint8Array(_.length);for(let at=0;at<_.length;at++)Y[at]=_[at]!==2||Wt.terrain[at]!==Wt.water[at]}else for(let Y=0;Y<_.length;Y++)(_[Y]!==2||Wt.terrain[Y]!==Wt.water[Y])&&(Wt.water[Y]=2);re&&(Wt.hulls??=new Float32Array(_.length)).set(_),Wt.vp.copy(e),Wt.color.set(w),B=!0,it(Wt.water,$?Wt.covered:null)}}for(let Y of ne)xt(Y);if(t.putImageData(x,0,0),R?.draw(t,v,M),Wt&&K==="replay"&&Ft.length){if(!Wt.lines){let ht=document.createElement("canvas");ht.width=v,ht.height=M,Wt.lines={vp:new ce,layer:ht,ctx:ht.getContext("2d")}}let Y=Wt.lines,at="";for(let ht of Ft){let yt=ht.geometry.drawRange;at+=ht.id+":"+ht.material.opacity+":"+yt.start+":"+yt.count+"/"}(Y.id!==at||!Y.vp.equals(e))&&(Y.ctx.clearRect(0,0,v,M),jt(Y.ctx,Ft),Y.vp.copy(e),Y.id=at),t.drawImage(Y.layer,0,0)}else jt(t,Ft);for(let Y of Gt)ap(t,Y,Ct,v,M)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(_t){m=Math.min(_t,1)},getPixelRatio(){return m},setSize:W,setClimate:G,get weatherCount(){return R?.count??0},render:Lt,forceContextLoss(){},resetReplay(){U.length=0,A=R=P=L=null,B=!1},dispose(){U.length=0,n.width=n.height=0,x=w=_=y=R=P=L=A=null,p.length=0}}}var ai=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function hp(n){return Object.hasOwn(ai,n)?ai[n]:ai.standard}function up(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function fp(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:h,up:u,down:f}=t,d=h*o,p=[],S=[],g=[];for(let x of n){let _=x.z*r,w=x.x-e.x,y=x.y-e.y,b=(w*c-y*l)*d,E=((w*l+y*c)*f-_*u)*d,T=Math.max(1,x.form?.length??1)*x.size*d,R=T*3+3;if(Math.abs(b)>i/2+R||Math.abs(E)>s/2+R)continue;let P=(x.selected?1e6:0)+T/(1+Math.abs(b)/i+Math.abs(E)/s),I={...x,px:b,py:E,worldY:_,lod:"far",extent:T,far:!0,rank:P};if(x.wreck){g.push(I);continue}p.push(I),x.form&&!x.symbol?.shadow&&(x.selected||T*2.8>=a.midPx)&&S.push(I)}S.sort((x,_)=>_.rank-x.rank);let m=0,v=0;for(let x of S){if(m>=a.detail&&v>=a.medium)break;let _=x.form.kind==="city";if(m<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!_||a.shadow===2))x.lod="near",m++;else if(v<a.medium&&(!_||a.shadow>0))x.lod="medium",v++;else continue;x.far=!1}let M=0;if(g.length){let x=new Set;g.sort((_,w)=>w.rank-_.rank);for(let _ of g){let w=Math.floor(_.px/10)+":"+Math.floor(_.py/10);!_.selected&&(M>=a.wrecks||x.has(w))||(x.add(w),p.push(_),M++)}}return{visible:p,detailed:m,medium:v,wrecks:M,culled:n.length-p.length}}function dp(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,h)=>l[Math.round(h*(i-1)/(r||1))])})}function pp(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let h=n.keys().next().value;for(let u of n.get(h))u.dispose();n.delete(h)}return c}return{get:s,clear:i,get hits(){return e}}}var tc=Hl+1;function mp(n){let t=new Float32Array(4*tc),e=new Float32Array(4*tc);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=ql(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=bi(o.weather),h=o.bearing*Math.PI/180,u=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,u],a*4),e.set([l,c,Math.sin(h),-Math.cos(h)],a*4)})}}var su=`
uniform int zoneCount;
uniform vec4 zoneArea[${tc}],zoneSea[${tc}];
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
}`;var yv=0;function gp(n,t,e,i,s){let r=t.uniforms,o=mp(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Bt},r.night={value:0};let a=new Yn(nr(),128,128,zi);a.wrapS=a.wrapT=Ii,a.minFilter=yn,a.magFilter=We,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let z of["high","haze","lightTint","sea"])r[z]={value:new Vt};r.solar={value:new V},r.cover={value:0},r.range={value:1},r.focus={value:new V};let l=new Be(new Zn(2,2),new Ze({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new Sr;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let h=document.createElement("div");h.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(h);let u=h.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),f=document.createElement("canvas");f.width=f.height=96;let d=f.getContext("2d"),p=d.createImageData(96,96);for(let z=0;z<p.data.length;z+=4){let Z=(Math.sin(z*91.13)*43133.46%1+1)*127;p.data.set([Z,Z,Z,255],z)}d.putImageData(p,0,0);let S=document.createElement("div");S.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+f.toDataURL()+")",c.append(S),s.append(c);let g=S.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),m=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,M=new Vt(6648966),x=s.querySelector("canvas"),_="ama-rx-"+ ++yv,w="http://www.w3.org/2000/svg",y=document.createElementNS(w,"svg");y.setAttribute("width","0"),y.setAttribute("height","0"),y.style.cssText="position:absolute;pointer-events:none",y.setAttribute("aria-hidden","true"),s.append(y);function b(z,Z,et){let At=document.createElementNS(w,Z);for(let[St,Nt]of Object.entries(et))At.setAttribute(St,Nt);return z.append(At),At}let E=b(y,"filter",{id:_,x:0,y:0,width:1,height:1}),T=b(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),R=b(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});b(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),b(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let P=b(E,"feOffset",{in:"signal",result:"lag"});b(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),b(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),b(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let I=0,A=0,L=0,B="";function U(){if(!x||!v||!L||B==="low"||document.hidden){I=0;return}let z=++A;R.setAttribute("y",18+z*31%62+"%"),T.setAttribute("dx",L*(B==="high"?7:4)*(z%2?1:-1)),P.setAttribute("dx",L*(B==="high"?1.8:1)),x.style.filter="url(#"+_+")",I=setTimeout(()=>{x.style.filter="",I=setTimeout(U,3800+z*1571%4200)},B==="high"?112:78)}function F(z,Z,et){let At=Math.min(1,Math.max(0,Number(z)||0)),St=!!(At&&Z&&!document.hidden);if(!(B===et&&L===At&&v===St&&(!St||B==="low"||I))){if(B=et,L=At,c.hidden=!L,c.style.opacity=String(L),v!==St){v=St;for(let Nt of[g,m,u])St?Nt.play():(Nt.pause(),Nt.currentTime=0)}g.playbackRate=B==="low"?.35:B==="high"?1.2:.85,St&&B!=="low"?I||(I=setTimeout(U,2600)):I&&(clearTimeout(I),I=0,x&&(x.style.filter=""))}}let k=new Vt(12168663),G=new Vt(6837355);function W(z,Z,et,At,St,Nt){F(At,St,Nt),r.focus.value.set(z.x,0,z.y),r.range.value=Math.max(Z,1),n.fog.density=(et.fog?1.32:.25+et.cover*.45)/r.range.value}function H(z,Z,et,At=!0,St=!0,Nt="standard"){o(z);let jt=qd(z,Z),{palette:Lt,cover:_t,storm:Ct,snow:K,night:bt,dusk:ft,wind:Pt,bearing:wt}=jt,Ft=wt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Gt,ne)=>r[Gt].value.set(Lt[ne])),M.set(8556701).multiplyScalar(1-.89*bt-.26*ft),r.haze.value.lerp(M,_t*.86),r.high.value.lerp(M,_t*.55),r.solar.value.fromArray(jt.solar),r.cover.value=_t,r.night.value=bt,r.skyFlow.value.set(Math.sin(Ft),-Math.cos(Ft)).multiplyScalar(.008+Pt*.087),W(Z,et,jt,At,St,Nt),n.fog.color.copy(r.haze.value),e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(k,ft),i.groundColor.set(6452611).lerp(G,ft),jt.key=e.intensity=Lt[4]*(1-_t*.78),jt.fill=i.intensity=Lt[4]*(K?1.29:Ct?.67:1.01),jt.motion=St,jt}function J(z,Z){r.flash.value=z.motion?Wi(Z):0,r.stormLight.value=z.flash=z.weather==="thunderstorm"?r.flash.value:0,e.intensity=z.key+.81*z.flash,i.intensity=z.fill+1.02*z.flash,r.clock.value=Z*.8}return{set:H,tick:J,move:W,dispose(){clearTimeout(I),y.remove(),x&&(x.style.filter=""),g.cancel(),m.cancel(),u.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function xp(n,t,e,i=!1){let s=n[0]?.length??0,r=n.length*s;function o(p){let S=new Uint32Array(r),g=[],m=[],v=[];function M(b){return g.push(b.x,p?Math.max(0,b.z):!i&&b.kind==="shallow"?.02:0,b.y),p&&(e.set(t?b.road?11573364:b.kind==="river"?4102328:b.z<=0?i?5336928:14073734:b.z>28?11318956:b.z>12?7898731:4618595:4217447),m.push(e.r,e.g,e.b)),g.length/3}function x(b){S[b]||(S[b]=M(n[Math.floor(b/s)][b%s])),v.push(S[b]-1)}function _(b){for(let E=2;E<b.length;E++)w(b[0]),w(b[E-1]),w(b[E])}function w(b){typeof b=="number"?x(b):v.push(p?b.dry:b.wet)}function y(){let b=Math.max(r,g.length/3)<=65535?Uint16Array:Uint32Array;return{position:new Float32Array(g),colors:new Float32Array(m),indices:new b(v)}}return{add:M,vertex:x,clipped:_,finish:y}}let a=o(!0),l=o(!1),c=i?new Map:null,h=[],u=[];function f(p,S,g,m){if(g.z>=0&&h.push(p),g.z<=0&&u.push(p),!(g.z>0&&m.z<0||g.z<0&&m.z>0))return;let v=Math.abs(p-S),M=3*Math.min(p,S)+(v===1?0:v===s?1:2),x=c.get(M);if(!x){let _=g.z/(g.z-m.z),w={x:g.x+(m.x-g.x)*_,y:g.y+(m.y-g.y)*_,z:0};x={dry:a.add(w)-1,wet:l.add(w)-1},c.set(M,x)}h.push(x),u.push(x)}function d(p,S,g,m,v,M){let x=m.z<=0&&v.z<=0&&M.z<=0;if(i&&!x&&(m.z<0||v.z<0||M.z<0)){h.length=u.length=0,f(p,S,m,v),f(S,g,v,M),f(g,p,M,m),a.clipped(h),l.clipped(u);return}let _=x?l:a;_.vertex(p),_.vertex(S),_.vertex(g)}for(let p=1;p<n.length;p++)for(let S=1;S<s;S++){let g=p*s+S,m=g-s-1,v=n[p-1][S-1],M=n[p][S];d(m,g,m+1,v,M,n[p-1][S]),d(m,g-1,g,v,n[p][S-1],M)}return[a.finish(),l.finish()]}var yp={type:"change"},ou={type:"start"},vp={type:"end"},ec=new ns,_p=new In,_v=Math.cos(70*Mi.DEG2RAD),en=new V,An=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ru=1e-6,nc=class extends Jr{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new cn,this._lastTargetPosition=new V,this._quat=new cn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Js,this._sphericalDelta=new Js,this._scale=1,this._panOffset=new V,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new V,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mv.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Rv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Cv.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yp),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<_v?this.object.lookAt(this.target):(_p.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(_p,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ru||this._lastTargetPosition.distanceToSquared(this.target)>ru?(this.dispatchEvent(yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function bv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vp),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case Oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case Oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(ou)}function wv(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Tv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(ou),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vp))}function Av(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ev(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(ou)}function Cv(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Rv(n){this.enabled!==!1&&n.preventDefault()}function Pv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mp=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function bp(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+Mp(t)}function Sp(n,t={}){let e=bp(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function ic(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=bp(n,t),a=r?.22:.09,l=2370362,c=4739172,h=7107715,u=10066845,f=13882052,d=8939605,p=12015424,S=13208387,g=4553360,m=16761992,v=[],M=[],x=new Vt;function _(A,L,B,U,F=1){v.push(...A,...L,...B),x.set(U),i?U===m&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*F);for(let k=0;k<3;k++)M.push(x.r,x.g,x.b)}function w(A,L,B,U,F,k){_(A,L,B,F,k),_(A,B,U,F,k)}function y(A,L,B,U,F){return[[A-B/2,F,L-U/2],[A-B/2,F,L+U/2],[A+B/2,F,L+U/2],[A+B/2,F,L-U/2]]}function b(A,L,B,U,F,k){w(...y(A,L,B,U,F),k)}function E(A,L,B){for(let U=2;U<L.length;U++)_(L[0],L[U-1],L[U],B);if(!s){for(let U=0;U<L.length;U++){let F=(U+1)%L.length;w(A[U],A[F],L[F],L[U],B,U%2?.44:.7)}if(i)for(let U=2;U<A.length;U++)_(A[0],A[U],A[U-1],B)}}function T(A,L,B,U,F,k,G=a,W=1){if(s&&G>=a)return b(A,L,B*W,U*W,a+.02+(G+F)*.025,k);E(y(A,L,B,U,G),y(A,L,B*W,U*W,G+F),k)}function R(A,L,B,U,F=a,k=i?10:6){let G=W=>Array.from({length:k},(H,J)=>{let z=J*2*Math.PI/k;return[A+Math.sin(z)*B,W,L+Math.cos(z)*B]});if(E(G(F),G(F+U),u),i){E(G(F+U),G(F+U+.045),p);let W=G(F+U+.045);for(let H=0;H<k;H++)_(W[H],W[(H+1)%k],[A,F+U+B*.46,L],f)}}function P(A,L,B,U,F,k){if(T(A,L,B,U,F,u),s)return;let[G,W,H,J]=y(A,L,B*1.06,U*1.04,a+F),z=[A,a+F+B*.31,G[2]],Z=[A,a+F+B*.31,W[2]];w(G,W,Z,z,k,.67),w(z,Z,H,J,k),_(G,z,J,u),_(W,H,Z,u),i&&(T(A,L-U/2,B*.38,.025,F*.73,l),T(A+B/2,L,.025,U*.67,.06,m,a+F*.51))}if(r&&T(0,0,3.6,3.6,.135,u,0),T(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let L of[-1.68,1.68])r?T(A,L,.22,.22,.15,h,.135):b(A,L,.17,.08,a+.01,S);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let L of[-.69,.69])s&&L>0&&A===0||P(A,L,.61,.82,A===0?.53:.33,L<0==(A===0)?d:p);i&&T(.18,.89,.11,.15,.29,h,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let L=0;L<9;L++){if(s&&L%2)continue;let B=(L%3-1)*.87,U=(Math.floor(L/3)-1)*.87,F=A[L];if(T(B,U,.64,.67,F,L%3?h:u),i){for(let k=.22;k<F-.08;k+=.28)T(B,U,.654,.684,.073,k>.62?g:l,a+k);T(B,U,.39,.4,.1,u,a+F)}}}else{for(let A of[-1,1])if(T(A*1,0,.28,2,.51,h),T(A*.63,-1,.74,.28,.51,h),!s)for(let L of[-1,1])T(A*1,L,.56,.56,.86,u,a,.85),i&&(T(A*1,L,.59,.59,.13,h,a+.86),T(A*1,L,.37,.37,.07,l,a+.99));if(T(0,1,1.9,.28,.51,h),T(0,0,.88,.85,1.15,u),i){T(0,-1,.64,.34,.12,u,a+.42),T(0,0,.98,.95,.14,h,a+1.15);for(let A of[-1,1])for(let L of[-.38,.38])T(A*.39,L,.19,.19,.15,u,a+1.29)}}else if(n==="port")if(b(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])P(A,.69,.72,1.01,.47,d),T(A,-.58,.32,1.3,.13,u);s||T(0,-.71,.55,1.54,.14,h),T(0,.35,.55,.62,1.07,u),i&&(T(0,.35,.57,.63,.13,m,a+.82),T(0,.35,.73,.78,.4,g,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])T(A,-.72,.48,1.58,.13,h),s?T(A,.61,.83,.85,.7,f):(R(A,.64,.44,.71),T(A,-.66,.09,1.51,.12,S,a+.13),i&&T(A,-1.34,.25,.14,.26,S,a+.13));if(s)T(0,0,.41,.48,.91,u);else for(let A of[.29,.99])R(0,A,.21,.42)}else{for(let A of[-.83,.83])T(A,-.61,.55,1.37,.12,h),T(A,-.23,.22,.23,.99,S,a+.12),s||(T(A,-.51,.16,1.61,.13,S,a+1.11),i&&(T(A,.18,.33,.35,.22,l,a+1.12),T(A,-1.16,.03,.03,.49,l,a+.62),T(A,-1.16,.1,.12,.08,S,a+.56)));if(s)T(0,.69,2.2,.8,.4,u);else for(let A=0;A<3;A++)for(let L=0;L<2;L++){let B=(A-1)*.8,U=.43+L*.47;T(B,U,.71,.39,.29,[g,p,S][(A+L)%3]),i&&A!==L&&T(B,U,.71,.39,.28,[S,h,g][A],a+.29)}}else if(o==="airship"){if(s)T(0,.33,1.64,1.91,1.19,u);else{let A=i?10:4,L=(B,U=0)=>[[-.84-U,a,B],...Array.from({length:A+1},(F,k)=>{let G=k*Math.PI/A;return[-(.84+U)*Math.cos(G),a+.48+(.71+U)*Math.sin(G),B]}),[.84+U,a,B]];if(E(L(1.27),L(-.65),h),i){for(let B of[-.62,0,.62,1.22]){let U=L(B,.012),F=L(B+.042,.012);for(let k=0;k<=A+1;k++)w(U[k],F[k],F[k+1],U[k+1],u)}T(0,-.657,1.22,.04,.72,l),T(0,-.68,.037,.035,.72,u)}}T(0,-1.18,.32,.32,1.32,u,a,.32),T(0,-1.18,.34,.32,.12,S,a+1.32)}else{if(o==="anchorage"){b(0,-.52,1.72,1.95,a+.009,g);for(let A of[-.44,.44])if(T(A,-.31,.29,2.21,.105,u),i){T(A,.79,.49,.33,.13,d);for(let L of[-1.24,-.88,-.52])b(A,L,.19,.05,a+.114,f)}if(!s)for(let A of[-.58,0,.58])T(A,-1.45,.12,.12,.18,p)}else{let A=Mp(t);for(let L=0;L<A;L++){let B=(L-(A-1)/2)*.56;if(T(B,0,.445,3.11,.04,i?l:u),i){for(let U=-3;U<=3;U++)b(B,U*.35,.042,.17,a+.05,f);for(let U of[-1.34,1.34])for(let F of[-.1,0,.1])b(B+F,U,.056,.21,a+.05,f)}}}if(T(-1.12,-.83,.27,.28,.67,u,a,.7),T(-1.12,-.83,.42,.41,.15,i?m:f,a+.67),i){T(-1.12,-.83,.46,.46,.06,h,a+.82);for(let A of[.05,.83])P(-1.1,A,.37,.64,.26,h)}}if(i){let A=0;for(let L of["repair","supply","control"])for(let B=0;B<Math.min(6,t[L]);B++,A++){let U=A%2?1.485:-1.485,F=1.32-Math.floor(A/2)*.33;L==="supply"?R(U,F,.124,.29,a,6):T(U,F,.245,.265,L==="repair"?.29:.56,L==="repair"?d:u,a,.83)}for(let L=0;L<Math.min(5,t.deck);L++){let B=n==="airport"?1.13:(L-2)*.44,U=n==="airport"?-1.16+L*.55:1.45;T(B,U,.056,.35,.04,f),T(B,U-.044,.335,.074,.03,u,a+.04),T(B,U+.127,.14,.043,.04,h,a+.04)}}let I=new Te;return I.setAttribute("position",new ae(v,3)),I.setAttribute("color",new ae(M,3)),i&&I.computeVertexNormals(),I}function au(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function lu(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function wp(n,t={}){if(["port","airport","city"].includes(n))return ic(n,t);let e=t?.plan??au(n,t)??lu(n,t);if(e&&!n.startsWith("star")){let y=Ol(e);if(y)return t?.plan||y.deleteAttribute("paintRole"),y}let i=[],s=[],r=new Vt,o=new V,a=new cn,l=2237750,c=5462119,h=9736596,u=9139044,f=16760692,d=1646122;function p(y,b,E,T){i.push(...y,...b,...E),r.set(T),T===f&&r.multiplyScalar(3.5);for(let R=0;R<3;R++)s.push(r.r,r.g,r.b)}function S(y,b,E,T,R){p(y,b,E,R),p(y,E,T,R)}function g(y,b){let E=y[0].length;for(let T=1;T<y.length;T++)for(let R=0;R<E;R++){let P=(R+1)%E;S(y[T-1][R],y[T-1][P],y[T][P],y[T][R],typeof b=="function"?b(R,T):b)}for(let T of[y[0],y.at(-1)])for(let R=2;R<E;R++)p(T[0],T[R-1],T[R],typeof b=="function"?b(0,0):b)}function m(y,b,E,T,R,P,I=c,A=1){g([0,1].map(L=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([B,U])=>[y+B*T*.5*(L?A:1),b+L*R,E+U*P*.5*(L?A:1)])),I)}function v(y,b,E,T=l,R=4){o.set(...b).sub(new V(...y)).normalize(),a.setFromUnitVectors(new V(0,1,0),o),g([y,b].map(P=>Array.from({length:R},(I,A)=>{let L=(A+.5)*Math.PI*2/R;return new V(Math.cos(L)*E,0,Math.sin(L)*E).applyQuaternion(a).add(new V(...P)).toArray()})),T)}function M(y,b,E,T,R,P,I){g([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,L])=>Array.from({length:10},(B,U)=>{let F=U*Math.PI/5;return[y+T*L*Math.cos(F),b+R*L*Math.sin(F),E+A*P]})),I)}function x(y,b,E,T){m(y,b,E,.18*T,.13*T,1.4*T,c),m(y,b+.06,E-.14*T,1.4*T,.055*T,.28*T,h),m(y,b+.09*T,E+.55*T,.64*T,.06*T,.14*T,c)}function _(y,b,E,T,R,P,I=0){P===1&&b>.24&&m(y,.23,E,.38,b-.23,.16,l),m(y,b,E,.45*P,.095*P,.18*P,l),m(y,b+.086*P,E,.44*P,.187*P,.19*P,c,.79),m(y,b+.27*P,E,.33*P,.016*P,.14*P,h);for(let A=0;A<R;A++){let L=(A-(R-1)/2)*.085*P;v([y+(I?0:L),b+.176*P,E+(I?L*.47:0)],[y+(I?I*.48*P:L),b+.31*P,E+(I?L*.47:.405*P*T)],.028*P,d)}}if(n==="skyship"){M(0,.62,0,.74,.73,1.4,y=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][y]);for(let y of[-1,1])p([0,.62,.83],[0,.62+y*1.04,1.36],[0,.62,1.29],c),p([0,.62,.83],[y*1.06,.62,1.36],[0,.62,1.29],h),M(y*.65,.18,.45,.134,.114,.35,c),v([y*.65,.18,.77],[y*.65,.18,.86],.18,l,6);for(let y of[-.43,.43])for(let b of[-1,1])v([b*.17,-.2,y],[b*.49,.17,y],.023,h);for(let y of[-.36,.36])for(let b=0;b<10;b++){let E=T=>[.745*Math.cos(T*Math.PI/5),.62+.736*Math.sin(T*Math.PI/5),y];v(E(b),E(b+1),.013,c)}m(0,-.29,0,.43,.28,1.32,c,.78),m(0,-.18,0,.45,.04,1.22,f);for(let[y,b]of[[t.fore,-1],[t.aft,1]])y?.forEach((E,T)=>_(0,-.42,b*(.26+T*.17),b,E,.48))}else if(["wing","rotor"].includes(n)){let y=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;M(0,0,0,.195,.19,1.36,c),M(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])S([0,0,-.58],[y*E,.095,-.2],[y*E,.1,.07],[0,0,.13],h),S([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(M(E*.45,-.44,-.14,.083,.105,.83,c),v([E*.45,-.4,0],[E*.45,.01,0],.042));p([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&M(0,-.19,0,.21,.14,1.28,l);let b=t.engines||1;for(let E=0;E<b;E++){let T=(E-(b-1)/2)*y*1.54/Math.max(b,2),R=T===0?-1.12:-.41;v([T,0,R-.24],[T,0,R+.22],.146,c,7),v([T,0,R-.26],[T,0,R-.23],.136,d,7)}if(n==="rotor"){v([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])v([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,T)=>{let R=t.stores.length===1?0:(T%2?1:-1)*(.43+.26*Math.floor(T/2));v([R,0,-.1],[R,-.31,-.1],.035),M(R,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?h:l)})}else if(["armor","column","battery"].includes(n)){let y=t.type??"infantry";for(let b=0;b<(t.rank??3);b++){let E=[0,-.78,.78][b],T=[-.65,.23,.23][b];if(["infantry","mountain","assault","sof","cavalry"].includes(y))for(let R=-1;R<=1;R++)m(E+R*.198,0,T,.115,.32,.12,l,.7),m(E+R*.198,.33,T,.098,.1,.097,h);else{let R=y==="heavy";m(E,0,T,R?.79:.58,R?.4:.286,.96,c,.83);for(let P of[-1,1])m(E+P*.27,0,T,.14,.16,1,d);if(["ssm","sam"].includes(y))for(let P=-1;P<=1;P++)v([E+P*.17,.34,T+.31],[E+P*.17,1,T-.53],.078,h);else if(y==="signal")v([E,.26,T],[E,1.38,T],.025);else if(y==="medic"){m(E,.27,T,.49,.25,.72,h);for(let P of[0,1])m(E,.53,T,P?.37:.1,.02,P?.1:.37,12203311)}else["motor","transport"].includes(y)?m(E,.28,T+.11,.53,.31,.63,u,.79):(y==="spg"&&m(E,.28,T+.1,.52,.21,.56,l,.8),_(E,y==="spg"?.47:R?.4:.28,T,-1,1,R?1.26:1))}}if(t.rank!==0){for(let b=0;b<t.rear;b++)v([-.5+.49*b,.14,1.18],[-.5+.49*b,.61,.62],.105,c);for(let b=0;b<t.aid;b++)m(1.23,.01,-.75+b*.54,.35,.34,.43,u,.46);for(let b=0;b<t.front;b++)m(-.6+b*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&v([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let y=Number(n.slice(4));for(let b=0;b<2;b++){let E=T=>{let R=T*Math.PI/y+b*Math.PI/y,P=(T%2?.76:1.66)*(1-b*.21);return[P*Math.sin(R),.65+b*.45+P*.31*Math.sin(R+b*3),-P*Math.cos(R)]};for(let T=0;T<2*y;T++)v(E(T),E(T+1),.052,b?f:h)}for(let b=0;b<y;b++)m(1.94*Math.sin(b*6.28/y),.75+.43*Math.sin(b),1.94*Math.cos(b*6.28/y),.11,.21,.11,h,.12)}else{let y=n==="carrier"||t.runway>0,b=y?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];g(E.map(([I,A,L])=>[[-A*b,L,I],[A*b,L,I],[A*b*.86,-.055,I],[-A*b*.86,-.055,I]]),I=>I===0?u:l),y?m(0,.26,0,1.63,.058,2.75,u):m(0,.23,0,b*1.46,.108,1.21,c);let T=y?.63:0,R=n==="armored"?4:2;for(let I=0;I<R;I++)m(T,.334+I*.125,-.24,.33-I*.037,.13,.21,c,.82),m(T,.447+I*.125,-.24,.39-I*.04,.023,.22,h);let P=.35+R*.125;v([T,.32,.53],[T,.91,.53],.016,l),v([T,P+.27,-.24],[T,.9,.53],.007,d),v([T-.21,.83,.53],[T+.21,.83,.53],.012,l);for(let I of[-1,1])v([I*b*.65,.25,-.49],[T,P+.05,-.24],.009,c);m(T,P,-.24,.32,.033,.14,f),v([T,P,-.24],[T,P+.375,-.24],.021);for(let I=0;I<(t.bridge||1);I++)m(T,P+.093+I*.078,-.24,.34-I*.04,.015,.018,d);for(let I=0;I<(n==="armored"?2:1);I++){let A=.078+I*.219;v([T,.31,A],[T,.731,A+.04],.086,c,8),v([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[I,A]of[["fore",-1],["aft",1]])(t[I]??[]).forEach((L,B)=>_(0,.24+B*.105,A*(1.04-B*.245),A,L,1));t.mid?.forEach((I,A)=>_(-b*.61,.35,-.43+A*.31,-1,I,.51)),t.mid2?.forEach((I,A)=>_(b*.61,.35,-.26+A*.31,1,I,.51)),t.beam?.forEach((I,A)=>_((A%2?1:-1)*b,.23,-.51+Math.floor(A/2)*.32,0,I,.54,A%2?1:-1)),t.tail?.forEach((I,A)=>_((A-1)*.16,.26,1.23,1,I,.37));for(let I=0;I<t.catapult;I++)v([0,.29,1.08],[I?-.63:.63,.4,1.34],.048,h);for(let I=0;I<Math.min(t.deck,y?6:2);I++)x(I%2?-.29:.24,.41,y?-.97+Math.floor(I/2)*.74:1.19,.22);for(let I of[-1,1])for(let A=1;A<E.length;A++){let[L,B,U]=E[A-1],[F,k,G]=E[A];v([b*B*I,U,L],[b*k*I,G,F],.009,h),v([.9*b*B*I,.02,L],[.9*b*k*I,.02,F],.012,h)}for(let I of[-1,1])for(let A=-3;A<=3;A++)m(b*I,.145,A*.185,.017,.02,.021,A%3?d:f)}let w=new Te;return w.setAttribute("position",new ae(i,3)),w.setAttribute("color",new ae(s,3)),w.computeVertexNormals(),w}function Tp(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function Ap(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(h,u,f,d){i.push(...h,...u,...f);for(let p=0;p<3;p++)s.push(d,d,d)}function o(h,u,f,d=.8,p=.6){let S=h.length,g=h.reduce(([x,_],[w,y])=>[x+w/S,_+y/S],[0,0]),m=h.map(([x,_])=>[x,u,_]),v=h.map(([x,_])=>[g[0]+(x-g[0])*d,u+f,g[1]+(_-g[1])*d]),M=[g[0],u+f+.022,g[1]];for(let x=0;x<S;x++){let _=(x+1)%S,w=p*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([g[0],u,g[1]],m[x],m[_],.07),r(m[x],m[_],v[x],w),r(v[x],m[_],v[_],w)),r(v[x],v[_],M,p*(t?1:x%2?.48:.68)),!t&&f>.12){let y=[v[x][0],v[x][1]-.022,v[x][2]],b=[v[_][0],v[_][1]-.022,v[_][2]];r(y,b,v[x],.98),r(v[x],b,v[_],.98)}}}let a=(h,u,f,d,p,S,g=.62)=>o([[h-f,u-d],[h+f,u-d],[h+f,u+d],[h-f,u+d]],p,S,.82,g),l=(h,u,f=!1)=>Array.from({length:h},(d,p)=>{let S=p*2*Math.PI/h,g=f&&p%2?u*.46:u;return[Math.sin(S)*g,-Math.cos(S)*g]});if(n==="ballistic"){let h=l(t?3:8,t?.33:.23);for(let u=0;u<h.length;u++){let f=h[u],d=h[(u+1)%h.length],p=u%2?.58:.88;r([0,0,-1.8],[...f,-1.1],[...d,-1.1],1),r([...f,-1.1],[...d,-1.1],[...d,1.8],p),r([...f,-1.1],[...d,1.8],[...f,1.8],p),u>=2&&r([...h[0],1.8],[...h[u-1],1.8],[...f,1.8],.16)}for(let[u,f]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[u*.6,f*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let h=n==="subdeck",u=h?.36:.26,f=e?.89:.75,d=[[0,-1.4],[u*f,-1.28],[u,-.89],[u,.52],[0,1.4],[-u,.52],[-u,-.89],[-u*f,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let p of[-1,1])r([0,0,-1.17],[p*.55,.02,-.95],[0,0,-.85],.81);h&&a(0,0,.66,1.35,.13,.07,.75),(!h||!t)&&a(h?.43:0,0,e?.15:.125,e?.32:.26,h?.2:.13,.27,.98),t||a(h?.43:0,-.09,.023,.026,h?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let h of[-1,1]){let u=h*.54;if(t)r([u-.17,.26,-1.06],[u+.17,.26,-1.06],[u+.17,.26,1.06],.45),r([u-.17,.26,-1.06],[u+.17,.26,1.06],[u-.17,.26,1.06],.45);else for(let f of[-.55,.55])a(u,f,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let h of[-1,1])a(h*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let h=n==="stealth-rotor",u=h?.94:1.33;o([[0,h?-1.2:-1.44],[.28,-.22],[0,h?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let f of[-1,1])o([[f*.13,h?-.44:-.94],[f*u,h?.05:.4],[f*u,h?.24:.64],[f*.13,h?.13:.56]],0,.075,1,.81),r([f*.12,.08,.53],[f*.42,.47,1.15],[f*.14,.08,1.08],.64),h?r([0,.46,-.2],[f*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[f*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let h of[-1,1])a(h*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let h=n==="forward-rotor",u=h?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let f of[-1,1])o([[f*.12,-.29],[f*u,-.98],[f*u,-.64],[f*.12,.67]],0,.068,1,.86),r([0,.07,.79],[f*.62,.12,1.17],[0,.07,1.3],.68),h?r([0,.35,-.14],[f*1.58,.35,-.18],[f*1.58,.35,-.09],.98):r([0,.05,-.93],[f*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let h of[-1,1])a(h*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let h of[-.5,0,.5])a(h,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let h=0;h<6;h++)a(h%3-1,h<3?-.6:.6,.37,.41,.16,.48+h*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let h=-1;h<=1;h++)a(h,1,.24,1,.16,.32,.93)}else{let h=n==="carrier",u=h?.94:n==="armored"?.85:n==="recon"?.5:.7,f=h?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let p=0;p<9;p++){let S=-1.4+p*.31,g=d*(u+.08)*Math.min(1,(S+1.57)*1.9);r([g,0,S],[g*1.15,.003,S+.28],[g*.8,0,S+.23],.034),r([g,.007,S],[g*1.09,.007,S+.16],[g,.007,S+.198],.66+.46*Math.sin(p*7))}if(o([[-f,-1.4],[f,-1.4],[u,-.68],[u,1.09],[u*.66,1.4],[-u*.66,1.4],[-u,1.09],[-u,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=h?.63:0,p=h?.18:u*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([S,g])=>[d+S*p,g]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,g])=>[d+S*p*.47,g*.15]),.73,n==="recon"?.5:.32,.36,.81),h&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let S of[-.74,.86])a(0,S,.25,.19,.32,.115,.88)}else if(!t){if(h&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(h?.62:0,.12,h?.14:u*.56,.42,.31,.35,.78),a(h?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new Te;return c.setAttribute("position",new ae(i,3)),c.setAttribute("color",new ae(s,3)),c}function Lv(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Bt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new is(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function Ep(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Vr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of Lv(o.d))if(a.closed&&o.fill==="currentColor")e.push(new ss(a));else for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],u=new Bt(c.y-h.y,h.x-c.x).normalize().multiplyScalar(.85);e.push(new ss([c.clone().add(u),h.clone().add(u),h.clone().sub(u),c.clone().sub(u)]))}let i=new Br(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new V),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function Dv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:h,itemSize:u})=>({data:h instanceof Float32Array?new Uint32Array(h.buffer,h.byteOffset,h.length):h,itemSize:u})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(h,u){for(let{data:f,itemSize:d}of o)for(let p=0;p<d;p++)if(f[h*d+p]!==f[u*d+p])return!1;return!0}for(let h=0,u=0;h<e;h++,u+=3){let f=Math.imul(a[u],73856093)^Math.imul(a[u+1],19349663)^Math.imul(a[u+2],83492791),d=r.get(f)??-1,p=d;for(;p>=0&&!c(h,i[p]);)p=l[p];p<0&&(p=i.length,l[p]=d,r.set(f,p),i.push(h)),s.push(p)}if(i.length===e)return n;for(let[h,u]of Object.entries(n.attributes)){let{array:f,itemSize:d}=u,p=new f.constructor(i.length*d);for(let S=0,g=0;S<i.length;S++)for(let m=0;m<d;m++)p[g++]=f[i[S]*d+m];n.setAttribute(h,new Ye(p,d,u.normalized))}return n.setIndex(s),n}var Nv={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},rc=new V;function cu(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(rc.setScalar(i)).setPosition(t)}function To(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function sc(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),To(i,t);return}}function Cp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),To(n.instanceColor,t))}function Uv(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();n.customProgramCacheKey=()=>e+"-wreck-line",n.onBeforeCompile=function(i,s){t.call(this,i,s),i.vertexShader=`attribute float amaWater; varying float hullClearance;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      hullClearance=amaWater>0.? (instanceMatrix*vec4(transformed,1.)).y+amaWater : 1.;
      `),i.fragmentShader=`varying float hullClearance;
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if(hullClearance<0.)discard;
      `)}}function oc(n,t,{fadeSunk:e=!0,waterline:i=!1}={}){let s=new Vt,r=new Map,o=new ce,a=new ce,l=new Ln({transparent:!0,depthTest:!1,side:Ue});l.forceSinglePass=!0;let c=l.clone(),h=l.clone();h.vertexColors=!0;let u=h.clone(),f=new os({vertexColors:!0,flatShading:!0,side:Ue}),d=f.clone();d.transparent=!0,d.forceSinglePass=!0;let p={value:new V},S=zh(p),g=zh(p,!0);if(i)for(let U of[S,f,h])Uv(U);let m=new Vt("#ff635c"),v=new Vt(16777215),M,x=.21,_=.26,w=new Ln({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Ue});w.forceSinglePass=!0;let y=[],b=[],E=[],T,R,P;function I(U,F,k,G,W=6){let H=r.get(U);if(H&&r.delete(U),!H||H.instanceMatrix.count<F){let J=H?.geometry??Dv(k());H&&(n.remove(H),H.dispose());let z=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,F))));i&&(G===S||G===f||G===h)&&J.setAttribute("amaWater",new Dn(new Float32Array(z),1).setUsage(wn)),(G===S||G===g)&&(J.setAttribute("amaSoot",new Dn(new Float32Array(z),1).setUsage(wn)),J.setAttribute("amaCover",new Dn(new Float32Array(z),1).setUsage(wn))),H=new gi(J,G,z),H.instanceMatrix.setUsage(wn),H.frustumCulled=!1,H.renderOrder=W,n.add(H)}return H.visible=!0,H.count=F,r.set(U,H),b.push(H),H}let A,L;function B(U,F=0,k=null){k!==A&&(A=k,L=k?new WeakMap:null),P=F;for(let W of b)W.visible=!1;b.length=0,y.length=U.length;let G=new Map;for(let W=0;W<U.length;W++){let H=U[W],J=e&&H.status==="sunk"&&H.beforeStatus!=="sunk",z=H.symbol?.shadow||["classified","shadow"].includes(H.observationLevel),Z=z?null:H.form,et=z?{shadow:!0}:H.symbol,At=H.lod??(H.far?"far":"near");if(Z&&!Z.layout?.plan){let bt=lu(Z.kind,Z.layout)??(At==="near"?au(Z.kind,Z.layout,1+2*(Z.length-1)):null);bt&&(Z={...Z,layout:{...Z.layout,plan:bt}})}let St=Z?.layout?.plan,Nt=At==="near"?Z?.kind:Tp(Z?.kind,St),jt=At!=="near"&&Sp(Nt,Z?.layout),Lt;if(Nt&&At!=="near")Lt=At+":"+Number(J)+":"+(jt||Nt);else{let bt=At==="near"?St??Z?.layout:null,ft=bt??et,Pt=L?.get(ft);Pt&&Pt.shape===Nt&&Pt.fade===J&&Pt.lod===At?Lt=Pt.key:(Lt=JSON.stringify([Nt??et,J,At,bt]),L&&ft&&typeof ft=="object"&&!z&&L.set(ft,{key:Lt,shape:Nt,fade:J,lod:At}))}let _t=G.get(Lt);_t||(_t={symbol:et,count:0,fade:J,form:Z,lod:At,shape:Nt,facility:jt},G.set(Lt,_t)),_t.count++;let Ct=y[W]??={tint:new Vt},K=Ct.tint.set(H.color??(H.side==="ally"?6864383:H.side==="enemy"?16751461:H.side==="neutral"?16769876:12041679));z?K.set(12041679):St&&At==="near"?K.set(Ld(H.side)):Z&&At==="near"?K.lerp(v,.72):St&&At==="medium"&&K.lerp(v,.54),Ct.group=_t,Ct.heading=H.heading,Ct.form=Z}for(let[W,H]of G){let{form:J,lod:z,fade:Z}=H,et=J&&z==="near",At=et&&J.layout?.plan?Z?g:S:et?Z?d:f:J?Z?u:h:Z?c:l;H.mesh=I(W,H.count,()=>et?wp(J.kind,J.layout):H.facility?ic(J.kind,J.layout,z):J?Ap(H.shape,z==="far"):Ep(H.symbol),At),H.mesh.castShadow=H.mesh.receiveShadow=!!et&&F===2}for(T=I("wrecks",U.length,()=>Ep(Nv),l),T.count=0,R=F?I("shades",U.length,()=>new Pr(1,10).rotateX(-Math.PI/2),w,1):null,R&&(R.count=0);r.size>b.length+12;){let[W,H]=r.entries().next().value;r.delete(W),n.remove(H),H.geometry.dispose(),H.dispose()}}return B(t),{configure:B,lighting(U,F=0,k,G){M=G;let W=k?.night??+(U==="night");if(p.value.set(k?.dusk??+(U==="dusk"),W,F),w.opacity=.32*(1-.71*F)*(1-.48*W),k){let[H,J,z]=k.solar,Z=.55-.34*J;x=-H*Z,_=-z*Z}},get models(){return b.reduce((U,F)=>U+(F.geometry.userData.fieldModel?F.count:0),0)},begin(U=1){E.length=0,g.opacity=d.opacity=u.opacity=c.opacity=U;for(let F of b)F.count=0},set(U,F,k,G=0,W=!1,H=0,J=null){if(!(k>0))return;if(W){let _t=T.count++;sc(T,_t,cu(o,F,0,k)),Cp(T,_t,m);return}let{group:z,heading:Z,form:et,tint:At}=y[U],St=z.mesh,Nt=St.count++;if(cu(o,F,Z,k),et){let{length:_t,ship:Ct}=et;o.scale(rc.set(Ct?1:_t,Ct?Math.sqrt(_t):_t,_t))}G&&o.multiply(a.makeRotationX(G)),H&&o.multiply(a.makeRotationZ(H)),J&&J.vertical!==1&&o.scale(rc.set(1,J.vertical,1)),sc(St,Nt,o),Cp(St,Nt,J?s.copy(At).multiplyScalar(1-J.ash):At);let jt=St.geometry.attributes.amaWater;if(jt){let Ct=J?.mode==="surface"||J?.mode==="fall"&&J.ship&&J.wet?Math.fround(.115*k):0;jt.getX(Nt)!==Ct&&(jt.setX(Nt,Ct),To(jt,Nt))}let Lt=St.geometry.attributes.amaCover;if(Lt){let _t=St.geometry.attributes.amaSoot,Ct=Math.fround(J?.ash??0);_t.getX(Nt)!==Ct&&(_t.setX(Nt,Ct),To(_t,Nt));let K=M?.fronts?.length?bi(Zh(M,{x:F.x,y:F.z})).cover:p.value.z;Lt.getX(Nt)!==Math.fround(K)&&(Lt.setX(Nt,K),To(Lt,Nt))}et?.kind.startsWith("star")&&z.lod==="near"&&E.push({mesh:St,index:Nt,base:o.clone(),y:F.y}),R&&et&&z.lod!=="far"&&F.y>=0&&!["skyship","wing","rotor","ballistic"].includes(et.kind)&&!et.kind.startsWith("star")&&(P===1||F.y===0)&&(cu(o,F,Z,k),o.scale(rc.set(et.ship?.92:et.length,1,et.length*1.5)),o.elements[12]+=k*x,o.elements[13]+=.02,o.elements[14]+=k*_,sc(R,R.count++,o))},animate(U){for(let F of E)o.copy(F.base).multiply(a.makeRotationY(U*.36)),o.elements[13]=F.y+Math.sin(U*1.31)*.25,sc(F.mesh,F.index,o)},get moving(){return E.length>0},finish(){for(let U of b)U.visible=U.count>0},dispose(){for(let U of r.values())n.remove(U),U.geometry.dispose(),U.dispose();r.clear(),y.length=b.length=E.length=0,A=L=null,S.dispose(),g.dispose(),f.dispose(),d.dispose(),l.dispose(),c.dispose(),h.dispose(),u.dispose(),w.dispose()}}}function ac(n,t){let e=new kr(1),i=new Ln({transparent:!0,opacity:.9,depthTest:!1}),s=new gi(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Ke,o=new Vt;s.instanceMatrix.setUsage(wn);let a=1,l=s.instanceMatrix.count;function c(u){!u||!s.count||(u.clearUpdateRanges(),u.addUpdateRange(0,u.itemSize*s.count),u.needsUpdate=!0)}function h(u,f,d,p,S,g=1){p<=0||s.count>=l||(r.position.set(u,f,d),r.scale.set(p,p*g,p),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(S)))}return{begin(u=1,f=s.instanceMatrix.count){s.count=0,a=u,l=Math.min(s.instanceMatrix.count,f)},get count(){return s.count},get full(){return s.count>=l},damage(u,f,d,p,S,g=null){if(s.count>=l||!p&&!S)return;let m=(g??0)*Math.PI/180,v=Math.ceil(5*a),M=Math.ceil(9*a);if(p)for(let x=0;x<v;x++){let _=(d*.45+x/v)%1;h(u.x+(g==null?_*3:-Math.sin(m)*_*10)*f,u.y+(.7+_*(g==null?9:1.6))*f,u.z+(g==null?0:Math.cos(m)*_*10*f),f*(.6+1.35*_)*(1-_**8),x%2?2567219:3752010)}if(S)for(let x=0;x<M;x++){let _=(d*1.7+x/M)%1;h(u.x+Math.cos(x*17+_)*f*.75,u.y+(.6+_*2.9)*f,u.z+Math.sin(x*7)*f*.74,f*(1-_)*.7,_<.32?16772228:_<.62?16747798:15221012,2.3)}},launch(u,f,d,p){if(d<0||d>=.32||s.count>=l)return;let S=d/.32;!p&&S<.3&&h(u.x,u.y+f*.8,u.z,2.2*f*(1-S/.3),16768891);let g=Math.ceil(10*a);for(let m=0;m<g;m++){let v=S*(.5+m/(g*1.5));h(u.x+Math.cos(m*2.4)*f*v*2,u.y+f*v*4,u.z+Math.sin(m*2.4)*f*v*2,f*(1-S)*(p?.38:.52+S),p?10022399:9934488)}},puff:h,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var vs=n=>n==="sunk"||n==="destroyed"||n==="rebuilding";function hu(n,t,e){let i=n.navalKind==="air",s=n.form?.kind==="rotor",r=Math.min(i?1.8:1.02,(i?1.3:.52)+.108*Math.sqrt(Math.max(0,t)/e)),o=i?2.5*e:s?2.1*e:Math.min(10*e,n.pass?.speed*.76||8.1*e);return{time:r,distance:r*o}}var zn=n=>Math.min(1,Math.max(0,n)),Ao=n=>n*n*(3-2*n),Eo=n=>n?.branch==="army"||n?.branch==="building"||n?.navalKind==="land"||n?.parked===!0;function Fv(n,t,e,i){let s=Math.sin(t),r=-Math.cos(t),o=n.i%5*.014;function a(l,c,h,u,f){let d=n.start.clone();n.mode==="fall"&&uu(d,n,l/n.time);let p=c*e*i;return d.x+=s*p-r*u*i,d.z+=r*p+s*u*i,d.y+=h*i,n.mode==="depth"&&(d.y=Math.min(-.008,d.y)),{at:l,b:d,i:n.i*7+f,shot:{kind:"direct",hits:1,burst3:!0}}}return n.mode==="depth"?[a(.29+o,.6,-.14,0,0),a(.73+o,-.78,-.58,0,1)]:n.mode==="fall"?[a(.29+o,-.84,.48,0,0),a(.57*n.time+o,.57,.13,.14,1)]:n.building?[a(.32+o,.63,.52,.53,0),a(.81+o,-.71,.27,-.61,1)]:[a(.33+o,.79,.41,0,0),a(.82+o,-.87,.43,0,1)]}function Ov(n,t,e,i,s){let{p:r,u:o,index:a}=n,l=Eo(o),c=o.navalKind==="air",h=o.branch==="air",u=(c||h)&&!l&&r.y>(o.surface??0)+.001,f=o.navalKind==="submarine"||r.y<-.01,d=l?"ground":u?"fall":f?"depth":"surface",p=r.clone(),S=r.clone(),g=Math.max(0,p.y-(o.surface??0)),m=(n.heading??o.heading??0)*Math.PI/180,{time:v,distance:M}=hu(o,g,t),x=!l;if(u){for(let y=1;y<=10;y++){let b=y*.1;S.x=p.x+Math.sin(m)*M*b,S.z=p.z-Math.cos(m)*M*b;let E=e?.surfaceAt?.(S.x,S.z);if(S.y=Number.isFinite(E)?E:o.surface??0,S.y>=p.y-g*b*b)break}x=S.y<=.001&&i(S)}let _=a%2?-1:1,w={mode:d,ship:c,plane:h,side:_,start:p,b:S,wet:x,time:v,moving:s,i:a+101,shot:{kind:c?"lobbed":"direct",hits:1},ash:0,vertical:1,size:t*(c?1:h?.65:l?.8:1),building:o.branch==="building"};return(o.branch==="navy"||o.navalKind||w.building)&&(w.fractures=Fv(w,m,o.form?.length??1.5,t)),w}function uu(n,t,e){let{start:i,b:s}=t,r=e*(1.27-.27*e);return n.x=i.x+(s.x-i.x)*r,n.z=i.z+(s.z-i.z)*r,n.y=i.y+(s.y-i.y)*e*e,n}function Rp(n,t,e,i,s,r,o,a){(!n.loss||n.loss.moving!==r)&&(n.loss=Ov(n,e,i,s,r));let l=n.loss,{p:c}=n;if(l.age=t,l.gone=!1,l.pitch=o,l.bank=a,l.ash=Ao(zn(t/(l.fractures?1.08:.49)))*.83,l.mode==="ground"){let h=l.fractures?.36*Ao(zn((t-.095)/.36))+.64*Ao(zn((t-(l.building?.59:.47))/(l.building?.63:.48))):Ao(zn((t-.075)/.31));l.vertical=1-h*(l.building?.61:l.fractures?.27:.19),l.pitch=h*(l.building?.033:-.036),l.bank=l.side*h*(l.building?.061:l.fractures?.124:.052),c.y-=e*h*(l.building?.02:l.fractures?.12:.05)}else if(l.mode==="fall"){let h=zn(t/l.time);if(uu(c,l,h),l.pitch=o*(1-h)-(l.ship?.49:1.04)*h,l.bank=a*(1-h)+l.side*h*(l.ship?.32:1.37),l.vertical=1,l.ship&&t>=l.time){let u=zn((t-l.time)/.43);if(l.wet)c.y-=e*(1.2*u+2.4*u*u),l.gone=u>=1;else{let f=Ao(u);l.pitch+=.38*f,l.bank-=l.side*.16*f,l.vertical=1-.57*f,c.y-=e*f*.13}}else l.gone=t>=l.time}else{let h=l.mode==="depth",u=zn(t/(h?1.48:1.88));l.pitch=-.89*u*(h?1:u),l.bank=l.side*.4*u*u,c.y-=e*(h?.34*u+4.2*u**3:.17*u+3.9*u**5),l.gone=u>=1}return l}function Pp(n,t,e,i,s,r){function o(l,c,h,u=0){if(c<0||c>=3)return;let{b:f,i:d}=l,p=Math.ceil(15*r.density*(1-.6*u)),S=zn(1-c/1.68),g=1-Math.exp(-8*c),m=l.a?Math.atan2(f.z-l.a.z,f.x-l.a.x):d;if(t.copy(f),t.y+=h*.037,n(14,t,null,h*(.61+.77*g),3155231,.89*zn((3-c)*1.5),d),!(S<=0))for(let v=0;v<p&&e();v++){let M=m+2.39996*v+d*.47,x=.5+.5*Math.sin(d*.58+v*5.17),_=Math.cos(M),w=Math.sin(M),b=h*g*(.62+2.23*x)*(.86+.31*Math.cos(M-m));t.set(f.x+b*_+h*c*.35,f.y+h*(.12+(.35+1.12*(1-x))*g+c*.24),f.z+b*w),n(4,t,null,h*(.45+g*(.79+.47*x)+.58*c),v%3?9664346:11703154,S*S*.82,d+v*.95+.13*c);let E=c/(.36+.48*x);if(E>=1)continue;let T=4*E*(1-E);t.set(f.x+_*h*(2+x*4)*E,f.y+h*(.08+T*(1.3+x*2.9)),f.z+w*h*(2+x*4)*E),n(4,t,null,h*(.14+x*.16),v%3?4601388:7426107,1.44*zn((1-E)*4),d*2+v),v%3===0&&(t.y-=T*h*.54,n(4,t,null,h*(.52+E*.59),8414022,.68*(1-E),d+v+.27))}}function a(l,c=0){let{age:h,i:u,start:f,b:d,size:p,mode:S,ship:g,wet:m,time:v}=l;if(l.fractures&&h<2.42)for(let M=1;M>=0&&e();M--){let x=l.fractures[M],_=h-x.at;if(!(_<0))if(S==="depth"){if(_>.55)continue;let w=_/.55;n(1,x.b,null,p*(2.9+4.1*w),8968175,1.23*(1-w)**3);for(let y=0;y<6&&e();y++)t.copy(x.b),t.x+=p*Math.sin(y*2.4)*w,t.z+=p*Math.cos(y*2.4)*w,t.y=Math.min(-.008,t.y+p*w*(.74+.23*y)),n(4,t,null,p*(.25+.41*w),8636886,.64*(1-w*w),u+y)}else i(x,_*1.18,p*(M?1.19:.91)*(1-.28*c))}if(S==="burn"){let M=Math.ceil((l.heavy?17:9)*r.density*(1-.54*c)),x=-Math.sin(l.angle),_=Math.cos(l.angle);for(let w=0;w<M&&e();w++){let y=(h*(l.plane?.97:.51)+w/M)%1,b=l.plane?y*9.2:0;t.set(f.x+p*(x*b+y*(.88+.26*Math.sin(w*1.37))),f.y+p*(.29+y*(l.plane?1.16:5.2)),f.z+p*(_*b+.33*Math.cos(w)*y)),n(4,t,null,p*(.66+1.78*y),w%2?2566964:3815746,(l.heavy?.84:.56)*(1-y*y),u+w+h*.27)}if(l.fire)for(let w=0;w<4&&e();w++){let y=(h*2.14+w*.25)%1;t.set(f.x+p*(l.plane?x*1.8*y:.44*Math.sin(w*2)),f.y+p*(.29+y*(l.plane?.45:1.36)),f.z+p*(l.plane?_*1.8*y:.4*Math.cos(w*1.5))),n(2,t,null,p*(.76+.42*(1-y)),w%2?16755778:16736025,1.14*(1-y),w+h*.84)}}else if(S==="fall"){let M=h-v;M>=0&&M<2.56&&(m?s(d,M,p*(g?1.33:.73),u,!0,1-.6*c):o(l,M,p,c),i(l,M,p*(g?1.21:.79)));let x=g?1.14:.77,_=(1+.58*c)/Math.max(.61,r.density);for(let w=0;w<24&&e();w++){let y=(w*_+.45)*.035,b=h-y;if(y>=x||b<0)break;if(b>v)continue;let E=y/x;uu(t,l,b/v),t.x+=p*(.38*Math.sin(u+b*17)+.61)*E,t.y+=p*(.23+E*.8),n(4,t,null,p*(.91+1.65*E),w%3?2500393:4276288,.93*(1-E*E),u+b*2.31),y<.099&&n(2,t,null,p*(.82+.45*Math.sin(b*16+u)**2),16739351,.97*(1-y/.099),u+b*6)}}else if(S==="ground"){let M=zn((5-h)*.55);if(h<.18)return;let x=Math.ceil((l.fractures?14:9)*r.density*(1-.52*c));for(let _=0;_<x&&e();_++){let w=(h*.46+_/x)%1;if(w>h*.46)continue;let y=l.fractures?1.12:.68;t.set(f.x+p*(Math.cos(u+_*4.17)*.74*y+w*1.43),f.y+p*(.33+w*3.84),f.z+p*y*Math.sin(u+_*1.99)),n(4,t,null,p*y*(.8+1.13*w),_%2?3617849:4604479,.81*M*(1-w*w),u+_+.14*h)}t.copy(f),t.y+=.46*p,n(2,t,null,p*(.88+.21*Math.cos(h*13+u)),16016664,.88*M,u+h*.82)}else if(S==="depth"){if(h>2.2)return;let M=Math.ceil(16*r.density*(1-.61*c));for(let x=0;x<M&&e();x++){let _=h-.031*x;if(_<0)break;let w=p*Math.sin(u+x*2.58),y=p*Math.cos(u+x*.71);t.set(f.x+w*(.58+_),Math.min(-.008,f.y+p*(_*2.26-.02*x)),f.z+y*(.61+_*.4)),n(4,t,null,p*(.21+.17*_),8304834,.72*zn(1.65-_),u+x)}}else h>.52&&h<3.11&&(s(d,h-.52,p*.57,u,!1,.7-c*.42),h>1.41&&e()&&s(d,h-1.41,p*.69,u+1,!1,.39))}return{earth:o,render:a}}var Ip=n=>n*n*(3-2*n);function Lp(n,t,e,i){if(n.branch!=="air"||n.observationLevel!=="identified"||n.symbol?.shadow||n.projectileState||n.beforeStatus==="destroyed"||!Number.isFinite(n.heading)||n.parked||!(t.y>(n.surface??0)))return;if(n.pass){let p=n.heading*Math.PI/180,S=Math.sin(p),g=-Math.cos(p),{speed:m,bank:v,split:M,at:x}=n.pass;return(_,w,y)=>{let b=Number.isFinite(_)?Math.max(_*.001,0):0,E=Math.max(0,Math.min(1,(b-x+.36)/.87));return w.copy(t),w.x+=S*m*b,w.z+=g*m*b,w.y+=M*Ip(E),y&&(y.bank=v*Math.sin(Math.PI*E),y.pitch=Math.atan2(M*6*E*(1-E),.87*m)),w}}let s=0;for(let p of String(n.id))s=Math.imul(s,31)+p.charCodeAt(0)>>>0;let r=s*.61803398875%1*2*Math.PI,o=n.heading*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=n.form?.kind==="rotor"||n.snapshot?.aircraft?.type==="rotorcraft",h=Math.max(.035,Math.min(e,.85)),u=c?h*.24:h*2.12,f=Math.min((t.y-(n.surface??0))*.23,h*(c?.23:.19)),d=u;if(i)for(let p=1;p<=6;p++){let S=u*p/6;if([-1,0,1].some(m=>{let v=m*(c?u:h*.21),M=t.x+a*S+l*v,x=t.z-l*S+a*v;return i(M,x)>=t.y-f})){d=u*(p-1)/6;break}}return(p,S,g)=>{S.copy(t);let m=Math.max(0,(p-500)*.001);if(!Number.isFinite(m)||m===0)return g&&(g.bank=g.pitch=0),S;let v=Ip(Math.min(1,m/.82)),M=Math.sin(r+1.48*m),x=r+m*(c?2.51:1.87),_=c?.5+.5*Math.sin(r+1.16*m):1-Math.exp(-m*.37),w=d*v*_,y=d*v*M*(c?.62:.095);return S.x+=a*w+l*y,S.z+=a*y-l*w,S.y+=f*v*Math.sin(x),g&&(g.bank=v*(c?.044:.134)*M,g.pitch=v*(c?.025:.045)*Math.cos(x)),S}}var Dp=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function lc(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var _n=n=>Math.min(1,Math.max(0,n));var Bv=.9610000000000001;function Np(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function Up(n,t,e,i,s,r,o,a){return function(c,h,u){let{i:f,b:d,shot:p}=c,S=p.kind==="lobbed",g=S||p.kind==="radar",m=a(p),v=m?1.55:g?2.55:2.06;if(h<0||h>=v)return;let M=u*(m?.41:g?.79:.635),x=h/(m?.68:g?1.07:1),_=1-Math.exp(-16*x),w=1-Math.exp(-9*x),y=_n((v-h)/(v*.78))**1.78,b=_n(1-x/.14),E=_n(1-x/(S?.42:g?.63:.52)),T=_n(1-h/(m?.59:1.08)),R=(.28+2*_+1.19*w+1.56*x)*(S?1.19:1),P=f*2.41+(S?.9:g?.42:0),I=(f%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,M*(7.45+_*6.17),16757329,2.3*b*b+.91*_n(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*M*R,d.z),n(2,t,null,M*(2.86+4.21*_),16735514,.93*E**1.94,1.3+f+.63*x)),x<.45&&(n(3,d,i,M*(.45+8.28*_+6.2*x),16762742,.54*_n(1-x/.45)**1.92,P),n(3,d,s,M*(.3+6.84*_+5.2*x),16771794,.5*_n(1-x/.345)**1.72,P+.31)),!o())return;let A=_n((x-.032)*6.2),L=_n((x-.155)*2.75),B=.46*T**1.57,U=(.12+.57*L)*y,F=Math.ceil((m?8:14)*Math.min(1,r.density+.3));for(let W=0;A>0&&W<F&&o();W++){let H=W%3===0,J=H?B:U;if(!J)continue;let z=P+W*2.399963,Z=.5+.5*Math.sin(W*17.07+f*.49),et=H?(2.73+Z*3.52)*w+1.89*x:(1.05+2.1*Z)*_+1.11*x,At=H?.63*w+.68*x:R*(.45+.73*Z)+.62*x,St=z+(H?.09:-.23)*x;t.set(d.x+M*(I*(H?.2:1)+Math.cos(St)*et),d.y+M*At,d.z+M*(Math.sin(St)*et+.35*x));let Nt=M*(H?.51+1.97*_+.68*x:.6+3.37*_+1.75*x)*(.83+.41*Z);n(4,t,null,Nt,W%3===1?3357006:W%3===2?4739688:8025217,J*A,P+W*4.2+x*.68)}if(x>.27){let W=_n((x-.27)*2.6)*y;for(let H=0;H<(m?2:4)&&o();H++){let J=P+H*2.399963+.48*x,z=(1.45+1.61*x)*w;t.set(d.x+M*(I+Math.cos(J)*z),d.y+M*R*(.89+.12*H),d.z+M*Math.sin(J)*z),n(4,t,null,M*(2.54+1.61*x),H===3?10593724:3159371,W*(H===3?.39:.59),H*1.7+P+.45*x)}}if(!o())return;if(E>0){t.set(d.x+M*I,d.y+M*.49*R,d.z),n(2,t,null,M*(6+8.28*_),16731405,.325*E**1.25,.82+P);let W=m?4:g?7:6;for(let H=0;H<W&&o();H++){let J=x-.017*H;if(J<=0)break;let z=P+H*2.399963,Z=H%3===1,et=.5+.5*Math.cos(4.65*H+f),At=1-Math.exp(-18*J),St=z+(.19*w+.38*x)*(H%2?-1:1),Nt=(H===0?.31:2.21+et*1.45)*At+1.29*x,jt=(Z?.94+et*.31:H%3===2?.12:.39)*R+.35*At,Lt=(S?.42:g?.63:.52)*(Z?1.07:.75+.29*et),_t=_n(1-J/Lt),Ct=_n(J/.044)*_n(E*6),K=(.69+2.93*At+.47*J)*(.76+.51*et)*(1-.39*(1-_t));t.set(d.x+M*(Math.cos(St)*Nt+I),d.y+M*jt,d.z+M*(Math.sin(St)*Nt+.28*x)),n(2,t,null,M*K,H%2?16751125:16734481,(H%3===2?1.21:1.51)*Ct*_t**1.46,P+1.75*H+.82*J)}}if(x<=0||x>=Bv||!o())return;let k=x<.74?Math.ceil((m?21:g?65:54)*r.density):0;for(let W=0;W<k&&o();W++){let H=Math.floor(W/3),J=W%3,z=f*73+W,Z=.5+.5*Math.sin(34.11*z+1.72),et=.5+.5*Math.sin(5.863*z+.3),At=J===2,St=J===0,Nt=St?.006*(H%6):At?.058+et*.096:.013+et*.042,jt=x-Nt,Lt=St?.247+.153*et:At?.359+.227*Z:.318+.151*Z;if(jt<=0||jt>=Lt)continue;let _t=jt/Lt,Ct=P+H*2.399963+.24*Math.sin(H*3.241)+(St?0:.55*(et-.5)),K=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(H*4.198+.46)+(St?0:.54*(Z-.5)))),bt=Math.sqrt(1-K*K),ft=Math.cos(Ct)*bt,Pt=Math.sin(Ct)*bt,Ft=(St?9.44+Z*6.09:At?7.46+Z*7.11:8.01+Z*5.18)*(m?.9:1)*(.69*(1-Math.exp(-jt*16.8))+.31*_t),ne=Ft*(1-(St?.79:At?.29:.49)*(1-.74*_t)*(1-_t**1.38)),Wt=(St?.46+.37*et:At?.19+.18*et:.23+.19*et)*(1-.63*_t),re=(St?1.44:At?.92:1.22)*_n(jt/.022)*(1-_t**2)*(1-.39*_t),$=J===1?16746019:H%4===0?16738119:H%4===2?16767847:16756276,Tt=M*.4*w;t.set(d.x+ft*ne*M,d.y+K*ne*M+Tt,d.z+Pt*ne*M),e.set(d.x+ft*Ft*M,d.y+K*Ft*M+Tt,d.z+Pt*Ft*M),n(5,t,e,M*Wt,$,re)}if(x<=.071)return;let G=m?8:g?23:19;for(let W=0;W<G&&o();W++){let H=x-(.071+W%6*.038);if(H<=0)continue;let J=.5+.5*Math.sin(W*17.24+f*35.1+1.9),z=.38+J*.32;if(H>=z)continue;let Z=.5+.5*Math.cos(W*71.36+f*25.33),et=(1.89+4.57*Z)*(1-Math.exp(-H*9))+(2.89+4.22*Z)*H,At=P+W*2.39996+.28,St=(.73+4.52*J)*(1-Math.exp(-H*8))+(1.47+3.93*J)*H-2.91*H*H;t.set(d.x+M*Math.cos(At)*et,d.y+M*St,d.z+M*Math.sin(At)*et),n(10,t,null,M*(.23+.185*Z),W%3?16761942:16749129,_n(H/.058)*(1-(H/z)**2)*(1.26+.25*J))}}}var hc=[.28,.57,.8],uc=[.23],cc=[0,...hc,1],fu=[0,.063,-.038,.024,0],Fp=n=>n<.12?n*n/.24:n-.06;function kv(n){let t=0;for(;t<3&&n>cc[t+1];)t++;let e=(n-cc[t])/(cc[t+1]-cc[t]),i=e<.5?Fp(e)/.88:1-Fp(1-e)/.88;return fu[t]+(fu[t+1]-fu[t])*i}function zv(n,t,e,i,s){let r=uc[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,h=t.z-n.z,u=Math.hypot(s,h),f=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,p=n.z+h*l;if(e.airLaunch||e.underwater){let S=(e.releaseSide||1)*u*.205*c;return{x:f+(s?(n.y-t.y)/s:1)*S,y:d+(s?(t.x-n.x)/s:0)*S,z:p}}return{x:f,y:d,z:p+(.265*u+Math.max(0,h)*.85)*c}}function Op(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,h;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=kv(i),l=.025*a;break;case"computer":if(h=zv(n,t,e,i,o),!e.underwater)return h;break}let u=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let f=Math.min(n.z,t.z,0)-Math.min(6,o*.035);u=f+(n.z-f)*Math.max(0,1-4*i)**2+(t.z-f)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(u=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(u+=Math.min(3,o*.012)*a)}return{x:h?.x??n.x+s*i-r*c,y:h?.y??n.y+r*i+s*c,z:u}}var Vv=n=>Math.max(0,Math.min(1,n)),Si=650*.7/1242;function Zi(n,t){if(t?.kind==="ray")return n<Si?0:1;let e=Vv((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function du(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,h=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(u,f=new V){if(u<=0)return f.copy(n);if(u>=1)return f.copy(t);if(o){let p=e.reentry?u*(2-u):u*u;return f.lerpVectors(n,t,p).setY(n.y+(t.y-n.y)*(e.reentry?u*u:u*(2-u)))}let d=Op(i,s,r,u);if(f.set(d.x,d.z,d.y),!e.underwater){let p=(e.deflection||0)*4*u*(1-u);return e.kind==="lobbed"&&(f.y+=a*.059*p,f.z+=(t.x-n.x)*p*.023),e.kind==="radar"&&(f.z+=(t.x-n.x)*p*.042,f.x-=(t.z-n.z)*p*.042,f.y+=a*.018*p),f}if(u<l)f.y=n.y*(1-(u/l)**2);else if(u>c)f.y=t.y*((u-c)/(1-c))**2;else{let p=(u-l)/(c-l);f.y=h+(Math.min(0,n.y)-h)*Math.max(0,1-4*p)**2+(Math.min(0,t.y)-h)*Math.max(0,4*p-3)**2,r.id==="lobbed"&&(f.y=Math.min(0,f.y+Math.min(3,a*.012)*4*p*(1-p))),r.id==="inertial"&&(f.y=Math.min(0,n.y)*(1-p*p)+Math.min(0,t.y)*p*p-Math.min(3,.021*a)*4*p*(1-p))}return f}}}var Gv=[0,.006,.012,.021];function Bp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let h=c-(o.kind==="ray"?Si:.04);if(h<0||h>=.11||o.reentry||a.y<0||!s(a,0))continue;let u=Gv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,u*(1-h/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function pu(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}var Hv=`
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
   if(style.y==14.){
     a.xyz+=mat3(modelViewMatrix)*vec3(position.x*size,0.,position.y*size*.83);
   }else if(style.y==3.||style.y==12.){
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
 }`,Wv=`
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
   if(mode==14.){
     if(r>=1.)discard;
     float grain=noise(p*8.+v.w);
     float edge=r+.26*(grain-.5);
     float a=clamp(v.z*(1.-smoothstep(.42,1.,edge)),0.,1.);
     gl_FragColor=vec4(dye*(.6+grain)*a,a);return;
   }else if(mode==11.||mode==12.){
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
       // Beyond .29, even a 16x pulse falls below the final .002 alpha
       // cutoff. Leave the visible ring, including its soft edge, intact.
       if(wave>.29&&v.z<=16.)discard;
       amp=(.55*exp(-wave*30.)+.45*(1.-smoothstep(.003,.024,wave)))*(.66+.34*noise(p*8.+v.w));
     }
   }else{
     // Even the lowest noise value leaves the smoke outside its envelope.
     if(mode==4.&&r>=1.13)discard;
     vec2 coord=p*2.8+vec2(v.w,-v.w*.8);
     // Later octaves are nonnegative. Stop after the first when even
     // the smallest possible plume edge already has zero coverage.
     float f=.55*noise(coord);
     if(mode==4.&&r+.72*(f-.5)>.771)discard;
     f+=.32*noise(coord*2.25);
     f+=.13*noise(coord*5.);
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
 }`,nw=Math.PI*2,Ie=n=>Math.min(1,Math.max(0,n));var Xv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},fc=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,dc=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater,pc=n=>n.burst3===!0&&!n.skipFlash&&!n.large&&!n.ram&&!n.reentry&&(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar"||n.kind==="computer"),Co=.044,qv=.615/(.615-2*Co);function kp(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=Math.min(t.trails,s+Math.min(480,e*144)),o=new as;o.setAttribute("position",new ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);function a(Tt,xt){let it=new Dn(new Float32Array(r*xt),xt);return it.setUsage(wn),o.setAttribute(Tt,it),it}let l=a("origin",3),c=a("delta",3),h=a("hue",3),u=a("style",4),f=new Yn(tu(),So*2,So*2);f.magFilter=We,f.minFilter=yn,f.generateMipmaps=!0,f.needsUpdate=!0;let d=new Ze({vertexShader:Hv,fragmentShader:Wv,uniforms:{waterSheet:{value:f},mirrorPass:{value:!1}},transparent:!0,side:Ue,depthTest:!0,depthWrite:!1,blending:Ga,blendSrc:Ha,blendDst:Kr});d.addEventListener("dispose",()=>f.dispose()),d.forceSinglePass=!0;let p=new Be(o,d);p.onBeforeRender=(Tt,xt,it)=>{d.uniforms.mirrorPass.value=!!it.userData.reflection,d.uniformsNeedUpdate=!0},p.frustumCulled=!1,p.renderOrder=12,p.visible=!1,p.name="replay-attack-batch",n.add(p);let S=new Vt,g=new V(0,1,0),m=new V,v=new V,M=new V,x=new V,_=new V,w=new V(.23,.91,.34).normalize(),y=new Set,b=new Set,E=new Set,T=new Map,R=new Map,P=0,I=s,A=1,L=jd(F,M,x,g,t,()=>P<I),B=Up(F,M,x,g,w,t,()=>P<I,pc),U=Pp(F,M,()=>P<I,B,L,t);function F(Tt,xt,it,Y,at,ht,yt=0){if(ht*=i*A,P>=I||ht<.004||Y<=0)return;l.setXYZ(P,xt.x,xt.y,xt.z),Tt===0||Tt===11||Tt>=5&&Tt<=8?c.setXYZ(P,it.x-xt.x,it.y-xt.y,it.z-xt.z):(Tt===3||Tt===12)&&c.setXYZ(P,it.x,it.y,it.z);let D=R.get(at);D||(typeof at=="number"&&R.size<96?(D=new Vt(at),R.set(at,D)):D=S.set(at)),h.setXYZ(P,D.r,D.g,D.b),u.setXYZW(P,Y,Tt,ht,yt),P++}let k=new V,G=new V;function W(){m.normalize(),v.crossVectors(m,g),v.lengthSq()<.001?v.set(1,0,0):v.normalize(),k.crossVectors(v,m).normalize()}let H=Tt=>Tt.kind==="inertial"&&Tt.large&&!Tt.underwater&&!Tt.reentry&&!Tt.ram&&!Tt.skipFlash,J=new Set;function z(Tt,xt,it){let Y=(xt-.04)/.54;if(Y<0||Y>=1)return;let{a:at,i:ht}=Tt,yt=1-Math.exp(-7*Y),D=(1-Y)**1.55,C=Math.min(32,Math.ceil(25*t.density),I-P);if(!(C<1)){F(1,at,null,it*(5+yt*3),16756824,1.35*D*D);for(let q=0;q<C&&P<I;q++){let gt=q*2.39996+ht*1.73,st=.5+.5*Math.sin(7.7*q+ht),lt=it*yt*(1.65+6.9*st);M.set(at.x+lt*Math.cos(gt),at.y+it*(.15+Y*(.84+2.1*(1-st))+.52*yt*Math.sin(2*gt+Y*5)),at.z+lt*Math.sin(gt)),F(4,M,null,it*(.82+yt*(1.9+1.55*(1-st))+Y),q%3?15987175:12832475,.85*D,gt+Y*.64)}Y<.43&&(F(3,at,g,it*(.64+yt*9.5),16775130,.55*(1-Y/.43),ht),x.copy(at),x.y+=it*(2+yt*2),F(5,at,x,it*1.25,16759366,1.18*D))}}function Z(Tt,xt,it,Y){let{curve:at,i:ht,shot:yt}=Tt,D=(yt.pendingImpact?1-Ie((xt-.86)/.14):1-Ie((xt-.68)/.32))*(.92+.08*Math.sin(xt*103+ht));if(F(1,_,null,it*(1.25+D*1.65),16757852,Y?.34:1.27),Y||D<.01||P>=I)return;let C=Math.min(xt,.15)*D;if(at.getPoint(xt-C*.8,G),m.subVectors(G,_),m.lengthSq()<1e-9)return;W(),F(5,_,G,it*1.52,16734231,1.36*D),at.getPoint(xt-C*.44,M),F(0,_,M,it*1.03,16772508,1.65*D);let q=Math.min(I-P,Math.ceil(t.density*12));for(let gt=0;gt<q;gt++){let st=(gt+.5)/q,lt=(xt-C*st)*97+ht;at.getPoint(xt-C*st,x),x.addScaledVector(v,it*.28*st*Math.sin(lt)).addScaledVector(k,it*st*.22*Math.cos(lt*1.65)),F(2,x,null,it*(.93-.59*st)*(.91+.16*Math.cos(lt)),st<.29?16760631:16731665,D*(1-st)*.94,lt*.1+.14)}}let et=new WeakMap,At=Math.min(t.trails*2,24576);function St(Tt,xt,it,Y,at=0){let{curve:ht,shot:yt,i:D}=Tt,q=(yt.kind==="radar"?.4:.46)*(Y?.55:1),gt=I-P;if(gt<2||xt<=0||at>=1)return;let st=Math.ceil((Y?11:30)*t.density),lt=Math.min(gt,st),tt=q/lt,rt=Math.floor(xt/tt),nt;if(lt===st&&lt>=5){let O=et.get(Tt);if(!O&&!at){let pt=1+Math.floor(1/tt);pt<=At&&(At-=pt,O={curve:ht,step:tt,i:D,data:new Float64Array(pt*8)},et.set(Tt,O))}O&&O.curve===ht&&O.step===tt&&O.i===D&&(nt=O.data)}let ct=Math.max(0,rt-lt+1);for(let O=rt;O>=ct&&P<I;O--){let pt=O*tt,Q=(xt-pt)/q+at;if(Q>=1)break;let mt=pt*98+D*1.73,Mt=O*8,It,Ut,Yt,Et;nt&&nt[Mt+7]?(M.set(nt[Mt],nt[Mt+1],nt[Mt+2]),It=nt[Mt+3],Ut=nt[Mt+4],Yt=nt[Mt+5],Et=nt[Mt+6]):(ht.getPoint(pt,M),It=Math.cos(mt*1.7),Ut=.6+.23*Math.sin(mt*1.29),Yt=Math.sin(mt),Et=1+.15*Math.cos(mt),nt&&(nt[Mt]=M.x,nt[Mt+1]=M.y,nt[Mt+2]=M.z,nt[Mt+3]=It,nt[Mt+4]=Ut,nt[Mt+5]=Yt,nt[Mt+6]=Et,nt[Mt+7]=1));let kt=Q*it*(Y?.54:1);M.x+=kt*.22*It,M.y+=kt*Ut,M.z+=kt*.29*Yt;let Qt=(Y?.5:.84)+Q*(Y?.69:1.24);F(4,M,null,it*Qt*Et,O%4?15857663:14280432,(Y?.46:.69)*(1-Q)**1.42*Ie((xt-pt)/tt),mt*.32+Q*.39)}}function Nt(Tt,xt,it,Y,at){let{curve:ht,shot:yt}=Tt;if(!at){let D=Math.min(xt,(yt.kind==="lobbed"?.178:.122)*(Y?.48:1)),C=Math.min(I-P,Y?3:Math.ceil(6*t.density));M.copy(_);for(let q=1;q<=C&&P<I;q++){let gt=q/C;ht.getPoint(xt-D*gt,x),F(0,M,x,it*(Y?.25:.44)*(1-.63*gt),16055039,1.12*(1-.91*gt)),M.copy(x)}return}ht.getPoint(Math.max(0,xt-(Y?.024:.043)),M),F(0,_,M,it*(Y?.39:.75),16774367,1.31),Y||F(5,_,M,it*.75,16753226,.88),St(Tt,xt,it,Y)}function jt(Tt,xt,it,Y){if(P>=I||xt<=.048||xt>=.948+(Y?.63:.42))return;let{a:at,b:ht,i:yt,shot:D}=Tt;if(m.subVectors(ht,at),m.lengthSq()<1e-9||D.skipFlash||D.ram||D.underwater)return;m.normalize();let C=Y?D.hotRay?16767386:14272255:10087167,q=Y?D.hotRay?16774351:15986175:14285311,gt=!!D.timing?.mass&&!D.featured,st=Y?.63:.42;for(let lt=6;lt>=0&&P<I;lt--){let tt=.048+lt*.15,rt=(xt-tt)/st;if(rt<0)continue;if(rt>=1)break;let nt=Ie((rt-.105)/.895),ct=(1-nt*nt*(3-2*nt))*Ie(rt/.055)*(gt?.69:1),O=it*((Y?1.67:1.15)+(Y?5.14:4.46)*Math.sqrt(rt)),pt=-2-(yt+lt)%79;M.lerpVectors(at,ht,tt+.032*rt),F(3,M,m,O,C,1.07*ct,pt),!gt&&t.density>.7&&rt<.78&&P<I&&(x.copy(M).addScaledVector(m,-it*(.42+.68*rt)),F(3,x,m,O*.82,q,.48*ct*Ie((.78-rt)/.24),pt-.6))}}function Lt(Tt,xt,it){let Y=Ie((xt-.04)/.22);if(Y>=1)return;let at=1-Ie((xt-.085)/.175),ht=1-Math.exp(-12*Y);_.copy(Tt.a),F(1,_,null,it*5.8,3181311,at*at*1.54),G.copy(_).addScaledVector(m,it*(1.2+ht*7.4)),F(5,_,G,it*.98,8973311,1.54*at*at),M.copy(_).addScaledVector(m,it*(.55+Y*6)),F(3,M,m,it*(.48+ht*1.2+Y*.88),6545151,at*.97,Tt.i);let yt=Math.min(8,Math.floor((I-P)/2));if(!(yt<3))for(let D of[-1,1]){M.copy(_);for(let C=1;C<=yt;C++){let q=C/yt,gt=Tt.i*7+D*C*4.3+Y*19,st=it*ht*Math.sin(Math.PI*q);x.copy(_).lerp(G,q),x.addScaledVector(k,D*st*(1.12+.69*Math.cos(gt))),x.addScaledVector(v,st*(1.1*Math.sin(gt*1.7)+D*.64)),F(8,M,x,it*.39,3317247,at*1.12),M.copy(x)}}}function _t(Tt,xt,it,Y,at){let ht=xt-.065;if(ht<0||ht>=3*Co||Tt.shot.underwater&&Tt.a.y>0)return;let yt=ht%Co/Co,D=1-Ie(yt*1.26)**2;!D||Tt.curve.getPoint(.025,m).sub(Tt.a).lengthSq()<1e-9||(m.normalize(),_.copy(Tt.a),at||(_.y+=it*.28),M.copy(_).addScaledVector(m,it*(1.3+yt*1.28)),F(1,_,null,it*(at?1.4:2.3),Y,(at?.47:1.27)*D),F(at?6:5,_,M,it*.54,at?9031642:Y,D))}function Ct(Tt,xt,it,Y,at){let{a:ht,curve:yt,i:D,shot:C}=Tt;if(C.reentry||C.kind==="ray"||C.underwater&&ht.y>0||yt.getPoint(.04,m).sub(ht).lengthSq()<1e-9)return;W();let q=Ie((xt-.04)/.27),gt=1-q;if(at){F(3,ht,m,it*(.3+q*3.4),6735572,gt*.35,D);for(let nt=0;nt<12&&P<I;nt++){let ct=nt*2.4+D;M.copy(ht).addScaledVector(m,it*q*(nt*.32+.35)).addScaledVector(v,it*.56*Math.sin(ct)),M.y+=it*(.45*Math.cos(ct)+q*q),F(1,M,null,it*(.26+nt*.044),9031642,.27*gt)}return}if(dc(C)){Lt(Tt,xt,it);return}let st=C.kind==="lobbed"||C.kind==="direct",lt=(1-Ie((xt-.072)/(st?.13:.18)))**2;if(!lt)return;let tt=it*(C.kind==="direct"?.84:st?1:.61);_.copy(ht),_.y+=it*.54;let rt=1-Math.exp(-.45-16*q);if(F(1,_,null,tt*(st?9.2:6),Y,lt*(st?2.32:1.35)),M.copy(_).addScaledVector(m,tt*(st?9.6:5)*rt),F(5,_,M,1.65*tt,Y,1.65*lt),st){G.copy(_).addScaledVector(m,tt*(.8+q*9)),F(3,G,m,tt*(.28+rt*2.7+q*4.2),16766614,.76*lt,D);for(let nt of[-1,1])x.copy(_).addScaledVector(v,nt*tt*(2+rt*4)).addScaledVector(m,tt*.68),F(5,_,x,tt*1.24,16747310,lt*1.24);for(let nt=0;nt<14&&P<I;nt++){let ct=nt*2.4+D;M.copy(_).addScaledVector(m,tt*rt*(3+6*(.5+.5*Math.sin(nt*49)))),M.addScaledVector(v,tt*rt*Math.cos(ct)*3).addScaledVector(k,tt*rt*Math.sin(ct)*2.6),x.copy(_).lerp(M,.18+.63*q),F(5,x,M,tt*(nt%4?.19:.52),nt%3?Y:16767878,lt)}}for(let nt=0;nt<6&&P<I;nt++)M.copy(_).addScaledVector(m,tt*rt*(1.7+nt*.84)),M.addScaledVector(v,(nt%2?-1:1)*tt*(.28+.19*nt)),M.y+=tt*.58*Math.sin(nt*7.5),F(2,M,null,tt*(2.1-nt*.17),Y,lt*.91,D+nt*.72+q)}function K(Tt,xt,it,Y){let at=(xt-.04)/.6;if(at>=1||Y||Tt.shot.kind==="ray"||Tt.shot.reentry||Tt.shot.underwater||dc(Tt.shot))return;let ht=.57*Ie(at*6.8)*(1-at**2),yt=Math.ceil(7*t.density);Tt.curve.getPoint(.04,m).sub(Tt.a),W();for(let D=0;D<yt&&P<I;D++){let C=Tt.i+D*2.39996,q=Math.sqrt(at)*(1+D/yt)*it*2;M.copy(Tt.a).addScaledVector(m,q*(.35+.8*Math.sin(C*4))),M.addScaledVector(v,q*Math.cos(C)),M.x+=q*.38,M.y+=at*it*(1.2+3.6*D/yt),F(4,M,null,it*(1.15+Math.sqrt(at)*2.9),D%2?9474455:6448756,ht,C+at*.9)}}function bt(Tt,xt,it){let Y=np(Tt.shot,Tt.b.y),at=Math.min(I-P,Math.ceil(16*t.density));ip(Y,xt,Tt.i,at,(ht,yt,D,C,q,gt,st)=>{M.set(Tt.b.x+ht*it,Tt.b.y+yt*it,Tt.b.z+D*it),F(Y==="bubbles"?1:4,M,null,C*it*1.24,q,Y==="bubbles"?gt*.48:gt,st)})}let ft=Tt=>(Tt=Ie(Tt),Tt*Tt*(3-2*Tt));function Pt(Tt,xt,it,Y,at){let{a:ht,b:yt,shot:D}=Tt,C=fc(D),q=!!D.timing?.mass&&!D.featured,gt=.085,st=xt-Si;if(st<0){if(at||D.skipFlash||D.underwater||xt<=gt)return;let Q=Ie((xt-gt)/(Si-gt));if(m.subVectors(yt,ht),m.lengthSq()<1e-9)return;W();let mt=ft(Q/.47),Mt=ft((Q-.66)/.34),It=it*(.5+5.5*mt)*(1-.86*Mt),Ut=ft(Q/.65)*(.94-.39*Mt),Yt=C?16760680:13091071;if(F(1,ht,null,it*(.85+4.8*mt-3.45*Mt),Y,Ut),q)return;F(3,ht,m,It,Yt,Ut*.95,Tt.i),F(1,ht,null,it*(.75+1.52*mt-.91*Mt),Yt,Ut*1.12),Q>.28&&F(3,ht,g,It*.81,Y,Ut*.55,Tt.i+.31);let Et=Math.ceil(13*t.density);for(let kt=0;kt<Et&&P<I;kt++){let Qt=kt*2.39996+Tt.i+.46*Q,Ot=Ie((Q-.24*(kt%5)/4)/.75);if(Ot<=0||Ot>=1)continue;let se=it*(1-ft(Ot))*(5.8+1.6*Math.cos(kt*3.7));M.copy(ht).addScaledVector(v,se*Math.cos(Qt)).addScaledVector(k,se*Math.sin(Qt)),M.addScaledVector(m,se*.44*Math.sin(Qt*5.2)),x.copy(M).lerp(ht,.12+.52*Ot),F(5,M,x,it*(.21+.27*Ot),kt%4?Y:Yt,.91*Math.sin(Ot*Math.PI),kt+.3)}return}let lt=Ie(st/(.7-Si)),tt=1-ft(lt/.18),rt=ft((lt-.58)/.42),nt=.79+.21*tt+.085*rt+.026*Math.sin(lt*5*Math.PI)*Math.sin(lt*Math.PI);if(C?F(7,ht,yt,it*(at?1.6:3.12+.91*tt+.24*rt),16721417,(at?.29:1.36)*nt):F(0,ht,yt,it*(at?.78:1.24+.62*tt+.16*rt),Y,(at?.26:1.66)*nt),at||D.skipFlash||D.underwater||P>=I)return;let ct=C?16760930:13878783,O=ft(lt/.14),pt=D.hits>0||D.blast?rt:0;if(F(1,ht,null,it*(C?5.7+3.2*tt:3.5+2.9*tt),Y,.88+.8*tt),F(1,yt,null,it*(3.2+1.2*O+2.1*pt),Y,.7+.38*O+.46*pt),C||F(0,ht,yt,it*(3.25+1.64*tt),Y,.32+.14*tt),!(q||P>=I)&&(F(1,ht,null,it*(C?3.05:2.1),ct,.97+.4*tt),F(1,yt,null,it*(1.62+1.15*pt),ct,.84+.5*pt),jt(Tt,lt*1.74,it,!0),!(P>=I||m.subVectors(yt,ht).lengthSq()<1e-9))){if(W(),tt>0)for(let Q=0;Q<8&&P<I;Q++){let mt=Q*2.4+Tt.i,Mt=it*(.6+3.2*(1-tt));M.copy(ht).addScaledVector(m,it*(1.7+4.2*(1-tt))),M.addScaledVector(v,Mt*Math.cos(mt)).addScaledVector(k,Mt*Math.sin(mt)),x.copy(ht).lerp(M,.28+.55*(1-tt)),F(5,x,M,it*.23,Q%2?Y:ct,tt*.9,Q)}if(!(!D.hits&&!D.blast))for(let Q=0;Q<6&&P<I;Q++){let mt=lt*2.15+Q/6,Mt=mt-Math.floor(mt),It=Q*2.4+Tt.i+Math.floor(mt)*1.7,Ut=it*(.38+Mt*(1.35+1.15*pt));M.copy(yt).addScaledVector(m,-it*Mt*1.55),M.addScaledVector(v,Ut*Math.cos(It)).addScaledVector(k,Ut*Math.sin(It)),x.copy(yt).lerp(M,.33+.45*Mt),F(5,x,M,it*.24,ct,.86*O*Math.sin(Mt*Math.PI),It)}}}let wt=[];function Ft(Tt,xt,it,Y){let{a:at,b:ht,shot:yt}=Tt,D=fc(yt),C=Ie(xt/.328),q=ft(xt/.108),gt=(1-.57*q)*(1-C);A=Y,D?F(7,at,ht,it*(3.36-2.22*q-.8*C),16721417,1.19*gt):F(0,at,ht,it*(1.4-.77*q-.39*C),11241727,1.4525*gt),(!yt.timing?.mass||yt.featured)&&P<I&&xt<.145&&F(1,at,null,it*(D?5.7:3.5)*(1-.78*q),D?16732693:11241727,.86*(1-ft(xt/.145)))}function Gt(Tt,xt,it,Y){let{curve:at,i:ht,shot:yt}=Tt,D=at.entry||0,C=Y?3:Math.ceil(t.density*19),q=Math.min(xt-D,.34);if(q<.001)return;F(1,_,null,it*1.42,8440791,Y?.19:.46);for(let st of[-1,1]){M.copy(_);for(let lt=1;lt<=C&&P<I;lt++){let tt=lt/C,rt=xt-q*tt;at.getPoint(rt,x),m.subVectors(_,x),m.y=0,W();let nt=ht+st*3+rt*126;x.addScaledVector(v,st*it*(.1+tt*.77+.09*Math.cos(nt))),x.y+=it*tt*(.3+.18*Math.cos(nt*2)),F(6,M,x,it*(.18+.39*tt),8635852,(Y?.18:.54)*(1-tt*.94),nt),M.copy(x),!Y&&lt%2&&(x.addScaledVector(v,it*.43*Math.sin(nt)),x.y+=it*tt*(.55+.4*Math.sin(nt)),F(1,x,null,it*(.26+.17*Math.cos(nt)),9557471,.41*(1-tt)))}}let gt=xt-D;if(!Y&&D>0&&gt<.26){at.getPoint(D,G);let st=gt/.26;F(3,G,g,it*(.42+st**.6*4.8),9687521,.66*(1-st),ht);let lt=A;A*=.56,L(G,st*.87,it*.68,ht,!1,.31),A=lt}if(!Y&&(yt.kind==="radar"||yt.kind==="computer"))for(let st of yt.kind==="radar"?hc:uc){let lt=(xt-st)/.16;st<=D||lt<0||lt>=1||(at.getPoint(st,M),F(3,M,g,it*(.48+lt*1.42),9689821,.32*(1-lt),ht))}!Y&&yt.kind==="radar"&&F(3,_,g,it*(.5+2*(xt*4%1)),8837861,.25*(1-xt*4%1),ht)}function ne(Tt,xt,it,Y,at){let{shot:ht,curve:yt}=Tt,D=ht.kind==="radar"||ht.kind==="computer",C=I;for(let q=0;q<3&&P<C;q++){let gt=.085+(xt-.085-q*Co)*qv;if(gt<=.085)break;if(gt>=.7)continue;let st=Zi(gt,ht),lt=ht.underwater&&st>=(yt.entry||0)&&st<=(yt.exit??1),tt=ht.underwater,rt=tt?9887467:Y;if(yt.getPoint(st,_),I=C,F(1,_,null,it*(tt?.72:1.05),rt,at?.29:tt?.68:1.33),I=C-(2-q),!at&&P<I)if(tt)yt.getPoint(st-Math.min(st,lt?.054:D?.035:.029),M),F(6,_,M,it*(lt?.22:.32),rt,.61);else{let nt=I;I=Math.min(nt,P+Math.ceil((nt-P)/(3-q))),Nt(Tt,st,it,!0,D),I=nt}}I=C}function Wt(Tt,xt,it,Y,at){if(xt<=0)return;let{shot:ht,curve:yt,i:D}=Tt;if(yt.getPoint(xt,_),ht.underwater&&xt>=(yt.entry||0)&&xt<=(yt.exit??1)){Gt(Tt,xt,it,at);return}if(ht.underwater){yt.getPoint(Math.max(0,xt-.029),M),F(6,M,_,it*.24,13361384,.78),F(1,_,null,it*.96,12376558,at?.26:.65);return}if(ht.ram||ht.skipFlash){F(1,_,null,it*1.5,15002609,at?.27:.88);return}if(H(ht)){Z(Tt,xt,it,at);return}if(ht.large&&ht.reentry){yt.getPoint(Math.max(0,xt-.008),m).sub(_).normalize();let lt=Ie((xt-.25)*1.5);if(M.copy(_).addScaledVector(m,-it*.96),F(1,M,null,it*(1+3.4*lt),16730140,lt*(at?.28:1.31)),at)return;W();for(let tt of[-1,1])x.copy(M).addScaledVector(m,it*3.42).addScaledVector(v,tt*it*.67),F(5,M,x,it*.42,16739121,lt);return}if(ht.kind==="inertial"){F(1,_,null,it*2.82,16726093,at?.42:1.52),at||F(1,_,null,it*1.1,16766412,1);return}let q=ht.kind==="radar",gt=ht.kind==="computer",st=q||gt;if(F(1,_,null,it*(st?2.24:2.7),Y,at?.27:1.48),!(at||P>=I)){if(dc(ht)){yt.getPoint(Math.max(0,xt-.057),M),F(5,_,M,it*.68,11135999,1.38),jt(Tt,xt,it,!1);return}if(Nt(Tt,xt,it,!1,st),!(!st||P>=I)){if(q&&!ht.pendingImpact&&xt>.36){let lt=(xt-.36)/.64;F(3,Tt.b,g,it*(1.26+6*(1-lt)**2),16741719,.68*Math.sin(Math.PI*lt),D)}for(let lt of q?hc:uc){let tt=(xt-lt)/.16;if(!(tt<-1e-8||tt>1)){yt.getPoint(lt,G),yt.getPoint(lt+.03,m).sub(G),W();for(let rt of[-1,1])M.copy(G).addScaledVector(v,rt*it*(.55+Math.abs(tt))),x.copy(M).addScaledVector(v,rt*it*1.6),F(0,M,x,it*.42,Y,1.1*(1-Math.abs(tt)))}}}}}function re(Tt,xt,it,Y,at,ht,yt){let{b:D,i:C,shot:q}=Tt,gt=1-xt,st=fc(q)&&!Y,lt=!st&&Kd(q.kind,Y),tt=at&&!q.blast&&(q.cue==="shatter"||q.cue==="equipment"),rt=Y?7199487:at?lt?5758207:16746011:13809311,nt=!q.timing||q.timing.mass&&(q.large||!yt)?1-Ie((xt-.09)/.31):e>6?1-Ie((xt-.021)/.069):1-Ie((xt-.034)/.117);if(ht){F(1,D,null,it*(at?2:1.3),rt,.33*gt);return}if(Y){at&&F(1,D,null,it*(3+xt*4),9562879,nt*1.44),F(3,D,g,it*(.41+Math.sqrt(xt)*5.9),7782608,gt*gt*.75,C);return}if(tt){Tt.curve.getPoint(.96,m).sub(D),m.y=0,m.lengthSq()<1e-4&&m.set(0,0,1),m.normalize(),v.crossVectors(m,g).normalize();for(let Q=0;Q<15&&P<I;Q++){let mt=Ie(xt/(.24+.36*(Q*31%17)/17)),Mt=(3+5*(Q%7)/7)*(.63*jl(xt)+.37*mt)*it;M.copy(D).addScaledVector(m,-Mt).addScaledVector(v,Mt*.57*Math.cos(Q*7)),M.y+=it*(.3+(1.5+1.2*Math.sin(Q*11))*jl(xt)-.29*mt*mt),x.copy(D).lerp(M,.24+.66*mt),F(5,x,M,it*(Q%3?.22:.44),lt?8646399:Q%3?16762480:14021887,(1-mt)*1.3)}return}let ct=at&&!Y&&q.kind==="inertial",O=jl(xt);if(ct&&q.large)for(let Q=0;Q<2&&P<I;Q++){let mt=xt-Q*.075;if(mt<0||mt>.85)continue;let Mt=it*((1-Math.exp(-4.2*mt))*22+mt*4);F(3,D,g,Mt,Q?16764061:16743485,(1-mt/.85)**2*(Q?.61:1.08),C+Q),F(3,D,g,Mt*.936,16772044,(1-mt/.85)**3*.42,C+Q)}if(at){let Q=Ie(1-xt/.16);F(1,D,null,it*(5+7*O+xt*2),rt,nt*(1.26+Q*1.26))}if(q.blast||(F(3,D,g,it*(at?O*8+xt*4:.42+Math.sqrt(xt)*7.2),rt,at?.54*Ie(1-xt/.48)**2:.62*gt*gt,C),at&&F(3,D,w,it*(O*5.6+xt*5.1),lt?13565951:16766873,.48*Ie(1-xt/.36)**2,C+.38)),at){let Q=Math.min(Math.ceil((ct?94:lt?83:65)*t.density),Math.floor((I-P)*.65)),mt=it*(ct?q.large?1.59:1.34:1);$d(C,xt*1.058,lt,Y,Q,(Mt,It,Ut,Yt,Et,kt,Qt,Ot,se)=>{M.set(D.x+Mt*mt,D.y+It*mt,D.z+Ut*mt),x.set(D.x+Yt*mt,D.y+Et*mt,D.z+kt*mt),F(5,M,x,it*Qt*(ct?1.25:1),Ot,se*(ct?1.22:1))})}if(at&&!lt&&!st&&xt<.77){let Q=it*(pc(q)?.74:ct?1.28:1);for(let mt=0;mt<8&&P<I;mt++){let Mt=C*1.61+mt*2.39996,It=.5+.5*Math.sin(Mt*4.9),Ut=(xt-mt%4*.023)/(.4+.29*It);if(Ut<=0||Ut>=1)continue;let Yt=1-Math.exp(-7*Ut),Et=Q*Yt,kt=(1.15+2.9*It)*Et;M.set(D.x+kt*Math.cos(Mt),D.y+Et*(.31+Ut*(3.2+4.6*It)),D.z+kt*Math.sin(Mt));let Qt=(1-Ut*Ut)*(1-.38*Ut);F(2,M,null,Q*(1.38+2.59*Yt+.92*Ut)*(1.16-.48*It),Ut>.56?14891788:mt%3?16733971:16756285,Qt*(mt%2?.67:.88),C+mt+Ut*.63)}}let pt=Math.ceil((at?27:14)*t.density);for(let Q=0;Q<pt&&P<I;Q++){let mt=C*1.84+Q*2.39996,Mt=.5+.5*Math.sin(Q*93.1+C),It=at,Ut=.32+.43*Mt;if(It&&xt>=Ut)continue;let Yt=(at?17.2:4.2)*(.41+.85*Mt)*it,Et=(at?8.1:3.4)*it*(.47+.55*Math.cos(Q*4.14+C)),kt=Math.min(xt,It?.022+.034*Mt:.018+.094*Mt),Qt=(It?1.12:6.3)*it,Ot=(se,de)=>{let ge=Yt*(ct?.93*(1-Math.exp(-4.6*de))+.49*de:It?de*(1-.13*de):de*(1-.31*de));se.set(D.x+ge*Math.cos(mt),D.y+Et*de-Qt*de*de,D.z+ge*Math.sin(mt))};Ot(M,xt),Ot(x,Math.max(0,xt-kt)),F(0,M,x,it*(Q%4?.37:.66),Q%4?rt:lt?14024703:16772564,It?1.37*(1-(xt/Ut)**2):gt*1.63)}}function $(Tt,xt,it,Y,at,ht=1/0,yt=0,D=[],C=null,q=0,gt=1){P=0,wt.length=0,J.clear(),y.clear(),b.clear(),E.clear(),T.clear();let st=0,lt=0,tt=!1;for(let ct of Tt)if(ct.shot.timing?.mass){tt=!0;break}if(tt)for(let ct of Tt){let O=ct.time??xt;ct.weight=O<.7?O<.18?6:2:O<.76?ct.shot.hits||ct.shot.blast?14:4:O<.9?3:O<1?1.5:.65,ct.shot.featured&&(ct.weight*=4),lt+=ct.weight}for(let ct of Tt){if((ct.time??xt)<.7){st++;continue}if(ct.shot.pendingImpact)continue;let O=ct.shot.timing?ct:ct.b,pt=T.get(O);(!pt||ct.shot.hits>pt.shot.hits)&&T.set(O,ct)}let rt=(s-Tt.length)/Math.max(1,lt),nt=Math.max(1,Math.floor(s/Math.max(1,st+T.size)));for(let ct of Tt){if(P>=s||!i)break;let{shot:O,a:pt,b:Q,time:mt=xt}=ct;if(mt<.04||mt>=1&&(!Number.isFinite(ht)||at))continue;let Mt=tt?Math.max(1,1+Math.floor(rt*ct.weight)):nt,It=Ie((mt-.7)/.3),Ut=mt<.7?ct.progress??Zi(mt,O):1,Yt=mt<.7?O.underwater&&pt.y<=0:Q.y<0||O.underwater&&Q.y===0,Et=ct.overlap??1,kt=mt>=.7&&Yt?.41:1;A=kt*Et;let Qt=dc(O),Ot=mt<.7&&pc(O),se=Yt?3464447:fc(O)?16732693:Qt?5885951:O.large?16736807:Xv[O.kind]??16749101,de=O.timing?.mass&&!O.large&&!O.featured,ge=O.timing?.mass?it*(de?1.24*(1-.28*yt)*(.7+.3*Et):1.49):it*(O.timing?e<=6?1.4:1.08:(O.large?1.49:1.24)*(Tt.length<=6?1.3:1)),Je=Q,je=O.hits>0||!!O.blast,nn=P;I=Math.min(s,nn+Mt);let Ge=Ot?E:Qt?b:H(O)?J:y;if(!at&&mt<.64&&!O.skipFlash&&O.kind!=="ray"&&(O.timing||!Ge.has(pt))&&Y(pt,9*ge)){Ge.add(pt);let Ee=I;Ot?(I=Ut===0?Ee:Ee-3,_t(ct,mt,ge,se,Yt)):H(O)?(I=Ut===0?Ee:Math.min(Ee-1,nn+Math.floor(Mt*.55)),z(ct,mt,ge)):(I=nn+Math.floor(Mt*.18),(!O.timing||O.timing.mass||O.slot===0&&O.kind==="lobbed")&&K(ct,mt,ge,Yt),I=Ut===0?Ee:Math.min(Ee-1,nn+Math.floor(Mt*.44)),Ct(ct,mt,ge*(O.timing&&!O.timing.mass?O.slot>0?.56:.87:1),se,Yt)),I=Ee}if(mt<.7){O.kind==="ray"?Pt(ct,mt,ge,se,at):Ot?ne(ct,mt,ge,se,at):Wt(ct,Ut,ge,se,at);continue}if(!at&&!O.skipFlash&&!O.pendingImpact&&!O.ram&&!O.underwater&&O.kind==="ray"&&mt<.794&&Y(Je,12*ge)){let Ee=(mt-.7)*1.058/.3;Ee<.328&&wt.push(ct,Ee,ge,A*(O.timing&&e>6?O.timing.mass?1-yt*.5:.48:1))}let ln=O.timing?ct:Je;if(T.get(ln)!==ct||!Y(Je,(O.large?25:12)*ge))continue;T.delete(ln),O.timing&&e>6&&(A*=O.timing.mass?1-yt*.5:.48);let Le=O.timing?(mt-.7)*1.058/.3:It*1.058+(mt>=1?ht:0);if(!at&&!Yt&&!O.skipFlash&&!O.ram&&!O.underwater&&(!O.timing?.mass||O.featured)&&Le<.38&&Mt>=48&&(O.kind==="radar"||O.kind==="computer")){let Ee=I;I=Math.min(Ee,P+Math.min(24,Math.floor(Mt*.16))),St(ct,1,ge,pc(O),Le/.38),I=Ee}if(!at&&Math.abs(Q.y)<.01&&(!je||Yt)&&ct.seaContact!==!1){A=Et*(1-yt*.38),L(Q,Le,ge*(O.timing?.mass?1:.78),ct.i,Yt&&je,1-yt*.7);continue}if(ct.landContact&&!at){let Ee=I;if(je&&(I=Math.min(I,P+Math.floor(Mt*.19))),U.earth(ct,Le,ge*(je?.76:1.09),yt),I=Ee,!je)continue}let Re=ct.landContact&&je&&!at&&!Yt&&!O.blast&&!O.large&&!O.ram&&!O.pendingImpact&&O.cue!=="shatter"&&O.cue!=="equipment"&&(O.kind==="computer"||O.kind==="inertial");if(Re||Np(O,Yt,at))B(ct,Le,ge*(Re?1.13:1));else{if(I=Math.min(s,nn+(tt&&mt>=1?Mt:Math.floor(Mt*.24))),at||bt(ct,Le,ge*.8),O.timing?.mass?A=kt*Et*(1-yt*.66*Ie((It-.065)/.32)):O.timing&&e>6&&(A=1-.66*Ie((It-.065)/.32)),mt>=1)continue;I=Math.min(s,nn+Mt),re(ct,It,ge,Yt,je,at,yt)}if(!at&&!Yt&&!O.skipFlash&&!O.ram&&!O.underwater&&(!O.timing?.mass||O.featured)&&Le<.18&&Mt>=64&&P<I&&Qt){let Ee=I;I=Math.min(Ee,P+Math.min(10,Math.floor(Mt*.1))),jt(ct,1+Le/.44,ge,!1),I=Ee}}I=r;for(let ct=0;ct<wt.length&&P<I;ct+=4)Ft(wt[ct],wt[ct+1],wt[ct+2],wt[ct+3]);if(wt.length=0,!at&&i&&D.length){A=1-yt*.36;let ct=Math.max(1,Math.floor((r-P)/D.length));for(let O of D){if(P>=r)break;I=Math.min(r,P+ct),U.render(O,yt)}}if(C&&!at&&i){I=r,A=1;for(let ct of C){let O=ct.u,pt=O.pass;if(!pt||!ct.visible||ct.frameLoss||!ct.flight||ct.far||P+2>I)continue;let Q=Math.max(0,1-Math.abs(q*.001-pt.at-.07)/.73);if(!Q)continue;let mt=(O.heading||0)*Math.PI/180,Mt=Math.cos(mt),It=Math.sin(mt),Ut=gt*.91,Yt=Math.min(q*.001,.21)*pt.speed*Q;for(let Et of[-1,1])M.copy(ct.p),M.x+=Mt*Et*Ut-It*Ut*.24,M.z+=It*Et*Ut+Mt*Ut*.24,M.y+=Math.sin(ct.bank||0)*Et*Ut,x.copy(M),x.x-=It*Yt,x.z+=Mt*Yt,x.y-=Yt*Math.sin(ct.pitch||0),F(5,M,x,Ut*.062,13888508,.23*Q)}}if(o.instanceCount=P,p.visible=P>0,P)for(let ct of[l,c,h,u])ct.clearUpdateRanges(),ct.addUpdateRange(0,P*ct.itemSize),ct.needsUpdate=!0}return{paint:$,get count(){return P}}}function zp(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",h=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",u=Math.floor(a.x/i),f=Math.floor(a.z/i),d;for(let p=u-1;p<=u+1&&!d;p++)for(let S=f-1;S<=f+1&&!d;S++){let g=e.get(h+p+","+S);g&&o.timing.arrival-g.shot.timing.arrival<=112&&a.distanceToSquared(g.b)<=i*i&&(d=g)}d?r.sharedImpact=d:e.set(h+u+","+f,r)}}function Vp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function Gp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function Hp(n){let t=()=>n;if(n.length<64)return t;let e=new Map,i=[],s=500;for(let r of n){let o=r.shot.timing;if(!o||!Number.isFinite(o.start)||!Number.isFinite(o.arrival)||o.start<0||o.arrival<o.start||o.arrival>36e5||o.arrival-o.start>8e3)return t;let a=Math.floor((o.start-80)/s),l=Math.floor((o.arrival+3069)/s);for(let c=a;c<=l;c++){let h=e.get(c);h||e.set(c,h=[]),h.push(r)}}return r=>e.get(Math.floor(r/s))??i}function Wp(n,t,e,i=1/0){let s=t.filter(m=>m.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(m,v)=>{let M=new Ln({transparent:!0,depthTest:!1,depthWrite:!1,side:Ue,blending:jr}),x=new gi(m,M,r);return x.count=0,x.instanceMatrix.setUsage(wn),x.frustumCulled=!1,x.renderOrder=v,n.add(x),x},a=o(new zr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Ys(1,20,12),9),c=o(new Ys(1,12,8),11),h=new ce,u=new an,f=[5696255,2528767,11270911].map(m=>new Vt(m)),d=[16764800,16751680,16772522].map(m=>new Vt(m)),p=(m,v,M,x,_)=>{m.setMatrixAt(v,h.makeScale(x,x,x).setPosition(M)),m.setColorAt(v,_)},S=s.some(m=>m.shot.timing?.mass),g=new Vt;return(m,v,M,x=!1)=>{let _=1-m;a.material.opacity=_**.55,l.material.opacity=.19*_,c.material.opacity=Math.max(0,1-m*2.7),S&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,y=m;if(!x&&(S||m>0&&m<1))for(let{shot:b,b:E}of s){let T=S&&b.timing?(M-b.timing.arrival)/1058:y;if(b.pendingImpact||!(T>0&&T<1))continue;let R=b.blast.radius*Math.sqrt(Math.min(1,T*1.35)),P=Math.max(e*.012,b.blast.radius*.26)*(1+T);if(v&&!v.intersectsSphere(u.set(E,Math.max(R,P))))continue;let I=b.underwater||b.blast.center.z<0?f:d;if(S){let A=1-T;p(a,w,E,R,g.copy(I[0]).multiplyScalar(A**.55)),p(l,w,E,R,g.copy(I[1]).multiplyScalar(.19*A));let L=Math.max(0,1-T*2.7);p(c,w,E,L?P:0,g.copy(I[2]).multiplyScalar(L))}else p(a,w,E,R,I[0]),p(l,w,E,R,I[1]),p(c,w,E,P,I[2]);if(++w===r)break}for(let b of[a,l,c])b.count=w,b.visible=w>0&&b.material.opacity>0,b.visible&&(b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}function Xp({scene:n,camera:t,controls:e,view:i,viewport:s=i,renderer:r,schedule:o,units:a,shots:l,reflections:c,weather:h,grid:u,strength:f=.7,profile:d=ai.standard}){let p=i.dataset?.directed==="1",S=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),g=new Set(a.filter(j=>j.symbol?.shadow||["shadow","classified"].includes(j.observationLevel)).map(j=>j.id)),m=new Map(a.map(j=>[j.id,new V(j.x,j.z,j.y)])),v=new bn().setFromPoints([...m.values()]),M=({x:j,y:Zt,z:Xt})=>new V(j,Xt,Zt);for(let{blast:j}of l)if(j){let Zt=M(j.center);v.expandByPoint(Zt.clone().addScalar(j.radius)),v.expandByPoint(Zt.clone().subScalar(j.radius))}let x=Math.max(6,v.getSize(new V).length()),_=new Xn;n.add(_);let w=[],y=[],b=[],E=[],T=new Map;function R(j,Zt,Xt){w.push(j.x,j.y,j.z,Zt.x,Zt.y,Zt.z),y.push(Xt.r,Xt.g,Xt.b,Xt.r,Xt.g,Xt.b)}let P=[],I=a;for(let j=0;j<a.length;j++){let Zt=a[j];!Zt.form||Zt.projectileState||!Zt.beforeLayout||Zt.form.layout===Zt.beforeLayout||JSON.stringify(Zt.form.layout)===JSON.stringify(Zt.beforeLayout)||(I===a&&(I=a.slice()),I[j]={...Zt,form:{...Zt.form,layout:Zt.beforeLayout}},P.push(j))}let A=P.length>0,L=0,B=!0,U=0,F=1/0,k=l.some(j=>j.timing?.mass),G=!k&&!p,W=p&&a.some(j=>!g.has(j.id)&&j.status==="sunk"&&j.branch==="navy"&&!Eo(j)&&j.navalKind!=="submarine"&&!j.projectileState),H=oc(_,[],{fadeSunk:G,waterline:W}),J=ac(_,d.puffs),z=[],Z=a.length>50,et=x*(Z?.0085:.013),At=new Map,St=Vp(),Nt=1,jt=1,Lt=0;a.forEach(j=>{let Zt=m.get(j.id),Xt=!j.symbol?.shadow&&!["shadow","classified"].includes(j.observationLevel),zt=j.surface??0;if(!p&&Xt&&!j.projectileState&&Zt.y!==zt){let ie=new V(Zt.x,zt,Zt.z);R(Zt,ie,new Vt(8302525)),v.expandByPoint(ie)}let ee={p:Zt.clone(),origin:Zt,u:j,known:Xt,visible:!1,index:b.length,priority:0};p&&Xt&&(ee.flight=Lp(j,Zt,et,u?.surfaceAt)),b.push(ee),At.set(j.id,ee)});function _t(j){if(p&&u?.waterAt)return u.waterAt(j.x,j.z);if(!u?.length||!u[0]?.length)return!0;let Zt=(ie,xe,N)=>{let X=N(0)<=N(xe)?1:-1,dt=0,ot=xe;for(;ot-dt>1;){let ut=dt+ot>>1;X*N(ut)<X*ie?dt=ut:ot=ut}return Math.abs(N(dt)-ie)<Math.abs(N(ot)-ie)?dt:ot},Xt=Zt(j.z,u.length-1,ie=>u[ie][0].y),zt=Zt(j.x,u[Xt].length-1,ie=>u[Xt][ie].x),ee=u[Xt][zt];return ee.z<=0&&ee.kind!=="land"}let Ct=new Map,K=new Map,bt=()=>p&&i.dataset.chartLocked!=="1"&&(!S?.matches||i.dataset.allowFx==="1"),ft=l.map((j,Zt)=>{let Xt=m.get(j.actorId),zt=j.blast?M(j.blast.center):m.get(j.targetId);if(j.blast&&!j.reentry){let vt=new Vt(16763761),Dt=x*.018;for(let qt of[new V(Dt,0,0),new V(0,Dt,0),new V(0,0,Dt)])R(zt.clone().sub(qt),zt.clone().add(qt),vt)}if(g.has(j.actorId)&&(j={...j,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),j.kind==="computer"&&At.get(j.actorId)?.u.branch==="air"){let vt=-(K.get(j.actorId)??-1);K.set(j.actorId,vt),j={...j,airLaunch:!0,releaseSide:vt}}g.has(j.targetId)&&!j.blast&&(j={...j,pendingImpact:!0});let ee=At.get(j.targetId)?.u,xe=ee?.branch==="navy"&&!ee.projectileState&&ee.navalKind!=="land"&&ee.navalKind!=="air"&&Math.abs(zt.y)<.01,N=p&&!j.pendingImpact&&Eo(ee)&&(!j.blast||Math.abs(zt.y-(u?.surfaceAt?.(zt.x,zt.z)??ee.surface??0))<.03);if(N&&!j.hits&&!j.blast&&!j.ram){let vt=new V(Xt.z-zt.z,0,zt.x-Xt.x);vt.lengthSq()||(vt.x=1);let Dt=Number.isFinite(j.spread)?j.spread:(Zt%2?1:-1)*(.69+Zt*17%11*.04);zt=zt.clone().addScaledVector(vt.normalize(),et*5*Dt);let qt=u?.surfaceAt?.(zt.x,zt.z);Number.isFinite(qt)&&(zt.y=qt),xe=!_t(m.get(j.targetId))&&_t(zt),N=!xe}else if(!j.hits&&!j.blast&&!j.ram&&!j.pendingImpact&&xe){let vt=Number.isFinite(j.spread)?j:zt;if(!Ct.has(vt)){let Dt=new V(Xt.z-zt.z,0,zt.x-Xt.x);Dt.lengthSq()||(Dt.x=1),Ct.set(vt,zt.clone().addScaledVector(Dt.normalize(),x*(Number.isFinite(j.spread)?.095*j.spread:.079)))}zt=Ct.get(vt),xe=_t(zt),p&&!xe&&(N=!0,zt.y=u?.surfaceAt?.(zt.x,zt.z)??zt.y)}else if(xe&&j.underwater&&j.hits&&!j.blast&&!j.pendingImpact){let vt=(ee.heading||0)*Math.PI/180,Dt=new V(Xt.x-zt.x,0,Xt.z-zt.z).normalize(),qt=Dt.x*Math.cos(vt)+Dt.z*Math.sin(vt),Jt=Math.min(et*2.65,et*.67/Math.max(.01,Math.abs(qt)),zt.distanceTo(Xt)*.36);zt=zt.clone().addScaledVector(Dt,Jt)}let X=du(Xt,zt,j),dt=new bn,ot=new V;for(let vt=0;vt<=d.segments;vt++)X.getPoint(vt/d.segments,ot),dt.expandByPoint(ot),E.push(ot.x,ot.y,ot.z);v.union(dt);let ut={curve:X,shot:j,a:Xt,b:zt,i:Zt,seaContact:xe,landContact:N,box:dt.expandByScalar(x*.1)},Ht=At.get(j.actorId)?.flight,Rt=!j.blast&&At.get(j.targetId)?.flight;if((Ht||Rt)&&j.timing){let vt=Ht?Ht(j.timing.start,Xt.clone()):Xt,Dt=Rt?Rt(j.timing.arrival,zt.clone()):zt,qt=j.kind==="ray",Jt=qt?{getPoint:(Kt,he=new V)=>he.lerpVectors(vt,Dt,Kt)}:du(vt,Dt,j);ut.poses={fixed:{a:Xt,b:zt,curve:X},mobile:{a:vt,b:Dt,curve:Jt},launch:Ht,receive:Rt,beam:qt};let le=new bn;for(let Kt=0;Kt<=d.segments;Kt++)Jt.getPoint(Kt/d.segments,ot),le.expandByPoint(ot);qt&&Ht&&le.expandByPoint(Ht(j.timing.arrival,ot)),qt&&Rt&&le.expandByPoint(Rt(j.timing.start,ot)),ut.box.union(le.expandByScalar(x*.1)).expandByScalar(Math.min(2,et*2.5))}return j.large&&(j.pendingImpact||j.reentry)&&T.set(j.reentry?j.actorId:j.targetId,ut),ut});for(let j of b)j.known&&j.u.projectileState&&(j.leg=T.get(j.u.id));let Pt=b.filter(j=>j.leg);k&&zp(ft,et);let wt=Hp(ft),Ft=new Map;for(let{shot:j}of ft)j.timing&&j.hits>0&&!j.pendingImpact&&Ft.set(j.targetId,Math.max(Ft.get(j.targetId)??0,j.timing.arrival));for(let{shot:j}of ft)!j.timing&&j.hits>0&&Ft.has(j.targetId)&&Ft.set(j.targetId,Math.max(Ft.get(j.targetId),1242));let Gt=new Map;if(k){for(let j of a)Number.isFinite(j.replayHitMs)&&Ft.set(j.id,j.replayHitMs);for(let{shot:j}of ft)if(j.timing?.mass&&!j.skipFlash){let{start:Zt,arrival:Xt}=j.timing,zt=j.kind==="ray"?Zt+(Si-.085)*(Xt-Zt)/.615:Zt;Gt.set(j.actorId,Math.max(Gt.get(j.actorId)??0,zt))}for(let j of a)["sunk","destroyed","rebuilding"].includes(j.status)&&Gt.has(j.id)&&Ft.set(j.id,Math.max(Ft.get(j.id)??1242,Gt.get(j.id)))}let ne=Wp(_,ft,x,d.waves);function Wt(j,Zt){let Xt=new Te;return Xt.setAttribute("position",new ae(j,3)),Xt.setAttribute("color",new ae(Zt,3)),Xt}let re=new Li(Wt(w,y),new xi({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));re.renderOrder=5,_.add(re);let $=Math.min(1,Math.max(0,f))/.7,Tt=kp(_,d,ft.length,$),xt=v.getCenter(new V),it=v.getBoundingSphere(new an).radius,Y=ft.length===1&&T.size===1?b.find(j=>j.leg):null,at=new V,ht=new V,yt=!1;function D(){yt=!1}e.addEventListener?.("start",D);function C(){if(!Y||!yt||p||S?.matches)return;let{curve:j,shot:Zt}=Y.leg,Xt=Zi(U,Zt);j.getPoint(Xt,ht);let zt=Zt.reentry?1-Xt*Xt:Xt*(2-Xt),ee=zt*zt*(3-2*zt);ht.y+=x*(Zt.reentry?-.082*Math.sin(Math.PI*Xt):.105*(1-zt));let ie=x*((Zt.reentry?1.26:.91)*(1-ee)+.51*ee);e.target.copy(ht),t.position.copy(ht).addScaledVector(at,ie/Math.min(1,t.aspect)),t.lookAt(ht)}function q(){gt=null,re.material.opacity=.34;let j=new V(.5,.65,1).normalize();if(a.length===2){let X=b[1].origin.clone().sub(b[0].origin);X.y=0,X.lengthSq()>.01&&(X.normalize(),j.set(-X.z,0,X.x),j.z<0&&j.negate(),j.addScaledVector(X,-.32),j.y=.61,j.normalize())}let Zt=new V().crossVectors(t.up,j).normalize(),Xt=new V().crossVectors(j,Zt),zt=Math.tan(t.fov*Math.PI/360),ee=new V,ie=Math.max(1.2,x*(a.length===2?.151:.105)),xe=Math.max(6,it*1.26);function N(X,dt,ot){ee.set(X,dt,ot).sub(xt),xe=Math.max(xe,ee.dot(j)+Math.max((Math.abs(ee.dot(Zt))+ie)/(.89*zt*t.aspect),(Math.abs(ee.dot(Xt))+ie)/(.85*zt)))}for(let X=0;X<w.length;X+=3)N(w[X],w[X+1],w[X+2]);for(let X=0;X<E.length;X+=3)N(E[X],E[X+1],E[X+2]);for(let{origin:X}of b)N(X.x,X.y,X.z);if(l.some(X=>X.blast)&&(xe=Math.max(xe,1.12*it/Math.sin(Math.atan(zt*Math.min(1,t.aspect))))),Nt=xe,e.target.copy(xt),t.position.copy(xt).addScaledVector(j,xe),e.minDistance=.8,e.maxDistance=Math.max(xe*5,200),t.far=Math.max(1e4,xe*12),t.updateProjectionMatrix(),Y){yt=!0;let{a:X,b:dt}=Y.leg;at.set(X.z-dt.z,0,dt.x-X.x),at.z<0&&at.negate(),at.lengthSq()||(at.z=1),at.normalize(),at.y=.88,at.normalize(),C()}e.update(),o()}let gt=null;function st(j){let Zt=b.find(dt=>dt.u.id===j);if(!Zt?.known||!Zt.u.form?.layout?.plan)return;let{p:Xt,u:zt}=Zt;D(),gt=j,re.material.opacity=.06;let ee=et*Math.max(1,zt.form.length),ie=2.1-(zt.heading||0)*Math.PI/180,xe=new V(Math.sin(ie),.68,Math.cos(ie)).normalize(),N=Zt.leg?Zt.leg.shot.reentry?66:23:zt.branch==="army"?4.9:3.65,X=Math.max(1.2,ee*N/Math.min(1,t.aspect*.73));e.target.copy(Xt),zt.branch!=="air"&&(e.target.y+=et*.34),t.position.copy(e.target).addScaledVector(xe,X),e.update(),o()}q();let lt=new V,tt=new V,rt=0,nt=new ce,ct=new ce,O=new an,pt=new dn,Q=new V,mt=[],Mt,It,Ut=[],Yt={point:new V,tile(j){return Q.copy(j).applyMatrix4(ct),Math.floor((1+Q.x)*Mt/112)+4096*Math.floor((1-Q.y)*It/112)}},Et;function kt(j,Zt){return pt.intersectsSphere(O.set(j,Zt))}let Qt=[];if(k)for(let j of P){let Zt=a[j],Xt=Zt.branch==="air"?Gt.get(Zt.id)??568:Ft.get(Zt.id)??1242;Qt.push({i:j,at:Xt})}let Ot=Qt.length?I.slice():null,se=a.map((j,Zt)=>({i:Zt,extent:0,source:null,lod:"far",next:"far"})),de=[],ge=new Array(a.length),Je=Z?Math.min(d.detail,r?.software?7:d.name==="high"?48:26):d.detail,je=Z?Math.min(d.medium,r?.software?a.length<=60?54:48:d.medium):d.medium,nn=p?b.filter(j=>j.known&&!j.leg&&!j.u.projectileState&&(j.flight||vs(j.u.status)||vs(j.u.beforeStatus))):[];for(let j of nn)j.animated=!0;function Ge(j,Zt){for(let Xt of nn){let{u:zt,p:ee,origin:ie}=Xt,xe=Ft.get(zt.id)??1242;if(Xt.frameLoss=null,Xt.pitch=Xt.bank=0,j&&Xt.flight?Xt.flight(zt.status==="destroyed"?Math.min(Lt,xe):Lt,ee,Xt):ee.copy(ie),vs(Lt<xe?zt.beforeStatus:zt.status)){let N=vs(zt.beforeStatus)||Zt?1/0:Math.max(0,(Lt-xe)*.001);Xt.frameLoss=Rp(Xt,N,et,u,_t,j,Xt.pitch,Xt.bank)}}}function ln(){let j=Ot??(L===2?a:I);de.length=0;let Zt=(s.clientHeight||1)*t.projectionMatrix.elements[5]/2,Xt=!1;for(let ie=0;ie<j.length;ie++){let xe=p&&Eo(j[ie])&&vs(j[ie].status)?I[ie]:j[ie],N=!k&&L===1&&xe.branch==="air"?a[ie]:xe,X=se[ie];if(X.next="far",X.source!==N&&(X.source=N,Xt=!0,ge[ie]={...N,lod:"far"}),!N.form||N.symbol?.shadow)continue;let dt=b[ie];if(dt.hidden||dt.frameLoss?.gone)continue;let ot=dt.p,ut=et*Math.max(1,N.form.length??1);kt(ot,ut*3)&&(Q.copy(ot).applyMatrix4(t.matrixWorldInverse),X.extent=2.8*ut*Zt/Math.max(.1,-Q.z),dt.frameLoss?.mode==="fall"&&(X.extent*=1.84),dt.u.pass&&X.extent<d.midPx&&(X.extent=d.midPx),X.extent>=d.midPx&&de.push(X))}de.sort((ie,xe)=>xe.extent-ie.extent);let zt=0,ee=0;for(let ie of de){let xe=ie.source.form.kind==="city";if(zt<Je&&ie.extent>=d.nearPx*(Z?1.92:1)&&(!xe||d.shadow===2)?(ie.next="near",zt++):ee<je&&(!xe||d.shadow>0)&&(ie.next="medium",ee++),zt>=Je&&ee>=je)break}B=!1;for(let ie of se)ie.next!==ie.lod&&(ie.lod=ie.next,Xt=!0),ge[ie.i].lod=ie.lod,b[ie.i].far=ie.lod==="far";Xt&&H.configure(ge,d.shadow,a)}function Le(j,Zt,Xt){let zt=At.get(j);if(!zt?.flight||!bt())return;let ee=zt.u.status==="destroyed"?Ft.get(j)??1242:1/0;return zt.flight(Math.min(Xt,ee),Zt)}function Re(j,Zt,Xt){let zt=j.poses;if(!zt)return;let ee=Xt?zt.mobile:zt.fixed;if(j.a=ee.a,j.b=ee.b,j.curve=ee.curve,Xt&&zt.beam){let ie=Math.min(Zt,j.shot.timing.arrival);zt.launch&&zt.launch(ie,j.a),zt.receive&&zt.receive(ie,j.b)}}function Ee(j,Zt=!0,Xt=1/0){U=j,F=Xt,Lt=Dp(j,Xt);let zt=bt();if(jt=t.position.distanceTo(e.target)/Nt,!p)for(let Rt of b)Rt.priority=Rt.u.id===gt?100:0;for(let Rt of Pt){Rt.leg.poses&&Re(Rt.leg,Lt,zt);let{curve:vt,shot:Dt}=Rt.leg,qt=Dt.timing?lc(Lt,Dt):j,Jt=Zi(qt,Dt);Rt.legTime=qt,Rt.hidden=Dt.reentry?qt>=.7:Jt<=0,vt.getPoint(Jt,lt),gt===Rt.u.id&&(tt.subVectors(lt,Rt.p),t.position.add(tt),e.target.add(tt)),Rt.p.copy(lt),vt.getPoint(Math.min(1,Jt+.002),tt).sub(vt.getPoint(Math.max(0,Jt-.002),lt)),Rt.pitch=Math.atan2(tt.y,Math.hypot(tt.x,tt.z))}C(),t.updateMatrixWorld();let ee=nt;ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ee.equals(ct)||(B=!0,ee.copy(ct)),pt.setFromProjectionMatrix(ct);let ie=!!S?.matches&&i.dataset?.allowFx!=="1",xe=Math.max(0,(j-.7)/.3);ne(ie||!$?0:xe,pt,Lt,ie||!$);let N=Math.min(1,xe/.91),X=j>=.7?2:j>=.32?1:0;if(k)for(let{i:Rt,at:vt}of Qt){let Dt=Lt>=vt?a[Rt]:I[Rt];Ot[Rt]!==Dt&&(Ot[Rt]=Dt,B=!0)}else A&&L!==X&&(L=X,B=!0);nn.length&&Ge(zt,ie),(B||nn.length)&&ln(),H.begin(G?1-N*N*(3-2*N):1),J.begin(d.density);let dt=0;z.length=0;for(let Rt=0;Rt<b.length;Rt++){let vt=b[Rt],{p:Dt,origin:qt,u:Jt,known:le}=vt;if(vt.hidden){vt.visible=!1;continue}!vt.leg&&!vt.animated&&Dt.copy(qt);let Kt=Ft.get(Jt.id),he=Kt===void 0?j<.7:Lt<Kt,Ae=Kt===void 0?N:Math.min(1,Math.max(0,(Lt-Kt)/963)),Me=Ae*Ae*(3-2*Ae),be=le?he?Jt.beforeStatus:Jt.status:void 0,Xe=le&&(he?Jt.beforeFire:Jt.fire),te=et*(p?Jt.branch==="air"?.64:Jt.branch==="army"?.74:1:1),ke=0,pe=!1,Vn=be==="sunk"&&Jt.navalKind==="air",He=0,En=null;if(vt.animated&&(ke=vt.pitch,He=vt.bank),vt.leg)ke=vt.pitch,te*=1.46;else if(be==="destroyed"&&Jt.projectileState){vt.visible=!1;continue}else if(vt.frameLoss)En=vt.frameLoss,ke=En.pitch,He=En.bank,pe=En.gone,$&&En.age<5&&(kt(Dt,et*14)||kt(En.b,et*14))&&z.push(En);else if(be==="destroyed"&&Jt.branch!=="air"||be==="rebuilding")te*=1-Me,pe=Ae>=1,pe&&(te=et);else if(be==="sunk"&&Jt.navalKind==="land")pe=!0;else if(be==="sunk"&&!Vn)pe=Ae>=1||Jt.beforeStatus==="sunk",pe||(Dt.y-=Me*et*5,te*=1-Me*.35,ke=-.9*Me);else if(Vn||be==="destroyed"&&Jt.branch==="air"){let mn=zt&&vt.flight,ye=mn?vt.hit??=Dt.clone():qt;if(mn&&vt.hitSurface===void 0){let we=u?.surfaceAt?.(ye.x,ye.z);vt.hitSurface=Number.isFinite(we)?we:Jt.surface??0}let Fe=mn?vt.hitSurface:Jt.surface??0;He*=1-Me;let vn=(we,Oe)=>{we.copy(ye),we.y+=(Fe-ye.y)*Oe*Oe};if(vn(Dt,Ae),ke=-1.25*Ae,kt(Dt,et*12))for(let we=1;we<=10;we++){let Oe=Ae-we*.054;if(Oe<0)break;vn(lt,Oe),J.puff(lt.x,lt.y,lt.z,et*(.34+we*.055)*(1-(k?Ae:xe)),we%2?3422528:5329753)}Ae>=1&&(pe=!0,ke=0)}else if(Dt.y>=0&&kt(Dt,et*12)){let mn=Number.isFinite(Lt)?Lt*.001:j*6,ye=vt.far?Math.floor(mn*d.farHz)/d.farHz:mn;if(p&&(be==="heavy"||Xe)&&!ie&&$){let Fe=vt.burning??={mode:"burn",start:Dt,i:Rt+17,plane:Jt.branch==="air",size:et*(Z?.64:1),angle:(Jt.heading??0)*Math.PI/180};Fe.age=mn,Fe.fire=!!Xe,Fe.heavy=be==="heavy",z.push(Fe)}else J.damage(Dt,et*(Z?.44:1),ye,be==="heavy",Xe,Jt.branch==="air"?Jt.heading??0:null)}if(p&&pe){vt.visible=!1;continue}if(vt.visible=kt(Dt,et*3*Math.max(1,Jt.form?.length??1)),!vt.visible||((!pe||dt++<d.wrecks)&&H.set(Rt,Dt,te,ke,pe,He,En),p))continue;let $n=Vn||Jt.branch==="air"?"\u589C\u843D":be==="sunk"&&Jt.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";vt.caption=!vt.leg||vt.legTime>=.7||vt.legTime<.085||gt===Jt.id,vt.text=le?Jt.name+"  \xB7  "+(pe?$n:Dt.y===qt.y?Jt.level:(Dt.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(Dt.y).toFixed(1)):Jt.name}H.finish(),H.animate(Number.isFinite(Lt)?Lt*.001:j*6),r?.domElement&&r.domElement.dataset.fieldModels!==String(H.models)&&(r.domElement.dataset.fieldModels=H.models),mt.length=0;function ot(Rt,vt){let Dt=At.get(Rt);Dt?.known&&vt>Dt.priority&&(Dt.priority=vt)}let ut=k&&gt===null&&jt>.56,Ht=ut?Math.min(1,(jt-.56)/.34):0;for(let Rt of wt(Lt)){let vt=Rt.time=Rt.shot.timing?lc(Lt,Rt.shot):U;vt<.04||vt>1.57||vt>=1&&(ie||!Number.isFinite(Xt))||pt.intersectsBox(Rt.box)&&(Rt.poses&&Re(Rt,Lt,zt),!(vt>=.7&&(Rt.shot.pendingImpact||!kt(Rt.b,x*(Rt.shot.large?.68:.18))))&&(vt<.7&&(Rt.progress=Zi(vt,Rt.shot)),!(vt<.7&&Rt.shot.kind!=="ray"&&!kt(Rt.curve.getPoint(Rt.progress,lt),x*.23)&&(vt>=.47||!kt(Rt.a,x*.13)))&&(!p&&vt<.7&&!Rt.shot.skipFlash&&ot(Rt.shot.actorId,vt<.3?5:2),!p&&!Rt.shot.pendingImpact&&vt>=.38&&vt<.88&&ot(Rt.shot.targetId,vt<.7?3:Rt.shot.hits?8:4),!(!Rt.shot.featured&&ut&&vt>=.7&&Rt.sharedImpact&&kt(Rt.sharedImpact.b,0))&&mt.push(Rt))))}if(k&&(Mt=s.clientWidth,It=s.clientHeight,St(mt,Yt,Ht)),Tt.paint(mt,j,et*(Z?.43:1),kt,ie,Xt,Ht,z,zt?nn:null,Lt,et),rt=Bp(j,mt,$,ie,kt),c){let Rt=0;if(!ie&&$)for(let{a:vt,b:Dt,shot:qt,time:Jt}of mt){let le=Jt<.7,Kt=le?qt.kind==="ray"?Math.max(0,1-Math.abs(Jt-Si)*12):Math.max(0,1-Math.max(0,Jt-.08)/.14):Math.max(0,1-(Jt-.7)/(qt.timing?.045:.13));if(!Kt||le&&qt.reentry)continue;let he=le?vt:Dt;if(qt.underwater||Math.abs(he.y)>.02||!kt(he,et*10)||(le?qt.skipFlash:!qt.hits&&!qt.blast||qt.pendingImpact))continue;let Ae=!1;for(let Me=0;Me<Rt;Me++)if(c[Me].x===he.x&&c[Me].y===he.z){c[Me].w=Math.max(c[Me].w,Kt*$),Ae=!0;break}if(!Ae&&(c[Rt++].set(he.x,he.z,et*(le?9:13),Kt*$),Rt>=c.length))break}for(;Rt<c.length;Rt++)c[Rt].w=0}J.finish(),Zt&&o()}function wi(){let j=s.clientWidth,Zt=s.clientHeight;Et??=zl(i,!0);let Xt=Gp(b.length,d.labels,j,Zt,jt);Et.start(j,Zt,h,{x:e.target.x,y:e.target.z},Xt),Ut.length=0;for(let ee of b)!ee.visible||!ee.caption||(lt.copy(ee.p).project(t),!(Math.abs(lt.x)>1||Math.abs(lt.y)>1||Math.abs(lt.z)>1)&&(ee.px=(1+lt.x)*j/2,ee.py=(1-lt.y)*Zt/2,ee.rank=ee.priority*2+1-lt.z,Ut.push(ee)));(b.length>18||gt!==null)&&Ut.sort((ee,ie)=>ie.rank-ee.rank||ee.index-ie.index);let zt=b.length<=8?Math.min(71,Zt*.125):24;for(let ee of Ut){let ie=b.length>18&&jt>.68&&ee.priority<8?ee.u.name:ee.text;Et.caption(ee.px,ee.py,ie,ee.known?ee.u.side:"unknown",zt,gt===ee.u.id)}Et.finish()}function bs(){Ee(U,!1,F)}function Ro(j){let Zt=k&&Number.isFinite(Lt)&&Lt>2300?1+(Lt-2300)*.3/1058:U,Xt=r?.domElement;return k&&r?.software&&Xt?.style?(pu(t,Zt,rt,()=>{let zt=t.projectionMatrix.elements,ee=rt?-zt[8]*s.clientWidth*.5+"px "+zt[9]*s.clientHeight*.5+"px":"";Xt.style.translate!==ee&&(Xt.style.translate=ee)}),j()):pu(t,Zt,rt,j)}function Po(j,Zt){let Xt=At.get(j);return Xt?.visible&&Zt.copy(Xt.p)}function Ji(j,Zt,Xt=Lt){let zt=ft[j];if(!zt||!Number.isFinite(Xt))return;zt.poses&&Re(zt,Xt,bt());let ee=zt.shot.timing?lc(Xt,zt.shot):U;return zt.curve.getPoint(Zi(ee,zt.shot),Zt)}return{paint:Ee,names:wi,home:q,inspect:st,refresh:bs,draw:Ro,modelPosition:Po,airPosition:Le,trackShot:Ji,modelScale:et,lighting:H.lighting,dispose(){e.removeEventListener?.("start",D),J.dispose(),H.dispose(),e.dispose(),Et?.dispose(),_.traverse(j=>{j.geometry?.dispose(),j.material?.dispose(),j.isInstancedMesh&&j.dispose()}),n.remove(_)}}}var mu=new WeakMap;function qp(n,t,e,i,s,r){let o=n&&mu.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(mu.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(mu.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var mc=40,Ms=236,Yp=22,Yv=.055,Zv=n=>Math.max(0,Math.min(n,1));function Jv(n){return n=Zv(n),n*n*(3-2*n)}function jv(n){let t=Jv(n),e=Ms*Math.pow(Yp/Ms,t);return{x:mc*(1-e/Ms)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Zp(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Jp(){let n=[],t=[],e=new Vt;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,h){i(o,a,l,h),i(o,l,c,h)}function r(){let o=new Te;return o.setAttribute("position",new ae(n,3)),o.setAttribute("color",new ae(t,3)),new Be(o,new Ln({vertexColors:!0,side:Ue}))}return{tri:i,quad:s,mesh:r}}function Kv(n){let t=Jp(),e=Zp(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=Ms-r,a=mc*(o/Ms)+Math.sin(2*Math.PI*Math.log(r/Ms)/Math.log(Yp/Ms))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),h=.04+(.06+.095*e())*l,u=e(),f=u<.37?8885164:u<.7?11318728:12634841,d=[],p=(e()-.5)*.08;for(let S=0;S<7;S++){let g=S*2*Math.PI/7,m=l*(.56+.44*e()),v=m*Math.cos(g);d.push([c+v,h+p*v,r+m*Math.sin(g)*.68])}for(let S=0;S<7;S++){let g=d[S],m=d[(S+1)%7],v=[g[0],0,g[2]],M=[m[0],0,m[2]];t.tri([c,h,r],g,m,f),t.quad(g,m,M,v,i[S%3]);let x=[v[0]-.14,0,v[2]+h*.81];t.quad(v,M,[M[0]-.14,0,M[2]+h*.81],x,2568521),S<3&&t.tri(g,m,[m[0]-.02,m[1]+.018,m[2]+.043],14806525)}}return t.mesh()}function $v(){let n=Jp(),t=2371652,e=1186861,i=6186877,s=Zp(1401);function r(c,h,u,f=8,d=t){for(let p=0;p<f;p++){let S=(p-.5)*Math.PI*2/f,g=(p+.5)*Math.PI*2/f,m=[h*Math.cos(S),c,h*Math.sin(S)],v=[h*Math.cos(g),c,h*Math.sin(g)],M=[m[0],c+u,m[2]],x=[v[0],c+u,v[2]];n.quad(m,v,x,M,p%3===0?i:p%3===1?d:e),n.tri([0,c+u,0],M,x,10265523)}}function o(c,h,u,f=t){let d=new V(...c),p=new V(...h),S=p.clone().sub(d).normalize(),m=(Math.abs(S.y)>.95?new V(1,0,0):new V(0,1,0)).cross(S).normalize().multiplyScalar(u),v=S.cross(m).normalize().multiplyScalar(u),M=m;for(let x of[v,m.clone().negate(),v.clone().negate(),m])n.quad(d.clone().add(M).toArray(),d.clone().add(x).toArray(),p.clone().add(x).toArray(),p.clone().add(M).toArray(),f),M=x}function a(c,h,u,f,d){for(let p=0;p<d;p++){let S=(g,m)=>{let v=Math.PI*(.5+g)/2,M=(p+m)/d,x=u+(f-u)*M;return[Math.cos(v)*x,c+M*h,Math.sin(v)*x]};for(let g=0;g<4;g++){let m=S(g,0),v=S(g+1,0);o(m,S(g,1),.076,g<2?e:t),o(m,v,.044),o(m,S(g+1,1),.03),o(v,S(g,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let h=c*2*Math.PI/17,u=Math.cos(h),f=Math.sin(h);o([1.32*u,5.32,1.32*f],[1.32*u,5.42,1.32*f],.061,s()<.77?16765850:e),o([1.78*u,4.7,1.78*f],[1.78*u,4.99,1.78*f],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let h=11.53-c*.49,u=.38+c*.19;o([-u,h,0],[u,h,0],.034);for(let f of[-1,1])o([f*u,h,0],[f*u,h+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,h,u,f]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(p,S)=>{let g=p*Math.PI/7,m=u*S*Math.cos(g),v=u*S*Math.sin(g),M=u*S*S*.35;return[c+f*(.71*M-.47*m-.51*v),h+.5*M+.86*m,.31+.5*M-.32*m+.79*v]};for(let p=0;p<14;p++)n.tri(d(p,.54),d(p+1,.54),d(0,0),t),n.quad(d(p,.54),d(p+1,.54),d(p+1,1),d(p,1),p%3===1?i:t),p%5===0&&o(d(p,1),[c+f*u*.81,h+u*.58,.31+u*.56],.015);o([0,h-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=mc,l}function Qv(n){let t=new Zn(1500,1500);t.rotateX(-Math.PI/2);let e=new Ze({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Gl}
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
    }`}),i=new Be(t,e);return i.position.y=-Yv,i}function tM(n="standard",t=!1){let e=Ql({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new rn(47,16/9,.09,850),r=new es,o={value:0},a=n==="low"||e.software,l=Kv(a?280:n==="high"?720:510),c=$v();r.add(l,c),e.software||r.add(Qv(o));let h=e.software?null:e.getContext(),u,f=new V;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(g){g=Math.max(480,Math.min(Math.floor(g),a?864:n==="high"?1700:1360)),e.setSize(g,Math.round(g*9/16),!1)}function p(g,m){if(u){if(h.clientWaitSync(u,0,0)===h.TIMEOUT_EXPIRED)return null;h.deleteSync(u),u=null}let v=jv(g);return s.position.set(v.x,v.y,v.z),o.value=m,e.render(r,s),h&&i.isConnected&&(u=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0)),f.set(mc,13,0).project(s),{x:(f.x+1)*.5,y:(1-f.y)*.5}}function S(){for(let g of r.children)g.geometry.dispose(),g.material.dispose();u&&h.deleteSync(u),e.dispose(),i.remove(),i.width=i.height=0}return{draw:p,resize:d,dispose:S,canvas:i,software:!!e.software}}function jp(n,t=!1){let e=Ql({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new es,r=new Yr(16773331,2);r.position.set(-5,8,3);let o=new Xr(14085631,6452611,1.7);s.add(r,o);let a=new Gr({vertexColors:!0,flatShading:!0,roughness:.88,side:Ue}),l=new Be(new Te,a),c=new rn,h=new Fi,u=new gn(512,288),f=Array.from({length:4},()=>new De(0,0,1,0)),d=new Ze({uniforms:{flashes:{value:f},glare:{value:1},fineSun:{value:0},refl:{value:u.texture},reflecting:{value:!1},resolution:{value:new Bt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Gl}
${su}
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
  }`,side:Ue}),p=new Be(new Te,d);p.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",p.userData.surface="water",s.add(l,p);let S=gp(s,d,r,o,n),g=Gd(n);a.onBeforeCompile=A=>{for(let L of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])A.uniforms[L]=d.uniforms[L];A.vertexShader=`varying vec3 groundPoint;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),A.fragmentShader=su+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+A.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let m=pp(),v=new V,M=new V,x=ai.standard;s.add(r.target),e.shadowMap.type=ls,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function _(A){x=hp(A),e.software&&(x=cp(x));let L=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==L&&e.setPixelRatio(L),u.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}_();function w(A,L=!0,B=A,U="grid",F=!1){let k=m.get(B,JSON.stringify([x.name,U,L,F]),x.terrainSlots,()=>xp(dp(typeof A=="function"?A():A,x.terrain),L,new Vt,F).map((G,W)=>{let H=new Te;return H.setAttribute("position",new Ye(G.position,3)),H.setIndex(new Ye(G.indices,1)),W===0&&H.setAttribute("color",new Ye(G.colors,3)),H}));for(let[G,W]of[l,p].entries())W.geometry=k[G],W.visible=W.geometry.index.count>0;i.dataset.terrainHits=m.hits}let y=new dn,b=new ce;function E(A){let L=p.geometry;return L.boundingBox||L.computeBoundingBox(),b.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),y.setFromProjectionMatrix(b).intersectsBox(L.boundingBox)}let T=-1/0;function R(A,L=!0,B=!1){let U=L&&x.reflection>0&&(A.isPerspectiveCamera||x.shadow===2)&&A.position.y>0&&p.visible&&E(A);if(d.uniforms.reflecting.value=!!U,r.castShadow){let k=d.uniforms.range.value,G=r.shadow.camera;M.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(k*2).add(r.target.position),Object.assign(G,{left:-k,right:k,top:k,bottom:-k,near:.1,far:4*k}),G.updateProjectionMatrix(),e.shadowMap.needsUpdate=!B}d.uniforms.resolution.value.set(i.width,i.height);let F=d.uniforms.clock.value;if(U&&(!B||F<T||F-T>=.8/x.farHz)){T=F;let k=A.isPerspectiveCamera?c:h;k.copy(A,!1),k.layers.disable(1),k.userData.reflection=!0,k.position.y*=-1,A.getWorldDirection(v),v.y*=-1,k.lookAt(v.add(k.position)),p.visible=!1,e.setRenderTarget(u);try{e.render(s,k)}finally{e.setRenderTarget(null),p.visible=!0}}e.software?e.render(s,A,B):e.render(s,A),r.castShadow&&r.position.copy(M)}function P(){i.style.visibility="hidden",i.style.translate="";for(let A of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[A];g.dispose();for(let A of f)A.w=0;T=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function I(){m.clear(),u.dispose(),g.dispose(),S.dispose(),r.shadow.dispose();for(let A of[l,p])A.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:R,target:u,world:S,stars:g,reflections:f,renderer:e,canvas:i,scene:s,ground:l,ocean:p,terrain:w,configure:_,seaInFrame:E,resetReplay:P,dispose:I}}function Kp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:Xl(n)}function $p(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Qp(n,t,e){let i=n.dataset,s=t?.period??"day",r=t?.time??"",o=String(e.wind),a=e.solar.join(",");i.period!==s&&(i.period=s),i.time!==r&&(i.time=r),i.weather!==e.weather&&(i.weather=e.weather),i.wind!==o&&(i.wind=o),i.solar!==a&&(i.solar=a)}function Bw(n,t=!1,e=!1){let i=jp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:zl(n),h=new Fi(-1,1,1,-1,.1,1e5),u=new V,f=oc(s,[]),d=jh(s),p,S,g,m,v=ai.standard,M=[],x,_=[],w,y=!1,b=-1/0,E=!1,T=!1,R=1,P=up(),I=0,A=0,L=0;function B(W){if(!I){w=requestAnimationFrame(F);return}A+=(1+Math.floor((W+.5-A)/I))*I,L=setTimeout(()=>{L=0,w=requestAnimationFrame(F)},Math.max(1,A-performance.now()-8))}function U(){clearTimeout(L),L=0,cancelAnimationFrame(w),w=0}function F(W){if(I?W+.5<A:!P.due(W)){w=requestAnimationFrame(F);return}k(W,T)}function k(W,H=!1){if(w=0,$p(i,d,g,p,S,h,m,W/1e3,e),f.animate(W*.001),x&&(E||W-b>=1e3/v.farHz)){b=W,x.begin(R,v.puffs);for(let z of _){if(x.full)break;let Z=z.far?Math.floor(W*v.farHz/1e3)/v.farHz:W/1e3;Dd(x,z,Z,R)}x.finish()}i.render(h,!0,H);let J=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==J&&(o.dataset.particles=J),y&&B(W)}function G({weather:W,basis:H,center:J,width:z,height:Z,zoom:et,vertical:At,grid:St,colored:Nt,items:jt,opacity:Lt,submerged:_t,motion:Ct,crt:K,quality:bt,frameRate:ft,terrainSource:Pt,terrainKey:wt,reveal:Ft=1,glint:Gt=!1}){v=i.configure(bt),g=Kp(W),d.configure(g,v.weather),p=J,S=Math.hypot(z,Z)/(et*H.k*H.down)/2,m=i.world.set(g,J,S,e?0:K,Ct,v.name),Qp(o,g,m);let ne=Gt&&!e&&Ct&&!_t&&v.name!=="low"&&m.cover<.7&&(m.night<.8||m.weather==="full-moon");l.material.uniforms.fineSun.value=Number(ne),f.lighting(g?.period,m.cover,m,g),s.fog.density=0,St&&i.terrain(St,Nt,wt==null?St:Pt,wt),a.scale.y=At,a.material.transparent=Lt<1,a.material.opacity=Lt,l.material.transparent=Lt<1||_t,l.material.opacity=Lt,l.material.uniforms.tint.value=_t?.38:Nt?1:.55,l.material.uniforms.alpha.value=Lt*(_t?.54:1);let{c:Wt,s:re,k:$,down:Tt,up:xt}=H;(o.width!==Math.floor(z*r.getPixelRatio())||o.height!==Math.floor(Z*r.getPixelRatio()))&&r.setSize(z,Z,!1),h.right=z/(2*et*$),h.left=-h.right,h.top=Z/(2*et*$),h.bottom=-h.top,h.position.set(J.x+re*xt*5e4,Tt*5e4,J.y+Wt*xt*5e4),h.lookAt(J.x,0,J.y),h.updateProjectionMatrix(),h.updateMatrixWorld(),jt&&(M=jt);let{visible:it,detailed:Y,medium:at,wrecks:ht,culled:yt}=fp(M,{basis:H,center:J,width:z,height:Z,vertical:At,zoom:et},v);if(Ft<.42)for(let tt of it)tt.form=null,tt.lod="far";if(c?.start(z,Z,W,J,v.labels),c&&Ft>.8)for(let tt of it)c.caption(z/2+tt.px,Z/2+tt.py,tt.name,tt.side,Math.min(Z*.26,Math.max(14,tt.extent*.68+6)));c?.finish(),f.configure(it,v.shadow,M),f.begin(),_=[],b=-1/0,it.forEach((tt,rt)=>{u.set(tt.x,tt.worldY,tt.y),f.set(rt,u,tt.size*(tt.form?.kind?Math.min(1,.52+Ft*.55):1),tt.flood?.18:0,tt.wreck),!tt.wreck&&(tt.heavy||tt.fire)&&_.push({...tt,point:u.clone()})}),f.finish(),E=_.some(tt=>!tt.far);let D=_.reduce((tt,rt)=>tt+(rt.form?.ship&&!rt.far&&rt.extent>=16?(rt.heavy?16:10)+(rt.fire?25:0):(rt.heavy?5:0)+(rt.fire?9:0)),0);if(R=Math.max(.01,Math.min(v.density,(v.puffs-_.length*2)/Math.max(1,D))),!x&&_.length){let tt=new Xn;tt.userData.chartDamage=!0,s.add(tt),x=ac(tt,r.software?v.puffs:e?ai.standard.puffs:ai.high.puffs)}Object.assign(o.dataset,{fieldModels:f.models,units:M.length,visibleUnits:it.length,detailed:Y,medium:at,culled:yt,wrecks:ht,smoke:_.filter(tt=>tt.heavy).length,fires:_.filter(tt=>tt.fire).length,flooding:it.filter(tt=>tt.flood).length});let C=tt=>tt==="aurora"||tt==="thunderstorm";T=!f.moving&&!C(g?.base)&&!g?.fronts?.some(tt=>C(tt.weather))&&(!_.length||r.software&&"incident"),y=Ct&&(!r.software&&l.visible||f.moving||_.length>0||d.active()||r.software&&(m.weather!=="clear"||g?.fronts?.length>0)),U();let gt=document.timeline?.currentTime??performance.now(),st=!e&&Ct&&T===!0&&!d.active()&&!_.length&&!g?.fronts?.length&&m.weather==="clear";st&&(y=(!r.software||ne&&o.width*o.height<=21e5)&&l.visible&&i.seaInFrame(h)),I=st&&y&&(r.software||ft==="auto")?1e3/(r.software?12:18):0,A=gt;let lt=String(y?I?Math.round(1e3/I):"live":"rest");o.dataset.seaRate!==lt&&(o.dataset.seaRate=lt),P.reset(ft,gt),k(gt)}return{update:G,suspend:U,dispose(){c?.dispose(),d.dispose(),y=!1,U(),f.dispose(),x?.dispose(),i.dispose()}}}function kw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return qp(c,n,o,a,jp,h=>eM(h,n,t,e,i,s,r,o,l))}function eM(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:h,canvas:u}=n,f=n.configure(a),d=Kp(r),p=t.dataset?.directed==="1";typeof e=="function"&&(e=e(f.terrain)),n.terrain(e,!0,e,"grid",p);let S=i.length>50;function g(J,z){let Z=h.software?S?47e4:74e4:f.name==="high"?35e5:f.name==="low"?11e5:21e5;return Math.min(devicePixelRatio,f.dpr,Math.sqrt(Z/Math.max(1,J*z)))}let m=new rn(42,1,.1,1e5);m.userData.directed=p;let v=new nc(m,u),M=J=>J==="aurora"||J==="thunderstorm";n.ground.userData.fixedLight=p&&h.software&&!d?.fronts?.length&&!M(d?.base)&&d?.base!=="typhoon";let x=h.software&&!M(d?.base)&&!d?.fronts?.some(J=>M(J.weather))?s.some(J=>J.timing?.mass)?"replay":"duel":!1,_=jh(c);_.configure(d,f.weather);let w=new Zr(1e3,100,5806509,4884377);w.visible=!1,w.position.set(i[0].x,.05,i[0].y),c.add(w);let y=matchMedia("(prefers-reduced-motion: reduce)"),b,E,T=!1,R=!1,P=!1,I=0,A,L,B;function U(){!E&&!T&&(E=requestAnimationFrame(F))}function F(){if(E=0,T)return;let J={x:v.target.x,y:v.target.z},z=m.position.distanceTo(v.target),Z=!y.matches;(!A||J.x!==L.x||J.y!==L.y||z!==B||A.motion!==Z)&&(A&&!d?.fronts?.length&&A.motion===Z&&A.weather!=="typhoon"?n.world.move(J,z,A,o,Z,f.name):(A=n.world.set(d,J,z,o,Z,f.name),Qp(u,d,A),b?.lighting(d?.period,A.cover,A,d)),B=z,L=J),(R||!P)&&(b?.refresh(),R=!1,P=!0),$p(n,_,d,J,z,m,A,u.episodeTime??I*6),b.draw(()=>n.render(m,i.length<=f.medium,p?!1:x)),p||b.names(),u.style.visibility&&(u.style.visibility="");let et=String(_.count+(h.weatherCount??0));u.dataset.particles!==et&&(u.dataset.particles=et)}function k(){R=!0,U()}function G(){if(T)return;let J=t.clientWidth||1,z=t.clientHeight||1;if(J===W.clientWidth&&z===W.clientHeight)return;W.clientWidth=J,W.clientHeight=z;let Z=g(J,z);h.getPixelRatio()!==Z&&h.setPixelRatio(Z),h.setSize(J,z,!1),m.aspect=J/z,m.updateProjectionMatrix(),k()}let W={clientWidth:0,clientHeight:0};G();let H=new ResizeObserver(G);H.observe(t),v.addEventListener("change",k);try{b=Xp({scene:c,camera:m,controls:v,view:t,viewport:W,renderer:h,schedule:U,units:i,shots:s,grid:e,profile:f,strength:l,weather:r,reflections:h.software?null:n.reflections})}catch(J){throw H.disconnect(),cancelAnimationFrame(E),v.dispose(),_.dispose(),c.remove(w),w.dispose(),J}return{...b,camera:m,controls:v,paint(J,z){T||(I=J+(J>=1&&Number.isFinite(z)?z/6:0),R=!1,b.paint(J,!p,z),p&&(E&&cancelAnimationFrame(E),P=!0,F()))},grid(){w.visible=!w.visible,U()},dispose(){T=!0,H.disconnect(),cancelAnimationFrame(E),v.removeEventListener("change",k),c.remove(w),w.dispose(),_.dispose(),b.dispose()}}}export{Bw as chart,tM as makePassage,A_ as makePlates,kw as play,jp as stage};
