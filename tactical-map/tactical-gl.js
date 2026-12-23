var rd=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Ss=new Map;for(let i of rd)for(let[t,e]of i.options)Ss.set(t,{id:t,label:e,level:i.level,levelLabel:i.label,color:i.color});function od(){return{day:1,time:"12:00",weather:"clear"}}function ad(i){if(i===void 0)return od();if(i===null||typeof i!="object"||Array.isArray(i))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=i.time,e=i.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!Ss.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let n=i.day??1;if(!Number.isSafeInteger(n)||n<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:n,time:t,weather:e,...ud(i.climate)}}function Jc(i){ad({time:i,weather:"clear"});let[t,e]=i.split(":").map(Number),n=t*60+e;return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Kc(i){let t=Ss.get(i);if(!t)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...t}}var ld=["white","blue","yellow","orange","red"],cd=24;function hd(i){if(!i||typeof i!="object"||Array.isArray(i)||!Ss.has(i.weather)||i.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:i.weather};for(let[e,n,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=i[e]===void 0?r:i[e];if(!Number.isFinite(o)||o<n||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function ud(i){if(i===void 0)return{};if(!i||!Array.isArray(i.fronts)||i.fronts.length>cd||i.slowShips!==void 0&&typeof i.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=i.age===void 0?0:i.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:i.slowShips===!0,fronts:i.fronts.map(hd)}}}function fd(i,t=0){let e=i?.climate;if(!e)return[];let n=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration)continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,u=-Math.cos(l)*r.speed;n.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*u,dx:c,dy:u,left:r.duration-o})}return n}function Zc(i){return i==="high-temperature"||i==="icing"?0:ld.indexOf(Ss.get(i)?.level)}function $c(i,t,e=t,n=fd(i)){let s=i?.weather??"clear";if(!n.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of n){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Zc(l.weather)>=Zc(s)&&(s=l.weather)}return s}var jc={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},dd='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Qc={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Fr=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t});function pd(i,t,e){let n=Fr(1,1),s=n.getContext("2d",{willReadFrequently:!0});if(e){n.width=i.length*6-1,n.height=7,s.fillStyle="white";for(let[r,o]of Array.from(i).entries())(Qc[o]??Qc[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+dd;s.font=r,n.width=Math.ceil(s.measureText(i).width)+2,n.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(i,1,n.height/2);let o=s.getImageData(0,0,n.width,n.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return n}function il(i,t,e,n,s=!1){let r=pd(i,e,s),o=Math.round(r.width*n),a=Math.round(r.height*n),l=Fr(o+20,a+20),c=l.getContext("2d"),u=r.getContext("2d");u.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function h(d,f,_,x,m,p){u.fillStyle=d,u.fillRect(0,0,r.width,r.height),c.globalAlpha=x,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+f,10+_,o,a)}return h("#0c0619",0,1,1,"#090417",5),h("#140822",0,1,.9,"#100916",3),h("#d560bc",-1,0,.46,"#be86f0",9),h("#65a3db",1,0,.44,"#6daedc",4),h(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var md=i=>String(i).padStart(2,"0"),sl=(i,t,e)=>Math.max(t,Math.min(i,e));function Or(i,t=!1){let e=Fr(1,1),n=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let p=document.getElementById("gazeExit");if(p){let y=il("\u96C6\u4E2D\u306B\u623B\u308B","#fff4ff",15,1.13),w=il("<","#f3daff",0,2,!0),M=Fr(y.w+38,Math.max(26,y.h+18)),b=M.getContext("2d");b.drawImage(w.sprite,0,Math.round((M.height-14)/2)-10),b.drawImage(y.sprite,19,-1),p.replaceChildren(M)}}i.append(e);let r=[],o,a,l,c,u,h;function d(p,y,w=15,M=1,b=!1){let v=[p,y,w,M,b].join("|"),g=s.get(v);return g||(g=il(p,y,w,M,b),s.size>=280&&s.delete(s.keys().next().value),s.set(v,g)),g}function f(p,y,w){n.drawImage(p.sprite,Math.round(y)-10,Math.round(w)-10)}function _(p,y,w,M,b){if(o=p,a=y,c=b,u=b*2,l=0,h=o<670||a<410,e.width!==o||e.height!==a?(e.width=o,e.height=a):n.clearRect(0,0,o,a),r.length=0,t||r.push([o-181,0,o,Math.max(70,a*.05+48)]),!w?.time||o<235||a<135)return;let v=Math.round(sl(o*.04,16,70)),g=Math.round(sl(a*.06,15,68)),S=$c({weather:w.base},M,M,w.fronts??[]),E=Jc(w.time).label,T=Kc(S).label,A="DAY "+md(w.day??1),D=t||h,I=d(w.time,"#fff4ff",0,D?3:4,!0),R=d(A,"#eedaff",0,D?1.55:2,!0),U=d(T+"  /  "+E,"#f6e8ff",15,D?1:1.2),F=g+R.h+(D?7:11);f(R,v,g),f(I,v,F),f(U,v-1,F+I.h+(D?4:10));let L=A+" "+w.time+" "+T+" "+E;e.dataset.weather!==L&&(e.dataset.weather=L),r.push([0,0,v+Math.max(I.w,U.w)+20,F+I.h+U.h+17])}function x(p,y,w,M,b=20,v=!1){if(!w||l>=c||p<0||y<0||p>o||y>a||u--<=0)return;let g=jc[M]??jc.unknown,S=Math.max(5,Math.min(32,Math.floor((o-28)/18))),E=w.length>S?Array.from(w).slice(0,S-1).join("")+"\u2026":w,T=d(E,g,16,t||h?1:1.17),A=t?12:16,D=v?[[p-T.w/2,a-49]]:[[p+A,y-b-T.h],[p-A-T.w,y-b-T.h],[p+A,y+b],[p-A-T.w,y+b],[p-T.w/2,y-b-T.h-20],[p-T.w/2,y+b+20]];for(let[I,R]of D){let U=Math.round(I),F=Math.round(R);if(!(U<8||F<9||U+T.w>o-7||F+T.h>a-8)&&!r.some(L=>U<L[2]+6&&U+T.w>L[0]-6&&F<L[3]+2&&F+T.h>L[1]-2)){if(r.push([U,F,U+T.w,F+T.h]),!t&&!v){let L=F>y,B=L?1:-1,O=sl(p,U+2,U+T.w-2),k=L?F-2:F+T.h+1;n.fillStyle=g,n.globalAlpha=.6;let H=Math.max(1,Math.abs(k-y));for(let Y=5;Y<H;Y++)n.fillRect(Math.round(p+(O-p)*Y/H),Math.round(y+B*Y),1,1);n.globalAlpha=1}f(T,U,F),l++;break}}}function m(){e.dataset.labels=String(l)}return{start:_,caption:x,finish:m,dispose(){s.clear(),e.remove()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,kl=1,Oh=2;var Ri=1,Bh=2,ps=3,ai=0,Je=1,ye=2,Pi=0,ms=1,gr=2,Vl=3,Gl=4,Ko=5;var Ii=100,zh=101,kh=102,Vh=103,Gh=104,Hh=200,$o=201,Wh=202,Xh=203,Hl=204,_r=205,qh=206,Yh=207,Zh=208,Jh=209,Kh=210,$h=211,jh=212,Qh=213,tu=214,uo=0,fo=1,po=2,es=3,mo=4,go=5,_o=6,xo=7,jo=0,eu=1,nu=2,Cn=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,Jl=6,Kl=7;var $l=300,Li=301,gs=302,Qo=303,ta=304,ns=1e3,Tn=1001,yo=1002,Ue=1003,iu=1004;var xr=1005;var Be=1006,ea=1007;var vn=1008;var Qe=1009,jl=1010,Ql=1011,_s=1012,na=1013,Mn=1014,fn=1015,Sn=1016,ia=1017,sa=1018,Di=1020,tc=35902,ec=35899,nc=1021,ic=1022,bn=1023,Bn=1026,Gn=1027,xs=1028,ra=1029,li=1030,oa=1031;var aa=1033,yr=33776,vr=33777,Mr=33778,Sr=33779,la=35840,ca=35841,ha=35842,ua=35843,fa=36196,da=37492,pa=37496,ma=37488,ga=37489,br=37490,_a=37491,xa=37808,ya=37809,va=37810,Ma=37811,Sa=37812,ba=37813,wa=37814,Ta=37815,Aa=37816,Ea=37817,Ca=37818,Ra=37819,Pa=37820,Ia=37821,La=36492,Da=36494,Na=36495,Ua=36283,Fa=36284,wr=36285,Oa=36286;var Fs=2300,vo=2301,co=2302,Rl=2303,Pl=2400,Il=2401,Ll=2402;var su=3200;var Tr=0,ru=1,Hn="",sn="srgb",Os="srgb-linear",Bs="linear",de="srgb";var ho=7680;var ou=519,au=512,lu=513,cu=514,sc=515,hu=516,uu=517,rc=518,oc=519,fu=35044,Wn=35048;var ac="300 es",un=2e3,is=2001;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=zs("canvas");return i.style.display="block",i}var th={},ss=null;function lc(...i){let t="THREE."+i.shift();ss?ss("log",t,...i):console.log(t,...i)}function pu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=pu(i);let t="THREE."+i.shift();if(ss)ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=pu(i);let t="THREE."+i.shift();if(ss)ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Is(...i){let t=i.join(" ");t in th||(th[t]=!0,Zt(...i))}function mu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gu={[uo]:uo,[po]:_o,[mo]:mo,[es]:go,[fo]:fo,[_o]:po,[xo]:xo,[go]:es},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Ls=Math.PI/180,rs=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function cc(i,t){return(i%t+t)%t}function xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function vd(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Md(i,t=1){return t-Math.abs(cc(i,t*2)-t)}function Sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Td(i,t){return i+Math.random()*(t-i)}function Ad(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(eh=i);let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cd(i){return i*Ls}function Rd(i){return i*rs}function Pd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*u,a*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xu(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ci={DEG2RAD:Ls,RAD2DEG:rs,generateUUID:Ni,clamp:se,euclideanModulo:cc,mapLinear:xd,inverseLerp:yd,lerp:Ds,damp:vd,pingpong:Md,smoothstep:Sd,smootherstep:bd,randInt:wd,randFloat:Td,randFloatSpread:Ad,seededRandom:Ed,degToRad:Cd,radToDeg:Rd,isPowerOfTwo:Pd,ceilPowerOfTwo:Id,floorPowerOfTwo:hc,setQuaternionFromProperEuler:Ld,normalize:xu,denormalize:_u},ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*x;m<0&&(d=-d,f=-f,_=-_,x=-x,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w,l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+x*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*f-c*d,t[e+1]=l*_+u*d+c*h-a*f,t[e+2]=c*_+u*f+a*d-l*h,t[e+3]=u*_-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new z,nh=new ze,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],x=s[0],m=s[3],p=s[6],y=s[1],w=s[4],M=s[7],b=s[2],v=s[5],g=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*w+l*v,r[6]=o*p+a*M+l*g,r[1]=c*x+u*y+h*b,r[4]=c*m+u*w+h*v,r[7]=c*p+u*M+h*g,r[2]=d*x+f*y+_*b,r[5]=d*m+f*w+_*v,r[8]=d*p+f*M+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=e*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(t,e)),this}rotate(t){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new $t,ih=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var le=Dd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=zs("canvas")),ki.width=t.width,ki.height=t.height;let s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nd=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Ud=0,ll=new z,$e=class i extends xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Be,o=vn,a=bn,l=Qe,c=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ni(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=$l;$e.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,b=(p+1)/2,v=(u+d)/4,g=(h+x)/4,S=(_+m)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=v/n,r=g/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,_,x,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,_,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,_=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+_*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,_=c*u,x=c*h;e[0]=d+x*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-_,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,_=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,_=a*u,x=a*h;e[0]=l*u,e[4]=_*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,_=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=_*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+_,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,_=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-_,e[2]=_*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Zn.crossVectors(n,en),Zn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Zn.crossVectors(n,en)),Zn.normalize(),Br.crossVectors(en,Zn),s[0]=Zn.x,s[4]=Br.x,s[8]=en.x,s[1]=Zn.y,s[5]=Br.y,s[9]=en.y,s[2]=Zn.z,s[6]=Br.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],x=n[6],m=n[10],p=n[14],y=n[3],w=n[7],M=n[11],b=n[15],v=s[0],g=s[4],S=s[8],E=s[12],T=s[1],A=s[5],D=s[9],I=s[13],R=s[2],U=s[6],F=s[10],L=s[14],B=s[3],O=s[7],k=s[11],H=s[15];return r[0]=o*v+a*T+l*R+c*B,r[4]=o*g+a*A+l*U+c*O,r[8]=o*S+a*D+l*F+c*k,r[12]=o*E+a*I+l*L+c*H,r[1]=u*v+h*T+d*R+f*B,r[5]=u*g+h*A+d*U+f*O,r[9]=u*S+h*D+d*F+f*k,r[13]=u*E+h*I+d*L+f*H,r[2]=_*v+x*T+m*R+p*B,r[6]=_*g+x*A+m*U+p*O,r[10]=_*S+x*D+m*F+p*k,r[14]=_*E+x*I+m*L+p*H,r[3]=y*v+w*T+M*R+b*B,r[7]=y*g+w*A+M*U+b*O,r[11]=y*S+w*D+M*F+b*k,r[15]=y*E+w*I+M*L+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],_=t[3],x=t[7],m=t[11],p=t[15],y=l*f-c*d,w=a*f-c*h,M=a*d-l*h,b=o*f-c*u,v=o*d-l*u,g=o*h-a*u;return e*(x*y-m*w+p*M)-n*(_*y-m*b+p*v)+s*(_*w-x*b+p*g)-r*(_*M-x*v+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],_=t[12],x=t[13],m=t[14],p=t[15],y=e*a-n*o,w=e*l-s*o,M=e*c-r*o,b=n*l-s*a,v=n*c-r*a,g=s*c-r*l,S=u*x-h*_,E=u*m-d*_,T=u*p-f*_,A=h*m-d*x,D=h*p-f*x,I=d*p-f*m,R=y*I-w*D+M*A+b*T-v*E+g*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(a*I-l*D+c*A)*U,t[1]=(s*D-n*I-r*A)*U,t[2]=(x*g-m*v+p*b)*U,t[3]=(d*v-h*g-f*b)*U,t[4]=(l*T-o*I-c*E)*U,t[5]=(e*I-s*T+r*E)*U,t[6]=(m*M-_*g-p*w)*U,t[7]=(u*g-d*M+f*w)*U,t[8]=(o*D-a*T+c*S)*U,t[9]=(n*T-e*D-r*S)*U,t[10]=(_*v-x*M+p*y)*U,t[11]=(h*M-u*v-f*y)*U,t[12]=(a*E-o*A-l*S)*U,t[13]=(e*A-n*E+s*S)*U,t[14]=(x*w-_*b-m*y)*U,t[15]=(u*b-h*w+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,x=o*u,m=o*h,p=a*h,y=l*c,w=l*u,M=l*h,b=n.x,v=n.y,g=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+M)*b,s[2]=(_-w)*b,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(d+p))*v,s[6]=(m+y)*v,s[7]=0,s[8]=(_+w)*g,s[9]=(m-y)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vi.set(s[0],s[1],s[2]).length(),a=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let c=1/o,u=1/a,h=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=un,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),_,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===un)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===is)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=un,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),_,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===un)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===is)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new z,pn=new ee,Fd=new z(0,0,0),Od=new z(1,1,1),Zn=new z,Br=new z,en=new z,rh=new ee,oh=new ze,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bd=0,ah=new z,Gi=new ze,Ln=new ee,zr=new z,bs=new z,zd=new z,kd=new ze,lh=new z(1,0,0),ch=new z(0,1,0),hh=new z(0,0,1),uh={type:"added"},Vd={type:"removed"},Hi={type:"childadded",child:null},cl={type:"childremoved",child:null},Ee=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new An,n=new ze,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(bs,zr,this.up):Ln.lookAt(zr,bs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ee.DEFAULT_UP=new z(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=cc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return le.workingToColorSpace(He.copy(this),t),Math.round(se(He.r*255,0,255))*65536+Math.round(se(He.g*255,0,255))*256+Math.round(se(He.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=sn){le.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(kr);let n=Ds(Jn.h,kr.h,e),s=Ds(Jn.s,kr.s,e),r=Ds(Jn.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ct;Ct.NAMES=yu;var Gs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new z,Dn=new z,ul=new z,Nn=new z,Wi=new z,Xi=new z,fh=new z,fl=new z,dl=new z,pl=new z,ml=new _e,gl=new _e,_l=new _e,Qn=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Dn.subVectors(n,e),ul.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(Dn),l=mn.dot(ul),c=Dn.dot(Dn),u=Dn.dot(ul),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),_l.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Dn.subVectors(t,e),mn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),fl.subVectors(t,n);let l=Wi.dot(fl),c=Xi.dot(fl);if(l<=0&&c<=0)return e.copy(n);dl.subVectors(t,s);let u=Wi.dot(dl),h=Xi.dot(dl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Wi,o);pl.subVectors(t,r);let f=Wi.dot(pl),_=Xi.dot(pl);if(_>=0&&f<=_)return e.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Xi,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return fh.subVectors(r,s),a=(h-u)/(h-u+(f-_)),e.copy(s).addScaledVector(fh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),Gr.subVectors(this.max,ws),qi.subVectors(t.a,ws),Yi.subVectors(t.b,ws),Zi.subVectors(t.c,ws),Kn.subVectors(Yi,qi),$n.subVectors(Zi,Yi),gi.subVectors(qi,Zi);let e=[0,-Kn.z,Kn.y,0,-$n.z,$n.y,0,-gi.z,gi.y,Kn.z,0,-Kn.x,$n.z,0,-$n.x,gi.z,0,-gi.x,-Kn.y,Kn.x,0,-$n.y,$n.x,0,-gi.y,gi.x,0];return!xl(e,qi,Yi,Zi,Gr)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,qi,Yi,Zi,Gr))?!1:(Hr.crossVectors(Kn,$n),e=[Hr.x,Hr.y,Hr.z],xl(e,qi,Yi,Zi,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new z,new z,new z,new z,new z,new z,new z,new z],gn=new z,Vr=new on,qi=new z,Yi=new z,Zi=new z,Kn=new z,$n=new z,gi=new z,ws=new z,Gr=new z,Hr=new z,_i=new z;function xl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var we=new z,Wr=new ft,Hd=0,Ae=class extends xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var Hs=class extends Ae{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Ws=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wd=new on,Ts=new z,yl=new z,Fe=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(yl)),this.expandByPoint(Ts.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xd=0,hn=new ee,vl=new Ee,Ji=new z,nn=new on,As=new on,De=new z,he=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,As.min),nn.expandByPoint(De),De.addVectors(nn.max,As.max),nn.expandByPoint(De)):(nn.expandByPoint(As.min),nn.expandByPoint(As.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)De.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(t,c),De.add(Ji)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new z,l[E]=new z;let u=new z,h=new z,d=new z,f=new ft,_=new ft,x=new ft,m=new z,p=new z;function y(E,T,A){c[E]=c[T]=c[A]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),h.sub(u),d.sub(u),_.sub(f),x.sub(f);let D=1/(_.x*x.y-x.x*_.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(D),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-x.x).multiplyScalar(D),a[E].add(m),a[T].add(m),a[A].add(m),l[E].add(p),l[T].add(p),l[A].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,T=w.length;E<T;++E){let A=w[E],D=A.start,I=A.count;for(let R=D,U=D+I;R<U;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new z,b=new z,v=new z,g=new z;function S(E){v.fromBufferAttribute(s,E),g.copy(v);let T=a[E];M.copy(T),M.sub(v.multiplyScalar(v.dot(T))).normalize(),b.crossVectors(g,T);let D=b.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,D)}for(let E=0,T=n.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Ae(d,u,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new z,qd=new z,Yd=new $t,rn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ml.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zd=0,En=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=ms,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=_r,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new z,Sl=new z,Xr=new z,qr=new z,Si=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xr),a=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(Xr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,_=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=n.x-o.x,y=n.y-o.y,w=n.z-o.z,M=Math.abs(l),b=Math.abs(c),v=Math.abs(u),g,S,E,T,A,D,I,R,U,F,L,B;if(M>=b&&M>=v?(E=l,D=h,U=_,B=p,l>=0?(g=c,S=u,T=d,A=f,I=x,R=m,F=y,L=w):(g=u,S=c,T=f,A=d,I=m,R=x,F=w,L=y)):b>=v?(E=c,D=d,U=x,B=y,c>=0?(g=u,S=l,T=f,A=h,I=m,R=_,F=w,L=p):(g=l,S=u,T=h,A=f,I=_,R=m,F=p,L=w)):(E=u,D=f,U=m,B=w,u>=0?(g=l,S=c,T=h,A=d,I=_,R=x,F=p,L=y):(g=c,S=l,T=d,A=h,I=x,R=_,F=y,L=p)),E===0)return null;let O=g/E,k=S/E,H=1/E,Y=T-O*D,tt=A-k*D,q=I-O*U,it=R-k*U,at=F-O*B,xt=L-k*B,ut=at*it-xt*q,pt=Y*xt-tt*at,Qt=q*tt-it*Y;if(s){if(ut<0||pt<0||Qt<0)return null}else if((ut<0||pt<0||Qt<0)&&(ut>0||pt>0||Qt>0))return null;let It=ut+pt+Qt;if(It===0)return null;let Wt=H*(ut*D+pt*U+Qt*B);return(It>0?Wt<0:Wt>0)?null:this.at(Wt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new ee,xi=new Si,Yr=new Fe,ph=new z,Zr=new z,Jr=new z,Kr=new z,bl=new z,$r=new z,mh=new z,jr=new z,ve=class extends Ee{constructor(t=new he,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(bl.fromBufferAttribute(h,t),o?$r.addScaledVector(bl,u):$r.addScaledVector(bl.sub(e),u))}e.add($r)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Yr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Yr,ph)===null||xi.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),xi.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,b=w;M<b;M+=3){let v=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);s=Qr(this,p,t,n,c,u,h,v,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Qr(this,o,t,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,b=w;M<b;M+=3){let v=M,g=M+1,S=M+2;s=Qr(this,p,t,n,c,u,h,v,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let y=m,w=m+1,M=m+2;s=Qr(this,o,t,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jd(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zr),i.getVertexPosition(l,Jr),i.getVertexPosition(c,Kr);let u=Jd(i,t,e,n,Zr,Jr,Kr,mh);if(u){let h=new z;Qn.getBarycoord(mh,Zr,Jr,Kr,h),s&&(u.uv=Qn.getInterpolatedAttribute(s,a,l,c,h,new ft)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,a,l,c,h,new ft)),o&&(u.normal=Qn.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Qn.getNormal(Zr,Jr,Kr,d.normal),u.face=d,u.barycoord=h}return u}var bi=class extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,u=Ue,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new ee,gh=new ee,to=[],_h=new on,Kd=new ee,Es=new ve,Cs=new Fe,zn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),_h.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(_h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Cs.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),gh.multiplyMatrices(n,Ki),Es.matrixWorld=gh,Es.raycast(t,to);for(let o=0,a=to.length;o<a;o++){let l=to[o];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,xs,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yi=new Fe,$d=new ft(.5,.5),eo=new z,je=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,o=new rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],x=r[9],m=r[10],p=r[11],y=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-_,b-y).normalize(),s[1].setComponents(c+o,f+u,p+_,b+y).normalize(),s[2].setComponents(c+a,f+h,p+x,b+w).normalize(),s[3].setComponents(c-a,f-h,p-x,b-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,b-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-M).normalize(),e===un)s[5].setComponents(c+l,f+d,p+m,b+M).normalize();else if(e===is)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=$d.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new ee,wo=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new je),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new je),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var kn=class extends En{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},To=new z,Ao=new z,yh=new ee,Rs=new Si,no=new Fe,wl=new z,vh=new z,Eo=class extends Ee{constructor(t=new he,e=new kn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)To.fromBufferAttribute(e,s-1),Ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=To.distanceTo(Ao);t.setAttribute("lineDistance",new Jt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;yh.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=f,m=_-1;x<m;x+=c){let p=u.getX(x),y=u.getX(x+1),w=io(this,t,Rs,l,p,y,x);w&&e.push(w)}if(this.isLineLoop){let x=u.getX(_-1),m=u.getX(f),p=io(this,t,Rs,l,x,m,_-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=f,m=_-1;x<m;x+=c){let p=io(this,t,Rs,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=io(this,t,Rs,l,_-1,f,_-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function io(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(To.fromBufferAttribute(a,s),Ao.fromBufferAttribute(a,r),e.distanceSqToSegment(To,Ao,wl,vh)>n)return;wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wl);if(!(c<t.near||c>t.far))return{distance:c,point:vh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mh=new z,Sh=new z,ti=class extends Eo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mh.fromBufferAttribute(e,s),Sh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mh.distanceTo(Sh);t.setAttribute("lineDistance",new Jt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends $e{constructor(t=[],e=Li,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vn=class extends $e{constructor(t,e,n=Mn,s,r,o,a=Ue,l=Ue,c,u=Bn,h=1){if(u!==Bn&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ys=class extends Vn{constructor(t,e=Mn,n=Li,s,r,o=Ue,a=Ue,l,c=Bn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zs=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function _(x,m,p,y,w,M,b,v,g,S,E){let T=M/g,A=b/S,D=M/2,I=b/2,R=v/2,U=g+1,F=S+1,L=0,B=0,O=new z;for(let k=0;k<F;k++){let H=k*A-I;for(let Y=0;Y<U;Y++){let tt=Y*T-D;O[x]=tt*y,O[m]=H*w,O[p]=R,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=v>0?1:-1,u.push(O.x,O.y,O.z),h.push(Y/g),h.push(1-k/S),L+=1}}for(let k=0;k<S;k++)for(let H=0;H<g;H++){let Y=d+H+U*k,tt=d+H+U*(k+1),q=d+(H+1)+U*(k+1),it=d+(H+1)+U*k;l.push(Y,tt,it),l.push(tt,q,it),B+=6}a.addGroup(f,B,E),f+=B,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,u=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Co=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new z,M=new z,b=new z;for(let v=0;v<e.length;v+=3)f(e[v+0],w),f(e[v+1],M),f(e[v+2],b),l(w,M,b,y)}function l(y,w,M,b){let v=b+1,g=[];for(let S=0;S<=v;S++){g[S]=[];let E=y.clone().lerp(M,S/v),T=w.clone().lerp(M,S/v),A=v-S;for(let D=0;D<=A;D++)D===0&&S===v?g[S][D]=E:g[S][D]=E.clone().lerp(T,D/A)}for(let S=0;S<v;S++)for(let E=0;E<2*(v-S)-1;E++){let T=Math.floor(E/2);E%2===0?(d(g[S][T+1]),d(g[S+1][T]),d(g[S][T])):(d(g[S][T+1]),d(g[S+1][T+1]),d(g[S+1][T]))}}function c(y){let w=new z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let y=new z;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(M,1-b)}_(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],M=o[y+2],b=o[y+4],v=Math.max(w,M,b),g=Math.min(w,M,b);v>.9&&g<.1&&(w<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function _(){let y=new z,w=new z,M=new z,b=new z,v=new ft,g=new ft,S=new ft;for(let E=0,T=0;E<r.length;E+=9,T+=6){y.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),v.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),b.copy(y).add(w).add(M).divideScalar(3);let A=m(b);x(v,T+0,y,A),x(g,T+2,w,A),x(S,T+4,M,A)}}function x(y,w,M,b){b<0&&y.x===1&&(o[w]=y.x-1),M.x===0&&M.z===0&&(o[w]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ee;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends cs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bh=new z,wh=new z,Tl=new fc,Al=new fc,El=new fc,Po=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(wh.subVectors(s[0],s[1]).add(s[0]),c=wh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(bh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Tl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,x,m),Al.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,x,m),El.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,x,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Al.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),El.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Tl.calc(l),Al.calc(l),El.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Th(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jd(i,t){let e=1-i;return e*e*t}function Qd(i,t){return 2*(1-i)*i*t}function tp(i,t){return i*i*t}function Ns(i,t,e,n){return jd(i,t)+Qd(i,e)+tp(i,n)}function ep(i,t){let e=1-i;return e*e*e*t}function np(i,t){let e=1-i;return 3*e*e*i*t}function ip(i,t){return 3*(1-i)*i*i*t}function sp(i,t){return i*i*i*t}function Us(i,t,e,n,s){return ep(i,t)+np(i,e)+ip(i,n)+sp(i,s)}var Ks=class extends ln{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends ln{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y),Us(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$s=class extends ln{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends ln{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ti=class extends ln{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends ln{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y),Ns(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},js=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Th(a,l.x,c.x,u.x,h.x),Th(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Po,CubicBezierCurve:Ks,CubicBezierCurve3:Io,EllipseCurve:cs,LineCurve:$s,LineCurve3:Lo,QuadraticBezierCurve:Ti,QuadraticBezierCurve3:Do,SplineCurve:js}),No=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qs=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $s(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ti(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ks(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new cs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends Qs{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qs().fromJSON(s))}return this}};function rp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let d=e;d<s;d+=e){let f=i[d],_=i[d+1];f<a&&(a=f),_<l&&(l=_),f>u&&(u=f),_>h&&(h=_)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return tr(r,o,e,a,l,c,0),o}function vu(i,t,e,n,s){let r;if(s===Mp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ah(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ah(o/n|0,i[o],i[o+1],r);return r&&hs(r,r.next)&&(nr(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hs(e,e.next)||Se(e.prev,e,e.next)===0)){if(nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function tr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ap(i,n,s,r):op(i)){t.push(l.i,i.i,c.i),nr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lp(Ei(i),t),tr(i,t,e,n,s,r,2)):o===2&&cp(i,t,e,n,s,r):tr(Ei(i),t,e,n,s,r,1);break}}}function op(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=f&&Ps(s,a,r,l,o,c,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ap(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),_=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),p=Nl(f,_,t,e,n),y=Nl(x,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=_&&w.y<=m&&w!==s&&w!==o&&Ps(a,u,l,h,c,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Ps(a,u,l,h,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=_&&w.y<=m&&w!==s&&w!==o&&Ps(a,u,l,h,c,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Ps(a,u,l,h,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hs(n,s)&&Su(n,e,e.next,s)&&er(n,s)&&er(s,n)&&(t.push(n.i,e.i,s.i),nr(e),nr(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function cp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xp(o,a)){let l=bu(o,a);o=Ei(o,o.next),l=Ei(l,l.next),tr(o,t,e,n,s,r,0),tr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_p(c))}s.sort(up);for(let r=0;r<s.length;r++)e=fp(s[r],e);return e}function up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fp(i,t){let e=dp(i,t);if(!e)return t;let n=bu(e,i);return Ei(n,n.next),Ei(e,e.next)}function dp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(hs(i,e))return e;do{if(hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);er(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&pp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function pp(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function mp(i,t,e,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gp(s)}function gp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Nl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ps(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Mu(i,t,e,n,s,r,o,a)}function xp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yp(i,t)&&(er(i,t)&&er(t,i)&&vp(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||hs(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hs(i,t){return i.x===t.x&&i.y===t.y}function Su(i,t,e,n){let s=ro(Se(i,t,e)),r=ro(Se(i,t,n)),o=ro(Se(e,n,i)),a=ro(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&so(i,e,t)||r===0&&so(i,n,t)||o===0&&so(e,i,n)||a===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function er(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function vp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bu(i,t){let e=Ul(i.i,i.x,i.y),n=Ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ah(i,t,e,n){let s=Ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fl=class{static triangulate(t,e,n=2){return rp(t,e,n)}},vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Eh(t),Ch(n,t);let o=t.length;e.forEach(Eh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ch(n,e[l]);let a=Fl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Eh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ir=class i extends he{constructor(t=new Ai([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sp,w,M=!1,b,v,g,S;if(p){w=p.getSpacedPoints(u),M=!0,d=!1;let Z=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,Z),v=new z,g=new z,S=new z}d||(m=0,f=0,_=0,x=0);let E=a.extractPoints(c),T=E.shape,A=E.holes;if(!vi.isClockWise(T)){T=T.reverse();for(let Z=0,ot=A.length;Z<ot;Z++){let ht=A[Z];vi.isClockWise(ht)&&(A[Z]=ht.reverse())}}function I(Z){let ht=10000000000000001e-36,Tt=Z[0];for(let mt=1;mt<=Z.length;mt++){let Et=mt%Z.length,Lt=Z[Et],$=Lt.x-Tt.x,Mt=Lt.y-Tt.y,Dt=$*$+Mt*Mt,V=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Tt.x),Math.abs(Tt.y)),jt=ht*V*V;if(Dt<=jt){Z.splice(Et,1),mt--;continue}Tt=Lt}}I(T),A.forEach(I);let R=A.length,U=T;for(let Z=0;Z<R;Z++){let ot=A[Z];T=T.concat(ot)}function F(Z,ot,ht){return ot||Kt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ot,ht)}let L=T.length;function B(Z,ot,ht){let Tt,mt,Et,Lt=Z.x-ot.x,$=Z.y-ot.y,Mt=ht.x-Z.x,Dt=ht.y-Z.y,V=Lt*Lt+$*$,jt=Lt*Dt-$*Mt;if(Math.abs(jt)>Number.EPSILON){let Yt=Math.sqrt(V),Gt=Math.sqrt(Mt*Mt+Dt*Dt),lt=ot.x-$/Yt,Ot=ot.y+Lt/Yt,Ft=ht.x-Dt/Gt,Xt=ht.y+Mt/Gt,N=((Ft-lt)*Dt-(Xt-Ot)*Mt)/(Lt*Dt-$*Mt);Tt=lt+Lt*N-Z.x,mt=Ot+$*N-Z.y;let C=Tt*Tt+mt*mt;if(C<=2)return new ft(Tt,mt);Et=Math.sqrt(C/2)}else{let Yt=!1;Lt>Number.EPSILON?Mt>Number.EPSILON&&(Yt=!0):Lt<-Number.EPSILON?Mt<-Number.EPSILON&&(Yt=!0):Math.sign($)===Math.sign(Dt)&&(Yt=!0),Yt?(Tt=-$,mt=Lt,Et=Math.sqrt(V)):(Tt=Lt,mt=$,Et=Math.sqrt(V/2))}return new ft(Tt/Et,mt/Et)}let O=[];for(let Z=0,ot=U.length,ht=ot-1,Tt=Z+1;Z<ot;Z++,ht++,Tt++)ht===ot&&(ht=0),Tt===ot&&(Tt=0),O[Z]=B(U[Z],U[ht],U[Tt]);let k=[],H,Y=O.concat();for(let Z=0,ot=R;Z<ot;Z++){let ht=A[Z];H=[];for(let Tt=0,mt=ht.length,Et=mt-1,Lt=Tt+1;Tt<mt;Tt++,Et++,Lt++)Et===mt&&(Et=0),Lt===mt&&(Lt=0),H[Tt]=B(ht[Tt],ht[Et],ht[Lt]);k.push(H),Y=Y.concat(H)}let tt;if(m===0)tt=vi.triangulateShape(U,A);else{let Z=[],ot=[];for(let ht=0;ht<m;ht++){let Tt=ht/m,mt=f*Math.cos(Tt*Math.PI/2),Et=_*Math.sin(Tt*Math.PI/2)+x;for(let Lt=0,$=U.length;Lt<$;Lt++){let Mt=F(U[Lt],O[Lt],Et);pt(Mt.x,Mt.y,-mt),Tt===0&&Z.push(Mt)}for(let Lt=0,$=R;Lt<$;Lt++){let Mt=A[Lt];H=k[Lt];let Dt=[];for(let V=0,jt=Mt.length;V<jt;V++){let Yt=F(Mt[V],H[V],Et);pt(Yt.x,Yt.y,-mt),Tt===0&&Dt.push(Yt)}Tt===0&&ot.push(Dt)}}tt=vi.triangulateShape(Z,ot)}let q=tt.length,it=_+x;for(let Z=0;Z<L;Z++){let ot=d?F(T[Z],Y[Z],it):T[Z];M?(g.copy(b.normals[0]).multiplyScalar(ot.x),v.copy(b.binormals[0]).multiplyScalar(ot.y),S.copy(w[0]).add(g).add(v),pt(S.x,S.y,S.z)):pt(ot.x,ot.y,0)}for(let Z=1;Z<=u;Z++)for(let ot=0;ot<L;ot++){let ht=d?F(T[ot],Y[ot],it):T[ot];M?(g.copy(b.normals[Z]).multiplyScalar(ht.x),v.copy(b.binormals[Z]).multiplyScalar(ht.y),S.copy(w[Z]).add(g).add(v),pt(S.x,S.y,S.z)):pt(ht.x,ht.y,h/u*Z)}for(let Z=m-1;Z>=0;Z--){let ot=Z/m,ht=f*Math.cos(ot*Math.PI/2),Tt=_*Math.sin(ot*Math.PI/2)+x;for(let mt=0,Et=U.length;mt<Et;mt++){let Lt=F(U[mt],O[mt],Tt);pt(Lt.x,Lt.y,h+ht)}for(let mt=0,Et=A.length;mt<Et;mt++){let Lt=A[mt];H=k[mt];for(let $=0,Mt=Lt.length;$<Mt;$++){let Dt=F(Lt[$],H[$],Tt);M?pt(Dt.x,Dt.y+w[u-1].y,w[u-1].x+ht):pt(Dt.x,Dt.y,h+ht)}}}at(),xt();function at(){let Z=s.length/3;if(d){let ot=0,ht=L*ot;for(let Tt=0;Tt<q;Tt++){let mt=tt[Tt];Qt(mt[2]+ht,mt[1]+ht,mt[0]+ht)}ot=u+m*2,ht=L*ot;for(let Tt=0;Tt<q;Tt++){let mt=tt[Tt];Qt(mt[0]+ht,mt[1]+ht,mt[2]+ht)}}else{for(let ot=0;ot<q;ot++){let ht=tt[ot];Qt(ht[2],ht[1],ht[0])}for(let ot=0;ot<q;ot++){let ht=tt[ot];Qt(ht[0]+L*u,ht[1]+L*u,ht[2]+L*u)}}n.addGroup(Z,s.length/3-Z,0)}function xt(){let Z=s.length/3,ot=0;ut(U,ot),ot+=U.length;for(let ht=0,Tt=A.length;ht<Tt;ht++){let mt=A[ht];ut(mt,ot),ot+=mt.length}n.addGroup(Z,s.length/3-Z,1)}function ut(Z,ot){let ht=Z.length;for(;--ht>=0;){let Tt=ht,mt=ht-1;mt<0&&(mt=Z.length-1);for(let Et=0,Lt=u+m*2;Et<Lt;Et++){let $=L*Et,Mt=L*(Et+1),Dt=ot+Tt+$,V=ot+mt+$,jt=ot+mt+Mt,Yt=ot+Tt+Mt;It(Dt,V,jt,Yt)}}}function pt(Z,ot,ht){l.push(Z),l.push(ot),l.push(ht)}function Qt(Z,ot,ht){Wt(Z),Wt(ot),Wt(ht);let Tt=s.length/3,mt=y.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Ut(mt[0]),Ut(mt[1]),Ut(mt[2])}function It(Z,ot,ht,Tt){Wt(Z),Wt(ot),Wt(Tt),Wt(ot),Wt(ht),Wt(Tt);let mt=s.length/3,Et=y.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);Ut(Et[0]),Ut(Et[1]),Ut(Et[3]),Ut(Et[1]),Ut(Et[2]),Ut(Et[3])}function Wt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Ut(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,t.options)}},Sp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],_=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-h),new ft(d,1-_),new ft(x,1-p)]:[new ft(a,1-l),new ft(u,1-h),new ft(f,1-_),new ft(m,1-p)]}};function bp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends Co{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yn=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],_=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let w=0;w<c;w++){let M=w*h-r;_.push(M,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,M=y+c*(p+1),b=y+1+c*(p+1),v=y+1+c*p;f.push(w,M,v),f.push(M,b,v)}this.setIndex(f),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rr=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new z,_=new ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,u.push(_.x,_.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,w=y,M=y+n+1,b=y+n+2,v=y+1;a.push(w,M,v),a.push(M,b,v)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var us=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,d=new z,f=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],w=p/n,M=o+w*a,b=t*Math.cos(M),v=Math.sqrt(t*t-b*b),g=0;p===0&&o===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;h.x=-v*Math.cos(T),h.y=b,h.z=v*Math.sin(T),_.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+g,1-w),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=u[p][y+1],M=u[p][y],b=u[p+1][y],v=u[p+1][y+1];(p!==0||o>0)&&f.push(w,M,v),(p!==n-1||l<Math.PI)&&f.push(M,b,v)}this.setIndex(f),this.setAttribute("position",new Jt(_,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new z,f=new z,_=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),_.subVectors(f,d).normalize(),u.push(_.x,_.y,_.z),h.push(p/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rh(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Ui(i[e]);for(let s in n)t[s]=n[s]}return t}function Rh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var wu={clone:Ui,merge:We},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ar=class extends En{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ci=class extends En{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $i(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:r=t,a=2*e-n;break;case Ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:o=t,l=2*n-e;break;case Ll:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),x=_*_,m=x*_,p=-d*m+2*d*x-d*_,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*_+1,w=(-1-f)*m+(1.5+f)*x+.5*_,M=f*m-f*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+y*o[c+b]+w*o[l+b]+M*o[h+b];return r}},zo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ko=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-e)/(s-e),x=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*_;return r}let d=a*2,f=t-1;for(let _=0;_!==a;++_){let x=o[c+_],m=o[l+_],p=f*d+_*2,y=h[p],w=h[p+1],M=t*d+_*2,b=u[M],v=u[M+1],g=Cp(n,e,y,b,s);r[_]=Tu(g,x,w,v,m)}return r}};function Tu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ep(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Tu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ep(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$i(e,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$i(t.times,Array),values:$i(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:$i(t.settings.inTangents,Array),outTangents:$i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_d(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let x=e[h+_];if(x!==e[d+_]||x!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=vo;var ni=class extends cn{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Fs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Ho=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Wo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},lr=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends cn{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Fs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends cn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Au=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hr=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cl=new ee,Lh=new z,Dh=new z,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new je,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===is||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ao=new z,lo=new ze,wn=new z,ur=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,lo,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,lo,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ao,lo,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,lo,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new z,Nh=new ft,Uh=new ft,Ne=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var si=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends Zo{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ji=-90,Qi=1,fs=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(ji,Qi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(ji,Qi,t,e);r.layers=this.layers,this.add(r);let o=new Ne(ji,Qi,t,e);o.layers=this.layers,this.add(o);let a=new Ne(ji,Qi,t,e);a.layers=this.layers,this.add(a);let l=new Ne(ji,Qi,t,e);l.layers=this.layers,this.add(l);let c=new Ne(ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Jo=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",Rp=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Pp="[^"+pc.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",mc),Lp=/(WCOD+)?/.source.replace("WCOD",Pp),Dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Up=new RegExp("^"+Ip+Lp+Dp+Np+"$"),Fp=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(t){let e=Up.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Bl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var pr=class extends ti{constructor(t=10,e=10,n=4473924,s=8947848){n=new Ct(n),s=new Ct(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,_=-a;d<=e;d++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new he;u.setAttribute("position",new Jt(l,3)),u.setAttribute("color",new Jt(c,3));let h=new kn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var mr=class extends xn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gc(i,t,e,n){let s=Op(n);switch(e){case nc:return i*t;case xs:return i*t/s.components*s.byteLength;case ra:return i*t/s.components*s.byteLength;case li:return i*t*2/s.components*s.byteLength;case oa:return i*t*2/s.components*s.byteLength;case ic:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case aa:return i*t*4/s.components*s.byteLength;case yr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ua:return Math.max(i,16)*Math.max(t,8)/4;case la:case ha:return Math.max(i,8)*Math.max(t,8)/2;case fa:case da:case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case br:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case La:case Da:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ua:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wr:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(i){switch(i){case Qe:case jl:return{byteLength:1,components:1};case _s:case Ql:case Sn:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case Mn:case na:case fn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],x=h[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:kp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:Hp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:$p,bsdfs:jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:lm,common:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:_m,envmap_common_pars_fragment:xm,envmap_pars_fragment:ym,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:bm,fog_fragment:wm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Em,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:km,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:$m,morphinstance_vertex:jm,morphcolor_vertex:Qm,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:f0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:_0,dithering_pars_fragment:x0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:b0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:E0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:z0,background_frag:k0,backgroundCube_vert:V0,backgroundCube_frag:G0,cube_vert:H0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:Z0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:$0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:_g,sprite_frag:xg},Pt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Pn={basic:{uniforms:We([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:We([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:We([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:We([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:We([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:We([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:We([Pt.points,Pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:We([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:We([Pt.common,Pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:We([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:We([Pt.sprite,Pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:We([Pt.common,Pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:We([Pt.lights,Pt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Pn.physical={uniforms:We([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ba={r:0,b:0,g:0},yg=new ee,Ju=new $t;Ju.set(-1,0,0,0,1,0,0,0,1);function vg(i,t,e,n,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=t.get(w,M)}return w}function _(y){let w=!1,M=f(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new ve(new ls(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Ui(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ju),c.material.toneMapped=le.getTransfer(M.colorSpace)!==de,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ve(new yn(2,2),new Te({name:"BackgroundMaterial",uniforms:Ui(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Ba,dc(i)),e.buffers.color.setClear(Ba.r,Ba.g,Ba.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:_,addToRenderList:x,dispose:p}}function Mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,D,I,R,U){let F=!1,L=h(A,R,I,D);r!==L&&(r=L,c(r.object)),F=f(A,R,I,U),F&&_(A,R,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(A,D,I,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,D,I,R){let U=R.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let L=A.isInstancedMesh===!0?A.id:0,B=F[L];B===void 0&&(B={},F[L]=B);let O=B[I.id];O===void 0&&(O={},B[I.id]=O);let k=O[U];return k===void 0&&(k=d(l()),O[U]=k),k}function d(A){let D=[],I=[],R=[];for(let U=0;U<e;U++)D[U]=0,I[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:R,object:A,attributes:{},index:null}}function f(A,D,I,R){let U=r.attributes,F=D.attributes,L=0,B=I.getAttributes();for(let O in B)if(B[O].location>=0){let H=U[O],Y=F[O];if(Y===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function _(A,D,I,R){let U={},F=D.attributes,L=0,B=I.getAttributes();for(let O in B)if(B[O].location>=0){let H=F[O];H===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(H=A.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),U[O]=Y,L++}r.attributes=U,r.attributesNum=L,r.index=R}function x(){let A=r.newAttributes;for(let D=0,I=A.length;D<I;D++)A[D]=0}function m(A){p(A,0)}function p(A,D){let I=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;I[A]=1,R[A]===0&&(i.enableVertexAttribArray(A),R[A]=1),U[A]!==D&&(i.vertexAttribDivisor(A,D),U[A]=D)}function y(){let A=r.newAttributes,D=r.enabledAttributes;for(let I=0,R=D.length;I<R;I++)D[I]!==A[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function w(A,D,I,R,U,F,L){L===!0?i.vertexAttribIPointer(A,D,I,U,F):i.vertexAttribPointer(A,D,I,R,U,F)}function M(A,D,I,R){x();let U=R.attributes,F=I.getAttributes(),L=D.defaultAttributeValues;for(let B in F){let O=F[B];if(O.location>=0){let k=U[B];if(k===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),k!==void 0){let H=k.normalized,Y=k.itemSize,tt=t.get(k);if(tt===void 0)continue;let q=tt.buffer,it=tt.type,at=tt.bytesPerElement,xt=it===i.INT||it===i.UNSIGNED_INT||k.gpuType===na;if(k.isInterleavedBufferAttribute){let ut=k.data,pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Qt=k.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let It=0;It<O.locationSize;It++)p(O.location+It,ut.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<O.locationSize;It++)m(O.location+It);i.bindBuffer(i.ARRAY_BUFFER,q);for(let It=0;It<O.locationSize;It++)w(O.location+It,Y/O.locationSize,it,H,pt*at,(Qt+Y/O.locationSize*It)*at,xt)}else{if(k.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut,k.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ut=0;ut<O.locationSize;ut++)w(O.location+ut,Y/O.locationSize,it,H,Y*at,Y/O.locationSize*ut*at,xt)}}else if(L!==void 0){let H=L[B];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(O.location,H);break;case 3:i.vertexAttrib3fv(O.location,H);break;case 4:i.vertexAttrib4fv(O.location,H);break;default:i.vertexAttrib1fv(O.location,H)}}}}y()}function b(){E();for(let A in n){let D=n[A];for(let I in D){let R=D[I];for(let U in R){let F=R[U];for(let L in F)u(F[L].object),delete F[L];delete R[U]}}delete n[A]}}function v(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let I in D){let R=D[I];for(let U in R){let F=R[U];for(let L in F)u(F[L].object),delete F[L];delete R[U]}}delete n[A.id]}function g(A){for(let D in n){let I=n[D];for(let R in I){let U=I[R];if(U[A.id]===void 0)continue;let F=U[A.id];for(let L in F)u(F[L].object),delete F[L];delete U[A.id]}}}function S(A){for(let D in n){let I=n[D],R=A.isInstancedMesh===!0?A.id:0,U=I[R];if(U!==void 0){for(let F in U){let L=U[F];for(let B in L)u(L[B].object),delete L[B];delete U[F]}delete I[R],Object.keys(I).length===0&&delete n[D]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Sg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Qe&&g!==fn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:v}}function wg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new rn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,w=y*4,M=p.clippingState||null;l.value=M,M=u(_,d,w,f);for(let b=0;b!==w;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,_){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,_!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==x;++w,M+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Cr=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Pi});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=Be),new fs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Eu=256,Tg=3,Ag=20,Ku=256,$u=16,Eg=3,Cg=new z,Rg=new Ct,ka=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fs(1,10,null),this._boxMesh=new ve(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Rg));let m=new fs(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eu,hc(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===gs?this._setSize(t.image.length===0?Eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),n=Math.log2(t)-Tg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Li||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Ig());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$u);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Eg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ku*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cu(i,t,e){return new Cr(i,{minFilter:vn,generateMipmaps:t,type:Sn,colorSpace:Os,depthBuffer:e})}function Rr(i,t,e){return new Te({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Je,blending:Pi,depthTest:!1,depthWrite:!1})}function Pg(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ku}u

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
	`)}function Ig(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$u}},`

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
	`)}function Lg(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Ru(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pu(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Qo||f===ta)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Cr(_.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Qo||f===ta,x=f===Li||f===gs;if(_||x){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ka(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return _&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ka(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Qo?d.mapping=Li:f===ta&&(d.mapping=gs),d}function l(d){let f=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ng(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(_){let x=_.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(_){let x=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Xs:Ws,M=new w(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){let g=x.array;p=x.version;for(let S=0,E=0;S<y;S+=3){let T=g[S+0],A=g[S+1],D=g[S+2];b[E++]=T,b[E++]=A,b[E++]=A,b[E++]=D,b[E++]=D,b[E++]=T}}else{p=m.version;for(let g=0,S=0;g<y;g+=3){let E=g+0,T=g+1,A=g+2;b[S++]=E,b[S++]=T,b[S++]=T,b[S++]=A,b[S++]=A,b[S++]=E}}M.version=p;let v=r.get(_);v&&t.remove(v),r.set(_,M)}function d(_){let x=r.get(_);if(x){let m=_.index;m!==null&&x.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Fg(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Og(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*b*4*h),g=new ks(v,M,b,h);g.type=fn,g.needsUpdate=!0;let S=w*4;for(let T=0;T<h;T++){let A=m[T],D=p[T],I=y[T],R=M*b*4*T;for(let U=0;U<A.count;U++){let F=U*S;f===!0&&(s.fromBufferAttribute(A,U),v[R+F+0]=s.x,v[R+F+1]=s.y,v[R+F+2]=s.z,v[R+F+3]=0),_===!0&&(s.fromBufferAttribute(D,U),v[R+F+4]=s.x,v[R+F+5]=s.y,v[R+F+6]=s.z,v[R+F+7]=0),x===!0&&(s.fromBufferAttribute(I,U),v[R+F+8]=s.x,v[R+F+9]=s.y,v[R+F+10]=s.z,v[R+F+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new ft(M,b)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function zg(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var kg={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function Vg(i,t,e,n,s,r){let o=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new he;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(u,h),f=new si(-1,1,1,-1,0,1),_=null,x=null,m=!1,p,y=null,w=[],M=!1;this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(b,v)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let v=o.width,g=o.height;w.length>0&&a===null&&(a=new Ze(v,g,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(v,g,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(E=>E.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Vn(v,g),r===!0&&(c.format=Gn,c.type=Di)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let E=0;E<w.length;E++){let T=w[E];T.setSize&&T.setSize(v,g),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===Cn&&w.length===0)return!1;if(y=v,v!==null){let g=v.width,S=v.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return M===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Cn,!0},this.hasRenderPass=function(){return M},this.end=function(b,v){b.toneMapping=p,m=!0;let g=o,S=a;for(let E=0;E<w.length;E++){let T=w[E];T.enabled!==!1&&(T.render(b,S,g,v),T.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,h.defines={},le.getTransfer(_)===de&&(h.defines.SRGB_TRANSFER="");let E=kg[x];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ju=new $e,Qu=new Vn(1,1),tf=new Ys(1),ef=new ks,nf=new bo,sf=new qs,Iu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Re(e,n)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),Re(e,n)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Re(e,n)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Ha(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ha(Qu):r=ju,e.setTexture2D(t||r,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ha(tf):r=sf,e.setTextureCube(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function a_(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function l_(i,t){i.uniform1fv(this.addr,t)}function c_(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function h_(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function u_(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function f_(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d_(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p_(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m_(i,t){i.uniform1iv(this.addr,t)}function g_(i,t){i.uniform2iv(this.addr,t)}function __(i,t){i.uniform3iv(this.addr,t)}function x_(i,t){i.uniform4iv(this.addr,t)}function y_(i,t){i.uniform1uiv(this.addr,t)}function v_(i,t){i.uniform2uiv(this.addr,t)}function M_(i,t){i.uniform3uiv(this.addr,t)}function S_(i,t){i.uniform4uiv(this.addr,t)}function b_(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ha(Qu):o=ju;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function w_(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function T_(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ha(tf):o=sf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function A_(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function E_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Fu(i,t){i.seq.push(t),i.map[t.id]=t}function C_(i,t,e){let n=i.name,s=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),o=_c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fu(e,c===void 0?new yc(a,i,t):new vc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Mc(a),Fu(e,h)),e=h}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);C_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R_=37297,P_=0;function I_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bu=new $t;function L_(i){le._getMatrix(Bu,le.workingColorSpace,i);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Bs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I_(i.getShaderSource(t),a)}else return r}function D_(i,t){let e=L_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N_={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[Jl]:"AgX",[Kl]:"Neutral",[Zl]:"Custom"};function U_(i,t){let e=N_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new z;function F_(){le.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function B_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(k_,V_)}function V_(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(G_,H_)}function H_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var W_={[Ri]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function X_(i){return W_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q_={[gs]:"ENVMAP_MODE_REFRACTION"};function Y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z_={[jo]:"ENVMAP_BLENDING_MULTIPLY",[eu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function J_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Z_[i.combine]||"ENVMAP_BLENDING_NONE"}function K_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=X_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Y_(e),h=J_(e),d=O_(e),f=B_(r),_=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(x=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?re.tonemapping_pars_fragment:"",e.toneMapping!==Cn?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),F_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=Sc(o),o=ku(o,e),o=Vu(o,e),a=Sc(a),a=ku(a,e),a=Vu(a,e),o=Gu(o),a=Gu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+o,w=p+m+a,M=Ou(s,s.VERTEX_SHADER,y),b=Ou(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(b)||"",R=A.trim(),U=D.trim(),F=I.trim(),L=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,b);else{let O=zu(s,M,"vertex"),k=zu(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+O+`
`+k)}else R!==""?Zt("WebGLProgram: Program Info Log:",R):(U===""||F==="")&&(B=!1);B&&(T.diagnostics={runnable:L,programLog:R,vertexShader:{log:U,prefix:x},fragmentShader:{log:F,prefix:m}})}s.deleteShader(M),s.deleteShader(b),g=new ys(s,_),S=z_(s,_)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,R_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}var $_=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wc(t),e.set(t,n)),n}},wc=class{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}};function j_(i){return i===li||i===br||i===wr}function Q_(i,t,e,n,s,r){let o=new Vs,a=new bc,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,E,T,A,D){let I=T.fog,R=A.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=t.get(g.envMap||U,F),B=d[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Zt("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,H=k!==void 0?k.length:0,Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let tt,q,it,at;if(B){let Rt=Pn[B];tt=Rt.vertexShader,q=Rt.fragmentShader}else{tt=g.vertexShader,q=g.fragmentShader;let Rt=a.getVertexShaderStage(g),pe=a.getFragmentShaderStage(g);a.update(g,Rt,pe),it=Rt.id,at=pe.id}let xt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),pt=A.isInstancedMesh===!0,Qt=A.isBatchedMesh===!0,It=!!g.map,Wt=!!g.matcap,Ut=!!L,Z=Ut&&L.isPMREMTexture===!0,ot=!!g.aoMap,ht=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Et=!!g.displacementMap,Lt=!!g.emissiveMap,$=!!g.metalnessMap,Mt=!!g.roughnessMap,Dt=g.anisotropy>0,V=g.clearcoat>0,jt=g.diffuseRoughness>0,Yt=g.dispersion>0,Gt=g.retroreflectivity>0,lt=g.iridescence>0,Ot=g.sheen>0,Ft=g.transmission>0,Xt=Dt&&!!g.anisotropyMap,N=V&&!!g.clearcoatMap,C=V&&!!g.clearcoatNormalMap,X=V&&!!g.clearcoatRoughnessMap,ct=jt&&!!g.diffuseRoughnessMap,Q=lt&&!!g.iridescenceMap,gt=lt&&!!g.iridescenceThicknessMap,dt=Ot&&!!g.sheenColorMap,nt=Ot&&!!g.sheenRoughnessMap,st=!!g.specularMap,St=!!g.specularColorMap,G=!!g.specularIntensityMap,rt=Ft&&!!g.transmissionMap,et=Ft&&!!g.thicknessMap,bt=!!g.gradientMap,vt=!!g.alphaMap,_t=g.alphaTest>0,zt=!!g.alphaHash,ie=!!g.extensions,yt=Cn;g.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let qt=Z?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ne={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:tt,fragmentShader:q,defines:g.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:Qt,batchingColor:Qt&&A._colorsTexture!==null,instancing:pt,instancingColor:pt&&A.instanceColor!==null,instancingMorph:pt&&A.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:Wt,envMap:Ut,envMapMode:Ut&&L.mapping,envMapPMREM:Z,envMapMaxLod:Z?qt.length-1:null,envMapSize:Z?qt[0].width:null,aoMap:ot,lightMap:ht,bumpMap:Tt,normalMap:mt,displacementMap:Et,emissiveMap:Lt,normalMapObjectSpace:mt&&g.normalMapType===ru,normalMapTangentSpace:mt&&g.normalMapType===Tr,packedNormalMap:mt&&g.normalMapType===Tr&&j_(g.normalMap.format),metalnessMap:$,roughnessMap:Mt,anisotropy:Dt,anisotropyMap:Xt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:jt,diffuseRoughnessMap:ct,dispersion:Yt,retroreflection:Gt,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:gt,sheen:Ot,sheenColorMap:dt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:St,specularIntensityMap:G,transmission:Ft,transmissionMap:rt,thicknessMap:et,gradientMap:bt,opaque:g.transparent===!1&&g.blending===ms&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:_t,alphaHash:zt,combine:g.combine,mapUv:It&&f(g.map.channel),aoMapUv:ot&&f(g.aoMap.channel),lightMapUv:ht&&f(g.lightMap.channel),bumpMapUv:Tt&&f(g.bumpMap.channel),normalMapUv:mt&&f(g.normalMap.channel),displacementMapUv:Et&&f(g.displacementMap.channel),emissiveMapUv:Lt&&f(g.emissiveMap.channel),metalnessMapUv:$&&f(g.metalnessMap.channel),roughnessMapUv:Mt&&f(g.roughnessMap.channel),anisotropyMapUv:Xt&&f(g.anisotropyMap.channel),clearcoatMapUv:N&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(g.sheenRoughnessMap.channel),specularMapUv:st&&f(g.specularMap.channel),specularColorMapUv:St&&f(g.specularColorMap.channel),specularIntensityMapUv:G&&f(g.specularIntensityMap.channel),transmissionMapUv:rt&&f(g.transmissionMap.channel),thicknessMapUv:et&&f(g.thicknessMap.channel),alphaMapUv:vt&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(mt||Dt),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!R.attributes.uv&&(It||vt),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===de,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===de,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function x(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)S.push(E),S.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let S=d[g.type],E;if(S){let T=Pn[S];E=wu.clone(T.uniforms)}else E=g.uniforms;return E}function w(g,S){let E=u.get(S);return E!==void 0?++E.usedTimes:(E=new K_(i,S,g,s),c.push(E),u.set(S,E)),E}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function v(){a.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:v}}function tx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,x,m,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=_,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=p),t++,y}function l(d,f,_,x,m,p,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,_,x,m,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(d,f,_,x,m,p){let y=a(d,f,_,x,m,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||ex),n.length>1&&n.sort(f||Wu),s.length>1&&s.sort(f||Wu)}function h(){for(let d=t,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xu,i.set(n,[o])):s>=r.length?(o=new Xu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ct};break;case"SpotLight":e={position:new z,direction:new z,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rx=0;function ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ax(i){let t=new ix,e=sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ee,o=new ee;function a(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,_=0,x=0,m=0,p=0,y=0,w=0,M=0,b=0,v=0,g=0,S=0,E=0,T=0;c.sort(ox);for(let D=0,I=c.length;D<I;D++){let R=c[D],U=R.color,F=R.intensity,L=R.distance,B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===li?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*F,h+=U.g*F,d+=U.b*F;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],F);T++}else if(R.isSunLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[_]=H,n.sunShadowMap[_]=B;let Y=k.getViewportCount();for(let tt=0;tt<Y;tt++)n.sunShadowMatrix[x+tt]=k.getMatrix(tt),n.sunShadowCascade[x+tt]=k._cascadeData[tt];x+=Y,_++}n.sun[f]=O,f++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=O,m++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(U).multiplyScalar(F),O.distance=L,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[y]=O;let k=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,k.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[y]=k.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=B,g++}y++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(U).multiplyScalar(F),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=O,w++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let k=R.shadow,H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=R.shadow.matrix,v++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(F),O.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[M]=O,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==w||A.hemiLength!==M||A.numSunShadows!==_||A.numDirectionalShadows!==b||A.numPointShadows!==v||A.numSpotShadows!==g||A.numSpotMaps!==S||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=y,A.rectAreaLength=w,A.hemiLength=M,A.numSunShadows=_,A.numDirectionalShadows=b,A.numPointShadows=v,A.numSpotShadows=g,A.numSpotMaps=S,A.numLightProbes=T,n.version=rx++)}function l(c,u){let h=0,d=0,f=0,_=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),_++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function qu(i){let t=new ax(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qu(i),t.set(s,[a])):r>=o.length?(a=new qu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`,ux=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],fx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Yu=new ee,Ar=new z,xc=new z;function dx(i,t,e){let n=new je,s=new ft,r=new ft,o=new _e,a=new Fo,l=new Oo,c={},u=e.maxTextureSize,h={[ai]:Je,[Je]:ai,[ye]:ye},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new he;_.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let p=this.type;this.render=function(v,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Bh&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=p!==this.type;I&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=v.length;R<U;R++){let F=v[R],L=F.shadow;if(L===void 0){Zt("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let B=L.getFrameExtents();s.multiply(B),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,L.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ps){if(F.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ze(s.x,s.y,{format:li,type:Sn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new Vn(s.x,s.y,fn),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=Bn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ue,L.map.depthTexture.magFilter=Ue}else F.isPointLight?(L.map=new Cr(s.x),L.map.depthTexture=new Ys(s.x,Mn)):(L.map=new Ze(s.x,s.y),L.map.depthTexture=new Vn(s.x,s.y,Mn)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=Bn,this.type===Ri?(L.map.depthTexture.compareFunction=O?rc:sc,L.map.depthTexture.minFilter=Be,L.map.depthTexture.magFilter=Be):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ue,L.map.depthTexture.magFilter=Ue);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();F.isPointLight!==!0&&L.updateMatrices(F,S);let H=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let Y=0;Y<k;Y++){let tt=L.getCamera(Y);if(F.isPointLight){let q=L.camera,it=L.matrix,at=F.distance||q.far;at!==q.far&&(q.far=at,q.updateProjectionMatrix()),Ar.setFromMatrixPosition(F.matrixWorld),q.position.copy(Ar),xc.copy(q.position),xc.add(ux[Y]),q.up.copy(fx[Y]),q.lookAt(xc),q.updateMatrixWorld(),it.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Yu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Yu,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(L.map),i.clear());let q=L.getViewport(Y);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(o)}n=L.getFrustum(Y),M(g,S,tt,F,H,this.type)}L.isPointLightShadow!==!0&&this.type===ps&&y(L,S),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,A)};function y(v,g){let S=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ze(s.x,s.y,{format:li,type:Sn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,S,f,x,null)}function w(v,g,S,E){let T=null,A=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)T=A;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=T.uuid,I=g.uuid,R=c[D];R===void 0&&(R={},c[D]=R);let U=R[I];U===void 0&&(U=T.clone(),R[I]=U,g.addEventListener("dispose",b)),T=U}if(T.visible=g.visible,T.wireframe=g.wireframe,E===ps?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=S}return T}function M(v,g,S,E,T,A){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&A===ps)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let R=t.update(v),U=v.material;if(Array.isArray(U)){let F=R.groups;for(let L=0,B=F.length;L<B;L++){let O=F[L],k=U[O.materialIndex];if(k&&k.visible){let H=w(v,k,E,A);v.onBeforeShadow(i,v,g,S,R,H,O),i.renderBufferDirect(S,null,R,H,v,O),v.onAfterShadow(i,v,g,S,R,H,O)}}}else if(U.visible){let F=w(v,U,E,A);v.onBeforeShadow(i,v,g,S,R,F,null),i.renderBufferDirect(S,null,R,F,v,null),v.onAfterShadow(i,v,g,S,R,F,null)}}let I=v.children;for(let R=0,U=I.length;R<U;R++)M(I[R],g,S,E,T,A)}function b(v){v.target.removeEventListener("dispose",b);for(let S in c){let E=c[S],T=v.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function px(i,t){function e(){let G=!1,rt=new _e,et=null,bt=new _e(0,0,0,0);return{setMask:function(vt){et!==vt&&!G&&(i.colorMask(vt,vt,vt,vt),et=vt)},setLocked:function(vt){G=vt},setClear:function(vt,_t,zt,ie,yt){yt===!0&&(vt*=ie,_t*=ie,zt*=ie),rt.set(vt,_t,zt,ie),bt.equals(rt)===!1&&(i.clearColor(vt,_t,zt,ie),bt.copy(rt))},reset:function(){G=!1,et=null,bt.set(-1,0,0,0)}}}function n(){let G=!1,rt=!1,et=null,bt=null,vt=null;return{setReversed:function(_t){if(rt!==_t){let zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),rt=_t;let ie=vt;vt=null,this.setClear(ie)}},getReversed:function(){return rt},setTest:function(_t){_t?ut(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(_t){et!==_t&&!G&&(i.depthMask(_t),et=_t)},setFunc:function(_t){if(rt&&(_t=gu[_t]),bt!==_t){switch(_t){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){vt!==_t&&(vt=_t,rt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){G=!1,et=null,bt=null,vt=null,rt=!1}}}function s(){let G=!1,rt=null,et=null,bt=null,vt=null,_t=null,zt=null,ie=null,yt=null;return{setTest:function(qt){G||(qt?ut(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(qt){rt!==qt&&!G&&(i.stencilMask(qt),rt=qt)},setFunc:function(qt,ne,Rt){(et!==qt||bt!==ne||vt!==Rt)&&(i.stencilFunc(qt,ne,Rt),et=qt,bt=ne,vt=Rt)},setOp:function(qt,ne,Rt){(_t!==qt||zt!==ne||ie!==Rt)&&(i.stencilOp(qt,ne,Rt),_t=qt,zt=ne,ie=Rt)},setLocked:function(qt){G=qt},setClear:function(qt){yt!==qt&&(i.clearStencil(qt),yt=qt)},reset:function(){G=!1,rt=null,et=null,bt=null,vt=null,_t=null,zt=null,ie=null,yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,_=[],x=null,m=!1,p=null,y=null,w=null,M=null,b=null,v=null,g=null,S=new Ct(0,0,0),E=0,T=!1,A=null,D=null,I=null,R=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let k=null,H={},Y=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),q=new _e().fromArray(Y),it=new _e().fromArray(tt);function at(G,rt,et,bt){let vt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(G,_t),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(rt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return _t}let xt={};xt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(es),Tt(!1),mt(kl),ut(i.CULL_FACE),ot(Pi);function ut(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function pt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Qt(G,rt){return d[G]!==rt?(i.bindFramebuffer(G,rt),d[G]=rt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function It(G,rt){let et=_,bt=!1;if(G){et=f.get(rt),et===void 0&&(et=[],f.set(rt,et));let vt=G.textures;if(et.length!==vt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,zt=vt.length;_t<zt;_t++)et[_t]=i.COLOR_ATTACHMENT0+_t;et.length=vt.length,bt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,bt=!0);bt&&i.drawBuffers(et)}function Wt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let Ut={[Ii]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};Ut[Vh]=i.MIN,Ut[Gh]=i.MAX;let Z={[Hh]:i.ZERO,[$o]:i.ONE,[Wh]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[_r]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(G,rt,et,bt,vt,_t,zt,ie,yt,qt){if(G===Pi){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(ut(i.BLEND),m=!0),G!==Ko){if(G!==p||qt!==T){if((y!==Ii||b!==Ii)&&(i.blendEquation(i.FUNC_ADD),y=Ii,b=Ii),qt)switch(G){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",G);break}else switch(G){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",G);break}w=null,M=null,v=null,g=null,S.set(0,0,0),E=0,p=G,T=qt}return}vt=vt||rt,_t=_t||et,zt=zt||bt,(rt!==y||vt!==b)&&(i.blendEquationSeparate(Ut[rt],Ut[vt]),y=rt,b=vt),(et!==w||bt!==M||_t!==v||zt!==g)&&(i.blendFuncSeparate(Z[et],Z[bt],Z[_t],Z[zt]),w=et,M=bt,v=_t,g=zt),(ie.equals(S)===!1||yt!==E)&&(i.blendColor(ie.r,ie.g,ie.b,yt),S.copy(ie),E=yt),p=G,T=!1}function ht(G,rt){G.side===ye?pt(i.CULL_FACE):ut(i.CULL_FACE);let et=G.side===Je;rt&&(et=!et),Tt(et),G.blending===ms&&G.transparent===!1?ot(Pi):ot(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let bt=G.stencilWrite;a.setTest(bt),bt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Lt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function mt(G){G!==Fh?(ut(i.CULL_FACE),G!==D&&(G===kl?i.cullFace(i.BACK):G===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),D=G}function Et(G){G!==I&&(L&&i.lineWidth(G),I=G)}function Lt(G,rt,et){G?(ut(i.POLYGON_OFFSET_FILL),(R!==rt||U!==et)&&(R=rt,U=et,o.getReversed()&&(rt=-rt,et=-et),i.polygonOffset(rt,et))):pt(i.POLYGON_OFFSET_FILL)}function $(G){G?ut(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Mt(G){G===void 0&&(G=i.TEXTURE0+F-1),k!==G&&(i.activeTexture(G),k=G)}function Dt(G,rt,et){et===void 0&&(k===null?et=i.TEXTURE0+F-1:et=k);let bt=H[et];bt===void 0&&(bt={type:void 0,texture:void 0},H[et]=bt),(bt.type!==G||bt.texture!==rt)&&(k!==et&&(i.activeTexture(et),k=et),i.bindTexture(G,rt||xt[G]),bt.type=G,bt.texture=rt)}function V(){let G=H[k];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function lt(){try{i.texSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Xt(){try{i.texStorage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function N(){try{i.texStorage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function C(){try{i.texImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function X(){try{i.texImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function ct(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function Q(G,rt){h[G]!==rt&&(i.pixelStorei(G,rt),h[G]=rt)}function gt(G){q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function dt(G){it.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),it.copy(G))}function nt(G,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let bt=et.get(G);bt===void 0&&(bt=i.getUniformBlockIndex(rt,G.name),i.uniformBlockBinding(rt,bt,bt),et.set(G,bt))}function st(G,rt,et){let vt=c.get(rt).get(G);l[vt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,et),l[vt]=et)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,H={},d={},l={},f=new WeakMap,_=[],x=null,m=!1,p=null,y=null,w=null,M=null,b=null,v=null,g=null,S=new Ct(0,0,0),E=0,T=!1,A=null,D=null,I=null,R=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:pt,bindFramebuffer:Qt,drawBuffers:It,useProgram:Wt,setBlending:ot,setMaterial:ht,setFlipSided:Tt,setCullFace:mt,setLineWidth:Et,setPolygonOffset:Lt,setScissorTest:$,activeTexture:Mt,bindTexture:Dt,unbindTexture:V,compressedTexImage2D:jt,compressedTexImage3D:Yt,texImage2D:C,texImage3D:X,pixelStorei:Q,getParameter:ct,updateUBOMapping:nt,uniformBlockBinding:st,texStorage2D:Xt,texStorage3D:N,texSubImage2D:Gt,texSubImage3D:lt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ft,scissor:gt,viewport:dt,reset:St}}function mx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,h=new Set,d,f=new WeakMap,_=new Set,x=new FinalizationRegistry(N=>_.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,C){return m?new OffscreenCanvas(N,C):zs("canvas")}function y(N,C,X){let ct=1,Q=Xt(N);if((Q.width>X||Q.height>X)&&(ct=X/Math.max(Q.width,Q.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let gt=Math.floor(ct*Q.width),dt=Math.floor(ct*Q.height);d===void 0&&(d=p(gt,dt));let nt=C?p(gt,dt):d;return nt.width=gt,nt.height=dt,nt.getContext("2d").drawImage(N,0,0,gt,dt),Zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+gt+"x"+dt+")."),nt}else return"data"in N&&Zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function w(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,C,X,ct,Q,gt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt;ct&&(dt=t.get("EXT_texture_norm16"),dt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=C;if(C===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.R16_EXT),X===i.SHORT&&dt&&(nt=dt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),C===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RG16_EXT),X===i.SHORT&&dt&&(nt=dt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGB16_EXT),X===i.SHORT&&dt&&(nt=dt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),C===i.RGBA){let st=gt?Bs:le.getTransfer(Q);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=st===de?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGBA16_EXT),X===i.SHORT&&dt&&(nt=dt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(N,C){let X;return N?C===null||C===Mn||C===Di?X=i.DEPTH24_STENCIL8:C===fn?X=i.DEPTH32F_STENCIL8:C===_s&&(X=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Mn||C===Di?X=i.DEPTH_COMPONENT24:C===fn?X=i.DEPTH_COMPONENT32F:C===_s&&(X=i.DEPTH_COMPONENT16),X}function S(N,C){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ue&&N.minFilter!==Be?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function E(N){let C=new WeakRef(N);n.get(N).__ref=C,_.add(C),x.register(N,C,C)}function T(N){let C=n.get(N).__ref;C!==void 0&&(_.delete(C),x.unregister(C))}function A(N){I(N.target)}function D(N){R(N.target)}function I(N){N.removeEventListener("dispose",A),T(N),F(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function R(N){N.removeEventListener("dispose",D),T(N),B(N)}function U(){for(let N of _){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):I(C))}_.clear(),h.clear()}function F(N){let C=n.get(N);if(C.__webglInit===void 0)return;let X=N.source,ct=f.get(X);if(ct){let Q=ct[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&L(N),Object.keys(ct).length===0&&f.delete(X)}n.remove(N)}function L(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let X=N.source,ct=f.get(X);delete ct[C.__cacheKey],o.memory.textures--}function B(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&I(X),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let gt=0;gt<C.__webglFramebuffer[Q].length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[Q][gt]);else i.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)i.deleteFramebuffer(C.__webglFramebuffer[Q]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ct=N.textures;for(let Q=0,gt=ct.length;Q<gt;Q++){let dt=n.get(ct[Q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(ct[Q])}n.remove(N)}let O=0;function k(){O=0}function H(){return O}function Y(N){O=N}function tt(){let N=O;return N>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,N}function q(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function it(N,C){let X=n.get(N);if(N.isVideoTexture&&Ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ct=N.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(X,N,C);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function at(N,C){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ht(X,N,C);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function xt(N,C){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ht(X,N,C);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function ut(N,C){let X=n.get(N);if(N.version>0&&X.__version!==N.version){Tt(X,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let pt={[ns]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Qt={[Ue]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},It={[au]:i.NEVER,[oc]:i.ALWAYS,[lu]:i.LESS,[sc]:i.LEQUAL,[cu]:i.EQUAL,[rc]:i.GEQUAL,[hu]:i.GREATER,[uu]:i.NOTEQUAL};function Wt(N,C){if(C.type===fn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Be||C.magFilter===ea||C.magFilter===xr||C.magFilter===vn||C.minFilter===Be||C.minFilter===ea||C.minFilter===xr||C.minFilter===vn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,pt[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,pt[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,pt[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Qt[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Qt[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,It[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ue||C.minFilter!==xr&&C.minFilter!==vn||C.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ut(N,C){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",A),E(C));let ct=C.source,Q=f.get(ct);Q===void 0&&(Q={},f.set(ct,Q));let gt=q(C);if(gt!==N.__cacheKey){Q[gt]===void 0&&(Q[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[gt].usedTimes++;let dt=Q[N.__cacheKey];dt!==void 0&&(Q[N.__cacheKey].usedTimes--,dt.usedTimes===0&&L(C)),N.__cacheKey=gt,N.__webglTexture=Q[gt].texture}return X}function Z(N,C,X){return Math.floor(Math.floor(N/X)/C)}function ot(N,C,X,ct){let gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,ct,C.data);else{gt.sort((G,rt)=>G.start-rt.start);let dt=0;for(let G=1;G<gt.length;G++){let rt=gt[dt],et=gt[G],bt=rt.start+rt.count,vt=Z(et.start,C.width,4),_t=Z(rt.start,C.width,4);et.start<=bt+1&&vt===_t&&Z(et.start+et.count-1,C.width,4)===vt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++dt,gt[dt]=et)}gt.length=dt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let G=0,rt=gt.length;G<rt;G++){let et=gt[G],bt=Math.floor(et.start/4),vt=Math.ceil(et.count/4),_t=bt%C.width,zt=Math.floor(bt/C.width),ie=vt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,_t,zt,ie,yt,X,ct,C.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ht(N,C,X){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let Q=Ut(N,C),gt=C.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+X);let dt=n.get(gt);if(gt.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let yt=le.getPrimaries(le.workingColorSpace),qt=C.colorSpace===Hn?null:le.getPrimaries(C.colorSpace),ne=C.colorSpace===Hn||yt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let st=y(C.image,!1,s.maxTextureSize);st=Ft(C,st);let St=r.convert(C.format,C.colorSpace),G=r.convert(C.type),rt=v(C.internalFormat,St,G,C.normalized,C.colorSpace,C.isVideoTexture);Wt(ct,C);let et,bt=C.mipmaps,vt=C.isVideoTexture!==!0,_t=dt.__version===void 0||Q===!0,zt=gt.dataReady,ie=S(C,st);if(C.isDepthTexture)rt=g(C.format===Gn,C.type),_t&&(vt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,St,G,null));else if(C.isDataTexture)if(bt.length>0){vt&&_t&&e.texStorage2D(i.TEXTURE_2D,ie,rt,bt[0].width,bt[0].height);for(let yt=0,qt=bt.length;yt<qt;yt++)et=bt[yt],vt?zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,St,G,et.data):e.texImage2D(i.TEXTURE_2D,yt,rt,et.width,et.height,0,St,G,et.data);C.generateMipmaps=!1}else vt?(_t&&e.texStorage2D(i.TEXTURE_2D,ie,rt,st.width,st.height),zt&&ot(C,st,St,G)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,St,G,st.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){vt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,bt[0].width,bt[0].height,st.depth);for(let yt=0,qt=bt.length;yt<qt;yt++)if(et=bt[yt],C.format!==bn)if(St!==null)if(vt){if(zt)if(C.layerUpdates.size>0){let ne=gc(et.width,et.height,C.format,C.type);for(let Rt of C.layerUpdates){let pe=et.data.subarray(Rt*ne/et.data.BYTES_PER_ELEMENT,(Rt+1)*ne/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Rt,et.width,et.height,1,St,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,st.depth,St,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,rt,et.width,et.height,st.depth,0,et.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,st.depth,St,G,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,rt,et.width,et.height,st.depth,0,St,G,et.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{vt&&_t&&e.texStorage2D(i.TEXTURE_2D,ie,rt,bt[0].width,bt[0].height);for(let yt=0,qt=bt.length;yt<qt;yt++)et=bt[yt],C.format!==bn?St!==null?vt?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,St,et.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,rt,et.width,et.height,0,et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,St,G,et.data):e.texImage2D(i.TEXTURE_2D,yt,rt,et.width,et.height,0,St,G,et.data)}else if(C.isDataArrayTexture)if(vt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,st.width,st.height,st.depth),zt)if(C.layerUpdates.size>0){let yt=gc(st.width,st.height,C.format,C.type);for(let qt of C.layerUpdates){let ne=st.data.subarray(qt*yt/st.data.BYTES_PER_ELEMENT,(qt+1)*yt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,st.width,st.height,1,St,G,ne)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,G,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,St,G,st.data);else if(C.isData3DTexture)vt?(_t&&e.texStorage3D(i.TEXTURE_3D,ie,rt,st.width,st.height,st.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,G,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,St,G,st.data);else if(C.isFramebufferTexture){if(_t)if(vt)e.texStorage2D(i.TEXTURE_2D,ie,rt,st.width,st.height);else{let yt=st.width,qt=st.height;for(let ne=0;ne<ie;ne++)e.texImage2D(i.TEXTURE_2D,ne,rt,yt,qt,0,St,G,null),yt>>=1,qt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),st.parentNode!==yt){yt.appendChild(st),h.add(C),yt.onpaint=qt=>{let ne=qt.changedElements;for(let Rt of h)ne.includes(Rt.image)&&(Rt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let ne=i.RGBA,Rt=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Rt,pe,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(vt&&_t){let yt=Xt(bt[0]);e.texStorage2D(i.TEXTURE_2D,ie,rt,yt.width,yt.height)}for(let yt=0,qt=bt.length;yt<qt;yt++)et=bt[yt],vt?zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,G,et):e.texImage2D(i.TEXTURE_2D,yt,rt,St,G,et);C.generateMipmaps=!1}else if(vt){if(_t){let yt=Xt(st);e.texStorage2D(i.TEXTURE_2D,ie,rt,yt.width,yt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,G,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,St,G,st);w(C)&&C.mipmapsAutoUpdate===!0&&M(ct),dt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Tt(N,C,X){if(C.image.length!==6)return;let ct=Ut(N,C),Q=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let gt=n.get(Q);if(Q.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let dt=le.getPrimaries(le.workingColorSpace),nt=C.colorSpace===Hn?null:le.getPrimaries(C.colorSpace),st=C.colorSpace===Hn||dt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let St=C.isCompressedTexture||C.image[0].isCompressedTexture,G=C.image[0]&&C.image[0].isDataTexture,rt=[];for(let Rt=0;Rt<6;Rt++)!St&&!G?rt[Rt]=y(C.image[Rt],!0,s.maxCubemapSize):rt[Rt]=G?C.image[Rt].image:C.image[Rt],rt[Rt]=Ft(C,rt[Rt]);let et=rt[0],bt=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),_t=v(C.internalFormat,bt,vt,C.normalized,C.colorSpace),zt=C.isVideoTexture!==!0,ie=gt.__version===void 0||ct===!0,yt=Q.dataReady,qt=S(C,et);Wt(i.TEXTURE_CUBE_MAP,C);let ne;if(C.isDepthTexture){if(_t=g(C.format===Gn,C.type),ie)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,et.width,et.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,et.width,et.height,0,bt,vt,null)}else if(St){zt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,et.width,et.height);for(let Rt=0;Rt<6;Rt++){ne=rt[Rt].mipmaps;for(let pe=0;pe<ne.length;pe++){let Ie=ne[pe];C.format!==bn?bt!==null?zt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,Ie.width,Ie.height,bt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,_t,Ie.width,Ie.height,0,Ie.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,Ie.width,Ie.height,bt,vt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,_t,Ie.width,Ie.height,0,bt,vt,Ie.data)}}}else{if(ne=C.mipmaps,zt&&ie){ne.length>0&&qt++;let Rt=Xt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(G){zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,rt[Rt].width,rt[Rt].height,bt,vt,rt[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,rt[Rt].width,rt[Rt].height,0,bt,vt,rt[Rt].data);for(let pe=0;pe<ne.length;pe++){let qn=ne[pe].image[Rt].image;zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,qn.width,qn.height,bt,vt,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,_t,qn.width,qn.height,0,bt,vt,qn.data)}}else{zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,bt,vt,rt[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,bt,vt,rt[Rt]);for(let pe=0;pe<ne.length;pe++){let Ie=ne[pe];zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,bt,vt,Ie.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,_t,bt,vt,Ie.image[Rt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=Q.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function mt(N,C,X,ct,Q,gt){let dt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),st=v(X.internalFormat,dt,nt,X.normalized,X.colorSpace),St=n.get(C),G=n.get(X);if(G.__renderTarget=C,!St.__hasExternalTextures){let rt=Math.max(1,C.width>>gt),et=Math.max(1,C.height>>gt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,gt,st,rt,et,C.depth,0,dt,nt,null):e.texImage2D(Q,gt,st,rt,et,0,dt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,G.__webglTexture,0,Gt(C)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,G.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(N,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let ct=C.depthTexture,Q=ct&&ct.isDepthTexture?ct.type:null,gt=g(C.stencilBuffer,Q),dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(C),gt,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(C),gt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,N)}else{let ct=C.textures;for(let Q=0;Q<ct.length;Q++){let gt=ct[Q],dt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),st=v(gt.internalFormat,dt,nt,gt.normalized,gt.colorSpace);lt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(C),st,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(C),st,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,st,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(N,C,X){let ct=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(C.depthTexture);Q.__renderTarget=C;let gt=ct?C.depthTexture.image[0]:C.depthTexture.image;(!Q.__webglTexture||gt.width!==C.width||gt.height!==C.height)&&(gt.width=C.width,gt.height=C.height,C.depthTexture.needsUpdate=!0),ct?ut(C.depthTexture,0):it(C.depthTexture,0);let dt=Q.__webglTexture,nt=Gt(C),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,St=C.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Bn)lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,st,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,st,dt,0);else if(C.depthTexture.format===Gn)lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,st,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,st,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(N){let C=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",Q)};ct.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=ct}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)Lt(C.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?Lt(C.__webglFramebuffer[0],N,0):Lt(C.__webglFramebuffer,N,0);else if(X){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),Et(C.__webglDepthbuffer[ct],N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,gt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Et(C.__webglDepthbuffer,N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(N,C,X){let ct=n.get(N);C!==void 0&&mt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$(N)}function Dt(N){let C=N.texture,X=n.get(N),ct=n.get(C);N.addEventListener("dispose",D),E(N);let Q=N.textures,gt=N.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,o.memory.textures++),gt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let st=0;st<C.mipmaps.length;st++)X.__webglFramebuffer[nt][st]=i.createFramebuffer()}else X.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<C.mipmaps.length;nt++)X.__webglFramebuffer[nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(dt)for(let nt=0,st=Q.length;nt<st;nt++){let St=n.get(Q[nt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&lt(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<Q.length;nt++){let st=Q[nt];X.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let St=r.convert(st.format,st.colorSpace),G=r.convert(st.type),rt=v(st.internalFormat,St,G,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),et=Gt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,rt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,C);for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0)for(let st=0;st<C.mipmaps.length;st++)mt(X.__webglFramebuffer[nt][st],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else mt(X.__webglFramebuffer[nt],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);w(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let nt=0,st=Q.length;nt<st;nt++){let St=Q[nt],G=n.get(St),rt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,G.__webglTexture),Wt(rt,St),mt(X.__webglFramebuffer,N,St,i.COLOR_ATTACHMENT0+nt,rt,0),w(St)&&M(rt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ct.__webglTexture),Wt(nt,C),C.mipmaps.length>0)for(let st=0;st<C.mipmaps.length;st++)mt(X.__webglFramebuffer[st],N,C,i.COLOR_ATTACHMENT0,nt,st);else mt(X.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,nt,0);w(C)?M(nt):C.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&$(N)}function V(N){let C=N.textures;for(let X=0,ct=C.length;X<ct;X++){let Q=C[X];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let gt=b(N),dt=n.get(Q).__webglTexture;e.bindTexture(gt,dt),M(gt),e.unbindTexture()}}}let jt=[];function Yt(N){if(N.samples>0){if(lt(N)===!1){let C=N.textures,X=N.width,ct=N.height,Q=i.COLOR_BUFFER_BIT,gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(N),nt=C.length>1;if(nt)for(let St=0;St<C.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let St=0;St<C.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[St]);let G=n.get(C[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,X,ct,0,0,X,ct,Q,i.NEAREST),l===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&jt.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<C.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,dt.__webglColorRenderbuffer[St]);let G=n.get(C[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Gt(N){return Math.min(s.maxSamples,N.samples)}function lt(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ot(N){let C=o.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Ft(N,C){let X=N.colorSpace,ct=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Os&&X!==Hn&&(le.getTransfer(X)===de?(ct!==bn||Q!==Qe)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",X)),C}function Xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=k,this.getTextureUnits=H,this.setTextureUnits=Y,this.setTexture2D=it,this.setTexture2DArray=at,this.setTexture3D=xt,this.setTextureCube=ut,this.rebindTextures=Mt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=lt,this.dispose=U}function gx(i,t){function e(n,s=Hn){let r,o=le.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===bn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===xs)return i.RED;if(n===ra)return i.RED_INTEGER;if(n===li)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===aa)return i.RGBA_INTEGER;if(n===yr||n===vr||n===Mr||n===Sr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===da||n===pa||n===ma||n===ga||n===br||n===_a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===da)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ma)return r.COMPRESSED_R11_EAC;if(n===ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===_a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xa||n===ya||n===va||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Pa||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Da||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===La)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ua||n===Fa||n===wr||n===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends xn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",m=new Tc,p={},y=e.getContextAttributes(),w=null,M=null,b=[],v=[],g=new ft,S=null,E=null,T=new Ne;T.viewport=new _e;let A=new Ne;A.viewport=new _e;let D=[T,A],I=new Jo,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=b[q];return it===void 0&&(it=new as,b[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=b[q];return it===void 0&&(it=new as,b[q]=it),it.getGripSpace()},this.getHand=function(q){let it=b[q];return it===void 0&&(it=new as,b[q]=it),it.getHandSpace()};function F(q){let it=v.indexOf(q.inputSource);if(it===-1)return;let at=b[it];at!==void 0&&(at.update(q.inputSource,q.frame,c||o),at.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let q=0;q<b.length;q++){let it=v[q];it!==null&&(v[q]=null,b[q].disconnect(it))}R=null,U=null,m.reset();for(let q in p)delete p[q];if(t.setRenderTarget(w),f=null,d=null,h=null,s=null,M=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,xt=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?Gn:Bn,xt=y.stencil?Di:Mn);let pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ze(d.textureWidth,d.textureHeight,{format:bn,type:Qe,depthTexture:new Vn(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ze(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(q){for(let it=0;it<q.removed.length;it++){let at=q.removed[it],xt=v.indexOf(at);xt>=0&&(v[xt]=null,b[xt].disconnect(at))}for(let it=0;it<q.added.length;it++){let at=q.added[it],xt=v.indexOf(at);if(xt===-1){for(let pt=0;pt<b.length;pt++)if(pt>=v.length){v.push(at),xt=pt;break}else if(v[pt]===null){v[pt]=at,xt=pt;break}if(xt===-1)break}let ut=b[xt];ut&&ut.connect(at)}}function O(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,at=q.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(at=m.depthFar)),I.near=A.near=T.near=it,I.far=A.far=T.far=at,(R!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,U=I.far),I.layers.mask=q.layers.mask|6,T.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let xt=q.parent,ut=I.cameras;O(I,xt);for(let pt=0;pt<ut.length;pt++)O(ut[pt],xt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),k(q,I,xt)};function k(q,it,at){at===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let H=null;function Y(q,it){if(u=it.getViewerPose(c||o),_=it,u!==null){let at=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;at.length!==I.cameras.length&&(I.cameras.length=0,xt=!0);for(let It=0;It<at.length;It++){let Wt=at[It],Ut=null;if(f!==null)Ut=f.getViewport(Wt);else{let ot=h.getViewSubImage(d,Wt);Ut=ot.viewport,It===0&&(t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M))}let Z=D[It];Z===void 0&&(Z=new Ne,Z.layers.enable(It),Z.viewport=new _e,D[It]=Z),Z.matrix.fromArray(Wt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Wt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),It===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xt===!0&&I.cameras.push(Z)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let It=h.getDepthInformation(at[0]);It&&It.isValid&&It.texture&&m.init(It,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let It=0;It<at.length;It++){let Wt=at[It].camera;if(Wt){let Ut=p[Wt];Ut||(Ut=new Zs,p[Wt]=Ut);let Z=h.getCameraImage(Wt);Ut.sourceTexture=Z}}}}for(let at=0;at<b.length;at++){let xt=v[at],ut=b[at];xt!==null&&ut!==void 0&&ut.update(xt,it,c||o)}H&&H(q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),_=null}let tt=new Zu;tt.setAnimationLoop(Y),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}},yx=new ee,rf=new $t;rf.set(-1,0,0,0,1,0,0,0,1);function vx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mx(i,t,e,n){let s={},r={};function o(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,w){let M=s[y.id];M===void 0&&(_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(y,b);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let w=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,g=M.length;v<g;v++){let S=M[v];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)u(S[E],v,E,b);else u(S,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,b){if(d(y,w,M,b)===!0){let v=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let E=0;E<g.length;E++){let T=g[E],A=x(T,!0);h(T,y.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,b){let v=y.value,g=w+"_"+M;if(Array.isArray(v)){b[g]===void 0&&(b[g]=[]);let S=b[g],E=!1;for(let T=0;T<v.length;T++)f(v[T],S,T)===!0&&(E=!0);return E}return f(v,b,g)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let b=w[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function _(y){let w=y.uniforms,M=0,b=16;for(let g=0,S=w.length;g<S;g++){let E=Array.isArray(w[g])?w[g]:[w[g]];for(let T=0,A=E.length;T<A;T++){let D=E[T],I=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(w[g])||Array.isArray(D.value),U=M;for(let L=0,B=I.length;L<B;L++){let O=I[L],k=x(O,R),H=M%b,Y=H%k.boundary,tt=H+Y;M+=Y,tt!==0&&b-tt<k.storage&&(M+=b-tt),L===0&&(U=M),M+=k.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let v=M%b;return v>0&&(M+=b-v),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function bx(){return Rn===null&&(Rn=new bi(Sx,16,16,li,Sn),Rn.name="DFG_LUT",Rn.minFilter=Be,Rn.magFilter=Be,Rn.wrapS=Tn,Rn.wrapT=Tn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Va=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let x=f,m=new Set([aa,oa,ra]),p=new Set([Qe,Mn,_s,Di,ia,sa]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,v=null,g=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,D=null,I=null,R=null,U=null;this._outputColorSpace=sn;let F=0,L=0,B=null,O=-1,k=null,H=new _e,Y=new _e,tt=null,q=new Ct(0),it=0,at=e.width,xt=e.height,ut=1,pt=null,Qt=null,It=new _e(0,0,at,xt),Wt=new _e(0,0,at,xt),Ut=!1,Z=new je,ot=new wo,ht=!1,Tt=!1,mt=new ee,Et=new z,Lt=new _e,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Dt(){return B===null?ut:1}let V=n;function jt(P,W){return e.getContext(P,W)}let Yt,Gt,lt,Ot,Ft,Xt,N,C,X,ct,Q,gt,dt,nt,st,St,G,rt,et,bt,vt,_t,zt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),V===null){let W="webgl2";if(V=jt(W,P),V===null)throw jt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(P){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Kt("WebGLRenderer: "+P.message),P}function ie(){Yt=new Ng(V),Yt.init(),vt=new gx(V,Yt),Gt=new bg(V,Yt,t,vt),lt=new px(V,Yt),Gt.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),I=V.createFramebuffer(),R=V.createFramebuffer(),U=V.createFramebuffer(),Ot=new Og(V),Ft=new tx,Xt=new mx(V,Yt,lt,Ft,Gt,vt,Ot),N=new Dg(T),C=new zp(V),_t=new Mg(V,C),X=new Ug(V,C,Ot,_t),ct=new zg(V,X,C,_t,Ot),rt=new Bg(V,Gt,Xt),st=new wg(Ft),Q=new Q_(T,N,Yt,Gt,_t,st),gt=new vx(T,Ft),dt=new nx,nt=new lx(Yt),G=new vg(T,N,lt,ct,_,l),St=new dx(T,ct,Gt),zt=new Mx(V,Ot,Gt,lt),et=new Sg(V,Yt,Ot),bt=new Fg(V,Yt,Ot),Ot.programs=Q.programs,T.capabilities=Gt,T.extensions=Yt,T.properties=Ft,T.renderLists=dt,T.shadowMap=St,T.state=lt,T.info=Ot}x!==Qe&&(E=new Vg(x,e.width,e.height,a,s,r));let yt=new Ac(T,V);this.xr=yt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Yt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Yt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P!==void 0&&(ut=P,this.setSize(at,xt,!1))},this.getSize=function(P){return P.set(at,xt)},this.setSize=function(P,W,j=!0){if(yt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=P,xt=W,e.width=Math.floor(P*ut),e.height=Math.floor(W*ut),j===!0&&(e.style.width=P+"px",e.style.height=W+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(at*ut,xt*ut).floor()},this.setDrawingBufferSize=function(P,W,j){at=P,xt=W,ut=j,e.width=Math.floor(P*j),e.height=Math.floor(W*j),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===Qe){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy(It)},this.setViewport=function(P,W,j,J){P.isVector4?It.set(P.x,P.y,P.z,P.w):It.set(P,W,j,J),lt.viewport(H.copy(It).multiplyScalar(Dt()).round())},this.getScissor=function(P){return P.copy(Wt)},this.setScissor=function(P,W,j,J){P.isVector4?Wt.set(P.x,P.y,P.z,P.w):Wt.set(P,W,j,J),lt.scissor(Y.copy(Wt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(P){lt.setScissorTest(Ut=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){Qt=P},this.getClearColor=function(P){return P.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,j=!0){let J=0;if(P){let K=!1;if(B!==null){let At=B.texture.format;K=m.has(At)}if(K){let At=B.texture.type,Bt=p.has(At),wt=G.getClearColor(),Nt=G.getClearAlpha(),Ht=wt.r,te=wt.g,oe=wt.b;Bt?(y[0]=Ht,y[1]=te,y[2]=oe,y[3]=Nt,V.clearBufferuiv(V.COLOR,0,y)):(w[0]=Ht,w[1]=te,w[2]=oe,w[3]=Nt,V.clearBufferiv(V.COLOR,0,w))}else J|=V.COLOR_BUFFER_BIT}W&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),G.dispose(),dt.dispose(),nt.dispose(),Xt.dispose(),Ft.dispose(),N.dispose(),ct.dispose(),X.dispose(),_t.dispose(),zt.dispose(),Q.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Bc),yt.removeEventListener("sessionend",zc),di.stop()};function qt(P){P.preventDefault(),lc("WebGLRenderer: Context Lost."),A=!0}function ne(){lc("WebGLRenderer: Context Restored."),A=!1;let P=Ot.autoReset,W=St.enabled,j=St.autoUpdate,J=St.needsUpdate,K=St.type;ie(),Ot.autoReset=P,St.enabled=W,St.autoUpdate=j,St.needsUpdate=J,St.type=K}function Rt(P){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pe(P){let W=P.target;W.removeEventListener("dispose",pe),Ie(W)}function Ie(P){qn(P),Ft.remove(P)}function qn(P){let W=Ft.get(P).programs;W!==void 0&&(W.forEach(function(j){Q.releaseProgram(j)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,j,J,K,At){W===null&&(W=$);let Bt=K.isMesh&&K.matrixWorld.determinantAffine()<0,wt=nd(P,W,j,J,K);lt.setMaterial(J,Bt);let Nt=j.index,Ht=1;if(J.wireframe===!0){if(Nt=X.getWireframeAttribute(j),Nt===void 0)return;Ht=2}let te=j.drawRange,oe=j.attributes.position,kt=te.start*Ht,ae=(te.start+te.count)*Ht;At!==null&&(kt=Math.max(kt,At.start*Ht),ae=Math.min(ae,(At.start+At.count)*Ht)),Nt!==null?(kt=Math.max(kt,0),ae=Math.min(ae,Nt.count)):oe!=null&&(kt=Math.max(kt,0),ae=Math.min(ae,oe.count));let be=ae-kt;if(be<0||be===1/0)return;_t.setup(K,J,wt,j,Nt);let ge,me=et;if(Nt!==null&&(ge=C.get(Nt),me=bt,me.setIndex(ge)),K.isMesh)J.wireframe===!0?(lt.setLineWidth(J.wireframeLinewidth*Dt()),me.setMode(V.LINES)):me.setMode(V.TRIANGLES);else if(K.isLine){let ke=J.linewidth;ke===void 0&&(ke=1),lt.setLineWidth(ke*Dt()),K.isLineSegments?me.setMode(V.LINES):K.isLineLoop?me.setMode(V.LINE_LOOP):me.setMode(V.LINE_STRIP)}else K.isPoints?me.setMode(V.POINTS):K.isSprite&&me.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ke=K._multiDrawStarts,Vt=K._multiDrawCounts,Ye=K._multiDrawCount,ue=Nt?C.get(Nt).bytesPerElement:1,pi=Ft.get(J).currentProgram.getUniforms();for(let Ve=0;Ve<Ye;Ve++)pi.setValue(V,"_gl_DrawID",Ve),me.render(ke[Ve]/ue,Vt[Ve])}else if(K.isInstancedMesh)me.renderInstances(kt,be,K.count);else if(j.isInstancedBufferGeometry){let ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Vt=Math.min(j.instanceCount,ke);me.renderInstances(kt,be,Vt)}else me.render(kt,be)};function Oc(P,W,j,J){D!==null&&P.isNodeMaterial&&D.setObject(J,P),ht===!0&&st.setState(P,j,!1),P.transparent===!0&&P.side===ye&&P.forceSinglePass===!1?(P.side=Je,P.needsUpdate=!0,Ms(P,W,J),P.side=ai,P.needsUpdate=!0,Ms(P,W,J),P.side=ye):Ms(P,W,J)}this.compile=function(P,W,j=null){j===null&&(j=P),D!==null&&D.renderStart(P,W,j),v=nt.get(j),v.init(W),S.push(v),j.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),P!==j&&P.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),Tt=this.localClippingEnabled,ht=st.init(this.clippingPlanes,Tt),ht===!0&&st.setGlobalState(this.clippingPlanes,W),D!==null&&St.render(v.state.shadowsArray,j,W);let J=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let At=K.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let wt=At[Bt];Oc(wt,j,W,K),J.add(wt)}else Oc(At,j,W,K),J.add(At)}),v=S.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(P,W,j=null){let J=this.compile(P,W,j);return new Promise(K=>{function At(){if(J.forEach(function(Bt){let Nt=Ft.get(Bt).currentProgram;(Nt===void 0||Nt.isReady())&&J.delete(Bt)}),J.size===0){K(P);return}setTimeout(At,10)}Yt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let el=null;function td(P){el&&el(P)}function Bc(){di.stop()}function zc(){di.start()}let di=new Zu;di.setAnimationLoop(td),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(P){el=P,yt.setAnimationLoop(P),P===null?di.stop():di.start()},yt.addEventListener("sessionstart",Bc),yt.addEventListener("sessionend",zc),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(P,W);let j=yt.enabled===!0&&yt.isPresenting===!0,J=E!==null&&(B===null||j)&&E.begin(T,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(W),W=yt.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,W,B),v=nt.get(P,S.length),v.init(W),v.state.textureUnits=Xt.getTextureUnits(),S.push(v),mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ot.setFromArrayCamera(W):Z.setFromProjectionMatrix(mt,un,W.reversedDepth),Tt=this.localClippingEnabled,ht=st.init(this.clippingPlanes,Tt),b=dt.get(P,g.length),b.init(),g.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Bt=T.xr.getDepthSensingMesh();Bt!==null&&nl(Bt,W,-1/0,T.sortObjects)}nl(P,W,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(v.state.lightsArray),T.sortObjects===!0&&b.sort(pt,Qt),Mt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Mt&&G.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),ht===!0&&st.beginShadows();let K=v.state.shadowsArray;if(St.render(K,P,W),ht===!0&&st.endShadows(),(J&&E.hasRenderPass())===!1){let Bt=b.opaque,wt=b.transmissive;if(v.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(wt.length>0)for(let Ht=0,te=Nt.length;Ht<te;Ht++){let oe=Nt[Ht];Vc(Bt,wt,P,oe)}Mt&&G.render(P);for(let Ht=0,te=Nt.length;Ht<te;Ht++){let oe=Nt[Ht];kc(b,P,oe,oe.viewport)}}else wt.length>0&&Vc(Bt,wt,P,W),Mt&&G.render(P),kc(b,P,W)}B!==null&&L===0&&(Xt.updateMultisampleRenderTarget(B),Xt.updateRenderTargetMipmap(B)),J&&E.end(T),P.isScene===!0&&P.onAfterRender(T,P,W),_t.resetDefaultState(),O=-1,k=null,S.pop(),S.length>0?(v=S[S.length-1],Xt.setTextureUnits(v.state.textureUnits),ht===!0&&st.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,D!==null&&D.renderEnd()};function nl(P,W,j,J){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let Bt=W.isArrayCamera?ot:Z;if(!P.frustumCulled||P.intersectsFrustum(Bt)){J&&Lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(mt);let wt=ct.update(P),Nt=P.material;Nt.visible&&b.push(P,wt,Nt,j,Lt.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let Bt=W.isArrayCamera?ot:Z;if(!P.frustumCulled||P.intersectsFrustum(Bt)){let wt=ct.update(P),Nt=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Lt.copy(P.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(P.matrixWorld).applyMatrix4(mt)),Array.isArray(Nt)){let Ht=wt.groups;for(let te=0,oe=Ht.length;te<oe;te++){let kt=Ht[te],ae=Nt[kt.materialIndex];ae&&ae.visible&&b.push(P,wt,ae,j,Lt.z,kt,W)}}else Nt.visible&&b.push(P,wt,Nt,j,Lt.z,null,W)}}}let At=P.children;for(let Bt=0,wt=At.length;Bt<wt;Bt++)nl(At[Bt],W,j,J)}function kc(P,W,j,J){let{opaque:K,transmissive:At,transparent:Bt}=P;v.setupLightsView(j),ht===!0&&st.setGlobalState(T.clippingPlanes,j),J&&lt.viewport(H.copy(J)),K.length>0&&Nr(K,W,j),At.length>0&&Nr(At,W,j),Bt.length>0&&Nr(Bt,W,j),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Vc(P,W,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){let kt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new Ze(1,1,{generateMipmaps:!0,type:kt?Sn:Qe,minFilter:vn,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let At=v.state.transmissionRenderTarget[J.id],Bt=J.viewport||H;At.setSize(Bt.z*T.transmissionResolutionScale,Bt.w*T.transmissionResolutionScale);let wt=T.getRenderTarget(),Nt=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(q),it=T.getClearAlpha(),it<1&&T.setClearColor(16777215,.5),T.clear(),Mt&&G.render(j);let te=T.toneMapping;T.toneMapping=Cn;let oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),ht===!0&&st.setGlobalState(T.clippingPlanes,J),Nr(P,j,J),Xt.updateMultisampleRenderTarget(At),Xt.updateRenderTargetMipmap(At),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ae=0,be=W.length;ae<be;ae++){let ge=W[ae],{object:me,geometry:ke,material:Vt,group:Ye}=ge;if(Vt.side===ye&&me.layers.test(J.layers)){let ue=Vt.side;Vt.side=Je,Vt.needsUpdate=!0,Gc(me,j,J,ke,Vt,Ye),Vt.side=ue,Vt.needsUpdate=!0,kt=!0}}kt===!0&&(Xt.updateMultisampleRenderTarget(At),Xt.updateRenderTargetMipmap(At))}T.setRenderTarget(wt,Nt,Ht),T.setClearColor(q,it),oe!==void 0&&(J.viewport=oe),T.toneMapping=te}function Nr(P,W,j){let J=W.isScene===!0?W.overrideMaterial:null;for(let K=0,At=P.length;K<At;K++){let Bt=P[K],{object:wt,geometry:Nt,group:Ht}=Bt,te=Bt.material;te.allowOverride===!0&&J!==null&&(te=J),wt.layers.test(j.layers)&&Gc(wt,W,j,Nt,te,Ht)}}function Gc(P,W,j,J,K,At){D!==null&&K.isNodeMaterial&&D.setObject(P,K),P.onBeforeRender(T,W,j,J,K,At),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(T,W,j,J,P,At),K.transparent===!0&&K.side===ye&&K.forceSinglePass===!1?(K.side=Je,K.needsUpdate=!0,T.renderBufferDirect(j,W,J,K,P,At),K.side=ai,K.needsUpdate=!0,T.renderBufferDirect(j,W,J,K,P,At),K.side=ye):T.renderBufferDirect(j,W,J,K,P,At),P.onAfterRender(T,W,j,J,K,At)}function Hc(P){let W=0;for(let j of P)j.texture!==null&&W++;return W}function Ms(P,W,j){W.isScene!==!0&&(W=$);let J=Ft.get(P),K=v.state.lights,At=v.state.shadowsArray,Bt=K.state.version,wt=Q.getParameters(P,K.state,At,W,j,v.state.lightProbeGridArray),Nt=Q.getProgramCacheKey(wt),Ht=J.programs;J.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let te=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;J.envMap=N.get(P.envMap||J.environment,te),J.envMapRotation=J.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",pe),Ht=new Map,J.programs=Ht,J.programVariants=new Map);let oe=Ht.get(Nt);if(oe!==void 0){if(J.currentProgram===oe&&J.lightsStateVersion===Bt)return Xc(P,wt),oe}else wt.uniforms=Q.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,j,wt),P.onBeforeCompile(wt,T),oe=Q.acquireProgram(wt,Nt),Ht.set(Nt,oe),J.uniforms=wt.uniforms;let kt=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=st.uniform),Xc(P,wt),J.needsLights=sd(P),J.lightsStateVersion=Bt,J.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.lightProbe.value=K.state.probe,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Hc(v.state.lightProbeGridArray),J.currentProgram=oe,J.uniformsList=null,oe}function ed(P,W,j,J,K){let At=Ft.get(P),Bt=At.currentProgram.id+","+J+","+K,wt=At.programVariants.get(Bt);return wt===void 0?(wt=Ms(P,W,j),At.programVariants.set(Bt,wt)):(At.currentProgram=wt,At.uniformsList=null,At.outputColorSpace=J,At.toneMapping=K),wt}function Wc(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=ys.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Xc(P,W){let j=Ft.get(P);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function nd(P,W,j,J,K){W.isScene!==!0&&(W=$),Xt.resetTextureUnits();let At=W.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,wt=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:le.workingColorSpace,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ht=N.get(J.envMap||Bt,Nt),te=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,oe=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,be=!!j.morphAttributes.color,ge=Cn;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ge=T.toneMapping);let me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ke=me!==void 0?me.length:0,Vt=Ft.get(J),Ye=v.state.lights;if(ht===!0&&(Tt===!0||P!==k)){let Me=P===k&&J.id===O;st.setState(J,P,Me)}let ue=!1,pi=!1;J.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Ye.state.version||K.isBatchedMesh&&Vt.batching===!1||!K.isBatchedMesh&&Vt.batching===!0||K.isBatchedMesh&&Vt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Vt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Vt.instancing===!1||!K.isInstancedMesh&&Vt.instancing===!0||K.isSkinnedMesh&&Vt.skinning===!1||!K.isSkinnedMesh&&Vt.skinning===!0||K.isInstancedMesh&&Vt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Vt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Vt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Vt.instancingMorph===!1&&K.morphTexture!==null||Vt.envMap!==Ht||J.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==st.numPlanes||Vt.numIntersection!==st.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==oe||Vt.morphTargets!==kt||Vt.morphNormals!==ae||Vt.morphColors!==be||Vt.morphTargetsCount!==ke||Vt.numLightProbeGrids!==Hc(v.state.lightProbeGridArray)?ue=!0:(Vt.outputColorSpace!==wt||Vt.toneMapping!==ge)&&(pi=!0):(ue=!0,Vt.__version=J.version);let Ve=Vt.currentProgram;(ue===!0||pi===!0)&&(Ve=pi===!0?ed(J,W,K,wt,ge):Ms(J,W,K),D&&J.isNodeMaterial&&D.onUpdateProgram(J,Ve,Vt));let Ur=!1,Yn=!1,mi=!1,ce=Ve.getUniforms(),Oe=Vt.uniforms;if(lt.useProgram(Ve.program)&&(Ur=!0,Yn=!0,mi=!0),J.id!==O&&(O=J.id,Yn=!0),Ur||k!==P){lt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ce.setValue(V,"projectionMatrix",P.projectionMatrix),ce.setValue(V,"viewMatrix",P.matrixWorldInverse);let Le=ce.map.cameraPosition;Le!==void 0&&Le.setValue(V,Et.setFromMatrixPosition(P.matrixWorld)),Gt.logarithmicDepthBuffer&&ce.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,Yn=!0,mi=!0)}if(Vt.needsLights&&(Ye.state.sunShadowMap.length>0&&ce.setValue(V,"sunShadowMap",Ye.state.sunShadowMap,Xt),Ye.state.directionalShadowMap.length>0&&ce.setValue(V,"directionalShadowMap",Ye.state.directionalShadowMap,Xt),Ye.state.spotShadowMap.length>0&&ce.setValue(V,"spotShadowMap",Ye.state.spotShadowMap,Xt),Ye.state.pointShadowMap.length>0&&ce.setValue(V,"pointShadowMap",Ye.state.pointShadowMap,Xt)),K.isSkinnedMesh){ce.setOptional(V,K,"bindMatrix"),ce.setOptional(V,K,"bindMatrixInverse");let Me=K.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ce.setValue(V,"boneTexture",Me.boneTexture,Xt))}K.isBatchedMesh&&(ce.setOptional(V,K,"batchingTexture"),ce.setValue(V,"batchingTexture",K._matricesTexture,Xt),ce.setOptional(V,K,"batchingIdTexture"),ce.setValue(V,"batchingIdTexture",K._indirectTexture,Xt),ce.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&ce.setValue(V,"batchingColorTexture",K._colorsTexture,Xt));let dn=j.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&rt.update(K,j,Ve),(Yn||Vt.receiveShadow!==K.receiveShadow)&&(Vt.receiveShadow=K.receiveShadow,ce.setValue(V,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Oe.envMapIntensity.value=W.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=bx()),Yn){if(ce.setValue(V,"toneMappingExposure",T.toneMappingExposure),Vt.needsLights&&id(Oe,mi),At&&J.fog===!0&&gt.refreshFogUniforms(Oe,At),gt.refreshMaterialUniforms(Oe,J,ut,xt,v.state.transmissionRenderTarget[P.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Me=M,Le=0;for(let In of v.state.lightProbeGridArray)In.texture!==null&&(Me.textures[Le]=In.texture,Me.min[Le]=In.boundingBox.min,Me.max[Le]=In.boundingBox.max,Me.resolution[Le]=In.resolution,Le++);for(let In in Me)Me[In].length=Le;Oe.probesSH.value=Me.textures,Oe.probesMin.value=Me.min,Oe.probesMax.value=Me.max,Oe.probesResolution.value=Me.resolution}ys.upload(V,Wc(Vt),Oe,Xt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ys.upload(V,Wc(Vt),Oe,Xt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(V,"center",K.center),ce.setValue(V,"modelViewMatrix",K.modelViewMatrix),ce.setValue(V,"normalMatrix",K.normalMatrix),ce.setValue(V,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Me=J.uniformsGroups;for(let Le=0,In=Me.length;Le<In;Le++){let Yc=Me[Le];zt.update(Yc,Ve),zt.bind(Yc,Ve)}}return Ve}function id(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function sd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,W,j){let J=Ft.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ft.get(P.texture).__webglTexture=W,Ft.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let j=Ft.get(P);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,j=0){B=P,F=W,L=j;let J=null,K=!1,At=!1;if(P){let wt=Ft.get(P);if(wt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(V.FRAMEBUFFER,wt.__webglFramebuffer),H.copy(P.viewport),Y.copy(P.scissor),tt=P.scissorTest,lt.viewport(H),lt.scissor(Y),lt.setScissorTest(tt),O=-1;return}else if(wt.__webglFramebuffer===void 0)Xt.setupRenderTarget(P);else if(wt.__hasExternalTextures)Xt.rebindTextures(P,Ft.get(P.texture).__webglTexture,Ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let te=P.depthTexture;if(wt.__boundDepthTexture!==te){if(te!==null&&Ft.has(te)&&(P.width!==te.image.width||P.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(P)}}let Nt=P.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Ht=Ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ht[W])?J=Ht[W][j]:J=Ht[W],K=!0):P.samples>0&&Xt.useMultisampledRTT(P)===!1?J=Ft.get(P).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[j]:J=Ht,H.copy(P.viewport),Y.copy(P.scissor),tt=P.scissorTest}else H.copy(It).multiplyScalar(ut).floor(),Y.copy(Wt).multiplyScalar(ut).floor(),tt=Ut;if(j!==0&&(J=I),lt.bindFramebuffer(V.FRAMEBUFFER,J)&&lt.drawBuffers(P,J),lt.viewport(H),lt.scissor(Y),lt.setScissorTest(tt),K){let wt=Ft.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,wt.__webglTexture,j)}else if(At){let wt=W;for(let Nt=0;Nt<P.textures.length;Nt++){let Ht=Ft.get(P.textures[Nt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Nt,Ht.__webglTexture,j,wt)}}else if(P!==null&&j!==0){let wt=Ft.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,j)}O=-1};function qc(P){let W=Ft.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Gt.textureFormatReadable(P.format),W.__typeReadable=Gt.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,j,J,K,At,Bt,wt=0){if(!(P&&P.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){lt.bindFramebuffer(V.FRAMEBUFFER,Nt);try{let Ht=P.textures[wt],te=Ht.format,oe=Ht.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let kt=qc(Ht);if(kt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-J&&j>=0&&j<=P.height-K&&V.readPixels(W,j,J,K,vt.convert(te),vt.convert(oe),At)}finally{let Ht=B!==null?Ft.get(B).__webglFramebuffer:null;lt.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,W,j,J,K,At,Bt,wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(W>=0&&W<=P.width-J&&j>=0&&j<=P.height-K){lt.bindFramebuffer(V.FRAMEBUFFER,Nt);let Ht=P.textures[wt],te=Ht.format,oe=Ht.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let kt=qc(Ht);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.bufferData(V.PIXEL_PACK_BUFFER,At.byteLength,V.STREAM_READ),V.readPixels(W,j,J,K,vt.convert(te),vt.convert(oe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let be=B!==null?Ft.get(B).__webglFramebuffer:null;lt.bindFramebuffer(V.FRAMEBUFFER,be);let ge=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await mu(V,ge,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,At),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ae),V.deleteSync(ge),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,j=0){let J=Math.pow(2,-j),K=Math.floor(P.image.width*J),At=Math.floor(P.image.height*J),Bt=W!==null?W.x:0,wt=W!==null?W.y:0;Xt.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Bt,wt,K,At),lt.unbindTexture()},this.copyTextureToTexture=function(P,W,j=null,J=null,K=0,At=0){let Bt,wt,Nt,Ht,te,oe,kt,ae,be,ge=P.isCompressedTexture?P.mipmaps[At]:P.image;if(j!==null)Bt=j.max.x-j.min.x,wt=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,te=j.min.y,oe=j.isBox3?j.min.z:0;else{let ce=Math.pow(2,-K);Bt=Math.floor(ge.width*ce),wt=Math.floor(ge.height*ce),P.isDataArrayTexture?Nt=ge.depth:P.isData3DTexture?Nt=Math.floor(ge.depth*ce):Nt=1,Ht=0,te=0,oe=0}J!==null?(kt=J.x,ae=J.y,be=J.z):(kt=0,ae=0,be=0);let me=vt.convert(W.format),ke=vt.convert(W.type),Vt;W.isData3DTexture?(Xt.setTexture3D(W,0),Vt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Xt.setTexture2DArray(W,0),Vt=V.TEXTURE_2D_ARRAY):(Xt.setTexture2D(W,0),Vt=V.TEXTURE_2D),lt.activeTexture(V.TEXTURE0),lt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),lt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),lt.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let Ye=lt.getParameter(V.UNPACK_ROW_LENGTH),ue=lt.getParameter(V.UNPACK_IMAGE_HEIGHT),pi=lt.getParameter(V.UNPACK_SKIP_PIXELS),Ve=lt.getParameter(V.UNPACK_SKIP_ROWS),Ur=lt.getParameter(V.UNPACK_SKIP_IMAGES);lt.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),lt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),lt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),lt.pixelStorei(V.UNPACK_SKIP_ROWS,te),lt.pixelStorei(V.UNPACK_SKIP_IMAGES,oe);let Yn=P.isDataArrayTexture||P.isData3DTexture,mi=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let ce=Ft.get(P),Oe=Ft.get(W),dn=Ft.get(ce.__renderTarget),Me=Ft.get(Oe.__renderTarget);lt.bindFramebuffer(V.READ_FRAMEBUFFER,dn.__webglFramebuffer),lt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Le=0;Le<Nt;Le++)Yn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(P).__webglTexture,K,oe+Le),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(W).__webglTexture,At,be+Le)),V.blitFramebuffer(Ht,te,Ht+Bt,te+wt,kt,ae,kt+Bt,ae+wt,V.DEPTH_BUFFER_BIT,V.NEAREST);lt.bindFramebuffer(V.READ_FRAMEBUFFER,null),lt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||Ft.has(P)){let ce=Ft.get(P),Oe=Ft.get(W);lt.bindFramebuffer(V.READ_FRAMEBUFFER,R),lt.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let dn=0;dn<Nt;dn++)Yn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.__webglTexture,K,oe+dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ce.__webglTexture,K),mi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Oe.__webglTexture,At,be+dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,At),K!==0?V.blitFramebuffer(Ht,te,Ht+Bt,te+wt,kt,ae,kt+Bt,ae+wt,V.COLOR_BUFFER_BIT,V.NEAREST):mi?V.copyTexSubImage3D(Vt,At,kt,ae,be+dn,Ht,te,Bt,wt):V.copyTexSubImage2D(Vt,At,kt,ae,Ht,te,Bt,wt);lt.bindFramebuffer(V.READ_FRAMEBUFFER,null),lt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else mi?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Vt,At,kt,ae,be,Bt,wt,Nt,me,ke,ge.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Vt,At,kt,ae,be,Bt,wt,Nt,me,ge.data):V.texSubImage3D(Vt,At,kt,ae,be,Bt,wt,Nt,me,ke,ge):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,At,kt,ae,Bt,wt,me,ke,ge.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,At,kt,ae,ge.width,ge.height,me,ge.data):V.texSubImage2D(V.TEXTURE_2D,At,kt,ae,Bt,wt,me,ke,ge);lt.pixelStorei(V.UNPACK_ROW_LENGTH,Ye),lt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ue),lt.pixelStorei(V.UNPACK_SKIP_PIXELS,pi),lt.pixelStorei(V.UNPACK_SKIP_ROWS,Ve),lt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ur),At===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Vt),lt.unbindTexture()},this.initRenderTarget=function(P){Ft.get(P).__webglFramebuffer===void 0&&Xt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Xt.setTextureCube(P,0):P.isData3DTexture?Xt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Xt.setTexture2DArray(P,0):Xt.setTexture2D(P,0),lt.unbindTexture()},this.resetState=function(){F=0,L=0,B=null,lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var of=i=>Math.min(1,Math.max(0,i)),wx=[4185343,12255231,3179007,8385279],Tx=[16744992,16768116,16732180,16757281],af=(i,t)=>t||i==="ray"||i==="computer",Pr=i=>1-Math.exp(-Math.max(0,i+.009)*17);function lf(i,t,e,n,s,r){if(t<0||t>.99||s<1)return;let o=e?wx:Tx,a=Pr(t);for(let l=0;l<s;l++){let c=l+i*31,u=c*2.399963+.22*Math.sin(c*13.2),h=.5+.5*Math.sin(c*4.33+1),d=.5+.5*Math.cos(c*3.11+1),f=n?.94*Math.sin(c*8.17+.27):.74*Math.sin(c*8.17+.27)+.22,_=Math.sqrt(1-f*f),x=Math.cos(u)*_,m=Math.sin(u)*_,p=l%5===0?12.5+3*h:5.5+7*h,y=of(t/(.46+d*.51));if(y>=1)continue;let w=p*(.76*a+.28*y),M=w*(.018+.954*(1-(1-y)**1.94)),b=(l%5===0?.88:l%3===1?.24:.43+.24*d)*(1-.8*y),v=n?-1.5*y*y:1.95*y*y;r(x*M,f*M-v,m*M,x*w,f*w-v,m*w,b,o[l%4],(1-y*y)*(.83+.41*d))}}function cf(i,t,e,n,s,r,o,a){let l=n-t,c=s-e,u=Math.hypot(l,c);if(u<.4||a<.004)return;let h=-c/u,d=l/u;function f(_,x,m){let p=l*.16,y=c*.16,w=h*_,M=d*_;i.globalAlpha=of(x),i.fillStyle=m,i.beginPath(),i.moveTo(t,e),i.lineTo(t+p+w,e+y+M),i.lineTo(n,s),i.lineTo(t+p-w,e+y-M),i.fill()}f(r,.14*a,o),f(Math.max(.66,r*.39),a*.78,o),f(Math.max(.37,r*.13),a,"#ffffff")}var uf=i=>Math.max(0,Math.min(1,i)),hi=i=>(i=uf(i),i*i*(3-2*i)),hf={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function ff(i,t,e=i.underwater){if(!i.pendingImpact)return e||t<0?"bubbles":i.cue==="equipment"||i.cue==="shatter"?"deflect":i.hits>0||i.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function df(i,t,e,n,s){if(!i||t<=0||t>=hf[i]||n<1)return;let r=i==="bubbles",o=i==="spray",a=i==="smoke",l=Math.min(n,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,u=a?2304825:o?9747666:10389875;for(let h=0;h<l;h++){let d=h*2.399963+e*.92,f=.5+.5*Math.sin(d*6.2),_=.5+.5*Math.cos(d*2.86),x=.025+h%3*.076+f*.06,m=t-x;if(m<=0)continue;let p=hf[i]*(h%3===1?.75:.87+.13*_)-x,y=hi(m/.24)*(1-hi((m/p-.28)/.72));if(y<.004)continue;let w=1-Math.exp(-m*1.56),M=d+m*(h%2?-.56:.66),b=.32+w*(.98+1.56*f)+m*.54,v=b*Math.cos(M),g=b*Math.sin(M);if(r){s(v,.4+m*(4+3*_),g,.32+.37*f,8642047,.58*y,d);continue}let S=h%3!==1,E=a?1.8+w*(S?3+3*_:1.5)+m*(S?1.6:.92):o?1.1+w*(2+_*3)-m*.66:.9+m*(1.25+_),T=m*(a?2.92:1.9)*(.77+.41*_),A=(.64+w*(1.15+1.39*f)+m*.64)*(a?1.19:1),D=h%4===2,I=D?c:a&&h%4===3?5464177:u,R=(D?.32:a?.68:.43)*y;s(v+T,E+Math.sin(M)*w*.63,g+T*.27,A,I,R,d+m*.31)}}var Ir=new Map;function Ax(i){let t=document.createElement("canvas"),e=64;t.width=t.height=e;let n=t.getContext("2d"),s=n.createImageData(e,e),r=s.data,o=(c,u)=>{let h=Math.imul(c+71,374761393)+Math.imul(u+13,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},a=(c,u,h)=>c+(u-c)*h,l=(c,u)=>{let h=Math.floor(c),d=Math.floor(u),f=hi(c-h),_=hi(u-d);return a(a(o(h,d),o(h+1,d),f),a(o(h,d+1),o(h+1,d+1),f),_)};for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u+.5)/e*2-1,d=(c+.5)/e*2-1,f=Math.hypot(h,d),_=.54*l(h*3,d*3)+.28*l(h*6,d*6)+.18*l(h*13,d*13),x=(1-hi((f-.15+.78*(_-.5))/.7))*(1-hi((f-.85)/.15)),m=.7+.54*_,p=47*hi((.12-d)*1.44)*hi(f*2.1)*_*1.8,y=(c*e+u)*4;r[y]=(i>>16)*m+p,r[y+1]=(i>>8&255)*m+p,r[y+2]=(i&255)*m+p,r[y+3]=255*x*(.57+_*.52)}return n.putImageData(s,0,0),t}function pf(i,t,e,n,s,r,o){if(n<.25||r<.004)return;let a=Ir.get(s);a||(Ir.size>=16&&Ir.delete(Ir.keys().next().value),Ir.set(s,a=Ax(s))),i.save(),i.globalAlpha=uf(r),i.translate(t,e),i.rotate(.65*Math.sin(o)),i.drawImage(a,-n,-n,2*n,2*n),i.restore()}var mf=new z,Xe=new z,Wa=new z,Xa=new z,Ec=new z,gf=new z,Ex=new z(0,1,0),Cx=new z(1,0,0),_f=new Ct,Cc=i=>Math.max(0,Math.min(1,i));function xf(i,t,e,n,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let u=1152;function h(f){f.applyMatrix4(e.matrixWorldInverse);let _=e.isPerspectiveCamera?-f.z:1;return _<=0||(f.applyMatrix4(e.projectionMatrix),Math.abs(f.z)>1)?0:(f.x=n*(1+f.x)*.5,f.y=s*(1-f.y)*.5,s*.5*e.projectionMatrix.elements[5]/_)}function d(f,_,x,m,p,y,w){i.beginPath(),i.moveTo(f,_),i.lineTo(x,m),i.strokeStyle=y,i.lineWidth=p,i.globalAlpha=Cc(w),i.stroke()}i.save(),i.lineCap="round";for(let f=0;f<c&&u;f++){let _=l.getY(f),x=l.getZ(f),m=l.getX(f);if(c>1152&&f%Math.ceil(c/960)&&_!==1)continue;Wa.fromBufferAttribute(r,f);let p=h(mf.copy(Wa));if(!p)continue;let y=Math.min(Math.max(n,s),m*p);if(y<.25)continue;let{x:w,y:M}=mf;if(_!==0&&_!==5&&(w<-y||w>n+y||M<-y||M>s+y))continue;u--;let b="#"+_f.fromBufferAttribute(a,f).getHexString();if(i.globalCompositeOperation=_===4?"source-over":"lighter",_===0||_===5){if(Xe.fromBufferAttribute(o,f).add(Wa),!h(Xe))continue;if(_===5&&i.fill){cf(i,w,M,Xe.x,Xe.y,y,b,x);continue}d(w,M,Xe.x,Xe.y,Math.max(1,y*1.5),b,x*.14),d(w,M,Xe.x,Xe.y,Math.max(.75,y*.58),b,x*.55),d(w,M,Xe.x,Xe.y,Math.max(.54,y*.18),"#fffcf5",x*.87)}else if(_===3){Xa.fromBufferAttribute(o,f).normalize(),Ec.crossVectors(Xa,Math.abs(Xa.y)>.98?Cx:Ex).normalize(),gf.crossVectors(Xa,Ec),i.beginPath();let v=!0;for(let g=0;g<=32;g++){let S=g*Math.PI/16;if(Xe.copy(Wa).addScaledVector(Ec,.91*m*Math.cos(S)).addScaledVector(gf,.91*m*Math.sin(S)),!h(Xe)){v=!0;continue}v?i.moveTo(Xe.x,Xe.y):i.lineTo(Xe.x,Xe.y),v=!1}i.globalAlpha=Cc(x*.72),i.strokeStyle=b,i.lineWidth=Math.max(.65,y*.028),i.stroke()}else if(_===4&&i.drawImage)pf(i,w,M,y,_f.getHex(),x,l.getW(f));else{let v=_===4,g=_===1,S=i.createRadialGradient(w,M,0,w,M,y);S.addColorStop(0,v?b:"#fffef2"),S.addColorStop(g?.14:.34,b+(v?"9a":g?"c0":"cb")),S.addColorStop(.64,b+(v?"43":"15")),S.addColorStop(1,b+"00"),i.globalAlpha=Cc(x),i.fillStyle=S,i.fillRect(w-y,M-y,2*y,2*y),g&&y>3&&(d(w-y*.73,M,w+y*.73,M,.7,b,x*.28),d(w-y*.22,M,w+y*.22,M,.8,"#ffffff",x*.69))}}i.restore()}function qa(i,t=!1){if(!t){let e=document.createElement("canvas");try{let n=e.getContext("webgl2",{...i,depth:!0,alpha:!0});if(n){let s=new Va({...i,canvas:e,context:n});return e.dataset.backend="webgl2",s}}catch(n){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",n)}}return Lx(document.createElement("canvas"))}function vf(i){return{...i,terrain:Math.min(76,i.terrain),frequency:15,dpr:1,reflection:0,shadow:0,detail:Math.min(18,i.detail),medium:Math.min(72,i.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,i.labels)}}function Rx(i,t,e,n){function s(r,o,a,l,c,u,h){let d=Math.max(0,Math.ceil(c-.5)),f=Math.min(t,Math.ceil(u-.5));if(f<=d)return;let _=(o.x-r.x)/(o.y-r.y),x=(o.z-r.z)/(o.y-r.y),m=(l.x-a.x)/(l.y-a.y),p=(l.z-a.z)/(l.y-a.y);for(let y=d;y<f;y++){let w=y+.5-r.y,M=y+.5-a.y,b=r.x+w*_,v=a.x+M*m,g=r.z+w*x,S=a.z+M*p;if(v<b){let I=b,R=g;b=v,v=I,g=S,S=R}let E=Math.max(0,Math.ceil(b-.5)),T=Math.min(i,Math.ceil(v-.5));if(E>=T)continue;let A=(S-g)/(v-b),D=g+(E+.5-b)*A;for(let I=y*i+E,R=y*i+T;I<R;I++,D+=A)D<n[I]&&D>=-1&&D<=1&&(n[I]=D,e[I]=h)}}return function(o,a,l,c){if(o.y>a.y){let u=o;o=a,a=u}if(a.y>l.y){let u=l;l=a,a=u}if(o.y>a.y){let u=o;o=a,a=u}l.y<=0||o.y>=t||Math.max(o.x,a.x,l.x)<0||Math.min(o.x,a.x,l.x)>=i||(s(o,a,o,l,o.y,a.y,c),s(a,l,o,l,a.y,l.y,c))}}var Px=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function yf(i,t){let e=i.getHex(),n=Math.round(t*255);return Px?n<<24|(e&255)<<16|e&65280|e>>>16:e<<8|n}function Ix(i,t,e,n,s,r,o,a){let l=Math.min(2048,Math.floor(e*n/350)),c=Math.min(e*.34,n*.58);for(let u=0;u<l;u++){let h=u*5,d=s[h]*n/256+s[h+1]*n/65536|0,f=(s[h+2]+s[h+3]-255)/255,_=r+c*f|0,x=1-Math.abs(f),m=s[h+4]/255,p=o*x*x*(1-.79*d/n)*(.17+.83*m*m);for(let y=Math.max(0,_),w=Math.min(e,_+1+m*5);y<w;y++){let M=d*e+y;t[M]!==2&&(i[M*4]+=p*a.r,i[M*4+1]+=p*a.g,i[M*4+2]+=p*a.b)}}}function Lx(i){let t=i.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");i.dataset.backend="cpu";let e=new ee,n=new ee,s=new ee,r=new z,o=new z,a=new z,l=new z,c=new Ct,u=new Ct,h=new Ct,d=new $t,f=new z(-.46,.82,.34).normalize(),_=[],x=new je,m=new Fe,p=1,y,w,M,b,v,g;function S(T,A){y=i.width=Math.max(1,Math.floor(T*p)),w=i.height=Math.max(1,Math.floor(A*p)),M=t.createImageData(y,w),v=new Uint32Array(M.data.buffer),b=new Float32Array(y*w),g=Rx(y,w,v,b)}function E(T,A){if(!M)return;T.updateMatrixWorld(),A.updateMatrixWorld(),e.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),x.setFromProjectionMatrix(e);let D=[],I=[],R=[],U=[];T.traverseVisible(B=>{if(B.isLineSegments&&R.push(B),!B.isMesh)return;let O=B.geometry;B.userData.surface?D.push(B):O.isInstancedBufferGeometry&&O.attributes.style&&O.attributes.origin?U.push(O):B.material.isShaderMaterial||I.push(B)});let F=D.find(B=>B.userData.surface==="water")?.material.uniforms;if(F){let B=F.high.value,O=F.haze.value;for(let k=0;k<64;k++)v.fill(yf(h.copy(B).lerp(O,Math.min(1,k/28)),1),Math.floor(k*w/64)*y,Math.floor((k+1)*w/64)*y)}else v.fill(0);function L(B){let O=B.geometry,k=B.material,H=O.attributes.position,Y=O.attributes.color;if(!H||!H.count||!k.visible)return;let tt=B.userData.surface==="water",q=O.attributes.paintRole,it=q&&k.userData.appearance.value,at=it?it.x*(1-it.z*.63):0,xt=it?.y??0,ut=new z,pt=O.index?.array,Qt=O.drawRange.start,It=Math.min(Qt+O.drawRange.count,pt?.length??H.count);O.boundingSphere||O.computeBoundingSphere();for(let Wt=0,Ut=B.isInstancedMesh?B.count:1;Wt<Ut;Wt++){if(B.isInstancedMesh){if(B.getMatrixAt(Wt,n),n.premultiply(B.matrixWorld),!x.intersectsSphere(m.copy(O.boundingSphere).applyMatrix4(n)))continue}else n.copy(B.matrixWorld);d.getNormalMatrix(n),q&&ut.setFromMatrixPosition(n).sub(A.position).normalize(),s.multiplyMatrices(e,n);for(let Z=0;Z<H.count;Z++){let ot=_[Z]??=new z;ot.fromBufferAttribute(H,Z).applyMatrix4(s),ot.x=(1+ot.x)*y/2,ot.y=(1-ot.y)*w/2}B.instanceColor?B.getColorAt(Wt,u):u.copy(k.color??F.sea.value);for(let Z=Qt;Z+2<It;Z+=3){let ot=pt?pt[Z]:Z,ht=pt?pt[Z+1]:Z+1,Tt=pt?pt[Z+2]:Z+2,mt=_[ot],Et=_[ht],Lt=_[Tt];if(!(Math.max(mt.z,Et.z,Lt.z)>1||Math.max(mt.x,Et.x,Lt.x)<0||Math.min(mt.x,Et.x,Lt.x)>y)){if(h.copy(u),tt){let $=H.getY(ot)>0||H.getY(ht)>0||H.getY(Tt)>0;h.multiplyScalar(F.tint.value*($?1.65:1));let Mt=Math.min(1,Math.max(0,1-(mt.y+Et.y+Lt.y)/(3*w)));h.lerp(F.haze.value,(.17+.17*F.cover.value)*Mt**3)}else{if(q){let $=q.getX(ot);$!==7&&h.fromBufferAttribute(Y,ot),o.fromBufferAttribute(H,ot),a.fromBufferAttribute(H,ht),l.fromBufferAttribute(H,Tt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(d),r.dot(ut)>0&&r.negate();let Mt=.46+.31*r.y,Dt=Math.max(0,r.dot(f))*(1-.49*it.z),V=.061*Math.pow(1+r.dot(ut),3),jt=1-xt*.65;$!==7?(h.r=(h.r*(Mt*.92+Dt*(1+.56*at))+V)*jt,h.g=(h.g*(Mt+Dt*(1-.32*at))+V)*jt,h.b=(h.b*(Mt*1.13+Dt*(1-.71*at))+V)*jt,$===6&&(h.r+=.094,h.g+=.049,h.b+=.04)):h.multiplyScalar(1-xt*.37)}else Y&&k.vertexColors&&h.multiply(c.fromBufferAttribute(Y,ot));!q&&!k.isMeshBasicMaterial&&(o.fromBufferAttribute(H,ot),a.fromBufferAttribute(H,ht),l.fromBufferAttribute(H,Tt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(d),h.multiplyScalar(.55+1.18*Math.max(0,r.dot(f))))}g(mt,Et,Lt,yf(h,tt?F.alpha.value:k.opacity))}}}}b.fill(2);for(let B of D)B.userData.surface==="water"&&L(B);if(F?.windField&&F.alpha.value>0){let B=r.copy(F.solar.value).transformDirection(A.matrixWorldInverse),O=y*(.5+Math.max(-.47,Math.min(.47,.285*B.x/Math.max(.46,-B.z)))),k=186*(1-.9*F.cover.value)*(.21+.79*ci.smoothstep(-B.z,-.36,.65));Ix(M.data,b,y,w,F.windField.value.image.data,O,k,F.lightTint.value)}for(let B of D)B.userData.surface!=="water"&&L(B);b.fill(2);for(let B of I)L(B);t.putImageData(M,0,0),t.save();for(let B of R){let O=B.geometry,k=O.attributes.position,H=O.attributes.color;s.multiplyMatrices(e,B.matrixWorld),t.globalAlpha=B.material.opacity;for(let Y=O.drawRange.start,tt=Math.min(k.count,Y+O.drawRange.count,Y+8e3);Y+1<tt;Y+=2)o.fromBufferAttribute(k,Y).applyMatrix4(s),a.fromBufferAttribute(k,Y+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(t.strokeStyle=(H?h.fromBufferAttribute(H,Y):B.material.color).getStyle(),t.beginPath(),t.moveTo((1+o.x)*y/2,(1-o.y)*w/2),t.lineTo((1+a.x)*y/2,(1-a.y)*w/2),t.stroke())}t.restore();for(let B of U)xf(t,B,A,y,w)}return{software:!0,domElement:i,shadowMap:{},setPixelRatio(T){p=Math.min(T,1)},getPixelRatio(){return p},setSize:S,render:E,forceContextLoss(){},dispose(){i.width=i.height=0,M=v=b=g=null,_.length=0}}}var Xn=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,frequency:20,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,frequency:30,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,frequency:45,farHz:15})});function Mf(i){return Object.hasOwn(Xn,i)?Xn[i]:Xn.standard}function Sf(i,{basis:t,center:e,width:n,height:s,vertical:r,zoom:o},a){let{s:l,c,k:u,up:h,down:d}=t,f=u*o,_=[],x=[],m=[];for(let b of i){let v=b.z*r,g=b.x-e.x,S=b.y-e.y,E=(g*c-S*l)*f,T=((g*l+S*c)*d-v*h)*f,A=Math.max(1,b.form?.length??1)*b.size*f,D=A*3+3;if(Math.abs(E)>n/2+D||Math.abs(T)>s/2+D)continue;let I={...b,px:E,py:T,worldY:v,lod:"far",extent:A,far:!0};if(b.wreck){m.push(I);continue}_.push(I),b.form&&!b.symbol?.shadow&&(b.selected||A*2.8>=a.midPx)&&x.push(I)}let p=b=>(b.selected?1e6:0)+b.extent/(1+Math.abs(b.px)/n+Math.abs(b.py)/s);x.sort((b,v)=>p(v)-p(b));let y=0,w=0;for(let b of x){let v=b.form.kind==="city";if(y<a.detail&&(b.selected||b.extent*2.8>=a.nearPx)&&(!v||a.shadow===2))b.lod="near",y++;else if(w<a.medium&&(!v||a.shadow>0))b.lod="medium",w++;else continue;b.far=!1}let M=0;if(m.length){let b=new Set;m.sort((v,g)=>p(g)-p(v));for(let v of m){let g=Math.floor(v.px/10)+":"+Math.floor(v.py/10);!v.selected&&(M>=a.wrecks||b.has(g))||(b.add(g),_.push(v),M++)}}return{visible:_,detailed:y,medium:w,wrecks:M,culled:i.length-_.length}}function bf(i,t){let e=i.length,n=i[0]?.length??0;if(n<=t+1&&e<=t+1)return i;let s=Math.min(e-1,t),r=Math.min(n-1,t);return Array.from({length:s+1},(o,a)=>{let l=i[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,u)=>l[Math.round(u*(n-1)/(r||1))])})}function wf(){let i=new Map,t,e=0;function n(){for(let r of i.values())for(let o of r)o.dispose();i.clear(),t=void 0}function s(r,o,a,l){t!==r&&(n(),t=r);let c=i.get(o);for(c?(e++,i.delete(o)):c=l(),i.set(o,c);i.size>a;){let u=i.keys().next().value;for(let h of i.get(u))h.dispose();i.delete(u)}return c}return{get:s,clear:n,get hits(){return e}}}var Ya=`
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
`;function Tf(){let i=new Uint8Array(16384),t=5981;for(let e=0;e<i.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,i[e]=t>>>24;return i}var Dx=0,Af={dawn:[3295335,15316391,16766122,2377049,1.03,.1],day:[2641266,12046802,16772560,1462630,1.7,.39],dusk:[3616837,13207664,16758134,2170419,1.88,.115],night:[330012,3754090,12902399,595500,.29,.19]};function Nx(i,t){let e=i?.period??"day",n=i?.base??"clear";for(let a of i?.fronts??[])Math.hypot(t.x-a.x,t.y-a.y)<=a.radius&&(n=a.weather);let s=/fog|blizzard/.test(n),r=/typhoon|thunder|heavy/.test(n),o=n==="clear"?0:s?.95:r?.84:.5;return{palette:Af[e]??Af.day,cover:o,fog:s,storm:r,snow:/snow|blizzard/.test(n),weather:n}}function Ef(i,t,e,n,s){let r=t.uniforms,o=new bi(Tf(),128,128,xs);o.wrapS=o.wrapT=ns,o.minFilter=vn,o.magFilter=Be,o.generateMipmaps=!0,o.needsUpdate=!0,r.windField={value:o};for(let O of["high","haze","lightTint","sea"])r[O]={value:new Ct};r.solar={value:new z},r.cover={value:0},r.range={value:1},r.focus={value:new z};let a=new ve(new yn(2,2),new Te({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  uniform float clock,cover,glare;
  uniform sampler2D windField;
  float cloudAt(vec2 p){return texture2D(windField,p/128.).r;}
  void main(){
   vec3 r=normalize(ray);
   float h=max(0.,r.y),d=length(r-solar);
   if(glare<.5 || r.y<-.04){
    // No textured cloud pass for the performance preset or below the skyline.
    vec3 low=mix(haze,high,1.-exp(-h*6.4));
    low+=lightTint*(1.-cover)*(.49*exp(-3.85*d)+1.9*(1.-smoothstep(.023,.026,d)));
    gl_FragColor=vec4(low,1.);
    #include <colorspace_fragment>
    return;
   }
   vec2 q=r.xz/(h+.115)*1.47+vec2(clock*.012,0.);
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
   c+=lightTint*(1.-cover)*(
     (.49+rim-cloud*.36)*exp(-3.85*d)+.13*sunBand+
     (1.-cloud)*(.56*skyline*exp(-21.*d)+1.9*(1.-smoothstep(.023,.026,d))));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));a.frustumCulled=!1,a.renderOrder=-100,i.add(a),i.fog=new Gs;let l=document.createElement("div");l.className="receiver-glass",l.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let c=document.createElement("div");c.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",l.append(c);let u=c.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),h=document.createElement("canvas");h.width=h.height=96;let d=h.getContext("2d"),f=d.createImageData(96,96);for(let O=0;O<f.data.length;O+=4){let k=(Math.sin(O*91.13)*43133.46%1+1)*127;f.data.set([k,k,k,255],O)}d.putImageData(f,0,0);let _=document.createElement("div");_.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+h.toDataURL()+")",l.append(_),s.append(l);let x=_.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),m=l.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),p=!0,y=new Ct(6648966),w=s.querySelector("canvas"),M="ama-rx-"+ ++Dx,b="http://www.w3.org/2000/svg",v=document.createElementNS(b,"svg");v.setAttribute("width","0"),v.setAttribute("height","0"),v.style.cssText="position:absolute;pointer-events:none",v.setAttribute("aria-hidden","true"),s.append(v);function g(O,k,H){let Y=document.createElementNS(b,k);for(let[tt,q]of Object.entries(H))Y.setAttribute(tt,q);return O.append(Y),Y}let S=g(v,"filter",{id:M,x:0,y:0,width:1,height:1}),E=g(S,"feOffset",{in:"SourceGraphic",result:"shifted"}),T=g(S,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});g(S,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),g(S,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let A=g(S,"feOffset",{in:"signal",result:"lag"});g(S,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),g(S,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),g(S,"feBlend",{in:"red",in2:"gb",mode:"screen"});let D=0,I=0,R=0,U="";function F(){if(!w||!p||!R||U==="low"||document.hidden){D=0;return}let O=++I;T.setAttribute("y",18+O*31%62+"%"),E.setAttribute("dx",R*(U==="high"?7:4)*(O%2?1:-1)),A.setAttribute("dx",R*(U==="high"?1.8:1)),w.style.filter="url(#"+M+")",D=setTimeout(()=>{w.style.filter="",D=setTimeout(F,3800+O*1571%4200)},U==="high"?112:78)}function L(O,k,H){U=H,R=Math.min(1,Math.max(0,Number(O)||0)),l.hidden=!R,l.style.opacity=String(R);let Y=!!(R&&k&&!document.hidden);if(p!==Y){p=Y;for(let tt of[x,m,u])Y?tt.play():(tt.pause(),tt.currentTime=0)}x.playbackRate=U==="low"?.35:U==="high"?1.2:.85,Y&&U!=="low"?D||(D=setTimeout(F,2600)):D&&(clearTimeout(D),D=0,w&&(w.style.filter=""))}function B(O,k,H,Y=!0,tt=!0,q="standard"){L(Y,tt,q);let{palette:it,cover:at,fog:xt,storm:ut,snow:pt}=Nx(O,k);["high","haze","lightTint","sea"].forEach((It,Wt)=>r[It].value.set(it[Wt])),r.haze.value.lerp(y,at*.78),r.high.value.lerp(y,at*.34),r.solar.value.set(-.085,it[5],-1).normalize(),r.cover.value=at,r.focus.value.set(k.x,0,k.y),r.range.value=Math.max(H,1),i.fog.color.copy(r.haze.value),i.fog.density=(xt?1.32:.25+at*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y+=.27,e.intensity=it[4]*(1-at*.69),n.intensity=it[4]*(pt?1.56:ut?.65:1.01);let Qt=O?.period==="dusk";return n.color.set(Qt?12170718:14085631),n.groundColor.set(Qt?6510196:6452611),at}return{set:B,dispose(){clearTimeout(D),v.remove(),w&&(w.style.filter=""),x.cancel(),m.cancel(),u.cancel(),l.remove(),o.dispose(),a.geometry.dispose(),a.material.dispose(),i.remove(a)}}}function Cf(i,t,e){let n=i[0]?.length??0,s=i.length*n,r=s<=65535?Uint16Array:Uint32Array;function o(c){let u=new Uint32Array(s),h=[],d=[],f=[];function _(x){if(!u[x]){let m=i[Math.floor(x/n)][x%n];h.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),d.push(e.r,e.g,e.b)),u[x]=h.length/3}f.push(u[x]-1)}return{vertex:_,finish:()=>({position:new Float32Array(h),colors:new Float32Array(d),indices:new r(f)})}}let a=o(!0),l=o(!1);for(let c=1;c<i.length;c++)for(let u=1;u<n;u++){let h=c*n+u,d=h-n-1,f=i[c-1][u-1].z<=0&&i[c][u].z<=0,_=f&&i[c-1][u].z<=0?l:a,x=f&&i[c][u-1].z<=0?l:a;_.vertex(d),_.vertex(h),_.vertex(d+1),x.vertex(d),x.vertex(h-1),x.vertex(h)}return[a.finish(),l.finish()]}function Rc(i){let e=new Float32Array(25200),n=new Float32Array(4200*6),s=new he;s.setAttribute("position",new Ae(e,3)),s.setAttribute("color",new Ae(n,3));let r=new kn({vertexColors:!0,transparent:!0,opacity:.52,depthWrite:!1}),o=new ti(s,r);o.frustumCulled=!1,o.renderOrder=3,i.add(o);let a=new _n;i.add(a);let l=new yn(2,2);l.rotateX(-Math.PI/2);let c=new Ct,u=[],h="",d,f=4200,_=new Fe,x=new je,m=new ee;function p(w,M=4200){f=Math.min(4200,M);let b=JSON.stringify(w);if(h===b)return;h=b,d=w;for(let A of a.children)A.material.dispose();if(a.clear(),u=[],!w)return;let{width:v,height:g,fronts:S,base:E}=w,T=E==="clear"?S:[{weather:E,x:0,y:0,radius:Math.hypot(v,g)/2,global:!0},...S];for(let A of T){let D=A.weather,I=D==="typhoon",R=/snow|blizzard/.test(D);if((/rain|thunder|typhoon/.test(D)||R)&&u.push({...A,storm:I,snow:R}),/fog|cloud|typhoon|icing|temperature|thunder|tide|blizzard/.test(D)){let U=D==="high-temperature"?16757877:D==="sea-tide"?5817339:I?6584201:13623279,F=new ve(l,new Te({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tint:{value:new Ct(U)},halfSize:{value:new ft(v/2,g/2)},globalZone:{value:!!A.global},clock:{value:0},density:{value:D==="dense-fog"?.48:D==="fog"?.32:.18}},vertexShader:`varying vec2 st,world;
      void main(){st=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);world=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 st,world;uniform vec3 tint;uniform float clock,density;
      uniform bool globalZone;uniform vec2 halfSize;
      void main(){
       if(any(greaterThan(abs(world),halfSize))) discard;
       float mask=globalZone?1.:1.-smoothstep(.72,1.,length(st));
       float cloud=sin(st.x*9.+clock+sin(st.y*7.))+cos(st.y*12.-clock*.6+sin(st.x*18.));
       gl_FragColor=vec4(tint,mask*density*(.85+.17*cloud));
       #include <colorspace_fragment>
      }`}));F.scale.set(A.radius,1,A.radius),F.position.set(A.x,.2,A.y),F.renderOrder=2,a.add(F)}}}function y(w,M,b,v){v&&(v.updateMatrixWorld(),x.setFromProjectionMatrix(m.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)));let g=0;for(let E of a.children)E.visible=!v||x.intersectsObject(E),E.visible&&(E.material.uniforms.clock.value=w*.35);let S=E=>E-Math.floor(E);for(let E of u){if(g>=f||Math.hypot(M.x-E.x,M.y-E.y)>b+E.radius)continue;let T=Math.min(E.radius,b),A=ci.clamp(M.x,E.x-E.radius+T,E.x+E.radius-T),D=ci.clamp(M.y,E.y-E.radius+T,E.y+E.radius-T);if(E.weather==="thunderstorm"&&w%6>.2&&w%6<.52&&g<f-15&&Math.abs(A)<d.width/2&&Math.abs(D)<d.height/2){let F=Math.min(120,b*.36);for(let L=0;L<12;L++){let B=O=>A+Math.sin(O*7.62+Math.floor(w/6))*Math.min(T*.1,F*.05);e.set([B(L),F*(1-L/12),D,B(L+1),F*(1-(L+1)/12),D],g*6),n.fill(1,g*6,g*6+6),g++}}let I=f/2400,R=Math.min(f-g,Math.floor(f/u.length),Math.ceil((E.weather.startsWith("light")?280:E.storm?1800:960)*I)),U=Math.max(.12,Math.min(b,500)*(E.snow?.003:.018));_.radius=U*2,c.set(E.snow?16777215:E.storm?10410476:9031656);for(let F=0;F<R;F++){let L=F*2.399963+w*(E.storm?.55:0),B=T*Math.sqrt((F+.5)/R),O=A+Math.cos(L)*B,k=D+Math.sin(L)*B;if(Math.abs(O)>d.width/2||Math.abs(k)>d.height/2||(O-E.x)**2+(k-E.y)**2>E.radius**2)continue;let H=(1-S(F*.6317+w*(E.snow?.17:.84)))*Math.min(160,b*.38);if(_.center.set(O,H,k),v&&!x.intersectsSphere(_))continue;let Y=E.storm?-Math.sin(L):Math.sin((E.bearing??115)*Math.PI/180),tt=E.storm?Math.cos(L):-Math.cos((E.bearing??115)*Math.PI/180),q=E.storm?1.5:.45;e.set([O,H,k,O-Y*U*q,H+U,k-tt*U*q],g*6),c.toArray(n,g*6),c.toArray(n,g*6+3),g++}}if(o.visible=g>0,s.setDrawRange(0,g*2),g)for(let E of[s.attributes.position,s.attributes.color])E.clearUpdateRanges(),E.addUpdateRange(0,g*6),E.needsUpdate=!0}return{configure:p,paint:y,get count(){return s.drawRange.count/2},active:()=>u.length>0||a.children.length>0,dispose(){p(null),i.remove(o,a),s.dispose(),l.dispose(),r.dispose()}}}var Rf={type:"change"},Ic={type:"start"},If={type:"end"},Za=new Si,Pf=new rn,Ux=Math.cos(70*ci.DEG2RAD),Pe=new z,tn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pc=1e-6,Ja=class extends mr{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:oi.ROTATE,TWO:oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new ze,this._lastTargetPosition=new z,this._quat=new ze().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ds,this._sphericalDelta=new ds,this._scale=1,this._panOffset=new z,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new z,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ox.bind(this),this._onPointerDown=Fx.bind(this),this._onPointerUp=Bx.bind(this),this._onContextMenu=Xx.bind(this),this._onMouseWheel=Vx.bind(this),this._onKeyDown=Gx.bind(this),this._onTouchStart=Hx.bind(this),this._onTouchMove=Wx.bind(this),this._onMouseDown=zx.bind(this),this._onMouseMove=kx.bind(this),this._interceptControlDown=qx.bind(this),this._interceptControlUp=Yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rf),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Za.origin.copy(this.object.position),Za.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Za.direction))<Ux?this.object.lookAt(this.target):(Pf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Za.intersectPlane(Pf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Pc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pc||this._lastTargetPosition.distanceToSquared(this.target)>Pc?(this.dispatchEvent(Rf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Fx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ox(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Bx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(If),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Ic)}function kx(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vx(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(If))}function Gx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Hx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case oi.ROTATE:if(this.enableRotate===!1){this.state=fe.NONE;break}this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case oi.PAN:if(this.enablePan===!1){this.state=fe.NONE;break}this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Ic)}function Wx(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function Xx(i){this.enabled!==!1&&i.preventDefault()}function qx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Lr=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],Zx={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Ka(i,t){return Zx[t]?.[i]??"#8b989d"}var Dr=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16));function Jx(i){let t=i+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var BM=Float32Array.from({length:65536},(i,t)=>Jx(t));var Lc=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],Kx=Lr[0];function Lf(){let i=[],t=[],e=new z,n=new ze;function s(d,f,_,x="hull"){i.push(...d,...f,..._),t.push(x)}function r(d,f,_,x,m){s(d,f,_,m),s(d,_,x,m)}function o(d,f="hull"){let _=d[0].length;for(let x=1;x<d.length;x++)for(let m=0;m<_;m++){let p=(m+1)%_;r(d[x-1][m],d[x-1][p],d[x][p],d[x][m],typeof f=="function"?f(m,x):f)}for(let x of[d[0],d.at(-1)])for(let m=2;m<_;m++)s(x[0],x[m-1],x[m],typeof f=="function"?f(0,0):f)}function a(d,f,_,x,m,p,y="steel",w=1){o([0,1].map(M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,v])=>[d+b*x*.5*(M?w:1),f+M*m,_+v*p*.5*(M?w:1)])),y)}function l(d,f,_,x="ink",m=4){e.set(...f).sub(new z(...d)).normalize(),n.setFromUnitVectors(new z(0,1,0),e),o([d,f].map(p=>Array.from({length:m},(y,w)=>{let M=(w+.5)*Math.PI*2/m;return new z(Math.cos(M)*_,0,Math.sin(M)*_).applyQuaternion(n).add(new z(...p)).toArray()})),x)}function c(d,f,_,x,m,p,y="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([w,M])=>Array.from({length:10},(b,v)=>{let g=v*Math.PI/5;return[d+x*M*Math.cos(g),f+m*M*Math.sin(g),_+w*p]})),y)}function u(d,f,_,x){a(d,f,_,.18*x,.13*x,1.4*x,"white"),a(d,f+.06*x,_-.14*x,1.4*x,.055*x,.28*x,"light"),a(d,f+.09*x,_+.55*x,.64*x,.06*x,.14*x,"mark"),a(d,f+.12*x,_-.27*x,.12*x,.035*x,.27*x,"ink")}function h(d=Kx){let f=new he,_=[],x=new Ct;for(let m of t){let p=Lc.indexOf(m);x.set(p<0?m:d[p]);for(let y=0;y<3;y++)_.push(x.r,x.g,x.b)}return f.setAttribute("position",new Jt(i,3)),f.setAttribute("color",new Jt(_,3)),f.userData.roles=t,f.computeVertexNormals(),f.computeBoundingBox(),f}return{positions:i,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:u,geometry:h}}var qe=[-1,1];function Oi(i,t){let e=[];if(!i.length)return e;let n=i.reduce((o,a)=>o+a.count,0),s=i.slice(0,t),r=Math.min(n,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/n)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var ui=(i,t)=>i-(t-1)/2,Df={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function Bi(i,t,e,n,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:u}=t,h=(M,b,v)=>[e+r*(a*M+o*v),n+b*r,s+r*(a*v-o*M)],d=(M,b,v,g,S,E,T,A=1)=>i.box(...h(M,b,v),r*(o?E:g),r*S,r*(o?g:E),T,A),f=(M,b,v,g,S=5)=>i.tube(h(...M),h(...b),r*v,g,S),_=Math.min(8,c),x=(M,b)=>ui(M,b)*Math.min(.242,.728/b),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){d(0,0,0,.95,.025,.85,"steel");for(let M of qe)d(.32*M,.024,0,.04,.013,.63,"white");d(0,.024,-.3,.65,.012,.046,"light");return}if(d(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){d(0,.11,0,.29,.16,.7,"steel");for(let M of qe)d(.12*M,.26,.12,.07,.08,1.28,"light");d(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let M=-1;M<=1;M++)f([M*.22,.08,-.16],[M*.22,.54,.16],.114,"steel");for(let M=-1;M<=1;M++)f([M*.22,.54,.16],[M*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(d(0,.1,0,.24,.32,.29,"steel"),f([0,.52,-.25],[0,.52,.17],.3,"light",8),f([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(f([0,.08,0],[0,.89,0],.08,"steel"),d(0,.54,0,1.05,.28,.15,"light",.88),d(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(d(0,.1,0,.51,.24,1.18,"white",1.17),d(0,.34,0,.43,.02,.93,"deck")):(d(0,.11,0,.94,.46,.68,"facet",.92),d(0,.57,0,.88,.065,.64,"light"),d(0,.636,0,.26,.014,.63,Df[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&d(0,.637,0,.62,.015,.23,Df[l]));return}if(!u&&c>8){d(0,.11,0,.94,.29,.78,"facet",.9),d(0,.4,0,.85,.035,.7,"ink");let M=Math.min(c,36),b=Math.ceil(Math.sqrt(M)),v=Math.ceil(M/b);for(let g=0;g<M;g++){let S=ui(g%b,b)*.79/b,E=ui(Math.floor(g/b),v)*.65/v,T=.53/b,A=.43/v;i.quad(h(S-T/2,.438,E-A/2),h(S+T/2,.438,E-A/2),h(S+T/2,.438,E+A/2),h(S-T/2,.438,E+A/2),"light")}return}if(["inertial","radar","computer"].includes(l)){d(0,.11,0,.92,.27,.68,"steel",.94);let M=Math.min(8,_),b=Math.min(4,M);for(let v=0;v<M;v++){let g=ui(v%b,b)*.81/b,S=.36+.15*Math.floor(v/b);f([g,S,-.4],[g,S+.24,.45],.072,"light",4),f([g,S+.24,.45],[g,S+.27,.55],.074,l==="radar"?"ink":l==="computer"?"steel":"facet",4)}return}if(l==="underwater"){d(0,.11,0,.9,.15,.59,"steel");let M=Math.min(_,4);for(let b=0;b<_;b++){let v=ui(b%M,M)*.78/M,g=.29+.19*Math.floor(b/M);f([v,g,-.5],[v,g,.49],.096,"light",6),f([v,g,.49],[v,g,.54],.075,"ink",6)}return}let y=(M,b,v)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([g,S])=>h(g*b,M,S*v)),w=m?.49:.37;if(i.skin([y(.1,.47,.38),y(.28,.46,.37),y(w,.4,.3)],(M,b)=>b?M===4?"ink":b===2?"hull":"facet":"light"),d(0,w+.002,-.12,.48,.015,.062,"facet"),u){d(0,w+.025,.14,.78,.11,.46,"steel");for(let M of qe)f([.2*M,w,.18],[.2*M,w+.24,.9],.06,"ink");return}for(let M=0;M<_;M++){let b=x(M,_),v=m?.31:.2,g=Math.min(.054,.24/_),S=p?1.42:m?1.19:.96,E=T=>[b,v+T*(m?.3:.094),.2+(S-.2)*T];f(E(0),E(.31),g*1.24,"steel"),f(E(.3),E(1),g,p?"light":m?"facet":"ink",6),f(E(.83),E(.93),g*1.21,p?"glass":"white",5)}}var Fi=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],$x={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},jx={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function Qx(i,t,e,n){let{hull:s,size:r}=t,o=s==="armored",a=s==="auxiliary",l=s==="carrier",c=$x[s],u=Fi.map((h,d)=>{let f=e*c[d]*(d===2?1+(r-3)*.04:1),_=l||a?0:d===0?.13:d===1?.055:0;return[[-f,n+_,h],[f,n+_,h],[f*.97,n-.1,h],[f*.85,.092,h],[f*.73,.015,h],[f*.5,-.15,h*.96],[-f*.5,-.15,h*.96],[-f*.73,.015,h],[-f*.85,.092,h],[-f*.97,n-.1,h]]});i.skin(u,(h,d)=>d?h===0?"deck":h===1||h===9?"hull":h===3||h===7?"ink":h===2||h===8?o?"steel":"facet":"steel":"facet");for(let h=0;h<u.length-1;h++)for(let d of[0,1]){let[f,_,x]=u[h][d],[m,p,y]=u[h+1][d];i.quad([f,_+.005,x],[m,p+.005,y],[m*.955,p+.005,y],[f*.955,_+.005,x],"hull");let w=d?1:-1,M=(b,v,g)=>[b*(.85-.12*g)+w*.003,.092-.077*g,v];i.quad(M(f,x,.02),M(m,y,.02),M(m,y,.24),M(f,x,.24),"facet")}if(!l)for(let h of[2,3,5,6,7]){let[d,f,_]=u[h][1],x=d*.92;i.quad([-x,f+.004,_],[x,f+.004,_],[x,f+.004,_+.012],[-x,f+.004,_+.012],"facet")}for(let h of qe){let d=h>0?1:0,f=(x,m)=>{let p=x+.056*m;return[(u[2][d][0]*(1-p)+u[3][d][0]*p)*(.85+.12*m)+h*.009,.092+(n-.192)*m,Fi[2]+p*(Fi[3]-Fi[2])]};if(t.domain!=="land")for(let[x,m]of[[.037,.146],[.191,.235]])i.quad(f(x,.05),f(m,.05),f(m,.98),f(x,.98),"mark");let _=(x,m)=>[(u[7][d][0]*(1-x)+u[8][d][0]*x)*(1-.03*m)+h*.004,n-.1*m,Fi[7]+x*(Fi[8]-Fi[7])];for(let x of[.13,.32,.51,.7])i.quad(_(x,.28),_(x+.064,.28),_(x+.064,.64),_(x,.64),"steel");if(o){let x=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([m,p])=>[[p,.12],[p+.073,.19],[p+.078,n-.14],[p,n-.11]].map(([y,w])=>[y*e*h,w,m]));i.skin(x,(m,p)=>m===2?"light":p===2?"steel":"facet")}}}function ty(i,t,e){let n=t+.145;i.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);i.skin([s(n-.055),s(n)],(a,l)=>l?"hull":"steel");for(let a of qe)i.box(-.16+a*.665,n,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)i.box(-.16,n,-3.52+.5*a,.038,.012,.235,"white");for(let a of qe){for(let l of[-3.6,2])i.quad([-.16,n+.019,l],[-.16+a*.57,n+.019,l+.42],[-.16+a*.57,n+.019,l+.493],[-.16,n+.019,l+.073],"light");for(let l=0;l<4;l++)i.box(-.16+a*(.17+.13*l),n,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])i.box(.735,n,a,.28,.012,.73,"facet"),i.box(.735,n+.013,a,.239,.007,.685,"steel");i.box(-1.062,n,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)i.box(-.16,n+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)i.box(-.92,n+.006,.98-a*.49,.248,.014,.4,"facet"),i.box(-.92,n+.02,.98-a*.49,.135,.008,.24,"steel");return n+.025}function ey(i,t,e,n){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",u=s==="combat",h=o?.793:0,d=o?-.23:-.32,f=o?.45:l?1.08:a?.63:c?1:.79,_=o?.99:1,x=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(b,v,g,S,E,T=1)=>i.box(h,e+b*x,d,f*v,S*x,_*g,E,T);i.box(h,e,0,f*1.26,.19,1.45,"facet",.91),i.box(h,e+.18,0,f*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let b=-1;b<=1;b++)i.box(h+b*.294*f,e+.92*x,d,.225*f,.039*x,.628,"glass");for(let b of qe)i.box(h+b*.504*f,e+.92*x,d-.108,.018,.036*x,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let b of qe)i.tube([h+b*.32,e+.43,d-.29],[h+b*.32,e+.93,d-.19],.034,"steel"),i.box(h+b*.37,e+.55,d-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*x,y=p+(a?.8:.43+r*.046),w=u?.25:.06;if(i.tube([h,p,d],[h,y,d+w],.038,"ink"),!l){for(let b of qe)i.tube([h+f*b*.28,p-.08,d+.065],[h,y-.12,d+w-.02],.018,"light");i.box(h,y-.12,d+w-.02,a?1.22:.76,.041,.061,"steel"),i.box(h,y-.081,d+w-.02,a?1.04:.51,.13,.059,"facet",.86),a?(i.spindle(h,y+.15,d+.05,.3,.17,.289,"white"),i.box(h,y-.4,d,.91,.06,.14,"light")):i.box(h,y+.05,d+w,.05,.11,.055,"light")}if(l)for(let b of qe){let v=[n*b*.62,e+.95,1];i.tube([.28*b,e,.34],v,.059,"hull"),i.tube([.28*b,e+.53,.34],v,.018,"ink"),i.tube(v,[v[0],e+.49,1],.015,"steel"),i.box(.28*b,e,.34,.15,.58,.22,"steel")}else{let b=(c||r===5&&!o)&&!a?2:1;for(let v=0;v<b;v++){let g=b===1?.36:.174+.354*v,S=o?.14:b===1?.2:.166;i.tube([h,e+.18,g],[h,e+.67,g+.079],S,"hull",7),i.tube([h,e+.54,g+.056],[h,e+.621,g+.071],S+.009,"facet",7),i.tube([h,e+.65,g+.079],[h,e+.758,g+.093],S+.017,"ink",7)}}Oi(t.bridge,4).forEach((b,v)=>{let g=v%2?1:-1;Bi(i,b,h+g*f*.487,e+.235,.094+Math.floor(v/2)*.36,o?.205:.306,g,0)})}function ny(i,t,e,n){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,u,h,d,f]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let _=t[c].filter(b=>!o||!["parking-stand","preparation-area","runway"].includes(b.kind)),x=c==="mid"||c==="mid2",m=c==="tail",p=Oi(_,x?4:6),y=p.length,w=x?Math.min(2,y):m?Math.min(3,y):Math.ceil(y/3);if(!y)continue;let M=Math.ceil(y/w);p.forEach((b,v)=>{let g=Math.floor(v/w),S=Math.min(y-g*w,w),E=v%w,T=x||m||o||a?0:.25*g,A=M===1?(d+h)*.5:d-g*(d-h)/(M-1),D=m?e*1.29:x?e*1.58:s==="recon"&&u<0?e*1.025:1.54*e,I=Math.min(f*(s==="combat"?.84:1),D/w,M===1?1:(d-h)/(M-1)*1.07),R=ui(E,S)*I*(o?1.26:1.07),U=u*A;T&&i.box(R,n,U,.8*I,T,.61*I,"facet",.9),Bi(i,b,R,n+T,U,I,0,u)})}let l=Oi(t.beam,10);for(let[c,u]of l.entries()){let h=c%2?1:-1,d=Math.ceil((l.length-c%2)/2),f=ui(Math.floor(c/2),d)*Math.min(.79,3.16/Math.max(1,d-1)),_=h*(o?1.11:e*(s==="recon"?.8:.94)),x=o?.345:a?.235:.354;i.box(_,n-.16,f,.39,.16,.487,"facet",1.06),i.box(_,n-.061,f,.421,.06,.51,"hull"),Bi(i,u,_,n,f,x,h,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let u=o?-.53+.78*(c%2):c%2?-.37:.37,h=o?-2.46+2.21*Math.floor(c/2):3.28;o&&i.box(u,n,h,.44,.01,.48,"shadow");let d=n+(o?.018:.2),f=o?.37:.235;i.box(u,d,h,.18*f,.13*f,1.4*f,"hull"),i.box(u,d+.06*f,h-.14*f,1.4*f,.055*f,.28*f,"light"),i.box(u,d+.09*f,h+.55*f,.64*f,.06*f,.14*f,"facet"),i.box(u,d+.12*f,h-.27*f,.12*f,.035*f,.27*f,"ink")}}function iy(i,t){let e=.76+t.size*.043,n=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let u=Math.PI*c/6;return[Math.cos(u)*e*a,n+Math.sin(u)*e*a,o]}));i.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of qe){let a=(l,c)=>[o*(e*(1-.134*c)+.004),n+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])i.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");i.tri([0,n,2.2],[o*1.46,n,3.81],[0,n,3.69],"light"),i.tri([0,n,2.22],[0,n+o*1.33,3.9],[0,n,3.77],"steel");for(let l of[-.97,1.2])i.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),i.spindle(o*e,.37,l,.15,.16,.65,"hull"),i.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}i.box(0,-.43,0,.92,.49,4.76,"steel",.81),i.box(0,-.39,0,.65,.047,6.21,"facet"),i.box(0,-.39,0,1.23,.086,2.61,"steel"),i.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of qe)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;i.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Oi(o,3);l.forEach((c,u)=>Bi(i,c,ui(u,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Oi(o,4).forEach((c,u)=>Bi(i,c,u%2?.47:-.47,-.33,a+(u>=2?.44:0),.3,u%2?1:-1,0));Oi(t.bridge,2).forEach((o,a)=>Bi(i,o,0,n+e,a*.44,.39))}function Nf(i,t){if(!t)return;if(t.domain==="air"){iy(i,t);return}let e=t.domain==="submarine",n=t.domain==="land",s=jx[t.hull]*(.855+.042*t.size)*(e?.66:1),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(e){r=.215,i.spindle(0,-.035,0,s,.39,4,"steel"),i.box(0,r-.1,0,s*1.42,.106,6.2,"facet",.88),i.box(0,r,0,s*1.31,.014,6.09,"hull");for(let o of qe){let a=(l,c)=>{let u=l+.032*c,h=c*.094,d=1+.32*(u+1.44)/1.76;return[o*((d-Math.tan(Math.PI/10)*Math.abs(h)/.39)*s+.004),-.035+h,u]};for(let[l,c]of[[-2.19,-2.03],[-1.96,-1.9]])for(let u of qe)i.quad(a(l,0),a(c,0),a(c,u),a(l,u),"mark")}t.hull!=="carrier"&&(i.box(0,r,0,.48,.57,1.11,"facet",.65),i.box(0,r+.57,0,.35,.12,.75,"hull"),i.tube([0,r+.64,0],[0,r+1.09,0],.046),i.box(0,r+1.062,-.045,.097,.077,.182,"light"),Oi(t.bridge,2).forEach((o,a)=>Bi(i,o,0,r+.69,a?.25:-.25,.203)));for(let o of qe)i.tri([0,0,2.8],[o*.88,0,3.69],[0,0,3.53],"facet")}else if(Qx(i,t,s,r),n){for(let o of qe)for(let a of[-1.73,1.73])if(i.box(s*o,-.22,a,.38,.49,2.91,"ink",.83),i.box(s*o,.24,a,.43,.086,2.57,"steel"),a<0){let l=(c,u)=>[o*(s+.192-.0323*u),-.22+.49*u,a+c+.076*u];for(let[c,u]of[[-1.09,-.94],[-.88,-.82]])i.quad(l(c,.24),l(u,.24),l(u,.88),l(c,.88),"mark")}}t.hull==="carrier"&&(r=ty(i,r,t)),(!e||t.hull==="carrier")&&ey(i,t,r,s),ny(i,t,s,r)}var $a=[-1,1];function Uf(i,t){if(!t)return;let{tri:e,quad:n,box:s,tube:r,skin:o}=i,{type:a,wing:l,size:c,active:u,defense:h,stores:d,pods:f,bay:_}=t,x=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,y=a==="carrier"||a==="drone",w=Math.min(16,t.engines),M=l?2.55+(c-4)*.048:p?.94:(y?1.43:1.67)+c*.044,b=l?.32:p?.265:.184+.014*c;function v(A,D,I,R){o(I.map(([U,F,L,B=0])=>[[A-F,D+B,U],[A-F*.56,D+B+L,U],[A+F*.56,D+B+L,U],[A+F,D+B,U],[A+F*.64,D+B-L,U],[A-F*.64,D+B-L,U]]),R)}let g=(A,D)=>D?A<=2?"hull":A===4?"steel":"facet":"steel";l?v(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],g):p?v(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],g):v(0,0,[[-1.38,.026,.038],[-1.06,b*.78,.14],[-.62,b,.2],[.06,b,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],g),x?(v(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):v(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(D,I)=>I?D<=2?"glass":"steel":"ink");let S=l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:y?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function E(A){let D=Math.max(1,S.findIndex(F=>F[0]>=A)),I=S[D-1],R=S[D],U=(A-I[0])/(R[0]-I[0]);return I.map((F,L)=>F+(R[L]-F)*U)}for(let A of $a){let D=function([L,B,O,k,H]){let Y=A*M*L,tt=O-B;return[[Y,k,B],[Y,k+H*.75,B+tt*.115],[Y,k+H,B+tt*.43],[Y,k+H*.37,O-tt*.17],[Y,k,O],[Y,k-H*.72,B+tt*.55],[Y,k-H*.49,B+tt*.12]]},I=p?.96:l?.958:y?.9:.88,R=I-(p?.075:l?.041:.047),U=[...S,E(R),...p?[E(I)]:[]].sort((L,B)=>L[0]-B[0]),F=U.map(D);if(o(F,(L,B)=>{if(!B)return"steel";let O=U[B][0];return O>R&&O<=I?"mark":O>I&&L===0?"light":["light","hull","hull","facet","facet","steel","steel"][L]}),!p)for(let L=1;L<F.length;L++){if(U[L-1][0]<(l?.42:.41)||U[L][0]>R)continue;let B=(H,Y)=>{let tt=H[3],q=H[4];return[tt[0],tt[1]+.002+Y*(q[1]-tt[1]),tt[2]+Y*(q[2]-tt[2])]},O=F[L-1],k=F[L];n(B(O,0),B(k,0),B(k,.055),B(O,.055),"steel")}if(!l){let L=p?.39:y?.59:.705;n([0,.1,.73],[A*L,.148,1.04],[A*L,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*L,.149,1.04],[A*L*.56,.169,1.003],"facet")}if(m){let L=A*.51;v(L,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],B=>B===1?"hull":"steel"),r([L,-.39,-.52],[L*.72,-.01,-.34],.03,"steel"),r([L,-.39,.23],[L*.74,0,.13],.03,"steel")}}if(!l){let A=p?1.69:1.31,D=p?.19:.077,I=y?.11:.014;for(let R of y?$a:[1]){let U=(O,k)=>[R*(I+O*(y?.36:0)),D+O,k],L=U(.421,A-.61+.322468085106383),B=U(.421,A+.028-.421*.078/.47);n(U(0,A-.61),L,B,U(0,A+.028),"hull"),n(L,U(.47,A-.25),U(.47,A-.05),B,"mark")}}for(let A=0;A<w;A++){let D=Math.floor(w/2),I=w%2===1&&A===w-1,R=I?0:(l?.18:.246)+(A>>1)*(l?.51:.37)/Math.max(1,D-1),[,U,,F,L]=E(R),B=(A%2?-1:1)*R*M,O=l?Math.min(.118,.745/Math.max(1,D)):I?.145:.122,k=I?l?.08:p?-.08:-1.32:U-.12,H=I&&l?.221:I&&p?.301:I?0:l?F+L+O*.42:F+.022,Y=O*(l?5.6:3.95);v(B,H,[[k,O*.84,O*.83],[k+.045,O,O],[k+Y*.62,O,O*.88],[k+Y,O*.67,O*.59]],(tt,q)=>q?q===1?"light":tt===1?"facet":tt<3?"steel":"ink":"ink"),v(B,H,[[k-.009,O*.57,O*.56],[k-.004,O*.57,O*.56]],"ink"),s(B,H-O*.22,k+Y,O*.72,O*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let D=A*Math.PI/2+.33,I=(R,U)=>[Math.cos(D)*R-Math.sin(D)*U,.555,-.1+Math.sin(D)*R+Math.cos(D)*U];n(I(0,-.056),I(1.39,-.04),I(1.39,.045),I(0,.056),"steel"),n(I(1.39,-.04),I(1.55,-.04),I(1.55,.045),I(1.39,.045),"mark")}}for(let[A,D]of u.entries()){let I=A===0&&u.length%2===1,R=A-u.length%2,U=I?0:(l?.285:.42)+Math.floor(R/2)*(l?.165:.119),F=(R%2?-1:1)*U*M,[,L,,B,O]=E(U),k=I?l?-1.31:p?-1.18:-1.38:L,H=I?-.066:B-O*.4;s(F,H-.04,k-.045,.14,.082,.254,"steel",.82);for(let Y=0;Y<D;Y++){let tt=F+(Y-(D-1)*.5)*.033;r([tt,H,k-.126],[tt,H,k-.365],.016,"steel"),r([tt,H,k-.33],[tt,H,k-.373],.019,"light")}}for(let[A,D]of h.entries()){let I=A===0,R=I?0:A%2?1:-1,U=R*b*.97,F=I?p?.305:.183:.058,L=I?l?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(U,F-.066,L,.158,.14,.16,"facet",.74),s(U,F+.07,L,.095,.015,.09,"light");for(let B=0;B<D;B++){let O=(B-(D-1)*.5)*.033,k=[U+(I?O:0),F+.033,L+(I?0:O)],H=[U+R*.325+(I?O:0),F+.127,L+(I?.36:.156)+(I?0:O)];r(k,H,.016,"steel"),r(k.map((Y,tt)=>Y*.12+H[tt]*.88),H,.019,"light")}}if(_){let A=l?.226:.146,D=l?-.226:p?-.341:-.243;s(0,D,-.114,A*2,.124,1.154,"ink");for(let I of $a){s(I*A,D-.005,-.114,.05,.099,1.166,"steel");let R=I*(_==="closed"?.006:A*.76),U=D-(_==="closed"?.009:A*1.04);n([I*A,D,-.691],[R,U,-.691],[R,U,.462],[I*A,D,.462],_==="closed"?"facet":"hull"),_==="open"&&s(I*A*.78,D-.013,-.106,.016,.012,.876,"tip")}}let T=[...d,...f];for(let A=0;A<T.length;A++){let D=T[A],I=!_&&T.length%2===1&&A===0,R=A-(_?0:T.length%2),U=R%2?-1:1,F=I?0:(l?.233:.281)+Math.floor(R/2)*.139,L=F*M*U,[,B,O,k]=E(F),H=I?-.126:B+(O-B)*.42,Y=I?p?-.52:-.366:k-(p?.244:.223),tt=D==="torpedo"?.485:D==="tank"?.383:D==="pod"?.251:.285;if(r([L,k,H],[L,Y,H],.027,"steel"),v(L,Y,[[H-tt,.019,.019],[H-tt*.67,.067,.067],[H+tt*.61,.06,.06],[H+tt,.03,.03]],(q,it)=>it===1&&D==="pod"?"glass":it===1&&q===1?"tip":D==="tank"?"hull":D==="pod"?"steel":"facet"),D!=="pod"&&D!=="tank")for(let q of $a)e([L,Y,H+tt],[L+q*.109,Y,H+tt],[L,Y,H+tt*.44],"steel")}}function Ff(i,t){if(!t?.rank)return;let{box:e,tube:n,skin:s,quad:r,tri:o}=i,{type:a,rank:l,sections:[c,u,h,d,f,_]}=t,x=[-1,1];function m(b,v,g){for(let S of x)for(let E of[-.41,.29,.59])n([b+S*.23,.135,v+E],[b+S*.4,.135,v+E],.143,"ink",6);e(b,.17,v,.72,.18,1.54,"steel"),e(b,.32,v-.44,.71,.41,.55,"hull",.87),e(b,.49,v-.45,.72,.137,.54,"ink",.89),e(b,.625,v-.45,.68,.062,.51,"hull"),e(b-.148,.687,v-.45,.092,.012,.47,"mark");for(let S of x)e(b+.25*S,.33,v-.72,.105,.08,.024,"glass");if(g==="supply"){e(b,.33,v+.29,.69,.44,.92,"deck",.82);for(let S of x)e(b,.34,v+.28+.28*S,.71,.46,.075,"steel",.85)}else if(g==="command"||g==="signal")e(b,.33,v+.29,.68,.39,.87,"facet"),e(b,.7,v+.29,.71,.056,.87,"light"),e(b,.75,v+.29,.15,.24,.15,"ink"),n([b-.25,.56,v+.42],[b-.25,1.56,v+.52],.018,"steel"),n([b-.25,1.54,v+.52],[b-.25,1.59,v+.52],.032,"tip"),e(b,1,v+.29,.8,.17,.11,"facet",.87),g==="signal"&&n([b,1.06,v+.29],[b,1.25,v+.24],.41,"light",8);else if(g==="medic")e(b,.32,v+.23,.75,.54,1,"white",.95),e(b,.861,v+.23,.18,.017,.59,"tip"),e(b,.862,v+.23,.55,.017,.18,"tip");else if(g==="drone"){e(b,.35,v+.28,.71,.11,.9,"steel");for(let S of x)for(let E of x)n([b,1.33,v+.25],[b+S*.45,1.37,v+.25+E*.36],.04,"hull"),e(b+S*.45,1.4,v+.25+E*.36,.48,.02,.054,"ink");e(b,1.3,v+.25,.34,.18,.46,"light",.55)}else{let S=g==="sam";e(b,.32,v+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[b+E*.209,.57,v+.64],A=[b+E*.209,S?1.54:1.02,v-(S?.015:.37)];n(T,A,.137,"hull",4),n(A,[A[0],A[1]+.06,A[2]-.06],.119,E?"steel":"light",4)}}}function p(b,v,g){let S=g==="heavy"?1.33:g==="cruiser"?.88:1,E=g==="spg",T=S*.5;for(let R of x){s([.65,1.08].map(U=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([F,L])=>[b+U*R*T,L,v+F])),U=>U===4?"facet":"ink");for(let U=-1;U<=1;U++)e(b+R*T*.88,.245,v+.51*U,T*.49,.19,.49,U?"steel":"facet",.88);e(b+R*T*1.117,.26,v,.013,.116,.209,"mark")}e(b,.21,v,T*2,.325,1.71,"facet",.84),e(b,.48,v,T*1.76,.079,1.61,"hull",.95);for(let R of x)e(b+R*T*.65,.49,v-.799,.1,.05,.055,"glass");for(let R=0;R<3;R++)e(b,.56,v+.46+.09*R,T*.94,.014,.059,"ink");let A=E?.26:-.065;e(b,.55,v+A,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([R,U])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([F,L])=>[b+F*T*U*.89,R,v+A+L*U*(E?.57:.49)])),(R,U)=>U===2?"light":R===0?"steel":"hull"),e(b+.095,.92,v+A,.29,.1,.23,"steel",.87),e(b+.095,1.02,v+A,.24,.025,.14,"facet");let D=E?-1.67:-1.46,I=E?1.38:.9;n([b,.74,v+A-.24],[b,I,v+D],.065,"steel",6),n([b,I-(E?.07:.016),v+D+.13],[b,I,v+D],.092,"ink",6),n([b,I,v+D],[b,I+.004,v+D-.038],.079,"shadow",6),e(b-T*.42,.892,v+A+.05,.087,.043,.34,"mark",.96)}function y(b,v,g){for(let S of x)n([b+.23*S,.17,v],[b+.44*S,.17,v],.189,"ink",7),n([b,.32,v],[b+S*.54,.04,v+.78],.074,"steel");if(e(b,.27,v,.62,.15,.56,"facet",.85),e(b,.41,v-.12,.74,.42,.095,"hull",.65),g)for(let S of x)n([b+S*.16,.44,v],[b+S*.16,1.29,v-.74],.064,"mark");else n([b,.47,v],[b,.86,v-1.13],.078,"ink",6)}function w(b,v,g){for(let S=-1;S<=1;S++){let E=b+S*.32,T=v+Math.abs(S)*.21;for(let A of x)n([E+A*.075,.01,T+.06*A],[E+A*.043,.29,T],.055,"ink");e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,"steel",.7),n([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(g==="mountain"||g==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),g==="marine"&&e(E,.56,T,.208,.06,.165,"light"),g==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function M(b,v){if(["tank","heavy","cruiser","spg"].includes(a))p(b,v,a);else if(["at","artillery"].includes(a))y(b,v,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(a))m(b,v,{motor:"supply",transport:"supply",shortDrone:"drone"}[a]??a);else if(a==="cavalry")for(let g of x){e(b+g*.31,.28,v,.31,.33,.82,"deck"),e(b+g*.31,.57,v-.32,.205,.35,.31,"steel"),e(b+g*.31,.61,v,.23,.42,.26,"hull");for(let S of x)e(b+g*.31,0,v+S*.26,.166,.32,.088,"ink")}else w(b,v,a)}if(c)for(let b=0;b<l;b++)M([0,-1.46,1.46][b],b?-.96:-1.82);u&&y(-2.29,.94,!1),f&&m(0,.38,"command"),h&&m(-1.02,1.92,"ssm"),d&&m(1.82,1.22,"sam"),_&&m(.38,2.28,"supply")}var Of=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],sy=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Bf(i,t,e=0){let n=Lr[e].map(Dr);if(i==="army")for(let s=0;s<3;s++)n[s]=Dr(Of[e][s]);if(e===0)for(let s=0;s<n.length;s++){let r=Dr(i==="army"&&s<3?Of[1][s]:Lr[1][s]);n[s]=n[s].map((o,a)=>Math.round(o+(r[a]-o)*sy[s]))}return n[7]=Dr(Ka(e,t)),n}var zf=i=>Ka(0,i)??"#8b989d",ry={navy:Nf,air:Uf,army:Ff};function kf(i){let t=Lf(),e=ry[i.branch];if(!e)return;e(t,i);let n=Bf(i.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(n),r=i.branch==="air"&&i.wing;i.branch==="navy"?s.scale(.66,.47,.35):i.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(Lc.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new Hs(o,1)),delete s.userData.roles,s.userData.fieldModel=i.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Dc(i,t=!1){let e=new Ci({vertexColors:!0,flatShading:!0,side:ye,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=i,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=n=>{n.uniforms.amaLight=i,n.vertexShader=`attribute float paintRole;varying float role;varying vec3 paintPoint;
`+n.vertexShader.replace("#include <color_vertex>",`
    role=paintRole;
    paintPoint=position;
    vColor.xyz=color.xyz;
    #ifdef USE_INSTANCING_COLOR
      if(abs(role-7.)<0.2)vColor.xyz=instanceColor;
    #endif
  `),n.fragmentShader=`
  varying float role;
  varying vec3 paintPoint;
  uniform vec3 amaLight; // dusk, night and cloud cover
  float grainAt(vec3 p){
   p=fract(p*vec3(.113,.119,.097));
   p+=dot(p,p.yzx+31.4);
   return fract((p.x+p.y)*p.z);
  }
  `+n.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 wn=inverseTransformDirection(normal,viewMatrix);
    vec3 eyeDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    float sky=clamp(wn.y*.55+.46,0.,1.);
    float rim=pow(1.-clamp(dot(normal,eyeDir),0.,1.),3.);
    float night=amaLight.y;
    float dusk=amaLight.x*(1.-amaLight.z*.63);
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
    outgoingLight=outgoingLight*1.45+diffuseColor.rgb*fill;
    outgoingLight*=1.+closeUp*weathering;
    outgoingLight+=sunHue*(.18+.25*iron+.44*windowPane)*glare*(1.-night*.75);
    outgoingLight+=skyHue*(.073+.056*iron+.18*windowPane)*rim*(1.-night*.62);
    outgoingLight+=windowPane*(vec3(.084,.048,.023)+skyHue*.055*sky);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.02-night*.37),.81*mark);
    #include <opaque_fragment>
  `)},e}function Vf(i,t={}){if(t?.plan&&!i.startsWith("star")&&!["port","airport","city"].includes(i)){let v=kf(t.plan);if(v)return v}let e=[],n=[],s=new Ct,r=new z,o=new ze,a=2237750,l=5462119,c=9736596,u=9139044,h=16760692,d=1646122;function f(v,g,S,E){e.push(...v,...g,...S),s.set(E),E===h&&s.multiplyScalar(3.5);for(let T=0;T<3;T++)n.push(s.r,s.g,s.b)}function _(v,g,S,E,T){f(v,g,S,T),f(v,S,E,T)}function x(v,g){let S=v[0].length;for(let E=1;E<v.length;E++)for(let T=0;T<S;T++){let A=(T+1)%S;_(v[E-1][T],v[E-1][A],v[E][A],v[E][T],typeof g=="function"?g(T,E):g)}for(let E of[v[0],v.at(-1)])for(let T=2;T<S;T++)f(E[0],E[T-1],E[T],typeof g=="function"?g(0,0):g)}function m(v,g,S,E,T,A,D=l,I=1){x([0,1].map(R=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,F])=>[v+U*E*.5*(R?I:1),g+R*T,S+F*A*.5*(R?I:1)])),D)}function p(v,g,S,E=a,T=4){r.set(...g).sub(new z(...v)).normalize(),o.setFromUnitVectors(new z(0,1,0),r),x([v,g].map(A=>Array.from({length:T},(D,I)=>{let R=(I+.5)*Math.PI*2/T;return new z(Math.cos(R)*S,0,Math.sin(R)*S).applyQuaternion(o).add(new z(...A)).toArray()})),E)}function y(v,g,S,E,T,A,D){x([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([I,R])=>Array.from({length:10},(U,F)=>{let L=F*Math.PI/5;return[v+E*R*Math.cos(L),g+T*R*Math.sin(L),S+I*A]})),D)}function w(v,g,S,E){m(v,g,S,.18*E,.13*E,1.4*E,l),m(v,g+.06,S-.14*E,1.4*E,.055*E,.28*E,c),m(v,g+.09*E,S+.55*E,.64*E,.06*E,.14*E,l)}function M(v,g,S,E,T,A,D=0){A===1&&g>.24&&m(v,.23,S,.38,g-.23,.16,a),m(v,g,S,.45*A,.095*A,.18*A,a),m(v,g+.086*A,S,.44*A,.187*A,.19*A,l,.79),m(v,g+.27*A,S,.33*A,.016*A,.14*A,c);for(let I=0;I<T;I++){let R=(I-(T-1)/2)*.085*A;p([v+(D?0:R),g+.176*A,S+(D?R*.47:0)],[v+(D?D*.48*A:R),g+.31*A,S+(D?R*.47:.405*A*E)],.028*A,d)}}if(i==="skyship"){y(0,.62,0,.74,.73,1.4,v=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][v]);for(let v of[-1,1])f([0,.62,.83],[0,.62+v*1.04,1.36],[0,.62,1.29],l),f([0,.62,.83],[v*1.06,.62,1.36],[0,.62,1.29],c),y(v*.65,.18,.45,.134,.114,.35,l),p([v*.65,.18,.77],[v*.65,.18,.86],.18,a,6);for(let v of[-.43,.43])for(let g of[-1,1])p([g*.17,-.2,v],[g*.49,.17,v],.023,c);for(let v of[-.36,.36])for(let g=0;g<10;g++){let S=E=>[.745*Math.cos(E*Math.PI/5),.62+.736*Math.sin(E*Math.PI/5),v];p(S(g),S(g+1),.013,l)}m(0,-.29,0,.43,.28,1.32,l,.78),m(0,-.18,0,.45,.04,1.22,h);for(let[v,g]of[[t.fore,-1],[t.aft,1]])v?.forEach((S,E)=>M(0,-.42,g*(.26+E*.17),g,S,.48))}else if(["wing","rotor"].includes(i)){let v=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;y(0,0,0,.195,.19,1.36,l),y(0,.16,-.48,.123,.096,.38,a);for(let S of[-1,1])_([0,0,-.58],[v*S,.095,-.2],[v*S,.1,.07],[0,0,.13],c),_([0,.09,.75],[S*.64,.14,1.02],[S*.64,.14,1.2],[0,.09,1.14],l),t.water==="float"&&(y(S*.45,-.44,-.14,.083,.105,.83,l),p([S*.45,-.4,0],[S*.45,.01,0],.042));f([0,.04,.65],[0,.56,1.23],[0,.03,1.3],a),t.water==="boat"&&y(0,-.19,0,.21,.14,1.28,a);let g=t.engines||1;for(let S=0;S<g;S++){let E=(S-(g-1)/2)*v*1.54/Math.max(g,2),T=E===0?-1.12:-.41;p([E,0,T-.24],[E,0,T+.22],.146,l,7),p([E,0,T-.26],[E,0,T-.23],.136,d,7)}if(i==="rotor"){p([0,.1,0],[0,.52,0],.044);for(let S of[-1,1])p([-1.18,.52,S*1.18],[1.18,.52,-S*1.18],.04,d)}t.stores?.forEach((S,E)=>{let T=t.stores.length===1?0:(E%2?1:-1)*(.43+.26*Math.floor(E/2));p([T,0,-.1],[T,-.31,-.1],.035),y(T,-.34,-.13,.09,.088,S==="torpedo"?.85:S==="tank"?.63:.4,S==="tank"?c:a)})}else if(["armor","column","battery"].includes(i)){let v=t.type??"infantry";for(let g=0;g<(t.rank??3);g++){let S=[0,-.78,.78][g],E=[-.65,.23,.23][g];if(["infantry","mountain","marine","assault","sof","cavalry"].includes(v))for(let T=-1;T<=1;T++)m(S+T*.198,0,E,.115,.32,.12,a,.7),m(S+T*.198,.33,E,.098,.1,.097,c);else{let T=v==="heavy";m(S,0,E,T?.79:.58,T?.4:.286,.96,l,.83);for(let A of[-1,1])m(S+A*.27,0,E,.14,.16,1,d);if(["ssm","sam"].includes(v))for(let A=-1;A<=1;A++)p([S+A*.17,.34,E+.31],[S+A*.17,1,E-.53],.078,c);else if(v==="signal")p([S,.26,E],[S,1.38,E],.025);else if(v==="medic"){m(S,.27,E,.49,.25,.72,c);for(let A of[0,1])m(S,.53,E,A?.37:.1,.02,A?.1:.37,12203311)}else["motor","transport"].includes(v)?m(S,.28,E+.11,.53,.31,.63,u,.79):(v==="spg"&&m(S,.28,E+.1,.52,.21,.56,a,.8),M(S,v==="spg"?.47:T?.4:.28,E,-1,1,T?1.26:1))}}if(t.rank!==0){for(let g=0;g<t.rear;g++)p([-.5+.49*g,.14,1.18],[-.5+.49*g,.61,.62],.105,l);for(let g=0;g<t.aid;g++)m(1.23,.01,-.75+g*.54,.35,.34,.43,u,.46);for(let g=0;g<t.front;g++)m(-.6+g*.6,0,-1.3,.34,.16,.24,l,.55);t.command&&p([0,.03,.49],[0,.97,.49],.023)}}else if(i.startsWith("star")){let v=Number(i.slice(4));for(let g=0;g<2;g++){let S=E=>{let T=E*Math.PI/v+g*Math.PI/v,A=(E%2?.76:1.66)*(1-g*.21);return[A*Math.sin(T),.65+g*.45+A*.31*Math.sin(T+g*3),-A*Math.cos(T)]};for(let E=0;E<2*v;E++)p(S(E),S(E+1),.052,g?h:c)}for(let g=0;g<v;g++)m(1.94*Math.sin(g*6.28/v),.75+.43*Math.sin(g),1.94*Math.cos(g*6.28/v),.11,.21,.11,c,.12)}else if(["city","airport","port"].includes(i)){if(m(0,0,0,3.6,.09,3.6,a),i==="airport"){for(let g=0;g<(t.runways??1);g++){let S=(g-((t.runways??1)-1)/2)*.6;m(S,.09,0,.45,.05,3.48,l);for(let E=-3;E<=3;E++)m(S,.14,E*.43,.033,.012,.19,c)}m(-1.38,.09,-1,.29,.7,.31,l),m(-1.38,.79,-1,.46,.105,.46,h)}else if(i==="city")for(let g=0;g<(t.city==="town"?5:12);g++)m(g%4*.66-1,.09,Math.floor(g/4)*.77-.98,.53,.47+g*7%5*.32,.59,l);else for(let g=-1;g<=1;g++)m(g,.1,1,.49,.11,2.49,l),p([g,.2,.16],[g,1,.16],.076),p([g,1,.16],[g+.48,1.23,.76],.047);let v=0;for(let g of["repair","supply","control"])for(let S=0;S<t[g];S++,v++){let E=v%2?1.38:-1.38,T=1.56-Math.floor(v/2)*.36;g==="supply"?p([E,.1,T],[E,.45,T],.16,c,8):m(E,.09,T,.43,g==="repair"?.32:.65,.29,g==="repair"?u:c,.79)}for(let g=0;g<t.deck;g++)w(1.45,.2,-1.53+g*.4,.22)}else{let v=["carrier","subdeck"].includes(i)||t.runway>0,g=["sub","subdeck"].includes(i),S=v?.78:i==="armored"?.58:i==="recon"?.34:g?.32:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];if(x(E.map(([I,R,U])=>[[-R*S,U,I],[R*S,U,I],[R*S*.86,-.055,I],[-R*S*.86,-.055,I]]),I=>I===0?u:a),i==="crawler")for(let I of[-1,1])m(S*I,0,0,.28,.25,2.17,d);v?m(0,.26,0,1.63,.058,2.75,u):m(0,.23,0,S*1.46,.108,1.21,l);let T=v?.63:0,A=g?1:i==="armored"?4:2;for(let I=0;I<A;I++)m(T,.334+I*.125,-.24,.33-I*.037,.13,.21,l,.82),m(T,.447+I*.125,-.24,.39-I*.04,.023,.22,c);let D=.35+A*.125;if(!g){p([T,.32,.53],[T,.91,.53],.016,a),p([T,D+.27,-.24],[T,.9,.53],.007,d),p([T-.21,.83,.53],[T+.21,.83,.53],.012,a);for(let I of[-1,1])p([I*S*.65,.25,-.49],[T,D+.05,-.24],.009,l)}m(T,D,-.24,.32,.033,.14,h),p([T,D,-.24],[T,D+.375,-.24],.021);for(let I=0;I<(t.bridge||1);I++)m(T,D+.093+I*.078,-.24,.34-I*.04,.015,.018,d);if(!g)for(let I=0;I<(i==="armored"?2:1);I++){let R=.078+I*.219;p([T,.31,R],[T,.731,R+.04],.086,l,8),p([T,.704,R+.04],[T,.77,R+.04],.093,d,8)}for(let[I,R]of[["fore",-1],["aft",1]])(t[I]??[]).forEach((U,F)=>M(0,.24+F*.105,R*(1.04-F*.245),R,U,1));t.mid?.forEach((I,R)=>M(-S*.61,.35,-.43+R*.31,-1,I,.51)),t.mid2?.forEach((I,R)=>M(S*.61,.35,-.26+R*.31,1,I,.51)),t.beam?.forEach((I,R)=>M((R%2?1:-1)*S,.23,-.51+Math.floor(R/2)*.32,0,I,.54,R%2?1:-1)),t.tail?.forEach((I,R)=>M((R-1)*.16,.26,1.23,1,I,.37));for(let I=0;I<t.catapult;I++)p([0,.29,1.08],[I?-.63:.63,.4,1.34],.048,c);for(let I=0;I<Math.min(t.deck,v?6:2);I++)w(I%2?-.29:.24,.41,v?-.97+Math.floor(I/2)*.74:1.19,.22);if(i!=="crawler"&&!g)for(let I of[-1,1])for(let R=1;R<E.length;R++){let[U,F,L]=E[R-1],[B,O,k]=E[R];p([S*F*I,L,U],[S*O*I,k,B],.009,c),p([.9*S*F*I,.02,U],[.9*S*O*I,.02,B],.012,c)}for(let I of[-1,1])for(let R=-3;R<=3;R++)m(S*I,.145,R*.185,.017,.02,.021,R%3?d:h)}let b=new he;return b.setAttribute("position",new Jt(e,3)),b.setAttribute("color",new Jt(n,3)),b.computeVertexNormals(),b}function Gf(i,t=!1){let e=[],n=[];function s(c,u,h,d){e.push(...c,...u,...h);for(let f=0;f<3;f++)n.push(d,d,d)}function r(c,u,h,d=.8,f=.6){let _=c.length,x=c.reduce(([w,M],[b,v])=>[w+b/_,M+v/_],[0,0]),m=c.map(([w,M])=>[w,u,M]),p=c.map(([w,M])=>[x[0]+(w-x[0])*d,u+h,x[1]+(M-x[1])*d]),y=[x[0],u+h+.022,x[1]];for(let w=0;w<_;w++){let M=(w+1)%_,b=f*(.045+.095*(1+Math.sin(w*2.3)));if(t||(s([x[0],u,x[1]],m[w],m[M],.07),s(m[w],m[M],p[w],b),s(p[w],m[M],p[M],b)),s(p[w],p[M],y,f*(t?1:w%2?.48:.68)),!t&&h>.12){let v=[p[w][0],p[w][1]-.022,p[w][2]],g=[p[M][0],p[M][1]-.022,p[M][2]];s(v,g,p[w],.98),s(p[w],g,p[M],.98)}}}let o=(c,u,h,d,f,_,x=.62)=>r([[c-h,u-d],[c+h,u-d],[c+h,u+d],[c-h,u+d]],f,_,.82,x),a=(c,u,h=!1)=>Array.from({length:c},(d,f)=>{let _=f*2*Math.PI/c,x=h&&f%2?u*.46:u;return[Math.sin(_)*x,-Math.cos(_)*x]});if(i==="skyship")r([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),s([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),s([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72);else if(i.startsWith("star"))r(a(2*Number(i.slice(4)),1.8,!0),0,.16,.95,.85),t||r(a(4,.65),.17,.78,.08,1);else if(i==="flying-wing"){if(r([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let c of[-1,1])o(c*.57,-.09,.16,.48,.15,.16,.82)}else if(i==="wing"||i==="rotor")r([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||o(0,-.24,.13,.81,.09,.17,1),i==="rotor"&&o(0,0,1.7,.046,.39,.04,1);else if(["armor","column","battery"].includes(i)){if(o(0,0,1,1.3,0,.38,.47),!t)if(i==="column")for(let c of[-.5,0,.5])o(c,0,.14,.78,.38,.39,1);else o(0,.13,.53,.56,.38,.43,.85),o(0,-.84,.085,.87,.73,i==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(i)){if(o(0,0,1.7,1.5,0,.16,.38),!t)if(i==="city")for(let c=0;c<6;c++)o(c%3-1,c<3?-.6:.6,.37,.41,.16,.48+c*7%5*.33,.76);else if(i==="airport")o(0,0,.13,1.47,.16,.06,1),o(.94,.36,.34,.33,.16,.81,.75);else for(let c=-1;c<=1;c++)o(c,1,.24,1,.16,.32,.93)}else{let c=i==="carrier"||i==="subdeck",u=i==="sub"||i==="subdeck",h=c?.94:i==="armored"?.85:u?.53:i==="recon"?.5:.7,d=c?.8:i==="auxiliary"?.55:.025;if(!t&&!u&&!["skyship","crawler"].includes(i))for(let f of[-1,1])for(let _=0;_<9;_++){let x=-1.4+_*.31,m=f*(h+.08)*Math.min(1,(x+1.57)*1.9);s([m,0,x],[m*1.15,.003,x+.28],[m*.8,0,x+.23],.034),s([m,.007,x],[m*1.09,.007,x+.16],[m,.007,x+.198],.66+.46*Math.sin(_*7))}if(r([[-d,-1.4],[d,-1.4],[h,-.68],[h,1.09],[h*.66,1.4],[-h*.66,1.4],[-h,1.09],[-h,-.68]],0,.3,1.03,t?1:.52),!t){if(c&&o(-.19,0,.048,1.33,.32,.03,1),i==="auxiliary")for(let f=-1;f<2;f++)o(0,f*.75,.54,.27,.32,.31,.76);else if(o(c?.62:0,.12,c?.14:u?.16:h*.56,u?.17:.42,.31,u?.29:.35,.78),u||o(c?.62:0,.12,.092,.11,.66,i==="recon"?.59:.28,1),i==="armored")for(let f of[-.74,.86])o(0,f,.25,.19,.32,.19,.88);if(i==="skyship"||i==="crawler")for(let f of[-1,1])o(f,.17,.22,.94,i==="crawler"?-.18:.1,.33,.84)}}let l=new he;return l.setAttribute("position",new Jt(e,3)),l.setAttribute("color",new Jt(n,3)),l}function oy(i){let t=i.trim().split(/\s+/),e=[],n;for(let s=0;s<t.length;){let r=t[s++],o=()=>new ft(+t[s++],+t[s++]);if(r==="M")n=[o()],e.push(n);else if(r==="L")n.push(o());else if(r==="Q")n.push(...new Ti(n.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")n.closed=!0,n.push(n[0]);else throw Error("Unsupported map path: "+r)}return e}function Hf(i){let t=i?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(i?.shadow)return new or(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of oy(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Ai(a));else for(let l=1;l<a.length;l++){let c=a[l-1],u=a[l],h=new ft(c.y-u.y,u.x-c.x).normalize().multiplyScalar(.85);e.push(new Ai([c.clone().add(h),u.clone().add(h),u.clone().sub(h),c.clone().sub(h)]))}let n=new ir(e,{depth:1,bevelEnabled:!1});n.computeBoundingBox();let s=n.boundingBox.getSize(new z),r=i?.mapScale??5/Math.max(1,s.x,s.y);return n.center().scale(r,r,.85).rotateX(Math.PI/2)}var ay={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},Uc=new z;function Nc(i,t,e,n=1){let s=Number.isFinite(e)?e:0;return i.makeRotationY(-s*Math.PI/180).scale(Uc.setScalar(n)).setPosition(t)}function ja(i,t){let e=new Map,n=new ee,s=new ee,r=new an({transparent:!0,depthTest:!1,side:ye});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new Ci({vertexColors:!0,flatShading:!0,side:ye}),u=c.clone();u.transparent=!0,u.forceSinglePass=!0;let h={value:new z},d=Dc(h),f=Dc(h,!0),_=new Ct("#ff635c"),x=new Ct(16777215),m=new an({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:ye});m.forceSinglePass=!0;let p=[],y=[],w=[],M,b,v;function g(T,A,D,I,R=6){let U=e.get(T);if(U&&e.delete(T),!U||U.instanceMatrix.count<A){let F=U?.geometry??D();U&&(i.remove(U),U.dispose());let L=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,A))));U=new zn(F,I,L),U.instanceMatrix.setUsage(Wn),U.frustumCulled=!1,U.renderOrder=R,i.add(U)}return U.visible=!0,U.count=A,e.set(T,U),y.push(U),U}function S(T,A=0){v=A;for(let I of y)I.visible=!1;y.length=0,p.length=T.length;let D=new Map;for(let[I,R]of T.entries()){let U=R.status==="sunk"&&R.beforeStatus!=="sunk",F=R.symbol?.shadow||["classified","shadow"].includes(R.observationLevel),L=F?null:R.form,B=F?{shadow:!0}:R.symbol,O=R.lod??(R.far?"far":"near"),k=L?.layout?.plan,H=k?.wing&&O!=="near"?"flying-wing":L?.kind,Y=JSON.stringify([H??B,U,O,O==="near"?k??L?.layout:null]);D.has(Y)||D.set(Y,{symbol:B,count:0,fade:U,form:L,lod:O,shape:H});let tt=D.get(Y);tt.count++;let q=(p[I]?.tint??new Ct).set(R.color??(R.side==="ally"?6864383:R.side==="enemy"?16751461:R.side==="neutral"?16769876:12041679));F?q.set(12041679):k&&O==="near"?q.set(zf(R.side)):L&&O==="near"?q.lerp(x,.72):k&&O==="medium"&&q.lerp(x,.54),p[I]={group:tt,tint:q,heading:R.heading,form:L}}for(let[I,R]of D){let{form:U,lod:F,fade:L}=R,B=U&&F==="near",O=B&&U.layout?.plan?L?f:d:B?L?u:c:U?L?l:a:L?o:r;R.mesh=g(I,R.count,()=>B?Vf(U.kind,U.layout):U?Gf(R.shape,F==="far"):Hf(R.symbol),O),R.mesh.castShadow=R.mesh.receiveShadow=!!B&&A===2}for(M=g("wrecks",T.length,()=>Hf(ay),r),M.count=0,b=A?g("shades",T.length,()=>new Js(1,10).rotateX(-Math.PI/2),m,1):null,b&&(b.count=0);e.size>y.length+12;){let[I,R]=e.entries().next().value;e.delete(I),i.remove(R),R.geometry.dispose(),R.dispose()}}S(t);function E(T,A){!T||!A||(T.clearUpdateRanges(),T.addUpdateRange(0,A*T.itemSize),T.needsUpdate=!0)}return{configure:S,lighting(T,A=0){h.value.set(+(T==="dusk"),+(T==="night"),A)},get models(){return y.reduce((T,A)=>T+(A.geometry.userData.fieldModel?A.count:0),0)},begin(T=1){w.length=0,f.opacity=u.opacity=l.opacity=o.opacity=T;for(let A of y)A.count=0},set(T,A,D,I=0,R=!1){if(!(D>0))return;if(R){let H=M.count++;M.setMatrixAt(H,Nc(n,A,0,D)),M.setColorAt(H,_);return}let{group:U,heading:F,form:L,tint:B}=p[T],O=U.mesh,k=O.count++;if(Nc(n,A,F,D),L){let{length:H,ship:Y}=L;n.scale(Uc.set(Y?1:H,Y?Math.sqrt(H):H,H))}I&&n.multiply(s.makeRotationX(I)),O.setMatrixAt(k,n),O.setColorAt(k,B),L?.kind.startsWith("star")&&U.lod==="near"&&w.push({mesh:O,index:k,base:n.clone(),y:A.y}),b&&L&&U.lod!=="far"&&A.y>=0&&!["skyship","wing","rotor"].includes(L.kind)&&!L.kind.startsWith("star")&&(v===1||A.y===0)&&(Nc(n,A,F,D),n.scale(Uc.set(L.ship?.92:L.length,1,L.length*1.5)),n.elements[12]+=D*.21,n.elements[13]+=.02,n.elements[14]+=D*.26,b.setMatrixAt(b.count++,n))},animate(T){for(let A of w)n.copy(A.base).multiply(s.makeRotationY(T*.36)),n.elements[13]=A.y+Math.sin(T*1.31)*.25,A.mesh.setMatrixAt(A.index,n),A.mesh.instanceMatrix.needsUpdate=!0},get moving(){return w.length>0},finish(){for(let T of y)T.visible=T.count>0,E(T.instanceMatrix,T.count),E(T.instanceColor,T.count)},dispose(){for(let T of e.values())i.remove(T),T.geometry.dispose(),T.dispose();e.clear(),p.length=y.length=w.length=0,d.dispose(),f.dispose(),c.dispose(),u.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),m.dispose()}}}function Qa(i,t){let e=new sr(1),n=new an({transparent:!0,opacity:.9,depthTest:!1}),s=new zn(e,n,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,i.add(s);let r=new Ee,o=new Ct;s.instanceMatrix.setUsage(Wn);let a=1,l=s.instanceMatrix.count;function c(h){!h||!s.count||(h.clearUpdateRanges(),h.addUpdateRange(0,h.itemSize*s.count),h.needsUpdate=!0)}function u(h,d,f,_,x,m=1){_<=0||s.count>=l||(r.position.set(h,d,f),r.scale.set(_,_*m,_),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(x)))}return{begin(h=1,d=s.instanceMatrix.count){s.count=0,a=h,l=Math.min(s.instanceMatrix.count,d)},get count(){return s.count},get full(){return s.count>=l},damage(h,d,f,_,x,m=null){if(s.count>=l||!_&&!x)return;let p=(m??0)*Math.PI/180,y=Math.ceil(5*a),w=Math.ceil(9*a);if(_)for(let M=0;M<y;M++){let b=(f*.45+M/y)%1;u(h.x+(m==null?b*3:-Math.sin(p)*b*10)*d,h.y+(.7+b*(m==null?9:1.6))*d,h.z+(m==null?0:Math.cos(p)*b*10*d),d*(.6+1.35*b)*(1-b**8),M%2?2567219:3752010)}if(x)for(let M=0;M<w;M++){let b=(f*1.7+M/w)%1;u(h.x+Math.cos(M*17+b)*d*.75,h.y+(.6+b*2.9)*d,h.z+Math.sin(M*7)*d*.74,d*(1-b)*.7,b<.32?16772228:b<.62?16747798:15221012,2.3)}},launch(h,d,f,_){if(f<0||f>=.32||s.count>=l)return;let x=f/.32;!_&&x<.3&&u(h.x,h.y+d*.8,h.z,2.2*d*(1-x/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let y=x*(.5+p/(m*1.5));u(h.x+Math.cos(p*2.4)*d*y*2,h.y+d*y*4,h.z+Math.sin(p*2.4)*d*y*2,d*(1-x)*(_?.38:.52+x),_?10022399:9934488)}},puff:u,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){i.remove(s),s.dispose(),n.dispose(),e.dispose()}}}var ly=`
 attribute vec3 origin,delta,hue;
 attribute vec4 style;
 varying vec4 v;
 varying vec3 dye;
 varying vec2 uv0;
 void main(){
   v=style;dye=hue;uv0=position.xy;
   vec4 a=modelViewMatrix*vec4(origin,1.);
   vec3 d=mat3(modelViewMatrix)*delta;
   float size=style.x;
   if(style.y==3.){
     vec3 normal=normalize(d);
     vec3 right=normalize(cross(normal,abs(normal.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.)));
     a.xyz+=size*(position.x*right+position.y*cross(normal,right));
   }else if(style.y==0.||style.y==5.){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     a.xy+=size*((style.y==0.?position.x:0.)*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
 }`,cy=`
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
   if(mode==5.){
     float along=.5+.5*p.x;
     float width=.042+1.18*min(1.,along*6.25)*pow(max(0.,1.-along),.88);
     float across=abs(p.y)/width;
     float hot=1.-smoothstep(.055,.17,across);
     amp=.36*exp(-across*3.5)+.81*(1.-smoothstep(.12,.45,across))+hot*.91;
     c=mix(c,vec3(1.),hot*.86);
   }else if(mode==0.){
     // White incandescent filament, coloured inner bloom, faint wide halo.
     float x=abs(p.x),y=abs(p.y);
     float tip=1.-smoothstep(.46,1.,x);
     float core=(1.-smoothstep(.018,.13,y))*tip;
     amp=(.23*exp(-4.8*y)+.48*exp(-15.*y))*tip+core;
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
       amp=(1.-smoothstep(.04,.64,edge))+.18*exp(-r*4.);
       c=mix(c,vec3(1.,.91,.65),.88*(1.-smoothstep(-.12,.32,edge)));
     }else{
       amp=(1.-smoothstep(.1,.77,edge))*(.55+.45*f);
       // Cooler skylight catches the rolling upper edges of the plume.
       float rim=smoothstep(.05,.67,p.y+f*.22)*smoothstep(.18,.56,r);
       c=c*(.34+f)+vec3(.15,.18,.21)*rim;
     }
   }
   amp*=v.z*(1.-smoothstep(.94,1.,max(abs(p.x),abs(p.y))));
   if(amp<.002)discard;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   // Premultiplied smoke attenuates the background. Additive light has
   // zero coverage and therefore leaves distant scenery unobscured.
   gl_FragColor.rgb*=amp;
   gl_FragColor.a=mode==4.?min(1.,amp):0.;
 }`,vS=Math.PI*2,fi=i=>Math.min(1,Math.max(0,i)),Fc=i=>fi((i-.085)/.615),hy={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205};function Wf(i,t,e,n=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=new dr;r.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);function o(F,L){let B=new wi(new Float32Array(s*L),L);return B.setUsage(Wn),r.setAttribute(F,B),B}let a=o("origin",3),l=o("delta",3),c=o("hue",3),u=o("style",4),h=new Te({vertexShader:ly,fragmentShader:cy,transparent:!0,side:ye,depthTest:!1,depthWrite:!1,blending:Ko,blendSrc:$o,blendDst:_r});h.forceSinglePass=!0;let d=new ve(r,h);d.frustumCulled=!1,d.renderOrder=12,d.visible=!1,d.name="replay-attack-batch",i.add(d);let f=new Ct,_=new z(0,1,0),x=new z,m=new z,p=new z,y=new z,w=new z,M=new z(.23,.91,.34).normalize(),b=new Set,v=new Map,g=0,S=s;function E(F,L,B,O,k,H,Y=0){H*=n,!(g>=S||H<.004||O<=0)&&(a.setXYZ(g,L.x,L.y,L.z),F===0||F===5?l.setXYZ(g,B.x-L.x,B.y-L.y,B.z-L.z):F===3&&l.setXYZ(g,B.x,B.y,B.z),f.set(k),c.setXYZ(g,f.r,f.g,f.b),u.setXYZW(g,O,F,H,Y),g++)}function T(F,L,B,O,k){let H=fi(L/.36),Y=1-fi((L-.095)/.16),tt=1-H,{a:q,curve:it,i:at}=F;if(it.getPoint(.04,x).sub(q).length()<1e-4)return;if(x.normalize(),m.crossVectors(x,_),m.lengthSq()<.001?m.set(1,0,0):m.normalize(),k){E(3,q,x,B*(.3+H*3.4),7007231,tt*.7,at);for(let pt=0;pt<12&&g<S;pt++){let Qt=pt*2.4+at;p.copy(q).addScaledVector(x,B*H*(pt*.32+.35)).addScaledVector(m,B*.56*Math.sin(Qt)),p.y+=B*(.45*Math.cos(Qt)+H*H),E(1,p,null,B*(.26+pt*.044),7856127,.55*tt)}return}let ut=B*.55;w.copy(q),w.y+=ut,E(1,w,null,B*(5.8+H*2),O,Y*1.5),p.copy(w).addScaledVector(x,B*(2.8+H*4.3)),E(0,w,p,1.06*B,O,1.4*Y),E(3,p,x,B*(.55+H*4.1),16763785,.56*tt,at);for(let pt=0;pt<5&&g<S;pt++)p.copy(w).addScaledVector(x,B*(1.7+2.2*H+pt*.42)),p.addScaledVector(m,(pt%2?-1:1)*B*(.28+.15*pt)),p.y+=B*.58*Math.sin(pt*7.5),E(2,p,null,B*(1.75-pt*.16),O,Y*.94,at+pt*.72+H)}function A(F,L,B,O){let k=L/.47;if(k>=1||O||F.shot.kind==="ray")return;let H=.38*fi(k*4.8)*(1-k**3),Y=Math.ceil(4*t.density);for(let tt=0;tt<Y&&g<S;tt++){let q=F.i+tt*2.39996,it=k*(1+tt/Y)*B*1.66;p.copy(F.a),p.x+=it*(Math.cos(q)+.59),p.z+=it*Math.sin(q),p.y+=k*B*(1.2+4.2*tt/Y),E(4,p,null,B*(.74+k*2.7),7763833,H,q+k*.9)}}function D(F,L,B){let O=ff(F.shot,F.b.y),k=Math.min(S-g,Math.ceil(16*t.density));df(O,L,F.i,k,(H,Y,tt,q,it,at,xt)=>{p.set(F.b.x+H*B,F.b.y+Y*B,F.b.z+tt*B),E(O==="bubbles"?1:4,p,null,q*B*1.24,it,at,xt)})}function I(F,L,B,O,k,H){let Y=F.shot.kind==="ray",tt=Y?1:L;if(tt<=0)return;let q=Y?1:Math.min(L,H?.23:F.shot.large?.17:.102);F.curve.getPoint(tt,w);let it=B*(Y?.84:H?.55:.69),at=Y||k?1:Math.min(8,Math.max(1,S-g-1));p.copy(w);for(let xt=1;xt<=at&&g<S;xt++)F.curve.getPoint(tt-q*xt/at,y),E(0,p,y,it*(1-.4*xt/at),O,(k?.42:1.23)*(1-.88*(xt-1)/at)),p.copy(y);if(!k&&(E(1,w,null,B*(F.shot.large?3.4:H?1.6:2.2),O,1.26),!Y))for(let xt=0;xt<8&&g<S;xt++)F.curve.getPoint(tt-q*(xt+1)/9,p),p.x+=B*.37*Math.cos(xt*3.32+F.i),p.y+=B*(H?.33:-.14)*Math.sin(xt*6.7+F.i),E(1,p,null,B*(.28+.33*(1-xt/8)),O,.54*(1-xt/9))}function R(F,L,B,O,k,H){let{b:Y,i:tt,shot:q}=F,it=1-L,at=O||!k&&Math.abs(Y.y)<.01,xt=af(q.kind,O),ut=k&&!q.blast&&(q.cue==="shatter"||q.cue==="equipment"),pt=at?7199487:k?xt?5758207:16746011:13809311,Qt=1-fi((L-.09)/.31);if(H){E(1,Y,null,B*(k?2:1.3),pt,.33*it);return}if(ut){F.curve.getPoint(.96,x).sub(Y),x.y=0,x.lengthSq()<1e-4&&x.set(0,0,1),x.normalize(),m.crossVectors(x,_).normalize();for(let Ut=0;Ut<15&&g<S;Ut++){let Z=fi(L/(.24+.36*(Ut*31%17)/17)),ot=(2+4*(Ut%7)/7)*Pr(L)*B;p.copy(Y).addScaledVector(x,-ot).addScaledVector(m,ot*.57*Math.cos(Ut*7)),p.y+=B*(.3+(1.5+1.2*Math.sin(Ut*11))*Pr(L)-1.4*Z*Z),y.copy(Y).lerp(p,.24+.66*Z),E(5,y,p,B*(Ut%3?.22:.44),xt?8646399:Ut%3?16762480:14021887,(1-Z)*1.3)}return}let It=Pr(L);if(k&&E(1,Y,null,B*(5+7*It+L*2),pt,1.93*Qt),q.blast||(E(3,Y,_,B*(k?It*8+L*4:.42+Math.sqrt(L)*7.2),pt,.62*it*it,tt),k&&E(3,Y,M,B*(It*5.6+L*5.1),xt?13565951:16766873,.55*it**3,tt+.38)),k){let Ut=Math.min(Math.ceil((xt?83:65)*t.density),Math.floor((S-g)*.65));lf(tt,L*1.058,xt,O,Ut,(Z,ot,ht,Tt,mt,Et,Lt,$,Mt)=>{p.set(Y.x+Z*B,Y.y+ot*B,Y.z+ht*B),y.set(Y.x+Tt*B,Y.y+mt*B,Y.z+Et*B),E(5,p,y,B*Lt,$,Mt)})}if(k&&!xt){let Ut=B*(.55+It*2.1+L*1.7);for(let Z=0;Z<8&&g<S;Z++){let ot=tt+Z*2.39996;p.copy(Y),p.x+=Ut*Math.cos(ot)*.65,p.z+=Ut*Math.sin(ot)*.63,p.y+=B*(.41+L*(1+Z*.63));let ht=fi(1.2-L*1.7-Z*.027);E(2,p,null,Ut*(.88+.38*Math.sin(ot*4.9)),Z%3?16737057:pt,ht*.73,tt+Z+L*1.3)}}let Wt=Math.ceil((k?40:14)*t.density);for(let Ut=0;Ut<Wt&&g<S;Ut++){let Z=tt*1.84+Ut*2.39996,ot=.5+.5*Math.sin(Ut*93.1+tt),ht=(at?3.3:k?14.2:4.2)*(.41+.85*ot)*B,Tt=(at?11.7:k?8.1:3.4)*B*(.47+.55*Math.cos(Ut*4.14+tt)),mt=Math.min(L,.018+.094*ot),Et=(O?1.1:at?9.6:6.3)*B,Lt=($,Mt)=>{let Dt=ht*Mt*(1-.31*Mt);$.set(Y.x+Dt*Math.cos(Z),Y.y+Tt*Mt-Et*Mt*Mt,Y.z+Dt*Math.sin(Z))};Lt(p,L),Lt(y,L-mt),!(at&&!O&&p.y<0)&&E(0,p,y,B*(at?.51:Ut%4?.37:.66),at?12120063:Ut%4?pt:xt?14024703:16772564,it*(at?.61:1.63))}}function U(F,L,B,O,k,H=1/0){if(g=0,b.clear(),v.clear(),L>=.7)for(let it of F){if(it.shot.pendingImpact)continue;let at=v.get(it.b);(!at||it.shot.hits>at.shot.hits)&&v.set(it.b,it)}let Y=Math.max(1,Math.floor(s/Math.max(1,L<.7?F.length:v.size))),tt=Fc(L),q=fi((L-.7)/.3);for(let it of F){if(g>=s||!n||L<.04||L>=1&&(!Number.isFinite(H)||k))break;let{shot:at,a:xt,b:ut}=it,pt=at.underwater||ut.y<0&&L>=.7,Qt=pt?3464447:at.large?16736807:hy[at.kind]??16749101,It=B*(at.large?1.49:1.24)*(F.length<=6?1.3:1),Wt=ut,Ut=at.hits>0||!!at.blast,Z=g;if(S=Math.min(s,Z+Y),L<.7&&!k&&L<.47&&!at.skipFlash&&!b.has(xt)&&O(xt,9*It)){b.add(xt);let ot=S;S=Z+Math.floor(Y*.18),A(it,L,It,pt),S=tt===0?ot:Math.min(ot-1,Z+Math.floor(Y*.44)),T(it,L,It,Qt,pt),S=ot}if(L<.7){I(it,tt,It,Qt,k,pt);continue}v.get(Wt)!==it||!O(Wt,12*It)||(v.delete(Wt),S=Math.min(s,Z+Math.floor(Y*.24)),k||D(it,q*1.058+(L>=1?H:0),It*.8),!(L>=1)&&(S=Math.min(s,Z+Y),R(it,q,It,pt,Ut,k)))}if(r.instanceCount=g,d.visible=g>0,g)for(let it of[a,l,c,u])it.clearUpdateRanges(),it.addUpdateRange(0,g*it.itemSize),it.needsUpdate=!0}return{paint:U,get count(){return g}}}var Xf={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function qf(i){return i.underwater?"#00ceff":i.large?"#ff5421":Xf[i.id]??Xf.direct}function Yf(i,t,e,n){let s=t.x-i.x,r=t.y-i.y,o=Math.hypot(s,r),a=4*n*(1-n),l=0,c=0;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=.12*a,l=.055*a;break;case"computer":c=.065*a*(2*n-1),l=.025*a;break}let u=i.z+(t.z-i.z)*n+o*l;if(e.underwater){let h=Math.min(i.z,t.z,0)-Math.min(6,o*.035);u=h+(i.z-h)*Math.max(0,1-4*n)**2+(t.z-h)*Math.max(0,4*n-3)**2,e.id==="inertial"&&(u=i.z+(t.z-i.z)*n*n),e.id==="lobbed"&&(u+=Math.min(3,o*.012)*a)}return{x:i.x+s*n-r*c,y:i.y+r*n+s*c,z:u}}function Zf(i,t,e,n=1/0){let s=t.filter(x=>x.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,n),o=(x,m)=>{let p=new an({transparent:!0,depthTest:!1,depthWrite:!1,side:ye,blending:gr}),y=new zn(x,p,r);return y.count=0,y.instanceMatrix.setUsage(Wn),y.frustumCulled=!1,y.renderOrder=m,i.add(y),y},a=o(new rr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new us(1,20,12),9),c=o(new us(1,12,8),11),u=new ee,h=new Fe,d=[5696255,2528767,11270911].map(x=>new Ct(x)),f=[16764800,16751680,16772522].map(x=>new Ct(x)),_=(x,m,p,y,w)=>{x.setMatrixAt(m,u.makeScale(y,y,y).setPosition(p)),x.setColorAt(m,w)};return(x,m)=>{let p=1-x;a.material.opacity=p**.55,l.material.opacity=.19*p,c.material.opacity=Math.max(0,1-x*2.7);let y=0;if(x>0&&x<1)for(let{shot:w,b:M}of s){if(w.pendingImpact)continue;let b=w.blast.radius*Math.sqrt(Math.min(1,x*1.35)),v=Math.max(e*.012,w.blast.radius*.26)*(1+x);if(m&&!m.intersectsSphere(h.set(M,Math.max(b,v))))continue;let g=w.underwater||w.blast.center.z<0?d:f;if(_(a,y,M,b,g[0]),_(l,y,M,b,g[1]),_(c,y,M,v,g[2]),++y===r)break}for(let w of[a,l,c])w.count=y,w.visible=y>0&&w.material.opacity>0,w.visible&&(w.instanceMatrix.needsUpdate=w.instanceColor.needsUpdate=!0)}}function Jf({scene:i,camera:t,controls:e,view:n,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,strength:u=.7,profile:h=Xn.standard}){let d=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),f=new Set(o.filter($=>$.symbol?.shadow||["shadow","classified"].includes($.observationLevel)).map($=>$.id)),_=new Map(o.map($=>[$.id,new z($.x,$.z,$.y)])),x=new on().setFromPoints([..._.values()]),m=({x:$,y:Mt,z:Dt})=>new z($,Dt,Mt);for(let{blast:$}of a)if($){let Mt=m($.center);x.expandByPoint(Mt.clone().addScalar($.radius)),x.expandByPoint(Mt.clone().subScalar($.radius))}let p=Math.max(6,x.getSize(new z).length()),y=new _n;i.add(y);let w=[],M=[],b=[];function v($,Mt,Dt){w.push($.x,$.y,$.z,Mt.x,Mt.y,Mt.z),M.push(Dt.r,Dt.g,Dt.b,Dt.r,Dt.g,Dt.b)}let g=o.some($=>$.form&&$.beforeLayout&&JSON.stringify($.form.layout)!==JSON.stringify($.beforeLayout)),S=g?o.map($=>$.form&&$.beforeLayout?{...$,form:{...$.form,layout:$.beforeLayout}}:$):o,E=0,T=!0,A=0,D=1/0,I=ja(y,[]),R=Qa(y,h.puffs),U=p*.013;o.forEach($=>{let Mt=_.get($.id),Dt=!$.symbol?.shadow&&!["shadow","classified"].includes($.observationLevel),V=$.surface??0;if(Dt&&Mt.y!==V){let jt=new z(Mt.x,V,Mt.z);v(Mt,jt,new Ct(8302525)),x.expandByPoint(jt)}b.push({p:Mt.clone(),origin:Mt,u:$,known:Dt,visible:!1})});let F=new Map,L=a.map(($,Mt)=>{let Dt=_.get($.actorId),V=$.blast?m($.blast.center):_.get($.targetId);if($.blast){let C=new Ct(16763761),X=p*.018;for(let ct of[new z(X,0,0),new z(0,X,0),new z(0,0,X)])v(V.clone().sub(ct),V.clone().add(ct),C)}if(f.has($.actorId)&&($={...$,skipFlash:!0,kind:"direct",large:!1,underwater:!1}),f.has($.targetId)&&!$.blast&&($={...$,pendingImpact:!0}),!$.hits&&!$.blast&&!$.ram&&!$.pendingImpact&&Math.abs(V.y)<.01){if(!F.has(V)){let C=new z(Dt.z-V.z,0,V.x-Dt.x);C.lengthSq()||(C.x=1),F.set(V,V.clone().addScaledVector(C.normalize(),p*.079))}V=F.get(V)}let jt={...$,id:$.kind},Yt=new Ct(qf(jt)),Gt={x:Dt.x,y:Dt.z,z:Dt.y},lt={x:V.x,y:V.z,z:V.y},Ot={getPoint(C,X=new z){let ct=Yf(Gt,lt,jt,C);return X.set(ct.x,ct.z,ct.y)}},Ft=new on,Xt=Ot.getPoint(0),N=new z;Ft.expandByPoint(Xt);for(let C=1;C<=h.segments;C++){Ot.getPoint(C/h.segments,N),Ft.expandByPoint(N),(!$.underwater||C%2)&&v(Xt,N,Yt);let X=Xt;Xt=N,N=X}return x.union(Ft),{curve:Ot,shot:$,a:Dt,b:V,i:Mt,box:Ft.expandByScalar(p*.1)}}),B=Zf(y,L,p,h.waves);function O($,Mt){let Dt=new he;return Dt.setAttribute("position",new Jt($,3)),Dt.setAttribute("color",new Jt(Mt,3)),Dt}let k=new ti(O(w,M),new kn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));k.renderOrder=5,y.add(k);let H=Math.min(1,Math.max(0,u))/.7,Y=Wf(y,h,L.length,H),tt=x.getCenter(new z),q=x.getBoundingSphere(new Fe).radius;function it(){at=null,k.material.opacity=.34;let $=new z(.5,.65,1).normalize();if(o.length===2){let Ot=b[1].origin.clone().sub(b[0].origin);Ot.y=0,Ot.lengthSq()>.01&&(Ot.normalize(),$.set(-Ot.z,0,Ot.x),$.z<0&&$.negate(),$.addScaledVector(Ot,-.32),$.y=.61,$.normalize())}let Mt=new z().crossVectors(t.up,$).normalize(),Dt=new z().crossVectors($,Mt),V=Math.tan(t.fov*Math.PI/360),jt=new z,Yt=Math.max(1.2,p*(o.length===2?.151:.105)),Gt=Math.max(6,q*1.26);function lt(Ot,Ft,Xt){jt.set(Ot,Ft,Xt).sub(tt),Gt=Math.max(Gt,jt.dot($)+Math.max((Math.abs(jt.dot(Mt))+Yt)/(.89*V*t.aspect),(Math.abs(jt.dot(Dt))+Yt)/(.85*V)))}for(let Ot=0;Ot<w.length;Ot+=3)lt(w[Ot],w[Ot+1],w[Ot+2]);for(let{origin:Ot}of b)lt(Ot.x,Ot.y,Ot.z);a.some(Ot=>Ot.blast)&&(Gt=Math.max(Gt,1.12*q/Math.sin(Math.atan(V*Math.min(1,t.aspect))))),e.target.copy(tt),t.position.copy(tt).addScaledVector($,Gt),e.minDistance=.8,e.maxDistance=Math.max(Gt*5,200),t.far=Math.max(1e4,Gt*12),t.updateProjectionMatrix(),e.update(),r()}let at=null;function xt($){let Mt=b.find(Ot=>Ot.u.id===$);if(!Mt?.known||!Mt.u.form?.layout?.plan)return;let{p:Dt,u:V}=Mt;at=$,k.material.opacity=.06;let jt=U*Math.max(1,V.form.length),Yt=2.1-(V.heading||0)*Math.PI/180,Gt=new z(Math.sin(Yt),.68,Math.cos(Yt)).normalize(),lt=Math.max(1.2,jt*(V.branch==="army"?4.9:3.65)/Math.min(1,t.aspect*.73));e.target.copy(Dt),V.branch!=="air"&&(e.target.y+=U*.34),t.position.copy(e.target).addScaledVector(Gt,lt),e.update(),r()}it();let ut=new z,pt=new ee,Qt=new ee,It=new Fe,Wt=new je,Ut=new z,Z=[],ot;function ht($,Mt){return Wt.intersectsSphere(It.set($,Mt))}function Tt(){let $=E===2?o:S,Mt=[],Dt=(n.clientHeight||1)*t.projectionMatrix.elements[5]/2,V=$.map((Gt,lt)=>{E===1&&Gt.branch==="air"&&(Gt=o[lt]);let Ot={...Gt,lod:"far"},Ft=b[lt].origin,Xt=U*Math.max(1,Gt.form?.length??1);if(!Gt.form||Gt.symbol?.shadow||!ht(Ft,Xt*3))return Ot;Ut.copy(Ft).applyMatrix4(t.matrixWorldInverse);let N=2.8*Xt*Dt/Math.max(.1,-Ut.z);return N>=h.midPx&&Mt.push({v:Ot,extent:N}),Ot});Mt.sort((Gt,lt)=>lt.extent-Gt.extent);let jt=0,Yt=0;for(let{v:Gt,extent:lt}of Mt){let Ot=Gt.form.kind==="city";jt<h.detail&&lt>=h.nearPx&&(!Ot||h.shadow===2)?(Gt.lod="near",jt++):Yt<h.medium&&(!Ot||h.shadow>0)&&(Gt.lod="medium",Yt++)}I.configure(V,h.shadow),T=!1;for(let[Gt,lt]of V.entries())b[Gt].far=lt.lod==="far"}function mt($,Mt=!0,Dt=1/0){A=$,D=Dt,t.updateMatrixWorld();let V=pt;Qt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),V.equals(Qt)||(T=!0,V.copy(Qt)),Wt.setFromProjectionMatrix(Qt);let jt=!!d?.matches,Yt=Fc($),Gt=Math.max(0,($-.7)/.3);B(jt||!H?0:Gt,Wt);let lt=Math.min(1,Gt/.91),Ot=lt*lt*(3-2*lt),Ft=$>=.7?2:$>=.32?1:0;g&&E!==Ft&&(E=Ft,T=!0),T&&Tt(),I.begin(1-Ot),R.begin(h.density);let Xt=0;for(let[N,C]of b.entries()){let{p:X,origin:ct,u:Q,known:gt}=C;X.copy(ct);let dt=gt?$<.7?Q.beforeStatus:Q.status:void 0,nt=gt&&($<.7?Q.beforeFire:Q.fire),st=U,St=0,G=!1,rt=dt==="sunk"&&Q.navalKind==="air";if(dt==="destroyed"&&Q.branch!=="air"||dt==="rebuilding")st*=1-Ot,G=lt>=1,G&&(st=U);else if(dt==="sunk"&&Q.navalKind==="land")G=!0;else if(dt==="sunk"&&!rt)G=lt>=1||Q.beforeStatus==="sunk",G||(X.y-=Ot*U*5,st*=1-Ot*.35,St=-.9*Ot);else if(rt||dt==="destroyed"&&Q.branch==="air"){let bt=Q.surface??0,vt=(_t,zt)=>{_t.copy(ct),_t.y+=(bt-ct.y)*zt*zt};if(vt(X,lt),St=-1.25*lt,ht(X,U*12))for(let _t=1;_t<=10;_t++){let zt=lt-_t*.054;if(zt<0)break;vt(ut,zt),R.puff(ut.x,ut.y,ut.z,U*(.34+_t*.055)*(1-Gt),_t%2?3422528:5329753)}lt>=1&&(G=!0,St=0)}else if(X.y>=0&&ht(X,U*12)){let bt=C.far?Math.floor($*6*h.farHz)/h.farHz:$*6;R.damage(X,U,bt,dt==="heavy",nt,Q.branch==="air"?Q.heading??0:null)}if(C.visible=ht(X,U*3*Math.max(1,Q.form?.length??1)),!C.visible)continue;(!G||Xt++<h.wrecks)&&I.set(N,X,st,St,G);let et=rt||Q.branch==="air"?"\u589C\u843D":dt==="sunk"&&Q.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";C.text=gt?Q.name+"  \xB7  "+(G?et:X.y===ct.y?Q.level:(X.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(X.y).toFixed(1)):Q.name}I.finish(),I.animate($*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(I.models)&&(s.domElement.dataset.fieldModels=I.models),Z.length=0;for(let N of L)Wt.intersectsBox(N.box)&&($>=.7&&(N.shot.pendingImpact||!ht(N.b,p*.18))||$<.7&&N.shot.kind!=="ray"&&!ht(N.curve.getPoint(Yt,ut),p*.23)&&($>=.47||!ht(N.a,p*.13))||Z.push(N));if(Y.paint(Z,$,U,ht,jt,Dt),l){let N=0,C=$<.7,X=C?Math.max(0,1-Math.max(0,$-.1)/.14):Math.max(0,1-($-.7)/.13);if(!jt&&H&&X>0&&$>=.04)for(let{a:ct,b:Q,shot:gt}of Z){let dt=C?ct:Q;if(!(gt.underwater||Math.abs(dt.y)>.02||!ht(dt,U*10)||(C?gt.skipFlash:!gt.hits||gt.pendingImpact))&&!l.slice(0,N).some(nt=>nt.x===dt.x&&nt.y===dt.z)&&(l[N++].set(dt.x,dt.z,U*(C?9:13),X*H),N>=l.length))break}for(;N<l.length;N++)l[N].w=0}R.finish(),Mt&&r()}function Et(){let $=n.clientWidth,Mt=n.clientHeight;ot??=Or(n,!0),ot.start($,Mt,c,{x:e.target.x,y:e.target.z},h.labels);for(let{text:Dt,p:V,u:jt,visible:Yt,known:Gt}of b){if(!Yt||(ut.copy(V).project(t),Math.abs(ut.x)>1||Math.abs(ut.y)>1||Math.abs(ut.z)>1))continue;let lt=(1+ut.x)*$/2,Ot=(1-ut.y)*Mt/2,Ft=b.length<=8?Math.min(71,Mt*.125):24;ot.caption(lt,Ot,Dt,Gt?jt.side:"unknown",Ft,at===jt.id)}ot.finish()}function Lt(){mt(A,!1,D)}return{paint:mt,names:Et,home:it,inspect:xt,refresh:Lt,lighting:I.lighting,dispose(){R.dispose(),I.dispose(),e.dispose(),ot?.dispose(),y.traverse($=>{$.geometry?.dispose(),$.material?.dispose(),$.isInstancedMesh&&$.dispose()}),i.remove(y)}}}var tl=40,zi=236,Kf=22,uy=.055,fy=i=>Math.max(0,Math.min(i,1));function dy(i){return i=fy(i),i*i*(3-2*i)}function py(i){let t=dy(i),e=zi*Math.pow(Kf/zi,t);return{x:tl*(1-e/zi)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function $f(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function jf(){let i=[],t=[],e=new Ct;function n(o,a,l,c){e.set(c),i.push(...o,...a,...l);for(let u=0;u<3;u++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,u){n(o,a,l,u),n(o,l,c,u)}function r(){let o=new he;return o.setAttribute("position",new Jt(i,3)),o.setAttribute("color",new Jt(t,3)),new ve(o,new an({vertexColors:!0,side:ye}))}return{tri:n,quad:s,mesh:r}}function my(i){let t=jf(),e=$f(434),n=[5529978,4542568,3358297];for(let s=0;s<i;s++){let r=5+e()*242,o=zi-r,a=tl*(o/zi)+Math.sin(2*Math.PI*Math.log(r/zi)/Math.log(Kf/zi))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),u=.04+(.06+.095*e())*l,h=e(),d=h<.37?8885164:h<.7?11318728:12634841,f=[],_=(e()-.5)*.08;for(let x=0;x<7;x++){let m=x*2*Math.PI/7,p=l*(.56+.44*e()),y=p*Math.cos(m);f.push([c+y,u+_*y,r+p*Math.sin(m)*.68])}for(let x=0;x<7;x++){let m=f[x],p=f[(x+1)%7],y=[m[0],0,m[2]],w=[p[0],0,p[2]];t.tri([c,u,r],m,p,d),t.quad(m,p,w,y,n[x%3]);let M=[y[0]-.14,0,y[2]+u*.81];t.quad(y,w,[w[0]-.14,0,w[2]+u*.81],M,2568521),x<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function gy(){let i=jf(),t=2371652,e=1186861,n=6186877,s=$f(1401);function r(c,u,h,d=8,f=t){for(let _=0;_<d;_++){let x=(_-.5)*Math.PI*2/d,m=(_+.5)*Math.PI*2/d,p=[u*Math.cos(x),c,u*Math.sin(x)],y=[u*Math.cos(m),c,u*Math.sin(m)],w=[p[0],c+h,p[2]],M=[y[0],c+h,y[2]];i.quad(p,y,M,w,_%3===0?n:_%3===1?f:e),i.tri([0,c+h,0],w,M,10265523)}}function o(c,u,h,d=t){let f=new z(...c),_=new z(...u),x=_.clone().sub(f).normalize(),p=(Math.abs(x.y)>.95?new z(1,0,0):new z(0,1,0)).cross(x).normalize().multiplyScalar(h),y=x.cross(p).normalize().multiplyScalar(h),w=p;for(let M of[y,p.clone().negate(),y.clone().negate(),p])i.quad(f.clone().add(w).toArray(),f.clone().add(M).toArray(),_.clone().add(M).toArray(),_.clone().add(w).toArray(),d),w=M}function a(c,u,h,d,f){for(let _=0;_<f;_++){let x=(m,p)=>{let y=Math.PI*(.5+m)/2,w=(_+p)/f,M=h+(d-h)*w;return[Math.cos(y)*M,c+w*u,Math.sin(y)*M]};for(let m=0;m<4;m++){let p=x(m,0),y=x(m+1,0);o(p,x(m,1),.076,m<2?e:t),o(p,y,.044),o(p,x(m+1,1),.03),o(y,x(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let u=c*2*Math.PI/17,h=Math.cos(u),d=Math.sin(u);o([1.32*h,5.32,1.32*d],[1.32*h,5.42,1.32*d],.061,s()<.77?16765850:e),o([1.78*h,4.7,1.78*d],[1.78*h,4.99,1.78*d],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let u=11.53-c*.49,h=.38+c*.19;o([-h,u,0],[h,u,0],.034);for(let d of[-1,1])o([d*h,u,0],[d*h,u+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,u,h,d]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let f=(_,x)=>{let m=_*Math.PI/7,p=h*x*Math.cos(m),y=h*x*Math.sin(m),w=h*x*x*.35;return[c+d*(.71*w-.47*p-.51*y),u+.5*w+.86*p,.31+.5*w-.32*p+.79*y]};for(let _=0;_<14;_++)i.tri(f(_,.54),f(_+1,.54),f(0,0),t),i.quad(f(_,.54),f(_+1,.54),f(_+1,1),f(_,1),_%3===1?n:t),_%5===0&&o(f(_,1),[c+d*h*.81,u+h*.58,.31+h*.56],.015);o([0,u-.56,0],f(0,0),.08)}let l=i.mesh();return l.position.x=tl,l}function _y(i){let t=new yn(1500,1500);t.rotateX(-Math.PI/2);let e=new Te({uniforms:{time:i},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Ya}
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
    }`}),n=new ve(t,e);return n.position.y=-uy,n}function xy(i="standard",t=!1){let e=qa({alpha:!0,antialias:i!=="low",powerPreference:"low-power"},t),n=e.domElement,s=new Ne(47,16/9,.09,850),r=new Mi,o={value:0},a=i==="low"||e.software,l=my(a?280:i==="high"?720:510),c=gy();r.add(l,c),e.software||r.add(_y(o));let u=e.software?null:e.getContext(),h,d=new z;s.rotation.x=-.008,n.setAttribute("aria-hidden","true");function f(m){m=Math.max(480,Math.min(Math.floor(m),a?864:i==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function _(m,p){if(h){if(u.clientWaitSync(h,0,0)===u.TIMEOUT_EXPIRED)return null;u.deleteSync(h),h=null}let y=py(m);return s.position.set(y.x,y.y,y.z),o.value=p,e.render(r,s),u&&n.isConnected&&(h=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0)),d.set(tl,13,0).project(s),{x:(d.x+1)*.5,y:(1-d.y)*.5}}function x(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();h&&u.deleteSync(h),e.dispose(),n.remove(),n.width=n.height=0}return{draw:_,resize:f,dispose:x,canvas:n,software:!!e.software}}function Qf(i,t=!1){let e=qa({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let n=e.domElement;n.style.cssText="position:absolute;inset:0;width:100%;height:100%",i.prepend(n);let s=new Mi,r=new fr(16773331,2);r.position.set(-5,8,3);let o=new hr(14085631,6452611,1.7);s.add(r,o);let a=new ar({vertexColors:!0,flatShading:!0,roughness:.88,side:ye}),l=new ve(new he,a),c=new Ne,u=new si,h=new Ze(512,288),d=Array.from({length:4},()=>new _e(0,0,1,0)),f=new Te({uniforms:{flashes:{value:d},glare:{value:1},refl:{value:h.texture},reflecting:{value:!1},resolution:{value:new ft},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Ya}
uniform sampler2D windField;
float windAt(vec2 p){return texture2D(windField,p/128.).r;}
uniform vec4 flashes[4];uniform sampler2D refl;uniform vec2 resolution;uniform bool reflecting;varying vec3 p;uniform float glare,clock,tint,alpha,cover,range;uniform vec3 solar,haze,sea,lightTint,focus;
  void main(){
   vec2 q=p.xz;
   float swell=(windAt(q*vec2(.041,.19)+clock*vec2(.025,.14))-.5)*2.;
   float h1=glare>.5?windAt(q*vec2(.19,1.1)+vec2(swell,clock*.36)):.5+.4*swell;
   float a=swell*.53+(h1-.5)*3.2;
   vec3 v=normalize(cameraPosition-p);
   float shore=clamp(p.y*50.,0.,1.);
   float grazing=pow(1.-clamp(v.y,0.,1.),4.);
   vec3 c=sea*(.94+.14*swell+.09*a);
   c=mix(c,haze,.46*grazing);
   float wave=h1-.5;
   if(glare>.5){
    float ripples=windAt(q*vec2(.81,4.8)+vec2(h1-clock*.31,clock*.81))-.5;
    wave=wave*.54+ripples*.46;
    a=.78*a+ripples*1.8;
    c+=vec3(.11,.14,.16)*(.09*wave+.2*smoothstep(1.08,1.89,a)*(.14+.86*lightTint.b));
   }
   if(reflecting){
    vec2 uv=gl_FragCoord.xy/resolution;
    vec2 at=vec2(uv.x,1.-uv.y)+vec2(wave*.021,wave*.125+swell*.016)*min(1.,85./distance(cameraPosition,p));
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
    c+=lightTint*fade*(.008+.093*distanceBand*distanceBand+(.16+.72*glare)*ridge)*(.20+.84*distanceBand);
    c=mix(c,haze,.19*pow(distanceBand,3.));
   }else{
    if(glare>.5)c+=seaLight(q,v,solar,lightTint,clock,cover);
    c=mix(c,haze,smoothstep(.54,2.2,length(p-focus)/range)*.84);
   }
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
  }`,side:ye}),_=new ve(new he,f);_.renderOrder=-2,f.depthWrite=!1,l.userData.surface="land",_.userData.surface="water",s.add(l,_);let x=Ef(s,f,r,o,i);a.onBeforeCompile=S=>{for(let E of["focus","range","haze","cover"])S.uniforms[E]=f.uniforms[E];S.vertexShader=`varying vec3 groundPoint;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),S.fragmentShader=`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+S.fragmentShader.replace("#include <opaque_fragment>",`
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+cover*.45));
   }
   #include <opaque_fragment>`)};let m=wf(),p=new z,y=new z,w=Xn.standard;s.add(r.target),e.shadowMap.type=Ri,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function M(S){w=Mf(S),e.software&&(w=vf(w));let E=Math.min(devicePixelRatio,w.dpr);return e.getPixelRatio()!==E&&e.setPixelRatio(E),h.setSize(w.reflection||1,Math.ceil(w.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=w.shadow===2,r.target.position.set(0,0,0),f.uniforms.glare.value=+!!w.reflection,n.dataset.quality=w.name,w}M();function b(S,E=!0,T=S,A="grid"){let D=m.get(T,JSON.stringify([w.name,A,E]),w.terrainSlots,()=>Cf(bf(S,w.terrain),E,new Ct).map((I,R)=>{let U=new he;return U.setAttribute("position",new Ae(I.position,3)),U.setIndex(new Ae(I.indices,1)),R===0&&U.setAttribute("color",new Ae(I.colors,3)),U}));for(let[I,R]of[l,_].entries())R.geometry=D[I],R.visible=R.geometry.index.count>0;n.dataset.terrainHits=m.hits}function v(S,E=!0){let T=E&&w.reflection>0&&(S.isPerspectiveCamera||w.shadow===2)&&S.position.y>0&&_.visible;if(f.uniforms.reflecting.value=!!T,r.castShadow){let A=f.uniforms.range.value,D=r.shadow.camera;y.copy(r.position),r.target.position.copy(f.uniforms.focus.value),r.position.normalize().multiplyScalar(A*2).add(r.target.position),Object.assign(D,{left:-A,right:A,top:A,bottom:-A,near:.1,far:4*A}),D.updateProjectionMatrix(),e.shadowMap.needsUpdate=!0}if(f.uniforms.resolution.value.set(n.width,n.height),T){let A=S.isPerspectiveCamera?c:u;A.copy(S,!1),A.position.y*=-1,S.getWorldDirection(p),p.y*=-1,A.lookAt(p.add(A.position)),_.visible=!1,e.setRenderTarget(h);try{e.render(s,A)}finally{e.setRenderTarget(null),_.visible=!0}}e.render(s,S),r.castShadow&&r.position.copy(y)}function g(){m.clear(),h.dispose(),x.dispose(),r.shadow.dispose();for(let S of[l,_])S.material.dispose();e.dispose(),e.forceContextLoss(),n.remove()}return{render:v,target:h,world:x,reflections:d,renderer:e,canvas:n,scene:s,ground:l,ocean:_,terrain:b,configure:M,dispose:g}}function qS(i,t=!1){let e=Qf(i,t),{scene:n,renderer:s,canvas:r,ground:o,ocean:a}=e,l=Or(i),c=new si(-1,1,1,-1,.1,1e5),u=new z,h=ja(n,[]),d=Rc(n),f,_,x=Xn.standard,m=[],p,y=[],w,M=!1,b=-1/0,v=-1/0,g=!1;function S(A){if(A-b<1e3/x.frequency-1){w=requestAnimationFrame(S);return}E(A)}function E(A){if(b=A,w=0,d.paint(A/1e3,f,_,c),a.material.uniforms.clock.value=A*8e-4,h.animate(A*.001),p&&(g||A-v>=1e3/x.farHz)){v=A,p.begin(x.density,x.puffs);for(let D of y){if(p.full)break;let I=D.far?Math.floor(A*x.farHz/1e3)/x.farHz:A/1e3;p.damage(D.point,D.size,I,D.heavy,D.fire,D.air?D.heading??0:null)}p.finish()}e.render(c),r.dataset.particles=(p?.count??0)+d.count,M&&(w=requestAnimationFrame(S))}function T({weather:A,basis:D,center:I,width:R,height:U,zoom:F,vertical:L,grid:B,colored:O,items:k,opacity:H,submerged:Y,motion:tt,crt:q,quality:it,terrainSource:at,terrainKey:xt,reveal:ut=1}){x=e.configure(it),d.configure(A?.showEffects===!1?null:A,x.weather),f=I,_=Math.hypot(R,U)/(F*D.k*D.down)/2,h.lighting(A?.period,e.world.set(A?.showEffects===!1?{period:A.period}:A,I,_,q,tt,x.name)),n.fog.density=0,B&&e.terrain(B,O,xt==null?B:at,xt),o.scale.y=L,o.material.transparent=H<1,o.material.opacity=H,a.material.transparent=H<1||Y,a.material.opacity=H,a.material.uniforms.tint.value=Y?.38:O?1:.55,a.material.uniforms.alpha.value=H*(Y?.54:1);let{c:pt,s:Qt,k:It,down:Wt,up:Ut}=D;(r.width!==Math.floor(R*s.getPixelRatio())||r.height!==Math.floor(U*s.getPixelRatio()))&&s.setSize(R,U,!1),c.right=R/(2*F*It),c.left=-c.right,c.top=U/(2*F*It),c.bottom=-c.top,c.position.set(I.x+Qt*Ut*5e4,Wt*5e4,I.y+pt*Ut*5e4),c.lookAt(I.x,0,I.y),c.updateProjectionMatrix(),c.updateMatrixWorld(),k&&(m=k);let{visible:Z,detailed:ot,medium:ht,wrecks:Tt,culled:mt}=Sf(m,{basis:D,center:I,width:R,height:U,vertical:L,zoom:F},x);if(ut<.42)for(let Et of Z)Et.form=null,Et.lod="far";if(l.start(R,U,A,I,x.labels),ut>.8)for(let Et of Z)l.caption(R/2+Et.px,U/2+Et.py,Et.name,Et.side,Math.min(U*.26,Math.max(14,Et.extent*.68+6)));l.finish(),h.configure(Z,x.shadow),h.begin(),y=[],v=-1/0,Z.forEach((Et,Lt)=>{u.set(Et.x,Et.worldY,Et.y),h.set(Lt,u,Et.size*(Et.form?.kind?Math.min(1,.52+ut*.55):1),Et.flood?.18:0,Et.wreck),!Et.wreck&&(Et.heavy||Et.fire)&&y.push({...Et,point:u.clone()})}),h.finish(),g=y.some(Et=>!Et.far),!p&&y.length&&(p=Qa(n,Xn.high.puffs)),Object.assign(r.dataset,{fieldModels:h.models,period:A?.period??"day",units:m.length,visibleUnits:Z.length,detailed:ot,medium:ht,culled:mt,wrecks:Tt,smoke:y.filter(Et=>Et.heavy).length}),M=tt&&(!s.software&&a.visible||h.moving||y.length>0||d.active()),cancelAnimationFrame(w),E(performance.now())}return{update:T,dispose(){l.dispose(),d.dispose(),M=!1,cancelAnimationFrame(w),h.dispose(),p?.dispose(),e.dispose()}}}function YS(i,t,e,n,s,r=!0,o="standard",a=!1,l=.7){let c=Qf(i,a),{scene:u,renderer:h,canvas:d}=c,f=c.configure(o);d.dataset.period=s?.period??"day",c.terrain(t);let _=new Ne(42,1,.1,1e5),x=new Ja(_,d),m=Rc(u);m.configure(s?.showEffects===!1?null:s,f.weather);let p=new pr(1e3,100,5806509,4884377);p.visible=!1,p.position.set(e[0].x,.05,e[0].y),u.add(p);let y,w,M=!1,b=!1,v=0;function g(){!w&&!M&&(w=requestAnimationFrame(()=>{w=0,b&&(y?.refresh(),b=!1);let A={x:x.target.x,y:x.target.z},D=_.position.distanceTo(x.target),I=c.world.set(s?.showEffects===!1?{period:s.period}:s,A,D,r,!matchMedia("(prefers-reduced-motion: reduce)").matches,f.name);y?.lighting(s?.period,I),m.paint(v*6,A,D,_),c.render(_,e.length<=f.medium),y?.names()}))}function S(){b=!0,g()}function E(){let A=i.clientWidth||1,D=i.clientHeight||1;h.setSize(A,D,!1),_.aspect=A/D,_.updateProjectionMatrix(),S()}E();let T=new ResizeObserver(E);T.observe(i),x.addEventListener("change",S);try{y=Jf({scene:u,camera:_,controls:x,view:i,renderer:h,schedule:g,units:e,shots:n,profile:f,strength:l,weather:s,reflections:h.software?null:c.reflections})}catch(A){throw T.disconnect(),cancelAnimationFrame(w),x.dispose(),m.dispose(),p.dispose(),c.dispose(),A}return{...y,paint(A,D){v=A,b=!1,c.ocean.material.uniforms.clock.value=A*5,y.paint(A,!0,D)},grid(){p.visible=!p.visible,g()},dispose(){M=!0,T.disconnect(),cancelAnimationFrame(w),x.removeEventListener("change",S),p.dispose(),m.dispose(),y.dispose(),c.dispose()}}}export{qS as chart,xy as makePassage,YS as play,Qf as stage};
