/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yu=0,Wc=1,Zu=2;var os=1,Ju=2,Ys=3,Oi=0,pn=1,Fe=2,as=0,Zs=1,Yr=2,Xc=3,qc=4,Fa=5;var ls=100,ju=101,Ku=102,$u=103,Qu=104,tf=200,Oa=201,ef=202,nf=203,Yc=204,Zr=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,ff=214,$o=0,Qo=1,ta=2,Us=3,ea=4,na=5,ia=6,sa=7,Ba=0,df=1,pf=2,ti=0,Zc=1,Jc=2,jc=3,Kc=4,$c=5,Qc=6,th=7;var eh=300,cs=301,Js=302,ka=303,za=304,Ri=1e3,Kn=1001,ra=1002,sn=1003,mf=1004;var Jr=1005;var We=1006,Va=1007;var mn=1008;var vn=1009,nh=1010,ih=1011,js=1012,Ga=1013,Yn=1014,Un=1015,Zn=1016,Ha=1017,Wa=1018,hs=1020,sh=35902,rh=35899,oh=1021,ah=1022,Jn=1023,di=1026,xi=1027,Bi=1028,Xa=1029,ki=1030,qa=1031;var Ya=1033,jr=33776,Kr=33777,$r=33778,Qr=33779,Za=35840,Ja=35841,ja=35842,Ka=35843,$a=36196,Qa=37492,tl=37496,el=37488,nl=37489,to=37490,il=37491,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,yl=36494,vl=36495,Ml=36283,bl=36284,eo=36285,Sl=36286;var pr=2300,oa=2301,jo=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var gf=3200;var no=0,xf=1,_i="",An="srgb",mr="srgb-linear",gr="linear",Pe="srgb";var Ko=7680;var _f=519,yf=512,vf=513,Mf=514,lh=515,bf=516,Sf=517,ch=518,hh=519,wf=35044,Fn=35048;var uh="300 es",Nn=2e3,Fs=2001;function Wp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=xr("canvas");return n.style.display="block",n}var uu={},Os=null;function fh(...n){let t="THREE."+n.shift();Os?Os("log",t,...n):console.log(t,...n)}function Af(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=Af(n);let t="THREE."+n.shift();if(Os)Os("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=Af(n);let t="THREE."+n.shift();if(Os)Os("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cr(...n){let t=n.join(" ");t in uu||(uu[t]=!0,le(...n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cf={[$o]:$o,[ta]:ia,[ea]:ea,[Us]:na,[Qo]:Qo,[ia]:ta,[sa]:sa,[na]:Us},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,hr=Math.PI/180,Bs=180/Math.PI;function us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function dh(n,t){return(n%t+t)%t}function qp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yp(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function Zp(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function Jp(n,t=1){return t-Math.abs(dh(n,t*2)-t)}function jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qp(n,t){return n+Math.random()*(t-n)}function tm(n){return n*(.5-Math.random())}function em(n){n!==void 0&&(fu=n);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(n){return n*hr}function im(n){return n*Bs}function sm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function om(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Pf(n,t){if(t.constructor===Float32Array)return n;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yi={DEG2RAD:hr,RAD2DEG:Bs,generateUUID:us,clamp:xe,euclideanModulo:dh,mapLinear:qp,inverseLerp:Yp,lerp:ur,damp:Zp,pingpong:Jp,smoothstep:jp,smootherstep:Kp,randInt:$p,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:ph,setQuaternionFromProperEuler:om,normalize:Pf,denormalize:Rf},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],S=r[o+3];if(f!==S||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*S;m<0&&(u=-u,d=-d,g=-g,S=-S,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);p=Math.sin(p*v)/M,a=Math.sin(a*v)/M,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+S*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+S*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new V,du=new an,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],S=s[0],m=s[3],p=s[6],v=s[1],M=s[4],x=s[7],y=s[2],w=s[5],_=s[8];return r[0]=o*S+a*v+l*y,r[3]=o*m+a*M+l*w,r[6]=o*p+a*x+l*_,r[1]=c*S+h*v+f*y,r[4]=c*m+h*M+f*w,r[7]=c*p+h*x+f*_,r[2]=u*S+d*v+g*y,r[5]=u*m+d*M+g*w,r[8]=u*p+d*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=f*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new de,pu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var Me=am();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=xr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var cm=0,fc=new V,_n=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=We,o=mn,a=Jn,l=vn,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=us(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=eh;_n.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,y=(p+1)/2,w=(h+u)/4,_=(f+S)/4,b=(g+m)/4;return M>x&&M>y?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=_/i):x>y?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=b/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-S)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends la{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_r=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,S,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,S=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-S*c,e[9]=-a*l,e[2]=S-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,S=c*f;e[0]=u+S*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=S+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,S=c*f;e[0]=u-S*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=S-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,S=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+S,e[1]=l*f,e[5]=S*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=S-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-S*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+S,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=S*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Si.crossVectors(i,wn),Si.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Si.crossVectors(i,wn)),Si.normalize(),To.crossVectors(wn,Si),s[0]=Si.x,s[4]=To.x,s[8]=wn.x,s[1]=Si.y,s[5]=To.y,s[9]=wn.y,s[2]=Si.z,s[6]=To.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],S=i[6],m=i[10],p=i[14],v=i[3],M=i[7],x=i[11],y=i[15],w=s[0],_=s[4],b=s[8],E=s[12],T=s[1],C=s[5],P=s[9],D=s[13],A=s[2],L=s[6],O=s[10],I=s[14],H=s[3],U=s[7],z=s[11],G=s[15];return r[0]=o*w+a*T+l*A+c*H,r[4]=o*_+a*C+l*L+c*U,r[8]=o*b+a*P+l*O+c*z,r[12]=o*E+a*D+l*I+c*G,r[1]=h*w+f*T+u*A+d*H,r[5]=h*_+f*C+u*L+d*U,r[9]=h*b+f*P+u*O+d*z,r[13]=h*E+f*D+u*I+d*G,r[2]=g*w+S*T+m*A+p*H,r[6]=g*_+S*C+m*L+p*U,r[10]=g*b+S*P+m*O+p*z,r[14]=g*E+S*D+m*I+p*G,r[3]=v*w+M*T+x*A+y*H,r[7]=v*_+M*C+x*L+y*U,r[11]=v*b+M*P+x*O+y*z,r[15]=v*E+M*D+x*I+y*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],S=t[7],m=t[11],p=t[15],v=l*d-c*u,M=a*d-c*f,x=a*u-l*f,y=o*d-c*h,w=o*u-l*h,_=o*f-a*h;return e*(S*v-m*M+p*x)-i*(g*v-m*y+p*w)+s*(g*M-S*y+p*_)-r*(g*x-S*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],S=t[13],m=t[14],p=t[15],v=e*a-i*o,M=e*l-s*o,x=e*c-r*o,y=i*l-s*a,w=i*c-r*a,_=s*c-r*l,b=h*S-f*g,E=h*m-u*g,T=h*p-d*g,C=f*m-u*S,P=f*p-d*S,D=u*p-d*m,A=v*D-M*P+x*C+y*T-w*E+_*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=(a*D-l*P+c*C)*L,t[1]=(s*P-i*D-r*C)*L,t[2]=(S*_-m*w+p*y)*L,t[3]=(u*w-f*_-d*y)*L,t[4]=(l*T-o*D-c*E)*L,t[5]=(e*D-s*T+r*E)*L,t[6]=(m*x-g*_-p*M)*L,t[7]=(h*_-u*x+d*M)*L,t[8]=(o*P-a*T+c*b)*L,t[9]=(i*T-e*P-r*b)*L,t[10]=(g*w-S*x+p*v)*L,t[11]=(f*x-h*w-d*v)*L,t[12]=(a*E-o*C-l*b)*L,t[13]=(e*C-i*E+s*b)*L,t[14]=(S*M-g*y-m*v)*L,t[15]=(h*y-f*M+u*v)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,S=o*h,m=o*f,p=a*f,v=l*c,M=l*h,x=l*f,y=i.x,w=i.y,_=i.z;return s[0]=(1-(S+p))*y,s[1]=(d+x)*y,s[2]=(g-M)*y,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*_,s[9]=(m-v)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kn.copy(this);let c=1/o,h=1/a,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Fs)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Nn)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Fs)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ms=new V,kn=new fe,hm=new V(0,0,0),um=new V(1,1,1),Si=new V,To=new V,wn=new V,gu=new fe,xu=new an,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,_u=new V,bs=new an,ai=new fe,Ao=new V,er=new V,dm=new V,pm=new an,yu=new V(1,0,0),vu=new V(0,1,0),Mu=new V(0,0,1),bu={type:"added"},mm={type:"removed"},Ss={type:"childadded",child:null},dc={type:"childremoved",child:null},Ze=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new $n,i=new an,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new de}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(er,Ao,this.up):ai.lookAt(Ao,er,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new V(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,i),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=dh(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Me.workingToColorSpace(un.copy(this),t),Math.round(xe(un.r*255,0,255))*65536+Math.round(xe(un.g*255,0,255))*256+Math.round(xe(un.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=An){Me.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Eo);let i=ur(wi.h,Eo.h,e),s=ur(wi.s,Eo.s,e),r=ur(wi.l,Eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new zt;zt.NAMES=If;var vr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qi=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new V,li=new V,mc=new V,ci=new V,ws=new V,Ts=new V,Su=new V,gc=new V,xc=new V,_c=new V,yc=new De,vc=new De,Mc=new De,Ci=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),li.subVectors(i,e),mc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(li),l=zn.dot(mc),c=li.dot(li),h=li.dot(mc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ts.subVectors(r,i),gc.subVectors(t,i);let l=ws.dot(gc),c=Ts.dot(gc);if(l<=0&&c<=0)return e.copy(i);xc.subVectors(t,s);let h=ws.dot(xc),f=Ts.dot(xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ws,o);_c.subVectors(t,r);let d=ws.dot(_c),g=Ts.dot(_c);if(g>=0&&d<=g)return e.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ts,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Su.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Su,a);let p=1/(m+S+u);return o=S*p,a=u*p,e.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Ro.subVectors(this.max,nr),As.subVectors(t.a,nr),Es.subVectors(t.b,nr),Cs.subVectors(t.c,nr),Ti.subVectors(Es,As),Ai.subVectors(Cs,Es),Zi.subVectors(As,Cs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Zi.z,Zi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Zi.z,0,-Zi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Zi.y,Zi.x,0];return!bc(e,As,Es,Cs,Ro)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,As,Es,Cs,Ro))?!1:(Po.crossVectors(Ti,Ai),e=[Po.x,Po.y,Po.z],bc(e,As,Es,Cs,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new V,new V,new V,new V,new V,new V,new V,new V],Vn=new V,Co=new Cn,As=new V,Es=new V,Cs=new V,Ti=new V,Ai=new V,Zi=new V,nr=new V,Ro=new V,Po=new V,Ji=new V;function bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ji.fromArray(n,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new V,Io=new It,xm=0,qe=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var Mr=class extends qe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var br=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},_m=new Cn,ir=new V,Sc=new V,rn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Sc)),this.expandByPoint(ir.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,Dn=new fe,wc=new Ze,Rs=new V,Tn=new Cn,sr=new Cn,en=new V,Se=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wp(t)?Sr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Tn.min,sr.min),Tn.expandByPoint(en),en.addVectors(Tn.max,sr.max),Tn.expandByPoint(en)):(Tn.expandByPoint(sr.min),Tn.expandByPoint(sr.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),en.add(Rs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new V,l[E]=new V;let h=new V,f=new V,u=new V,d=new It,g=new It,S=new It,m=new V,p=new V;function v(E,T,C){c[E]=c[T]=c[C]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),S.fromBufferAttribute(r,C),f.sub(h),u.sub(h),g.sub(d),S.sub(d);let P=1/(g.x*S.y-S.x*g.y);isFinite(P)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(P),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(P),a[E].add(m),a[T].add(m),a[C].add(m),l[E].add(p),l[T].add(p),l[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let C=M[E],P=C.start,D=C.count;for(let A=P,L=P+D;A<L;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new V,y=new V,w=new V,_=new V;function b(E){w.fromBufferAttribute(s,E),_.copy(w);let T=a[E];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(_,T);let P=y.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,P)}for(let E=0,T=i.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),S=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new qe(u,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new V,vm=new V,Mm=new de,En=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tc.subVectors(i,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Qn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zr,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new En().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new It().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new V,Ac=new V,Lo=new V,Do=new V,ts=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let S=1/h;f*=S,u*=S,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(Lo,u),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,S=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,M=i.z-o.z,x=Math.abs(l),y=Math.abs(c),w=Math.abs(h),_,b,E,T,C,P,D,A,L,O,I,H;if(x>=y&&x>=w?(E=l,P=f,L=g,H=p,l>=0?(_=c,b=h,T=u,C=d,D=S,A=m,O=v,I=M):(_=h,b=c,T=d,C=u,D=m,A=S,O=M,I=v)):y>=w?(E=c,P=u,L=S,H=v,c>=0?(_=h,b=l,T=d,C=f,D=m,A=g,O=M,I=p):(_=l,b=h,T=f,C=d,D=g,A=m,O=p,I=M)):(E=h,P=d,L=m,H=M,h>=0?(_=l,b=c,T=f,C=u,D=g,A=S,O=p,I=v):(_=c,b=l,T=u,C=f,D=S,A=g,O=v,I=p)),E===0)return null;let U=_/E,z=b/E,G=1/E,W=T-U*P,Z=C-z*P,B=D-U*L,j=A-z*L,nt=O-U*H,ft=I-z*H,ut=nt*j-ft*B,Pt=W*ft-Z*nt,Zt=B*Z-j*W;if(s){if(ut<0||Pt<0||Zt<0)return null}else if((ut<0||Pt<0||Zt<0)&&(ut>0||Pt>0||Zt>0))return null;let yt=ut+Pt+Zt;if(yt===0)return null;let Rt=G*(ut*P+Pt*L+Zt*H);return(yt>0?Rt<0:Rt>0)?null:this.at(Rt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new fe,ji=new ts,No=new rn,Tu=new V,Uo=new V,Fo=new V,Oo=new V,Ec=new V,Bo=new V,Au=new V,ko=new V,Oe=class extends Ze{constructor(t=new Se,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,t),o?Bo.addScaledVector(Ec,h):Bo.addScaledVector(Ec.sub(e),h))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(No.containsPoint(ji.origin)===!1&&(ji.intersectSphere(No,Tu)===null||ji.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=M;x<y;x+=3){let w=a.getX(x),_=a.getX(x+1),b=a.getX(x+2);s=zo(this,p,t,i,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=zo(this,o,t,i,c,h,f,v,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=M;x<y;x+=3){let w=x,_=x+1,b=x+2;s=zo(this,p,t,i,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let v=m,M=m+1,x=m+2;s=zo(this,o,t,i,c,h,f,v,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sm(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:n}}function zo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Uo),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Oo);let h=Sm(n,t,e,i,Uo,Fo,Oo,Au);if(h){let f=new V;Ci.getBarycoord(Au,Uo,Fo,Oo,f),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,f,new It)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,f,new It)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};Ci.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=f}return h}var Wn=class extends _n{constructor(t=null,e=1,i=1,s,r,o,a,l,c=sn,h=sn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new fe,Eu=new fe,Vo=[],Cu=new Cn,wm=new fe,rr=new Oe,or=new rn,pi=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),Cu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),or.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Eu.multiplyMatrices(i,Ps),rr.matrixWorld=Eu,rr.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let l=Vo[o];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,Bi,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new rn,Tm=new It(.5,.5),Go=new V,yn=class{constructor(t=new En,e=new En,i=new En,s=new En,r=new En,o=new En){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Nn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],S=r[9],m=r[10],p=r[11],v=r[12],M=r[13],x=r[14],y=r[15];if(s[0].setComponents(c-o,d-h,p-g,y-v).normalize(),s[1].setComponents(c+o,d+h,p+g,y+v).normalize(),s[2].setComponents(c+a,d+f,p+S,y+M).normalize(),s[3].setComponents(c-a,d-f,p-S,y-M).normalize(),i)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,p-m,y-x).normalize();else if(s[4].setComponents(c-l,d-u,p-m,y-x).normalize(),e===Nn)s[5].setComponents(c+l,d+u,p+m,y+x).normalize();else if(e===Fs)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Tm.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new fe,ha=class n{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new yn),i[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var mi=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new V,fa=new V,Pu=new fe,ar=new ts,Ho=new rn,Cc=new V,Iu=new V,da=class extends Ze{constructor(t=new Se,e=new mi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ua.distanceTo(fa);t.setAttribute("lineDistance",new ce(i,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Pu.copy(s).invert(),ar.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let S=d,m=g-1;S<m;S+=c){let p=h.getX(S),v=h.getX(S+1),M=Wo(this,t,ar,l,p,v,S);M&&e.push(M)}if(this.isLineLoop){let S=h.getX(g-1),m=h.getX(d),p=Wo(this,t,ar,l,S,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let S=d,m=g-1;S<m;S+=c){let p=Wo(this,t,ar,l,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=Wo(this,t,ar,l,g-1,d,g-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,fa,Cc,Iu)>i)return;Cc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:Iu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Lu=new V,Du=new V,Pi=class extends da{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new ce(i,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends _n{constructor(t=[],e=cs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gi=class extends _n{constructor(t,e,i=Yn,s,r,o,a=sn,l=sn,c,h=di,f=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends gi{constructor(t,e=Yn,i=cs,s,r,o=sn,a=sn,l,c=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vs=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function g(S,m,p,v,M,x,y,w,_,b,E){let T=x/_,C=y/b,P=x/2,D=y/2,A=w/2,L=_+1,O=b+1,I=0,H=0,U=new V;for(let z=0;z<O;z++){let G=z*C-D;for(let W=0;W<L;W++){let Z=W*T-P;U[S]=Z*v,U[m]=G*M,U[p]=A,c.push(U.x,U.y,U.z),U[S]=0,U[m]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),f.push(W/_),f.push(1-z/b),I+=1}}for(let z=0;z<b;z++)for(let G=0;G<_;G++){let W=u+G+L*z,Z=u+G+L*(z+1),B=u+(G+1)+L*(z+1),j=u+(G+1)+L*z;l.push(W,Z,j),l.push(Z,B,j),H+=6}a.addGroup(d,H,E),d+=H,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var pa=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new V,x=new V,y=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],x),d(e[w+2],y),l(M,x,y,v)}function l(v,M,x,y){let w=y+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let E=v.clone().lerp(x,b/w),T=M.clone().lerp(x,b/w),C=w-b;for(let P=0;P<=C;P++)P===0&&b===w?_[b][P]=E:_[b][P]=E.clone().lerp(T,P/C)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let T=Math.floor(E/2);E%2===0?(u(_[b][T+1]),u(_[b+1][T]),u(_[b][T])):(u(_[b][T+1]),u(_[b+1][T+1]),u(_[b+1][T]))}}function c(v){let M=new V;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(v),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let x=m(v)/2/Math.PI+.5,y=p(v)/Math.PI+.5;o.push(x,1-y)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],x=o[v+2],y=o[v+4],w=Math.max(M,x,y),_=Math.min(M,x,y);w>.9&&_<.1&&(M<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),y<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){let v=new V,M=new V,x=new V,y=new V,w=new It,_=new It,b=new It;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),y.copy(v).add(M).add(x).divideScalar(3);let C=m(y);S(w,T+0,v,C),S(_,T+2,M,C),S(b,T+4,x,C)}}function S(v,M,x,y){y<0&&v.x===1&&(o[M]=v.x-1),x.x===0&&x.z===0&&(o[M]=y/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gs=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ma=class extends Gs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nu=new V,Uu=new V,Rc=new gh,Pc=new gh,Ic=new gh,ga=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),Rc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,S,m),Pc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,S,m),Ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Rc.calc(l),Pc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Am(n,t){let e=1-n;return e*e*t}function Em(n,t){return 2*(1-n)*n*t}function Cm(n,t){return n*n*t}function fr(n,t,e,i){return Am(n,t)+Em(n,e)+Cm(n,i)}function Rm(n,t){let e=1-n;return e*e*e*t}function Pm(n,t){let e=1-n;return 3*e*e*n*t}function Im(n,t){return 3*(1-n)*n*n*t}function Lm(n,t){return n*n*n*t}function dr(n,t,e,i,s){return Rm(n,t)+Pm(n,e)+Im(n,i)+Lm(n,s)}var Cr=class extends Pn{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Pn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rr=class extends Pn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Pn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},es=class extends Pn{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Pn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,l.x,c.x,h.x,f.x),Fu(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:ga,CubicBezierCurve:Cr,CubicBezierCurve3:xa,EllipseCurve:Gs,LineCurve:Rr,LineCurve3:_a,QuadraticBezierCurve:es,QuadraticBezierCurve3:ya,SplineCurve:Pr}),va=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ir=class extends va{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Rr(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new es(this.currentPoint.clone(),new It(t,e),new It(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Cr(this.currentPoint.clone(),new It(t,e),new It(i,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Gs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ns=class extends Ir{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}};function Dm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Lf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Bm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Lr(r,o,e,a,l,c,0),o}function Lf(n,t,e,i,s){let r;if(s===Jm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ou(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ou(o/i|0,n[o],n[o+1],r);return r&&Hs(r,r.next)&&(Nr(r),r=r.next),r}function is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hs(e,e.next)||ke(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Lr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Hm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Um(n,i,s,r):Nm(n)){t.push(l.i,n.i,c.i),Nr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Fm(is(n),t),Lr(n,t,e,i,s,r,2)):o===2&&Om(n,t,e,i,s,r):Lr(is(n),t,e,i,s,r,1);break}}}function Nm(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&lr(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Um(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),S=Math.max(a,l,c),m=Math.max(h,f,u),p=Bc(d,g,t,e,i),v=Bc(S,m,t,e,i),M=n.prevZ,x=n.nextZ;for(;M&&M.z>=p&&x&&x.z<=v;){if(M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lr(a,h,l,f,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&lr(a,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&lr(a,h,l,f,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&lr(a,h,l,f,c,u,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Fm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Hs(i,s)&&Nf(i,e,e.next,s)&&Dr(i,s)&&Dr(s,i)&&(t.push(i.i,e.i,s.i),Nr(e),Nr(e.next),e=n=s),e=e.next}while(e!==n);return is(e)}function Om(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qm(o,a)){let l=Uf(o,a);o=is(o,o.next),l=is(l,l.next),Lr(o,t,e,i,s,r,0),Lr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Lf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(km);for(let r=0;r<s.length;r++)e=zm(s[r],e);return e}function km(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function zm(n,t){let e=Vm(n,t);if(!e)return t;let i=Uf(e,n);return is(i,i.next),is(e,e.next)}function Vm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Hs(n,e))return e;do{if(Hs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Df(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Dr(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Gm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Gm(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Hm(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Xm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Df(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function lr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Df(n,t,e,i,s,r,o,a)}function qm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ym(n,t)&&(Dr(n,t)&&Dr(t,n)&&Zm(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Hs(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hs(n,t){return n.x===t.x&&n.y===t.y}function Nf(n,t,e,i){let s=qo(ke(n,t,e)),r=qo(ke(n,t,i)),o=qo(ke(e,i,n)),a=qo(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Xo(n,e,t)||r===0&&Xo(n,i,t)||o===0&&Xo(e,n,i)||a===0&&Xo(e,t,i))}function Xo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qo(n){return n>0?1:n<0?-1:0}function Ym(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Dr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function Zm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Uf(n,t){let e=kc(n.i,n.x,n.y),i=kc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ou(n,t,e,i){let s=kc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var zc=class{static triangulate(t,e,i=2){return Dm(t,e,i)}},$i=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bu(t),ku(i,t);let o=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ku(i,e[l]);let a=zc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ur=class n extends Se{constructor(t=new ns([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jm,M,x=!1,y,w,_,b;if(p){M=p.getSpacedPoints(h),x=!0,u=!1;let lt=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,lt),w=new V,_=new V,b=new V}u||(m=0,d=0,g=0,S=0);let E=a.extractPoints(c),T=E.shape,C=E.holes;if(!$i.isClockWise(T)){T=T.reverse();for(let lt=0,At=C.length;lt<At;lt++){let Ct=C[lt];$i.isClockWise(Ct)&&(C[lt]=Ct.reverse())}}function D(lt){let Ct=10000000000000001e-36,dt=lt[0];for(let wt=1;wt<=lt.length;wt++){let kt=wt%lt.length,Lt=lt[kt],ee=Lt.x-dt.x,se=Lt.y-dt.y,re=ee*ee+se*se,k=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(dt.x),Math.abs(dt.y)),gt=Ct*k*k;if(re<=gt){lt.splice(kt,1),wt--;continue}dt=Lt}}D(T),C.forEach(D);let A=C.length,L=T;for(let lt=0;lt<A;lt++){let At=C[lt];T=T.concat(At)}function O(lt,At,Ct){return At||ue("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(At,Ct)}let I=T.length;function H(lt,At,Ct){let dt,wt,kt,Lt=lt.x-At.x,ee=lt.y-At.y,se=Ct.x-lt.x,re=Ct.y-lt.y,k=Lt*Lt+ee*ee,gt=Lt*re-ee*se;if(Math.abs(gt)>Number.EPSILON){let it=Math.sqrt(k),Mt=Math.sqrt(se*se+re*re),$=At.x-ee/it,Et=At.y+Lt/it,rt=Ct.x-re/Mt,at=Ct.y+se/Mt,F=((rt-$)*re-(at-Et)*se)/(Lt*re-ee*se);dt=$+Lt*F-lt.x,wt=Et+ee*F-lt.y;let R=dt*dt+wt*wt;if(R<=2)return new It(dt,wt);kt=Math.sqrt(R/2)}else{let it=!1;Lt>Number.EPSILON?se>Number.EPSILON&&(it=!0):Lt<-Number.EPSILON?se<-Number.EPSILON&&(it=!0):Math.sign(ee)===Math.sign(re)&&(it=!0),it?(dt=-ee,wt=Lt,kt=Math.sqrt(k)):(dt=Lt,wt=ee,kt=Math.sqrt(k/2))}return new It(dt/kt,wt/kt)}let U=[];for(let lt=0,At=L.length,Ct=At-1,dt=lt+1;lt<At;lt++,Ct++,dt++)Ct===At&&(Ct=0),dt===At&&(dt=0),U[lt]=H(L[lt],L[Ct],L[dt]);let z=[],G,W=U.concat();for(let lt=0,At=A;lt<At;lt++){let Ct=C[lt];G=[];for(let dt=0,wt=Ct.length,kt=wt-1,Lt=dt+1;dt<wt;dt++,kt++,Lt++)kt===wt&&(kt=0),Lt===wt&&(Lt=0),G[dt]=H(Ct[dt],Ct[kt],Ct[Lt]);z.push(G),W=W.concat(G)}let Z;if(m===0)Z=$i.triangulateShape(L,C);else{let lt=[],At=[];for(let Ct=0;Ct<m;Ct++){let dt=Ct/m,wt=d*Math.cos(dt*Math.PI/2),kt=g*Math.sin(dt*Math.PI/2)+S;for(let Lt=0,ee=L.length;Lt<ee;Lt++){let se=O(L[Lt],U[Lt],kt);Pt(se.x,se.y,-wt),dt===0&&lt.push(se)}for(let Lt=0,ee=A;Lt<ee;Lt++){let se=C[Lt];G=z[Lt];let re=[];for(let k=0,gt=se.length;k<gt;k++){let it=O(se[k],G[k],kt);Pt(it.x,it.y,-wt),dt===0&&re.push(it)}dt===0&&At.push(re)}}Z=$i.triangulateShape(lt,At)}let B=Z.length,j=g+S;for(let lt=0;lt<I;lt++){let At=u?O(T[lt],W[lt],j):T[lt];x?(_.copy(y.normals[0]).multiplyScalar(At.x),w.copy(y.binormals[0]).multiplyScalar(At.y),b.copy(M[0]).add(_).add(w),Pt(b.x,b.y,b.z)):Pt(At.x,At.y,0)}for(let lt=1;lt<=h;lt++)for(let At=0;At<I;At++){let Ct=u?O(T[At],W[At],j):T[At];x?(_.copy(y.normals[lt]).multiplyScalar(Ct.x),w.copy(y.binormals[lt]).multiplyScalar(Ct.y),b.copy(M[lt]).add(_).add(w),Pt(b.x,b.y,b.z)):Pt(Ct.x,Ct.y,f/h*lt)}for(let lt=m-1;lt>=0;lt--){let At=lt/m,Ct=d*Math.cos(At*Math.PI/2),dt=g*Math.sin(At*Math.PI/2)+S;for(let wt=0,kt=L.length;wt<kt;wt++){let Lt=O(L[wt],U[wt],dt);Pt(Lt.x,Lt.y,f+Ct)}for(let wt=0,kt=C.length;wt<kt;wt++){let Lt=C[wt];G=z[wt];for(let ee=0,se=Lt.length;ee<se;ee++){let re=O(Lt[ee],G[ee],dt);x?Pt(re.x,re.y+M[h-1].y,M[h-1].x+Ct):Pt(re.x,re.y,f+Ct)}}}nt(),ft();function nt(){let lt=s.length/3;if(u){let At=0,Ct=I*At;for(let dt=0;dt<B;dt++){let wt=Z[dt];Zt(wt[2]+Ct,wt[1]+Ct,wt[0]+Ct)}At=h+m*2,Ct=I*At;for(let dt=0;dt<B;dt++){let wt=Z[dt];Zt(wt[0]+Ct,wt[1]+Ct,wt[2]+Ct)}}else{for(let At=0;At<B;At++){let Ct=Z[At];Zt(Ct[2],Ct[1],Ct[0])}for(let At=0;At<B;At++){let Ct=Z[At];Zt(Ct[0]+I*h,Ct[1]+I*h,Ct[2]+I*h)}}i.addGroup(lt,s.length/3-lt,0)}function ft(){let lt=s.length/3,At=0;ut(L,At),At+=L.length;for(let Ct=0,dt=C.length;Ct<dt;Ct++){let wt=C[Ct];ut(wt,At),At+=wt.length}i.addGroup(lt,s.length/3-lt,1)}function ut(lt,At){let Ct=lt.length;for(;--Ct>=0;){let dt=Ct,wt=Ct-1;wt<0&&(wt=lt.length-1);for(let kt=0,Lt=h+m*2;kt<Lt;kt++){let ee=I*kt,se=I*(kt+1),re=At+dt+ee,k=At+wt+ee,gt=At+wt+se,it=At+dt+se;yt(re,k,gt,it)}}}function Pt(lt,At,Ct){l.push(lt),l.push(At),l.push(Ct)}function Zt(lt,At,Ct){Rt(lt),Rt(At),Rt(Ct);let dt=s.length/3,wt=v.generateTopUV(i,s,dt-3,dt-2,dt-1);Bt(wt[0]),Bt(wt[1]),Bt(wt[2])}function yt(lt,At,Ct,dt){Rt(lt),Rt(At),Rt(dt),Rt(At),Rt(Ct),Rt(dt);let wt=s.length/3,kt=v.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Bt(kt[0]),Bt(kt[1]),Bt(kt[3]),Bt(kt[1]),Bt(kt[2]),Bt(kt[3])}function Rt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Bt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Km(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},jm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,l),new It(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-f),new It(u,1-g),new It(S,1-p)]:[new It(a,1-l),new It(h,1-f),new It(d,1-g),new It(m,1-p)]}};function Km(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class n extends pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qn=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let M=0;M<c;M++){let x=M*f-r;g.push(x,-v,0),S.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,x=v+c*(p+1),y=v+1+c*(p+1),w=v+1+c*p;d.push(M,x,w),d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Or=class n extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new V,g=new It;for(let S=0;S<=s;S++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let S=0;S<s;S++){let m=S*(i+1);for(let p=0;p<i;p++){let v=p+m,M=v,x=v+i+1,y=v+i+2,w=v+1;a.push(M,x,w),a.push(x,y,w)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ws=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,u=new V,d=[],g=[],S=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,x=o+M*a,y=t*Math.cos(x),w=Math.sqrt(t*t-y*y),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;f.x=-w*Math.cos(T),f.y=y,f.z=w*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),m.push(E+_,1-M),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=h[p][v+1],x=h[p][v],y=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(M,x,w),(p!==i-1||l<Math.PI)&&d.push(x,y,w)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Br=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new V,d=new V,g=new V;for(let S=0;S<=i;S++){let m=o+S/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let p=(s+1)*S+m-1,v=(s+1)*(S-1)+m-1,M=(s+1)*(S-1)+m,x=(s+1)*S+m;l.push(p,v,x),l.push(v,M,x)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zu(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=fs(n[e]);for(let s in i)t[s]=i[s]}return t}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $m(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Ff={clone:fs,merge:fn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new It().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ba=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ii=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-i;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*i-e;break;case Fc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),S=g*g,m=S*g,p=-u*m+2*u*S-u*g,v=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*S+.5*g,x=d*m-d*S;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+v*o[c+y]+M*o[l+y]+x*o[f+y];return r}},Ta=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Aa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Ii{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],p=d*u+g*2,v=f[p],M=f[p+1],x=t*u+g*2,y=h[x],w=h[x+1],_=n0(i,e,v,y,s);r[g]=Of(_,S,M,w,m)}return r}};function Of(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function e0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function n0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yo(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yo(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let S=e[f+g];if(S!==e[u+g]||S!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=oa;var Li=class extends In{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=pr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="number";var Pa=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},zr=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends In{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=pr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new La,Da=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new fe,Hu=new V,Wu=new V,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new V,Jo=new an,jn=new V,Hr=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zo,Jo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new V,Xu=new It,qu=new It,nn=class extends Hr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ni=class extends Hr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Na{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rs=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,Xs=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let l=new nn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new nn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ua=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",i0=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",s0="[^"+_h.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",yh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],Gc=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Gc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var qs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Xr=class extends Pi{constructor(t=10,e=10,i=4473924,s=8947848){i=new zt(i),s=new zt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let S=u===r?i:s;S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3}let h=new Se;h.setAttribute("position",new ce(l,3)),h.setAttribute("color",new ce(c,3));let f=new mi({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var qr=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vh(n,t,e,i){let s=u0(i);switch(e){case oh:return n*t;case Bi:return n*t/s.components*s.byteLength;case Xa:return n*t/s.components*s.byteLength;case ki:return n*t*2/s.components*s.byteLength;case qa:return n*t*2/s.components*s.byteLength;case ah:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Ya:return n*t*4/s.components*s.byteLength;case jr:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $r:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Ka:return Math.max(n,16)*Math.max(t,8)/4;case Za:case ja:return Math.max(n,8)*Math.max(t,8)/2;case $a:case Qa:case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case to:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case yl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ml:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eo:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(n){switch(n){case vn:case nh:return{byteLength:1,components:1};case js:case ih:case Zn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Yn:case Ga:case Un:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function od(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],S=f[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,f[u]=S)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let S=f[d];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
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
}`,_e={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:G0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rg,envmap_vertex:J0,fog_vertex:j0,fog_pars_vertex:K0,fog_fragment:$0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:$g,skinbase_vertex:Qg,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:o1,transmission_fragment:a1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:x1,cube_frag:_1,depth_vert:y1,depth_frag:v1,distance_vert:M1,distance_frag:b1,equirect_vert:S1,equirect_frag:w1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:E1,meshbasic_frag:C1,meshlambert_vert:R1,meshlambert_frag:P1,meshmatcap_vert:I1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:k1,meshtoon_frag:z1,points_vert:V1,points_frag:G1,shadow_vert:H1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1},Yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ni={basic:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:fn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:fn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:fn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:fn([Yt.points,Yt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:fn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:fn([Yt.common,Yt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:fn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:fn([Yt.sprite,Yt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:fn([Yt.common,Yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:fn([Yt.lights,Yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var wl={r:0,b:0,g:0},Y1=new fe,ad=new de;ad.set(-1,0,0,0,1,0,0,0,1);function Z1(n,t,e,i,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let x=v.backgroundBlurriness>0;M=t.get(M,x)}return M}function g(v){let M=!1,x=d(v);x===null?m(o,a):x&&x.isColor&&(m(x,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,M){let x=d(M);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new Vs(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:fs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new qn(2,2),new Ye({name:"BackgroundMaterial",uniforms:fs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(wl,xh(n)),e.buffers.color.setClear(wl.r,wl.g,wl.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:S,dispose:p}}function J1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,P,D,A,L){let O=!1,I=f(C,A,D,P);r!==I&&(r=I,c(r.object)),O=d(C,A,D,L),O&&g(C,A,D,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(C,P,D,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,P,D,A){let L=A.wireframe===!0,O=i[P.id];O===void 0&&(O={},i[P.id]=O);let I=C.isInstancedMesh===!0?C.id:0,H=O[I];H===void 0&&(H={},O[I]=H);let U=H[D.id];U===void 0&&(U={},H[D.id]=U);let z=U[L];return z===void 0&&(z=u(l()),U[L]=z),z}function u(C){let P=[],D=[],A=[];for(let L=0;L<e;L++)P[L]=0,D[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:A,object:C,attributes:{},index:null}}function d(C,P,D,A){let L=r.attributes,O=P.attributes,I=0,H=D.getAttributes();for(let U in H)if(H[U].location>=0){let G=L[U],W=O[U];if(W===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),G===void 0||G.attribute!==W||W&&G.data!==W.data)return!0;I++}return r.attributesNum!==I||r.index!==A}function g(C,P,D,A){let L={},O=P.attributes,I=0,H=D.getAttributes();for(let U in H)if(H[U].location>=0){let G=O[U];G===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let W={};W.attribute=G,G&&G.data&&(W.data=G.data),L[U]=W,I++}r.attributes=L,r.attributesNum=I,r.index=A}function S(){let C=r.newAttributes;for(let P=0,D=C.length;P<D;P++)C[P]=0}function m(C){p(C,0)}function p(C,P){let D=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;D[C]=1,A[C]===0&&(n.enableVertexAttribArray(C),A[C]=1),L[C]!==P&&(n.vertexAttribDivisor(C,P),L[C]=P)}function v(){let C=r.newAttributes,P=r.enabledAttributes;for(let D=0,A=P.length;D<A;D++)P[D]!==C[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function M(C,P,D,A,L,O,I){I===!0?n.vertexAttribIPointer(C,P,D,L,O):n.vertexAttribPointer(C,P,D,A,L,O)}function x(C,P,D,A){S();let L=A.attributes,O=D.getAttributes(),I=P.defaultAttributeValues;for(let H in O){let U=O[H];if(U.location>=0){let z=L[H];if(z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let G=z.normalized,W=z.itemSize,Z=t.get(z);if(Z===void 0)continue;let B=Z.buffer,j=Z.type,nt=Z.bytesPerElement,ft=j===n.INT||j===n.UNSIGNED_INT||z.gpuType===Ga;if(z.isInterleavedBufferAttribute){let ut=z.data,Pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Zt=z.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let yt=0;yt<U.locationSize;yt++)p(U.location+yt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let yt=0;yt<U.locationSize;yt++)m(U.location+yt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let yt=0;yt<U.locationSize;yt++)M(U.location+yt,W/U.locationSize,j,G,Pt*nt,(Zt+W/U.locationSize*yt)*nt,ft)}else{if(z.isInstancedBufferAttribute){for(let ut=0;ut<U.locationSize;ut++)p(U.location+ut,z.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ut=0;ut<U.locationSize;ut++)m(U.location+ut);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ut=0;ut<U.locationSize;ut++)M(U.location+ut,W/U.locationSize,j,G,W*nt,W/U.locationSize*ut*nt,ft)}}else if(I!==void 0){let G=I[H];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(U.location,G);break;case 3:n.vertexAttrib3fv(U.location,G);break;case 4:n.vertexAttrib4fv(U.location,G);break;default:n.vertexAttrib1fv(U.location,G)}}}}v()}function y(){E();for(let C in i){let P=i[C];for(let D in P){let A=P[D];for(let L in A){let O=A[L];for(let I in O)h(O[I].object),delete O[I];delete A[L]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let D in P){let A=P[D];for(let L in A){let O=A[L];for(let I in O)h(O[I].object),delete O[I];delete A[L]}}delete i[C.id]}function _(C){for(let P in i){let D=i[P];for(let A in D){let L=D[A];if(L[C.id]===void 0)continue;let O=L[C.id];for(let I in O)h(O[I].object),delete O[I];delete L[C.id]}}}function b(C){for(let P in i){let D=i[P],A=C.isInstancedMesh===!0?C.id:0,L=D[A];if(L!==void 0){for(let O in L){let I=L[O];for(let H in I)h(I[H].object),delete I[H];delete L[O]}delete D[A],Object.keys(D).length===0&&delete i[P]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function j1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vn&&_!==Un&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,maxSamples:y,samples:w}}function $1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new En,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,x=p.clippingState||null;l.value=x,x=h(g,u,M,d);for(let y=0;y!==M;++y)x[y]=e[y];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=d+S*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==S;++M,x+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var ro=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:as});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===mn&&(e.minFilter=We),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},kf=256,Q1=3,tx=20,ld=256,cd=16,ex=3,nx=new V,ix=new zt,Al=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Oe(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(ix));let m=new Xs(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,ph(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Js?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),i=Math.log2(t)-Q1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cs||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=rx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ex)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function zf(n,t,e){return new ro(n,{minFilter:mn,generateMipmaps:t,type:Zn,colorSpace:mr,depthBuffer:e})}function oo(n,t,e){return new Ye({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:pn,blending:as,depthTest:!1,depthWrite:!1})}function sx(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function rx(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function ox(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Vf(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gf(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ax(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ka||d===za)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new ro(g.height);return S.fromEquirectangularTexture(n,u),t.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===ka||d===za,S=d===cs||d===Js;if(g||S){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Al(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new Al(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===ka?u.mapping=cs:d===za&&(u.mapping=Js),u}function l(u){let d=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function lx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)t.update(S[m],n.ARRAY_BUFFER)}function f(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=S!==null?S.array.length:m.array.length/3-1,M=m.count>=65535?Sr:br,x=new M(Math.ceil(v/3)*6,1),y=x.array;if(S!==null){let _=S.array;p=S.version;for(let b=0,E=0;b<v;b+=3){let T=_[b+0],C=_[b+1],P=_[b+2];y[E++]=T,y[E++]=C,y[E++]=C,y[E++]=P,y[E++]=P,y[E++]=T}}else{p=m.version;for(let _=0,b=0;_<v;_+=3){let E=_+0,T=_+1,C=_+2;y[b++]=E,y[b++]=T,y[b++]=T,y[b++]=C,y[b++]=C,y[b++]=E}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function u(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function hx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let S=0;for(let m=0;m<d;m++)S+=u[m];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ux(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),S===!0&&(M=3);let x=a.attributes.position.count*M,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*y*4*f),_=new _r(w,x,y,f);_.type=Un,_.needsUpdate=!0;let b=M*4;for(let T=0;T<f;T++){let C=m[T],P=p[T],D=v[T],A=x*y*4*T;for(let L=0;L<C.count;L++){let O=L*b;d===!0&&(s.fromBufferAttribute(C,L),w[A+O+0]=s.x,w[A+O+1]=s.y,w[A+O+2]=s.z,w[A+O+3]=0),g===!0&&(s.fromBufferAttribute(P,L),w[A+O+4]=s.x,w[A+O+5]=s.y,w[A+O+6]=s.z,w[A+O+7]=0),S===!0&&(s.fromBufferAttribute(D,L),w[A+O+8]=s.x,w[A+O+9]=s.y,w[A+O+10]=s.z,w[A+O+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new It(x,y)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var px={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function mx(n,t,e,i,s,r){let o=new dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let f=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,f),d=new Ni(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,v=null,M=[],x=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(y,w)}},this.setEffects=function(y){M=y,x=M.length>0&&M[0].isRenderPass===!0;let w=o.width,_=o.height;M.length>0&&a===null&&(a=new dn(w,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(w,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new gi(w,_),r===!0&&(c.format=xi,c.type=hs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let T=M[E];T.setSize&&T.setSize(w,_),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(y,w){if(m||y.toneMapping===ti&&M.length===0)return!1;if(v=w,w!==null){let _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return x===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(y,w){y.toneMapping=p,m=!0;let _=o,b=a;for(let E=0;E<M.length;E++){let T=M[E];T.enabled!==!1&&(T.render(y,b,_,w),T.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(g!==y.outputColorSpace||S!==y.toneMapping){g=y.outputColorSpace,S=y.toneMapping,f.defines={},Me.getTransfer(g)===Pe&&(f.defines.SRGB_TRANSFER="");let E=px[S];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(v),y.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var hd=new _n,ud=new gi(1,1),fd=new Tr(1),dd=new _r,pd=new ca,md=new wr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function $s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cl(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),je(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),je(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),je(e,i)}}function Sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Rl(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rl(ud):r=hd,e.setTexture2D(t||r,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pd,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rl(fd):r=md,e.setTextureCube(t||r,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function Ux(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return _x;case 35666:return yx;case 35674:return vx;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Fx(n,t){n.uniform1fv(this.addr,t)}function Ox(n,t){let e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){let e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function kx(n,t){let e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function zx(n,t){let e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gx(n,t){let e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hx(n,t){n.uniform1iv(this.addr,t)}function Wx(n,t){n.uniform2iv(this.addr,t)}function Xx(n,t){n.uniform3iv(this.addr,t)}function qx(n,t){n.uniform4iv(this.addr,t)}function Yx(n,t){n.uniform1uiv(this.addr,t)}function Zx(n,t){n.uniform2uiv(this.addr,t)}function Jx(n,t){n.uniform3uiv(this.addr,t)}function jx(n,t){n.uniform4uiv(this.addr,t)}function Kx(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rl(ud):o=hd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $x(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pd,r[o])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rl(fd):o=md;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t_(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dd,r[o])}function e_(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return t_}}var Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,t){n.seq.push(t),n.map[t.id]=t}function n_(n,t,e){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let r=Mh.exec(i),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new Sh(a,n,t):new wh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Th(a),Zf(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jf=new de;function o_(n){Me._getMatrix(jf,Me.workingColorSpace,n);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case gr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(t),a)}else return r}function a_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[$c]:"Custom"};function c_(n,t){let e=l_[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new V;function h_(){Me.getLuminanceCoefficients(Tl);let n=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function so(n){return n!==""}function $f(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(p_,m_)}function m_(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(g_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var __={[os]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function y_(n){return __[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[Js]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[Ba]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function S_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=y_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(e),f=S_(e),u=u_(e),d=f_(r),g=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(so).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(so).join(`
`),m.length>0&&(m+=`
`)):(S=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?_e.tonemapping_pars_fragment:"",e.toneMapping!==ti?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=Ah(o),o=$f(o,e),o=Qf(o,e),a=Ah(a),a=$f(a,e),a=Qf(a,e),o=td(o),a=td(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+S+o,M=p+m+a,x=Jf(s,s.VERTEX_SHADER,v),y=Jf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,x),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(y)||"",A=C.trim(),L=P.trim(),O=D.trim(),I=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,y);else{let U=Kf(s,x,"vertex"),z=Kf(s,y,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+U+`
`+z)}else A!==""?le("WebGLProgram: Program Info Log:",A):(L===""||O==="")&&(H=!1);H&&(T.diagnostics={runnable:I,programLog:A,vertexShader:{log:L,prefix:S},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(y),_=new Ks(s,g),b=d_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,i_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}var T_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(n){return n===ki||n===to||n===eo}function E_(n,t,e,i,s,r){let o=new yr,a=new Eh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,E,T,C,P){let D=T.fog,A=C.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||L,O),H=u[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&le("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,G=z!==void 0?z.length:0,W=0;A.morphAttributes.position!==void 0&&(W=1),A.morphAttributes.normal!==void 0&&(W=2),A.morphAttributes.color!==void 0&&(W=3);let Z,B,j,nt;if(H){let Ut=ni[H];Z=Ut.vertexShader,B=Ut.fragmentShader}else{Z=_.vertexShader,B=_.fragmentShader;let Ut=a.getVertexShaderStage(_),oe=a.getFragmentShaderStage(_);a.update(_,Ut,oe),j=Ut.id,nt=oe.id}let ft=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Pt=C.isInstancedMesh===!0,Zt=C.isBatchedMesh===!0,yt=!!_.map,Rt=!!_.matcap,Bt=!!I,lt=Bt&&I.isPMREMTexture===!0,At=!!_.aoMap,Ct=!!_.lightMap,dt=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,kt=!!_.displacementMap,Lt=!!_.emissiveMap,ee=!!_.metalnessMap,se=!!_.roughnessMap,re=_.anisotropy>0,k=_.clearcoat>0,gt=_.diffuseRoughness>0,it=_.dispersion>0,Mt=_.retroreflectivity>0,$=_.iridescence>0,Et=_.sheen>0,rt=_.transmission>0,at=re&&!!_.anisotropyMap,F=k&&!!_.clearcoatMap,R=k&&!!_.clearcoatNormalMap,K=k&&!!_.clearcoatRoughnessMap,pt=gt&&!!_.diffuseRoughnessMap,q=$&&!!_.iridescenceMap,J=$&&!!_.iridescenceThicknessMap,xt=Et&&!!_.sheenColorMap,Q=Et&&!!_.sheenRoughnessMap,ot=!!_.specularMap,vt=!!_.specularColorMap,X=!!_.specularIntensityMap,st=rt&&!!_.transmissionMap,tt=rt&&!!_.thicknessMap,_t=!!_.gradientMap,Tt=!!_.alphaMap,St=_.alphaTest>0,Ot=!!_.alphaHash,jt=!!_.extensions,bt=ti;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(bt=n.toneMapping);let Dt=lt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,$t={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:B,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Zt,batchingColor:Zt&&C._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&C.instanceColor!==null,instancingMorph:Pt&&C.morphTexture!==null,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:Rt,envMap:Bt,envMapMode:Bt&&I.mapping,envMapPMREM:lt,envMapMaxLod:lt?Dt.length-1:null,envMapSize:lt?Dt[0].width:null,aoMap:At,lightMap:Ct,bumpMap:dt,normalMap:wt,displacementMap:kt,emissiveMap:Lt,normalMapObjectSpace:wt&&_.normalMapType===xf,normalMapTangentSpace:wt&&_.normalMapType===no,packedNormalMap:wt&&_.normalMapType===no&&A_(_.normalMap.format),metalnessMap:ee,roughnessMap:se,anisotropy:re,anisotropyMap:at,clearcoat:k,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:gt,diffuseRoughnessMap:pt,dispersion:it,retroreflection:Mt,iridescence:$,iridescenceMap:q,iridescenceThicknessMap:J,sheen:Et,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:ot,specularColorMap:vt,specularIntensityMap:X,transmission:rt,transmissionMap:st,thicknessMap:tt,gradientMap:_t,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:St,alphaHash:Ot,combine:_.combine,mapUv:yt&&d(_.map.channel),aoMapUv:At&&d(_.aoMap.channel),lightMapUv:Ct&&d(_.lightMap.channel),bumpMapUv:dt&&d(_.bumpMap.channel),normalMapUv:wt&&d(_.normalMap.channel),displacementMapUv:kt&&d(_.displacementMap.channel),emissiveMapUv:Lt&&d(_.emissiveMap.channel),metalnessMapUv:ee&&d(_.metalnessMap.channel),roughnessMapUv:se&&d(_.roughnessMap.channel),anisotropyMapUv:at&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:ot&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:X&&d(_.specularIntensityMap.channel),transmissionMapUv:st&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:Tt&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(wt||re),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(yt||Tt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:W,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Pe,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fe,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function S(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=u[_.type],E;if(b){let T=ni[b];E=Ff.clone(T.uniforms)}else E=_.uniforms;return E}function M(_,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new w_(n,b,_,s),c.push(E),h.set(b,E)),E}function x(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:M,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:w}}function C_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function id(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,S,m,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=o(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=m,v.group=p),t++,v}function l(u,d,g,S,m,p,v){v.reversedDepth===!0&&(m=-m);let M=a(u,d,g,S,m,p);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,d,g,S,m,p){let v=a(u,d,g,S,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||R_),i.length>1&&i.sort(d||nd),s.length>1&&s.sort(d||nd)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new id,n.set(i,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new zt};break;case"SpotLight":e={position:new V,direction:new V,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function N_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U_(n){let t=new I_,e=L_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new fe,o=new fe;function a(c){let h=0,f=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,g=0,S=0,m=0,p=0,v=0,M=0,x=0,y=0,w=0,_=0,b=0,E=0,T=0;c.sort(N_);for(let P=0,D=c.length;P<D;P++){let A=c[P],L=A.color,O=A.intensity,I=A.distance,H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ki?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*O,f+=L.g*O,u+=L.b*O;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],O);T++}else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,G=e.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=G,i.sunShadowMap[g]=H;let W=z.getViewportCount();for(let Z=0;Z<W;Z++)i.sunShadowMatrix[S+Z]=z.getMatrix(Z),i.sunShadowCascade[S+Z]=z._cascadeData[Z];S+=W,g++}i.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,G=e.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=A.shadow.matrix,y++}i.directional[m]=U,m++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(O),U.distance=I,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[v]=U;let z=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,z.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[v]=z.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=H,_++}v++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(L).multiplyScalar(O),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[M]=U,M++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,G=e.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=A.shadow.matrix,w++}i.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(O),U.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[x]=U,x++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==y||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=y,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=T,i.version=D_++)}function l(c,h){let f=0,u=0,d=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let x=c[v];if(x.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(x.isSpotLight){let y=i.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let y=i.rectArea[S];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function sd(n){let t=new U_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sd(n),t.set(s,[a])):r>=o.length?(a=new sd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var O_=`void main() {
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
}`,k_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],z_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],rd=new fe,io=new V,bh=new V;function V_(n,t,e){let i=new yn,s=new It,r=new It,o=new De,a=new ba,l=new Sa,c={},h=e.maxTextureSize,f={[Oi]:pn,[pn]:Oi,[Fe]:Fe},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let p=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ju&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(as),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==this.type;D&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(L=>L.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,L=w.length;A<L;A++){let O=w[A],I=O.shadow;if(I===void 0){le("WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let H=I.getFrameExtents();s.multiply(H),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,I.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||D===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ys){if(O.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new dn(s.x,s.y,{format:ki,type:Zn,minFilter:We,magFilter:We,generateMipmaps:!1}),I.map.texture.name=O.name+".shadowMap",I.map.depthTexture=new gi(s.x,s.y,Un),I.map.depthTexture.name=O.name+".shadowMapDepth",I.map.depthTexture.format=di,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn}else O.isPointLight?(I.map=new ro(s.x),I.map.depthTexture=new Tr(s.x,Yn)):(I.map=new dn(s.x,s.y),I.map.depthTexture=new gi(s.x,s.y,Yn)),I.map.depthTexture.name=O.name+".shadowMap",I.map.depthTexture.format=di,this.type===os?(I.map.depthTexture.compareFunction=U?ch:lh,I.map.depthTexture.minFilter=We,I.map.depthTexture.magFilter=We):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();O.isPointLight!==!0&&I.updateMatrices(O,b);let G=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:b.layers;for(let W=0;W<z;W++){let Z=I.getCamera(W);if(O.isPointLight){let B=I.camera,j=I.matrix,nt=O.distance||B.far;nt!==B.far&&(B.far=nt,B.updateProjectionMatrix()),io.setFromMatrixPosition(O.matrixWorld),B.position.copy(io),bh.copy(B.position),bh.add(k_[W]),B.up.copy(z_[W]),B.lookAt(bh),B.updateMatrixWorld(),j.makeTranslation(-io.x,-io.y,-io.z),rd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(rd,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,W),n.clear();else{W===0&&(n.setRenderTarget(I.map),n.clear());let B=I.getViewport(W);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}i=I.getFrustum(W),x(_,b,Z,O,G,this.type)}I.isPointLightShadow!==!0&&this.type===Ys&&v(I,b),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,T,C)};function v(w,_){let b=t.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:ki,type:Zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,b,u,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,b,d,S,null)}function M(w,_,b,E){let T=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=T.uuid,D=_.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let L=A[D];L===void 0&&(L=T.clone(),A[D]=L,_.addEventListener("dispose",y)),T=L}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Ys?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=b}return T}function x(w,_,b,E,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ys)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let A=t.update(w),L=w.material;if(Array.isArray(L)){let O=A.groups;for(let I=0,H=O.length;I<H;I++){let U=O[I],z=L[U.materialIndex];if(z&&z.visible){let G=M(w,z,E,C);w.onBeforeShadow(n,w,_,b,A,G,U),n.renderBufferDirect(b,null,A,G,w,U),w.onAfterShadow(n,w,_,b,A,G,U)}}}else if(L.visible){let O=M(w,L,E,C);w.onBeforeShadow(n,w,_,b,A,O,null),n.renderBufferDirect(b,null,A,O,w,null),w.onAfterShadow(n,w,_,b,A,O,null)}}let D=w.children;for(let A=0,L=D.length;A<L;A++)x(D[A],_,b,E,T,C)}function y(w){w.target.removeEventListener("dispose",y);for(let b in c){let E=c[b],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function G_(n,t){function e(){let X=!1,st=new De,tt=null,_t=new De(0,0,0,0);return{setMask:function(Tt){tt!==Tt&&!X&&(n.colorMask(Tt,Tt,Tt,Tt),tt=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,St,Ot,jt,bt){bt===!0&&(Tt*=jt,St*=jt,Ot*=jt),st.set(Tt,St,Ot,jt),_t.equals(st)===!1&&(n.clearColor(Tt,St,Ot,jt),_t.copy(st))},reset:function(){X=!1,tt=null,_t.set(-1,0,0,0)}}}function i(){let X=!1,st=!1,tt=null,_t=null,Tt=null;return{setReversed:function(St){if(st!==St){let Ot=t.get("EXT_clip_control");St?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),st=St;let jt=Tt;Tt=null,this.setClear(jt)}},getReversed:function(){return st},setTest:function(St){St?ut(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(St){tt!==St&&!X&&(n.depthMask(St),tt=St)},setFunc:function(St){if(st&&(St=Cf[St]),_t!==St){switch(St){case $o:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=St}},setLocked:function(St){X=St},setClear:function(St){Tt!==St&&(Tt=St,st&&(St=1-St),n.clearDepth(St))},reset:function(){X=!1,tt=null,_t=null,Tt=null,st=!1}}}function s(){let X=!1,st=null,tt=null,_t=null,Tt=null,St=null,Ot=null,jt=null,bt=null;return{setTest:function(Dt){X||(Dt?ut(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Dt){st!==Dt&&!X&&(n.stencilMask(Dt),st=Dt)},setFunc:function(Dt,$t,Ut){(tt!==Dt||_t!==$t||Tt!==Ut)&&(n.stencilFunc(Dt,$t,Ut),tt=Dt,_t=$t,Tt=Ut)},setOp:function(Dt,$t,Ut){(St!==Dt||Ot!==$t||jt!==Ut)&&(n.stencilOp(Dt,$t,Ut),St=Dt,Ot=$t,jt=Ut)},setLocked:function(Dt){X=Dt},setClear:function(Dt){bt!==Dt&&(n.clearStencil(Dt),bt=Dt)},reset:function(){X=!1,st=null,tt=null,_t=null,Tt=null,St=null,Ot=null,jt=null,bt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],S=null,m=!1,p=null,v=null,M=null,x=null,y=null,w=null,_=null,b=new zt(0,0,0),E=0,T=!1,C=null,P=null,D=null,A=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=H>=2);let z=null,G={},W=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),B=new De().fromArray(W),j=new De().fromArray(Z);function nt(X,st,tt,_t){let Tt=new Uint8Array(4),St=n.createTexture();n.bindTexture(X,St),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<tt;Ot++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(st+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return St}let ft={};ft[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Us),dt(!1),wt(Wc),ut(n.CULL_FACE),At(as);function ut(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function Pt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Zt(X,st){return u[X]!==st?(n.bindFramebuffer(X,st),u[X]=st,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function yt(X,st){let tt=g,_t=!1;if(X){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));let Tt=X.textures;if(tt.length!==Tt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Ot=Tt.length;St<Ot;St++)tt[St]=n.COLOR_ATTACHMENT0+St;tt.length=Tt.length,_t=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(tt)}function Rt(X){return S!==X?(n.useProgram(X),S=X,!0):!1}let Bt={[ls]:n.FUNC_ADD,[ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};Bt[$u]=n.MIN,Bt[Qu]=n.MAX;let lt={[tf]:n.ZERO,[Oa]:n.ONE,[ef]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[Zr]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function At(X,st,tt,_t,Tt,St,Ot,jt,bt,Dt){if(X===as){m===!0&&(Pt(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),X!==Fa){if(X!==p||Dt!==T){if((v!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),v=ls,y=ls),Dt)switch(X){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yr:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",X);break}else switch(X){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",X);break}M=null,x=null,w=null,_=null,b.set(0,0,0),E=0,p=X,T=Dt}return}Tt=Tt||st,St=St||tt,Ot=Ot||_t,(st!==v||Tt!==y)&&(n.blendEquationSeparate(Bt[st],Bt[Tt]),v=st,y=Tt),(tt!==M||_t!==x||St!==w||Ot!==_)&&(n.blendFuncSeparate(lt[tt],lt[_t],lt[St],lt[Ot]),M=tt,x=_t,w=St,_=Ot),(jt.equals(b)===!1||bt!==E)&&(n.blendColor(jt.r,jt.g,jt.b,bt),b.copy(jt),E=bt),p=X,T=!1}function Ct(X,st){X.side===Fe?Pt(n.CULL_FACE):ut(n.CULL_FACE);let tt=X.side===pn;st&&(tt=!tt),dt(tt),X.blending===Zs&&X.transparent===!1?At(as):At(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let _t=X.stencilWrite;a.setTest(_t),_t&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Lt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(X){C!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),C=X)}function wt(X){X!==Yu?(ut(n.CULL_FACE),X!==P&&(X===Wc?n.cullFace(n.BACK):X===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),P=X}function kt(X){X!==D&&(I&&n.lineWidth(X),D=X)}function Lt(X,st,tt){X?(ut(n.POLYGON_OFFSET_FILL),(A!==st||L!==tt)&&(A=st,L=tt,o.getReversed()&&(st=-st,tt=-tt),n.polygonOffset(st,tt))):Pt(n.POLYGON_OFFSET_FILL)}function ee(X){X?ut(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function se(X){X===void 0&&(X=n.TEXTURE0+O-1),z!==X&&(n.activeTexture(X),z=X)}function re(X,st,tt){tt===void 0&&(z===null?tt=n.TEXTURE0+O-1:tt=z);let _t=G[tt];_t===void 0&&(_t={type:void 0,texture:void 0},G[tt]=_t),(_t.type!==X||_t.texture!==st)&&(z!==tt&&(n.activeTexture(tt),z=tt),n.bindTexture(X,st||ft[X]),_t.type=X,_t.texture=st)}function k(){let X=G[z];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function $(){try{n.texSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function at(){try{n.texStorage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function F(){try{n.texStorage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function R(){try{n.texImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function K(){try{n.texImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function pt(X){return f[X]!==void 0?f[X]:n.getParameter(X)}function q(X,st){f[X]!==st&&(n.pixelStorei(X,st),f[X]=st)}function J(X){B.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),B.copy(X))}function xt(X){j.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function Q(X,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let _t=tt.get(X);_t===void 0&&(_t=n.getUniformBlockIndex(st,X.name),n.uniformBlockBinding(st,_t,_t),tt.set(X,_t))}function ot(X,st,tt){let Tt=c.get(st).get(X);l[Tt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,tt),l[Tt]=tt)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,G={},u={},l={},d=new WeakMap,g=[],S=null,m=!1,p=null,v=null,M=null,x=null,y=null,w=null,_=null,b=new zt(0,0,0),E=0,T=!1,C=null,P=null,D=null,A=null,L=null,B.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Pt,bindFramebuffer:Zt,drawBuffers:yt,useProgram:Rt,setBlending:At,setMaterial:Ct,setFlipSided:dt,setCullFace:wt,setLineWidth:kt,setPolygonOffset:Lt,setScissorTest:ee,activeTexture:se,bindTexture:re,unbindTexture:k,compressedTexImage2D:gt,compressedTexImage3D:it,texImage2D:R,texImage3D:K,pixelStorei:q,getParameter:pt,updateUBOMapping:Q,uniformBlockBinding:ot,texStorage2D:at,texStorage3D:F,texSubImage2D:Mt,texSubImage3D:$,compressedTexSubImage2D:Et,compressedTexSubImage3D:rt,scissor:J,viewport:xt,reset:vt}}function H_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,S=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,R){return m?new OffscreenCanvas(F,R):xr("canvas")}function v(F,R,K){let pt=1,q=at(F);if((q.width>K||q.height>K)&&(pt=K/Math.max(q.width,q.height)),pt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let J=Math.floor(pt*q.width),xt=Math.floor(pt*q.height);u===void 0&&(u=p(J,xt));let Q=R?p(J,xt):u;return Q.width=J,Q.height=xt,Q.getContext("2d").drawImage(F,0,0,J,xt),le("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+J+"x"+xt+")."),Q}else return"data"in F&&le("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),F;return F}function M(F){return F.generateMipmaps}function x(F){n.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(F,R,K,pt,q,J=!1){if(F!==null){if(n[F]!==void 0)return n[F];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let xt;pt&&(xt=t.get("EXT_texture_norm16"),xt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=R;if(R===n.RED&&(K===n.FLOAT&&(Q=n.R32F),K===n.HALF_FLOAT&&(Q=n.R16F),K===n.UNSIGNED_BYTE&&(Q=n.R8),K===n.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),K===n.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(Q=n.R8UI),K===n.UNSIGNED_SHORT&&(Q=n.R16UI),K===n.UNSIGNED_INT&&(Q=n.R32UI),K===n.BYTE&&(Q=n.R8I),K===n.SHORT&&(Q=n.R16I),K===n.INT&&(Q=n.R32I)),R===n.RG&&(K===n.FLOAT&&(Q=n.RG32F),K===n.HALF_FLOAT&&(Q=n.RG16F),K===n.UNSIGNED_BYTE&&(Q=n.RG8),K===n.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),K===n.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(Q=n.RG8UI),K===n.UNSIGNED_SHORT&&(Q=n.RG16UI),K===n.UNSIGNED_INT&&(Q=n.RG32UI),K===n.BYTE&&(Q=n.RG8I),K===n.SHORT&&(Q=n.RG16I),K===n.INT&&(Q=n.RG32I)),R===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),K===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),K===n.UNSIGNED_INT&&(Q=n.RGB32UI),K===n.BYTE&&(Q=n.RGB8I),K===n.SHORT&&(Q=n.RGB16I),K===n.INT&&(Q=n.RGB32I)),R===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),K===n.UNSIGNED_INT&&(Q=n.RGBA32UI),K===n.BYTE&&(Q=n.RGBA8I),K===n.SHORT&&(Q=n.RGBA16I),K===n.INT&&(Q=n.RGBA32I)),R===n.RGB&&(K===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),K===n.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),R===n.RGBA){let ot=J?gr:Me.getTransfer(q);K===n.FLOAT&&(Q=n.RGBA32F),K===n.HALF_FLOAT&&(Q=n.RGBA16F),K===n.UNSIGNED_BYTE&&(Q=ot===Pe?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),K===n.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(F,R){let K;return F?R===null||R===Yn||R===hs?K=n.DEPTH24_STENCIL8:R===Un?K=n.DEPTH32F_STENCIL8:R===js&&(K=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Yn||R===hs?K=n.DEPTH_COMPONENT24:R===Un?K=n.DEPTH_COMPONENT32F:R===js&&(K=n.DEPTH_COMPONENT16),K}function b(F,R){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==sn&&F.minFilter!==We?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function E(F){let R=new WeakRef(F);i.get(F).__ref=R,g.add(R),S.register(F,R,R)}function T(F){let R=i.get(F).__ref;R!==void 0&&(g.delete(R),S.unregister(R))}function C(F){D(F.target)}function P(F){A(F.target)}function D(F){F.removeEventListener("dispose",C),T(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function A(F){F.removeEventListener("dispose",P),T(F),H(F)}function L(){for(let F of g){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?A(R):D(R))}g.clear(),f.clear()}function O(F){let R=i.get(F);if(R.__webglInit===void 0)return;let K=F.source,pt=d.get(K);if(pt){let q=pt[R.__cacheKey];q.usedTimes--,q.usedTimes===0&&I(F),Object.keys(pt).length===0&&d.delete(K)}i.remove(F)}function I(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let K=F.source,pt=d.get(K);delete pt[R.__cacheKey],o.memory.textures--}function H(F){let R=i.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(R.__webglFramebuffer[q]))for(let J=0;J<R.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(R.__webglFramebuffer[q][J]);else n.deleteFramebuffer(R.__webglFramebuffer[q]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[q])}else{if(Array.isArray(R.__webglFramebuffer))for(let q=0;q<R.__webglFramebuffer.length;q++)n.deleteFramebuffer(R.__webglFramebuffer[q]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let q=0;q<R.__webglColorRenderbuffer.length;q++)R.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[q]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let pt=F.textures;for(let q=0,J=pt.length;q<J;q++){let xt=i.get(pt[q]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(pt[q])}i.remove(F)}let U=0;function z(){U=0}function G(){return U}function W(F){U=F}function Z(){let F=U;return F>=s.maxTextures&&le("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function B(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function j(F,R){let K=i.get(F);if(F.isVideoTexture&&Et(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let pt=F.image;if(pt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(K,F,R);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+R)}function nt(F,R){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ct(K,F,R);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+R)}function ft(F,R){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ct(K,F,R);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+R)}function ut(F,R){let K=i.get(F);if(F.version>0&&K.__version!==F.version){dt(K,F,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+R)}let Pt={[Ri]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},Zt={[sn]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},yt={[yf]:n.NEVER,[hh]:n.ALWAYS,[vf]:n.LESS,[lh]:n.LEQUAL,[Mf]:n.EQUAL,[ch]:n.GEQUAL,[bf]:n.GREATER,[Sf]:n.NOTEQUAL};function Rt(F,R){if(R.type===Un&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===We||R.magFilter===Va||R.magFilter===Jr||R.magFilter===mn||R.minFilter===We||R.minFilter===Va||R.minFilter===Jr||R.minFilter===mn)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Pt[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Pt[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Pt[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Zt[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Zt[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,yt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==Jr&&R.minFilter!==mn||R.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Bt(F,R){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",C),E(R));let pt=R.source,q=d.get(pt);q===void 0&&(q={},d.set(pt,q));let J=B(R);if(J!==F.__cacheKey){q[J]===void 0&&(q[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),q[J].usedTimes++;let xt=q[F.__cacheKey];xt!==void 0&&(q[F.__cacheKey].usedTimes--,xt.usedTimes===0&&I(R)),F.__cacheKey=J,F.__webglTexture=q[J].texture}return K}function lt(F,R,K){return Math.floor(Math.floor(F/K)/R)}function At(F,R,K,pt){let J=F.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,K,pt,R.data);else{J.sort((X,st)=>X.start-st.start);let xt=0;for(let X=1;X<J.length;X++){let st=J[xt],tt=J[X],_t=st.start+st.count,Tt=lt(tt.start,R.width,4),St=lt(st.start,R.width,4);tt.start<=_t+1&&Tt===St&&lt(tt.start+tt.count-1,R.width,4)===Tt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++xt,J[xt]=tt)}J.length=xt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let X=0,st=J.length;X<st;X++){let tt=J[X],_t=Math.floor(tt.start/4),Tt=Math.ceil(tt.count/4),St=_t%R.width,Ot=Math.floor(_t/R.width),jt=Tt,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,St,Ot,jt,bt,K,pt,R.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function Ct(F,R,K){let pt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=n.TEXTURE_3D);let q=Bt(F,R),J=R.source;e.bindTexture(pt,F.__webglTexture,n.TEXTURE0+K);let xt=i.get(J);if(J.version!==xt.__version||q===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let bt=Me.getPrimaries(Me.workingColorSpace),Dt=R.colorSpace===_i?null:Me.getPrimaries(R.colorSpace),$t=R.colorSpace===_i||bt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ot=v(R.image,!1,s.maxTextureSize);ot=rt(R,ot);let vt=r.convert(R.format,R.colorSpace),X=r.convert(R.type),st=w(R.internalFormat,vt,X,R.normalized,R.colorSpace,R.isVideoTexture);Rt(pt,R);let tt,_t=R.mipmaps,Tt=R.isVideoTexture!==!0,St=xt.__version===void 0||q===!0,Ot=J.dataReady,jt=b(R,ot);if(R.isDepthTexture)st=_(R.format===xi,R.type),St&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,st,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,st,ot.width,ot.height,0,vt,X,null));else if(R.isDataTexture)if(_t.length>0){Tt&&St&&e.texStorage2D(n.TEXTURE_2D,jt,st,_t[0].width,_t[0].height);for(let bt=0,Dt=_t.length;bt<Dt;bt++)tt=_t[bt],Tt?Ot&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,tt.width,tt.height,vt,X,tt.data):e.texImage2D(n.TEXTURE_2D,bt,st,tt.width,tt.height,0,vt,X,tt.data);R.generateMipmaps=!1}else Tt?(St&&e.texStorage2D(n.TEXTURE_2D,jt,st,ot.width,ot.height),Ot&&At(R,ot,vt,X)):e.texImage2D(n.TEXTURE_2D,0,st,ot.width,ot.height,0,vt,X,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Tt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,st,_t[0].width,_t[0].height,ot.depth);for(let bt=0,Dt=_t.length;bt<Dt;bt++)if(tt=_t[bt],R.format!==Jn)if(vt!==null)if(Tt){if(Ot)if(R.layerUpdates.size>0){let $t=vh(tt.width,tt.height,R.format,R.type);for(let Ut of R.layerUpdates){let oe=tt.data.subarray(Ut*$t/tt.data.BYTES_PER_ELEMENT,(Ut+1)*$t/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Ut,tt.width,tt.height,1,vt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,tt.width,tt.height,ot.depth,vt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,st,tt.width,tt.height,ot.depth,0,tt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,tt.width,tt.height,ot.depth,vt,X,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,st,tt.width,tt.height,ot.depth,0,vt,X,tt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Tt&&St&&e.texStorage2D(n.TEXTURE_2D,jt,st,_t[0].width,_t[0].height);for(let bt=0,Dt=_t.length;bt<Dt;bt++)tt=_t[bt],R.format!==Jn?vt!==null?Tt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,st,tt.width,tt.height,0,tt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Ot&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,tt.width,tt.height,vt,X,tt.data):e.texImage2D(n.TEXTURE_2D,bt,st,tt.width,tt.height,0,vt,X,tt.data)}else if(R.isDataArrayTexture)if(Tt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,st,ot.width,ot.height,ot.depth),Ot)if(R.layerUpdates.size>0){let bt=vh(ot.width,ot.height,R.format,R.type);for(let Dt of R.layerUpdates){let $t=ot.data.subarray(Dt*bt/ot.data.BYTES_PER_ELEMENT,(Dt+1)*bt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Dt,ot.width,ot.height,1,vt,X,$t)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,X,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,ot.width,ot.height,ot.depth,0,vt,X,ot.data);else if(R.isData3DTexture)Tt?(St&&e.texStorage3D(n.TEXTURE_3D,jt,st,ot.width,ot.height,ot.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,X,ot.data)):e.texImage3D(n.TEXTURE_3D,0,st,ot.width,ot.height,ot.depth,0,vt,X,ot.data);else if(R.isFramebufferTexture){if(St)if(Tt)e.texStorage2D(n.TEXTURE_2D,jt,st,ot.width,ot.height);else{let bt=ot.width,Dt=ot.height;for(let $t=0;$t<jt;$t++)e.texImage2D(n.TEXTURE_2D,$t,st,bt,Dt,0,vt,X,null),bt>>=1,Dt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let bt=n.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ot.parentNode!==bt){bt.appendChild(ot),f.add(R),bt.onpaint=Dt=>{let $t=Dt.changedElements;for(let Ut of f)$t.includes(Ut.image)&&(Ut.needsUpdate=!0)},bt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ot);else{let $t=n.RGBA,Ut=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,Ut,oe,ot)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Tt&&St){let bt=at(_t[0]);e.texStorage2D(n.TEXTURE_2D,jt,st,bt.width,bt.height)}for(let bt=0,Dt=_t.length;bt<Dt;bt++)tt=_t[bt],Tt?Ot&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,vt,X,tt):e.texImage2D(n.TEXTURE_2D,bt,st,vt,X,tt);R.generateMipmaps=!1}else if(Tt){if(St){let bt=at(ot);e.texStorage2D(n.TEXTURE_2D,jt,st,bt.width,bt.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,X,ot)}else e.texImage2D(n.TEXTURE_2D,0,st,vt,X,ot);M(R)&&R.mipmapsAutoUpdate===!0&&x(pt),xt.__version=J.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function dt(F,R,K){if(R.image.length!==6)return;let pt=Bt(F,R),q=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let J=i.get(q);if(q.version!==J.__version||pt===!0){e.activeTexture(n.TEXTURE0+K);let xt=Me.getPrimaries(Me.workingColorSpace),Q=R.colorSpace===_i?null:Me.getPrimaries(R.colorSpace),ot=R.colorSpace===_i||xt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let vt=R.isCompressedTexture||R.image[0].isCompressedTexture,X=R.image[0]&&R.image[0].isDataTexture,st=[];for(let Ut=0;Ut<6;Ut++)!vt&&!X?st[Ut]=v(R.image[Ut],!0,s.maxCubemapSize):st[Ut]=X?R.image[Ut].image:R.image[Ut],st[Ut]=rt(R,st[Ut]);let tt=st[0],_t=r.convert(R.format,R.colorSpace),Tt=r.convert(R.type),St=w(R.internalFormat,_t,Tt,R.normalized,R.colorSpace),Ot=R.isVideoTexture!==!0,jt=J.__version===void 0||pt===!0,bt=q.dataReady,Dt=b(R,tt);Rt(n.TEXTURE_CUBE_MAP,R);let $t;if(R.isDepthTexture){if(St=_(R.format===xi,R.type),jt)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,tt.width,tt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,St,tt.width,tt.height,0,_t,Tt,null)}else if(vt){Ot&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,St,tt.width,tt.height);for(let Ut=0;Ut<6;Ut++){$t=st[Ut].mipmaps;for(let oe=0;oe<$t.length;oe++){let Ee=$t[oe];R.format!==Jn?_t!==null?Ot?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,0,0,Ee.width,Ee.height,_t,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,St,Ee.width,Ee.height,0,Ee.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,0,0,Ee.width,Ee.height,_t,Tt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,St,Ee.width,Ee.height,0,_t,Tt,Ee.data)}}}else{if($t=R.mipmaps,Ot&&jt){$t.length>0&&Dt++;let Ut=at(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,St,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(X){Ot?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,st[Ut].width,st[Ut].height,_t,Tt,st[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,St,st[Ut].width,st[Ut].height,0,_t,Tt,st[Ut].data);for(let oe=0;oe<$t.length;oe++){let Sn=$t[oe].image[Ut].image;Ot?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,0,0,Sn.width,Sn.height,_t,Tt,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,St,Sn.width,Sn.height,0,_t,Tt,Sn.data)}}else{Ot?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,_t,Tt,st[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,St,_t,Tt,st[Ut]);for(let oe=0;oe<$t.length;oe++){let Ee=$t[oe];Ot?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,0,0,_t,Tt,Ee.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,St,_t,Tt,Ee.image[Ut])}}}M(R)&&R.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),J.__version=q.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function wt(F,R,K,pt,q,J){let xt=r.convert(K.format,K.colorSpace),Q=r.convert(K.type),ot=w(K.internalFormat,xt,Q,K.normalized,K.colorSpace),vt=i.get(R),X=i.get(K);if(X.__renderTarget=R,!vt.__hasExternalTextures){let st=Math.max(1,R.width>>J),tt=Math.max(1,R.height>>J);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?e.texImage3D(q,J,ot,st,tt,R.depth,0,xt,Q,null):e.texImage2D(q,J,ot,st,tt,0,xt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),$(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,q,X.__webglTexture,0,Mt(R)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,q,X.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(F,R,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let pt=R.depthTexture,q=pt&&pt.isDepthTexture?pt.type:null,J=_(R.stencilBuffer,q),xt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(R),J,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(R),J,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,J,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,F)}else{let pt=R.textures;for(let q=0;q<pt.length;q++){let J=pt[q],xt=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),ot=w(J.internalFormat,xt,Q,J.normalized,J.colorSpace);$(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(R),ot,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(R),ot,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ot,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(F,R,K){let pt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=i.get(R.depthTexture);q.__renderTarget=R;let J=pt?R.depthTexture.image[0]:R.depthTexture.image;(!q.__webglTexture||J.width!==R.width||J.height!==R.height)&&(J.width=R.width,J.height=R.height,R.depthTexture.needsUpdate=!0),pt?ut(R.depthTexture,0):j(R.depthTexture,0);let xt=q.__webglTexture,Q=Mt(R),ot=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,vt=R.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===di)$(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ot,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,vt,ot,xt,0);else if(R.depthTexture.format===xi)$(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ot,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,vt,ot,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(F){let R=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let pt=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){let q=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",q)};pt.addEventListener("dispose",q),R.__depthDisposeCallback=q}R.__boundDepthTexture=pt}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)Lt(R.__webglFramebuffer[pt],F,pt);else F.texture.mipmaps.length>0?Lt(R.__webglFramebuffer[0],F,0):Lt(R.__webglFramebuffer,F,0);else if(K){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=n.createRenderbuffer(),kt(R.__webglDepthbuffer[pt],F,!1);else{let q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,J)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),kt(R.__webglDepthbuffer,F,!1);else{let q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,J)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(F,R,K){let pt=i.get(F);R!==void 0&&wt(pt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ee(F)}function re(F){let R=F.texture,K=i.get(F),pt=i.get(R);F.addEventListener("dispose",P),E(F);let q=F.textures,J=F.isWebGLCubeRenderTarget===!0,xt=q.length>1;if(xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=R.version,o.memory.textures++),J){K.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0){K.__webglFramebuffer[Q]=[];for(let ot=0;ot<R.mipmaps.length;ot++)K.__webglFramebuffer[Q][ot]=n.createFramebuffer()}else K.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let Q=0;Q<R.mipmaps.length;Q++)K.__webglFramebuffer[Q]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Q=0,ot=q.length;Q<ot;Q++){let vt=i.get(q[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&$(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Q=0;Q<q.length;Q++){let ot=q[Q];K.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Q]);let vt=r.convert(ot.format,ot.colorSpace),X=r.convert(ot.type),st=w(ot.internalFormat,vt,X,ot.normalized,ot.colorSpace,F.isXRRenderTarget===!0),tt=Mt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,K.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,R);for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)wt(K.__webglFramebuffer[Q][ot],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ot);else wt(K.__webglFramebuffer[Q],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(R)?x(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,ot=q.length;Q<ot;Q++){let vt=q[Q],X=i.get(vt),st=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,X.__webglTexture),Rt(st,vt),wt(K.__webglFramebuffer,F,vt,n.COLOR_ATTACHMENT0+Q,st,0),M(vt)&&x(st)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Q=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,pt.__webglTexture),Rt(Q,R),R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)wt(K.__webglFramebuffer[ot],F,R,n.COLOR_ATTACHMENT0,Q,ot);else wt(K.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,Q,0);M(R)?x(Q):R.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ee(F)}function k(F){let R=F.textures;for(let K=0,pt=R.length;K<pt;K++){let q=R[K];if(M(q)&&q.mipmapsAutoUpdate===!0){let J=y(F),xt=i.get(q).__webglTexture;e.bindTexture(J,xt),x(J),e.unbindTexture()}}}let gt=[];function it(F){if(F.samples>0){if($(F)===!1){let R=F.textures,K=F.width,pt=F.height,q=n.COLOR_BUFFER_BIT,J=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(F),Q=R.length>1;if(Q)for(let vt=0;vt<R.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<R.length;vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let X=i.get(R[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,K,pt,0,0,K,pt,q,n.NEAREST),l===!0&&(gt.length=0,gt.push(n.COLOR_ATTACHMENT0+vt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gt.push(J),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<R.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let X=i.get(R[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,X,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Mt(F){return Math.min(s.maxSamples,F.samples)}function $(F){let R=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Et(F){let R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function rt(F,R){let K=F.colorSpace,pt=F.format,q=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==mr&&K!==_i&&(Me.getTransfer(K)===Pe?(pt!==Jn||q!==vn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",K)),R}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.getTextureUnits=G,this.setTextureUnits=W,this.setTexture2D=j,this.setTexture2DArray=nt,this.setTexture3D=ft,this.setTextureCube=ut,this.rebindTextures=se,this.setupRenderTarget=re,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$,this.dispose=L}function W_(n,t){function e(i,s=_i){let r,o=Me.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===Ga)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ah)return n.RGB;if(i===Jn)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===Bi)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===qa)return n.RG_INTEGER;if(i===Ya)return n.RGBA_INTEGER;if(i===jr||i===Kr||i===$r||i===Qr)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===Ja||i===ja||i===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Qa||i===tl||i===el||i===nl||i===to||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===Qa)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===yl||i===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===bl||i===eo||i===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var X_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ye({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Hn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,S=typeof XRWebGLBinding<"u",m=new Rh,p={},v=e.getContextAttributes(),M=null,x=null,y=[],w=[],_=new It,b=null,E=null,T=new nn;T.viewport=new De;let C=new nn;C.viewport=new De;let P=[T,C],D=new Ua,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=y[B];return j===void 0&&(j=new zs,y[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=y[B];return j===void 0&&(j=new zs,y[B]=j),j.getGripSpace()},this.getHand=function(B){let j=y[B];return j===void 0&&(j=new zs,y[B]=j),j.getHandSpace()};function O(B){let j=w.indexOf(B.inputSource);if(j===-1)return;let nt=y[j];nt!==void 0&&(nt.update(B.inputSource,B.frame,c||o),nt.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let B=0;B<y.length;B++){let j=w[B];j!==null&&(w[B]=null,y[B].disconnect(j))}A=null,L=null,m.reset();for(let B in p)delete p[B];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,x=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ft=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?xi:di,ft=v.stencil?hs:Yn);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new dn(u.textureWidth,u.textureHeight,{format:Jn,type:vn,depthTexture:new gi(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new dn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(B){for(let j=0;j<B.removed.length;j++){let nt=B.removed[j],ft=w.indexOf(nt);ft>=0&&(w[ft]=null,y[ft].disconnect(nt))}for(let j=0;j<B.added.length;j++){let nt=B.added[j],ft=w.indexOf(nt);if(ft===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=w.length){w.push(nt),ft=Pt;break}else if(w[Pt]===null){w[Pt]=nt,ft=Pt;break}if(ft===-1)break}let ut=y[ft];ut&&ut.connect(nt)}}function U(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,nt=B.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),D.near=C.near=T.near=j,D.far=C.far=T.far=nt,(A!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,L=D.far),D.layers.mask=B.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let ft=B.parent,ut=D.cameras;U(D,ft);for(let Pt=0;Pt<ut.length;Pt++)U(ut[Pt],ft);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),z(B,D,ft)};function z(B,j,nt){nt===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(nt.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Bs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(B){return p[B]};let G=null;function W(B,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ft=!1;nt.length!==D.cameras.length&&(D.cameras.length=0,ft=!0);for(let yt=0;yt<nt.length;yt++){let Rt=nt[yt],Bt=null;if(d!==null)Bt=d.getViewport(Rt);else{let At=f.getViewSubImage(u,Rt);Bt=At.viewport,yt===0&&(t.setRenderTargetTextures(x,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(x))}let lt=P[yt];lt===void 0&&(lt=new nn,lt.layers.enable(yt),lt.viewport=new De,P[yt]=lt),lt.matrix.fromArray(Rt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Rt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),yt===0&&(D.matrix.copy(lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ft===!0&&D.cameras.push(lt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let yt=f.getDepthInformation(nt[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,s.renderState)}if(ut&&ut.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let yt=0;yt<nt.length;yt++){let Rt=nt[yt].camera;if(Rt){let Bt=p[Rt];Bt||(Bt=new Ar,p[Rt]=Bt);let lt=f.getCameraImage(Rt);Bt.sourceTexture=lt}}}}for(let nt=0;nt<y.length;nt++){let ft=w[nt],ut=y[nt];ft!==null&&ut!==void 0&&ut.update(ft,j,c||o)}G&&G(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Z=new od;Z.setAnimationLoop(W),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}},Y_=new fe,gd=new de;gd.set(-1,0,0,0,1,0,0,0,1);function Z_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J_(n,t,e,i){let s={},r={};function o(v,M){let x=M.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,M){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let y=M.program;i.updateUBOMapping(v,y);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=n.createBuffer(),x=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,x,y),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],x=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,_=x.length;w<_;w++){let b=x[w];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)h(b[E],w,E,y);else h(b,w,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,x,y){if(u(v,M,x,y)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let T=_[E],C=S(T,!0);f(T,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,M,x){typeof v=="number"||typeof v=="boolean"?M[x]=v:v.isMatrix3?(M[x]=v.elements[0],M[x+1]=v.elements[1],M[x+2]=v.elements[2],M[x+3]=0,M[x+4]=v.elements[3],M[x+5]=v.elements[4],M[x+6]=v.elements[5],M[x+7]=0,M[x+8]=v.elements[6],M[x+9]=v.elements[7],M[x+10]=v.elements[8],M[x+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-x),x):v.toArray(M,x)}function u(v,M,x,y){let w=v.value,_=M+"_"+x;if(Array.isArray(w)){y[_]===void 0&&(y[_]=[]);let b=y[_],E=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(E=!0);return E}return d(w,y,_)}function d(v,M,x){if(M[x]===void 0)return typeof v=="number"||typeof v=="boolean"?M[x]=v:ArrayBuffer.isView(v)?M[x]=v.slice():M[x]=v.clone(),!0;{let y=M[x];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return M[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function g(v){let M=v.uniforms,x=0,y=16;for(let _=0,b=M.length;_<b;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,C=E.length;T<C;T++){let P=E[T],D=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(M[_])||Array.isArray(P.value),L=x;for(let I=0,H=D.length;I<H;I++){let U=D[I],z=S(U,A),G=x%y,W=G%z.boundary,Z=G+W;x+=W,Z!==0&&y-Z<z.storage&&(x+=y-Z),I===0&&(L=x),x+=z.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((x-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let w=x%y;return w>0&&(x+=y-w),v.__size=x,v.__cache={},this}function S(v,M){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):le("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function K_(){return ei===null&&(ei=new Wn(j_,16,16,ki,Zn),ei.name="DFG_LUT",ei.minFilter=We,ei.magFilter=We,ei.wrapS=Kn,ei.wrapT=Kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var El=class{constructor(t={}){let{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let S=d,m=new Set([Ya,qa,Xa]),p=new Set([vn,Yn,js,hs,Ha,Wa]),v=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,w=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,P=null,D=null,A=null,L=null;this._outputColorSpace=An;let O=0,I=0,H=null,U=-1,z=null,G=new De,W=new De,Z=null,B=new zt(0),j=0,nt=e.width,ft=e.height,ut=1,Pt=null,Zt=null,yt=new De(0,0,nt,ft),Rt=new De(0,0,nt,ft),Bt=!1,lt=new yn,At=new ha,Ct=!1,dt=!1,wt=new fe,kt=new V,Lt=new De,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function re(){return H===null?ut:1}let k=i;function gt(N,Y){return e.getContext(N,Y)}let it,Mt,$,Et,rt,at,F,R,K,pt,q,J,xt,Q,ot,vt,X,st,tt,_t,Tt,St,Ot;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),k===null){let Y="webgl2";if(k=gt(Y,N),k===null)throw gt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(N){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ue("WebGLRenderer: "+N.message),N}function jt(){it=new lx(k),it.init(),Tt=new W_(k,it),Mt=new K1(k,it,t,Tt),$=new G_(k,it),Mt.reversedDepthBuffer&&u&&$.buffers.depth.setReversed(!0),D=k.createFramebuffer(),A=k.createFramebuffer(),L=k.createFramebuffer(),Et=new ux(k),rt=new C_,at=new H_(k,it,$,rt,Mt,Tt,Et),F=new ax(T),R=new d0(k),St=new J1(k,R),K=new cx(k,R,Et,St),pt=new dx(k,K,R,St,Et),st=new fx(k,Mt,at),ot=new $1(rt),q=new E_(T,F,it,Mt,St,ot),J=new Z_(T,rt),xt=new P_,Q=new F_(it),X=new Z1(T,F,$,pt,g,l),vt=new V_(T,pt,Mt),Ot=new J_(k,Et,Mt,$),tt=new j1(k,it,Et),_t=new hx(k,it,Et),Et.programs=q.programs,T.capabilities=Mt,T.extensions=it,T.properties=rt,T.renderLists=xt,T.shadowMap=vt,T.state=$,T.info=Et}S!==vn&&(E=new mx(S,e.width,e.height,a,s,r));let bt=new Ph(T,k);this.xr=bt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=it.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=it.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(N){N!==void 0&&(ut=N,this.setSize(nt,ft,!1))},this.getSize=function(N){return N.set(nt,ft)},this.setSize=function(N,Y,mt=!0){if(bt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=N,ft=Y,e.width=Math.floor(N*ut),e.height=Math.floor(Y*ut),mt===!0&&(e.style.width=N+"px",e.style.height=Y+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(nt*ut,ft*ut).floor()},this.setDrawingBufferSize=function(N,Y,mt){nt=N,ft=Y,ut=mt,e.width=Math.floor(N*mt),e.height=Math.floor(Y*mt),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(S===vn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(G)},this.getViewport=function(N){return N.copy(yt)},this.setViewport=function(N,Y,mt,ct){N.isVector4?yt.set(N.x,N.y,N.z,N.w):yt.set(N,Y,mt,ct),$.viewport(G.copy(yt).multiplyScalar(re()).round())},this.getScissor=function(N){return N.copy(Rt)},this.setScissor=function(N,Y,mt,ct){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,Y,mt,ct),$.scissor(W.copy(Rt).multiplyScalar(re()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(N){$.setScissorTest(Bt=N)},this.setOpaqueSort=function(N){Pt=N},this.setTransparentSort=function(N){Zt=N},this.getClearColor=function(N){return N.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,mt=!0){let ct=0;if(N){let ht=!1;if(H!==null){let Nt=H.texture.format;ht=m.has(Nt)}if(ht){let Nt=H.texture.type,Wt=p.has(Nt),Ft=X.getClearColor(),qt=X.getClearAlpha(),Qt=Ft.r,he=Ft.g,pe=Ft.b;Wt?(v[0]=Qt,v[1]=he,v[2]=pe,v[3]=qt,k.clearBufferuiv(k.COLOR,0,v)):(M[0]=Qt,M[1]=he,M[2]=pe,M[3]=qt,k.clearBufferiv(k.COLOR,0,M))}else ct|=k.COLOR_BUFFER_BIT}Y&&(ct|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),X.dispose(),xt.dispose(),Q.dispose(),at.dispose(),rt.dispose(),F.dispose(),pt.dispose(),K.dispose(),St.dispose(),Ot.dispose(),q.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",So),bt.removeEventListener("sessionend",et),Vt.stop()};function Dt(N){N.preventDefault(),fh("WebGLRenderer: Context Lost."),C=!0}function $t(){fh("WebGLRenderer: Context Restored."),C=!1;let N=Et.autoReset,Y=vt.enabled,mt=vt.autoUpdate,ct=vt.needsUpdate,ht=vt.type;jt(),Et.autoReset=N,vt.enabled=Y,vt.autoUpdate=mt,vt.needsUpdate=ct,vt.type=ht}function Ut(N){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function oe(N){let Y=N.target;Y.removeEventListener("dispose",oe),Ee(Y)}function Ee(N){Sn(N),rt.remove(N)}function Sn(N){let Y=rt.get(N).programs;Y!==void 0&&(Y.forEach(function(mt){q.releaseProgram(mt)}),N.isShaderMaterial&&q.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,mt,ct,ht,Nt){Y===null&&(Y=ee);let Wt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Ft=ri(N,Y,mt,ct,ht);$.setMaterial(ct,Wt);let qt=mt.index,Qt=1;if(ct.wireframe===!0){if(qt=K.getWireframeAttribute(mt),qt===void 0)return;Qt=2}let he=mt.drawRange,pe=mt.attributes.position,Kt=he.start*Qt,ge=(he.start+he.count)*Qt;Nt!==null&&(Kt=Math.max(Kt,Nt.start*Qt),ge=Math.min(ge,(Nt.start+Nt.count)*Qt)),qt!==null?(Kt=Math.max(Kt,0),ge=Math.min(ge,qt.count)):pe!=null&&(Kt=Math.max(Kt,0),ge=Math.min(ge,pe.count));let Ve=ge-Kt;if(Ve<0||Ve===1/0)return;St.setup(ht,ct,Ft,mt,qt);let be,we=tt;if(qt!==null&&(be=R.get(qt),we=_t,we.setIndex(be)),ht.isMesh)ct.wireframe===!0?($.setLineWidth(ct.wireframeLinewidth*re()),we.setMode(k.LINES)):we.setMode(k.TRIANGLES);else if(ht.isLine){let Qe=ct.linewidth;Qe===void 0&&(Qe=1),$.setLineWidth(Qe*re()),ht.isLineSegments?we.setMode(k.LINES):ht.isLineLoop?we.setMode(k.LINE_LOOP):we.setMode(k.LINE_STRIP)}else ht.isPoints?we.setMode(k.POINTS):ht.isSprite&&we.setMode(k.TRIANGLES);if(ht.isBatchedMesh)if(it.get("WEBGL_multi_draw"))we.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Qe=ht._multiDrawStarts,te=ht._multiDrawCounts,Le=ht._multiDrawCount,ve=qt?R.get(qt).bytesPerElement:1,qi=rt.get(ct).currentProgram.getUniforms();for(let cn=0;cn<Le;cn++)qi.setValue(k,"_gl_DrawID",cn),we.render(Qe[cn]/ve,te[cn])}else if(ht.isInstancedMesh)we.renderInstances(Kt,Ve,ht.count);else if(mt.isInstancedBufferGeometry){let Qe=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,te=Math.min(mt.instanceCount,Qe);we.renderInstances(Kt,Ve,te)}else we.render(Kt,Ve)};function Ln(N,Y,mt,ct){P!==null&&N.isNodeMaterial&&P.setObject(ct,N),Ct===!0&&ot.setState(N,mt,!1),N.transparent===!0&&N.side===Fe&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,ae(N,Y,ct),N.side=Oi,N.needsUpdate=!0,ae(N,Y,ct),N.side=Fe):ae(N,Y,ct)}this.compile=function(N,Y,mt=null){mt===null&&(mt=N),P!==null&&P.renderStart(N,Y,mt),w=Q.get(mt),w.init(Y),b.push(w),mt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Y.layers)&&(w.pushLight(ht),ht.castShadow&&w.pushShadow(ht))}),N!==mt&&N.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Y.layers)&&(w.pushLight(ht),ht.castShadow&&w.pushShadow(ht))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,Ct=ot.init(this.clippingPlanes,dt),Ct===!0&&ot.setGlobalState(this.clippingPlanes,Y),P!==null&&vt.render(w.state.shadowsArray,mt,Y);let ct=new Set;return N.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Nt=ht.material;if(Nt)if(Array.isArray(Nt))for(let Wt=0;Wt<Nt.length;Wt++){let Ft=Nt[Wt];Ln(Ft,mt,Y,ht),ct.add(Ft)}else Ln(Nt,mt,Y,ht),ct.add(Nt)}),w=b.pop(),P!==null&&P.renderEnd(),ct},this.compileAsync=function(N,Y,mt=null){let ct=this.compile(N,Y,mt);return new Promise(ht=>{function Nt(){if(ct.forEach(function(Wt){let qt=rt.get(Wt).currentProgram;(qt===void 0||qt.isReady())&&ct.delete(Wt)}),ct.size===0){ht(N);return}setTimeout(Nt,10)}it.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ze=null;function lc(N){ze&&ze(N)}function So(){Vt.stop()}function et(){Vt.start()}let Vt=new od;Vt.setAnimationLoop(lc),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(N){ze=N,bt.setAnimationLoop(N),N===null?Vt.stop():Vt.start()},bt.addEventListener("sessionstart",So),bt.addEventListener("sessionend",et),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(N,Y);let mt=bt.enabled===!0&&bt.isPresenting===!0,ct=E!==null&&(H===null||mt)&&E.begin(T,H);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Y),Y=bt.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,Y,H),w=Q.get(N,b.length),w.init(Y),w.state.textureUnits=at.getTextureUnits(),b.push(w),wt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?At.setFromArrayCamera(Y):lt.setFromProjectionMatrix(wt,Nn,Y.reversedDepth),dt=this.localClippingEnabled,Ct=ot.init(this.clippingPlanes,dt),y=xt.get(N,_.length),y.init(),_.push(y),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Wt=T.xr.getDepthSensingMesh();Wt!==null&&Ht(Wt,Y,-1/0,T.sortObjects)}Ht(N,Y,0,T.sortObjects),y.finish(),P!==null&&P.updateLights(w.state.lightsArray),T.sortObjects===!0&&y.sort(Pt,Zt),se=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,se&&X.addToRenderList(y,N),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&ot.beginShadows();let ht=w.state.shadowsArray;if(vt.render(ht,N,Y),Ct===!0&&ot.endShadows(),(ct&&E.hasRenderPass())===!1){let Wt=y.opaque,Ft=y.transmissive;if(w.setupLights(),Y.isArrayCamera){let qt=Y.cameras;if(Ft.length>0)for(let Qt=0,he=qt.length;Qt<he;Qt++){let pe=qt[Qt];ne(Wt,Ft,N,pe)}se&&X.render(N);for(let Qt=0,he=qt.length;Qt<he;Qt++){let pe=qt[Qt];Gt(y,N,pe,pe.viewport)}}else Ft.length>0&&ne(Wt,Ft,N,Y),se&&X.render(N),Gt(y,N,Y)}H!==null&&I===0&&(at.updateMultisampleRenderTarget(H),at.updateRenderTargetMipmap(H)),ct&&E.end(T),N.isScene===!0&&N.onAfterRender(T,N,Y),St.resetDefaultState(),U=-1,z=null,b.pop(),b.length>0?(w=b[b.length-1],at.setTextureUnits(w.state.textureUnits),Ct===!0&&ot.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,P!==null&&P.renderEnd()};function Ht(N,Y,mt,ct){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)mt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let Wt=Y.isArrayCamera?At:lt;if(!N.frustumCulled||N.intersectsFrustum(Wt)){ct&&Lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(wt);let Ft=pt.update(N),qt=N.material;qt.visible&&y.push(N,Ft,qt,mt,Lt.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){let Wt=Y.isArrayCamera?At:lt;if(!N.frustumCulled||N.intersectsFrustum(Wt)){let Ft=pt.update(N),qt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Lt.copy(N.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Lt.copy(Ft.boundingSphere.center)),Lt.applyMatrix4(N.matrixWorld).applyMatrix4(wt)),Array.isArray(qt)){let Qt=Ft.groups;for(let he=0,pe=Qt.length;he<pe;he++){let Kt=Qt[he],ge=qt[Kt.materialIndex];ge&&ge.visible&&y.push(N,Ft,ge,mt,Lt.z,Kt,Y)}}else qt.visible&&y.push(N,Ft,qt,mt,Lt.z,null,Y)}}}let Nt=N.children;for(let Wt=0,Ft=Nt.length;Wt<Ft;Wt++)Ht(Nt[Wt],Y,mt,ct)}function Gt(N,Y,mt,ct){let{opaque:ht,transmissive:Nt,transparent:Wt}=N;w.setupLightsView(mt),Ct===!0&&ot.setGlobalState(T.clippingPlanes,mt),ct&&$.viewport(G.copy(ct)),ht.length>0&&ie(ht,Y,mt),Nt.length>0&&ie(Nt,Y,mt),Wt.length>0&&ie(Wt,Y,mt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ne(N,Y,mt,ct){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ct.id]===void 0){let Kt=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ct.id]=new dn(1,1,{generateMipmaps:!0,type:Kt?Zn:vn,minFilter:mn,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Nt=w.state.transmissionRenderTarget[ct.id],Wt=ct.viewport||G;Nt.setSize(Wt.z*T.transmissionResolutionScale,Wt.w*T.transmissionResolutionScale);let Ft=T.getRenderTarget(),qt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(Nt),T.getClearColor(B),j=T.getClearAlpha(),j<1&&T.setClearColor(16777215,.5),T.clear(),se&&X.render(mt);let he=T.toneMapping;T.toneMapping=ti;let pe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),w.setupLightsView(ct),Ct===!0&&ot.setGlobalState(T.clippingPlanes,ct),ie(N,mt,ct),at.updateMultisampleRenderTarget(Nt),at.updateRenderTargetMipmap(Nt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ge=0,Ve=Y.length;ge<Ve;ge++){let be=Y[ge],{object:we,geometry:Qe,material:te,group:Le}=be;if(te.side===Fe&&we.layers.test(ct.layers)){let ve=te.side;te.side=pn,te.needsUpdate=!0,Te(we,mt,ct,Qe,te,Le),te.side=ve,te.needsUpdate=!0,Kt=!0}}Kt===!0&&(at.updateMultisampleRenderTarget(Nt),at.updateRenderTargetMipmap(Nt))}T.setRenderTarget(Ft,qt,Qt),T.setClearColor(B,j),pe!==void 0&&(ct.viewport=pe),T.toneMapping=he}function ie(N,Y,mt){let ct=Y.isScene===!0?Y.overrideMaterial:null;for(let ht=0,Nt=N.length;ht<Nt;ht++){let Wt=N[ht],{object:Ft,geometry:qt,group:Qt}=Wt,he=Wt.material;he.allowOverride===!0&&ct!==null&&(he=ct),Ft.layers.test(mt.layers)&&Te(Ft,Y,mt,qt,he,Qt)}}function Te(N,Y,mt,ct,ht,Nt){P!==null&&ht.isNodeMaterial&&P.setObject(N,ht),N.onBeforeRender(T,Y,mt,ct,ht,Nt),N.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ht.onBeforeRender(T,Y,mt,ct,N,Nt),ht.transparent===!0&&ht.side===Fe&&ht.forceSinglePass===!1?(ht.side=pn,ht.needsUpdate=!0,T.renderBufferDirect(mt,Y,ct,ht,N,Nt),ht.side=Oi,ht.needsUpdate=!0,T.renderBufferDirect(mt,Y,ct,ht,N,Nt),ht.side=Fe):T.renderBufferDirect(mt,Y,ct,ht,N,Nt),N.onAfterRender(T,Y,mt,ct,ht,Nt)}function Re(N){let Y=0;for(let mt of N)mt.texture!==null&&Y++;return Y}function ae(N,Y,mt){Y.isScene!==!0&&(Y=ee);let ct=rt.get(N),ht=w.state.lights,Nt=w.state.shadowsArray,Wt=ht.state.version,Ft=q.getParameters(N,ht.state,Nt,Y,mt,w.state.lightProbeGridArray),qt=q.getProgramCacheKey(Ft),Qt=ct.programs;ct.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,ct.fog=Y.fog;let he=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ct.envMap=F.get(N.envMap||ct.environment,he),ct.envMapRotation=ct.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Qt===void 0&&(N.addEventListener("dispose",oe),Qt=new Map,ct.programs=Qt,ct.programVariants=new Map);let pe=Qt.get(qt);if(pe!==void 0){if(ct.currentProgram===pe&&ct.lightsStateVersion===Wt)return xn(N,Ft),pe}else Ft.uniforms=q.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,mt,Ft),N.onBeforeCompile(Ft,T),pe=q.acquireProgram(Ft,qt),Qt.set(qt,pe),ct.uniforms=Ft.uniforms;let Kt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=ot.uniform),xn(N,Ft),ct.needsLights=Jt(N),ct.lightsStateVersion=Wt,ct.needsLights&&(Kt.ambientLightColor.value=ht.state.ambient,Kt.lightProbe.value=ht.state.probe,Kt.sunLights.value=ht.state.sun,Kt.sunLightShadows.value=ht.state.sunShadow,Kt.directionalLights.value=ht.state.directional,Kt.directionalLightShadows.value=ht.state.directionalShadow,Kt.spotLights.value=ht.state.spot,Kt.spotLightShadows.value=ht.state.spotShadow,Kt.rectAreaLights.value=ht.state.rectArea,Kt.ltc_1.value=ht.state.rectAreaLTC1,Kt.ltc_2.value=ht.state.rectAreaLTC2,Kt.pointLights.value=ht.state.point,Kt.pointLightShadows.value=ht.state.pointShadow,Kt.hemisphereLights.value=ht.state.hemi,Kt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Kt.sunShadowCascade.value=ht.state.sunShadowCascade,Kt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Kt.spotLightMatrix.value=ht.state.spotLightMatrix,Kt.spotLightMap.value=ht.state.spotLightMap,Kt.pointShadowMatrix.value=ht.state.pointShadowMatrix),ct.numLightProbeGrids=Re(w.state.lightProbeGridArray),ct.currentProgram=pe,ct.uniformsList=null,pe}function Ne(N,Y,mt,ct,ht){let Nt=rt.get(N),Wt=Nt.currentProgram.id+","+ct+","+ht,Ft=Nt.programVariants.get(Wt);return Ft===void 0?(Ft=ae(N,Y,mt),Nt.programVariants.set(Wt,Ft)):(Nt.currentProgram=Ft,Nt.uniformsList=null,Nt.outputColorSpace=ct,Nt.toneMapping=ht),Ft}function He(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=Ks.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function xn(N,Y){let mt=rt.get(N);mt.outputColorSpace=Y.outputColorSpace,mt.batching=Y.batching,mt.batchingColor=Y.batchingColor,mt.instancing=Y.instancing,mt.instancingColor=Y.instancingColor,mt.instancingMorph=Y.instancingMorph,mt.skinning=Y.skinning,mt.morphTargets=Y.morphTargets,mt.morphNormals=Y.morphNormals,mt.morphColors=Y.morphColors,mt.morphTargetsCount=Y.morphTargetsCount,mt.numClippingPlanes=Y.numClippingPlanes,mt.numIntersection=Y.numClipIntersection,mt.vertexAlphas=Y.vertexAlphas,mt.vertexTangents=Y.vertexTangents,mt.toneMapping=Y.toneMapping}function ri(N,Y,mt,ct,ht){Y.isScene!==!0&&(Y=ee),at.resetTextureUnits();let Nt=Y.fog,Wt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?Y.environment:null,Ft=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Me.workingColorSpace,qt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Qt=F.get(ct.envMap||Wt,qt),he=ct.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pe=!!mt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!mt.morphAttributes.position,ge=!!mt.morphAttributes.normal,Ve=!!mt.morphAttributes.color,be=ti;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(be=T.toneMapping);let we=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Qe=we!==void 0?we.length:0,te=rt.get(ct),Le=w.state.lights;if(Ct===!0&&(dt===!0||N!==z)){let Be=N===z&&ct.id===U;ot.setState(ct,N,Be)}let ve=!1,qi=!1;ct.version===te.__version?te.needsLights&&te.lightsStateVersion!==Le.state.version||ht.isBatchedMesh&&te.batching===!1||!ht.isBatchedMesh&&te.batching===!0||ht.isBatchedMesh&&te.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&te.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&te.instancing===!1||!ht.isInstancedMesh&&te.instancing===!0||ht.isSkinnedMesh&&te.skinning===!1||!ht.isSkinnedMesh&&te.skinning===!0||ht.isInstancedMesh&&te.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&te.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&te.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&te.instancingMorph===!1&&ht.morphTexture!==null||te.envMap!==Qt||ct.fog===!0&&te.fog!==Nt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ot.numPlanes||te.numIntersection!==ot.numIntersection)||te.vertexAlphas!==he||te.vertexTangents!==pe||te.morphTargets!==Kt||te.morphNormals!==ge||te.morphColors!==Ve||te.morphTargetsCount!==Qe||te.numLightProbeGrids!==Re(w.state.lightProbeGridArray)?ve=!0:(te.outputColorSpace!==Ft||te.toneMapping!==be)&&(qi=!0):(ve=!0,te.__version=ct.version);let cn=te.currentProgram;(ve===!0||qi===!0)&&(cn=qi===!0?Ne(ct,Y,ht,Ft,be):ae(ct,Y,ht),P&&ct.isNodeMaterial&&P.onUpdateProgram(ct,cn,te));let wo=!1,bi=!1,Yi=!1,Ae=cn.getUniforms(),on=te.uniforms;if($.useProgram(cn.program)&&(wo=!0,bi=!0,Yi=!0),ct.id!==U&&(U=ct.id,bi=!0),wo||z!==N){$.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ae.setValue(k,"projectionMatrix",N.projectionMatrix),Ae.setValue(k,"viewMatrix",N.matrixWorldInverse);let tn=Ae.map.cameraPosition;tn!==void 0&&tn.setValue(k,kt.setFromMatrixPosition(N.matrixWorld)),Mt.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),z!==N&&(z=N,bi=!0,Yi=!0)}if(te.needsLights&&(Le.state.sunShadowMap.length>0&&Ae.setValue(k,"sunShadowMap",Le.state.sunShadowMap,at),Le.state.directionalShadowMap.length>0&&Ae.setValue(k,"directionalShadowMap",Le.state.directionalShadowMap,at),Le.state.spotShadowMap.length>0&&Ae.setValue(k,"spotShadowMap",Le.state.spotShadowMap,at),Le.state.pointShadowMap.length>0&&Ae.setValue(k,"pointShadowMap",Le.state.pointShadowMap,at)),ht.isSkinnedMesh){Ae.setOptional(k,ht,"bindMatrix"),Ae.setOptional(k,ht,"bindMatrixInverse");let Be=ht.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ae.setValue(k,"boneTexture",Be.boneTexture,at))}ht.isBatchedMesh&&(Ae.setOptional(k,ht,"batchingTexture"),Ae.setValue(k,"batchingTexture",ht._matricesTexture,at),Ae.setOptional(k,ht,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",ht._indirectTexture,at),Ae.setOptional(k,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",ht._colorsTexture,at));let Bn=mt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&st.update(ht,mt,cn),(bi||te.receiveShadow!==ht.receiveShadow)&&(te.receiveShadow=ht.receiveShadow,Ae.setValue(k,"receiveShadow",ht.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=K_()),bi){if(Ae.setValue(k,"toneMappingExposure",T.toneMappingExposure),te.needsLights&&Xt(on,Yi),Nt&&ct.fog===!0&&J.refreshFogUniforms(on,Nt),J.refreshMaterialUniforms(on,ct,ut,ft,w.state.transmissionRenderTarget[N.id]),te.needsLights&&te.numLightProbeGrids>0){let Be=x,tn=0;for(let oi of w.state.lightProbeGridArray)oi.texture!==null&&(Be.textures[tn]=oi.texture,Be.min[tn]=oi.boundingBox.min,Be.max[tn]=oi.boundingBox.max,Be.resolution[tn]=oi.resolution,tn++);for(let oi in Be)Be[oi].length=tn;on.probesSH.value=Be.textures,on.probesMin.value=Be.min,on.probesMax.value=Be.max,on.probesResolution.value=Be.resolution}Ks.upload(k,He(te),on,at)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Ks.upload(k,He(te),on,at),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ae.setValue(k,"center",ht.center),Ae.setValue(k,"modelViewMatrix",ht.modelViewMatrix),Ae.setValue(k,"normalMatrix",ht.normalMatrix),Ae.setValue(k,"modelMatrix",ht.matrixWorld),ct.uniformsGroups!==void 0){let Be=ct.uniformsGroups;for(let tn=0,oi=Be.length;tn<oi;tn++){let hu=Be[tn];Ot.update(hu,cn),Ot.bind(hu,cn)}}return cn}function Xt(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function Jt(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,Y,mt){let ct=rt.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),rt.get(N.texture).__webglTexture=Y,rt.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:mt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){let mt=rt.get(N);mt.__webglFramebuffer=Y,mt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,mt=0){H=N,O=Y,I=mt;let ct=null,ht=!1,Nt=!1;if(N){let Ft=rt.get(N);if(Ft.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(k.FRAMEBUFFER,Ft.__webglFramebuffer),G.copy(N.viewport),W.copy(N.scissor),Z=N.scissorTest,$.viewport(G),$.scissor(W),$.setScissorTest(Z),U=-1;return}else if(Ft.__webglFramebuffer===void 0)at.setupRenderTarget(N);else if(Ft.__hasExternalTextures)at.rebindTextures(N,rt.get(N.texture).__webglTexture,rt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let he=N.depthTexture;if(Ft.__boundDepthTexture!==he){if(he!==null&&rt.has(he)&&(N.width!==he.image.width||N.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(N)}}let qt=N.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);let Qt=rt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Qt[Y])?ct=Qt[Y][mt]:ct=Qt[Y],ht=!0):N.samples>0&&at.useMultisampledRTT(N)===!1?ct=rt.get(N).__webglMultisampledFramebuffer:Array.isArray(Qt)?ct=Qt[mt]:ct=Qt,G.copy(N.viewport),W.copy(N.scissor),Z=N.scissorTest}else G.copy(yt).multiplyScalar(ut).floor(),W.copy(Rt).multiplyScalar(ut).floor(),Z=Bt;if(mt!==0&&(ct=D),$.bindFramebuffer(k.FRAMEBUFFER,ct)&&$.drawBuffers(N,ct),$.viewport(G),$.scissor(W),$.setScissorTest(Z),ht){let Ft=rt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ft.__webglTexture,mt)}else if(Nt){let Ft=Y;for(let qt=0;qt<N.textures.length;qt++){let Qt=rt.get(N.textures[qt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+qt,Qt.__webglTexture,mt,Ft)}}else if(N!==null&&mt!==0){let Ft=rt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,mt)}U=-1};function ye(N){let Y=rt.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=Mt.textureFormatReadable(N.format),Y.__typeReadable=Mt.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,mt,ct,ht,Nt,Wt,Ft=0){if(!(N&&N.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=rt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt],Array.isArray(qt)&&(qt=qt[0])),qt){$.bindFramebuffer(k.FRAMEBUFFER,qt);try{let Qt=N.textures[Ft],he=Qt.format,pe=Qt.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let Kt=ye(Qt);if(Kt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-ct&&mt>=0&&mt<=N.height-ht&&k.readPixels(Y,mt,ct,ht,Tt.convert(he),Tt.convert(pe),Nt)}finally{let Qt=H!==null?rt.get(H).__webglFramebuffer:null;$.bindFramebuffer(k.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(N,Y,mt,ct,ht,Nt,Wt,Ft=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=rt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt],Array.isArray(qt)&&(qt=qt[0])),qt)if(Y>=0&&Y<=N.width-ct&&mt>=0&&mt<=N.height-ht){$.bindFramebuffer(k.FRAMEBUFFER,qt);let Qt=N.textures[Ft],he=Qt.format,pe=Qt.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let Kt=ye(Qt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(Y,mt,ct,ht,Tt.convert(he),Tt.convert(pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ve=H!==null?rt.get(H).__webglFramebuffer:null;$.bindFramebuffer(k.FRAMEBUFFER,Ve);let be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ef(k,be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ge),k.deleteSync(be),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,mt=0){let ct=Math.pow(2,-mt),ht=Math.floor(N.image.width*ct),Nt=Math.floor(N.image.height*ct),Wt=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;at.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,mt,0,0,Wt,Ft,ht,Nt),$.unbindTexture()},this.copyTextureToTexture=function(N,Y,mt=null,ct=null,ht=0,Nt=0){let Wt,Ft,qt,Qt,he,pe,Kt,ge,Ve,be=N.isCompressedTexture?N.mipmaps[Nt]:N.image;if(mt!==null)Wt=mt.max.x-mt.min.x,Ft=mt.max.y-mt.min.y,qt=mt.isBox3?mt.max.z-mt.min.z:1,Qt=mt.min.x,he=mt.min.y,pe=mt.isBox3?mt.min.z:0;else{let Ae=Math.pow(2,-ht);Wt=Math.floor(be.width*Ae),Ft=Math.floor(be.height*Ae),N.isDataArrayTexture?qt=be.depth:N.isData3DTexture?qt=Math.floor(be.depth*Ae):qt=1,Qt=0,he=0,pe=0}ct!==null?(Kt=ct.x,ge=ct.y,Ve=ct.z):(Kt=0,ge=0,Ve=0);let we=Tt.convert(Y.format),Qe=Tt.convert(Y.type),te;Y.isData3DTexture?(at.setTexture3D(Y,0),te=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(at.setTexture2DArray(Y,0),te=k.TEXTURE_2D_ARRAY):(at.setTexture2D(Y,0),te=k.TEXTURE_2D),$.activeTexture(k.TEXTURE0),$.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),$.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),$.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);let Le=$.getParameter(k.UNPACK_ROW_LENGTH),ve=$.getParameter(k.UNPACK_IMAGE_HEIGHT),qi=$.getParameter(k.UNPACK_SKIP_PIXELS),cn=$.getParameter(k.UNPACK_SKIP_ROWS),wo=$.getParameter(k.UNPACK_SKIP_IMAGES);$.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),$.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),$.pixelStorei(k.UNPACK_SKIP_PIXELS,Qt),$.pixelStorei(k.UNPACK_SKIP_ROWS,he),$.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let bi=N.isDataArrayTexture||N.isData3DTexture,Yi=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){let Ae=rt.get(N),on=rt.get(Y),Bn=rt.get(Ae.__renderTarget),Be=rt.get(on.__renderTarget);$.bindFramebuffer(k.READ_FRAMEBUFFER,Bn.__webglFramebuffer),$.bindFramebuffer(k.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let tn=0;tn<qt;tn++)bi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(N).__webglTexture,ht,pe+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(Y).__webglTexture,Nt,Ve+tn)),k.blitFramebuffer(Qt,he,Qt+Wt,he+Ft,Kt,ge,Kt+Wt,ge+Ft,k.DEPTH_BUFFER_BIT,k.NEAREST);$.bindFramebuffer(k.READ_FRAMEBUFFER,null),$.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ht!==0||N.isRenderTargetTexture||rt.has(N)){let Ae=rt.get(N),on=rt.get(Y);$.bindFramebuffer(k.READ_FRAMEBUFFER,A),$.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let Bn=0;Bn<qt;Bn++)bi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,ht,pe+Bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,ht),Yi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,Nt,Ve+Bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,Nt),ht!==0?k.blitFramebuffer(Qt,he,Qt+Wt,he+Ft,Kt,ge,Kt+Wt,ge+Ft,k.COLOR_BUFFER_BIT,k.NEAREST):Yi?k.copyTexSubImage3D(te,Nt,Kt,ge,Ve+Bn,Qt,he,Wt,Ft):k.copyTexSubImage2D(te,Nt,Kt,ge,Qt,he,Wt,Ft);$.bindFramebuffer(k.READ_FRAMEBUFFER,null),$.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yi?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(te,Nt,Kt,ge,Ve,Wt,Ft,qt,we,Qe,be.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(te,Nt,Kt,ge,Ve,Wt,Ft,qt,we,be.data):k.texSubImage3D(te,Nt,Kt,ge,Ve,Wt,Ft,qt,we,Qe,be):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Kt,ge,Wt,Ft,we,Qe,be.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Kt,ge,be.width,be.height,we,be.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Kt,ge,Wt,Ft,we,Qe,be);$.pixelStorei(k.UNPACK_ROW_LENGTH,Le),$.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve),$.pixelStorei(k.UNPACK_SKIP_PIXELS,qi),$.pixelStorei(k.UNPACK_SKIP_ROWS,cn),$.pixelStorei(k.UNPACK_SKIP_IMAGES,wo),Nt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&k.generateMipmap(te),$.unbindTexture()},this.initRenderTarget=function(N){rt.get(N).__webglFramebuffer===void 0&&at.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?at.setTextureCube(N,0):N.isData3DTexture?at.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?at.setTexture2DArray(N,0):at.setTexture2D(N,0),$.unbindTexture()},this.resetState=function(){O=0,I=0,H=null,$.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var ao=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],$_={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Pl(n,t){return $_[t]?.[n]??"#8b989d"}var lo=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Q_(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var X2=Float32Array.from({length:65536},(n,t)=>Q_(t));var co=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],ty=ao[0];function xd(){let n=[],t=[],e=new V,i=new an;function s(u,d,g,S="hull"){n.push(...u,...d,...g),t.push(S)}function r(u,d,g,S,m){s(u,d,g,m),s(u,g,S,m)}function o(u,d="hull"){let g=u[0].length;for(let S=1;S<u.length;S++)for(let m=0;m<g;m++){let p=(m+1)%g;r(u[S-1][m],u[S-1][p],u[S][p],u[S][m],typeof d=="function"?d(m,S):d)}for(let S of[u[0],u.at(-1)])for(let m=2;m<g;m++)s(S[0],S[m-1],S[m],typeof d=="function"?d(0,0):d)}function a(u,d,g,S,m,p,v="steel",M=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,w])=>[u+y*S*.5*(x?M:1),d+x*m,g+w*p*.5*(x?M:1)])),v)}function l(u,d,g,S="ink",m=4){e.set(...d).sub(new V(...u)).normalize(),i.setFromUnitVectors(new V(0,1,0),e),o([u,d].map(p=>Array.from({length:m},(v,M)=>{let x=(M+.5)*Math.PI*2/m;return new V(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new V(...p)).toArray()})),S)}function c(u,d,g,S,m,p,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([M,x])=>Array.from({length:10},(y,w)=>{let _=w*Math.PI/5;return[u+S*x*Math.cos(_),d+m*x*Math.sin(_),g+M*p]})),v)}function h(u,d,g,S){a(u,d,g,.18*S,.13*S,1.4*S,"white"),a(u,d+.06*S,g-.14*S,1.4*S,.055*S,.28*S,"light"),a(u,d+.09*S,g+.55*S,.64*S,.06*S,.14*S,"mark"),a(u,d+.12*S,g-.27*S,.12*S,.035*S,.27*S,"ink")}function f(u=ty){let d=new Se,g=[],S=new zt;for(let m of t){let p=co.indexOf(m);S.set(p<0?m:u[p]);for(let v=0;v<3;v++)g.push(S.r,S.g,S.b)}return d.setAttribute("position",new ce(n,3)),d.setAttribute("color",new ce(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:h,geometry:f}}var j2=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ge=[-1,1];function zi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var Mn=(n,t)=>n-(t-1)/2,_d={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function ey(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(h,f,u,d,g,S)=>n.quad(t(h-d,u,f-g),t(h+d,u,f-g),t(h+d,u,f+g),t(h-d,u,f+g),S);for(let h=0;h<s;h++){let f=Mn(h%r,r)*a,u=Mn(Math.floor(h/r),o)*l;c(f,u,.163,.43*a,.42*l,"light"),s<=12&&(c(f,u,.166,.34*a,.32*l,"facet"),c(f,u-.31*l,.168,.19*a,.049*l,"steel"))}}function ny(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,h=(u,d,g)=>t(u,c+.54*g+d,g-.54*d),f=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>h(d*o*r*1.12,g*l*a*1.22,u));n.skin([f(-.42),f(.4),f(.49)],(u,d)=>d?d===2?"steel":u===2?"hull":"facet":"light");for(let u=0;u<i;u++){let d=Mn(u%r,r)*o*2.15,g=Mn(Math.floor(u/r),l)*a*2.36,S=(m,p)=>h(d+m*o*.76,g+p*a*.78,.496);n.quad(S(-1,-1),S(1,-1),S(1,1),S(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=Mn(l%r,r)*o*2.15,h=.43+Math.floor(l/r)*a*2.36,f=(u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,S])=>t(c+g*o*d,h+.54*u+S*a*d,u-.54*S*a*d));n.skin([f(-.42,.9),f(-.36,1),f(.41,1),f(.49,1),f(.49,.72)],(u,d)=>d?d===1?"steel":d===2?u===2?"hull":"facet":"light":"ink")}}function iy(n,t,e,i,s){let r=(a,l,c,h)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,h-.12],[.61*l,h],[-.61*l,h],[-.86*l,h-.12],[-l,c+.19]].map(([f,u])=>t(f,a,u));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=Mn(a,i)*o*2.24,c=(f,u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,S])=>t(l+g*o*u,.33+.12*f+S*d,f));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(f,u)=>u?f===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(f,u)=>u?u===1?"steel":u===3?"ink":f===2?"light":"facet":"ink");let h=(f,u)=>t(l+f*o*(.83-.32*u),.33+.12*(.52+.79*u)+.082-.027*u,.52+.79*u);n.quad(h(-.26,0),h(.26,0),h(.26,1),h(-.26,1),"glass")}}function Vi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:h}=t,f=(x,y,w)=>[e+r*(a*x+o*w),i+y*r,s+r*(a*w-o*x)],u=(x,y,w,_,b,E,T,C=1)=>n.box(...f(x,y,w),r*(o?E:_),r*b,r*(o?_:E),T,C),d=(x,y,w,_,b=5)=>n.tube(f(...x),f(...y),r*w,_,b),g=Math.min(8,c),S=(x,y)=>Mn(x,y)*Math.min(.242,.728/y),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){u(0,0,0,.95,.025,.85,"steel");for(let x of Ge)u(.32*x,.024,0,.04,.013,.63,"white");u(0,.024,-.3,.65,.012,.046,"light");return}if(u(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){u(0,.11,0,.29,.16,.7,"steel");for(let x of Ge)u(.12*x,.26,.12,.07,.08,1.28,"light");u(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(u(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),u(0,.54,0,1.05,.28,.15,"light",.88),u(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(u(0,.1,0,.51,.24,1.18,"white",1.17),u(0,.34,0,.43,.02,.93,"deck")):(u(0,.11,0,.94,.46,.68,"facet",.92),u(0,.57,0,.88,.065,.64,"light"),u(0,.636,0,.26,.014,.63,_d[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&u(0,.637,0,.62,.015,.23,_d[l]));return}if(l==="computer")return ey(n,f,u,c);if(l==="radar")return ny(n,f,u,g,h);if(t.railgun)return iy(n,f,u,g,h);if(!h&&c>8){u(0,.11,0,.94,.29,.78,"facet",.9),u(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),y=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/y);for(let _=0;_<x;_++){let b=Mn(_%y,y)*.79/y,E=Mn(Math.floor(_/y),w)*.65/w,T=.53/y,C=.43/w;n.quad(f(b-T/2,.438,E-C/2),f(b+T/2,.438,E-C/2),f(b+T/2,.438,E+C/2),f(b-T/2,.438,E+C/2),"light")}return}if(l==="inertial"){u(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),y=Math.min(4,x);for(let w=0;w<x;w++){let _=Mn(w%y,y)*.81/y,b=.36+.15*Math.floor(w/y);d([_,b,-.4],[_,b+.24,.45],.072,"light",4),d([_,b+.24,.45],[_,b+.27,.55],.074,"facet",4)}return}if(l==="underwater"){u(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let y=0;y<g;y++){let w=Mn(y%x,x)*.78/x,_=.29+.19*Math.floor(y/x);d([w,_,-.5],[w,_,.49],.096,"light",6),d([w,_,.49],[w,_,.54],.075,"ink",6)}return}let v=(x,y,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([_,b])=>f(_*y,x,b*w)),M=m?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(M,.4,.3)],(x,y)=>y?x===4?"ink":y===2?"hull":"facet":"light"),u(0,M+.002,-.12,.48,.015,.062,"facet"),h){u(0,M+.025,.14,.78,.11,.46,"steel");for(let x of Ge)d([.2*x,M,.18],[.2*x,M+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let y=S(x,g),w=m?.31:.2,_=Math.min(.054,.24/g),b=p?1.42:m?1.19:.96,E=T=>[y,w+T*(m?.3:.094),.2+(b-.2)*T];d(E(0),E(.31),_*1.24,"steel"),d(E(.3),E(1),_,p?"light":m?"facet":"ink",6),d(E(.83),E(.93),_*1.21,p?"glass":"white",5)}}var ds=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],sy={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Ih={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function ry(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",h=sy[s],f=ds.map((u,d)=>{let g=e*h[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),S=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+S,u],[g,i+S,u],[g*1.035,i-.1,u+m*.23],[g*1.09,.092,u+m*.78],[g*.83,.015,u+m],[g*.6,-.15,u*.96+m],[-g*.6,-.15,u*.96+m],[-g*.83,.015,u+m],[-g*1.09,.092,u+m*.78],[-g*1.035,i-.1,u+m*.23]]}return[[-g,i+S,u],[g,i+S,u],[g*.97,i-.1,u],[g*.85,.092,u],[g*.73,.015,u],[g*.5,-.15,u*.96],[-g*.5,-.15,u*.96],[-g*.73,.015,u],[-g*.85,.092,u],[-g*.97,i-.1,u]]});n.skin(f,(u,d)=>d?u===0?o?"facet":"deck":u===1||u===9?"hull":u===3||u===7?"ink":u===2||u===8?a?"steel":"facet":"steel":"facet");for(let u=0;u<f.length-1;u++)for(let d of[0,1]){let[g,S,m]=f[u][d],[p,v,M]=f[u+1][d];n.quad([g,S+.005,m],[p,v+.005,M],[p*.955,v+.005,M],[g*.955,S+.005,m],"hull");let x=d?1:-1,y=(w,_)=>{let b=w[d?3:8],E=w[d?4:7];return[b[0]+(E[0]-b[0])*_+x*.003,.092-.077*_,b[2]+(E[2]-b[2])*_]};n.quad(y(f[u],.02),y(f[u+1],.02),y(f[u+1],.24),y(f[u],.24),"facet")}if(!c)for(let u of[2,3,5,6,7]){let[d,g,S]=f[u][1],m=d*.92;n.quad([-m,g+.004,S],[m,g+.004,S],[m,g+.004,S+.012],[-m,g+.004,S+.012],"facet")}for(let u of Ge){let d=u>0?1:0,g=(m,p)=>{let v=m+.056*p;return[(f[2][d][0]*(1-v)+f[3][d][0]*v)*(o?1.09-.055*p:.85+.12*p)+u*.009,.092+(i-.192)*p,ds[2]+v*(ds[3]-ds[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let S=(m,p)=>[(f[7][d][0]*(1-m)+f[8][d][0]*m)*(1+(o?.035:-.03)*p)+u*.004,i-.1*p,ds[7]+m*(ds[8]-ds[7])];for(let m of[.13,.32,.51,.7])n.quad(S(m,.28),S(m+.064,.28),S(m+.064,.64),S(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,v])=>[[v,.12],[v+.073,.19],[v+.078,i-.14],[v,i-.11]].map(([M,x])=>[M*e*u,x,p]));n.skin(m,(p,v)=>p===2?"light":v===2?"steel":"facet")}}}function yd(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ge)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ge){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function Lh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function oy(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([S,m])=>[e+S*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let h=c(.75,.895),f=c(.83,.915);for(let d=0;d<8;d++){let g=(S,m)=>S[d].map((p,v)=>p+(S[(d+1)%8][v]-p)*m);for(let S of[.31,.67])n.quad(g(h,S),g(h,S+.048),g(f,S+.048),g(f,S),"steel")}for(let d of Ge)for(let g of Ge)Lh(n,(S,m,p)=>{let v=.94-.077*m;return[e+d*(a*(.655+.31*S)*v+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*S)*v+p)]});let u=i+.92*l;n.box(e,u,-.15,a,.39,.49,"hull",.5),n.box(e,u+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,u+.45,-.15],[e,u+.68,-.15],.026,"ink"),n.box(e,u+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ge)n.box(e+d*a*.6,u+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,u,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,u+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ge)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");zi(t.bridge,4).forEach((d,g)=>{let S=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+S*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Vi(n,d,e+S*a*.99,m,p,r?.205:.306,S,0)})}function ay(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",h=s==="combat",f=o?.793:0,u=o?-.23:-.32;if(t.modern)return oy(n,t,f,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,S=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(y,w,_,b,E,T=1)=>n.box(f,e+y*S,u,d*w,b*S,g*_,E,T);n.box(f,e,0,d*1.26,.19,1.45,"facet",.91),n.box(f,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let y=-1;y<=1;y++)n.box(f+y*.294*d,e+.92*S,u,.225*d,.039*S,.628,"glass");for(let y of Ge)n.box(f+y*.504*d,e+.92*S,u-.108,.018,.036*S,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let y of Ge)n.tube([f+y*.32,e+.43,u-.29],[f+y*.32,e+.93,u-.19],.034,"steel"),n.box(f+y*.37,e+.55,u-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*S,v=p+(a?.8:.43+r*.046),M=h?.25:.06;if(n.tube([f,p,u],[f,v,u+M],.038,"ink"),!l){for(let y of Ge)n.tube([f+d*y*.28,p-.08,u+.065],[f,v-.12,u+M-.02],.018,"light");n.box(f,v-.12,u+M-.02,a?1.22:.76,.041,.061,"steel"),n.box(f,v-.081,u+M-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(f,v+.15,u+.05,.3,.17,.289,"white"),n.box(f,v-.4,u,.91,.06,.14,"light")):n.box(f,v+.05,u+M,.05,.11,.055,"light")}if(l)for(let y of Ge){let w=[i*y*.62,e+.95,1];n.tube([.28*y,e,.34],w,.059,"hull"),n.tube([.28*y,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*y,e,.34,.15,.58,.22,"steel")}else{let y=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<y;w++){let _=y===1?.36:.174+.354*w,b=o?.14:y===1?.2:.166;n.tube([f,e+.18,_],[f,e+.67,_+.079],b,"hull",7),n.tube([f,e+.54,_+.056],[f,e+.621,_+.071],b+.009,"facet",7),n.tube([f,e+.65,_+.079],[f,e+.758,_+.093],b+.017,"ink",7)}}zi(t.bridge,4).forEach((y,w)=>{let _=w%2?1:-1;Vi(n,y,f+_*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,_,0)})}function vd(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,h,f,u,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(y=>!o||!["parking-stand","preparation-area","runway"].includes(y.kind)),S=c==="mid"||c==="mid2",m=c==="tail",p=zi(g,S?4:6),v=p.length,M=S?Math.min(2,v):m?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let x=Math.ceil(v/M);p.forEach((y,w)=>{let _=Math.floor(w/M),b=Math.min(v-_*M,M),E=w%M,T=S||m||o||a||y.kind==="computer"?0:(y.railgun?.32:.25)*_,C=x===1?(u+f)*.5:u-_*(u-f)/(x-1),P=m?e*1.29:S?e*1.58:s==="recon"&&h<0?e*1.025:1.54*e,D=Math.min(a&&!o?e*.96/M:1/0,d*(s==="combat"?.84:1),P/M,x===1?1:(u-f)/(x-1)*1.07),A=Mn(E,b)*D*(o?1.26:1.07),L=h*C;T&&n.box(A,i,L,.8*D,T,.61*D,"facet",.9),Vi(n,y,A,i+T,L,D,0,h)})}let l=zi(t.beam,10);for(let[c,h]of l.entries()){let f=c%2?1:-1,u=Math.ceil((l.length-c%2)/2),d=Mn(Math.floor(c/2),u)*Math.min(.79,3.16/Math.max(1,u-1)),g=f*(o?1.11:e*(s==="recon"?.8:.94)),S=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Vi(n,h,g,i,d,S,f,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let h=o?-.53+.78*(c%2):c%2?-.37:.37,f=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(h,i,f,.44,.01,.48,"shadow");let u=i+(o?.018:.2),d=o?.37:.235;n.box(h,u,f,.18*d,.13*d,1.4*d,"hull"),n.box(h,u+.06*d,f-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(h,u+.09*d,f+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(h,u+.12*d,f-.27*d,.12*d,.035*d,.27*d,"ink")}}function ly(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let h=Math.PI*c/6;return[Math.cos(h)*e*a,i+Math.sin(h)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ge){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ge)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ge){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])Lh(n,(l,c,h)=>[o*(.48+h),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=zi(o,3);l.forEach((c,h)=>Vi(n,c,Mn(h,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])zi(o,4).forEach((c,h)=>Vi(n,c,h%2?.47:-.47,-.33,a+(h>=2?.44:0),.3,h%2?1:-1,0));zi(t.bridge,2).forEach((o,a)=>Vi(n,o,0,i+e,a*.44,.39))}function cy(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Ih[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,h=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(v,M)=>{let x=M*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(h,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let f=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(f.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Ge){let p=(M,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,M+.065*x];for(let[M,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(M,.15),p(x,.15),p(x,.99),p(M,.99),"mark");for(let[M,x]of[[-2.95,.43],[3.05,.45]]){let y=m*(r+x);n.quad([0,a,M-.14],[y,a+.041,M+.08],[y,a+.041,M+.29],[0,a,M+.31],"facet"),n.quad([0,a,M-.14],[y,a+.041,M+.08],[y,a+.055,M+.115],[0,a,M-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let v=m*r*.72;n.tube([v,a-.082,2.6],[v,a-.12,3.83],.049,"steel",5);for(let M=0;M<3;M++){let x=(w,_,b)=>[v+Math.sin(w)*_,a-.12+Math.cos(w)*_,b],y=M*2*Math.PI/3;n.quad(x(y,.02,3.8),x(y+.38,.142,3.76),x(y+.93,.146,3.8),x(y+1.1,.024,3.84),"facet")}}for(let m of Ge){let p=m<0?t.fore:[...t.aft,...t.tail],v=Math.min(8,p.reduce((M,x)=>M+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let M=0;M<v;M++){let x=(M%2?1:-1)*r*(m<0?.23:.28),y=m<0?-4.006:3.86,w=a+(.5*(Math.ceil(v/2)-1)-Math.floor(M/2))*.073;n.tube([x,w,y-m*.22],[x,w,y],.041,"facet",6),n.tube([x,w,y],[x,w,y+m*.009],.032,"ink",6)}}let u=s?yd(n,l,t):l,d=s?.793:0,g=(m,p,v,M)=>[[-.43,v],[.43,v],[1,v+.18],[1,M-.28],[.24,M],[-.24,M],[-1,M-.28],[-1,v+.18]].map(([x,y])=>[d+x*p,u+m,y]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Ge)for(let p of[-.29,.12])Lh(n,(v,M,x)=>[d+m*(r*(.518-.04*M)+x),u+.21+.16*M,p+.178*v]);for(let m of[-.24,.021]){let p=u+(m<0?1.04:.93);n.tube([d,u+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}zi(t.bridge,4).forEach((m,p)=>Vi(n,m,d+(p%2?1:-1)*r*.29,u+.58,p<2?-.48:.21,r*.54));let S=m=>m.filter(p=>p.kind!=="underwater");vd(n,{...t,fore:S(t.fore),aft:S(t.aft),tail:S(t.tail)},s?Ih.carrier:r,u)}function hy(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ge)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,h,f=0)=>[r+e*f,h,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([h,f])=>o(h,f,c));n.skin([l(-.497),l(0)],(c,h)=>h&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let h=(f,u,d)=>o(c*.548+Math.cos(f*Math.PI/4)*u,.27+Math.sin(f*Math.PI/4)*u,d);for(let f=0;f<8;f++)n.quad(h(f,.223,.003),h(f+1,.223,.003),h(f+1,.168,.025),h(f,.168,.025),"steel"),n.tri(h(f,.168,.025),h(f+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let h=c*.159;n.quad(o(h-.033,.013,.002),o(h+.033,.013,.002),o(h+.033,.068,.002),o(h-.033,.068,.002),"steel")}for(let c of Ge)for(let[h,f,u,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(S,m,p)=>o(c*(S+.005),m,p);n.quad(g(h,f,-.488),g(u,d,-.488),g(u,d,.01),g(h,f,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(h,f)=>o(h+.082*f,.4+.208*f,.039-.01*f);for(let[h,f]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(h,0),c(f,0),c(f,1),c(h,1),"mark")}}}function Md(n,t){if(!t)return;if(t.domain==="air")return ly(n,t);if(t.domain==="submarine")return cy(n,t);let e=t.domain==="land",i=n.positions.length,s=Ih[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(ry(n,t,s,r),t.hull==="carrier"&&(r=yd(n,r,t)),ay(n,t,r,s),vd(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;hy(n,s)}}var ho=[-1,1];function bd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:h,defense:f,stores:u,pods:d,bay:g}=t,S=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",M=!!t.stealth,x=!l&&!M&&t.forwardSwept,y=Math.min(16,t.engines),w=l?2.55+(c-4)*.048:p?.94:M?1.25+c*.034:(v?1.43:1.67)+c*.044,_=l?.32:p?.265:M?.302:.184+.014*c;function b(A,L,O,I){o(O.map(([H,U,z,G=0])=>[[A-U,L+G,H],[A-U*.56,L+G+z,H],[A+U*.56,L+G+z,H],[A+U,L+G,H],[A+U*.64,L+G-z,H],[A-U*.64,L+G-z,H]]),I)}let E=(A,L)=>L?A<=2?"hull":A===4?"steel":"facet":"steel";l?b(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],E):M&&p?b(0,0,[[-1.19,.034,.046],[-.66,.334,.23],[-.17,.287,.303],[.39,.232,.236],[.68,.124,.136,.072],[1.54,.044,.09,.19]],E):M?b(0,0,[[-1.44,.011,.018],[-1,.146,.109],[-.61,.234,.168],[-.19,_,.198],[.49,.268,.135],[.96,.197,.103],[1.21,.132,.062]],E):p?b(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],E):b(0,0,[[-1.38,.026,.038],[-1.06,_*.78,.14],[-.62,_,.2],[.06,_,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],E),S?(b(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):b(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(L,O)=>O?L<=2?"glass":"steel":"ink");let T=p?.96:l?.958:v?.9:.88,C=M&&l?[[0,-1.23,.81,0,.142],[.23,-.74,.52,.01,.12],[.43,-.32,.87,.024,.094],[.58,.004,.59,.035,.072],[.76,.38,.92,.042,.058],[.86,.59,.78,.051,.043],[.958,.8,.98,.06,.028],[1,.89,1.07,.063,.018]]:l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:x?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[T,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:M&&p?[[0,-.47,.19,0,.084],[.39,-.28,.14,.01,.062],[1,.052,.24,.05,.022]]:M?[[0,-1.03,.79,0,.13],[.22,-.78,.61,.016,.105],[.38,-.49,.4,.026,.068],[.62,-.145,.548,.023,.047],[T,.23,.706,.02,.03],[1,.405,.612,.013,.014]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function P(A){let L=Math.max(1,C.findIndex(U=>U[0]>=A)),O=C[L-1],I=C[L],H=(A-O[0])/(I[0]-O[0]);return O.map((U,z)=>U+(I[z]-U)*H)}for(let A of ho){let L=function([U,z,G,W,Z]){let B=A*w*U,j=G-z;return[[B,W,z],[B,W+Z*.75,z+j*.115],[B,W+Z,z+j*.43],[B,W+Z*.37,G-j*.17],[B,W,G],[B,W-Z*.72,z+j*.55],[B,W-Z*.49,z+j*.12]]},O=T-(p?.075:l?.041:.047),I=[...C,P(O),...p&&!x?[P(T)]:[]].sort((U,z)=>U[0]-z[0]),H=I.map(L);if(o(H,(U,z)=>{if(!z)return"steel";let G=I[z][0];return G>O&&G<=T?"mark":G>T&&U===0?"light":M?["facet","steel","hull","steel","facet","steel","facet"][U]:["light","hull","hull","facet","facet","steel","steel"][U]}),!p)for(let U=1;U<H.length;U++){if(I[U-1][0]<(l?.42:.41)||I[U][0]>O)continue;let z=(Z,B)=>{let j=Z[3],nt=Z[4];return[j[0],j[1]+.002+B*(nt[1]-j[1]),j[2]+B*(nt[2]-j[2])]},G=H[U-1],W=H[U];i(z(G,0),z(W,0),z(W,.055),z(G,.055),"steel")}if(M&&!l&&!p){let U=[A*.114,.06,.614],z=[A*.671,.079,1.057],G=[A*.589,.071,1.319],W=[A*.112,.065,1.136];e(U,z,W,"facet"),e(z,G,W,"steel");let Z=[A*.29,-.047,-.734],B=[A*.39,.055,-.41];i([A*.063,.022,-1.21],Z,B,[A*.09,.034,-.61],"facet"),i(Z,[A*.398,.06,-.443],[A*.33,-.099,-.4],[A*.148,-.11,-.629],"ink")}else if(!l){x&&!p&&(i([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.53,.08,-.61],[A*.09,.057,-.58],"hull"),e([A*.09,.064,-.94],[A*.53,.081,-.69],[A*.17,.098,-.77],"light"));let U=p?.39:v?.59:.705;i([0,.1,.73],[A*U,.148,1.04],[A*U,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*U,.149,1.04],[A*U*.56,.169,1.003],"facet")}if(m){let U=A*.51;b(U,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],z=>z===1?"hull":"steel"),r([U,-.39,-.52],[U*.72,-.01,-.34],.03,"steel"),r([U,-.39,.23],[U*.74,0,.13],.03,"steel")}}if(M&&!l)for(let A of ho){let L=(H,U)=>[A*((p?.031:.181)+H*.63),(p?.223:.076)+H,U+(p?.34:0)],O=L(.337,.884),I=L(.337,1.14);e(L(0,.34),O,I,"steel"),e(L(0,.34),I,L(0,1.041),"facet"),i(O,L(.382,.958),L(.382,1.153),I,"mark")}else if(!l){let A=p?1.69:1.31,L=p?.19:.077,O=v?.11:.014;for(let I of v?ho:[1]){let H=(W,Z)=>[I*(O+W*(v?.36:0)),L+W,Z],z=H(.421,A-.61+.322468085106383),G=H(.421,A+.028-.421*.078/.47);i(H(0,A-.61),z,G,H(0,A+.028),"hull"),i(z,H(.47,A-.25),H(.47,A-.05),G,"mark")}}for(let A=0;A<y;A++){let L=Math.floor(y/2),O=y%2===1&&A===y-1;if(M){let nt=O?0:(l?.136:p?.235:.195)+(A>>1)*(l?.072:p?.285:.183),[,ft,ut,Pt,Zt]=P(nt),yt=(A%2?-1:1)*nt*w,Rt=O?.139:l?.087:p?.115:.114,Bt=O?l?.153:p?.245:.033:Pt+Zt*.71,lt=O?p?-.37:l?-.12:.11:ft+(ut-ft)*.124,At=O?l?.875:p?.513:1.294:ut+(l?.036:p?.174:nt<.24?.541:.138);b(yt,Bt,[[lt,Rt*.84,Rt*.48],[lt+.074,Rt,Rt*.8],[At-.138,Rt*.86,Rt*.58],[At,Rt*.8,Rt*.32]],(Ct,dt)=>dt?dt===1?"facet":Ct===1?"steel":"facet":"ink"),s(yt,Bt-Rt*.11,At+.002,Rt*1.27,Rt*.22,.01,"tip");continue}let I=O?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,L-1),[,H,,U,z]=P(I),G=(A%2?-1:1)*I*w,W=l?Math.min(.118,.745/Math.max(1,L)):O?.145:.122,Z=O?l?.08:p?-.08:x?.32:-1.32:H-.12,B=O&&l?.221:O&&p?.301:O?0:l?U+z+W*.42:U+.022,j=x&&!p?O?.96:.6-I*.7-Z:W*(l?5.6:3.95);b(G,B,[[Z,W*.84,W*.83],[Z+.045,W,W],[Z+j*.62,W,W*.88],[Z+j,W*.67,W*.59]],(nt,ft)=>ft?ft===1?"light":nt===1?"facet":nt<3?"steel":"ink":"ink"),b(G,B,[[Z-.009,W*.57,W*.56],[Z-.004,W*.57,W*.56]],"ink"),s(G,B-W*.22,Z+j,W*.72,W*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let L=A*Math.PI/2+.33,O=(I,H)=>[Math.cos(L)*I-Math.sin(L)*H,.555,-.1+Math.sin(L)*I+Math.cos(L)*H];i(O(0,-.056),O(1.39,-.04),O(1.39,.045),O(0,.056),"steel"),i(O(1.39,-.04),O(1.55,-.04),O(1.55,.045),O(1.39,.045),"mark")}}for(let[A,L]of h.entries()){let O=A===0&&h.length%2===1,I=A-h.length%2,H=O?0:(l?.285:.42)+Math.floor(I/2)*(l?.165:.119),U=(I%2?-1:1)*H*w,[,z,,G,W]=P(H),Z=O?l?-1.31:p?-1.18:-1.38:z,B=O?-.066:G-W*.4;s(U,B-.04,Z-.045,.14,.082,.254,"steel",.82);for(let j=0;j<L;j++){let nt=U+(j-(L-1)*.5)*.033;r([nt,B,Z-.126],[nt,B,Z-.365],.016,"steel"),r([nt,B,Z-.33],[nt,B,Z-.373],.019,"light")}}for(let[A,L]of f.entries()){let O=A===0,I=O?0:A%2?1:-1,H=I*_*.97,U=O?p?.305:.183:.058,z=O?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(H,U-.066,z,.158,.14,.16,"facet",.74),s(H,U+.07,z,.095,.015,.09,"light");for(let G=0;G<L;G++){let W=(G-(L-1)*.5)*.033,Z=[H+(O?W:0),U+.033,z+(O?0:W)],B=[H+I*.325+(O?W:0),U+.127,z+(O?.36:.156)+(O?0:W)];r(Z,B,.016,"steel"),r(Z.map((j,nt)=>j*.12+B[nt]*.88),B,.019,"light")}}if(g){let A=l?.226:.146,L=l?-.226:p?-.341:-.243;s(0,L,-.114,A*2,.124,1.154,"ink");for(let O of ho){s(O*A,L-.005,-.114,.05,.099,1.166,"steel");let I=O*(g==="closed"?.006:A*.76),H=L-(g==="closed"?.009:A*1.04);i([O*A,L,-.691],[I,H,-.691],[I,H,.462],[O*A,L,.462],g==="closed"?"facet":"hull"),g==="open"&&s(O*A*.78,L-.013,-.106,.016,.012,.876,"tip")}}let D=[...u,...d];for(let A=0;A<D.length;A++){let L=D[A],O=!g&&D.length%2===1&&A===0,I=A-(g?0:D.length%2),H=I%2?-1:1,U=O?0:(l?.233:.281)+Math.floor(I/2)*.139,z=U*w*H,[,G,W,Z]=P(U),B=O?-.126:G+(W-G)*.42,j=O?p?-.52:-.366:Z-(p?.244:.223),nt=L==="torpedo"?.485:L==="tank"?.383:L==="pod"?.251:.285;if(r([z,Z,B],[z,j,B],.027,"steel"),b(z,j,[[B-nt,.019,.019],[B-nt*.67,.067,.067],[B+nt*.61,.06,.06],[B+nt,.03,.03]],(ft,ut)=>ut===1&&L==="pod"?"glass":ut===1&&ft===1?"tip":L==="tank"?"hull":L==="pod"?"steel":"facet"),L!=="pod"&&L!=="tank")for(let ft of ho)e([z,j,B+nt],[z+ft*.109,j,B+nt],[z,j,B+nt*.44],"steel")}}function Sd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,h,f,u,d]}=t,g=[-1,1];function S(y,w,_){for(let b of g)for(let E of[-.41,.29,.59])i([y+b*.23,.135,w+E],[y+b*.4,.135,w+E],.143,"ink",6);e(y,.17,w,.72,.18,1.54,"steel"),e(y,.32,w-.44,.71,.41,.55,"hull",.87),e(y,.49,w-.45,.72,.137,.54,"ink",.89),e(y,.625,w-.45,.68,.062,.51,"hull"),e(y-.148,.687,w-.45,.092,.012,.47,"mark");for(let b of g)e(y+.25*b,.33,w-.72,.105,.08,.024,"glass");if(_==="supply"){e(y,.33,w+.29,.69,.44,.92,"deck",.82);for(let b of g)e(y,.34,w+.28+.28*b,.71,.46,.075,"steel",.85)}else if(_==="command"||_==="signal")e(y,.33,w+.29,.68,.39,.87,"facet"),e(y,.7,w+.29,.71,.056,.87,"light"),e(y,.75,w+.29,.15,.24,.15,"ink"),i([y-.25,.56,w+.42],[y-.25,1.56,w+.52],.018,"steel"),i([y-.25,1.54,w+.52],[y-.25,1.59,w+.52],.032,"tip"),e(y,1,w+.29,.8,.17,.11,"facet",.87),_==="signal"&&i([y,1.06,w+.29],[y,1.25,w+.24],.41,"light",8);else if(_==="medic")e(y,.32,w+.23,.75,.54,1,"white",.95),e(y,.861,w+.23,.18,.017,.59,"tip"),e(y,.862,w+.23,.55,.017,.18,"tip");else if(_==="drone"){e(y,.35,w+.28,.71,.11,.9,"steel");for(let b of g)for(let E of g)i([y,1.33,w+.25],[y+b*.45,1.37,w+.25+E*.36],.04,"hull"),e(y+b*.45,1.4,w+.25+E*.36,.48,.02,.054,"ink");e(y,1.3,w+.25,.34,.18,.46,"light",.55)}else{let b=_==="sam";e(y,.32,w+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[y+E*.209,.57,w+.64],C=[y+E*.209,b?1.54:1.02,w-(b?.015:.37)];i(T,C,.137,"hull",4),i(C,[C[0],C[1]+.06,C[2]-.06],.119,E?"steel":"light",4)}}}function m(y,w,_){let b=_==="heavy"?1.33:_==="cruiser"?.88:1,E=_==="spg",T=b*.5;for(let A of g){s([.65,1.08].map(L=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([O,I])=>[y+L*A*T,I,w+O])),L=>L===4?"facet":"ink");for(let L=-1;L<=1;L++)e(y+A*T*.88,.245,w+.51*L,T*.49,.19,.49,L?"steel":"facet",.88);e(y+A*T*1.117,.26,w,.013,.116,.209,"mark")}e(y,.21,w,T*2,.325,1.71,"facet",.84),e(y,.48,w,T*1.76,.079,1.61,"hull",.95);for(let A of g)e(y+A*T*.65,.49,w-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(y,.56,w+.46+.09*A,T*.94,.014,.059,"ink");let C=E?.26:-.065;e(y,.55,w+C,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,L])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([O,I])=>[y+O*T*L*.89,A,w+C+I*L*(E?.57:.49)])),(A,L)=>L===2?"light":A===0?"steel":"hull"),e(y+.095,.92,w+C,.29,.1,.23,"steel",.87),e(y+.095,1.02,w+C,.24,.025,.14,"facet");let P=E?-1.67:-1.46,D=E?1.38:.9;i([y,.74,w+C-.24],[y,D,w+P],.065,"steel",6),i([y,D-(E?.07:.016),w+P+.13],[y,D,w+P],.092,"ink",6),i([y,D,w+P],[y,D+.004,w+P-.038],.079,"shadow",6),e(y-T*.42,.892,w+C+.05,.087,.043,.34,"mark",.96)}function p(y,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([b,E,T,C,P,D,A])=>[[-T,E],[T,E],[P,C],[P,D-.09],[A,D],[-A,D],[-P,D-.09],[-P,C]].map(([L,O])=>[y+L,O,w+b])),b=>b===4?"hull":b===3||b===5?"light":"facet"),e(y,.594,w-1.12,.69,.06,.063,"hull",.84);for(let b of g){let E=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(T=>E.map(([C,P])=>[y+T*b,P,w+C])),"ink");for(let T=-3;T<=3;T++){let C=w+T*.252,P=Math.abs(T)===3?.253:.15,D=A=>[y+b*.493,P+.11*Math.sin(A*Math.PI/4),C+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(D(A),D(A+1),[y+b*.515,P,C],"steel")}e(y+b*.493,.33,w,.079,.085,1.69,"hull"),e(y+b*.52,.424,w-.3,.012,.118,.186,"mark"),e(y+b*.35,.56,w-.91,.093,.048,.066,"glass"),i([y+b*.389,.408,w+.96],[y+b*.389,.408,w+1.03],.082,"ink",6),e(y+b*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(y+b*.166,.698,w+.397,.27,.019,.645,"hull"),e(y+b*.079,.717,w+.397,.033,.021,.164,"steel")}e(y,.218,w+.99,.574,.395,.042,"ink"),e(y,.235,w+1.01,.535,.353,.036,"hull",.96),e(y,.242,w+1.03,.594,.055,.058,"steel"),e(y,.497,w+1.045,.19,.031,.027,"steel"),i([y+.18,.66,w-.297],[y+.18,.739,w-.297],.208,"ink",8),e(y+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(y+.18,.9,w-.238,.21,.033,.129,"light"),i([y+.18,.815,w-.43],[y+.18,.895,w-.953],.034,"steel",6),i([y-.231,.66,w-.452],[y-.231,.748,w-.452],.142,"steel",8),e(y-.231,.731,w-.452,.193,.04,.16,"light",.89),e(y-.231,.694,w-.579,.149,.037,.036,"glass");for(let b=0;b<3;b++)e(y-.222,.67,w-.241+.076*b,.265,.013,.039,"ink")}function v(y,w,_){for(let b of g)i([y+.23*b,.17,w],[y+.44*b,.17,w],.189,"ink",7),i([y,.32,w],[y+b*.54,.04,w+.78],.074,"steel");if(e(y,.27,w,.62,.15,.56,"facet",.85),e(y,.41,w-.12,.74,.42,.095,"hull",.65),_)for(let b of g)i([y+b*.16,.44,w],[y+b*.16,1.29,w-.74],.064,"mark");else i([y,.47,w],[y,.86,w-1.13],.078,"ink",6)}function M(y,w,_){for(let b=-1;b<=1;b++){let E=y+b*.32,T=w+Math.abs(b)*.21;for(let C of g)i([E+C*.075,.01,T+.06*C],[E+C*.043,.29,T],.055,"ink");if(e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,_==="engineer"?"light":"steel",.7),_==="engineer"){e(E,.303,T+.13,.201,.252,.134,"deck",.88),e(E,.383,T+.13,.21,.046,.15,"steel"),i([E-.095,.5,T],[E-.122,.293,T-.044],.05,"facet"),i([E+.095,.5,T],[E+.125,.372,T],.05,"facet"),i([E+.125,.372,T],[E+.15,.369,T-.12],.047,"hull"),i([E+.15,.116,T-.188],[E+.15,.698,T-.035],.025,"deck"),b?(e(E+.15,.058,T-.19,.13,.153,.042,"steel",.7),e(E+.15,.672,T-.035,.112,.033,.04,"steel")):i([E+.15,.73,T-.203],[E+.15,.659,T+.128],.045,"steel");continue}i([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(_==="mountain"||_==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),_==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function x(y,w){if(["tank","heavy","cruiser","spg"].includes(o))m(y,w,o);else if(o==="marine")p(y,w);else if(["at","artillery"].includes(o))v(y,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))S(y,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let _ of g){e(y+_*.31,.28,w,.31,.33,.82,"deck"),e(y+_*.31,.57,w-.32,.205,.35,.31,"steel"),e(y+_*.31,.61,w,.23,.42,.26,"hull");for(let b of g)e(y+_*.31,0,w+b*.26,.166,.32,.088,"ink")}else M(y,w,o)}if(l)for(let y=0;y<a;y++)x([0,-1.46,1.46][y],y?-.96:-1.82);c&&v(-2.29,.94,!1),u&&S(0,.38,"command"),h&&S(-1.02,1.92,"ssm"),f&&S(1.82,1.22,"sam"),d&&S(.38,2.28,"supply")}var wd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],uy=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Td(n,t,e=0){let i=ao[e].map(lo);if(n==="army")for(let s=0;s<3;s++)i[s]=lo(wd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=lo(n==="army"&&s<3?wd[1][s]:ao[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*uy[s]))}return i[7]=lo(Pl(e,t)),i}var Ad=n=>Pl(0,n)??"#8b989d";function fy({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var dy={navy:Md,air:bd,army:Sd,ballistic:fy};function Il(n){let t=xd(),e=dy[n.branch];if(!e)return;e(t,n);let i=Td(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(co.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new Mr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Dh(n,t=!1){let e=new ss({vertexColors:!0,flatShading:!0,side:Fe,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}var py=n=>n.branch==="army"?["side","top","angle"]:["side","top"],my={hull:.6,facet:.35,steel:.48,ink:.11,light:.84,white:.96,shadow:.19,glass:.2,tip:.99,mark:.94,deck:.42};function gy(n,t){let e=Il(n.plan);if(!e)return null;try{let i=e.getAttribute("position").array,s=e.getAttribute("paintRole").array,r={};for(let o of py(n.plan)){let a=xy(i,s,n,o);if(!a)return null;let{width:l,height:c,pixels:h}=a;r[o]={width:l,height:c,faces:i.length/9,src:t(l,c,h)}}return r}finally{e.dispose()}}function xy(n,t,e,i){let s=new Float64Array(n.length);if(!s.length)return null;let r=e.plan.branch==="navy",o=e.length,a=1/0,l=-1/0,c=1/0,h=-1/0,f=i==="angle"?Math.PI*35/180:0,u=i==="angle"?Math.PI*27/180:0,d=Math.cos(f),g=Math.sin(f),S=Math.cos(u),m=Math.sin(u);for(let _=0;_<s.length;_+=3){let b=n[_]*(r?1:o),E=n[_+1]*(r?Math.sqrt(o):o),T=n[_+2]*o,C=T*d-b*g,P=-b*d-T*g,D=i==="top"?-b:-E*S+P*m,A=i==="top"?E:P*S+E*m;s[_]=C,s[_+1]=D,s[_+2]=A,a=Math.min(a,C),l=Math.max(l,C),c=Math.min(c,D),h=Math.max(h,D)}if(!(l>a&&h>c))return null;let p=Math.min(1056/(l-a),(r?440:558)/(h-c)),v=Math.ceil((l-a)*p)+10,M=Math.ceil((h-c)*p)+10,x=new Float32Array(v*M).fill(-1/0),y=new Uint8Array(v*M);for(let _=0;_<s.length;_+=3)s[_]=(s[_]-a)*p+4.5,s[_+1]=(s[_+1]-c)*p+4.5,s[_+2]*=p;for(let _=0;_<s.length;_+=9){let b=s[_],E=s[_+1],T=s[_+2],C=s[_+3],P=s[_+4],D=s[_+5],A=s[_+6],L=s[_+7],O=s[_+8],I=C-b,H=P-E,U=D-T,z=A-b,G=L-E,W=O-T,Z=I*G-z*H;if(Math.abs(Z)<1e-7)continue;let B=1/Z,j=Math.ceil(Math.min(b,C,A)),nt=Math.floor(Math.max(b,C,A)),ft=Math.ceil(Math.min(E,P,L)),ut=Math.floor(Math.max(E,P,L)),Pt=(U*G-H*W)*B,Zt=(I*W-U*z)*B,yt=(.43*Pt+.72*Zt+.52)/Math.hypot(1,Pt,Zt),Rt=Math.min(244,Math.max(52,Math.round(43+(my[co[t[_/3]]]??.58)*160+51*yt)));for(let Bt=ft;Bt<=ut;Bt++)for(let lt=j;lt<=nt;lt++){let At=((lt-b)*G-(Bt-E)*z)*B,Ct=(I*(Bt-E)-H*(lt-b))*B;if(At<-1e-5||Ct<-1e-5||At+Ct>1.00001)continue;let dt=Bt*v+lt,wt=T+At*U+Ct*W;wt<x[dt]-1e-5||(x[dt]=wt,y[dt]=Rt)}}let w=new Uint8ClampedArray(v*M*4);for(let _=v;_<y.length-v;_++){if(!y[_])continue;let b=x[_],E=!y[_-1]||!y[_+1]||!y[_-v]||!y[_+v],T=b-Math.min(x[_-1],x[_+1],x[_-v],x[_+v])>2.3,C=Math.abs(2*b-x[_-1]-x[_+1])+Math.abs(2*b-x[_-v]-x[_+v])>1.2,P=E?254:T?235:C?214:y[_],D=_*4;w[D]=Math.max(3,P-20),w[D+1]=P+7,w[D+2]=P+23,w[D+3]=255}return{width:v,height:M,pixels:w}}var Nh=Math.PI*2,_y=[16774316,16765529,16751150,16145444,14629908],yy=[3157298,4012352,5261386,6641755,7694699];function Ed(n,t,e,i){let s=t.point,r=t.form?.layout?.plan;if(!t.form?.ship||t.far||!r||t.extent<16){n.damage(s,t.size,e,t.heavy,t.fire,t.air?t.heading??0:null);return}let o=(t.heading||0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=t.form.length,h=Math.sqrt(c)*t.size,f=c*t.size,u=r.domain==="land"?.59:r.hull==="carrier"?.145:r.hull==="auxiliary"?.105:0,d=r.domain==="air"?.72:r.domain==="submarine"?.32:(.318+r.size*.043+u)*.47,g=t.flood?.18:0,S=f*(.37*Math.cos(g)+d*Math.sin(g)),m=s.x-a*S,p=s.y+h*(d*Math.cos(g)-.37*Math.sin(g)),v=s.z+l*S,M=h*(.86+.14*Math.min(2,50/t.extent)),x=Math.sin(t.x*.71+t.y*.97)*.5+.5,y=Math.ceil((t.heavy?16:10)*i);for(let _=0;_<y&&!n.full;_++){let b=(x+e*(t.heavy?.32:.54)+_/y)%1,E=.036+b*.095,T=b*b*(t.heavy?1.12:.58),C=M*(.065+.142*b)*(1-b**5)*(t.heavy?1.45:.89),P=(t.fire?.41:.09)+b*(t.heavy?2.05:1.12),D=Nh*(x+.31*_+.17*b);n.puff(m+M*(E*Math.cos(D)+T),p+M*P,v+M*(E*Math.sin(D)+.3*T),C,yy[Math.min(4,Math.floor(b*3)+_%2)],1.28)}if(!t.fire)return;let w=Math.ceil(i*25);for(let _=0;_<w&&!n.full;_++){let b=(x+e*(1.07+.11*(_%4))+_/w)%1,E=Nh*(x+.382*_+.018*Math.sin(b*Nh)),T=(.073+.04*(_%3))*(1-.4*b),C=(1-b*.89)*(.086+.018*(_%3))*M,P=T*Math.cos(E),D=T*Math.sin(E);n.puff(m+M*(P*l-D*a+b*b*.14),p+M*(.092+b*(.53+.1*(_%3))),v+M*(P*a+D*l),C,_y[Math.min(4,Math.floor(b*5))],1.8+.52*Math.sin(_))}}var vy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],uo=new Map;for(let n of vy)for(let[t,e]of n.options)uo.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function My(){return{day:1,time:"12:00",weather:"clear"}}function by(n){if(n===void 0)return My();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!uo.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...Ay(n.climate)}}var Rd=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Pd(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Id(n){return by({time:n,weather:"clear"}),Pd(Rd(n))}function Uh(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Pd((Rd(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Ld(n,t){let e=uo.get(Uh(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var Sy=["white","blue","yellow","orange","red"],wy=24;function Ty(n){if(!n||typeof n!="object"||Array.isArray(n)||!uo.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function Ay(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>wy||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(Ty)}}}function Ey(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Uh(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function Cd(n){return n==="high-temperature"||n==="icing"?0:Sy.indexOf(uo.get(n)?.level)}function Dd(n,t,e=t,i=Ey(n)){let s=Uh(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Cd(l.weather)>=Cd(s)&&(s=l.weather)}return s}var Ll=n=>globalThis.amaTranslate?.(n)??n,Nd={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},Cy='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Ud={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Dl=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function Ry(n,t,e){let i=Dl(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Ud[o]??Ud[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+Cy;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Fh(n,t,e,i,s=!1){let r=Ry(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Dl(o+20,a+20),c=l.getContext("2d"),h=r.getContext("2d");h.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function f(u,d,g,S,m,p){h.fillStyle=u,h.fillRect(0,0,r.width,r.height),c.globalAlpha=S,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return f("#0c0619",0,1,1,"#090417",5),f("#140822",0,1,.9,"#100916",3),f("#d560bc",-1,0,.46,"#be86f0",9),f("#65a3db",1,0,.44,"#6daedc",4),f(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var Py=n=>String(n).padStart(2,"0"),Oh=(n,t,e)=>Math.max(t,Math.min(n,e));function Nl(n,t=!1){let e=Dl(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let x=document.getElementById("gazeExit");if(x){let y=Fh(Ll("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),w=Fh("<","#f3daff",0,2,!0),_=Dl(y.w+38,Math.max(26,y.h+18)),b=_.getContext("2d");b.drawImage(w.sprite,0,Math.round((_.height-14)/2)-10),b.drawImage(y.sprite,19,-1),x.replaceChildren(_)}}n.append(e);let r=[],o=[],a=0,l=!1,c,h,f,u,d,g;function S(x,y,w=15,_=1,b=!1){let E=[x,y,w,_,b].join("|"),T=s.get(E);return T||(T=Fh(x,y,w,_,b),s.size>=280&&s.delete(s.keys().next().value),s.set(E,T)),T}function m(x,y,w){if(y=Math.round(y)-10,w=Math.round(w)-10,!t){i.drawImage(x.sprite,y,w);return}let _=o[a++]??={};_.sprite===x.sprite&&_.x===y&&_.y===w||(l=!0,_.sprite=x.sprite,_.x=y,_.y=w)}function p(x,y,w,_,b){if(c=x,h=y,u=b,d=b*2,f=0,g=c<670||h<410,a=0,l=e.width!==c||e.height!==h,l?(e.width=c,e.height=h):t||i.clearRect(0,0,c,h),r.length=0,t||r.push([c-181,0,c,Math.max(70,h*.05+48)]),!w?.time||c<235||h<135)return;let E=Math.round(Oh(c*.04,16,70)),T=Math.round(Oh(h*.06,15,68)),C=Dd({weather:w.base},_,_,w.fronts??[]),P=Id(w.time).label,D=Ld(C).label,A="DAY "+Py(w.day??1),L=t||g,O=S(w.time,"#fff4ff",0,L?3:4,!0),I=S(A,"#eedaff",0,L?1.55:2,!0),H=S(Ll(D)+"  /  "+Ll(P),"#f6e8ff",15,L?1:1.2),U=T+I.h+(L?7:11);m(I,E,T),m(O,E,U),m(H,E-1,U+O.h+(L?4:10));let z=A+" "+w.time+" "+D+" "+P;e.dataset.weather!==z&&(e.dataset.weather=z),r.push([0,0,E+Math.max(O.w,H.w)+20,U+O.h+H.h+17])}function v(x,y,w,_,b=20,E=!1){if(!w||f>=u||x<0||y<0||x>c||y>h||d--<=0)return;let T=Nd[_]??Nd.unknown,C=Math.max(5,Math.min(32,Math.floor((c-28)/18)));w=Ll(w);let P=w.length>C?Array.from(w).slice(0,C-1).join("")+"\u2026":w,D=S(P,T,16,t||g?1:1.17),A=t?12:16,L=E?[[x-D.w/2,h-49]]:[[x+A,y-b-D.h],[x-A-D.w,y-b-D.h],[x+A,y+b],[x-A-D.w,y+b],[x-D.w/2,y-b-D.h-20],[x-D.w/2,y+b+20]];for(let[O,I]of L){let H=Math.round(O),U=Math.round(I);if(!(H<8||U<9||H+D.w>c-7||U+D.h>h-8)&&!r.some(z=>H<z[2]+6&&H+D.w>z[0]-6&&U<z[3]+2&&U+D.h>z[1]-2)){if(r.push([H,U,H+D.w,U+D.h]),!t&&!E){let z=U>y,G=z?1:-1,W=Oh(x,H+2,H+D.w-2),Z=z?U-2:U+D.h+1;i.fillStyle=T,i.globalAlpha=.6;let B=Math.max(1,Math.abs(Z-y));for(let j=5;j<B;j++)i.fillRect(Math.round(x+(W-x)*j/B),Math.round(y+G*j),1,1);i.globalAlpha=1}m(D,H,U),f++;break}}}function M(){if(t&&(l||a!==o.length)){o.length=a,i.clearRect(0,0,c,h);for(let y of o)i.drawImage(y.sprite,y.x,y.y)}let x=String(f);e.dataset.labels!==x&&(e.dataset.labels=x)}return{start:p,caption:v,finish:M,dispose(){s.clear(),e.remove()}}}var Iy=2*Math.PI,Bh=n=>n-Math.floor(n),On=n=>Bh(Math.sin(n*47.175+6.198)*7153.791),Ly=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function kh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Ul(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function Dy(n,t,e,i){Ul(n,t,e,i*5.5,"128,173,238",.38),Ul(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,Iy),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=On(r),a=On(r+250);Ul(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+On(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function Ny(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+On(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=Bh(a);if(c>.36)continue;let h=c/.36,f=Math.sin(Math.PI*h),u=t*(.17+.8*On(l+83)-s*.03)-r*.18*h,d=e*(.025+On(l+89)*.32+.46*h),g=r*(.043+.084*On(l+55))*(.31+f),S=-g*(.29+On(l+67)*.26),m=n.createLinearGradient(u,d,u+g,d+S);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(u,d),n.lineTo(u+g,d+S),n.globalAlpha=f*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=f,n.lineWidth=1.1,n.stroke(),Ul(n,u,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(u-1,d-1,2.2,2)}n.globalAlpha=1}function Uy(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,h=c*8+r*4.5,f=h+.5*Math.sin(h*1.8+i*.29)+.16*Math.sin(4*h-i*.21)+i*.1,u=e*(.54-.14*r+.125*Math.sin(f)+.045*Math.cos(f*3+i*.24)+.036*Math.sin(h*3.7+i*.5)),d=.68+.12*Math.sin(h*62+i)+.14*Math.sin(h*183-i*.71)+.06*Math.sin(h*29+i*.34),g=e*(.58+.22*Math.sin(f*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(f*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,u),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Fd(n){let t,e,i="";function s(r,o,a,l,c,h){let f=r.weather;if(!Ly(f)||!l||!c){t&&(t.hidden=!0),i="";return}let u=o.matrixWorld.elements,d=u[0]-u[2],g=kh(r.solar,o),S=f==="aurora"?h==="low"?7:15:30,m=!r.motion||f==="full-moon"?0:Math.floor(a*S),p=[f,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),h].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=f;let v=Math.min(1,(h==="low"?750:h==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let M=e.createLinearGradient(0,0,0,c);M.addColorStop(0,"#060a21e0"),M.addColorStop(.35,"#10162e99"),M.addColorStop(.74,"#20254424"),M.addColorStop(1,"#21274700"),e.fillStyle=M,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let y=On(x+601),w=.55+1.2*On(x+150);e.globalAlpha=(1-y)*(.32+.62*On(x)),e.fillRect(l*Bh(On(x+66)-d*.09),c*y*.85,w,w)}e.globalAlpha=1,f==="full-moon"&&Dy(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),f==="aurora"&&Uy(e,l,c,m/S,d),f==="meteor-shower"&&Ny(e,l,c,m/S,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Fl=`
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
`;function Qs(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var Fy=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Od=new Map;for(let n of Fy)for(let[t,e]of n.options)Od.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var Oy=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function By(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function fo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=By((Oy(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var ky=["white","blue","yellow","orange","red"],Ol=24;function zy(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||fo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,h=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*h,dx:c,dy:h,left:r.duration-o})}return i}function ps(n){return n==="high-temperature"||n==="icing"?0:ky.indexOf(Od.get(n)?.level)}function Bd(n,t,e=t,i=zy(n)){let s=fo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&ps(l.weather)>=ps(s)&&(s=l.weather)}return s}var zh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Bl=(n,t,e)=>n+(t-n)*e;function Vy(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Bl(n>>s&255,t>>s&255,e))<<s;return i}function Gy(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=zh.findIndex(f=>f[0]>e),s=zh[i-1],r=zh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((f,u)=>(u<4?Vy:Bl)(f,r[u+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],h=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*h,c,-Math.sin(l)*h],night:Bl(s[7],r[7],o),dusk:Bl(s[8],r[8],o)}}var Hy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},kd=new Map(Object.entries(Hy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function vi(n){return kd.get(n)??kd.get("clear")}function kl(n){if(!n?.time)return n;let t=fo(n.base,n.time),e=i=>fo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Vh(n,t){return n=kl(n),n?.showEffects===!1?"clear":Bd({weather:n?.base??"clear"},t,t,n?.fronts??[])}function zl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=kl(n),r=ps(t),o=s.filter(a=>a.radius>0&&ps(a.weather)>=r).sort((a,l)=>ps(a.weather)-ps(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Gi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function zd(n,t={x:0,y:0},e=0){let i=Vh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=Gy(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...vi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Gi(e):0}}var ms=4200,po=n=>n-Math.floor(n),mo=yi.clamp;function Vl(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var Vd={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function Wy(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...vi(t.weather)}})}function Gd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?mo(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Gh(){let n=new rn,t=new yn,e=new fe,i=[],s=[],r=0,o=0,a=0;function l(h,f=ms,u){if(r=mo(Math.floor(f),0,ms),i=[],s=[],!(!h||!r)){o=h.width/2,a=h.height/2,i=Wy(u??zl(h));for(let d of i)!Vd[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:Vd[d.weather],weight:0})}}function c(h,f,u,d,g,S){if(!s.length||!(u>0))return 0;S?.motion===!1&&(h=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=Gi(h),v=0,M=0;for(let x of s){let y=x.global?1:Math.min(1,x.radius/u),w=x.global||Math.hypot(f.x-x.x,f.y-x.y)<=u+x.radius;x.weight=w?x.rate*Math.max(.025,y*y):0,v+=x.weight}for(let x of s){if(!x.weight||M>=r)continue;let y=x.weather,w=x.snow,_=y==="typhoon",b=Math.min(u,500),E=x.global?u:Math.min(x.radius,u),T=x.global?f.x:mo(f.x,x.x-x.radius+E,x.x+x.radius-E),C=x.global?f.y:mo(f.y,x.y-x.radius+E,x.y+x.radius-E),P=Math.min(160,u*.38);if(y==="thunderstorm"&&p>.16&&M+16<=r){let I=Math.floor(h/6),H=Math.min(E*.14,P*.18),U=T+Math.sin(I*7.7)*H,z=C+Math.cos(I*1.7)*H,G=U,W=z,Z=P;for(let B=1;B<=16;B++){let j=U+Math.sin(B*3.91+I)*H*.17+Math.sin(B*.56)*H*.4,nt=z+Math.cos(B*2.4+I)*H*.21,ft=P*(1-B/16);Math.abs(j)<=o&&Math.abs(nt)<=a&&Math.abs(G)<=o&&Math.abs(W)<=a&&Gd(x,G,W,j,nt)&&(g(G,Z,W,j,ft,nt,y,p,!0),M++),G=j,W=nt,Z=ft}}let D=Math.min(r-M,Math.ceil(r*x.weight/Math.max(1,v))),A=Math.max(.035,b*(w?.0014+.0014*x.wind:.011+x.wind*.009)),L=(w?.45:.18)+x.wind*(w?1.7:.64),O=h*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+L);for(let I=0;I<D;I++){let H=Vl(I+ms+1),U=po(Vl(I+1)+O*(.83+.34*H)),z=(1-U)*P,G=x.dx,W=x.dy,Z,B,j=Vl(I+2*ms+1),nt=Vl(I+3*ms+1),ft=(U-.5)*L*P;if(_){let Rt=T+(2*po(j-T/(2*E))-1)*E-x.x,Bt=C+(2*po(nt-C/(2*E))-1)*E-x.y,lt=Math.hypot(Rt,Bt),At=ft/(lt+P*.12);if(lt<.06*E)continue;let Ct=Math.sin(At),dt=Math.cos(At);Z=x.x+Rt*dt-Bt*Ct,B=x.y+Rt*Ct+Bt*dt,G=(x.y-B)/lt,W=(Z-x.x)/lt}else{let Rt=w?Math.sin(I+h*2.9)*A*3.7:0;Z=T+(2*po(j+(ft*G+Rt*W-T)/(2*E))-1)*E,B=C+(2*po(nt+(ft*W-Rt*G-C)/(2*E))-1)*E}if(Math.abs(Z)>o||Math.abs(B)>a||(n.center.set(Z,z,B),d&&!t.intersectsSphere(n)))continue;let ut=m?mo(.5+((Z-f.x)*m[8]+(B-f.y)*m[10])/u,0,1):.5,Pt=A*(.44+.58*ut+.54*H),Zt=Z-Pt*L*G,yt=B-Pt*L*W;Math.abs(Zt)>o||Math.abs(yt)>a||!Gd(x,Z,B,Zt,yt)||(g(Z,z,B,Zt,z+Pt,yt,y,.25+.34*ut+.4*H,!1),M++)}}return M}return{configure:l,paint:c,get fields(){return i}}}var go={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function Xy(){let n=new Wn(Qs(),128,128,Bi);n.wrapS=n.wrapT=Ri,n.minFilter=mn,n.magFilter=We,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new rs,e=new qn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Ol+1;function s(m){let p=new Xn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new It},extent:{value:new It},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new zt},flash:{value:0}},h=new Ye({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),f=new Oe(t,h);f.frustumCulled=!1,f.renderOrder=2;let u=new zt,d=new zt;function g(m,p,v){c.extent.value.set(m.width*.5,m.height*.5);let M=v<=640?1:v<=2400?2:3,x=0;for(let[y,w]of p.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*y);let _=go[w.weather];if(!_)continue;let[b,E,T,C]=_,P=C===4?1:M,D=1-(1-E)**(1/P);u.set(b);for(let A=0;A<P;A++){let L=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*L,w.dy*L,w.first,w.last),a.setXYZW(x,u.r,u.g,u.b,D),l.setXYZW(x,T*(A+.23)/P,C,A,+!!w.global),x++}}t.instanceCount=x;for(let y of[r,o,a,l])y.needsUpdate=!0}function S(m,p,v,M){M?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,v),c.focus.value.set(p.x,p.y),c.flash.value=Gi(m),c.light.value.set(16777215).lerp(d.set(M?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(M?.night??0))}return{mesh:f,configure:g,paint:S,dispose(){h.dispose(),t.dispose(),n.dispose()}}}function Hh(n){let t=Gh(),e,i,s="",r=0,o=0,a=!1,l=new zt(9816550),c=new zt(16120319),h=new zt(14085119);function f(){let m=new Se;for(let p of["position","color"])m.setAttribute(p,new qe(new Float32Array(ms*6),3).setUsage(Fn));e=new Pi(m,new mi({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=Xy(),n.add(e,i.mesh)}function u(m,p=ms){let v=p+"|"+JSON.stringify(m);v!==s&&(s=v,t.configure(m,p),a=t.fields.some(M=>go[M.weather]),a&&(e||f(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,v,M,x,y,w,_,b){let{position:E,color:T}=e.geometry.attributes,C=2*r++;E.setXYZ(C,m,p,v),E.setXYZ(C+1,M,x,y);let P=b?h:w.includes("snow")||w==="blizzard"?c:l,D=b?_*1.8:_*(1-o*.53)*(P===c?1.32:1),A=P===l?D*.28:D;T.setXYZ(C,P.r*D,P.g*D,P.b*D),T.setXYZ(C+1,P.r*A,P.g*A,P.b*A)}function g(m,p,v,M,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,v,x),t.paint(m,p,v,M,d,x);let y=e.geometry;if(e.visible=r>0,y.setDrawRange(0,r*2),r)for(let w of[y.attributes.position,y.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function S(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:u,paint:g,get count(){return r},active:()=>a,dispose:S}}function Wh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,h=e-s,f=c*c*(3-2*c),u=h*h*(3-2*h);return((n[a+r]*(1-f)+n[a+o]*f)*(1-u)+(n[l+r]*(1-f)+n[l+o]*f)*u)/255-.5}function Hd(){let n=Gh(),t=new fe,e=Qs(),i=new V,s=new V,r=new V,o=Array.from({length:5},()=>[]),a,l,c,h,f,u,d=0,g,S,m,p;function v(T,C,P,D,A,L){(T!==a||l!==L)&&(l=L,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=C,h=Math.max(1,P),u=A,f=u.motion===!1?0:D,p=Gi(f)}function M(T,C){let P=n.fields;for(let D=P.length-1;D>=0;D--){let A=P[D];if(A.global||(T-A.x)**2+(C-A.y)**2<=A.radius**2)return A}}function x(T,C,P,D,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/P-1,1-2*(C+.5)/D,A).applyMatrix4(t),M(i.x,i.z)}function y(T){if(T.global)return 1;let C=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-yi.smoothstep(C,.47,1)}function w(T,C,P,D,A,L,O){if(!n.fields.length)return;t.copy(A).invert();let I=A.elements;for(let H=0,U=Math.min(2600,Math.floor(P*D/300));H<U;H++){let z=H*6,G=Math.floor((L[z]*256+L[z+1])*P/65536),W=Math.floor((L[z+2]*256+L[z+3])*D/65536),Z=x(G,W,P,D,C[W*P+G]);if(!Z||Z.wind<.2||L[z+4]>255*Z.wind)continue;let B=-Z.dy,j=Z.dx;Z.weather==="typhoon"&&(B=i.x-Z.x,j=i.z-Z.y);let nt=(B*I[0]+j*I[8])*P,ft=-(B*I[1]+j*I[9])*D,ut=Math.hypot(nt,ft)||1,Pt=Math.max(0,Math.sin(H*1.53+f*(.7+Z.wind*2))),Zt=(69+52*(Z.weather==="sea-tide"))*y(Z)*Pt*Z.wind*(1-u.night*.68);if(!(Zt<2))for(let yt=0;yt<2+Z.wind*L[z+5]/34;yt++){let Rt=G+Math.round(yt*nt/ut),Bt=W+Math.round(yt*ft/ut);if(Rt<0||Rt>=P||Bt<0||Bt>=D||C[Bt*P+Rt]===2)break;if(O?.[Bt*P+Rt])continue;let lt=(Bt*P+Rt)*4;T[lt]+=Zt*.7,T[lt+1]+=Zt*.91,T[lt+2]+=Zt}}}function _(T,C,P){let D=Math.min(144,Math.ceil(C/9)),A=Math.min(88,Math.ceil(P/9));g||(g=document.createElement("canvas"),S=g.getContext("2d")),(!m||g.width!==D||g.height!==A)&&(g.width=D,g.height=A,m=S.createImageData(D,A));let L=m.data;L.fill(0);for(let O=0;O<A;O++)for(let I=0;I<D;I++){let H=Math.floor((I+.5)*C/D),U=Math.floor((O+.5)*P/A),z=x(H,U,C,P,T[U*C+H]);if(!z||!go[z.weather])continue;let[G,W,Z,B]=go[z.weather],j=(i.x-z.x)/h,nt=(i.z-z.y)/h,ft=(j*z.dx+nt*z.dy)*8-f*(.18+z.wind*.7),ut=(j*z.dy-nt*z.dx)*5,Pt=Wh(e,ft,ut),Zt=1+.54*Pt+.31*Wh(e,ft*3.3,ut*2.4+Pt)+.15*Wh(e,ut*6,ft*7)+(B===3?.18*Math.sin(Math.atan2(nt,j)*4-Math.hypot(j,nt)*44-f*2):0),yt=Math.max(.18,1-i.y/(Z*h+1)),Rt=B===2?p:0,Bt=1-.64*u.night+.45*Rt,lt=(O*D+I)*4;L[lt]=(G>>16)*Bt,L[lt+1]=(G>>8&255)*(Bt-.1*u.dusk),L[lt+2]=(G&255)*(Bt+.13*u.night-.19*u.dusk),L[lt+3]=255*y(z)*Math.min(.86,(W*Zt+Rt*.2)*Math.min(1,yt))}S.putImageData(m,0,0)}function b(T,C,P,D,A){d=0;for(let L of o)L.length=0;n.fields.length&&(t.copy(D).invert(),_(T,C,P),n.paint(f,c,h,A,(L,O,I,H,U,z,G,W,Z)=>{if(s.set(L,O,I).applyMatrix4(D),r.set(H,U,z).applyMatrix4(D),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let B=(1+s.x)*C/2,j=(1-s.y)*P/2;if(B<0||B>=C||j<0||j>=P||s.z>T[Math.floor(j)*C+Math.floor(B)]+1e-6)return;let nt=Z?4:(vi(G).snow?2:0)+(W>.58?1:0);o[nt].push(B,j,(1+r.x)*C/2,(1-r.y)*P/2),d++},u))}function E(T,C,P){if(n.fields.length){T.save(),T.drawImage(g,0,0,C,P),T.lineCap="round";for(let D=0;D<o.length;D++){let A=o[D];if(A.length){T.beginPath();for(let L=0;L<A.length;L+=4)T.moveTo(A[L],A[L+1]),T.lineTo(A[L+2],A[L+3]);D===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*p,T.stroke()),T.strokeStyle=D<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][D],T.globalAlpha=D===4?p:[.24,.48,.54,.84][D]*(1-.37*u.night),T.stroke()}}T.restore()}}return{set:v,waves:w,prepare:b,draw:E,at:M,sample:x,get count(){return d},get flash(){return p}}}var Hl,tr,qy=n=>Math.max(0,Math.min(1,n)),Ke=n=>(n=qy(n),n*n*(3-2*n)),Xh=(n,t,e)=>n+(t-n)*e;function yo(n,t){let e=Math.imul(n+187,374761393)+Math.imul(t-357,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function xo(n,t){let e=Math.floor(n),i=Math.floor(t),s=Ke(n-e),r=Ke(t-i);return Xh(Xh(yo(e,i),yo(e+1,i),s),Xh(yo(e,i+1),yo(e+1,i+1),s),r)}function Yy(n,t,e){for(let i=0;i<96;i++){let s=(i+.5)/96*2-1,r=(e+.5)/96,o=r*2-1,a=37*t,l=xo(s*5+a,o*4),c=xo(s*11+a,o*9),h=xo(s*23+a,o*16),f=yo(i+a,e),u=h*.3+l*.37+f*.12+c*.21,d,g;if(t===3){let m=Math.sqrt(s*s+o*o)+(u-.5)*.16;d=(.75*(1-Ke(m/.49))+.35*(1-Ke(Math.abs(m-.69)/.18))+.41*(1-Ke(Math.abs(m-.79)/.043))+.25*(1-Ke(Math.abs(m-.5)/.09)))*(.3+.85*Ke((u-.23)/.52)),g=.42+.52*u}else{let m=xo(s*13+a,r*4)*.39+xo(s*27+a,r*8)*.23+u*.38,p=Math.abs(s+.14*r*Math.sin(6*r+a)+.07*(l-.5)),v=(t===2?.84-.24*r:.72-.45*r)+.34*(m-.5),M=1-Ke((p-v*.38)/(.67*v+.13)),x=1-Ke((r-.61-(m-.52)*.63-(l-.5)*.13+p*.12)/.32),y=(1-Ke(p/.99))*(1-Ke((r-.53)/.46))*Ke((u-.5)/.25);d=(M*x*(.67+.26*m+.18*u)+.45*y)*Ke(r/.065),g=.3+.33*m+.3*u+.15*r+.092*s}let S=4*((e+(t>>1)*96)*192+i+(t&1)*96);n[S]=135+138*g,n[S+1]=169+99*g,n[S+2]=191+78*g,n[S+3]=255*d*Ke((1-Math.abs(s))/.08)*Ke((1-Math.abs(o))/.08)}}var Gl,_o=0;function qh(n){if(!Hl){for(Gl??=new Uint8ClampedArray(36864*4);_o<384;){if(n&&_o%4===0&&n.timeRemaining()<2){requestIdleCallback(qh);return}Yy(Gl,Math.floor(_o/96),_o%96),_o++}Hl=new Uint8Array(Gl.buffer),Gl=null}}typeof globalThis.requestIdleCallback=="function"&&requestIdleCallback(qh);function Yh(){return Hl||qh(),Hl}function Zh(){if(!tr){tr=document.createElement("canvas"),tr.width=tr.height=192;let n=tr.getContext("2d"),t=n.createImageData(192,192);t.data.set(Yh()),n.putImageData(t,0,0)}return tr}var vo=96;function Wd(n,t,e,i,s,r){return function(a,l,c,h,f=!1,u=1){if(l>=1.7)return;let d=l/(f?1.13:1),g=.5+.5*Math.sin(61.93*h+.72),S=c*(f?1.42:.79+.33*g),m=1-Math.exp(-8.7*d),p=1-Ke((d-.34)/.79),v=S*(.46+.65*m+d*.42),M=S*(.33+4.61*m)*p,x=1-Ke((l-.44)/1.26),y=S*(.96+3.88*(1-Math.exp(-1.66*l))+.93*l);if(n(12,a,i,y,16777215,x*.61,3),d<1.07&&n(12,a,i,S*(.68+1.01*m+d*.52),16777215,.82*p,3),f&&l<.31&&n(1,a,null,c*(4.3+3*m),11591153,.82*(1-l/.31)),M>.04*S&&r()){let _=S*(g-.5)*m*1.02;e.set(a.x+_,a.y+M,a.z+_*.63),n(11,a,e,v,16777215,p*.9,h%2);let b=u<.5?2:4;for(let E=0;E<b&&r();E++){let T=h*1.74+E*2.4,C=.5+.5*Math.sin(E*1.8+3.24*h+.4),P=d-.018*(E+1),D=.64+.31*C,A=P/D;if(A<0||A>=1)continue;let L=(1-Math.exp(-8*A))*(1-Ke((A-.23)/.77)),O=S*(.29+(1-C)*2.7+1.09*m)*(1-Math.exp(-4*A)),I=Math.cos(T),H=Math.sin(T);t.set(a.x+O*I*.23,a.y,a.z+O*H*.23),e.set(a.x+O*I+_*.38,a.y+S*(1.88+2.42*C)*L,a.z+O*H),n(11,t,e,v*(E===2?.98:.69),16777215,.74*(1-A*A),E%3)}r()&&(e.set(a.x+_*.8,a.y+M*.56,a.z),n(11,a,e,S*(1.28+1.04*m+d),16777215,p*.5,2))}if(u<.45||d<.07||d>1.26)return;let w=Math.ceil(s.density*u*21);for(let _=0;_<w&&r();_++){let b=2.39996*_+1.52*h,E=.5+.5*Math.sin(h*2.93+_*77.6),T=.5+.5*Math.sin(b*6.275+.2),C=(d-.042*(_%5))/(.53+.55*E);if(C<0||C>=1)continue;let P=S*(.37+(.8+3.89*T)*(1.23-.58*E)*C);t.set(a.x+P*Math.cos(b),a.y+S*(.76+4.18*E)*4*C*(1-C),a.z+P*Math.sin(b)),n(13,t,null,S*(.019+.047*T),15923711,.78*(1-C*C)*Ke(C*4),0)}}}var Zy=n=>Math.min(1,Math.max(0,n)),Jy=[4185343,12255231,3179007,8385279],jy=[16744992,16768116,16732180,16757281],Xd=(n,t)=>t||n==="ray"||n==="computer",Wl=n=>1-Math.exp(-Math.max(0,n+.009)*17);function qd(n,t,e,i,s,r){if(t<0||t>.96||s<1)return;let o=e?Jy:jy;for(let a=0;a<s;a++){let l=a+n*31,c=(a/3|0)+n*17,h=.5+.5*Math.sin(l*4.33+1),f=.5+.5*Math.cos(l*3.11+1),u=a%3===0,d=a%6===1,g=d?.84+.116*f:u?.26+.14*h:.37+.25*f,S=t/g;if(S>=1)continue;let m=c*2.399963+.27*Math.sin(c*8.25)+(u?0:.41*(f-.5)),p=i?.94*Math.sin(l*8.17+.27):Math.min(.985,.23+.64*Math.sin(c*8.17+.27)+(u?0:(h-.5)*.29)),v=Math.sqrt(1-p*p),M=Math.cos(m)*v,x=Math.sin(m)*v,w=(u?6.3+9.3*h:d?8.4+10*f:4.1+9.9*h)*(d?.4*(1-Math.exp(-t*10))+.6*S:.63*(1-Math.exp(-t*13))+.37*S),_=w*(1-(d?.085+.33*Math.exp(-t*13):(u?.94:.42)*(1-S*S)*(1-.78*S))),b=(u?.85+.42*f:d?.27:.24+.22*h)*(1-.68*S),E=(d?.93:u?1.34:1.08)*(1-S*S)*(1-.45*S);r(M*_,p*_,x*_,M*w,p*w,x*w,b,o[a%4],E)}}function Yd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,h=Math.hypot(l,c);if(h<.4||a<.004)return;let f=-c/h,u=l/h;function d(g,S,m){let p=l*.16,v=c*.16,M=f*g,x=u*g;n.globalAlpha=Zy(S),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+M,e+v+x),n.lineTo(i,s),n.lineTo(t+p-M,e+v-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var Jd=n=>Math.max(0,Math.min(1,n)),Hi=n=>(n=Jd(n),n*n*(3-2*n)),Zd={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function jd(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Kd(n,t,e,i,s){if(!n||t<=0||t>=Zd[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,h=a?2304825:o?9747666:10389875;for(let f=0;f<l;f++){let u=f*2.399963+e*.92,d=.5+.5*Math.sin(u*6.2),g=.5+.5*Math.cos(u*2.86),S=.025+f%3*.076+d*.06,m=t-S;if(m<=0)continue;let p=Zd[n]*(f%3===1?.75:.87+.13*g)-S,v=Hi(m/.24)*(1-Hi((m/p-.28)/.72));if(v<.004)continue;let M=1-Math.exp(-m*1.56),x=u+m*(f%2?-.56:.66),y=.32+M*(.98+1.56*d)+m*.54,w=y*Math.cos(x),_=y*Math.sin(x);if(r){s(w,.4+m*(4+3*g),_,.32+.37*d,8642047,.58*v,u);continue}let b=f%3!==1,E=a?1.8+M*(b?3+3*g:1.5)+m*(b?1.6:.92):o?1.1+M*(2+g*3)-m*.66:.9+m*(1.25+g),T=m*(a?2.92:1.9)*(.77+.41*g),C=(.64+M*(1.15+1.39*d)+m*.64)*(a?1.19:1),P=f%4===2,D=P?c:a&&f%4===3?5464177:h,A=(P?.32:a?.68:.43)*v;s(w+T,E+Math.sin(x)*M*.63,_+T*.27,C,D,A,u+m*.31)}}var Mo=new Map,ii=64,Ky;function $y(){let n=new Float64Array(ii*ii*3),t=(s,r)=>{let o=Math.imul(s+71,374761393)+Math.imul(r+13,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},e=(s,r,o)=>s+(r-s)*o,i=(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=Hi(s-o),c=Hi(r-a);return e(e(t(o,a),t(o+1,a),l),e(t(o,a+1),t(o+1,a+1),l),c)};for(let s=0;s<ii;s++)for(let r=0;r<ii;r++){let o=(r+.5)/ii*2-1,a=(s+.5)/ii*2-1,l=Math.hypot(o,a),c=.54*i(o*3,a*3)+.28*i(o*6,a*6)+.18*i(o*13,a*13),h=(1-Hi((l-.15+.78*(c-.5))/.7))*(1-Hi((l-.85)/.15)),f=.7+.54*c,u=47*Hi((.12-a)*1.44)*Hi(l*2.1)*c*1.8,d=(s*ii+r)*3;n[d]=f,n[d+1]=u,n[d+2]=255*h*(.57+c*.52)}return n}function Qy(n){let t=document.createElement("canvas");t.width=t.height=ii;let e=t.getContext("2d"),i=e.createImageData(ii,ii),s=i.data,r=Ky??=$y();for(let o=0,a=0;o<s.length;o+=4,a+=3){let l=r[a],c=r[a+1];s[o]=(n>>16)*l+c,s[o+1]=(n>>8&255)*l+c,s[o+2]=(n&255)*l+c,s[o+3]=r[a+2]}return e.putImageData(i,0,0),t}function $d(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=Mo.get(s);a||(Mo.size>=16&&Mo.delete(Mo.keys().next().value),Mo.set(s,a=Qy(s))),n.save(),n.globalAlpha=Jd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var Qd=new V,me=new V,gs=new V,Xl=new V,Wi=new V,tp=new V,tv=new V(0,1,0),ev=new V(1,0,0),Jh=new zt,xs=n=>Math.max(0,Math.min(1,n)),nv=Float64Array.from({length:33},(n,t)=>Math.cos(t*Math.PI/16)),iv=Float64Array.from({length:33},(n,t)=>Math.sin(t*Math.PI/16));function ep(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let h=c>1152?Math.ceil(c/960):1,f=1152,u=48;function d(m){m.applyMatrix4(e.matrixWorldInverse);let p=e.isPerspectiveCamera?-m.z:1;return p<=0||(m.applyMatrix4(e.projectionMatrix),Math.abs(m.z)>1)?0:(m.x=i*(1+m.x)*.5,m.y=s*(1-m.y)*.5,s*.5*e.projectionMatrix.elements[5]/p)}function g(m,p,v,M,x,y,w){n.beginPath(),n.moveTo(m,p),n.lineTo(v,M),n.strokeStyle=y,n.lineWidth=x,n.globalAlpha=xs(w),n.stroke()}function S(m,p,v,M,x,y,w){let _=v-m,b=M-p,E=Math.hypot(_,b);if(E<.25)return;let T=-b*x/E,C=_*x/E,P=n.createLinearGradient(m-T,p-C,m+T,p+C);for(let D of[-.5,.5])P.addColorStop(.5+D,y+"00"),P.addColorStop(.5+D*.6,y+"0b"),P.addColorStop(.5+D*.39,y+"19"),P.addColorStop(.5+D*.29,"#ff380955"),P.addColorStop(.5+D*.18,"#ff4c0d89"),P.addColorStop(.5+D*.128,"#ff9c30ac"),P.addColorStop(.5+D*.095,"#ffc73fcc"),P.addColorStop(.5+D*.066,"#ffda7de0"),P.addColorStop(.5+D*.042,"#fffffc");n.lineCap="butt",g(m,p,v,M,x*2,P,w),g(m,p,v,M,Math.max(.7,x*.104),"#fffde8",w*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let m=0;m<c&&f;m++){let p=l.getY(m),v=l.getZ(m),M=l.getX(m);if(h>1&&m%h&&p!==1&&p!==7&&p!==11)continue;gs.fromBufferAttribute(r,m);let x=d(Qd.copy(gs));if(!x)continue;let y=Math.min(Math.max(i,s),M*x);if(y<.25)continue;let{x:w,y:_}=Qd,b=p===11||p===0||p>=5&&p<=8;if(!b&&(w<-y||w>i+y||_<-y||_>s+y))continue;if(f--,p===11||p===12||p===13){if(n.globalCompositeOperation="source-over",n.globalAlpha=xs(v),p===13)n.fillStyle="#ebfaff",n.fillRect(w-y*.6,_-y,.99*y,1.48*y);else if(n.drawImage){let T=l.getW(m),C=vo;n.save(),p===11?(me.fromBufferAttribute(o,m).add(gs),d(me)&&(n.transform(y,0,me.x-w,me.y-_,w,_),n.drawImage(Zh(),(T&1)*C,(T>>1)*C,C,C,-1,0,2,1))):(me.copy(gs),me.x+=M,d(me)&&(Wi.copy(gs),Wi.z+=M,d(Wi)&&(n.transform(me.x-w,me.y-_,Wi.x-w,Wi.y-_,w,_),n.drawImage(Zh(),C,C,C,C,-1,-1,2,2)))),n.restore()}continue}if(Jh.fromBufferAttribute(a,m),n.globalCompositeOperation=p===4?"source-over":"lighter",n.drawImage&&(p===4||p===2&&l.getW(m)!==0)){$d(n,w,_,y,Jh.getHex(),v,l.getW(m));continue}let E="#"+Jh.getHexString();if(p===10){let T=n.createRadialGradient(w,_,0,w,_,y);T.addColorStop(0,"#fff1b8"),T.addColorStop(.16,E+"bb"),T.addColorStop(.35,E+"32"),T.addColorStop(1,E+"00"),n.globalAlpha=xs(v),n.fillStyle=T,n.fillRect(w-y,_-y,2*y,2*y);continue}if(b){me.fromBufferAttribute(o,m).add(gs);let T=d(me);if(!T)continue;if(p===7){let C=(y+Math.min(Math.max(i,s),M*T))*.5;u>0&&n.createLinearGradient?(u--,S(w,_,me.x,me.y,C,E,v)):(g(w,_,me.x,me.y,Math.max(1,C*.56),E,v*.36),g(w,_,me.x,me.y,Math.max(.9,C*.26),"#ffb93c",v*.54),g(w,_,me.x,me.y,Math.max(.7,C*.11),"#fffffc",v));continue}if(p===8){g(w,_,me.x,me.y,Math.max(1,y*.93),E,v*.21),g(w,_,me.x,me.y,Math.max(.8,y*.39),E,v*.58),g(w,_,me.x,me.y,Math.max(.6,y*.14),"#e7ffff",v);continue}if(p===6){g(w,_,me.x,me.y,Math.max(1,y*1.45),E,v*.21),g(w,_,me.x,me.y,Math.max(.65,y*.42),E,v*.54);continue}if(p===5&&n.fill){Yd(n,w,_,me.x,me.y,y,E,v);continue}g(w,_,me.x,me.y,Math.max(1,y*1.5),E,v*.14),g(w,_,me.x,me.y,Math.max(.75,y*.58),E,v*.55),g(w,_,me.x,me.y,Math.max(.54,y*.18),"#fffcf5",v*.87)}else if(p===3){Xl.fromBufferAttribute(o,m).normalize(),Wi.crossVectors(Xl,Math.abs(Xl.y)>.98?ev:tv).normalize(),tp.crossVectors(Xl,Wi),n.beginPath();let T=!0;for(let C=0;C<=32;C++){if(me.copy(gs).addScaledVector(Wi,.91*M*nv[C]).addScaledVector(tp,.91*M*iv[C]),!d(me)){T=!0;continue}T?n.moveTo(me.x,me.y):n.lineTo(me.x,me.y),T=!1}n.strokeStyle=E,l.getW(m)<-1?(c<=384&&(n.lineWidth=Math.max(2.4,y*.23),n.globalAlpha=xs(v*.17),n.stroke()),n.globalAlpha=xs(v*.94),n.lineWidth=Math.max(1.2,y*.075)):(n.globalAlpha=xs(v*.72),n.lineWidth=Math.max(.65,y*.028)),n.stroke()}else{let T=p===4,C=p===1,P=n.createRadialGradient(w,_,0,w,_,y);P.addColorStop(0,T?E:"#fffef2"),P.addColorStop(C?.14:.34,E+(T?"9a":C?"c0":"cb")),P.addColorStop(.64,E+(T?"43":"15")),P.addColorStop(1,E+"00"),n.globalAlpha=xs(v),n.fillStyle=P,n.fillRect(w-y,_-y,2*y,2*y),C&&y>3&&(g(w-y*.73,_,w+y*.73,_,.7,E,v*.28),g(w-y*.22,_,w+y*.22,_,.8,"#ffffff",v*.69))}}n.restore()}function ql(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new El({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return av(document.createElement("canvas"))}function ip(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function sv(n,t,e,i){function s(r,o,a,l,c,h,f){if(h<=c)return;let u=(o.x-r.x)/(o.y-r.y),d=(o.z-r.z)/(o.y-r.y),g=(l.x-a.x)/(l.y-a.y),S=(l.z-a.z)/(l.y-a.y);for(let m=c;m<h;m++){let p=m+.5-r.y,v=m+.5-a.y,M=r.x+p*u,x=a.x+v*g,y=r.z+p*d,w=a.z+v*S;if(x<M){let C=M,P=y;M=x,x=C,y=w,w=P}let _=Math.max(0,Math.ceil(M-.5)),b=Math.min(n,Math.ceil(x-.5));if(_>=b)continue;let E=(w-y)/(x-M),T=y+(_+.5-M)*E;for(let C=m*n+_,P=m*n+b;C<P;C++,T+=E)T<i[C]&&T>=-1&&T<=1&&(i[C]=T,e[C]=f)}}return function(o,a,l,c){if(o.y>a.y){let d=o;o=a,a=d}if(a.y>l.y){let d=l;l=a,a=d}if(o.y>a.y){let d=o;o=a,a=d}let h=Math.max(0,Math.ceil(o.y-.5)),f=Math.ceil(a.y-.5),u=Math.min(t,Math.ceil(l.y-.5));h>=u||(f>h&&s(o,a,o,l,h,Math.min(f,u),c),f<u&&s(a,l,o,l,Math.max(f,h),u,c))}}var rv=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,np=new zt,_s;function jh(n){if(n<=0)return 0;if(n>=1)return 255;if(!_s){_s=new Uint8Array(16385);for(let e=0;e<_s.length;e++)_s[e]=np.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return _s[t]===_s[t+1]?_s[t]:np.setRGB(n,0,0).getHex()>>>16}function Kh(n,t){let e=jh(n.r)<<16|jh(n.g)<<8|jh(n.b),i=Math.round(t*255);return rv?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function ov(n,t,e,i,s,r,o,a,l=0,c,h){let f=Math.min(2048,Math.floor(e*i/350)),u=Math.min(e*.34,i*.58);for(let d=0;d<f;d++){let g=d*5,S=s[g]*i/256+s[g+1]*i/65536|0,m=(s[g+2]+s[g+3]-255)/255,p=r+u*m|0;if(p+6<0||p>=e)continue;let v=c?.(p,S,e,i,t[S*e+Math.max(0,p)]),M=1-Math.abs(m),x=s[g+4]/255,w=(.72+.28*Math.cos(l*(1+3*(v?.wind??.13))+d*1.61))*o*(1-.9*(v?.cover??0))*M*M*(1-.79*S/i)*(.17+.83*x*x);for(let _=Math.max(0,p),b=Math.min(e,p+1+x*5);_<b;_++){let E=S*e+_;t[E]===2||h?.[E]||(n[E*4]+=w*a.r,n[E*4+1]+=w*a.g,n[E*4+2]+=w*a.b)}}}function av(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new fe,i=new fe,s=new fe,r=new V,o=new V,a=new V,l=new V,c=new zt,h=new zt,f=new zt,u=new de,d=new V(-.46,.82,.34).normalize(),g=[],S=new yn,m=new rn,p=1,v,M,x,y,w,_,b,E,T,C,P=!1,D=[];function A(G){let W=D.length===G.length;D.length=G.length;for(let Z=0;Z<G.length;Z++){let B=G[Z],j=D[Z]??={},nt=B.instanceMatrix?.version,ft=B.instanceColor?.version,ut=B.count,Pt=B.material.opacity;(j.mesh!==B||j.matrix!==nt||j.color!==ft||j.count!==ut||j.opacity!==Pt||!j.world?.equals(B.matrixWorld))&&(W=!1,j.mesh=B,j.matrix=nt,j.color=ft,j.count=ut,j.opacity=Pt,(j.world??=new fe).copy(B.matrixWorld))}return W}function L(G){return!G||v*M>21e5?(P=!1,null):(C??={vp:new fe,color:new Uint32Array(v*M),water:new Float32Array(v*M),terrain:new Float32Array(v*M)},C)}function O(G,W,Z,B,j){E!==j&&(P=!1),E=j,T=E.motion===!1?0:B,b??=Hd(),b.set(G,W,Z,T,E,n.dataset.quality),d.fromArray(E.solar),d.y=Math.max(.12,d.y),d.normalize()}function I(G,W){C=null,P=!1,v=n.width=Math.max(1,Math.floor(G*p)),M=n.height=Math.max(1,Math.floor(W*p)),x=t.createImageData(v,M),w=new Uint32Array(x.data.buffer),y=new Float32Array(v*M),_=sv(v,M,w,y)}function H(G,W){let Z=s.elements,B=v*.5,j=M*.5;if(Z[3]===0&&Z[7]===0&&Z[11]===0&&Z[15]===1&&W)for(let nt=0,ft=0;ft<W.length;nt++,ft+=3){let ut=W[ft],Pt=W[ft+1],Zt=W[ft+2],yt=g[nt]??=new V;yt.x=(1+(Z[0]*ut+Z[4]*Pt+Z[8]*Zt+Z[12]))*B,yt.y=(1-(Z[1]*ut+Z[5]*Pt+Z[9]*Zt+Z[13]))*j,yt.z=Z[2]*ut+Z[6]*Pt+Z[10]*Zt+Z[14]}else{let nt=W?W.length/3:G.count;for(let ft=0;ft<nt;ft++){let ut=g[ft]??=new V;W?ut.fromArray(W,ft*3):ut.fromBufferAttribute(G,ft),ut.applyMatrix4(s),ut.x=(1+ut.x)*B,ut.y=(1-ut.y)*j}}}function U(G,W){G.save();for(let Z of W){let B=Z.geometry,j=B.attributes.position,nt=B.attributes.color;s.multiplyMatrices(e,Z.matrixWorld),G.globalAlpha=Z.material.opacity;for(let ft=B.drawRange.start,ut=Math.min(j.count,ft+B.drawRange.count,ft+8e3);ft+1<ut;ft+=2)o.fromBufferAttribute(j,ft).applyMatrix4(s),a.fromBufferAttribute(j,ft+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(G.strokeStyle=(nt?f.fromBufferAttribute(nt,ft):Z.material.color).getStyle(),G.beginPath(),G.moveTo((1+o.x)*v/2,(1-o.y)*M/2),G.lineTo((1+a.x)*v/2,(1-a.y)*M/2),G.stroke())}G.restore()}function z(G,W,Z=!1){if(!x)return;G.updateMatrixWorld(),W.updateMatrixWorld(),e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse);let B=W.projectionMatrix.elements,j=Z==="duel"&&(B[8]||B[9]);P&&!j&&!C.vp.equals(e)&&(P=!1),S.setFromProjectionMatrix(e);let nt=[],ft=[],ut=[],Pt=[],Zt=[],yt=j?null:L(Z),Rt=!!yt&&Z==="incident",Bt=!!yt&&Z==="duel";yt&&yt.duel!==Bt&&(P=!1,yt.duel=Bt),yt&&yt.incident!==Rt&&(P=!1,yt.incident=Rt),G.traverseVisible(dt=>{if(dt.isLineSegments&&ut.push(dt),!dt.isMesh)return;let wt=dt.geometry;Rt&&dt.parent?.userData.chartDamage?Zt.push(dt):dt.userData.surface?nt.push(dt):wt.isInstancedBufferGeometry&&wt.attributes.style&&wt.attributes.origin?Pt.push(wt):dt.material.isShaderMaterial||ft.push(dt)});let lt=nt.find(dt=>dt.userData.surface==="water")?.material.uniforms;function At(dt){let wt=dt.geometry,kt=dt.material,Lt=wt.attributes.position,ee=wt.attributes.color;if(!Lt||!Lt.count||!kt.visible)return;let se=dt.userData.surface==="water",re=wt.attributes.paintRole,k=re&&kt.userData.appearance.value,gt=E?.dusk??k?.x??0,it=E?.night??k?.y??0,Mt=new V,$=wt.index?.array,Et=wt.drawRange.start,rt=Math.min(Et+wt.drawRange.count,$?.length??Lt.count),at=!Lt.isInterleavedBufferAttribute&&Lt.itemSize===3&&!Lt.normalized&&!Lt.isFloat16BufferAttribute?Lt.array:null,F=!se&&kt.isMeshBasicMaterial&&!re;wt.boundingSphere||wt.computeBoundingSphere();for(let R=0,K=dt.isInstancedMesh?dt.count:1;R<K;R++){if(dt.isInstancedMesh){if(dt.getMatrixAt(R,i),i.premultiply(dt.matrixWorld),!S.intersectsSphere(m.copy(wt.boundingSphere).applyMatrix4(i)))continue}else i.copy(dt.matrixWorld);!F&&!se&&u.getNormalMatrix(i);let pt=F?null:b?.at(i.elements[12],i.elements[14]);re&&Mt.setFromMatrixPosition(i).sub(W.position).normalize(),s.multiplyMatrices(e,i),H(Lt,at),dt.instanceColor?dt.getColorAt(R,h):h.copy(kt.color??lt.sea.value);for(let q=Et;q+2<rt;q+=3){let J=$?$[q]:q,xt=$?$[q+1]:q+1,Q=$?$[q+2]:q+2,ot=g[J],vt=g[xt],X=g[Q];if(Math.max(ot.z,vt.z,X.z)>1)continue;let st=Math.min(ot.y,vt.y,X.y),tt=Math.max(ot.y,vt.y,X.y);if(tt<=.5||st>=M||Math.ceil(st-.5)===Math.ceil(tt-.5))continue;let _t=Math.min(ot.x,vt.x,X.x),Tt=Math.max(ot.x,vt.x,X.x);if(Tt<=.5||_t>=v||Math.ceil(_t-.5)===Math.ceil(Tt-.5))continue;if(f.copy(h),F){ee&&kt.vertexColors&&f.multiply(c.fromBufferAttribute(ee,J)),_(ot,vt,X,Kh(f,kt.opacity));continue}let St=b&&dt.userData.surface?b.at((Lt.getX(J)+Lt.getX(xt)+Lt.getX(Q))/3,(Lt.getZ(J)+Lt.getZ(xt)+Lt.getZ(Q))/3):pt,Ot=b?St?.cover??0:k?.z??0,jt=St?.weather==="thunderstorm"?b.flash:0;if(se){let bt=Lt.getY(J)>0||Lt.getY(xt)>0||Lt.getY(Q)>0;if(f.multiplyScalar(lt.tint.value*(bt?1.65:1)*(1-.32*Ot)),St?.weather==="aurora"){let $t=.5+.38*Math.sin((ot.x+vt.x+X.x)/v*2.7+T*.12);f.g+=$t*.044,f.b+=$t*.032}jt&&f.lerp(lt.haze.value,.34*jt);let Dt=Math.min(1,Math.max(0,1-(ot.y+vt.y+X.y)/(3*M)));f.lerp(lt.haze.value,(.17+.17*Ot)*Dt**3)}else{if(re){let bt=re.getX(J);bt!==7&&f.fromBufferAttribute(ee,J),o.fromBufferAttribute(Lt,J),a.fromBufferAttribute(Lt,xt),l.fromBufferAttribute(Lt,Q),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),r.dot(Mt)>0&&r.negate();let Dt=.46+.31*r.y,$t=Math.max(0,r.dot(d))*(1-.49*Ot),Ut=.061*Math.pow(1+r.dot(Mt),3),oe=1-it*.65+jt*.42,Ee=gt*(1-Ot*.63);bt!==7?(f.r=(f.r*(Dt*.92+$t*(1+.56*Ee))+Ut)*oe,f.g=(f.g*(Dt+$t*(1-.32*Ee))+Ut)*oe,f.b=(f.b*(Dt*1.13+$t*(1-.71*Ee))+Ut)*oe,bt===6&&(f.r+=.094,f.g+=.049,f.b+=.04)):f.multiplyScalar(1-it*.37)}else ee&&kt.vertexColors&&f.multiply(c.fromBufferAttribute(ee,J));if(!re&&!kt.isMeshBasicMaterial)if(o.fromBufferAttribute(Lt,J),a.fromBufferAttribute(Lt,xt),l.fromBufferAttribute(Lt,Q),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),E){let bt=(.21+.4*Math.max(0,r.y))*(1-.8*it)*(1-.23*Ot)+jt*.48,Dt=.56*E.palette[4]*Math.max(0,r.dot(d))*(1-.69*Ot);f.r*=bt*(.92-.19*it)+Dt*(1+.42*gt),f.g*=bt+Dt*(1-.32*gt),f.b*=bt*(1.13+.38*it)+Dt*(1-.66*gt)}else f.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}_(ot,vt,X,Kh(f,se?lt.alpha.value:kt.opacity))}}}function Ct(dt,wt){if(!lt?.windField||lt.alpha.value<=0)return;let kt=r.copy(lt.solar.value).transformDirection(W.matrixWorldInverse),Lt=E?.weather==="full-moon",ee=v*(Lt?kh(E.solar,W):.5+Math.max(-.47,Math.min(.47,.285*kt.x/Math.max(.46,-kt.z)))),se=Lt?225:186*(1-.58*(E?.night??0))*(.21+.79*yi.smoothstep(-kt.z,-.36,.65)),re=lt.windField.value.image.data;b?.waves(x.data,dt,v,M,e,re,wt),ov(x.data,dt,v,M,re,ee,se,lt.lightTint.value,T,b?.sample,wt)}if(yt&&(Z==="replay"||Z==="duel")&&!A(ft)&&(P=!1),yt&&P)w.set(yt.color),Rt&&y.set(yt.hulls),Ct(yt.water,Bt?yt.covered:null),b?.prepare(yt.terrain,v,M,e,W);else{if(lt){let dt=lt.high.value,wt=lt.haze.value;for(let kt=0;kt<64;kt++)w.fill(Kh(f.copy(dt).lerp(wt,Math.min(1,kt/28)),1),Math.floor(kt*M/64)*v,Math.floor((kt+1)*M/64)*v)}else w.fill(0);y.fill(2);for(let dt of nt)dt.userData.surface==="water"&&At(dt);yt?yt.water.set(y):Ct(y);for(let dt of nt)dt.userData.surface!=="water"&&At(dt);yt&&yt.terrain.set(y),b?.prepare(y,v,M,e,W),y.fill(2);for(let dt of ft)At(dt);if(yt){if(Bt){let dt=yt.covered??=new Uint8Array(y.length);for(let wt=0;wt<y.length;wt++)dt[wt]=y[wt]!==2||yt.terrain[wt]!==yt.water[wt]}else for(let dt=0;dt<y.length;dt++)(y[dt]!==2||yt.terrain[dt]!==yt.water[dt])&&(yt.water[dt]=2);Rt&&(yt.hulls??=new Float32Array(y.length)).set(y),yt.vp.copy(e),yt.color.set(w),P=!0,Ct(yt.water,Bt?yt.covered:null)}}for(let dt of Zt)At(dt);if(t.putImageData(x,0,0),b?.draw(t,v,M),yt&&Z==="replay"&&ut.length){if(!yt.lines){let kt=document.createElement("canvas");kt.width=v,kt.height=M,yt.lines={vp:new fe,layer:kt,ctx:kt.getContext("2d")}}let dt=yt.lines,wt="";for(let kt of ut){let Lt=kt.geometry.drawRange;wt+=kt.id+":"+kt.material.opacity+":"+Lt.start+":"+Lt.count+"/"}(dt.id!==wt||!dt.vp.equals(e))&&(dt.ctx.clearRect(0,0,v,M),U(dt.ctx,ut),dt.vp.copy(e),dt.id=wt),t.drawImage(dt.layer,0,0)}else U(t,ut);for(let dt of Pt)ep(t,dt,W,v,M)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(G){p=Math.min(G,1)},getPixelRatio(){return p},setSize:I,setClimate:O,get weatherCount(){return b?.count??0},render:z,forceContextLoss(){},resetReplay(){D.length=0,C=b=E=null,P=!1},dispose(){D.length=0,n.width=n.height=0,x=w=y=_=b=E=C=null,g.length=0}}}var si=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function sp(n){return Object.hasOwn(si,n)?si[n]:si.standard}function rp(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function op(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:h,up:f,down:u}=t,d=h*o,g=[],S=[],m=[];for(let x of n){let y=x.z*r,w=x.x-e.x,_=x.y-e.y,b=(w*c-_*l)*d,E=((w*l+_*c)*u-y*f)*d,T=Math.max(1,x.form?.length??1)*x.size*d,C=T*3+3;if(Math.abs(b)>i/2+C||Math.abs(E)>s/2+C)continue;let P=(x.selected?1e6:0)+T/(1+Math.abs(b)/i+Math.abs(E)/s),D={...x,px:b,py:E,worldY:y,lod:"far",extent:T,far:!0,rank:P};if(x.wreck){m.push(D);continue}g.push(D),x.form&&!x.symbol?.shadow&&(x.selected||T*2.8>=a.midPx)&&S.push(D)}S.sort((x,y)=>y.rank-x.rank);let p=0,v=0;for(let x of S){if(p>=a.detail&&v>=a.medium)break;let y=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!y||a.shadow===2))x.lod="near",p++;else if(v<a.medium&&(!y||a.shadow>0))x.lod="medium",v++;else continue;x.far=!1}let M=0;if(m.length){let x=new Set;m.sort((y,w)=>w.rank-y.rank);for(let y of m){let w=Math.floor(y.px/10)+":"+Math.floor(y.py/10);!y.selected&&(M>=a.wrecks||x.has(w))||(x.add(w),g.push(y),M++)}}return{visible:g,detailed:p,medium:v,wrecks:M,culled:n.length-g.length}}function ap(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,h)=>l[Math.round(h*(i-1)/(r||1))])})}function lp(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let h=n.keys().next().value;for(let f of n.get(h))f.dispose();n.delete(h)}return c}return{get:s,clear:i,get hits(){return e}}}var Yl=Ol+1;function cp(n){let t=new Float32Array(4*Yl),e=new Float32Array(4*Yl);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=zl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=vi(o.weather),h=o.bearing*Math.PI/180,f=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,f],a*4),e.set([l,c,Math.sin(h),-Math.cos(h)],a*4)})}}var $h=`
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
}`;var lv=0;function hp(n,t,e,i,s){let r=t.uniforms,o=cp(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new It},r.night={value:0};let a=new Wn(Qs(),128,128,Bi);a.wrapS=a.wrapT=Ri,a.minFilter=mn,a.magFilter=We,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let Z of["high","haze","lightTint","sea"])r[Z]={value:new zt};r.solar={value:new V},r.cover={value:0},r.range={value:1},r.focus={value:new V};let l=new Oe(new qn(2,2),new Ye({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new vr;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let h=document.createElement("div");h.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(h);let f=h.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),u=document.createElement("canvas");u.width=u.height=96;let d=u.getContext("2d"),g=d.createImageData(96,96);for(let Z=0;Z<g.data.length;Z+=4){let B=(Math.sin(Z*91.13)*43133.46%1+1)*127;g.data.set([B,B,B,255],Z)}d.putImageData(g,0,0);let S=document.createElement("div");S.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+u.toDataURL()+")",c.append(S),s.append(c);let m=S.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,M=new zt(6648966),x=s.querySelector("canvas"),y="ama-rx-"+ ++lv,w="http://www.w3.org/2000/svg",_=document.createElementNS(w,"svg");_.setAttribute("width","0"),_.setAttribute("height","0"),_.style.cssText="position:absolute;pointer-events:none",_.setAttribute("aria-hidden","true"),s.append(_);function b(Z,B,j){let nt=document.createElementNS(w,B);for(let[ft,ut]of Object.entries(j))nt.setAttribute(ft,ut);return Z.append(nt),nt}let E=b(_,"filter",{id:y,x:0,y:0,width:1,height:1}),T=b(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),C=b(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});b(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),b(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let P=b(E,"feOffset",{in:"signal",result:"lag"});b(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),b(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),b(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let D=0,A=0,L=0,O="";function I(){if(!x||!v||!L||O==="low"||document.hidden){D=0;return}let Z=++A;C.setAttribute("y",18+Z*31%62+"%"),T.setAttribute("dx",L*(O==="high"?7:4)*(Z%2?1:-1)),P.setAttribute("dx",L*(O==="high"?1.8:1)),x.style.filter="url(#"+y+")",D=setTimeout(()=>{x.style.filter="",D=setTimeout(I,3800+Z*1571%4200)},O==="high"?112:78)}function H(Z,B,j){let nt=Math.min(1,Math.max(0,Number(Z)||0)),ft=!!(nt&&B&&!document.hidden);if(!(O===j&&L===nt&&v===ft&&(!ft||O==="low"||D))){if(O=j,L=nt,c.hidden=!L,c.style.opacity=String(L),v!==ft){v=ft;for(let ut of[m,p,f])ft?ut.play():(ut.pause(),ut.currentTime=0)}m.playbackRate=O==="low"?.35:O==="high"?1.2:.85,ft&&O!=="low"?D||(D=setTimeout(I,2600)):D&&(clearTimeout(D),D=0,x&&(x.style.filter=""))}}let U=new zt(12168663),z=new zt(6837355);function G(Z,B,j,nt=!0,ft=!0,ut="standard"){H(nt,ft,ut),o(Z);let Pt=zd(Z,B),{palette:Zt,cover:yt,fog:Rt,storm:Bt,snow:lt,night:At,dusk:Ct,wind:dt,bearing:wt}=Pt,kt=wt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Lt,ee)=>r[Lt].value.set(Zt[ee])),M.set(8556701).multiplyScalar(1-.89*At-.26*Ct),r.haze.value.lerp(M,yt*.86),r.high.value.lerp(M,yt*.55),r.solar.value.fromArray(Pt.solar),r.cover.value=yt,r.night.value=At,r.skyFlow.value.set(Math.sin(kt),-Math.cos(kt)).multiplyScalar(.008+dt*.087),r.focus.value.set(B.x,0,B.y),r.range.value=Math.max(j,1),n.fog.color.copy(r.haze.value),n.fog.density=(Rt?1.32:.25+yt*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(U,Ct),i.groundColor.set(6452611).lerp(z,Ct),Pt.key=e.intensity=Zt[4]*(1-yt*.78),Pt.fill=i.intensity=Zt[4]*(lt?1.29:Bt?.67:1.01),Pt.motion=ft,Pt}function W(Z,B){r.flash.value=Z.motion?Gi(B):0,r.stormLight.value=Z.flash=Z.weather==="thunderstorm"?r.flash.value:0,e.intensity=Z.key+.81*Z.flash,i.intensity=Z.fill+1.02*Z.flash,r.clock.value=B*.8}return{set:G,tick:W,dispose(){clearTimeout(D),_.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),f.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function up(n,t,e,i=!1){let s=n[0]?.length??0,r=n.length*s;function o(g){let S=new Uint32Array(r),m=[],p=[],v=[];function M(b){return m.push(b.x,g?Math.max(0,b.z):!i&&b.kind==="shallow"?.02:0,b.y),g&&(e.set(t?b.road?11573364:b.kind==="river"?4102328:b.z<=0?14073734:b.z>28?11318956:b.z>12?7898731:4618595:4217447),p.push(e.r,e.g,e.b)),m.length/3}function x(b){S[b]||(S[b]=M(n[Math.floor(b/s)][b%s])),v.push(S[b]-1)}function y(b){for(let E=2;E<b.length;E++)w(b[0]),w(b[E-1]),w(b[E])}function w(b){typeof b=="number"?x(b):v.push(g?b.dry:b.wet)}function _(){let b=Math.max(r,m.length/3)<=65535?Uint16Array:Uint32Array;return{position:new Float32Array(m),colors:new Float32Array(p),indices:new b(v)}}return{add:M,vertex:x,clipped:y,finish:_}}let a=o(!0),l=o(!1),c=i?new Map:null,h=[],f=[];function u(g,S,m,p){if(m.z>=0&&h.push(g),m.z<=0&&f.push(g),!(m.z>0&&p.z<0||m.z<0&&p.z>0))return;let v=Math.abs(g-S),M=3*Math.min(g,S)+(v===1?0:v===s?1:2),x=c.get(M);if(!x){let y=m.z/(m.z-p.z),w={x:m.x+(p.x-m.x)*y,y:m.y+(p.y-m.y)*y,z:0};x={dry:a.add(w)-1,wet:l.add(w)-1},c.set(M,x)}h.push(x),f.push(x)}function d(g,S,m,p,v,M){let x=p.z<=0&&v.z<=0&&M.z<=0;if(i&&!x&&(p.z<0||v.z<0||M.z<0)){h.length=f.length=0,u(g,S,p,v),u(S,m,v,M),u(m,g,M,p),a.clipped(h),l.clipped(f);return}let y=x?l:a;y.vertex(g),y.vertex(S),y.vertex(m)}for(let g=1;g<n.length;g++)for(let S=1;S<s;S++){let m=g*s+S,p=m-s-1,v=n[g-1][S-1],M=n[g][S];d(p,m,p+1,v,M,n[g-1][S]),d(p,m-1,m,v,n[g][S-1],M)}return[a.finish(),l.finish()]}var fp={type:"change"},tu={type:"start"},pp={type:"end"},Zl=new ts,dp=new En,cv=Math.cos(70*yi.DEG2RAD),$e=new V,bn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,Jl=class extends qr{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new an,this._lastTargetPosition=new V,this._quat=new an().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new V,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new V,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=hv.bind(this),this._onPointerUp=fv.bind(this),this._onContextMenu=yv.bind(this),this._onMouseWheel=mv.bind(this),this._onKeyDown=gv.bind(this),this._onTouchStart=xv.bind(this),this._onTouchMove=_v.bind(this),this._onMouseDown=dv.bind(this),this._onMouseMove=pv.bind(this),this._interceptControlDown=vv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fp),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<cv?this.object.lookAt(this.target):(dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function hv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pp),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function dv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case Ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case Ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(tu)}function pv(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pp))}function gv(n){this.enabled!==!1&&this._handleKeyDown(n)}function xv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(tu)}function _v(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function yv(n){this.enabled!==!1&&n.preventDefault()}function vv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mp=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function gp(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+mp(t)}function xp(n,t={}){let e=gp(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function jl(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=gp(n,t),a=r?.22:.09,l=2370362,c=4739172,h=7107715,f=10066845,u=13882052,d=8939605,g=12015424,S=13208387,m=4553360,p=16761992,v=[],M=[],x=new zt;function y(A,L,O,I,H=1){v.push(...A,...L,...O),x.set(I),i?I===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*H);for(let U=0;U<3;U++)M.push(x.r,x.g,x.b)}function w(A,L,O,I,H,U){y(A,L,O,H,U),y(A,O,I,H,U)}function _(A,L,O,I,H){return[[A-O/2,H,L-I/2],[A-O/2,H,L+I/2],[A+O/2,H,L+I/2],[A+O/2,H,L-I/2]]}function b(A,L,O,I,H,U){w(..._(A,L,O,I,H),U)}function E(A,L,O){for(let I=2;I<L.length;I++)y(L[0],L[I-1],L[I],O);if(!s){for(let I=0;I<L.length;I++){let H=(I+1)%L.length;w(A[I],A[H],L[H],L[I],O,I%2?.44:.7)}if(i)for(let I=2;I<A.length;I++)y(A[0],A[I],A[I-1],O)}}function T(A,L,O,I,H,U,z=a,G=1){if(s&&z>=a)return b(A,L,O*G,I*G,a+.02+(z+H)*.025,U);E(_(A,L,O,I,z),_(A,L,O*G,I*G,z+H),U)}function C(A,L,O,I,H=a,U=i?10:6){let z=G=>Array.from({length:U},(W,Z)=>{let B=Z*2*Math.PI/U;return[A+Math.sin(B)*O,G,L+Math.cos(B)*O]});if(E(z(H),z(H+I),f),i){E(z(H+I),z(H+I+.045),g);let G=z(H+I+.045);for(let W=0;W<U;W++)y(G[W],G[(W+1)%U],[A,H+I+O*.46,L],u)}}function P(A,L,O,I,H,U){if(T(A,L,O,I,H,f),s)return;let[z,G,W,Z]=_(A,L,O*1.06,I*1.04,a+H),B=[A,a+H+O*.31,z[2]],j=[A,a+H+O*.31,G[2]];w(z,G,j,B,U,.67),w(B,j,W,Z,U),y(z,B,Z,f),y(G,W,j,f),i&&(T(A,L-I/2,O*.38,.025,H*.73,l),T(A+O/2,L,.025,I*.67,.06,p,a+H*.51))}if(r&&T(0,0,3.6,3.6,.135,f,0),T(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let L of[-1.68,1.68])r?T(A,L,.22,.22,.15,h,.135):b(A,L,.17,.08,a+.01,S);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let L of[-.69,.69])s&&L>0&&A===0||P(A,L,.61,.82,A===0?.53:.33,L<0==(A===0)?d:g);i&&T(.18,.89,.11,.15,.29,h,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let L=0;L<9;L++){if(s&&L%2)continue;let O=(L%3-1)*.87,I=(Math.floor(L/3)-1)*.87,H=A[L];if(T(O,I,.64,.67,H,L%3?h:f),i){for(let U=.22;U<H-.08;U+=.28)T(O,I,.654,.684,.073,U>.62?m:l,a+U);T(O,I,.39,.4,.1,f,a+H)}}}else{for(let A of[-1,1])if(T(A*1,0,.28,2,.51,h),T(A*.63,-1,.74,.28,.51,h),!s)for(let L of[-1,1])T(A*1,L,.56,.56,.86,f,a,.85),i&&(T(A*1,L,.59,.59,.13,h,a+.86),T(A*1,L,.37,.37,.07,l,a+.99));if(T(0,1,1.9,.28,.51,h),T(0,0,.88,.85,1.15,f),i){T(0,-1,.64,.34,.12,f,a+.42),T(0,0,.98,.95,.14,h,a+1.15);for(let A of[-1,1])for(let L of[-.38,.38])T(A*.39,L,.19,.19,.15,f,a+1.29)}}else if(n==="port")if(b(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])P(A,.69,.72,1.01,.47,d),T(A,-.58,.32,1.3,.13,f);s||T(0,-.71,.55,1.54,.14,h),T(0,.35,.55,.62,1.07,f),i&&(T(0,.35,.57,.63,.13,p,a+.82),T(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])T(A,-.72,.48,1.58,.13,h),s?T(A,.61,.83,.85,.7,u):(C(A,.64,.44,.71),T(A,-.66,.09,1.51,.12,S,a+.13),i&&T(A,-1.34,.25,.14,.26,S,a+.13));if(s)T(0,0,.41,.48,.91,f);else for(let A of[.29,.99])C(0,A,.21,.42)}else{for(let A of[-.83,.83])T(A,-.61,.55,1.37,.12,h),T(A,-.23,.22,.23,.99,S,a+.12),s||(T(A,-.51,.16,1.61,.13,S,a+1.11),i&&(T(A,.18,.33,.35,.22,l,a+1.12),T(A,-1.16,.03,.03,.49,l,a+.62),T(A,-1.16,.1,.12,.08,S,a+.56)));if(s)T(0,.69,2.2,.8,.4,f);else for(let A=0;A<3;A++)for(let L=0;L<2;L++){let O=(A-1)*.8,I=.43+L*.47;T(O,I,.71,.39,.29,[m,g,S][(A+L)%3]),i&&A!==L&&T(O,I,.71,.39,.28,[S,h,m][A],a+.29)}}else if(o==="airship"){if(s)T(0,.33,1.64,1.91,1.19,f);else{let A=i?10:4,L=(O,I=0)=>[[-.84-I,a,O],...Array.from({length:A+1},(H,U)=>{let z=U*Math.PI/A;return[-(.84+I)*Math.cos(z),a+.48+(.71+I)*Math.sin(z),O]}),[.84+I,a,O]];if(E(L(1.27),L(-.65),h),i){for(let O of[-.62,0,.62,1.22]){let I=L(O,.012),H=L(O+.042,.012);for(let U=0;U<=A+1;U++)w(I[U],H[U],H[U+1],I[U+1],f)}T(0,-.657,1.22,.04,.72,l),T(0,-.68,.037,.035,.72,f)}}T(0,-1.18,.32,.32,1.32,f,a,.32),T(0,-1.18,.34,.32,.12,S,a+1.32)}else{if(o==="anchorage"){b(0,-.52,1.72,1.95,a+.009,m);for(let A of[-.44,.44])if(T(A,-.31,.29,2.21,.105,f),i){T(A,.79,.49,.33,.13,d);for(let L of[-1.24,-.88,-.52])b(A,L,.19,.05,a+.114,u)}if(!s)for(let A of[-.58,0,.58])T(A,-1.45,.12,.12,.18,g)}else{let A=mp(t);for(let L=0;L<A;L++){let O=(L-(A-1)/2)*.56;if(T(O,0,.445,3.11,.04,i?l:f),i){for(let I=-3;I<=3;I++)b(O,I*.35,.042,.17,a+.05,u);for(let I of[-1.34,1.34])for(let H of[-.1,0,.1])b(O+H,I,.056,.21,a+.05,u)}}}if(T(-1.12,-.83,.27,.28,.67,f,a,.7),T(-1.12,-.83,.42,.41,.15,i?p:u,a+.67),i){T(-1.12,-.83,.46,.46,.06,h,a+.82);for(let A of[.05,.83])P(-1.1,A,.37,.64,.26,h)}}if(i){let A=0;for(let L of["repair","supply","control"])for(let O=0;O<Math.min(6,t[L]);O++,A++){let I=A%2?1.485:-1.485,H=1.32-Math.floor(A/2)*.33;L==="supply"?C(I,H,.124,.29,a,6):T(I,H,.245,.265,L==="repair"?.29:.56,L==="repair"?d:f,a,.83)}for(let L=0;L<Math.min(5,t.deck);L++){let O=n==="airport"?1.13:(L-2)*.44,I=n==="airport"?-1.16+L*.55:1.45;T(O,I,.056,.35,.04,u),T(O,I-.044,.335,.074,.03,f,a+.04),T(O,I+.127,.14,.043,.04,h,a+.04)}}let D=new Se;return D.setAttribute("position",new ce(v,3)),D.setAttribute("color",new ce(M,3)),i&&D.computeVertexNormals(),D}function eu(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function nu(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function _p(n,t={}){if(["port","airport","city"].includes(n))return jl(n,t);let e=t?.plan??eu(n,t)??nu(n,t);if(e&&!n.startsWith("star")){let _=Il(e);if(_)return t?.plan||_.deleteAttribute("paintRole"),_}let i=[],s=[],r=new zt,o=new V,a=new an,l=2237750,c=5462119,h=9736596,f=9139044,u=16760692,d=1646122;function g(_,b,E,T){i.push(..._,...b,...E),r.set(T),T===u&&r.multiplyScalar(3.5);for(let C=0;C<3;C++)s.push(r.r,r.g,r.b)}function S(_,b,E,T,C){g(_,b,E,C),g(_,E,T,C)}function m(_,b){let E=_[0].length;for(let T=1;T<_.length;T++)for(let C=0;C<E;C++){let P=(C+1)%E;S(_[T-1][C],_[T-1][P],_[T][P],_[T][C],typeof b=="function"?b(C,T):b)}for(let T of[_[0],_.at(-1)])for(let C=2;C<E;C++)g(T[0],T[C-1],T[C],typeof b=="function"?b(0,0):b)}function p(_,b,E,T,C,P,D=c,A=1){m([0,1].map(L=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([O,I])=>[_+O*T*.5*(L?A:1),b+L*C,E+I*P*.5*(L?A:1)])),D)}function v(_,b,E,T=l,C=4){o.set(...b).sub(new V(..._)).normalize(),a.setFromUnitVectors(new V(0,1,0),o),m([_,b].map(P=>Array.from({length:C},(D,A)=>{let L=(A+.5)*Math.PI*2/C;return new V(Math.cos(L)*E,0,Math.sin(L)*E).applyQuaternion(a).add(new V(...P)).toArray()})),T)}function M(_,b,E,T,C,P,D){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,L])=>Array.from({length:10},(O,I)=>{let H=I*Math.PI/5;return[_+T*L*Math.cos(H),b+C*L*Math.sin(H),E+A*P]})),D)}function x(_,b,E,T){p(_,b,E,.18*T,.13*T,1.4*T,c),p(_,b+.06,E-.14*T,1.4*T,.055*T,.28*T,h),p(_,b+.09*T,E+.55*T,.64*T,.06*T,.14*T,c)}function y(_,b,E,T,C,P,D=0){P===1&&b>.24&&p(_,.23,E,.38,b-.23,.16,l),p(_,b,E,.45*P,.095*P,.18*P,l),p(_,b+.086*P,E,.44*P,.187*P,.19*P,c,.79),p(_,b+.27*P,E,.33*P,.016*P,.14*P,h);for(let A=0;A<C;A++){let L=(A-(C-1)/2)*.085*P;v([_+(D?0:L),b+.176*P,E+(D?L*.47:0)],[_+(D?D*.48*P:L),b+.31*P,E+(D?L*.47:.405*P*T)],.028*P,d)}}if(n==="skyship"){M(0,.62,0,.74,.73,1.4,_=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][_]);for(let _ of[-1,1])g([0,.62,.83],[0,.62+_*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[_*1.06,.62,1.36],[0,.62,1.29],h),M(_*.65,.18,.45,.134,.114,.35,c),v([_*.65,.18,.77],[_*.65,.18,.86],.18,l,6);for(let _ of[-.43,.43])for(let b of[-1,1])v([b*.17,-.2,_],[b*.49,.17,_],.023,h);for(let _ of[-.36,.36])for(let b=0;b<10;b++){let E=T=>[.745*Math.cos(T*Math.PI/5),.62+.736*Math.sin(T*Math.PI/5),_];v(E(b),E(b+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,u);for(let[_,b]of[[t.fore,-1],[t.aft,1]])_?.forEach((E,T)=>y(0,-.42,b*(.26+T*.17),b,E,.48))}else if(["wing","rotor"].includes(n)){let _=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;M(0,0,0,.195,.19,1.36,c),M(0,.16,-.48,.123,.096,.38,l);for(let E of[-1,1])S([0,0,-.58],[_*E,.095,-.2],[_*E,.1,.07],[0,0,.13],h),S([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(M(E*.45,-.44,-.14,.083,.105,.83,c),v([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&M(0,-.19,0,.21,.14,1.28,l);let b=t.engines||1;for(let E=0;E<b;E++){let T=(E-(b-1)/2)*_*1.54/Math.max(b,2),C=T===0?-1.12:-.41;v([T,0,C-.24],[T,0,C+.22],.146,c,7),v([T,0,C-.26],[T,0,C-.23],.136,d,7)}if(n==="rotor"){v([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])v([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,d)}t.stores?.forEach((E,T)=>{let C=t.stores.length===1?0:(T%2?1:-1)*(.43+.26*Math.floor(T/2));v([C,0,-.1],[C,-.31,-.1],.035),M(C,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?h:l)})}else if(["armor","column","battery"].includes(n)){let _=t.type??"infantry";for(let b=0;b<(t.rank??3);b++){let E=[0,-.78,.78][b],T=[-.65,.23,.23][b];if(["infantry","mountain","assault","sof","cavalry"].includes(_))for(let C=-1;C<=1;C++)p(E+C*.198,0,T,.115,.32,.12,l,.7),p(E+C*.198,.33,T,.098,.1,.097,h);else{let C=_==="heavy";p(E,0,T,C?.79:.58,C?.4:.286,.96,c,.83);for(let P of[-1,1])p(E+P*.27,0,T,.14,.16,1,d);if(["ssm","sam"].includes(_))for(let P=-1;P<=1;P++)v([E+P*.17,.34,T+.31],[E+P*.17,1,T-.53],.078,h);else if(_==="signal")v([E,.26,T],[E,1.38,T],.025);else if(_==="medic"){p(E,.27,T,.49,.25,.72,h);for(let P of[0,1])p(E,.53,T,P?.37:.1,.02,P?.1:.37,12203311)}else["motor","transport"].includes(_)?p(E,.28,T+.11,.53,.31,.63,f,.79):(_==="spg"&&p(E,.28,T+.1,.52,.21,.56,l,.8),y(E,_==="spg"?.47:C?.4:.28,T,-1,1,C?1.26:1))}}if(t.rank!==0){for(let b=0;b<t.rear;b++)v([-.5+.49*b,.14,1.18],[-.5+.49*b,.61,.62],.105,c);for(let b=0;b<t.aid;b++)p(1.23,.01,-.75+b*.54,.35,.34,.43,f,.46);for(let b=0;b<t.front;b++)p(-.6+b*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&v([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let _=Number(n.slice(4));for(let b=0;b<2;b++){let E=T=>{let C=T*Math.PI/_+b*Math.PI/_,P=(T%2?.76:1.66)*(1-b*.21);return[P*Math.sin(C),.65+b*.45+P*.31*Math.sin(C+b*3),-P*Math.cos(C)]};for(let T=0;T<2*_;T++)v(E(T),E(T+1),.052,b?u:h)}for(let b=0;b<_;b++)p(1.94*Math.sin(b*6.28/_),.75+.43*Math.sin(b),1.94*Math.cos(b*6.28/_),.11,.21,.11,h,.12)}else{let _=n==="carrier"||t.runway>0,b=_?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([D,A,L])=>[[-A*b,L,D],[A*b,L,D],[A*b*.86,-.055,D],[-A*b*.86,-.055,D]]),D=>D===0?f:l),_?p(0,.26,0,1.63,.058,2.75,f):p(0,.23,0,b*1.46,.108,1.21,c);let T=_?.63:0,C=n==="armored"?4:2;for(let D=0;D<C;D++)p(T,.334+D*.125,-.24,.33-D*.037,.13,.21,c,.82),p(T,.447+D*.125,-.24,.39-D*.04,.023,.22,h);let P=.35+C*.125;v([T,.32,.53],[T,.91,.53],.016,l),v([T,P+.27,-.24],[T,.9,.53],.007,d),v([T-.21,.83,.53],[T+.21,.83,.53],.012,l);for(let D of[-1,1])v([D*b*.65,.25,-.49],[T,P+.05,-.24],.009,c);p(T,P,-.24,.32,.033,.14,u),v([T,P,-.24],[T,P+.375,-.24],.021);for(let D=0;D<(t.bridge||1);D++)p(T,P+.093+D*.078,-.24,.34-D*.04,.015,.018,d);for(let D=0;D<(n==="armored"?2:1);D++){let A=.078+D*.219;v([T,.31,A],[T,.731,A+.04],.086,c,8),v([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[D,A]of[["fore",-1],["aft",1]])(t[D]??[]).forEach((L,O)=>y(0,.24+O*.105,A*(1.04-O*.245),A,L,1));t.mid?.forEach((D,A)=>y(-b*.61,.35,-.43+A*.31,-1,D,.51)),t.mid2?.forEach((D,A)=>y(b*.61,.35,-.26+A*.31,1,D,.51)),t.beam?.forEach((D,A)=>y((A%2?1:-1)*b,.23,-.51+Math.floor(A/2)*.32,0,D,.54,A%2?1:-1)),t.tail?.forEach((D,A)=>y((A-1)*.16,.26,1.23,1,D,.37));for(let D=0;D<t.catapult;D++)v([0,.29,1.08],[D?-.63:.63,.4,1.34],.048,h);for(let D=0;D<Math.min(t.deck,_?6:2);D++)x(D%2?-.29:.24,.41,_?-.97+Math.floor(D/2)*.74:1.19,.22);for(let D of[-1,1])for(let A=1;A<E.length;A++){let[L,O,I]=E[A-1],[H,U,z]=E[A];v([b*O*D,I,L],[b*U*D,z,H],.009,h),v([.9*b*O*D,.02,L],[.9*b*U*D,.02,H],.012,h)}for(let D of[-1,1])for(let A=-3;A<=3;A++)p(b*D,.145,A*.185,.017,.02,.021,A%3?d:u)}let w=new Se;return w.setAttribute("position",new ce(i,3)),w.setAttribute("color",new ce(s,3)),w.computeVertexNormals(),w}function yp(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.stealth?t.wing?"stealth-flying-wing":n==="rotor"?"stealth-rotor":"stealth-wing":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function vp(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(h,f,u,d){i.push(...h,...f,...u);for(let g=0;g<3;g++)s.push(d,d,d)}function o(h,f,u,d=.8,g=.6){let S=h.length,m=h.reduce(([x,y],[w,_])=>[x+w/S,y+_/S],[0,0]),p=h.map(([x,y])=>[x,f,y]),v=h.map(([x,y])=>[m[0]+(x-m[0])*d,f+u,m[1]+(y-m[1])*d]),M=[m[0],f+u+.022,m[1]];for(let x=0;x<S;x++){let y=(x+1)%S,w=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],f,m[1]],p[x],p[y],.07),r(p[x],p[y],v[x],w),r(v[x],p[y],v[y],w)),r(v[x],v[y],M,g*(t?1:x%2?.48:.68)),!t&&u>.12){let _=[v[x][0],v[x][1]-.022,v[x][2]],b=[v[y][0],v[y][1]-.022,v[y][2]];r(_,b,v[x],.98),r(v[x],b,v[y],.98)}}}let a=(h,f,u,d,g,S,m=.62)=>o([[h-u,f-d],[h+u,f-d],[h+u,f+d],[h-u,f+d]],g,S,.82,m),l=(h,f,u=!1)=>Array.from({length:h},(d,g)=>{let S=g*2*Math.PI/h,m=u&&g%2?f*.46:f;return[Math.sin(S)*m,-Math.cos(S)*m]});if(n==="ballistic"){let h=l(t?3:8,t?.33:.23);for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length],g=f%2?.58:.88;r([0,0,-1.8],[...u,-1.1],[...d,-1.1],1),r([...u,-1.1],[...d,-1.1],[...d,1.8],g),r([...u,-1.1],[...d,1.8],[...u,1.8],g),f>=2&&r([...h[0],1.8],[...h[f-1],1.8],[...u,1.8],.16)}for(let[f,u]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[f*.6,u*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let h=n==="subdeck",f=h?.36:.26,u=e?.89:.75,d=[[0,-1.4],[f*u,-1.28],[f,-.89],[f,.52],[0,1.4],[-f,.52],[-f,-.89],[-f*u,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);h&&a(0,0,.66,1.35,.13,.07,.75),(!h||!t)&&a(h?.43:0,0,e?.15:.125,e?.32:.26,h?.2:.13,.27,.98),t||a(h?.43:0,-.09,.023,.026,h?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let h of[-1,1]){let f=h*.54;if(t)r([f-.17,.26,-1.06],[f+.17,.26,-1.06],[f+.17,.26,1.06],.45),r([f-.17,.26,-1.06],[f+.17,.26,1.06],[f-.17,.26,1.06],.45);else for(let u of[-.55,.55])a(f,u,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="stealth-flying-wing"){if(o([[0,-1.31],[2.53,.88],[2.53,1.08],[2.18,.77],[1.9,.92],[1.45,.59],[1.09,.86],[.57,.52],[0,.81],[-.57,.52],[-1.09,.86],[-1.45,.59],[-1.9,.92],[-2.18,.77],[-2.53,1.08],[-2.53,.88]],.01,.13,1,.87),!t)for(let h of[-1,1])a(h*.46,-.05,.12,.49,.12,.069,.77)}else if(n==="stealth-wing"||n==="stealth-rotor"){let h=n==="stealth-rotor",f=h?.94:1.33;o([[0,h?-1.2:-1.44],[.28,-.22],[0,h?1.53:1.23],[-.28,-.22]],-.065,.205,1,.86);for(let u of[-1,1])o([[u*.13,h?-.44:-.94],[u*f,h?.05:.4],[u*f,h?.24:.64],[u*.13,h?.13:.56]],0,.075,1,.81),r([u*.12,.08,.53],[u*.42,.47,1.15],[u*.14,.08,1.08],.64),h?r([0,.46,-.2],[u*1.54,.46,-.1],[0,.46,0],.97):r([0,.07,.55],[u*.67,.12,1.17],[0,.07,1.22],.86);t||a(0,-.47,.119,.29,.128,.12,.93)}else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let h of[-1,1])a(h*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let h=n==="forward-rotor",f=h?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let u of[-1,1])o([[u*.12,-.29],[u*f,-.98],[u*f,-.64],[u*.12,.67]],0,.068,1,.86),r([0,.07,.79],[u*.62,.12,1.17],[0,.07,1.3],.68),h?r([0,.35,-.14],[u*1.58,.35,-.18],[u*1.58,.35,-.09],.98):r([0,.05,-.93],[u*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let h of[-1,1])a(h*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let h of[-.5,0,.5])a(h,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let h=0;h<6;h++)a(h%3-1,h<3?-.6:.6,.37,.41,.16,.48+h*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let h=-1;h<=1;h++)a(h,1,.24,1,.16,.32,.93)}else{let h=n==="carrier",f=h?.94:n==="armored"?.85:n==="recon"?.5:.7,u=h?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let S=-1.4+g*.31,m=d*(f+.08)*Math.min(1,(S+1.57)*1.9);r([m,0,S],[m*1.15,.003,S+.28],[m*.8,0,S+.23],.034),r([m,.007,S],[m*1.09,.007,S+.16],[m,.007,S+.198],.66+.46*Math.sin(g*7))}if(o([[-u,-1.4],[u,-1.4],[f,-.68],[f,1.09],[f*.66,1.4],[-f*.66,1.4],[-f,1.09],[-f,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=h?.63:0,g=h?.18:f*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([S,m])=>[d+S*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,m])=>[d+S*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),h&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let S of[-.74,.86])a(0,S,.25,.19,.32,.115,.88)}else if(!t){if(h&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(h?.62:0,.12,h?.14:f*.56,.42,.31,.35,.78),a(h?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new Se;return c.setAttribute("position",new ce(i,3)),c.setAttribute("color",new ce(s,3)),c}function bv(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new It(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new es(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function Mp(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Br(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of bv(o.d))if(a.closed&&o.fill==="currentColor")e.push(new ns(a));else for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],f=new It(c.y-h.y,h.x-c.x).normalize().multiplyScalar(.85);e.push(new ns([c.clone().add(f),h.clone().add(f),h.clone().sub(f),c.clone().sub(f)]))}let i=new Ur(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new V),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function Sv(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:h,itemSize:f})=>({data:h instanceof Float32Array?new Uint32Array(h.buffer,h.byteOffset,h.length):h,itemSize:f})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(h,f){for(let{data:u,itemSize:d}of o)for(let g=0;g<d;g++)if(u[h*d+g]!==u[f*d+g])return!1;return!0}for(let h=0,f=0;h<e;h++,f+=3){let u=Math.imul(a[f],73856093)^Math.imul(a[f+1],19349663)^Math.imul(a[f+2],83492791),d=r.get(u)??-1,g=d;for(;g>=0&&!c(h,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(u,g),i.push(h)),s.push(g)}if(i.length===e)return n;for(let[h,f]of Object.entries(n.attributes)){let{array:u,itemSize:d}=f,g=new u.constructor(i.length*d);for(let S=0,m=0;S<i.length;S++)for(let p=0;p<d;p++)g[m++]=u[i[S]*d+p];n.setAttribute(h,new qe(g,d,f.normalized))}return n.setIndex(s),n}var wv={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},su=new V;function iu(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(su.setScalar(i)).setPosition(t)}function ru(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Kl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),ru(i,t);return}}function bp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),ru(n.instanceColor,t))}function $l(n,t){let e=new Map,i=new fe,s=new fe,r=new Rn({transparent:!0,depthTest:!1,side:Fe});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new ss({vertexColors:!0,flatShading:!0,side:Fe}),h=c.clone();h.transparent=!0,h.forceSinglePass=!0;let f={value:new V},u=Dh(f),d=Dh(f,!0),g=new zt("#ff635c"),S=new zt(16777215),m,p=.21,v=.26,M=new Rn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Fe});M.forceSinglePass=!0;let x=[],y=[],w=[],_,b,E;function T(A,L,O,I,H=6){let U=e.get(A);if(U&&e.delete(A),!U||U.instanceMatrix.count<L){let z=U?.geometry??Sv(O());U&&(n.remove(U),U.dispose());let G=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,L))));(I===u||I===d)&&z.setAttribute("amaCover",new Xn(new Float32Array(G),1).setUsage(Fn)),U=new pi(z,I,G),U.instanceMatrix.setUsage(Fn),U.frustumCulled=!1,U.renderOrder=H,n.add(U)}return U.visible=!0,U.count=L,e.set(A,U),y.push(U),U}let C,P;function D(A,L=0,O=null){O!==C&&(C=O,P=O?new WeakMap:null),E=L;for(let H of y)H.visible=!1;y.length=0,x.length=A.length;let I=new Map;for(let[H,U]of A.entries()){let z=U.status==="sunk"&&U.beforeStatus!=="sunk",G=U.symbol?.shadow||["classified","shadow"].includes(U.observationLevel),W=G?null:U.form,Z=G?{shadow:!0}:U.symbol,B=U.lod??(U.far?"far":"near");if(W&&!W.layout?.plan){let Rt=nu(W.kind,W.layout)??(B==="near"?eu(W.kind,W.layout,1+2*(W.length-1)):null);Rt&&(W={...W,layout:{...W.layout,plan:Rt}})}let j=W?.layout?.plan,nt=B==="near"?W?.kind:yp(W?.kind,j),ft=B!=="near"&&xp(nt,W?.layout),ut;if(nt&&B!=="near")ut=B+":"+Number(z)+":"+(ft||nt);else{let Rt=B==="near"?j??W?.layout:null,Bt=Rt??Z,lt=P?.get(Bt);lt&&lt.shape===nt&&lt.fade===z&&lt.lod===B?ut=lt.key:(ut=JSON.stringify([nt??Z,z,B,Rt]),P&&Bt&&typeof Bt=="object"&&!G&&P.set(Bt,{key:ut,shape:nt,fade:z,lod:B}))}let Pt=I.get(ut);Pt||(Pt={symbol:Z,count:0,fade:z,form:W,lod:B,shape:nt,facility:ft},I.set(ut,Pt)),Pt.count++;let Zt=x[H]??={tint:new zt},yt=Zt.tint.set(U.color??(U.side==="ally"?6864383:U.side==="enemy"?16751461:U.side==="neutral"?16769876:12041679));G?yt.set(12041679):j&&B==="near"?yt.set(Ad(U.side)):W&&B==="near"?yt.lerp(S,.72):j&&B==="medium"&&yt.lerp(S,.54),Zt.group=Pt,Zt.heading=U.heading,Zt.form=W}for(let[H,U]of I){let{form:z,lod:G,fade:W}=U,Z=z&&G==="near",B=Z&&z.layout?.plan?W?d:u:Z?W?h:c:z?W?l:a:W?o:r;U.mesh=T(H,U.count,()=>Z?_p(z.kind,z.layout):U.facility?jl(z.kind,z.layout,G):z?vp(U.shape,G==="far"):Mp(U.symbol),B),U.mesh.castShadow=U.mesh.receiveShadow=!!Z&&L===2}for(_=T("wrecks",A.length,()=>Mp(wv),r),_.count=0,b=L?T("shades",A.length,()=>new Er(1,10).rotateX(-Math.PI/2),M,1):null,b&&(b.count=0);e.size>y.length+12;){let[H,U]=e.entries().next().value;e.delete(H),n.remove(U),U.geometry.dispose(),U.dispose()}}return D(t),{configure:D,lighting(A,L=0,O,I){m=I;let H=O?.night??+(A==="night");if(f.value.set(O?.dusk??+(A==="dusk"),H,L),M.opacity=.32*(1-.71*L)*(1-.48*H),O){let[U,z,G]=O.solar,W=.55-.34*z;p=-U*W,v=-G*W}},get models(){return y.reduce((A,L)=>A+(L.geometry.userData.fieldModel?L.count:0),0)},begin(A=1){w.length=0,d.opacity=h.opacity=l.opacity=o.opacity=A;for(let L of y)L.count=0},set(A,L,O,I=0,H=!1,U=0){if(!(O>0))return;if(H){let ft=_.count++;Kl(_,ft,iu(i,L,0,O)),bp(_,ft,g);return}let{group:z,heading:G,form:W,tint:Z}=x[A],B=z.mesh,j=B.count++;if(iu(i,L,G,O),W){let{length:ft,ship:ut}=W;i.scale(su.set(ut?1:ft,ut?Math.sqrt(ft):ft,ft))}I&&i.multiply(s.makeRotationX(I)),U&&i.multiply(s.makeRotationZ(U)),Kl(B,j,i),bp(B,j,Z);let nt=B.geometry.attributes.amaCover;if(nt){let ft=m?.fronts?.length?vi(Vh(m,{x:L.x,y:L.z})).cover:f.value.z;nt.getX(j)!==Math.fround(ft)&&(nt.setX(j,ft),ru(nt,j))}W?.kind.startsWith("star")&&z.lod==="near"&&w.push({mesh:B,index:j,base:i.clone(),y:L.y}),b&&W&&z.lod!=="far"&&L.y>=0&&!["skyship","wing","rotor","ballistic"].includes(W.kind)&&!W.kind.startsWith("star")&&(E===1||L.y===0)&&(iu(i,L,G,O),i.scale(su.set(W.ship?.92:W.length,1,W.length*1.5)),i.elements[12]+=O*p,i.elements[13]+=.02,i.elements[14]+=O*v,Kl(b,b.count++,i))},animate(A){for(let L of w)i.copy(L.base).multiply(s.makeRotationY(A*.36)),i.elements[13]=L.y+Math.sin(A*1.31)*.25,Kl(L.mesh,L.index,i)},get moving(){return w.length>0},finish(){for(let A of y)A.visible=A.count>0},dispose(){for(let A of e.values())n.remove(A),A.geometry.dispose(),A.dispose();e.clear(),x.length=y.length=w.length=0,C=P=null,u.dispose(),d.dispose(),c.dispose(),h.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),M.dispose()}}}function Ql(n,t){let e=new Fr(1),i=new Rn({transparent:!0,opacity:.9,depthTest:!1}),s=new pi(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Ze,o=new zt;s.instanceMatrix.setUsage(Fn);let a=1,l=s.instanceMatrix.count;function c(f){!f||!s.count||(f.clearUpdateRanges(),f.addUpdateRange(0,f.itemSize*s.count),f.needsUpdate=!0)}function h(f,u,d,g,S,m=1){g<=0||s.count>=l||(r.position.set(f,u,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(S)))}return{begin(f=1,u=s.instanceMatrix.count){s.count=0,a=f,l=Math.min(s.instanceMatrix.count,u)},get count(){return s.count},get full(){return s.count>=l},damage(f,u,d,g,S,m=null){if(s.count>=l||!g&&!S)return;let p=(m??0)*Math.PI/180,v=Math.ceil(5*a),M=Math.ceil(9*a);if(g)for(let x=0;x<v;x++){let y=(d*.45+x/v)%1;h(f.x+(m==null?y*3:-Math.sin(p)*y*10)*u,f.y+(.7+y*(m==null?9:1.6))*u,f.z+(m==null?0:Math.cos(p)*y*10*u),u*(.6+1.35*y)*(1-y**8),x%2?2567219:3752010)}if(S)for(let x=0;x<M;x++){let y=(d*1.7+x/M)%1;h(f.x+Math.cos(x*17+y)*u*.75,f.y+(.6+y*2.9)*u,f.z+Math.sin(x*7)*u*.74,u*(1-y)*.7,y<.32?16772228:y<.62?16747798:15221012,2.3)}},launch(f,u,d,g){if(d<0||d>=.32||s.count>=l)return;let S=d/.32;!g&&S<.3&&h(f.x,f.y+u*.8,f.z,2.2*u*(1-S/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let v=S*(.5+p/(m*1.5));h(f.x+Math.cos(p*2.4)*u*v*2,f.y+u*v*4,f.z+Math.sin(p*2.4)*u*v*2,u*(1-S)*(g?.38:.52+S),g?10022399:9934488)}},puff:h,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var Tv=n=>n*n*(3-2*n);function Sp(n,t,e,i){if(n.branch!=="air"||n.observationLevel!=="identified"||n.symbol?.shadow||n.projectileState||n.beforeStatus==="destroyed"||!Number.isFinite(n.heading)||n.parked||!(t.y>(n.surface??0)))return;let s=0;for(let g of String(n.id))s=Math.imul(s,31)+g.charCodeAt(0)>>>0;let r=s*.61803398875%1*2*Math.PI,o=n.heading*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=n.form?.kind==="rotor"||n.snapshot?.aircraft?.type==="rotorcraft",h=Math.max(.035,Math.min(e,.85)),f=c?h*.24:h*2.12,u=Math.min((t.y-(n.surface??0))*.23,h*(c?.23:.19)),d=f;if(i)for(let g=1;g<=6;g++){let S=f*g/6;if([-1,0,1].some(p=>{let v=p*(c?f:h*.21),M=t.x+a*S+l*v,x=t.z-l*S+a*v;return i(M,x)>=t.y-u})){d=f*(g-1)/6;break}}return(g,S,m)=>{S.copy(t);let p=Math.max(0,(g-500)*.001);if(!Number.isFinite(p)||p===0)return m&&(m.bank=m.pitch=0),S;let v=Tv(Math.min(1,p/.82)),M=Math.sin(r+1.48*p),x=r+p*(c?2.51:1.87),y=c?.5+.5*Math.sin(r+1.16*p):1-Math.exp(-p*.37),w=d*v*y,_=d*v*M*(c?.62:.095);return S.x+=a*w+l*_,S.z+=a*_-l*w,S.y+=u*v*Math.sin(x),m&&(m.bank=v*(c?.044:.134)*M,m.pitch=v*(c?.025:.045)*Math.cos(x)),S}}var wp=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function tc(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var gn=n=>Math.min(1,Math.max(0,n));var Av=.9610000000000001;function Tp(n,t,e){return(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar")&&!t&&!e&&n.hits>0&&!n.underwater&&!n.ram&&!n.blast&&!n.large&&!n.pendingImpact&&n.cue!=="shatter"&&n.cue!=="equipment"}function Ap(n,t,e,i,s,r,o,a){return function(c,h,f){let{i:u,b:d,shot:g}=c,S=g.kind==="lobbed",m=S||g.kind==="radar",p=a(g),v=p?1.55:m?2.55:2.06;if(h<0||h>=v)return;let M=f*(p?.41:m?.79:.635),x=h/(p?.68:m?1.07:1),y=1-Math.exp(-16*x),w=1-Math.exp(-9*x),_=gn((v-h)/(v*.78))**1.78,b=gn(1-x/.14),E=gn(1-x/(S?.42:m?.63:.52)),T=gn(1-h/(p?.59:1.08)),C=(.28+2*y+1.19*w+1.56*x)*(S?1.19:1),P=u*2.41+(S?.9:m?.42:0),D=(u%2?-1:1)*(.9*x+.51*x*x);if(x<.26&&n(1,d,null,M*(7.45+y*6.17),16757329,2.3*b*b+.91*gn(1-x/.26)),E>0&&(t.set(d.x,d.y+.39*M*C,d.z),n(2,t,null,M*(2.86+4.21*y),16735514,.93*E**1.94,1.3+u+.63*x)),x<.45&&(n(3,d,i,M*(.45+8.28*y+6.2*x),16762742,.54*gn(1-x/.45)**1.92,P),n(3,d,s,M*(.3+6.84*y+5.2*x),16771794,.5*gn(1-x/.345)**1.72,P+.31)),!o())return;let A=gn((x-.032)*6.2),L=gn((x-.155)*2.75),O=.46*T**1.57,I=(.12+.57*L)*_,H=Math.ceil((p?8:14)*Math.min(1,r.density+.3));for(let G=0;A>0&&G<H&&o();G++){let W=G%3===0,Z=W?O:I;if(!Z)continue;let B=P+G*2.399963,j=.5+.5*Math.sin(G*17.07+u*.49),nt=W?(2.73+j*3.52)*w+1.89*x:(1.05+2.1*j)*y+1.11*x,ft=W?.63*w+.68*x:C*(.45+.73*j)+.62*x,ut=B+(W?.09:-.23)*x;t.set(d.x+M*(D*(W?.2:1)+Math.cos(ut)*nt),d.y+M*ft,d.z+M*(Math.sin(ut)*nt+.35*x));let Pt=M*(W?.51+1.97*y+.68*x:.6+3.37*y+1.75*x)*(.83+.41*j);n(4,t,null,Pt,G%3===1?3357006:G%3===2?4739688:8025217,Z*A,P+G*4.2+x*.68)}if(x>.27){let G=gn((x-.27)*2.6)*_;for(let W=0;W<(p?2:4)&&o();W++){let Z=P+W*2.399963+.48*x,B=(1.45+1.61*x)*w;t.set(d.x+M*(D+Math.cos(Z)*B),d.y+M*C*(.89+.12*W),d.z+M*Math.sin(Z)*B),n(4,t,null,M*(2.54+1.61*x),W===3?10593724:3159371,G*(W===3?.39:.59),W*1.7+P+.45*x)}}if(!o())return;if(E>0){t.set(d.x+M*D,d.y+M*.49*C,d.z),n(2,t,null,M*(6+8.28*y),16731405,.325*E**1.25,.82+P);let G=p?4:m?7:6;for(let W=0;W<G&&o();W++){let Z=x-.017*W;if(Z<=0)break;let B=P+W*2.399963,j=W%3===1,nt=.5+.5*Math.cos(4.65*W+u),ft=1-Math.exp(-18*Z),ut=B+(.19*w+.38*x)*(W%2?-1:1),Pt=(W===0?.31:2.21+nt*1.45)*ft+1.29*x,Zt=(j?.94+nt*.31:W%3===2?.12:.39)*C+.35*ft,yt=(S?.42:m?.63:.52)*(j?1.07:.75+.29*nt),Rt=gn(1-Z/yt),Bt=gn(Z/.044)*gn(E*6),lt=(.69+2.93*ft+.47*Z)*(.76+.51*nt)*(1-.39*(1-Rt));t.set(d.x+M*(Math.cos(ut)*Pt+D),d.y+M*Zt,d.z+M*(Math.sin(ut)*Pt+.28*x)),n(2,t,null,M*lt,W%2?16751125:16734481,(W%3===2?1.21:1.51)*Bt*Rt**1.46,P+1.75*W+.82*Z)}}if(x<=0||x>=Av||!o())return;let U=x<.74?Math.ceil((p?21:m?65:54)*r.density):0;for(let G=0;G<U&&o();G++){let W=Math.floor(G/3),Z=G%3,B=u*73+G,j=.5+.5*Math.sin(34.11*B+1.72),nt=.5+.5*Math.sin(5.863*B+.3),ft=Z===2,ut=Z===0,Pt=ut?.006*(W%6):ft?.058+nt*.096:.013+nt*.042,Zt=x-Pt,yt=ut?.247+.153*nt:ft?.359+.227*j:.318+.151*j;if(Zt<=0||Zt>=yt)continue;let Rt=Zt/yt,Bt=P+W*2.399963+.24*Math.sin(W*3.241)+(ut?0:.55*(nt-.5)),lt=Math.max(-.63,Math.min(.98,.21+.692*Math.sin(W*4.198+.46)+(ut?0:.54*(j-.5)))),At=Math.sqrt(1-lt*lt),Ct=Math.cos(Bt)*At,dt=Math.sin(Bt)*At,kt=(ut?9.44+j*6.09:ft?7.46+j*7.11:8.01+j*5.18)*(p?.9:1)*(.69*(1-Math.exp(-Zt*16.8))+.31*Rt),ee=kt*(1-(ut?.79:ft?.29:.49)*(1-.74*Rt)*(1-Rt**1.38)),se=(ut?.46+.37*nt:ft?.19+.18*nt:.23+.19*nt)*(1-.63*Rt),re=(ut?1.44:ft?.92:1.22)*gn(Zt/.022)*(1-Rt**2)*(1-.39*Rt),k=Z===1?16746019:W%4===0?16738119:W%4===2?16767847:16756276,gt=M*.4*w;t.set(d.x+Ct*ee*M,d.y+lt*ee*M+gt,d.z+dt*ee*M),e.set(d.x+Ct*kt*M,d.y+lt*kt*M+gt,d.z+dt*kt*M),n(5,t,e,M*se,k,re)}if(x<=.071)return;let z=p?8:m?23:19;for(let G=0;G<z&&o();G++){let W=x-(.071+G%6*.038);if(W<=0)continue;let Z=.5+.5*Math.sin(G*17.24+u*35.1+1.9),B=.38+Z*.32;if(W>=B)continue;let j=.5+.5*Math.cos(G*71.36+u*25.33),nt=(1.89+4.57*j)*(1-Math.exp(-W*9))+(2.89+4.22*j)*W,ft=P+G*2.39996+.28,ut=(.73+4.52*Z)*(1-Math.exp(-W*8))+(1.47+3.93*Z)*W-2.91*W*W;t.set(d.x+M*Math.cos(ft)*nt,d.y+M*ut,d.z+M*Math.sin(ft)*nt),n(10,t,null,M*(.23+.185*j),G%3?16761942:16749129,gn(W/.058)*(1-(W/B)**2)*(1.26+.25*Z))}}}var nc=[.28,.57,.8],ic=[.23],ec=[0,...nc,1],ou=[0,.063,-.038,.024,0],Ep=n=>n<.12?n*n/.24:n-.06;function Ev(n){let t=0;for(;t<3&&n>ec[t+1];)t++;let e=(n-ec[t])/(ec[t+1]-ec[t]),i=e<.5?Ep(e)/.88:1-Ep(1-e)/.88;return ou[t]+(ou[t+1]-ou[t])*i}function Cv(n,t,e,i,s){let r=ic[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,h=t.z-n.z,f=Math.hypot(s,h),u=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+h*l;if(e.airLaunch||e.underwater){let S=(e.releaseSide||1)*f*.205*c;return{x:u+(s?(n.y-t.y)/s:1)*S,y:d+(s?(t.x-n.x)/s:0)*S,z:g}}return{x:u,y:d,z:g+(.265*f+Math.max(0,h)*.85)*c}}function Cp(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,h;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=Ev(i),l=.025*a;break;case"computer":if(h=Cv(n,t,e,i,o),!e.underwater)return h;break}let f=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let u=Math.min(n.z,t.z,0)-Math.min(6,o*.035);f=u+(n.z-u)*Math.max(0,1-4*i)**2+(t.z-u)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(f=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(f+=Math.min(3,o*.012)*a)}return{x:h?.x??n.x+s*i-r*c,y:h?.y??n.y+r*i+s*c,z:f}}var Rv=n=>Math.max(0,Math.min(1,n)),Mi=650*.7/1242;function Xi(n,t){if(t?.kind==="ray")return n<Mi?0:1;let e=Rv((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function au(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,h=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(f,u=new V){if(f<=0)return u.copy(n);if(f>=1)return u.copy(t);if(o){let g=e.reentry?f*(2-f):f*f;return u.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?f*f:f*(2-f)))}let d=Cp(i,s,r,f);if(u.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*f*(1-f);return e.kind==="lobbed"&&(u.y+=a*.059*g,u.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(u.z+=(t.x-n.x)*g*.042,u.x-=(t.z-n.z)*g*.042,u.y+=a*.018*g),u}if(f<l)u.y=n.y*(1-(f/l)**2);else if(f>c)u.y=t.y*((f-c)/(1-c))**2;else{let g=(f-l)/(c-l);u.y=h+(Math.min(0,n.y)-h)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-h)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(u.y=Math.min(0,u.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(u.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return u}}}var Pv=[0,.006,.012,.021];function Rp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let h=c-(o.kind==="ray"?Mi:.04);if(h<0||h>=.11||o.reentry||a.y<0||!s(a,0))continue;let f=Pv[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,f*(1-h/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function lu(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}var Iv=`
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
 }`,O3=Math.PI*2,Ie=n=>Math.min(1,Math.max(0,n));var Dv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},sc=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,rc=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater,oc=n=>n.burst3===!0&&!n.skipFlash&&!n.large&&!n.ram&&!n.reentry&&(n.kind==="direct"||n.kind==="lobbed"||n.kind==="radar"||n.kind==="computer"),bo=.044,Nv=.615/(.615-2*bo);function Pp(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=Math.min(t.trails,s+Math.min(24,e*2)),o=new rs;o.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);function a(k,gt){let it=new Xn(new Float32Array(r*gt),gt);return it.setUsage(Fn),o.setAttribute(k,it),it}let l=a("origin",3),c=a("delta",3),h=a("hue",3),f=a("style",4),u=new Wn(Yh(),vo*2,vo*2);u.magFilter=We,u.minFilter=mn,u.generateMipmaps=!0,u.needsUpdate=!0;let d=new Ye({vertexShader:Iv,fragmentShader:Lv,uniforms:{waterSheet:{value:u},mirrorPass:{value:!1}},transparent:!0,side:Fe,depthTest:!0,depthWrite:!1,blending:Fa,blendSrc:Oa,blendDst:Zr});d.addEventListener("dispose",()=>u.dispose()),d.forceSinglePass=!0;let g=new Oe(o,d);g.onBeforeRender=(k,gt,it)=>{d.uniforms.mirrorPass.value=!!it.userData.reflection,d.uniformsNeedUpdate=!0},g.frustumCulled=!1,g.renderOrder=12,g.visible=!1,g.name="replay-attack-batch",n.add(g);let S=new zt,m=new V(0,1,0),p=new V,v=new V,M=new V,x=new V,y=new V,w=new V(.23,.91,.34).normalize(),_=new Set,b=new Set,E=new Set,T=new Map,C=new Map,P=0,D=s,A=1,L=Wd(I,M,x,m,t,()=>P<D),O=Ap(I,M,x,m,w,t,()=>P<D,oc);function I(k,gt,it,Mt,$,Et,rt=0){if(Et*=i*A,P>=D||Et<.004||Mt<=0)return;l.setXYZ(P,gt.x,gt.y,gt.z),k===0||k===11||k>=5&&k<=8?c.setXYZ(P,it.x-gt.x,it.y-gt.y,it.z-gt.z):(k===3||k===12)&&c.setXYZ(P,it.x,it.y,it.z);let at=C.get($);at||(typeof $=="number"&&C.size<96?(at=new zt($),C.set($,at)):at=S.set($)),h.setXYZ(P,at.r,at.g,at.b),f.setXYZW(P,Mt,k,Et,rt),P++}let H=new V,U=new V;function z(){p.normalize(),v.crossVectors(p,m),v.lengthSq()<.001?v.set(1,0,0):v.normalize(),H.crossVectors(v,p).normalize()}let G=k=>k.kind==="inertial"&&k.large&&!k.underwater&&!k.reentry&&!k.ram&&!k.skipFlash,W=new Set;function Z(k,gt,it){let Mt=(gt-.04)/.54;if(Mt<0||Mt>=1)return;let{a:$,i:Et}=k,rt=1-Math.exp(-7*Mt),at=(1-Mt)**1.55,F=Math.min(32,Math.ceil(25*t.density),D-P);if(!(F<1)){I(1,$,null,it*(5+rt*3),16756824,1.35*at*at);for(let R=0;R<F&&P<D;R++){let K=R*2.39996+Et*1.73,pt=.5+.5*Math.sin(7.7*R+Et),q=it*rt*(1.65+6.9*pt);M.set($.x+q*Math.cos(K),$.y+it*(.15+Mt*(.84+2.1*(1-pt))+.52*rt*Math.sin(2*K+Mt*5)),$.z+q*Math.sin(K)),I(4,M,null,it*(.82+rt*(1.9+1.55*(1-pt))+Mt),R%3?15987175:12832475,.85*at,K+Mt*.64)}Mt<.43&&(I(3,$,m,it*(.64+rt*9.5),16775130,.55*(1-Mt/.43),Et),x.copy($),x.y+=it*(2+rt*2),I(5,$,x,it*1.25,16759366,1.18*at))}}function B(k,gt,it,Mt){let{curve:$,i:Et,shot:rt}=k,at=(rt.pendingImpact?1-Ie((gt-.86)/.14):1-Ie((gt-.68)/.32))*(.92+.08*Math.sin(gt*103+Et));if(I(1,y,null,it*(1.25+at*1.65),16757852,Mt?.34:1.27),Mt||at<.01||P>=D)return;let F=Math.min(gt,.15)*at;if($.getPoint(gt-F*.8,U),p.subVectors(U,y),p.lengthSq()<1e-9)return;z(),I(5,y,U,it*1.52,16734231,1.36*at),$.getPoint(gt-F*.44,M),I(0,y,M,it*1.03,16772508,1.65*at);let R=Math.min(D-P,Math.ceil(t.density*12));for(let K=0;K<R;K++){let pt=(K+.5)/R,q=(gt-F*pt)*97+Et;$.getPoint(gt-F*pt,x),x.addScaledVector(v,it*.28*pt*Math.sin(q)).addScaledVector(H,it*pt*.22*Math.cos(q*1.65)),I(2,x,null,it*(.93-.59*pt)*(.91+.16*Math.cos(q)),pt<.29?16760631:16731665,at*(1-pt)*.94,q*.1+.14)}}let j=new WeakMap,nt=Math.min(t.trails*2,24576);function ft(k,gt,it,Mt,$=0){let{curve:Et,shot:rt,i:at}=k,R=(rt.kind==="radar"?.4:.46)*(Mt?.55:1),K=D-P;if(K<2||gt<=0||$>=1)return;let pt=Math.ceil((Mt?11:30)*t.density),q=Math.min(K,pt),J=R/q,xt=Math.floor(gt/J),Q;if(q===pt&&q>=5){let vt=j.get(k);if(!vt&&!$){let X=1+Math.floor(1/J);X<=nt&&(nt-=X,vt={curve:Et,step:J,i:at,data:new Float64Array(X*8)},j.set(k,vt))}vt&&vt.curve===Et&&vt.step===J&&vt.i===at&&(Q=vt.data)}let ot=Math.max(0,xt-q+1);for(let vt=xt;vt>=ot&&P<D;vt--){let X=vt*J,st=(gt-X)/R+$;if(st>=1)break;let tt=X*98+at*1.73,_t=vt*8,Tt,St,Ot,jt;Q&&Q[_t+7]?(M.set(Q[_t],Q[_t+1],Q[_t+2]),Tt=Q[_t+3],St=Q[_t+4],Ot=Q[_t+5],jt=Q[_t+6]):(Et.getPoint(X,M),Tt=Math.cos(tt*1.7),St=.6+.23*Math.sin(tt*1.29),Ot=Math.sin(tt),jt=1+.15*Math.cos(tt),Q&&(Q[_t]=M.x,Q[_t+1]=M.y,Q[_t+2]=M.z,Q[_t+3]=Tt,Q[_t+4]=St,Q[_t+5]=Ot,Q[_t+6]=jt,Q[_t+7]=1));let bt=st*it*(Mt?.54:1);M.x+=bt*.22*Tt,M.y+=bt*St,M.z+=bt*.29*Ot;let Dt=(Mt?.5:.84)+st*(Mt?.69:1.24);I(4,M,null,it*Dt*jt,vt%4?15857663:14280432,(Mt?.46:.69)*(1-st)**1.42*Ie((gt-X)/J),tt*.32+st*.39)}}function ut(k,gt,it,Mt,$){let{curve:Et,shot:rt}=k;if(!$){let at=Math.min(gt,(rt.kind==="lobbed"?.178:.122)*(Mt?.48:1)),F=Math.min(D-P,Mt?3:Math.ceil(6*t.density));M.copy(y);for(let R=1;R<=F&&P<D;R++){let K=R/F;Et.getPoint(gt-at*K,x),I(0,M,x,it*(Mt?.25:.44)*(1-.63*K),16055039,1.12*(1-.91*K)),M.copy(x)}return}Et.getPoint(Math.max(0,gt-(Mt?.024:.043)),M),I(0,y,M,it*(Mt?.39:.75),16774367,1.31),Mt||I(5,y,M,it*.75,16753226,.88),ft(k,gt,it,Mt)}function Pt(k,gt,it,Mt){if(P>=D||gt<=.048||gt>=.948+(Mt?.63:.42))return;let{a:$,b:Et,i:rt,shot:at}=k;if(p.subVectors(Et,$),p.lengthSq()<1e-9||at.skipFlash||at.ram||at.underwater)return;p.normalize();let F=Mt?at.hotRay?16767386:14272255:10087167,R=Mt?at.hotRay?16774351:15986175:14285311,K=!!at.timing?.mass&&!at.featured,pt=Mt?.63:.42;for(let q=6;q>=0&&P<D;q--){let J=.048+q*.15,xt=(gt-J)/pt;if(xt<0)continue;if(xt>=1)break;let Q=Ie((xt-.105)/.895),ot=(1-Q*Q*(3-2*Q))*Ie(xt/.055)*(K?.69:1),vt=it*((Mt?1.67:1.15)+(Mt?5.14:4.46)*Math.sqrt(xt)),X=-2-(rt+q)%79;M.lerpVectors($,Et,J+.032*xt),I(3,M,p,vt,F,1.07*ot,X),!K&&t.density>.7&&xt<.78&&P<D&&(x.copy(M).addScaledVector(p,-it*(.42+.68*xt)),I(3,x,p,vt*.82,R,.48*ot*Ie((.78-xt)/.24),X-.6))}}function Zt(k,gt,it){let Mt=Ie((gt-.04)/.22);if(Mt>=1)return;let $=1-Ie((gt-.085)/.175),Et=1-Math.exp(-12*Mt);y.copy(k.a),I(1,y,null,it*5.8,3181311,$*$*1.54),U.copy(y).addScaledVector(p,it*(1.2+Et*7.4)),I(5,y,U,it*.98,8973311,1.54*$*$),M.copy(y).addScaledVector(p,it*(.55+Mt*6)),I(3,M,p,it*(.48+Et*1.2+Mt*.88),6545151,$*.97,k.i);let rt=Math.min(8,Math.floor((D-P)/2));if(!(rt<3))for(let at of[-1,1]){M.copy(y);for(let F=1;F<=rt;F++){let R=F/rt,K=k.i*7+at*F*4.3+Mt*19,pt=it*Et*Math.sin(Math.PI*R);x.copy(y).lerp(U,R),x.addScaledVector(H,at*pt*(1.12+.69*Math.cos(K))),x.addScaledVector(v,pt*(1.1*Math.sin(K*1.7)+at*.64)),I(8,M,x,it*.39,3317247,$*1.12),M.copy(x)}}}function yt(k,gt,it,Mt,$){let Et=gt-.065;if(Et<0||Et>=3*bo||k.shot.underwater&&k.a.y>0)return;let rt=Et%bo/bo,at=1-Ie(rt*1.26)**2;!at||k.curve.getPoint(.025,p).sub(k.a).lengthSq()<1e-9||(p.normalize(),y.copy(k.a),$||(y.y+=it*.28),M.copy(y).addScaledVector(p,it*(1.3+rt*1.28)),I(1,y,null,it*($?1.4:2.3),Mt,($?.47:1.27)*at),I($?6:5,y,M,it*.54,$?9031642:Mt,at))}function Rt(k,gt,it,Mt,$){let{a:Et,curve:rt,i:at,shot:F}=k;if(F.reentry||F.kind==="ray"||F.underwater&&Et.y>0||rt.getPoint(.04,p).sub(Et).lengthSq()<1e-9)return;z();let R=Ie((gt-.04)/.27),K=1-R;if($){I(3,Et,p,it*(.3+R*3.4),6735572,K*.35,at);for(let Q=0;Q<12&&P<D;Q++){let ot=Q*2.4+at;M.copy(Et).addScaledVector(p,it*R*(Q*.32+.35)).addScaledVector(v,it*.56*Math.sin(ot)),M.y+=it*(.45*Math.cos(ot)+R*R),I(1,M,null,it*(.26+Q*.044),9031642,.27*K)}return}if(rc(F)){Zt(k,gt,it);return}let pt=F.kind==="lobbed"||F.kind==="direct",q=(1-Ie((gt-.072)/(pt?.13:.18)))**2;if(!q)return;let J=it*(F.kind==="direct"?.84:pt?1:.61);y.copy(Et),y.y+=it*.54;let xt=1-Math.exp(-.45-16*R);if(I(1,y,null,J*(pt?9.2:6),Mt,q*(pt?2.32:1.35)),M.copy(y).addScaledVector(p,J*(pt?9.6:5)*xt),I(5,y,M,1.65*J,Mt,1.65*q),pt){U.copy(y).addScaledVector(p,J*(.8+R*9)),I(3,U,p,J*(.28+xt*2.7+R*4.2),16766614,.76*q,at);for(let Q of[-1,1])x.copy(y).addScaledVector(v,Q*J*(2+xt*4)).addScaledVector(p,J*.68),I(5,y,x,J*1.24,16747310,q*1.24);for(let Q=0;Q<14&&P<D;Q++){let ot=Q*2.4+at;M.copy(y).addScaledVector(p,J*xt*(3+6*(.5+.5*Math.sin(Q*49)))),M.addScaledVector(v,J*xt*Math.cos(ot)*3).addScaledVector(H,J*xt*Math.sin(ot)*2.6),x.copy(y).lerp(M,.18+.63*R),I(5,x,M,J*(Q%4?.19:.52),Q%3?Mt:16767878,q)}}for(let Q=0;Q<6&&P<D;Q++)M.copy(y).addScaledVector(p,J*xt*(1.7+Q*.84)),M.addScaledVector(v,(Q%2?-1:1)*J*(.28+.19*Q)),M.y+=J*.58*Math.sin(Q*7.5),I(2,M,null,J*(2.1-Q*.17),Mt,q*.91,at+Q*.72+R)}function Bt(k,gt,it,Mt){let $=(gt-.04)/.6;if($>=1||Mt||k.shot.kind==="ray"||k.shot.reentry||k.shot.underwater||rc(k.shot))return;let Et=.57*Ie($*6.8)*(1-$**2),rt=Math.ceil(7*t.density);k.curve.getPoint(.04,p).sub(k.a),z();for(let at=0;at<rt&&P<D;at++){let F=k.i+at*2.39996,R=Math.sqrt($)*(1+at/rt)*it*2;M.copy(k.a).addScaledVector(p,R*(.35+.8*Math.sin(F*4))),M.addScaledVector(v,R*Math.cos(F)),M.x+=R*.38,M.y+=$*it*(1.2+3.6*at/rt),I(4,M,null,it*(1.15+Math.sqrt($)*2.9),at%2?9474455:6448756,Et,F+$*.9)}}function lt(k,gt,it){let Mt=jd(k.shot,k.b.y),$=Math.min(D-P,Math.ceil(16*t.density));Kd(Mt,gt,k.i,$,(Et,rt,at,F,R,K,pt)=>{M.set(k.b.x+Et*it,k.b.y+rt*it,k.b.z+at*it),I(Mt==="bubbles"?1:4,M,null,F*it*1.24,R,Mt==="bubbles"?K*.48:K,pt)})}let At=k=>(k=Ie(k),k*k*(3-2*k));function Ct(k,gt,it,Mt,$){let{a:Et,b:rt,shot:at}=k,F=sc(at),R=!!at.timing?.mass&&!at.featured,K=.085,pt=gt-Mi;if(pt<0){if($||at.skipFlash||at.underwater||gt<=K)return;let st=Ie((gt-K)/(Mi-K));if(p.subVectors(rt,Et),p.lengthSq()<1e-9)return;z();let tt=At(st/.47),_t=At((st-.66)/.34),Tt=it*(.5+5.5*tt)*(1-.86*_t),St=At(st/.65)*(.94-.39*_t),Ot=F?16760680:13091071;if(I(1,Et,null,it*(.85+4.8*tt-3.45*_t),Mt,St),R)return;I(3,Et,p,Tt,Ot,St*.95,k.i),I(1,Et,null,it*(.75+1.52*tt-.91*_t),Ot,St*1.12),st>.28&&I(3,Et,m,Tt*.81,Mt,St*.55,k.i+.31);let jt=Math.ceil(13*t.density);for(let bt=0;bt<jt&&P<D;bt++){let Dt=bt*2.39996+k.i+.46*st,$t=Ie((st-.24*(bt%5)/4)/.75);if($t<=0||$t>=1)continue;let Ut=it*(1-At($t))*(5.8+1.6*Math.cos(bt*3.7));M.copy(Et).addScaledVector(v,Ut*Math.cos(Dt)).addScaledVector(H,Ut*Math.sin(Dt)),M.addScaledVector(p,Ut*.44*Math.sin(Dt*5.2)),x.copy(M).lerp(Et,.12+.52*$t),I(5,M,x,it*(.21+.27*$t),bt%4?Mt:Ot,.91*Math.sin($t*Math.PI),bt+.3)}return}let q=Ie(pt/(.7-Mi)),J=1-At(q/.18),xt=At((q-.58)/.42),Q=.79+.21*J+.085*xt+.026*Math.sin(q*5*Math.PI)*Math.sin(q*Math.PI);if(F?I(7,Et,rt,it*($?1.6:3.12+.91*J+.24*xt),16721417,($?.29:1.36)*Q):I(0,Et,rt,it*($?.78:1.24+.62*J+.16*xt),Mt,($?.26:1.66)*Q),$||at.skipFlash||at.underwater||P>=D)return;let ot=F?16760930:13878783,vt=At(q/.14),X=at.hits>0||at.blast?xt:0;if(I(1,Et,null,it*(F?5.7+3.2*J:3.5+2.9*J),Mt,.88+.8*J),I(1,rt,null,it*(3.2+1.2*vt+2.1*X),Mt,.7+.38*vt+.46*X),F||I(0,Et,rt,it*(3.25+1.64*J),Mt,.32+.14*J),!(R||P>=D)&&(I(1,Et,null,it*(F?3.05:2.1),ot,.97+.4*J),I(1,rt,null,it*(1.62+1.15*X),ot,.84+.5*X),Pt(k,q*1.74,it,!0),!(P>=D||p.subVectors(rt,Et).lengthSq()<1e-9))){if(z(),J>0)for(let st=0;st<8&&P<D;st++){let tt=st*2.4+k.i,_t=it*(.6+3.2*(1-J));M.copy(Et).addScaledVector(p,it*(1.7+4.2*(1-J))),M.addScaledVector(v,_t*Math.cos(tt)).addScaledVector(H,_t*Math.sin(tt)),x.copy(Et).lerp(M,.28+.55*(1-J)),I(5,x,M,it*.23,st%2?Mt:ot,J*.9,st)}if(!(!at.hits&&!at.blast))for(let st=0;st<6&&P<D;st++){let tt=q*2.15+st/6,_t=tt-Math.floor(tt),Tt=st*2.4+k.i+Math.floor(tt)*1.7,St=it*(.38+_t*(1.35+1.15*X));M.copy(rt).addScaledVector(p,-it*_t*1.55),M.addScaledVector(v,St*Math.cos(Tt)).addScaledVector(H,St*Math.sin(Tt)),x.copy(rt).lerp(M,.33+.45*_t),I(5,x,M,it*.24,ot,.86*vt*Math.sin(_t*Math.PI),Tt)}}}let dt=[];function wt(k,gt,it,Mt){let{a:$,b:Et,shot:rt}=k,at=sc(rt),F=Ie(gt/.328),R=At(gt/.108),K=(1-.57*R)*(1-F);A=Mt,at?I(7,$,Et,it*(3.36-2.22*R-.8*F),16721417,1.19*K):I(0,$,Et,it*(1.4-.77*R-.39*F),11241727,1.4525*K),(!rt.timing?.mass||rt.featured)&&P<D&&gt<.145&&I(1,$,null,it*(at?5.7:3.5)*(1-.78*R),at?16732693:11241727,.86*(1-At(gt/.145)))}function kt(k,gt,it,Mt){let{curve:$,i:Et,shot:rt}=k,at=$.entry||0,F=Mt?3:Math.ceil(t.density*19),R=Math.min(gt-at,.34);if(R<.001)return;I(1,y,null,it*1.42,8440791,Mt?.19:.46);for(let pt of[-1,1]){M.copy(y);for(let q=1;q<=F&&P<D;q++){let J=q/F,xt=gt-R*J;$.getPoint(xt,x),p.subVectors(y,x),p.y=0,z();let Q=Et+pt*3+xt*126;x.addScaledVector(v,pt*it*(.1+J*.77+.09*Math.cos(Q))),x.y+=it*J*(.3+.18*Math.cos(Q*2)),I(6,M,x,it*(.18+.39*J),8635852,(Mt?.18:.54)*(1-J*.94),Q),M.copy(x),!Mt&&q%2&&(x.addScaledVector(v,it*.43*Math.sin(Q)),x.y+=it*J*(.55+.4*Math.sin(Q)),I(1,x,null,it*(.26+.17*Math.cos(Q)),9557471,.41*(1-J)))}}let K=gt-at;if(!Mt&&at>0&&K<.26){$.getPoint(at,U);let pt=K/.26;I(3,U,m,it*(.42+pt**.6*4.8),9687521,.66*(1-pt),Et);let q=A;A*=.56,L(U,pt*.87,it*.68,Et,!1,.31),A=q}if(!Mt&&(rt.kind==="radar"||rt.kind==="computer"))for(let pt of rt.kind==="radar"?nc:ic){let q=(gt-pt)/.16;pt<=at||q<0||q>=1||($.getPoint(pt,M),I(3,M,m,it*(.48+q*1.42),9689821,.32*(1-q),Et))}!Mt&&rt.kind==="radar"&&I(3,y,m,it*(.5+2*(gt*4%1)),8837861,.25*(1-gt*4%1),Et)}function Lt(k,gt,it,Mt,$){let{shot:Et,curve:rt}=k,at=Et.kind==="radar"||Et.kind==="computer",F=D;for(let R=0;R<3&&P<F;R++){let K=.085+(gt-.085-R*bo)*Nv;if(K<=.085)break;if(K>=.7)continue;let pt=Xi(K,Et),q=Et.underwater&&pt>=(rt.entry||0)&&pt<=(rt.exit??1),J=Et.underwater,xt=J?9887467:Mt;if(rt.getPoint(pt,y),D=F,I(1,y,null,it*(J?.72:1.05),xt,$?.29:J?.68:1.33),D=F-(2-R),!$&&P<D)if(J)rt.getPoint(pt-Math.min(pt,q?.054:at?.035:.029),M),I(6,y,M,it*(q?.22:.32),xt,.61);else{let Q=D;D=Math.min(Q,P+Math.ceil((Q-P)/(3-R))),ut(k,pt,it,!0,at),D=Q}}D=F}function ee(k,gt,it,Mt,$){if(gt<=0)return;let{shot:Et,curve:rt,i:at}=k;if(rt.getPoint(gt,y),Et.underwater&&gt>=(rt.entry||0)&&gt<=(rt.exit??1)){kt(k,gt,it,$);return}if(Et.underwater){rt.getPoint(Math.max(0,gt-.029),M),I(6,M,y,it*.24,13361384,.78),I(1,y,null,it*.96,12376558,$?.26:.65);return}if(Et.ram||Et.skipFlash){I(1,y,null,it*1.5,15002609,$?.27:.88);return}if(G(Et)){B(k,gt,it,$);return}if(Et.large&&Et.reentry){rt.getPoint(Math.max(0,gt-.008),p).sub(y).normalize();let q=Ie((gt-.25)*1.5);if(M.copy(y).addScaledVector(p,-it*.96),I(1,M,null,it*(1+3.4*q),16730140,q*($?.28:1.31)),$)return;z();for(let J of[-1,1])x.copy(M).addScaledVector(p,it*3.42).addScaledVector(v,J*it*.67),I(5,M,x,it*.42,16739121,q);return}if(Et.kind==="inertial"){I(1,y,null,it*2.82,16726093,$?.42:1.52),$||I(1,y,null,it*1.1,16766412,1);return}let R=Et.kind==="radar",K=Et.kind==="computer",pt=R||K;if(I(1,y,null,it*(pt?2.24:2.7),Mt,$?.27:1.48),!($||P>=D)){if(rc(Et)){rt.getPoint(Math.max(0,gt-.057),M),I(5,y,M,it*.68,11135999,1.38),Pt(k,gt,it,!1);return}if(ut(k,gt,it,!1,pt),!(!pt||P>=D)){if(R&&!Et.pendingImpact&&gt>.36){let q=(gt-.36)/.64;I(3,k.b,m,it*(1.26+6*(1-q)**2),16741719,.68*Math.sin(Math.PI*q),at)}for(let q of R?nc:ic){let J=(gt-q)/.16;if(!(J<-1e-8||J>1)){rt.getPoint(q,U),rt.getPoint(q+.03,p).sub(U),z();for(let xt of[-1,1])M.copy(U).addScaledVector(v,xt*it*(.55+Math.abs(J))),x.copy(M).addScaledVector(v,xt*it*1.6),I(0,M,x,it*.42,Mt,1.1*(1-Math.abs(J)))}}}}}function se(k,gt,it,Mt,$,Et,rt){let{b:at,i:F,shot:R}=k,K=1-gt,pt=sc(R)&&!Mt,q=!pt&&Xd(R.kind,Mt),J=$&&!R.blast&&(R.cue==="shatter"||R.cue==="equipment"),xt=Mt?7199487:$?q?5758207:16746011:13809311,Q=!R.timing||R.timing.mass&&(R.large||!rt)?1-Ie((gt-.09)/.31):e>6?1-Ie((gt-.021)/.069):1-Ie((gt-.034)/.117);if(Et){I(1,at,null,it*($?2:1.3),xt,.33*K);return}if(Mt){$&&I(1,at,null,it*(3+gt*4),9562879,Q*1.44),I(3,at,m,it*(.41+Math.sqrt(gt)*5.9),7782608,K*K*.75,F);return}if(J){k.curve.getPoint(.96,p).sub(at),p.y=0,p.lengthSq()<1e-4&&p.set(0,0,1),p.normalize(),v.crossVectors(p,m).normalize();for(let st=0;st<15&&P<D;st++){let tt=Ie(gt/(.24+.36*(st*31%17)/17)),_t=(3+5*(st%7)/7)*(.63*Wl(gt)+.37*tt)*it;M.copy(at).addScaledVector(p,-_t).addScaledVector(v,_t*.57*Math.cos(st*7)),M.y+=it*(.3+(1.5+1.2*Math.sin(st*11))*Wl(gt)-.29*tt*tt),x.copy(at).lerp(M,.24+.66*tt),I(5,x,M,it*(st%3?.22:.44),q?8646399:st%3?16762480:14021887,(1-tt)*1.3)}return}let ot=$&&!Mt&&R.kind==="inertial",vt=Wl(gt);if(ot&&R.large)for(let st=0;st<2&&P<D;st++){let tt=gt-st*.075;if(tt<0||tt>.85)continue;let _t=it*((1-Math.exp(-4.2*tt))*22+tt*4);I(3,at,m,_t,st?16764061:16743485,(1-tt/.85)**2*(st?.61:1.08),F+st),I(3,at,m,_t*.936,16772044,(1-tt/.85)**3*.42,F+st)}if($){let st=Ie(1-gt/.16);I(1,at,null,it*(5+7*vt+gt*2),xt,Q*(1.26+st*1.26))}if(R.blast||(I(3,at,m,it*($?vt*8+gt*4:.42+Math.sqrt(gt)*7.2),xt,$?.54*Ie(1-gt/.48)**2:.62*K*K,F),$&&I(3,at,w,it*(vt*5.6+gt*5.1),q?13565951:16766873,.48*Ie(1-gt/.36)**2,F+.38)),$){let st=Math.min(Math.ceil((ot?94:q?83:65)*t.density),Math.floor((D-P)*.65)),tt=it*(ot?R.large?1.59:1.34:1);qd(F,gt*1.058,q,Mt,st,(_t,Tt,St,Ot,jt,bt,Dt,$t,Ut)=>{M.set(at.x+_t*tt,at.y+Tt*tt,at.z+St*tt),x.set(at.x+Ot*tt,at.y+jt*tt,at.z+bt*tt),I(5,M,x,it*Dt*(ot?1.25:1),$t,Ut*(ot?1.22:1))})}if($&&!q&&!pt&&gt<.77){let st=it*(oc(R)?.74:ot?1.28:1);for(let tt=0;tt<8&&P<D;tt++){let _t=F*1.61+tt*2.39996,Tt=.5+.5*Math.sin(_t*4.9),St=(gt-tt%4*.023)/(.4+.29*Tt);if(St<=0||St>=1)continue;let Ot=1-Math.exp(-7*St),jt=st*Ot,bt=(1.15+2.9*Tt)*jt;M.set(at.x+bt*Math.cos(_t),at.y+jt*(.31+St*(3.2+4.6*Tt)),at.z+bt*Math.sin(_t));let Dt=(1-St*St)*(1-.38*St);I(2,M,null,st*(1.38+2.59*Ot+.92*St)*(1.16-.48*Tt),St>.56?14891788:tt%3?16733971:16756285,Dt*(tt%2?.67:.88),F+tt+St*.63)}}let X=Math.ceil(($?27:14)*t.density);for(let st=0;st<X&&P<D;st++){let tt=F*1.84+st*2.39996,_t=.5+.5*Math.sin(st*93.1+F),Tt=$,St=.32+.43*_t;if(Tt&&gt>=St)continue;let Ot=($?17.2:4.2)*(.41+.85*_t)*it,jt=($?8.1:3.4)*it*(.47+.55*Math.cos(st*4.14+F)),bt=Math.min(gt,Tt?.022+.034*_t:.018+.094*_t),Dt=(Tt?1.12:6.3)*it,$t=(Ut,oe)=>{let Ee=Ot*(ot?.93*(1-Math.exp(-4.6*oe))+.49*oe:Tt?oe*(1-.13*oe):oe*(1-.31*oe));Ut.set(at.x+Ee*Math.cos(tt),at.y+jt*oe-Dt*oe*oe,at.z+Ee*Math.sin(tt))};$t(M,gt),$t(x,Math.max(0,gt-bt)),I(0,M,x,it*(st%4?.37:.66),st%4?xt:q?14024703:16772564,Tt?1.37*(1-(gt/St)**2):K*1.63)}}function re(k,gt,it,Mt,$,Et=1/0,rt=0){P=0,dt.length=0,W.clear(),_.clear(),b.clear(),E.clear(),T.clear();let at=0,F=0,R=!1;for(let q of k)if(q.shot.timing?.mass){R=!0;break}if(R)for(let q of k){let J=q.time??gt;q.weight=J<.7?J<.18?6:2:J<.76?q.shot.hits||q.shot.blast?14:4:J<.9?3:J<1?1.5:.65,q.shot.featured&&(q.weight*=4),F+=q.weight}for(let q of k){if((q.time??gt)<.7){at++;continue}if(q.shot.pendingImpact)continue;let J=q.shot.timing?q:q.b,xt=T.get(J);(!xt||q.shot.hits>xt.shot.hits)&&T.set(J,q)}let K=(s-k.length)/Math.max(1,F),pt=Math.max(1,Math.floor(s/Math.max(1,at+T.size)));for(let q of k){if(P>=s||!i)break;let{shot:J,a:xt,b:Q,time:ot=gt}=q;if(ot<.04||ot>=1&&(!Number.isFinite(Et)||$))continue;let vt=R?Math.max(1,1+Math.floor(K*q.weight)):pt,X=Ie((ot-.7)/.3),st=ot<.7?Xi(ot,J):1,tt=ot<.7?J.underwater&&xt.y<=0:Q.y<0||J.underwater&&Q.y===0,_t=q.overlap??1,Tt=ot>=.7&&tt?.41:1;A=Tt*_t;let St=rc(J),Ot=ot<.7&&oc(J),jt=tt?3464447:sc(J)?16732693:St?5885951:J.large?16736807:Dv[J.kind]??16749101,bt=J.timing?.mass&&!J.large&&!J.featured,Dt=J.timing?.mass?it*(bt?1.24*(1-.28*rt)*(.7+.3*_t):1.49):it*(J.timing?e<=6?1.4:1.08:(J.large?1.49:1.24)*(k.length<=6?1.3:1)),$t=Q,Ut=J.hits>0||!!J.blast,oe=P;D=Math.min(s,oe+vt);let Ee=Ot?E:St?b:G(J)?W:_;if(!$&&ot<.64&&!J.skipFlash&&J.kind!=="ray"&&(J.timing||!Ee.has(xt))&&Mt(xt,9*Dt)){Ee.add(xt);let ze=D;Ot?(D=st===0?ze:ze-3,yt(q,ot,Dt,jt,tt)):G(J)?(D=st===0?ze:Math.min(ze-1,oe+Math.floor(vt*.55)),Z(q,ot,Dt)):(D=oe+Math.floor(vt*.18),(!J.timing||J.timing.mass||J.slot===0&&J.kind==="lobbed")&&Bt(q,ot,Dt,tt),D=st===0?ze:Math.min(ze-1,oe+Math.floor(vt*.44)),Rt(q,ot,Dt*(J.timing&&!J.timing.mass?J.slot>0?.56:.87:1),jt,tt)),D=ze}if(ot<.7){J.kind==="ray"?Ct(q,ot,Dt,jt,$):Ot?Lt(q,ot,Dt,jt,$):ee(q,st,Dt,jt,$);continue}if(!$&&!J.skipFlash&&!J.pendingImpact&&!J.ram&&!J.underwater&&J.kind==="ray"&&ot<.794&&Mt($t,12*Dt)){let ze=(ot-.7)*1.058/.3;ze<.328&&dt.push(q,ze,Dt,A*(J.timing&&e>6?J.timing.mass?1-rt*.5:.48:1))}let Sn=J.timing?q:$t;if(T.get(Sn)!==q||!Mt($t,(J.large?25:12)*Dt))continue;T.delete(Sn),J.timing&&e>6&&(A*=J.timing.mass?1-rt*.5:.48);let Ln=J.timing?(ot-.7)*1.058/.3:X*1.058+(ot>=1?Et:0);if(!$&&!tt&&!J.skipFlash&&!J.ram&&!J.underwater&&(!J.timing?.mass||J.featured)&&Ln<.38&&vt>=48&&(J.kind==="radar"||J.kind==="computer")){let ze=D;D=Math.min(ze,P+Math.min(24,Math.floor(vt*.16))),ft(q,1,Dt,oc(J),Ln/.38),D=ze}if(!$&&Math.abs(Q.y)<.01&&(!Ut||tt)&&q.seaContact!==!1){A=_t*(1-rt*.38),L(Q,Ln,Dt*(J.timing?.mass?1:.78),q.i,tt&&Ut,1-rt*.7);continue}if(Tp(J,tt,$))O(q,Ln,Dt);else{if(D=Math.min(s,oe+(R&&ot>=1?vt:Math.floor(vt*.24))),$||lt(q,Ln,Dt*.8),J.timing?.mass?A=Tt*_t*(1-rt*.66*Ie((X-.065)/.32)):J.timing&&e>6&&(A=1-.66*Ie((X-.065)/.32)),ot>=1)continue;D=Math.min(s,oe+vt),se(q,X,Dt,tt,Ut,$,rt)}if(!$&&!tt&&!J.skipFlash&&!J.ram&&!J.underwater&&(!J.timing?.mass||J.featured)&&Ln<.18&&vt>=64&&P<D&&St){let ze=D;D=Math.min(ze,P+Math.min(10,Math.floor(vt*.1))),Pt(q,1+Ln/.44,Dt,!1),D=ze}}D=r;for(let q=0;q<dt.length&&P<D;q+=4)wt(dt[q],dt[q+1],dt[q+2],dt[q+3]);if(dt.length=0,o.instanceCount=P,g.visible=P>0,P)for(let q of[l,c,h,f])q.clearUpdateRanges(),q.addUpdateRange(0,P*q.itemSize),q.needsUpdate=!0}return{paint:re,get count(){return P}}}function Ip(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",h=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",f=Math.floor(a.x/i),u=Math.floor(a.z/i),d;for(let g=f-1;g<=f+1&&!d;g++)for(let S=u-1;S<=u+1&&!d;S++){let m=e.get(h+g+","+S);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(h+f+","+u,r)}}function Lp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function Dp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function Np(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,v)=>{let M=new Rn({transparent:!0,depthTest:!1,depthWrite:!1,side:Fe,blending:Yr}),x=new pi(p,M,r);return x.count=0,x.instanceMatrix.setUsage(Fn),x.frustumCulled=!1,x.renderOrder=v,n.add(x),x},a=o(new Or(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Ws(1,20,12),9),c=o(new Ws(1,12,8),11),h=new fe,f=new rn,u=[5696255,2528767,11270911].map(p=>new zt(p)),d=[16764800,16751680,16772522].map(p=>new zt(p)),g=(p,v,M,x,y)=>{p.setMatrixAt(v,h.makeScale(x,x,x).setPosition(M)),p.setColorAt(v,y)},S=s.some(p=>p.shot.timing?.mass),m=new zt;return(p,v,M,x=!1)=>{let y=1-p;a.material.opacity=y**.55,l.material.opacity=.19*y,c.material.opacity=Math.max(0,1-p*2.7),S&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,_=p;if(!x&&(S||p>0&&p<1))for(let{shot:b,b:E}of s){let T=S&&b.timing?(M-b.timing.arrival)/1058:_;if(b.pendingImpact||!(T>0&&T<1))continue;let C=b.blast.radius*Math.sqrt(Math.min(1,T*1.35)),P=Math.max(e*.012,b.blast.radius*.26)*(1+T);if(v&&!v.intersectsSphere(f.set(E,Math.max(C,P))))continue;let D=b.underwater||b.blast.center.z<0?u:d;if(S){let A=1-T;g(a,w,E,C,m.copy(D[0]).multiplyScalar(A**.55)),g(l,w,E,C,m.copy(D[1]).multiplyScalar(.19*A));let L=Math.max(0,1-T*2.7);g(c,w,E,L?P:0,m.copy(D[2]).multiplyScalar(L))}else g(a,w,E,C,D[0]),g(l,w,E,C,D[1]),g(c,w,E,P,D[2]);if(++w===r)break}for(let b of[a,l,c])b.count=w,b.visible=w>0&&b.material.opacity>0,b.visible&&(b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}function Up({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,grid:h,strength:f=.7,profile:u=si.standard}){let d=i.dataset?.directed==="1",g=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),S=new Set(o.filter(et=>et.symbol?.shadow||["shadow","classified"].includes(et.observationLevel)).map(et=>et.id)),m=new Map(o.map(et=>[et.id,new V(et.x,et.z,et.y)])),p=new Cn().setFromPoints([...m.values()]),v=({x:et,y:Vt,z:Ht})=>new V(et,Ht,Vt);for(let{blast:et}of a)if(et){let Vt=v(et.center);p.expandByPoint(Vt.clone().addScalar(et.radius)),p.expandByPoint(Vt.clone().subScalar(et.radius))}let M=Math.max(6,p.getSize(new V).length()),x=new Gn;n.add(x);let y=[],w=[],_=[],b=[],E=new Map;function T(et,Vt,Ht){y.push(et.x,et.y,et.z,Vt.x,Vt.y,Vt.z),w.push(Ht.r,Ht.g,Ht.b,Ht.r,Ht.g,Ht.b)}let C=o.some(et=>et.form&&!et.projectileState&&et.beforeLayout&&JSON.stringify(et.form.layout)!==JSON.stringify(et.beforeLayout)),P=C?o.map(et=>et.form&&!et.projectileState&&et.beforeLayout?{...et,form:{...et.form,layout:et.beforeLayout}}:et):o,D=0,A=!0,L=0,O=1/0,I=$l(x,[]),H=Ql(x,u.puffs),U=o.length>50,z=M*(U?.0085:.013),G=a.some(et=>et.timing?.mass),W=new Map,Z=Lp(),B=1,j=1,nt=0;o.forEach(et=>{let Vt=m.get(et.id),Ht=!et.symbol?.shadow&&!["shadow","classified"].includes(et.observationLevel),Gt=et.surface??0;if(!d&&Ht&&!et.projectileState&&Vt.y!==Gt){let ie=new V(Vt.x,Gt,Vt.z);T(Vt,ie,new zt(8302525)),p.expandByPoint(ie)}let ne={p:Vt.clone(),origin:Vt,u:et,known:Ht,visible:!1,index:_.length,priority:0};d&&Ht&&(ne.flight=Sp(et,Vt,z,h?.surfaceAt)),_.push(ne),W.set(et.id,ne)});function ft(et){if(d&&h?.waterAt)return h.waterAt(et.x,et.z);if(!h?.length||!h[0]?.length)return!0;let Vt=(ie,Te,Re)=>{let ae=Re(0)<=Re(Te)?1:-1,Ne=0,He=Te;for(;He-Ne>1;){let xn=Ne+He>>1;ae*Re(xn)<ae*ie?Ne=xn:He=xn}return Math.abs(Re(Ne)-ie)<Math.abs(Re(He)-ie)?Ne:He},Ht=Vt(et.z,h.length-1,ie=>h[ie][0].y),Gt=Vt(et.x,h[Ht].length-1,ie=>h[Ht][ie].x),ne=h[Ht][Gt];return ne.z<=0&&ne.kind!=="land"}let ut=new Map,Pt=new Map,Zt=()=>d&&i.dataset.chartLocked!=="1"&&(!g?.matches||i.dataset.allowFx==="1"),yt=a.map((et,Vt)=>{let Ht=m.get(et.actorId),Gt=et.blast?v(et.blast.center):m.get(et.targetId);if(et.blast&&!et.reentry){let Xt=new zt(16763761),Jt=M*.018;for(let ye of[new V(Jt,0,0),new V(0,Jt,0),new V(0,0,Jt)])T(Gt.clone().sub(ye),Gt.clone().add(ye),Xt)}if(S.has(et.actorId)&&(et={...et,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),et.kind==="computer"&&W.get(et.actorId)?.u.branch==="air"){let Xt=-(Pt.get(et.actorId)??-1);Pt.set(et.actorId,Xt),et={...et,airLaunch:!0,releaseSide:Xt}}S.has(et.targetId)&&!et.blast&&(et={...et,pendingImpact:!0});let ne=W.get(et.targetId)?.u,Te=ne?.branch==="navy"&&!ne.projectileState&&ne.navalKind!=="land"&&ne.navalKind!=="air"&&Math.abs(Gt.y)<.01;if(!et.hits&&!et.blast&&!et.ram&&!et.pendingImpact&&Te){let Xt=Number.isFinite(et.spread)?et:Gt;if(!ut.has(Xt)){let Jt=new V(Ht.z-Gt.z,0,Gt.x-Ht.x);Jt.lengthSq()||(Jt.x=1),ut.set(Xt,Gt.clone().addScaledVector(Jt.normalize(),M*(Number.isFinite(et.spread)?.095*et.spread:.079)))}Gt=ut.get(Xt),Te=ft(Gt)}else if(Te&&et.underwater&&et.hits&&!et.blast&&!et.pendingImpact){let Xt=(ne.heading||0)*Math.PI/180,Jt=new V(Ht.x-Gt.x,0,Ht.z-Gt.z).normalize(),ye=Jt.x*Math.cos(Xt)+Jt.z*Math.sin(Xt),N=Math.min(z*2.65,z*.67/Math.max(.01,Math.abs(ye)),Gt.distanceTo(Ht)*.36);Gt=Gt.clone().addScaledVector(Jt,N)}let Re=au(Ht,Gt,et),ae=new Cn,Ne=new V;for(let Xt=0;Xt<=u.segments;Xt++)Re.getPoint(Xt/u.segments,Ne),ae.expandByPoint(Ne),b.push(Ne.x,Ne.y,Ne.z);p.union(ae);let He={curve:Re,shot:et,a:Ht,b:Gt,i:Vt,seaContact:Te,box:ae.expandByScalar(M*.1)},xn=W.get(et.actorId)?.flight,ri=!et.blast&&W.get(et.targetId)?.flight;if((xn||ri)&&et.timing){let Xt=xn?xn(et.timing.start,Ht.clone()):Ht,Jt=ri?ri(et.timing.arrival,Gt.clone()):Gt,ye=et.kind==="ray",N=ye?{getPoint:(Y,mt=new V)=>mt.lerpVectors(Xt,Jt,Y)}:au(Xt,Jt,et);He.poses={fixed:{a:Ht,b:Gt,curve:Re},mobile:{a:Xt,b:Jt,curve:N},launch:xn,receive:ri,beam:ye},He.box.expandByScalar(Math.min(2,z*2.5))}return et.large&&(et.pendingImpact||et.reentry)&&E.set(et.reentry?et.actorId:et.targetId,He),He});for(let et of _)et.known&&et.u.projectileState&&(et.leg=E.get(et.u.id));G&&Ip(yt,z);let Rt=new Map;for(let{shot:et}of yt)et.timing&&et.hits>0&&!et.pendingImpact&&Rt.set(et.targetId,Math.max(Rt.get(et.targetId)??0,et.timing.arrival));for(let{shot:et}of yt)!et.timing&&et.hits>0&&Rt.has(et.targetId)&&Rt.set(et.targetId,Math.max(Rt.get(et.targetId),1242));let Bt=new Map;if(G){for(let et of o)Number.isFinite(et.replayHitMs)&&Rt.set(et.id,et.replayHitMs);for(let{shot:et}of yt)if(et.timing?.mass&&!et.skipFlash){let{start:Vt,arrival:Ht}=et.timing,Gt=et.kind==="ray"?Vt+(Mi-.085)*(Ht-Vt)/.615:Vt;Bt.set(et.actorId,Math.max(Bt.get(et.actorId)??0,Gt))}for(let et of o)["sunk","destroyed","rebuilding"].includes(et.status)&&Bt.has(et.id)&&Rt.set(et.id,Math.max(Rt.get(et.id)??1242,Bt.get(et.id)))}let lt=Np(x,yt,M,u.waves);function At(et,Vt){let Ht=new Se;return Ht.setAttribute("position",new ce(et,3)),Ht.setAttribute("color",new ce(Vt,3)),Ht}let Ct=new Pi(At(y,w),new mi({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));Ct.renderOrder=5,x.add(Ct);let dt=Math.min(1,Math.max(0,f))/.7,wt=Pp(x,u,yt.length,dt),kt=p.getCenter(new V),Lt=p.getBoundingSphere(new rn).radius,ee=yt.length===1&&E.size===1?_.find(et=>et.leg):null,se=new V,re=new V,k=!1;function gt(){k=!1}e.addEventListener?.("start",gt);function it(){if(!ee||!k||d||g?.matches)return;let{curve:et,shot:Vt}=ee.leg,Ht=Xi(L,Vt);et.getPoint(Ht,re);let Gt=Vt.reentry?1-Ht*Ht:Ht*(2-Ht),ne=Gt*Gt*(3-2*Gt);re.y+=M*(Vt.reentry?-.082*Math.sin(Math.PI*Ht):.105*(1-Gt));let ie=M*((Vt.reentry?1.26:.91)*(1-ne)+.51*ne);e.target.copy(re),t.position.copy(re).addScaledVector(se,ie/Math.min(1,t.aspect)),t.lookAt(re)}function Mt(){$=null,Ct.material.opacity=.34;let et=new V(.5,.65,1).normalize();if(o.length===2){let ae=_[1].origin.clone().sub(_[0].origin);ae.y=0,ae.lengthSq()>.01&&(ae.normalize(),et.set(-ae.z,0,ae.x),et.z<0&&et.negate(),et.addScaledVector(ae,-.32),et.y=.61,et.normalize())}let Vt=new V().crossVectors(t.up,et).normalize(),Ht=new V().crossVectors(et,Vt),Gt=Math.tan(t.fov*Math.PI/360),ne=new V,ie=Math.max(1.2,M*(o.length===2?.151:.105)),Te=Math.max(6,Lt*1.26);function Re(ae,Ne,He){ne.set(ae,Ne,He).sub(kt),Te=Math.max(Te,ne.dot(et)+Math.max((Math.abs(ne.dot(Vt))+ie)/(.89*Gt*t.aspect),(Math.abs(ne.dot(Ht))+ie)/(.85*Gt)))}for(let ae=0;ae<y.length;ae+=3)Re(y[ae],y[ae+1],y[ae+2]);for(let ae=0;ae<b.length;ae+=3)Re(b[ae],b[ae+1],b[ae+2]);for(let{origin:ae}of _)Re(ae.x,ae.y,ae.z);if(a.some(ae=>ae.blast)&&(Te=Math.max(Te,1.12*Lt/Math.sin(Math.atan(Gt*Math.min(1,t.aspect))))),B=Te,e.target.copy(kt),t.position.copy(kt).addScaledVector(et,Te),e.minDistance=.8,e.maxDistance=Math.max(Te*5,200),t.far=Math.max(1e4,Te*12),t.updateProjectionMatrix(),ee){k=!0;let{a:ae,b:Ne}=ee.leg;se.set(ae.z-Ne.z,0,Ne.x-ae.x),se.z<0&&se.negate(),se.lengthSq()||(se.z=1),se.normalize(),se.y=.88,se.normalize(),it()}e.update(),r()}let $=null;function Et(et){let Vt=_.find(Ne=>Ne.u.id===et);if(!Vt?.known||!Vt.u.form?.layout?.plan)return;let{p:Ht,u:Gt}=Vt;gt(),$=et,Ct.material.opacity=.06;let ne=z*Math.max(1,Gt.form.length),ie=2.1-(Gt.heading||0)*Math.PI/180,Te=new V(Math.sin(ie),.68,Math.cos(ie)).normalize(),Re=Vt.leg?Vt.leg.shot.reentry?66:23:Gt.branch==="army"?4.9:3.65,ae=Math.max(1.2,ne*Re/Math.min(1,t.aspect*.73));e.target.copy(Ht),Gt.branch!=="air"&&(e.target.y+=z*.34),t.position.copy(e.target).addScaledVector(Te,ae),e.update(),r()}Mt();let rt=new V,at=new V,F=0,R=new fe,K=new fe,pt=new rn,q=new yn,J=new V,xt=[],Q,ot,vt=[],X={point:new V,tile(et){return J.copy(et).applyMatrix4(K),Math.floor((1+J.x)*Q/112)+4096*Math.floor((1-J.y)*ot/112)}},st;function tt(et,Vt){return q.intersectsSphere(pt.set(et,Vt))}let _t=[];if(G&&C)for(let[et,Vt]of o.entries()){if(!Vt.beforeLayout||!Vt.form||JSON.stringify(Vt.form.layout)===JSON.stringify(Vt.beforeLayout))continue;let Ht=Vt.branch==="air"?Bt.get(Vt.id)??568:Rt.get(Vt.id)??1242;_t.push({i:et,at:Ht})}let Tt=_t.length?P.slice():null,St=o.map((et,Vt)=>({i:Vt,extent:0,source:null,lod:"far",next:"far"})),Ot=[],jt=new Array(o.length),bt=U?Math.min(u.detail,s?.software?7:u.name==="high"?48:26):u.detail,Dt=U?Math.min(u.medium,s?.software?42:u.medium):u.medium;function $t(){let et=Tt??(D===2?o:P);Ot.length=0;let Vt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,Ht=!1;for(let ie=0;ie<et.length;ie++){let Te=et[ie],Re=!G&&D===1&&Te.branch==="air"?o[ie]:Te,ae=St[ie];if(ae.next="far",ae.source!==Re&&(ae.source=Re,Ht=!0,jt[ie]={...Re,lod:"far"}),!Re.form||Re.symbol?.shadow)continue;let Ne=_[ie].p,He=z*Math.max(1,Re.form.length??1);tt(Ne,He*3)&&(J.copy(Ne).applyMatrix4(t.matrixWorldInverse),ae.extent=2.8*He*Vt/Math.max(.1,-J.z),ae.extent>=u.midPx&&Ot.push(ae))}Ot.sort((ie,Te)=>Te.extent-ie.extent);let Gt=0,ne=0;for(let ie of Ot){let Te=ie.source.form.kind==="city";if(Gt<bt&&ie.extent>=u.nearPx*(U?1.92:1)&&(!Te||u.shadow===2)?(ie.next="near",Gt++):ne<Dt&&(!Te||u.shadow>0)&&(ie.next="medium",ne++),Gt>=bt&&ne>=Dt)break}A=!1;for(let ie of St)ie.next!==ie.lod&&(ie.lod=ie.next,Ht=!0),jt[ie.i].lod=ie.lod,_[ie.i].far=ie.lod==="far";Ht&&I.configure(jt,u.shadow,o)}function Ut(et,Vt,Ht){let Gt=W.get(et);if(!Gt?.flight||!Zt())return;let ne=Gt.u.status==="destroyed"?Rt.get(et)??1242:1/0;return Gt.flight(Math.min(Ht,ne),Vt)}function oe(et,Vt,Ht){let Gt=et.poses;if(!Gt)return;let ne=Ht?Gt.mobile:Gt.fixed;if(et.a=ne.a,et.b=ne.b,et.curve=ne.curve,Ht&&Gt.beam){let ie=Math.min(Vt,et.shot.timing.arrival);Gt.launch&&Gt.launch(ie,et.a),Gt.receive&&Gt.receive(ie,et.b)}}function Ee(et,Vt=!0,Ht=1/0){L=et,O=Ht,nt=wp(et,Ht);let Gt=Zt();j=t.position.distanceTo(e.target)/B;for(let Xt of _)Xt.priority=Xt.u.id===$?100:0;for(let Xt of _)if(Xt.leg){Xt.leg.poses&&oe(Xt.leg,nt,Gt);let{curve:Jt,shot:ye}=Xt.leg,N=ye.timing?tc(nt,ye):et,Y=Xi(N,ye);Xt.legTime=N,Xt.hidden=ye.reentry?N>=.7:Y<=0,Jt.getPoint(Y,rt),$===Xt.u.id&&(at.subVectors(rt,Xt.p),t.position.add(at),e.target.add(at)),Xt.p.copy(rt),Jt.getPoint(Math.min(1,Y+.002),at).sub(Jt.getPoint(Math.max(0,Y-.002),rt)),Xt.pitch=Math.atan2(at.y,Math.hypot(at.x,at.z))}it(),t.updateMatrixWorld();let ne=R;K.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ne.equals(K)||(A=!0,ne.copy(K)),q.setFromProjectionMatrix(K);let ie=!!g?.matches&&i.dataset?.allowFx!=="1",Te=Math.max(0,(et-.7)/.3);lt(ie||!dt?0:Te,q,nt,ie||!dt);let Re=Math.min(1,Te/.91),ae=et>=.7?2:et>=.32?1:0;if(G)for(let{i:Xt,at:Jt}of _t){let ye=nt>=Jt?o[Xt]:P[Xt];Tt[Xt]!==ye&&(Tt[Xt]=ye,A=!0)}else C&&D!==ae&&(D=ae,A=!0);A&&$t(),I.begin(G?1:1-Re*Re*(3-2*Re)),H.begin(u.density);let Ne=0;for(let[Xt,Jt]of _.entries()){let{p:ye,origin:N,u:Y,known:mt}=Jt;if(Jt.hidden){Jt.visible=!1;continue}Jt.leg||ye.copy(N);let ct=Rt.get(Y.id),ht=ct===void 0?et<.7:nt<ct,Nt=ct===void 0?Re:Math.min(1,Math.max(0,(nt-ct)/963)),Wt=Nt*Nt*(3-2*Nt),Ft=mt?ht?Y.beforeStatus:Y.status:void 0,qt=mt&&(ht?Y.beforeFire:Y.fire),Qt=z*(d?Y.branch==="air"?.64:Y.branch==="army"?.74:1:1),he=0,pe=!1,Kt=Ft==="sunk"&&Y.navalKind==="air",ge=0;if(Gt&&Jt.flight){let be=Y.status==="destroyed"?Math.min(nt,ct??1242):nt;Jt.flight(be,ye,Jt),he=Jt.pitch,ge=Jt.bank}if(Jt.leg)he=Jt.pitch,Qt*=1.46;else if(Ft==="destroyed"&&Y.projectileState){Jt.visible=!1;continue}else if(Ft==="destroyed"&&Y.branch!=="air"||Ft==="rebuilding")Qt*=1-Wt,pe=Nt>=1,pe&&(Qt=z);else if(Ft==="sunk"&&Y.navalKind==="land")pe=!0;else if(Ft==="sunk"&&!Kt)pe=Nt>=1||Y.beforeStatus==="sunk",pe||(ye.y-=Wt*z*5,Qt*=1-Wt*.35,he=-.9*Wt);else if(Kt||Ft==="destroyed"&&Y.branch==="air"){let be=Gt&&Jt.flight,we=be?Jt.hit??=ye.clone():N;if(be&&Jt.hitSurface===void 0){let Le=h?.surfaceAt?.(we.x,we.z);Jt.hitSurface=Number.isFinite(Le)?Le:Y.surface??0}let Qe=be?Jt.hitSurface:Y.surface??0;ge*=1-Wt;let te=(Le,ve)=>{Le.copy(we),Le.y+=(Qe-we.y)*ve*ve};if(te(ye,Nt),he=-1.25*Nt,tt(ye,z*12))for(let Le=1;Le<=10;Le++){let ve=Nt-Le*.054;if(ve<0)break;te(rt,ve),H.puff(rt.x,rt.y,rt.z,z*(.34+Le*.055)*(1-(G?Nt:Te)),Le%2?3422528:5329753)}Nt>=1&&(pe=!0,he=0)}else if(ye.y>=0&&tt(ye,z*12)){let be=Number.isFinite(nt)?nt*.001:et*6,we=Jt.far?Math.floor(be*u.farHz)/u.farHz:be;H.damage(ye,z*(U?.44:1),we,Ft==="heavy",qt,Y.branch==="air"?Y.heading??0:null)}if(d&&pe){Jt.visible=!1;continue}if(Jt.visible=tt(ye,z*3*Math.max(1,Y.form?.length??1)),!Jt.visible||((!pe||Ne++<u.wrecks)&&I.set(Xt,ye,Qt,he,pe,ge),d))continue;let Ve=Kt||Y.branch==="air"?"\u589C\u843D":Ft==="sunk"&&Y.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";Jt.caption=!Jt.leg||Jt.legTime>=.7||Jt.legTime<.085||$===Y.id,Jt.text=mt?Y.name+"  \xB7  "+(pe?Ve:ye.y===N.y?Y.level:(ye.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(ye.y).toFixed(1)):Y.name}I.finish(),I.animate(Number.isFinite(nt)?nt*.001:et*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(I.models)&&(s.domElement.dataset.fieldModels=I.models),xt.length=0;function He(Xt,Jt){let ye=W.get(Xt);ye?.known&&Jt>ye.priority&&(ye.priority=Jt)}let xn=G&&$===null&&j>.56,ri=xn?Math.min(1,(j-.56)/.34):0;for(let Xt of yt){if(!q.intersectsBox(Xt.box))continue;let Jt=Xt.time=Xt.shot.timing?tc(nt,Xt.shot):L;Jt<.04||Jt>=1&&(ie||!Number.isFinite(Ht))||(Xt.poses&&oe(Xt,nt,Gt),!(Jt>=.7&&(Xt.shot.pendingImpact||!tt(Xt.b,M*(Xt.shot.large?.68:.18))))&&(Jt>1.57||(Jt<.7&&(Xt.progress=Xi(Jt,Xt.shot)),!(Jt<.7&&Xt.shot.kind!=="ray"&&!tt(Xt.curve.getPoint(Xt.progress,rt),M*.23)&&(Jt>=.47||!tt(Xt.a,M*.13)))&&(Jt<.7&&!Xt.shot.skipFlash&&He(Xt.shot.actorId,Jt<.3?5:2),!Xt.shot.pendingImpact&&Jt>=.38&&Jt<.88&&He(Xt.shot.targetId,Jt<.7?3:Xt.shot.hits?8:4),!(!Xt.shot.featured&&xn&&Jt>=.7&&Xt.sharedImpact&&tt(Xt.sharedImpact.b,0))&&xt.push(Xt)))))}if(G&&(Q=i.clientWidth,ot=i.clientHeight,Z(xt,X,ri)),wt.paint(xt,et,z*(U?.43:1),tt,ie,Ht,ri),F=Rp(et,xt,dt,ie,tt),l){let Xt=0;if(!ie&&dt)for(let{a:Jt,b:ye,shot:N,time:Y}of xt){let mt=Y<.7,ct=mt?N.kind==="ray"?Math.max(0,1-Math.abs(Y-Mi)*12):Math.max(0,1-Math.max(0,Y-.08)/.14):Math.max(0,1-(Y-.7)/(N.timing?.045:.13));if(!ct||mt&&N.reentry)continue;let ht=mt?Jt:ye;if(N.underwater||Math.abs(ht.y)>.02||!tt(ht,z*10)||(mt?N.skipFlash:!N.hits&&!N.blast||N.pendingImpact))continue;let Nt=!1;for(let Wt=0;Wt<Xt;Wt++)if(l[Wt].x===ht.x&&l[Wt].y===ht.z){l[Wt].w=Math.max(l[Wt].w,ct*dt),Nt=!0;break}if(!Nt&&(l[Xt++].set(ht.x,ht.z,z*(mt?9:13),ct*dt),Xt>=l.length))break}for(;Xt<l.length;Xt++)l[Xt].w=0}H.finish(),Vt&&r()}function Sn(){let et=i.clientWidth,Vt=i.clientHeight;st??=Nl(i,!0);let Ht=Dp(_.length,u.labels,et,Vt,j);st.start(et,Vt,c,{x:e.target.x,y:e.target.z},Ht),vt.length=0;for(let ne of _)!ne.visible||!ne.caption||(rt.copy(ne.p).project(t),!(Math.abs(rt.x)>1||Math.abs(rt.y)>1||Math.abs(rt.z)>1)&&(ne.px=(1+rt.x)*et/2,ne.py=(1-rt.y)*Vt/2,ne.rank=ne.priority*2+1-rt.z,vt.push(ne)));(_.length>18||$!==null)&&vt.sort((ne,ie)=>ie.rank-ne.rank||ne.index-ie.index);let Gt=_.length<=8?Math.min(71,Vt*.125):24;for(let ne of vt){let ie=_.length>18&&j>.68&&ne.priority<8?ne.u.name:ne.text;st.caption(ne.px,ne.py,ie,ne.known?ne.u.side:"unknown",Gt,$===ne.u.id)}st.finish()}function Ln(){Ee(L,!1,O)}function ze(et){let Vt=G&&Number.isFinite(nt)&&nt>2300?1+(nt-2300)*.3/1058:L,Ht=s?.domElement;return G&&s?.software&&Ht?.style?(lu(t,Vt,F,()=>{let Gt=t.projectionMatrix.elements,ne=F?-Gt[8]*i.clientWidth*.5+"px "+Gt[9]*i.clientHeight*.5+"px":"";Ht.style.translate!==ne&&(Ht.style.translate=ne)}),et()):lu(t,Vt,F,et)}function lc(et,Vt){let Ht=W.get(et);return Ht?.visible&&Vt.copy(Ht.p)}function So(et,Vt,Ht=nt){let Gt=yt[et];if(!Gt||!Number.isFinite(Ht))return;Gt.poses&&oe(Gt,Ht,Zt());let ne=Gt.shot.timing?tc(Ht,Gt.shot):L;return Gt.curve.getPoint(Xi(ne,Gt.shot),Vt)}return{paint:Ee,names:Sn,home:Mt,inspect:Et,refresh:Ln,draw:ze,modelPosition:lc,airPosition:Ut,trackShot:So,modelScale:z,lighting:I.lighting,dispose(){e.removeEventListener?.("start",gt),H.dispose(),I.dispose(),e.dispose(),st?.dispose(),x.traverse(et=>{et.geometry?.dispose(),et.material?.dispose(),et.isInstancedMesh&&et.dispose()}),n.remove(x)}}}var cu=new WeakMap;function Fp(n,t,e,i,s,r){let o=n&&cu.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(cu.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(cu.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var ac=40,ys=236,Op=22,Uv=.055,Fv=n=>Math.max(0,Math.min(n,1));function Ov(n){return n=Fv(n),n*n*(3-2*n)}function Bv(n){let t=Ov(n),e=ys*Math.pow(Op/ys,t);return{x:ac*(1-e/ys)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Bp(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function kp(){let n=[],t=[],e=new zt;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,h){i(o,a,l,h),i(o,l,c,h)}function r(){let o=new Se;return o.setAttribute("position",new ce(n,3)),o.setAttribute("color",new ce(t,3)),new Oe(o,new Rn({vertexColors:!0,side:Fe}))}return{tri:i,quad:s,mesh:r}}function kv(n){let t=kp(),e=Bp(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=ys-r,a=ac*(o/ys)+Math.sin(2*Math.PI*Math.log(r/ys)/Math.log(Op/ys))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),h=.04+(.06+.095*e())*l,f=e(),u=f<.37?8885164:f<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let S=0;S<7;S++){let m=S*2*Math.PI/7,p=l*(.56+.44*e()),v=p*Math.cos(m);d.push([c+v,h+g*v,r+p*Math.sin(m)*.68])}for(let S=0;S<7;S++){let m=d[S],p=d[(S+1)%7],v=[m[0],0,m[2]],M=[p[0],0,p[2]];t.tri([c,h,r],m,p,u),t.quad(m,p,M,v,i[S%3]);let x=[v[0]-.14,0,v[2]+h*.81];t.quad(v,M,[M[0]-.14,0,M[2]+h*.81],x,2568521),S<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function zv(){let n=kp(),t=2371652,e=1186861,i=6186877,s=Bp(1401);function r(c,h,f,u=8,d=t){for(let g=0;g<u;g++){let S=(g-.5)*Math.PI*2/u,m=(g+.5)*Math.PI*2/u,p=[h*Math.cos(S),c,h*Math.sin(S)],v=[h*Math.cos(m),c,h*Math.sin(m)],M=[p[0],c+f,p[2]],x=[v[0],c+f,v[2]];n.quad(p,v,x,M,g%3===0?i:g%3===1?d:e),n.tri([0,c+f,0],M,x,10265523)}}function o(c,h,f,u=t){let d=new V(...c),g=new V(...h),S=g.clone().sub(d).normalize(),p=(Math.abs(S.y)>.95?new V(1,0,0):new V(0,1,0)).cross(S).normalize().multiplyScalar(f),v=S.cross(p).normalize().multiplyScalar(f),M=p;for(let x of[v,p.clone().negate(),v.clone().negate(),p])n.quad(d.clone().add(M).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(M).toArray(),u),M=x}function a(c,h,f,u,d){for(let g=0;g<d;g++){let S=(m,p)=>{let v=Math.PI*(.5+m)/2,M=(g+p)/d,x=f+(u-f)*M;return[Math.cos(v)*x,c+M*h,Math.sin(v)*x]};for(let m=0;m<4;m++){let p=S(m,0),v=S(m+1,0);o(p,S(m,1),.076,m<2?e:t),o(p,v,.044),o(p,S(m+1,1),.03),o(v,S(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let h=c*2*Math.PI/17,f=Math.cos(h),u=Math.sin(h);o([1.32*f,5.32,1.32*u],[1.32*f,5.42,1.32*u],.061,s()<.77?16765850:e),o([1.78*f,4.7,1.78*u],[1.78*f,4.99,1.78*u],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let h=11.53-c*.49,f=.38+c*.19;o([-f,h,0],[f,h,0],.034);for(let u of[-1,1])o([u*f,h,0],[u*f,h+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,h,f,u]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,S)=>{let m=g*Math.PI/7,p=f*S*Math.cos(m),v=f*S*Math.sin(m),M=f*S*S*.35;return[c+u*(.71*M-.47*p-.51*v),h+.5*M+.86*p,.31+.5*M-.32*p+.79*v]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+u*f*.81,h+f*.58,.31+f*.56],.015);o([0,h-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=ac,l}function Vv(n){let t=new qn(1500,1500);t.rotateX(-Math.PI/2);let e=new Ye({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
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
    }`}),i=new Oe(t,e);return i.position.y=-Uv,i}function Gv(n="standard",t=!1){let e=ql({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new nn(47,16/9,.09,850),r=new Qi,o={value:0},a=n==="low"||e.software,l=kv(a?280:n==="high"?720:510),c=zv();r.add(l,c),e.software||r.add(Vv(o));let h=e.software?null:e.getContext(),f,u=new V;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(f){if(h.clientWaitSync(f,0,0)===h.TIMEOUT_EXPIRED)return null;h.deleteSync(f),f=null}let v=Bv(m);return s.position.set(v.x,v.y,v.z),o.value=p,e.render(r,s),h&&i.isConnected&&(f=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0)),u.set(ac,13,0).project(s),{x:(u.x+1)*.5,y:(1-u.y)*.5}}function S(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();f&&h.deleteSync(f),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:S,canvas:i,software:!!e.software}}function zp(n,t=!1){let e=ql({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new Qi,r=new Wr(16773331,2);r.position.set(-5,8,3);let o=new Gr(14085631,6452611,1.7);s.add(r,o);let a=new kr({vertexColors:!0,flatShading:!0,roughness:.88,side:Fe}),l=new Oe(new Se,a),c=new nn,h=new Ni,f=new dn(512,288),u=Array.from({length:4},()=>new De(0,0,1,0)),d=new Ye({uniforms:{flashes:{value:u},glare:{value:1},refl:{value:f.texture},reflecting:{value:!1},resolution:{value:new It},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Fl}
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
  }`,side:Fe}),g=new Oe(new Se,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let S=hp(s,d,r,o,n),m=Fd(n);a.onBeforeCompile=C=>{for(let P of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])C.uniforms[P]=d.uniforms[P];C.vertexShader=`varying vec3 groundPoint;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=$h+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=lp(),v=new V,M=new V,x=si.standard;s.add(r.target),e.shadowMap.type=os,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function y(C){x=sp(C),e.software&&(x=ip(x));let P=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==P&&e.setPixelRatio(P),f.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}y();function w(C,P=!0,D=C,A="grid",L=!1){let O=p.get(D,JSON.stringify([x.name,A,P,L]),x.terrainSlots,()=>up(ap(typeof C=="function"?C():C,x.terrain),P,new zt,L).map((I,H)=>{let U=new Se;return U.setAttribute("position",new qe(I.position,3)),U.setIndex(new qe(I.indices,1)),H===0&&U.setAttribute("color",new qe(I.colors,3)),U}));for(let[I,H]of[l,g].entries())H.geometry=O[I],H.visible=H.geometry.index.count>0;i.dataset.terrainHits=p.hits}let _=-1/0;function b(C,P=!0,D=!1){let A=P&&x.reflection>0&&(C.isPerspectiveCamera||x.shadow===2)&&C.position.y>0&&g.visible;if(d.uniforms.reflecting.value=!!A,r.castShadow){let O=d.uniforms.range.value,I=r.shadow.camera;M.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(O*2).add(r.target.position),Object.assign(I,{left:-O,right:O,top:O,bottom:-O,near:.1,far:4*O}),I.updateProjectionMatrix(),e.shadowMap.needsUpdate=!D}d.uniforms.resolution.value.set(i.width,i.height);let L=d.uniforms.clock.value;if(A&&(!D||L<_||L-_>=.8/x.farHz)){_=L;let O=C.isPerspectiveCamera?c:h;O.copy(C,!1),O.layers.disable(1),O.userData.reflection=!0,O.position.y*=-1,C.getWorldDirection(v),v.y*=-1,O.lookAt(v.add(O.position)),g.visible=!1,e.setRenderTarget(f);try{e.render(s,O)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,C,D):e.render(s,C),r.castShadow&&r.position.copy(M)}function E(){i.style.visibility="hidden",i.style.translate="";for(let C of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[C];m.dispose();for(let C of u)C.w=0;_=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function T(){p.clear(),f.dispose(),m.dispose(),S.dispose(),r.shadow.dispose();for(let C of[l,g])C.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:b,target:f,world:S,stars:m,reflections:u,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:w,configure:y,resetReplay:E,dispose:T}}function Vp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:kl(n)}function Gp(n,t,e,i,s,r,o,a,l=!1){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),l||n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function Hp(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function _w(n,t=!1,e=!1){let i=zp(n,t),{scene:s,renderer:r,canvas:o,ground:a,ocean:l}=i,c=e?null:Nl(n),h=new Ni(-1,1,1,-1,.1,1e5),f=new V,u=$l(s,[]),d=Hh(s),g,S,m,p,v=si.standard,M=[],x,y=[],w,_=!1,b=-1/0,E=!1,T=!1,C=1,P=rp();function D(){cancelAnimationFrame(w),w=0}function A(I){if(!P.due(I)){w=requestAnimationFrame(A);return}L(I,T)}function L(I,H=!1){if(w=0,Gp(i,d,m,g,S,h,p,I/1e3,e),u.animate(I*.001),x&&(E||I-b>=1e3/v.farHz)){b=I,x.begin(C,v.puffs);for(let z of y){if(x.full)break;let G=z.far?Math.floor(I*v.farHz/1e3)/v.farHz:I/1e3;Ed(x,z,G,C)}x.finish()}i.render(h,!0,H);let U=String((x?.count??0)+d.count+(r.weatherCount??0));o.dataset.particles!==U&&(o.dataset.particles=U),_&&(w=requestAnimationFrame(A))}function O({weather:I,basis:H,center:U,width:z,height:G,zoom:W,vertical:Z,grid:B,colored:j,items:nt,opacity:ft,submerged:ut,motion:Pt,crt:Zt,quality:yt,frameRate:Rt,terrainSource:Bt,terrainKey:lt,reveal:At=1}){v=i.configure(yt),m=Vp(I),d.configure(m,v.weather),g=U,S=Math.hypot(z,G)/(W*H.k*H.down)/2,p=i.world.set(m,U,S,e?0:Zt,Pt,v.name),Hp(o,m,p),u.lighting(m?.period,p.cover,p,m),s.fog.density=0,B&&i.terrain(B,j,lt==null?B:Bt,lt),a.scale.y=Z,a.material.transparent=ft<1,a.material.opacity=ft,l.material.transparent=ft<1||ut,l.material.opacity=ft,l.material.uniforms.tint.value=ut?.38:j?1:.55,l.material.uniforms.alpha.value=ft*(ut?.54:1);let{c:Ct,s:dt,k:wt,down:kt,up:Lt}=H;(o.width!==Math.floor(z*r.getPixelRatio())||o.height!==Math.floor(G*r.getPixelRatio()))&&r.setSize(z,G,!1),h.right=z/(2*W*wt),h.left=-h.right,h.top=G/(2*W*wt),h.bottom=-h.top,h.position.set(U.x+dt*Lt*5e4,kt*5e4,U.y+Ct*Lt*5e4),h.lookAt(U.x,0,U.y),h.updateProjectionMatrix(),h.updateMatrixWorld(),nt&&(M=nt);let{visible:ee,detailed:se,medium:re,wrecks:k,culled:gt}=op(M,{basis:H,center:U,width:z,height:G,vertical:Z,zoom:W},v);if(At<.42)for(let rt of ee)rt.form=null,rt.lod="far";if(c?.start(z,G,I,U,v.labels),c&&At>.8)for(let rt of ee)c.caption(z/2+rt.px,G/2+rt.py,rt.name,rt.side,Math.min(G*.26,Math.max(14,rt.extent*.68+6)));c?.finish(),u.configure(ee,v.shadow,M),u.begin(),y=[],b=-1/0,ee.forEach((rt,at)=>{f.set(rt.x,rt.worldY,rt.y),u.set(at,f,rt.size*(rt.form?.kind?Math.min(1,.52+At*.55):1),rt.flood?.18:0,rt.wreck),!rt.wreck&&(rt.heavy||rt.fire)&&y.push({...rt,point:f.clone()})}),u.finish(),E=y.some(rt=>!rt.far);let it=y.reduce((rt,at)=>rt+(at.form?.ship&&!at.far&&at.extent>=16?(at.heavy?16:10)+(at.fire?25:0):(at.heavy?5:0)+(at.fire?9:0)),0);if(C=Math.max(.01,Math.min(v.density,(v.puffs-y.length*2)/Math.max(1,it))),!x&&y.length){let rt=new Gn;rt.userData.chartDamage=!0,s.add(rt),x=Ql(rt,r.software?v.puffs:e?si.standard.puffs:si.high.puffs)}Object.assign(o.dataset,{fieldModels:u.models,units:M.length,visibleUnits:ee.length,detailed:se,medium:re,culled:gt,wrecks:k,smoke:y.filter(rt=>rt.heavy).length,fires:y.filter(rt=>rt.fire).length,flooding:ee.filter(rt=>rt.flood).length});let Mt=rt=>rt==="aurora"||rt==="thunderstorm";T=!u.moving&&!Mt(m?.base)&&!m?.fronts?.some(rt=>Mt(rt.weather))&&(!y.length||r.software&&"incident"),_=Pt&&(!r.software&&l.visible||u.moving||y.length>0||d.active()||r.software&&(p.weather!=="clear"||m?.fronts?.length>0)),D();let Et=document.timeline?.currentTime??performance.now();P.reset(Rt,Et),L(Et)}return{update:O,suspend:D,dispose(){c?.dispose(),d.dispose(),_=!1,D(),u.dispose(),x?.dispose(),i.dispose()}}}function yw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return Fp(c,n,o,a,zp,h=>Hv(h,n,t,e,i,s,r,o,l))}function Hv(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:h,canvas:f}=n,u=n.configure(a),d=Vp(r),g=t.dataset?.directed==="1";typeof e=="function"&&(e=e(u.terrain)),n.terrain(e,!0,e,"grid",g);let S=i.length>50;function m(B,j){let nt=h.software?S?47e4:74e4:u.name==="high"?35e5:u.name==="low"?11e5:21e5;return Math.min(devicePixelRatio,u.dpr,Math.sqrt(nt/Math.max(1,B*j)))}let p=new nn(42,1,.1,1e5),v=new Jl(p,f),M=B=>B==="aurora"||B==="thunderstorm",x=h.software&&!M(d?.base)&&!d?.fronts?.some(B=>M(B.weather))?s.some(B=>B.timing?.mass)?"replay":"duel":!1,y=Hh(c);y.configure(d,u.weather);let w=new Xr(1e3,100,5806509,4884377);w.visible=!1,w.position.set(i[0].x,.05,i[0].y),c.add(w);let _=matchMedia("(prefers-reduced-motion: reduce)"),b,E,T=!1,C=!1,P=!1,D=0,A,L,O;function I(){!E&&!T&&(E=requestAnimationFrame(H))}function H(){if(E=0,T)return;let B={x:v.target.x,y:v.target.z},j=p.position.distanceTo(v.target),nt=!_.matches;(!A||B.x!==L.x||B.y!==L.y||j!==O||A.motion!==nt)&&(A=n.world.set(d,B,j,o,nt,u.name),O=j,L=B,Hp(f,d,A),b?.lighting(d?.period,A.cover,A,d)),(C||!P)&&(b?.refresh(),C=!1,P=!0),Gp(n,y,d,B,j,p,A,f.episodeTime??D*6),b.draw(()=>n.render(p,i.length<=u.medium,g?!1:x)),g||b.names(),f.style.visibility&&(f.style.visibility="");let ft=String(y.count+(h.weatherCount??0));f.dataset.particles!==ft&&(f.dataset.particles=ft)}function U(){C=!0,I()}function z(){if(T)return;let B=t.clientWidth||1,j=t.clientHeight||1;if(B===G&&j===W)return;G=B,W=j;let nt=m(B,j);h.getPixelRatio()!==nt&&h.setPixelRatio(nt),h.setSize(B,j,!1),p.aspect=B/j,p.updateProjectionMatrix(),U()}let G,W;z();let Z=new ResizeObserver(z);Z.observe(t),v.addEventListener("change",U);try{b=Up({scene:c,camera:p,controls:v,view:t,renderer:h,schedule:I,units:i,shots:s,grid:e,profile:u,strength:l,weather:r,reflections:h.software?null:n.reflections})}catch(B){throw Z.disconnect(),cancelAnimationFrame(E),v.dispose(),y.dispose(),c.remove(w),w.dispose(),B}return{...b,camera:p,controls:v,paint(B,j){T||(D=B+(B>=1&&Number.isFinite(j)?j/6:0),C=!1,b.paint(B,!g,j),g&&(E&&cancelAnimationFrame(E),P=!0,H()))},grid(){w.visible=!w.visible,I()},dispose(){T=!0,Z.disconnect(),cancelAnimationFrame(E),v.removeEventListener("change",U),c.remove(w),w.dispose(),y.dispose(),b.dispose()}}}export{_w as chart,Gv as makePassage,gy as makePlates,yw as play,zp as stage};
