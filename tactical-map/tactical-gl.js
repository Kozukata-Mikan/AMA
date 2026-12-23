var Xd=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Ps=new Map;for(let n of Xd)for(let[t,e]of n.options)Ps.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function qd(){return{day:1,time:"12:00",weather:"clear"}}function Yd(n){if(n===void 0)return qd();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!Ps.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...$d(n.climate)}}var Sh=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function bh(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function wh(n){return Yd({time:n,weather:"clear"}),bh(Sh(n))}function Ml(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=bh((Sh(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Th(n,t){let e=Ps.get(Ml(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var Zd=["white","blue","yellow","orange","red"],Jd=24;function Kd(n){if(!n||typeof n!="object"||Array.isArray(n)||!Ps.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function $d(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>Jd||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(Kd)}}}function jd(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Ml(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,u=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*u,dx:c,dy:u,left:r.duration-o})}return i}function Mh(n){return n==="high-temperature"||n==="icing"?0:Zd.indexOf(Ps.get(n)?.level)}function Ah(n,t,e=t,i=jd(n)){let s=Ml(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Mh(l.weather)>=Mh(s)&&(s=l.weather)}return s}var Eh={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},Qd='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Ch={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},Yr=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function tp(n,t,e){let i=Yr(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Ch[o]??Ch[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+Qd;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Sl(n,t,e,i,s=!1){let r=tp(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=Yr(o+20,a+20),c=l.getContext("2d"),u=r.getContext("2d");u.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function h(d,f,x,y,m,p){u.fillStyle=d,u.fillRect(0,0,r.width,r.height),c.globalAlpha=y,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+f,10+x,o,a)}return h("#0c0619",0,1,1,"#090417",5),h("#140822",0,1,.9,"#100916",3),h("#d560bc",-1,0,.46,"#be86f0",9),h("#65a3db",1,0,.44,"#6daedc",4),h(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var ep=n=>String(n).padStart(2,"0"),bl=(n,t,e)=>Math.max(t,Math.min(n,e));function Zr(n,t=!1){let e=Yr(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let p=document.getElementById("gazeExit");if(p){let v=Sl("\u96C6\u4E2D\u306B\u623B\u308B","#fff4ff",15,1.13),w=Sl("<","#f3daff",0,2,!0),_=Yr(v.w+38,Math.max(26,v.h+18)),b=_.getContext("2d");b.drawImage(w.sprite,0,Math.round((_.height-14)/2)-10),b.drawImage(v.sprite,19,-1),p.replaceChildren(_)}}n.append(e);let r=[],o,a,l,c,u,h;function d(p,v,w=15,_=1,b=!1){let M=[p,v,w,_,b].join("|"),g=s.get(M);return g||(g=Sl(p,v,w,_,b),s.size>=280&&s.delete(s.keys().next().value),s.set(M,g)),g}function f(p,v,w){i.drawImage(p.sprite,Math.round(v)-10,Math.round(w)-10)}function x(p,v,w,_,b){if(o=p,a=v,c=b,u=b*2,l=0,h=o<670||a<410,e.width!==o||e.height!==a?(e.width=o,e.height=a):i.clearRect(0,0,o,a),r.length=0,t||r.push([o-181,0,o,Math.max(70,a*.05+48)]),!w?.time||o<235||a<135)return;let M=Math.round(bl(o*.04,16,70)),g=Math.round(bl(a*.06,15,68)),S=Ah({weather:w.base},_,_,w.fronts??[]),E=wh(w.time).label,T=Th(S).label,C="DAY "+ep(w.day??1),N=t||h,P=d(w.time,"#fff4ff",0,N?3:4,!0),A=d(C,"#eedaff",0,N?1.55:2,!0),D=d(T+"  /  "+E,"#f6e8ff",15,N?1:1.2),O=g+A.h+(N?7:11);f(A,M,g),f(P,M,O),f(D,M-1,O+P.h+(N?4:10));let I=C+" "+w.time+" "+T+" "+E;e.dataset.weather!==I&&(e.dataset.weather=I),r.push([0,0,M+Math.max(P.w,D.w)+20,O+P.h+D.h+17])}function y(p,v,w,_,b=20,M=!1){if(!w||l>=c||p<0||v<0||p>o||v>a||u--<=0)return;let g=Eh[_]??Eh.unknown,S=Math.max(5,Math.min(32,Math.floor((o-28)/18))),E=w.length>S?Array.from(w).slice(0,S-1).join("")+"\u2026":w,T=d(E,g,16,t||h?1:1.17),C=t?12:16,N=M?[[p-T.w/2,a-49]]:[[p+C,v-b-T.h],[p-C-T.w,v-b-T.h],[p+C,v+b],[p-C-T.w,v+b],[p-T.w/2,v-b-T.h-20],[p-T.w/2,v+b+20]];for(let[P,A]of N){let D=Math.round(P),O=Math.round(A);if(!(D<8||O<9||D+T.w>o-7||O+T.h>a-8)&&!r.some(I=>D<I[2]+6&&D+T.w>I[0]-6&&O<I[3]+2&&O+T.h>I[1]-2)){if(r.push([D,O,D+T.w,O+T.h]),!t&&!M){let I=O>v,F=I?1:-1,z=bl(p,D+2,D+T.w-2),k=I?O-2:O+T.h+1;i.fillStyle=g,i.globalAlpha=.6;let W=Math.max(1,Math.abs(k-v));for(let q=5;q<W;q++)i.fillRect(Math.round(p+(z-p)*q/W),Math.round(v+F*q),1,1);i.globalAlpha=1}f(T,D,O),l++;break}}}function m(){e.dataset.labels=String(l)}return{start:x,caption:y,finish:m,dispose(){s.clear(),e.remove()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uu=0,rc=1,fu=2;var Ui=1,du=2,Ss=3,di=0,Ke=1,ye=2,Fi=0,bs=1,br=2,oc=3,ac=4,aa=5;var Oi=100,pu=101,mu=102,gu=103,xu=104,_u=200,la=201,yu=202,vu=203,lc=204,wr=205,Mu=206,Su=207,bu=208,wu=209,Tu=210,Au=211,Eu=212,Cu=213,Ru=214,bo=0,wo=1,To=2,hs=3,Ao=4,Eo=5,Co=6,Ro=7,ca=0,Pu=1,Iu=2,Pn=0,cc=1,hc=2,uc=3,fc=4,dc=5,pc=6,mc=7;var gc=300,Bi=301,ws=302,ha=303,ua=304,ri=1e3,En=1001,Po=1002,Fe=1003,Lu=1004;var Tr=1005;var Ae=1006,fa=1007;var hn=1008;var Qe=1009,xc=1010,_c=1011,Ts=1012,da=1013,bn=1014,dn=1015,wn=1016,pa=1017,ma=1018,zi=1020,yc=35902,vc=35899,Mc=1021,Sc=1022,Tn=1023,Vn=1026,qn=1027,pi=1028,ga=1029,mi=1030,xa=1031;var _a=1033,Ar=33776,Er=33777,Cr=33778,Rr=33779,ya=35840,va=35841,Ma=35842,Sa=35843,ba=36196,wa=37492,Ta=37496,Aa=37488,Ea=37489,Pr=37490,Ca=37491,Ra=37808,Pa=37809,Ia=37810,La=37811,Da=37812,Na=37813,Ua=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Va=37820,Ga=37821,Ha=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,Ir=36285,Za=36286;var Ws=2300,Io=2301,Mo=2302,Zl=2303,Jl=2400,Kl=2401,$l=2402;var Du=3200;var Lr=0,Nu=1,Yn="",sn="srgb",Xs="srgb-linear",qs="linear",de="srgb";var So=7680;var Uu=519,Fu=512,Ou=513,Bu=514,bc=515,zu=516,ku=517,wc=518,Tc=519,Vu=35044,pn=35048;var Ac="300 es",fn=2e3,us=2001;function np(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ip(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gu(){let n=Ys("canvas");return n.style.display="block",n}var Rh={},fs=null;function Ec(...n){let t="THREE."+n.shift();fs?fs("log",t,...n):console.log(t,...n)}function Hu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=Hu(n);let t="THREE."+n.shift();if(fs)fs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Hu(n);let t="THREE."+n.shift();if(fs)fs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zs(...n){let t=n.join(" ");t in Rh||(Rh[t]=!0,Kt(...n))}function Wu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xu={[bo]:bo,[To]:Co,[Ao]:Ao,[hs]:Eo,[wo]:wo,[Co]:To,[Ro]:Ro,[Eo]:hs},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,ks=Math.PI/180,ds=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Cc(n,t){return(n%t+t)%t}function sp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rp(n,t,e){return n!==t?(e-n)/(t-n):0}function Vs(n,t,e){return(1-e)*n+e*t}function op(n,t,e,i){return Vs(n,t,1-Math.exp(-e*i))}function ap(n,t=1){return t-Math.abs(Cc(n,t*2)-t)}function lp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function up(n,t){return n+Math.random()*(t-n)}function fp(n){return n*(.5-Math.random())}function dp(n){n!==void 0&&(Ph=n);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pp(n){return n*ks}function mp(n){return n*ds}function gp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _p(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*u,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(n,t){if(t.constructor===Float32Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yu(n,t){if(t.constructor===Float32Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Zn={DEG2RAD:ks,RAD2DEG:ds,generateUUID:ki,clamp:se,euclideanModulo:Cc,mapLinear:sp,inverseLerp:rp,lerp:Vs,damp:op,pingpong:ap,smoothstep:lp,smootherstep:cp,randInt:hp,randFloat:up,randFloatSpread:fp,seededRandom:dp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:Rc,setQuaternionFromProperEuler:_p,normalize:Yu,denormalize:qu},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(h!==y||l!==d||c!==f||u!==x){let m=l*d+c*f+u*x+h*y;m<0&&(d=-d,f=-f,x=-x,y=-y,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);p=Math.sin(p*v)/w,a=Math.sin(a*v)/w,l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+y*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+x*a,h=h*p+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*f-c*d,t[e+1]=l*x+u*d+c*h-a*f,t[e+2]=c*x+u*f+a*d-l*h,t[e+3]=u*x-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new B,Ih=new ze,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],x=i[8],y=s[0],m=s[3],p=s[6],v=s[1],w=s[4],_=s[7],b=s[2],M=s[5],g=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*m+a*w+l*M,r[6]=o*p+a*_+l*g,r[1]=c*y+u*v+h*b,r[4]=c*m+u*w+h*M,r[7]=c*p+u*_+h*g,r[2]=d*y+f*v+x*b,r[5]=d*m+f*w+x*M,r[8]=d*p+f*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=e*h+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Qt,Lh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:t,whitePoint:i,transfer:qs,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var le=yp();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ji,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ji===void 0&&(Ji=Ys("canvas")),Ji.width=t.width,Ji.height=t.height;let s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Mp=0,El=new B,$e=class n extends vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=En,s=En,r=Ae,o=hn,a=Tn,l=Qe,c=n.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ki(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=gc;$e.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(f+1)/2,b=(p+1)/2,M=(u+d)/4,g=(h+y)/4,S=(x+m)/4;return w>_&&w>b?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=g/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Do{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zs=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,h,d,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,d,f,x,y,m)}set(t,e,i,s,r,o,a,l,c,u,h,d,f,x,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,x=a*u,y=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+x*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,x=c*u,y=c*h;e[0]=d+y*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-x,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,x=c*u,y=c*h;e[0]=d-y*a,e[4]=-o*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*u,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,x=a*u,y=a*h;e[0]=l*u,e[4]=x*c-f,e[8]=d*c+y,e[1]=l*h,e[5]=y*c+d,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=y-d*h,e[8]=x*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+x,e[10]=d-y*h}else if(t.order==="XZY"){let d=o*l,f=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+y,e[5]=o*u,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*u,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(i,en),Qn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(i,en)),Qn.normalize(),Jr.crossVectors(en,Qn),s[0]=Qn.x,s[4]=Jr.x,s[8]=en.x,s[1]=Qn.y,s[5]=Jr.y,s[9]=en.y,s[2]=Qn.z,s[6]=Jr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],x=i[2],y=i[6],m=i[10],p=i[14],v=i[3],w=i[7],_=i[11],b=i[15],M=s[0],g=s[4],S=s[8],E=s[12],T=s[1],C=s[5],N=s[9],P=s[13],A=s[2],D=s[6],O=s[10],I=s[14],F=s[3],z=s[7],k=s[11],W=s[15];return r[0]=o*M+a*T+l*A+c*F,r[4]=o*g+a*C+l*D+c*z,r[8]=o*S+a*N+l*O+c*k,r[12]=o*E+a*P+l*I+c*W,r[1]=u*M+h*T+d*A+f*F,r[5]=u*g+h*C+d*D+f*z,r[9]=u*S+h*N+d*O+f*k,r[13]=u*E+h*P+d*I+f*W,r[2]=x*M+y*T+m*A+p*F,r[6]=x*g+y*C+m*D+p*z,r[10]=x*S+y*N+m*O+p*k,r[14]=x*E+y*P+m*I+p*W,r[3]=v*M+w*T+_*A+b*F,r[7]=v*g+w*C+_*D+b*z,r[11]=v*S+w*N+_*O+b*k,r[15]=v*E+w*P+_*I+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],x=t[3],y=t[7],m=t[11],p=t[15],v=l*f-c*d,w=a*f-c*h,_=a*d-l*h,b=o*f-c*u,M=o*d-l*u,g=o*h-a*u;return e*(y*v-m*w+p*_)-i*(x*v-m*b+p*M)+s*(x*w-y*b+p*g)-r*(x*_-y*M+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],x=t[12],y=t[13],m=t[14],p=t[15],v=e*a-i*o,w=e*l-s*o,_=e*c-r*o,b=i*l-s*a,M=i*c-r*a,g=s*c-r*l,S=u*y-h*x,E=u*m-d*x,T=u*p-f*x,C=h*m-d*y,N=h*p-f*y,P=d*p-f*m,A=v*P-w*N+_*C+b*T-M*E+g*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=(a*P-l*N+c*C)*D,t[1]=(s*N-i*P-r*C)*D,t[2]=(y*g-m*M+p*b)*D,t[3]=(d*M-h*g-f*b)*D,t[4]=(l*T-o*P-c*E)*D,t[5]=(e*P-s*T+r*E)*D,t[6]=(m*_-x*g-p*w)*D,t[7]=(u*g-d*_+f*w)*D,t[8]=(o*N-a*T+c*S)*D,t[9]=(i*T-e*N-r*S)*D,t[10]=(x*M-y*_+p*v)*D,t[11]=(h*_-u*M-f*v)*D,t[12]=(a*E-o*C-l*S)*D,t[13]=(e*C-i*E+s*S)*D,t[14]=(y*w-x*b-m*v)*D,t[15]=(u*b-h*w+d*v)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,y=o*u,m=o*h,p=a*h,v=l*c,w=l*u,_=l*h,b=i.x,M=i.y,g=i.z;return s[0]=(1-(y+p))*b,s[1]=(f+_)*b,s[2]=(x-w)*b,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(x+w)*g,s[9]=(m-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);let c=1/o,u=1/a,h=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,e.setFromRotationMatrix(xn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=fn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===fn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===us)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===fn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===us)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ki=new B,xn=new te,Sp=new B(0,0,0),bp=new B(1,1,1),Qn=new B,Jr=new B,en=new B,Nh=new te,Uh=new ze,Cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,Fh=new B,$i=new ze,Nn=new te,Kr=new B,Is=new B,Tp=new B,Ap=new ze,Oh=new B(1,0,0),Bh=new B(0,1,0),zh=new B(0,0,1),kh={type:"added"},Ep={type:"removed"},ji={type:"childadded",child:null},Cl={type:"childremoved",child:null},Ee=class n extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Cn,i=new ze,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Qt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(zh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Is,Kr,this.up):Nn.lookAt(Kr,Is,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Nn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),ji.child=t,this.dispatchEvent(ji),ji.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ee.DEFAULT_UP=new B(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Rl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Cc(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Rl(o,r,t+1/3),this.g=Rl(o,r,t),this.b=Rl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return le.workingToColorSpace(He.copy(this),t),Math.round(se(He.r*255,0,255))*65536+Math.round(se(He.g*255,0,255))*256+Math.round(se(He.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=sn){le.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL($r);let i=Vs(ti.h,$r.h,e),s=Vs(ti.s,$r.s,e),r=Vs(ti.l,$r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ct;Ct.NAMES=Zu;var Ks=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new B,Un=new B,Pl=new B,Fn=new B,Qi=new B,ts=new B,Vh=new B,Il=new B,Ll=new B,Dl=new B,Nl=new xe,Ul=new xe,Fl=new xe,si=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Un.subVectors(i,e),Pl.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Un),l=_n.dot(Pl),c=Un.dot(Un),u=Un.dot(Pl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Un.subVectors(t,e),_n.cross(Un).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),_n.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,i),ts.subVectors(r,i),Il.subVectors(t,i);let l=Qi.dot(Il),c=ts.dot(Il);if(l<=0&&c<=0)return e.copy(i);Ll.subVectors(t,s);let u=Qi.dot(Ll),h=ts.dot(Ll);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Qi,o);Dl.subVectors(t,r);let f=Qi.dot(Dl),x=ts.dot(Dl);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(ts,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return Vh.subVectors(r,s),a=(h-u)/(h-u+(f-x)),e.copy(s).addScaledVector(Vh,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(i).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),Qr.subVectors(this.max,Ls),es.subVectors(t.a,Ls),ns.subVectors(t.b,Ls),is.subVectors(t.c,Ls),ei.subVectors(ns,es),ni.subVectors(is,ns),bi.subVectors(es,is);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-bi.z,bi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,bi.z,0,-bi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-bi.y,bi.x,0];return!Ol(e,es,ns,is,Qr)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,es,ns,is,Qr))?!1:(to.crossVectors(ei,ni),e=[to.x,to.y,to.z],Ol(e,es,ns,is,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new B,new B,new B,new B,new B,new B,new B,new B],yn=new B,jr=new on,es=new B,ns=new B,is=new B,ei=new B,ni=new B,bi=new B,Ls=new B,Qr=new B,to=new B,wi=new B;function Ol(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wi.fromArray(n,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),u=i.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var we=new B,eo=new mt,Rp=0,Ue=class extends vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.array)}};var $s=class extends Ue{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var js=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qs=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pp=new on,Ds=new B,Bl=new B,Oe=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Bl)),this.expandByPoint(Ds.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,un=new te,zl=new Ee,ss=new B,nn=new on,Ns=new on,De=new B,he=class n extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,i){return un.makeTranslation(t,e,i),this.applyMatrix4(un),this}scale(t,e,i){return un.makeScale(t,e,i),this.applyMatrix4(un),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,Ns.min),nn.expandByPoint(De),De.addVectors(nn.max,Ns.max),nn.expandByPoint(De)):(nn.expandByPoint(Ns.min),nn.expandByPoint(Ns.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)De.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(t,c),De.add(ss)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new B,l[E]=new B;let u=new B,h=new B,d=new B,f=new mt,x=new mt,y=new mt,m=new B,p=new B;function v(E,T,C){c[E]=c[T]=c[C]=1,u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),y.fromBufferAttribute(r,C),h.sub(u),d.sub(u),x.sub(f),y.sub(f);let N=1/(x.x*y.y-y.x*x.y);isFinite(N)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(N),p.copy(d).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(N),a[E].add(m),a[T].add(m),a[C].add(m),l[E].add(p),l[T].add(p),l[C].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,T=w.length;E<T;++E){let C=w[E],N=C.start,P=C.count;for(let A=N,D=N+P;A<D;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new B,b=new B,M=new B,g=new B;function S(E){M.fromBufferAttribute(s,E),g.copy(M);let T=a[E];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),b.crossVectors(g,T);let N=b.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,N)}for(let E=0,T=i.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)d[x++]=c[f++]}return new Ue(d,u,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kl=new B,Lp=new B,Dp=new Qt,rn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kl.subVectors(i,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Np=0,Rn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=bs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=wr,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new B,Vl=new B,no=new B,io=new B,Ri=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vl.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vl).addScaledVector(no,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,x=e.x-o.x,y=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,w=i.z-o.z,_=Math.abs(l),b=Math.abs(c),M=Math.abs(u),g,S,E,T,C,N,P,A,D,O,I,F;if(_>=b&&_>=M?(E=l,N=h,D=x,F=p,l>=0?(g=c,S=u,T=d,C=f,P=y,A=m,O=v,I=w):(g=u,S=c,T=f,C=d,P=m,A=y,O=w,I=v)):b>=M?(E=c,N=d,D=y,F=v,c>=0?(g=u,S=l,T=f,C=h,P=m,A=x,O=w,I=p):(g=l,S=u,T=h,C=f,P=x,A=m,O=p,I=w)):(E=u,N=f,D=m,F=w,u>=0?(g=l,S=c,T=h,C=d,P=x,A=y,O=p,I=v):(g=c,S=l,T=d,C=h,P=y,A=x,O=v,I=p)),E===0)return null;let z=g/E,k=S/E,W=1/E,q=T-z*N,Z=C-k*N,H=P-z*D,K=A-k*D,et=O-z*F,at=I-k*F,J=et*K-at*H,ct=q*at-Z*et,Dt=H*Z-K*q;if(s){if(J<0||ct<0||Dt<0)return null}else if((J<0||ct<0||Dt<0)&&(J>0||ct>0||Dt>0))return null;let dt=J+ct+Dt;if(dt===0)return null;let Rt=W*(J*N+ct*D+Dt*F);return(dt>0?Rt<0:Rt>0)?null:this.at(Rt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gh=new te,Ti=new Ri,so=new Oe,Hh=new B,ro=new B,oo=new B,ao=new B,Gl=new B,lo=new B,Wh=new B,co=new B,ve=class extends Ee{constructor(t=new he,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Gl.fromBufferAttribute(h,t),o?lo.addScaledVector(Gl,u):lo.addScaledVector(Gl.sub(e),u))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(so.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(so,Hh)===null||Ti.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,b=w;_<b;_+=3){let M=a.getX(_),g=a.getX(_+1),S=a.getX(_+2);s=ho(this,p,t,i,c,u,h,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let v=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=ho(this,o,t,i,c,u,h,v,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,b=w;_<b;_+=3){let M=_,g=_+1,S=_+2;s=ho(this,p,t,i,c,u,h,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let v=m,w=m+1,_=m+2;s=ho(this,o,t,i,c,u,h,v,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Up(n,t,e,i,s,r,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:n}}function ho(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ro),n.getVertexPosition(l,oo),n.getVertexPosition(c,ao);let u=Up(n,t,e,i,ro,oo,ao,Wh);if(u){let h=new B;si.getBarycoord(Wh,ro,oo,ao,h),s&&(u.uv=si.getInterpolatedAttribute(s,a,l,c,h,new mt)),r&&(u.uv1=si.getInterpolatedAttribute(r,a,l,c,h,new mt)),o&&(u.normal=si.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};si.getNormal(ro,oo,ao,d.normal),u.face=d,u.barycoord=h}return u}var Gn=class extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Fe,u=Fe,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new te,Xh=new te,uo=[],qh=new on,Fp=new te,Us=new ve,Fs=new Oe,Hn=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),qh.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),Fs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(i),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Xh.multiplyMatrices(i,rs),Us.matrixWorld=Xh,Us.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){let l=uo[o];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(s*this.count),s,this.count,pi,dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ai=new Oe,Op=new mt(.5,.5),fo=new B,je=class{constructor(t=new rn,e=new rn,i=new rn,s=new rn,r=new rn,o=new rn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],y=r[9],m=r[10],p=r[11],v=r[12],w=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-x,b-v).normalize(),s[1].setComponents(c+o,f+u,p+x,b+v).normalize(),s[2].setComponents(c+a,f+h,p+y,b+w).normalize(),s[3].setComponents(c-a,f-h,p-y,b-w).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,b-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-_).normalize(),e===fn)s[5].setComponents(c+l,f+d,p+m,b+_).normalize();else if(e===us)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=Op.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new te,Uo=class n{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new je),i[s].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new je),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wn=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new B,Oo=new B,Zh=new te,Os=new Ri,po=new Oe,Hl=new B,Jh=new B,Bo=class extends Ee{constructor(t=new he,e=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Oo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fo.distanceTo(Oo);t.setAttribute("lineDistance",new $t(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Zh.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=f,m=x-1;y<m;y+=c){let p=u.getX(y),v=u.getX(y+1),w=mo(this,t,Os,l,p,v,y);w&&e.push(w)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(f),p=mo(this,t,Os,l,y,m,x-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let y=f,m=x-1;y<m;y+=c){let p=mo(this,t,Os,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=mo(this,t,Os,l,x-1,f,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Fo.fromBufferAttribute(a,s),Oo.fromBufferAttribute(a,r),e.distanceSqToSegment(Fo,Oo,Hl,Jh)>i)return;Hl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hl);if(!(c<t.near||c>t.far))return{distance:c,point:Jh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Kh=new B,$h=new B,oi=class extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Kh.fromBufferAttribute(e,s),$h.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Kh.distanceTo($h);t.setAttribute("lineDistance",new $t(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends $e{constructor(t=[],e=Bi,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xn=class extends $e{constructor(t,e,i=bn,s,r,o,a=Fe,l=Fe,c,u=Vn,h=1){if(u!==Vn&&u!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},er=class extends Xn{constructor(t,e=bn,i=Bi,s,r,o=Fe,a=Fe,l,c=Vn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gs=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function x(y,m,p,v,w,_,b,M,g,S,E){let T=_/g,C=b/S,N=_/2,P=b/2,A=M/2,D=g+1,O=S+1,I=0,F=0,z=new B;for(let k=0;k<O;k++){let W=k*C-P;for(let q=0;q<D;q++){let Z=q*T-N;z[y]=Z*v,z[m]=W*w,z[p]=A,c.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[p]=M>0?1:-1,u.push(z.x,z.y,z.z),h.push(q/g),h.push(1-k/S),I+=1}}for(let k=0;k<S;k++)for(let W=0;W<g;W++){let q=d+W+D*k,Z=d+W+D*(k+1),H=d+(W+1)+D*(k+1),K=d+(W+1)+D*k;l.push(q,Z,K),l.push(Z,H,K),F+=6}a.addGroup(f,F,E),f+=F,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,u=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var zo=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new B,_=new B,b=new B;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],_),f(e[M+2],b),l(w,_,b,v)}function l(v,w,_,b){let M=b+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let E=v.clone().lerp(_,S/M),T=w.clone().lerp(_,S/M),C=M-S;for(let N=0;N<=C;N++)N===0&&S===M?g[S][N]=E:g[S][N]=E.clone().lerp(T,N/C)}for(let S=0;S<M;S++)for(let E=0;E<2*(M-S)-1;E++){let T=Math.floor(E/2);E%2===0?(d(g[S][T+1]),d(g[S+1][T]),d(g[S][T])):(d(g[S][T+1]),d(g[S+1][T+1]),d(g[S+1][T]))}}function c(v){let w=new B;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let v=new B;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],b=o[v+4],M=Math.max(w,_,b),g=Math.min(w,_,b);M>.9&&g<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function x(){let v=new B,w=new B,_=new B,b=new B,M=new mt,g=new mt,S=new mt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),M.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),b.copy(v).add(w).add(_).divideScalar(3);let C=m(b);y(M,T+0,v,C),y(g,T+2,w,C),y(S,T+4,_,C)}}function y(v,w,_,b){b<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new te;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xs=class extends ln{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends xs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var jh=new B,Qh=new B,Wl=new Ic,Xl=new Ic,ql=new Ic,Vo=class extends ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(jh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Wl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,y,m),Xl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,y,m),ql.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Xl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ql.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Bp(n,t){let e=1-n;return e*e*t}function zp(n,t){return 2*(1-n)*n*t}function kp(n,t){return n*n*t}function Gs(n,t,e,i){return Bp(n,t)+zp(n,e)+kp(n,i)}function Vp(n,t){let e=1-n;return e*e*e*t}function Gp(n,t){let e=1-n;return 3*e*e*n*t}function Hp(n,t){return 3*(1-n)*n*n*t}function Wp(n,t){return n*n*n*t}function Hs(n,t,e,i,s){return Vp(n,t)+Gp(n,e)+Hp(n,i)+Wp(n,s)}var sr=class extends ln{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends ln{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y),Hs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rr=class extends ln{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ln{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pi=class extends ln{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ln{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y),Gs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(tu(a,l.x,c.x,u.x,h.x),tu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Vo,CubicBezierCurve:sr,CubicBezierCurve3:Go,EllipseCurve:xs,LineCurve:rr,LineCurve3:Ho,QuadraticBezierCurve:Pi,QuadraticBezierCurve3:Wo,SplineCurve:or}),Xo=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ar=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new rr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Pi(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new sr(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new or(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new xs(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends ar{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ar().fromJSON(s))}return this}};function Xp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ju(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Kp(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let d=e;d<s;d+=e){let f=n[d],x=n[d+1];f<a&&(a=f),x<l&&(l=x),f>u&&(u=f),x>h&&(h=x)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return lr(r,o,e,a,l,c,0),o}function Ju(n,t,e,i,s){let r;if(s===am(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=eu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=eu(o/i|0,n[o],n[o+1],r);return r&&_s(r,r.next)&&(hr(r),r=r.next),r}function Li(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_s(e,e.next)||Se(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&em(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Yp(n,i,s,r):qp(n)){t.push(l.i,n.i,c.i),hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Zp(Li(n),t),lr(n,t,e,i,s,r,2)):o===2&&Jp(n,t,e,i,s,r):lr(Li(n),t,e,i,s,r,1);break}}}function qp(n){let t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&Bs(s,a,r,l,o,c,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Yp(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),x=Math.min(u,h,d),y=Math.max(a,l,c),m=Math.max(u,h,d),p=Ql(f,x,t,e,i),v=Ql(y,m,t,e,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=p&&_&&_.z<=v;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=m&&w!==s&&w!==o&&Bs(a,u,l,h,c,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Bs(a,u,l,h,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=m&&w!==s&&w!==o&&Bs(a,u,l,h,c,d,w.x,w.y)&&Se(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Bs(a,u,l,h,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Zp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!_s(i,s)&&$u(i,e,e.next,s)&&cr(i,s)&&cr(s,i)&&(t.push(i.i,e.i,s.i),hr(e),hr(e.next),e=n=s),e=e.next}while(e!==n);return Li(e)}function Jp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sm(o,a)){let l=ju(o,a);o=Li(o,o.next),l=Li(l,l.next),lr(o,t,e,i,s,r,0),lr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kp(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ju(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(im(c))}s.sort($p);for(let r=0;r<s.length;r++)e=jp(s[r],e);return e}function $p(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function jp(n,t){let e=Qp(n,t);if(!e)return t;let i=ju(e,n);return Li(i,i.next),Li(e,e.next)}function Qp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(_s(n,e))return e;do{if(_s(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ku(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);cr(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&tm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function tm(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function em(n,t,e,i){let s=n;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nm(s)}function nm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ql(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function im(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ku(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Bs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ku(n,t,e,i,s,r,o,a)}function sm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!rm(n,t)&&(cr(n,t)&&cr(t,n)&&om(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||_s(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _s(n,t){return n.x===t.x&&n.y===t.y}function $u(n,t,e,i){let s=xo(Se(n,t,e)),r=xo(Se(n,t,i)),o=xo(Se(e,i,n)),a=xo(Se(e,i,t));return!!(s!==r&&o!==a||s===0&&go(n,e,t)||r===0&&go(n,i,t)||o===0&&go(e,n,i)||a===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xo(n){return n>0?1:n<0?-1:0}function rm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function cr(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function om(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ju(n,t){let e=tc(n.i,n.x,n.y),i=tc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function eu(n,t,e,i){let s=tc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ec=class{static triangulate(t,e,i=2){return Xp(t,e,i)}},Ei=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];nu(t),iu(i,t);let o=t.length;e.forEach(nu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,iu(i,e[l]);let a=ec.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function iu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ur=class n extends he{constructor(t=new Ii([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:lm,w,_=!1,b,M,g,S;if(p){w=p.getSpacedPoints(u),_=!0,d=!1;let $=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,$),M=new B,g=new B,S=new B}d||(m=0,f=0,x=0,y=0);let E=a.extractPoints(c),T=E.shape,C=E.holes;if(!Ei.isClockWise(T)){T=T.reverse();for(let $=0,ht=C.length;$<ht;$++){let ft=C[$];Ei.isClockWise(ft)&&(C[$]=ft.reverse())}}function P($){let ft=10000000000000001e-36,bt=$[0];for(let vt=1;vt<=$.length;vt++){let qt=vt%$.length,Bt=$[qt],tt=Bt.x-bt.x,wt=Bt.y-bt.y,xt=tt*tt+wt*wt,V=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(bt.x),Math.abs(bt.y)),Zt=ft*V*V;if(xt<=Zt){$.splice(qt,1),vt--;continue}bt=Bt}}P(T),C.forEach(P);let A=C.length,D=T;for(let $=0;$<A;$++){let ht=C[$];T=T.concat(ht)}function O($,ht,ft){return ht||jt("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ht,ft)}let I=T.length;function F($,ht,ft){let bt,vt,qt,Bt=$.x-ht.x,tt=$.y-ht.y,wt=ft.x-$.x,xt=ft.y-$.y,V=Bt*Bt+tt*tt,Zt=Bt*xt-tt*wt;if(Math.abs(Zt)>Number.EPSILON){let zt=Math.sqrt(V),Vt=Math.sqrt(wt*wt+xt*xt),ut=ht.x-tt/zt,Ft=ht.y+Bt/zt,Lt=ft.x-xt/Vt,kt=ft.y+wt/Vt,U=((Lt-ut)*xt-(kt-Ft)*wt)/(Bt*xt-tt*wt);bt=ut+Bt*U-$.x,vt=Ft+tt*U-$.y;let R=bt*bt+vt*vt;if(R<=2)return new mt(bt,vt);qt=Math.sqrt(R/2)}else{let zt=!1;Bt>Number.EPSILON?wt>Number.EPSILON&&(zt=!0):Bt<-Number.EPSILON?wt<-Number.EPSILON&&(zt=!0):Math.sign(tt)===Math.sign(xt)&&(zt=!0),zt?(bt=-tt,vt=Bt,qt=Math.sqrt(V)):(bt=Bt,vt=tt,qt=Math.sqrt(V/2))}return new mt(bt/qt,vt/qt)}let z=[];for(let $=0,ht=D.length,ft=ht-1,bt=$+1;$<ht;$++,ft++,bt++)ft===ht&&(ft=0),bt===ht&&(bt=0),z[$]=F(D[$],D[ft],D[bt]);let k=[],W,q=z.concat();for(let $=0,ht=A;$<ht;$++){let ft=C[$];W=[];for(let bt=0,vt=ft.length,qt=vt-1,Bt=bt+1;bt<vt;bt++,qt++,Bt++)qt===vt&&(qt=0),Bt===vt&&(Bt=0),W[bt]=F(ft[bt],ft[qt],ft[Bt]);k.push(W),q=q.concat(W)}let Z;if(m===0)Z=Ei.triangulateShape(D,C);else{let $=[],ht=[];for(let ft=0;ft<m;ft++){let bt=ft/m,vt=f*Math.cos(bt*Math.PI/2),qt=x*Math.sin(bt*Math.PI/2)+y;for(let Bt=0,tt=D.length;Bt<tt;Bt++){let wt=O(D[Bt],z[Bt],qt);ct(wt.x,wt.y,-vt),bt===0&&$.push(wt)}for(let Bt=0,tt=A;Bt<tt;Bt++){let wt=C[Bt];W=k[Bt];let xt=[];for(let V=0,Zt=wt.length;V<Zt;V++){let zt=O(wt[V],W[V],qt);ct(zt.x,zt.y,-vt),bt===0&&xt.push(zt)}bt===0&&ht.push(xt)}}Z=Ei.triangulateShape($,ht)}let H=Z.length,K=x+y;for(let $=0;$<I;$++){let ht=d?O(T[$],q[$],K):T[$];_?(g.copy(b.normals[0]).multiplyScalar(ht.x),M.copy(b.binormals[0]).multiplyScalar(ht.y),S.copy(w[0]).add(g).add(M),ct(S.x,S.y,S.z)):ct(ht.x,ht.y,0)}for(let $=1;$<=u;$++)for(let ht=0;ht<I;ht++){let ft=d?O(T[ht],q[ht],K):T[ht];_?(g.copy(b.normals[$]).multiplyScalar(ft.x),M.copy(b.binormals[$]).multiplyScalar(ft.y),S.copy(w[$]).add(g).add(M),ct(S.x,S.y,S.z)):ct(ft.x,ft.y,h/u*$)}for(let $=m-1;$>=0;$--){let ht=$/m,ft=f*Math.cos(ht*Math.PI/2),bt=x*Math.sin(ht*Math.PI/2)+y;for(let vt=0,qt=D.length;vt<qt;vt++){let Bt=O(D[vt],z[vt],bt);ct(Bt.x,Bt.y,h+ft)}for(let vt=0,qt=C.length;vt<qt;vt++){let Bt=C[vt];W=k[vt];for(let tt=0,wt=Bt.length;tt<wt;tt++){let xt=O(Bt[tt],W[tt],bt);_?ct(xt.x,xt.y+w[u-1].y,w[u-1].x+ft):ct(xt.x,xt.y,h+ft)}}}et(),at();function et(){let $=s.length/3;if(d){let ht=0,ft=I*ht;for(let bt=0;bt<H;bt++){let vt=Z[bt];Dt(vt[2]+ft,vt[1]+ft,vt[0]+ft)}ht=u+m*2,ft=I*ht;for(let bt=0;bt<H;bt++){let vt=Z[bt];Dt(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let ht=0;ht<H;ht++){let ft=Z[ht];Dt(ft[2],ft[1],ft[0])}for(let ht=0;ht<H;ht++){let ft=Z[ht];Dt(ft[0]+I*u,ft[1]+I*u,ft[2]+I*u)}}i.addGroup($,s.length/3-$,0)}function at(){let $=s.length/3,ht=0;J(D,ht),ht+=D.length;for(let ft=0,bt=C.length;ft<bt;ft++){let vt=C[ft];J(vt,ht),ht+=vt.length}i.addGroup($,s.length/3-$,1)}function J($,ht){let ft=$.length;for(;--ft>=0;){let bt=ft,vt=ft-1;vt<0&&(vt=$.length-1);for(let qt=0,Bt=u+m*2;qt<Bt;qt++){let tt=I*qt,wt=I*(qt+1),xt=ht+bt+tt,V=ht+vt+tt,Zt=ht+vt+wt,zt=ht+bt+wt;dt(xt,V,Zt,zt)}}}function ct($,ht,ft){l.push($),l.push(ht),l.push(ft)}function Dt($,ht,ft){Rt($),Rt(ht),Rt(ft);let bt=s.length/3,vt=v.generateTopUV(i,s,bt-3,bt-2,bt-1);At(vt[0]),At(vt[1]),At(vt[2])}function dt($,ht,ft,bt){Rt($),Rt(ht),Rt(bt),Rt(ht),Rt(ft),Rt(bt);let vt=s.length/3,qt=v.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);At(qt[0]),At(qt[1]),At(qt[3]),At(qt[1]),At(qt[2]),At(qt[3])}function Rt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function At($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new n(i,t.options)}},lm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-h),new mt(d,1-x),new mt(y,1-p)]:[new mt(a,1-l),new mt(u,1-h),new mt(f,1-x),new mt(m,1-p)]}};function cm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fr=class n extends zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Sn=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],x=[],y=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let w=0;w<c;w++){let _=w*h-r;x.push(_,-v,0),y.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let w=v+c*p,_=v+c*(p+1),b=v+1+c*(p+1),M=v+1+c*p;f.push(w,_,M),f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},dr=class n extends he{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new B,x=new mt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,u.push(x.x,x.y)}h+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let v=p+m,w=v,_=v+i+1,b=v+i+2,M=v+1;a.push(w,_,M),a.push(_,b,M)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ys=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,d=new B,f=[],x=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],w=p/i,_=o+w*a,b=t*Math.cos(_),M=Math.sqrt(t*t-b*b),g=0;p===0&&o===0?g=.5/e:p===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;h.x=-M*Math.cos(T),h.y=b,h.z=M*Math.sin(T),x.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(E+g,1-w),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let w=u[p][v+1],_=u[p][v],b=u[p+1][v],M=u[p+1][v+1];(p!==0||o>0)&&f.push(w,_,M),(p!==i-1||l<Math.PI)&&f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new B,f=new B,x=new B;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),u.push(x.x,x.y,x.z),h.push(p/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(p,v,_),l.push(v,w,_)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Vi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(su(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function We(n){let t={};for(let e=0;e<n.length;e++){let i=Vi(n[e]);for(let s in i)t[s]=i[s]}return t}function su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Qu={clone:Vi,merge:We},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mr=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends Rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _o(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ai=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ai{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,a=2*e-i;break;case $l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,l=2*i-e;break;case $l:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),y=x*x,m=y*x,p=-d*m+2*d*y-d*x,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,w=(-1-f)*m+(1.5+f)*y+.5*x,_=f*m-f*y;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[c+b]+w*o[l+b]+_*o[h+b];return r}},Ko=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},$o=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends ai{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-e)/(s-e),y=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*x;return r}let d=a*2,f=t-1;for(let x=0;x!==a;++x){let y=o[c+x],m=o[l+x],p=f*d+x*2,v=h[p],w=h[p+1],_=t*d+x*2,b=u[_],M=u[_+1],g=pm(i,e,v,b,s);r[x]=tf(g,y,w,M,m)}return r}};function tf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function dm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function pm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=tf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=dm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_o(t.settings)&&(i.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;_o(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_o(this.settings)&&(ou(this.settings.inTangents,t),ou(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ip(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let x=0;x!==i;++x){let y=e[h+x];if(y!==e[d+x]||y!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ou(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Io;var li=class extends cn{constructor(t,e,i){super(t,e,i)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ws;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="color";var ta=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};ta.prototype.ValueTypeName="number";var ea=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},gr=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends cn{constructor(t,e,i){super(t,e,i)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ws;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};na.prototype.ValueTypeName="vector";var ia=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new ia,sa=class{constructor(t){this.manager=t!==void 0?t:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Ee{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_r=class extends xr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yl=new te,au=new B,lu=new B,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new je,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===us||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new B,vo=new ze,An=new B,yr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,vo,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(yo,vo,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ii=new B,cu=new mt,hu=new mt,Ne=class extends yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hi=class extends yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends ra{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var as=-90,ls=1,vs=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(as,ls,t,e);s.layers=this.layers,this.add(s);let r=new Ne(as,ls,t,e);r.layers=this.layers,this.add(r);let o=new Ne(as,ls,t,e);o.layers=this.layers,this.add(o);let a=new Ne(as,ls,t,e);a.layers=this.layers,this.add(a);let l=new Ne(as,ls,t,e);l.layers=this.layers,this.add(l);let c=new Ne(as,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},oa=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",mm=new RegExp("["+Dc+"]","g"),Nc="[^"+Dc+"]",gm="[^"+Dc.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Nc),_m=/(WCOD+)?/.source.replace("WCOD",gm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Mm=new RegExp("^"+xm+_m+ym+vm+"$"),Sm=["material","materials","bones","map"],ic=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(t){let e=Mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ic;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S1=new Float32Array(1);var Ms=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Mr=class extends oi{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ct(i),s=new Ct(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,x=-a;d<=e;d++,x+=o){l.push(-a,0,x,a,0,x),l.push(x,0,-a,x,0,a);let y=d===r?i:s;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}let u=new he;u.setAttribute("position",new $t(l,3)),u.setAttribute("color",new $t(c,3));let h=new Wn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Sr=class extends vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uc(n,t,e,i){let s=bm(i);switch(e){case Mc:return n*t;case pi:return n*t/s.components*s.byteLength;case ga:return n*t/s.components*s.byteLength;case mi:return n*t*2/s.components*s.byteLength;case xa:return n*t*2/s.components*s.byteLength;case Sc:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case _a:return n*t*4/s.components*s.byteLength;case Ar:case Er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case va:case Sa:return Math.max(n,16)*Math.max(t,8)/4;case ya:case Ma:return Math.max(n,8)*Math.max(t,8)/2;case ba:case wa:case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Pr:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qa:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ir:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(n){switch(n){case Qe:case xc:return{byteLength:1,components:1};case Ts:case _c:case wn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case bn:case da:case dn:return{byteLength:4,components:1};case yc:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tm(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let y=h[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Am,alphahash_pars_fragment:Em,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:Zm,common:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:$m,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:y0,lights_phong_fragment:v0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:A0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:O0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:k0,morphtarget_pars_vertex:V0,morphtarget_vertex:G0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:vg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Eg,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:Kg,meshtoon_vert:$g,meshtoon_frag:jg,points_vert:Qg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Ut={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ln={basic:{uniforms:We([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:We([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:We([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:We([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:We([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:We([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:We([Ut.points,Ut.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:We([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:We([Ut.common,Ut.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:We([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:We([Ut.sprite,Ut.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:We([Ut.common,Ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:We([Ut.lights,Ut.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ln.physical={uniforms:We([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ja={r:0,b:0,g:0},rx=new te,Tf=new Qt;Tf.set(-1,0,0,0,1,0,0,0,1);function ox(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let _=v.backgroundBlurriness>0;w=t.get(w,_)}return w}function x(v){let w=!1,_=f(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,w){let _=f(w);_&&_.isCubeTexture?(c===void 0&&(c=new ve(new gs(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Vi(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=le.getTransfer(_.colorSpace)!==de,(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ve(new Sn(2,2),new Te({name:"BackgroundMaterial",uniforms:Vi(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(Ja,Lc(n)),e.buffers.color.setClear(Ja.r,Ja.g,Ja.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:x,addToRenderList:y,dispose:p}}function ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,N,P,A,D){let O=!1,I=h(C,A,P,N);r!==I&&(r=I,c(r.object)),O=f(C,A,P,D),O&&x(C,A,P,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(C,N,P,A),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,N,P,A){let D=A.wireframe===!0,O=i[N.id];O===void 0&&(O={},i[N.id]=O);let I=C.isInstancedMesh===!0?C.id:0,F=O[I];F===void 0&&(F={},O[I]=F);let z=F[P.id];z===void 0&&(z={},F[P.id]=z);let k=z[D];return k===void 0&&(k=d(l()),z[D]=k),k}function d(C){let N=[],P=[],A=[];for(let D=0;D<e;D++)N[D]=0,P[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:A,object:C,attributes:{},index:null}}function f(C,N,P,A){let D=r.attributes,O=N.attributes,I=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let W=D[z],q=O[z];if(q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;I++}return r.attributesNum!==I||r.index!==A}function x(C,N,P,A){let D={},O=N.attributes,I=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let W=O[z];W===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),D[z]=q,I++}r.attributes=D,r.attributesNum=I,r.index=A}function y(){let C=r.newAttributes;for(let N=0,P=C.length;N<P;N++)C[N]=0}function m(C){p(C,0)}function p(C,N){let P=r.newAttributes,A=r.enabledAttributes,D=r.attributeDivisors;P[C]=1,A[C]===0&&(n.enableVertexAttribArray(C),A[C]=1),D[C]!==N&&(n.vertexAttribDivisor(C,N),D[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let P=0,A=N.length;P<A;P++)N[P]!==C[P]&&(n.disableVertexAttribArray(P),N[P]=0)}function w(C,N,P,A,D,O,I){I===!0?n.vertexAttribIPointer(C,N,P,D,O):n.vertexAttribPointer(C,N,P,A,D,O)}function _(C,N,P,A){y();let D=A.attributes,O=P.getAttributes(),I=N.defaultAttributeValues;for(let F in O){let z=O[F];if(z.location>=0){let k=D[F];if(k===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let W=k.normalized,q=k.itemSize,Z=t.get(k);if(Z===void 0)continue;let H=Z.buffer,K=Z.type,et=Z.bytesPerElement,at=K===n.INT||K===n.UNSIGNED_INT||k.gpuType===da;if(k.isInterleavedBufferAttribute){let J=k.data,ct=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Dt=k.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let dt=0;dt<z.locationSize;dt++)p(z.location+dt,J.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let dt=0;dt<z.locationSize;dt++)w(z.location+dt,q/z.locationSize,K,W,ct*et,(Dt+q/z.locationSize*dt)*et,at)}else{if(k.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,k.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);n.bindBuffer(n.ARRAY_BUFFER,H);for(let J=0;J<z.locationSize;J++)w(z.location+J,q/z.locationSize,K,W,q*et,q/z.locationSize*J*et,at)}}else if(I!==void 0){let W=I[F];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(z.location,W);break;case 3:n.vertexAttrib3fv(z.location,W);break;case 4:n.vertexAttrib4fv(z.location,W);break;default:n.vertexAttrib1fv(z.location,W)}}}}v()}function b(){E();for(let C in i){let N=i[C];for(let P in N){let A=N[P];for(let D in A){let O=A[D];for(let I in O)u(O[I].object),delete O[I];delete A[D]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let P in N){let A=N[P];for(let D in A){let O=A[D];for(let I in O)u(O[I].object),delete O[I];delete A[D]}}delete i[C.id]}function g(C){for(let N in i){let P=i[N];for(let A in P){let D=P[A];if(D[C.id]===void 0)continue;let O=D[C.id];for(let I in O)u(O[I].object),delete O[I];delete D[C.id]}}}function S(C){for(let N in i){let P=i[N],A=C.isInstancedMesh===!0?C.id:0,D=P[A];if(D!==void 0){for(let O in D){let I=D[O];for(let F in I)u(I[F].object),delete I[F];delete D[O]}delete P[A],Object.keys(P).length===0&&delete i[N]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function lx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Tn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Qe&&g!==dn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:b,samples:M}}function hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new rn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,w=v*4,_=p.clippingState||null;l.value=_,_=u(x,d,w,f);for(let b=0;b!==w;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let p=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=f;w!==y;++w,_+=4)o.copy(h[w]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Ur=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Vi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Fi});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=Ae),new vs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},nf=256,ux=3,fx=20,Af=256,Ef=16,dx=3,px=new B,mx=new Ct,$a=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new ve(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=px}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(mx));let m=new vs(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,Rc(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ws?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sf(t,!1,!1),i=Math.log2(t)-ux;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bi||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=xx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-dx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_x());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function sf(n,t,e){return new Ur(n,{minFilter:hn,generateMipmaps:t,type:wn,colorSpace:Xs,depthBuffer:e})}function Fr(n,t,e){return new Te({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Ke,blending:Fi,depthTest:!1,depthWrite:!1})}function gx(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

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
	`)}function xx(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function _x(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function rf(){return Fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return Fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ha||f===ua)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new Ur(x.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ha||f===ua,y=f===Bi||f===ws;if(x||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new $a(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new $a(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===ha?d.mapping=Bi:f===ua&&(d.mapping=ws),d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function vx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zs("WebGLRenderer: "+i+" extension not supported."),s}}}function Mx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(x){let y=x.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function h(x){let y=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,w=m.count>=65535?Qs:js,_=new w(Math.ceil(v/3)*6,1),b=_.array;if(y!==null){let g=y.array;p=y.version;for(let S=0,E=0;S<v;S+=3){let T=g[S+0],C=g[S+1],N=g[S+2];b[E++]=T,b[E++]=C,b[E++]=C,b[E++]=N,b[E++]=N,b[E++]=T}}else{p=m.version;for(let g=0,S=0;g<v;g+=3){let E=g+0,T=g+1,C=g+2;b[S++]=E,b[S++]=T,b[S++]=T,b[S++]=C,b[S++]=C,b[S++]=E}}_.version=p;let M=r.get(x);M&&t.remove(M),r.set(x,_)}function d(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Sx(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wx(n,t,e){let i=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let E=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let _=a.attributes.position.count*w,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*b*4*h),g=new Zs(M,_,b,h);g.type=dn,g.needsUpdate=!0;let S=w*4;for(let T=0;T<h;T++){let C=m[T],N=p[T],P=v[T],A=_*b*4*T;for(let D=0;D<C.count;D++){let O=D*S;f===!0&&(s.fromBufferAttribute(C,D),M[A+O+0]=s.x,M[A+O+1]=s.y,M[A+O+2]=s.z,M[A+O+3]=0),x===!0&&(s.fromBufferAttribute(N,D),M[A+O+4]=s.x,M[A+O+5]=s.y,M[A+O+6]=s.z,M[A+O+7]=0),y===!0&&(s.fromBufferAttribute(P,D),M[A+O+8]=s.x,M[A+O+9]=s.y,M[A+O+10]=s.z,M[A+O+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new mt(_,b)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tx(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Ax={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function Ex(n,t,e,i,s,r){let o=new Je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new he;u.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $t([0,2,0,0,2,0],2));let h=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(u,h),f=new hi(-1,1,1,-1,0,1),x=null,y=null,m=!1,p,v=null,w=[],_=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),l!==null&&l.setSize(b,M);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(b,M)}},this.setEffects=function(b){w=b,_=w.length>0&&w[0].isRenderPass===!0;let M=o.width,g=o.height;w.length>0&&a===null&&(a=new Je(M,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(M,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(E=>E.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Xn(M,g),r===!0&&(c.format=qn,c.type=zi)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let E=0;E<w.length;E++){let T=w[E];T.setSize&&T.setSize(M,g),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,M){if(m||b.toneMapping===Pn&&w.length===0)return!1;if(v=M,M!==null){let g=M.width,S=M.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return _===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Pn,!0},this.hasRenderPass=function(){return _},this.end=function(b,M){b.toneMapping=p,m=!0;let g=o,S=a;for(let E=0;E<w.length;E++){let T=w[E];T.enabled!==!1&&(T.render(b,S,g,M),T.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,h.defines={},le.getTransfer(x)===de&&(h.defines.SRGB_TRANSFER="");let E=Ax[y];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Cf=new $e,Rf=new Xn(1,1),Pf=new er(1),If=new Zs,Lf=new No,Df=new tr,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;uf.set(i),n.uniformMatrix2fv(this.addr,!1,uf),Re(e,i)}}function Dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;hf.set(i),n.uniformMatrix3fv(this.addr,!1,hf),Re(e,i)}}function Nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),Re(e,i)}}function Ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function tl(n){return n.version===0&&(n.compareFunction=Tc,n.needsUpdate=!0),n}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tl(Rf):r=Cf,e.setTexture2D(t||r,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lf,s)}function Xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tl(Pf):r=Df,e.setTextureCube(t||r,s)}function qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||If,s)}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Rx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(n,t){n.uniform1fv(this.addr,t)}function Jx(n,t){let e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function Kx(n,t){let e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function $x(n,t){let e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function jx(n,t){let e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qx(n,t){let e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t_(n,t){let e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e_(n,t){n.uniform1iv(this.addr,t)}function n_(n,t){n.uniform2iv(this.addr,t)}function i_(n,t){n.uniform3iv(this.addr,t)}function s_(n,t){n.uniform4iv(this.addr,t)}function r_(n,t){n.uniform1uiv(this.addr,t)}function o_(n,t){n.uniform2uiv(this.addr,t)}function a_(n,t){n.uniform3uiv(this.addr,t)}function l_(n,t){n.uniform4uiv(this.addr,t)}function c_(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tl(Rf):o=Cf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h_(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lf,r[o])}function u_(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tl(Pf):o=Df;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f_(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function d_(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return $x;case 35674:return jx;case 35675:return Qx;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}var Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yx(e.type)}},zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d_(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function ff(n,t){n.seq.push(t),n.map[t.id]=t}function p_(n,t,e){let i=n.name,s=i.length;for(Fc.lastIndex=0;;){let r=Fc.exec(i),o=Fc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(e,c===void 0?new Bc(a,n,t):new zc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new kc(a),ff(e,h)),e=h}}}var As=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);p_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function df(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m_=37297,g_=0;function x_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pf=new Qt;function __(n){le._getMatrix(pf,le.workingColorSpace,n);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case qs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(t),a)}else return r}function y_(n,t){let e=__(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v_={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[fc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function M_(n,t){let e=v_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new B;function S_(){le.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function w_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Nr(n){return n!==""}function gf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(n){return n.replace(A_,E_)}function E_(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vc(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(C_,R_)}function R_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var P_={[Ui]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function I_(n){return P_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[ws]:"ENVMAP_MODE_REFRACTION"};function D_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[ca]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function U_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":N_[n.combine]||"ENVMAP_BLENDING_NONE"}function F_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=I_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D_(e),h=U_(e),d=b_(e),f=w_(r),x=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(y=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?re.tonemapping_pars_fragment:"",e.toneMapping!==Pn?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Vc(o),o=gf(o,e),o=xf(o,e),a=Vc(a),a=gf(a,e),a=xf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+y+o,w=p+m+a,_=df(s,s.VERTEX_SHADER,v),b=df(s,s.FRAGMENT_SHADER,w);s.attachShader(x,_),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",A=C.trim(),D=N.trim(),O=P.trim(),I=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,b);else{let z=mf(s,_,"vertex"),k=mf(s,b,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+z+`
`+k)}else A!==""?Kt("WebGLProgram: Program Info Log:",A):(D===""||O==="")&&(F=!1);F&&(T.diagnostics={runnable:I,programLog:A,vertexShader:{log:D,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(_),s.deleteShader(b),g=new As(s,x),S=T_(s,x)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,m_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=b,this}var O_=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hc(t),e.set(t,i)),i}},Hc=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(n){return n===mi||n===Pr||n===Ir}function z_(n,t,e,i,s,r){let o=new Js,a=new Gc,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,S,E,T,C,N){let P=T.fog,A=C.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=t.get(g.envMap||D,O),F=d[g.type],z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&Kt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let k=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,W=k!==void 0?k.length:0,q=0;A.morphAttributes.position!==void 0&&(q=1),A.morphAttributes.normal!==void 0&&(q=2),A.morphAttributes.color!==void 0&&(q=3);let Z,H,K,et;if(F){let Nt=Ln[F];Z=Nt.vertexShader,H=Nt.fragmentShader}else{Z=g.vertexShader,H=g.fragmentShader;let Nt=a.getVertexShaderStage(g),pe=a.getFragmentShaderStage(g);a.update(g,Nt,pe),K=Nt.id,et=pe.id}let at=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ct=C.isInstancedMesh===!0,Dt=C.isBatchedMesh===!0,dt=!!g.map,Rt=!!g.matcap,At=!!I,$=At&&I.isPMREMTexture===!0,ht=!!g.aoMap,ft=!!g.lightMap,bt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,qt=!!g.displacementMap,Bt=!!g.emissiveMap,tt=!!g.metalnessMap,wt=!!g.roughnessMap,xt=g.anisotropy>0,V=g.clearcoat>0,Zt=g.diffuseRoughness>0,zt=g.dispersion>0,Vt=g.retroreflectivity>0,ut=g.iridescence>0,Ft=g.sheen>0,Lt=g.transmission>0,kt=xt&&!!g.anisotropyMap,U=V&&!!g.clearcoatMap,R=V&&!!g.clearcoatNormalMap,Y=V&&!!g.clearcoatRoughnessMap,pt=Zt&&!!g.diffuseRoughnessMap,it=ut&&!!g.iridescenceMap,_t=ut&&!!g.iridescenceThicknessMap,gt=Ft&&!!g.sheenColorMap,st=Ft&&!!g.sheenRoughnessMap,rt=!!g.specularMap,yt=!!g.specularColorMap,G=!!g.specularIntensityMap,lt=Lt&&!!g.transmissionMap,ot=Lt&&!!g.thicknessMap,Et=!!g.gradientMap,Tt=!!g.alphaMap,Mt=g.alphaTest>0,Ht=!!g.alphaHash,ie=!!g.extensions,St=Pn;g.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(St=n.toneMapping);let Jt=$?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ne={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:H,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Dt,batchingColor:Dt&&C._colorsTexture!==null,instancing:ct,instancingColor:ct&&C.instanceColor!==null,instancingMorph:ct&&C.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:dt,matcap:Rt,envMap:At,envMapMode:At&&I.mapping,envMapPMREM:$,envMapMaxLod:$?Jt.length-1:null,envMapSize:$?Jt[0].width:null,aoMap:ht,lightMap:ft,bumpMap:bt,normalMap:vt,displacementMap:qt,emissiveMap:Bt,normalMapObjectSpace:vt&&g.normalMapType===Nu,normalMapTangentSpace:vt&&g.normalMapType===Lr,packedNormalMap:vt&&g.normalMapType===Lr&&B_(g.normalMap.format),metalnessMap:tt,roughnessMap:wt,anisotropy:xt,anisotropyMap:kt,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:Y,diffuseRoughness:Zt,diffuseRoughnessMap:pt,dispersion:zt,retroreflection:Vt,iridescence:ut,iridescenceMap:it,iridescenceThicknessMap:_t,sheen:Ft,sheenColorMap:gt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:yt,specularIntensityMap:G,transmission:Lt,transmissionMap:lt,thicknessMap:ot,gradientMap:Et,opaque:g.transparent===!1&&g.blending===bs&&g.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Mt,alphaHash:Ht,combine:g.combine,mapUv:dt&&f(g.map.channel),aoMapUv:ht&&f(g.aoMap.channel),lightMapUv:ft&&f(g.lightMap.channel),bumpMapUv:bt&&f(g.bumpMap.channel),normalMapUv:vt&&f(g.normalMap.channel),displacementMapUv:qt&&f(g.displacementMap.channel),emissiveMapUv:Bt&&f(g.emissiveMap.channel),metalnessMapUv:tt&&f(g.metalnessMap.channel),roughnessMapUv:wt&&f(g.roughnessMap.channel),anisotropyMapUv:kt&&f(g.anisotropyMap.channel),clearcoatMapUv:U&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(g.sheenRoughnessMap.channel),specularMapUv:rt&&f(g.specularMap.channel),specularColorMapUv:yt&&f(g.specularColorMap.channel),specularIntensityMapUv:G&&f(g.specularIntensityMap.channel),transmissionMapUv:lt&&f(g.transmissionMap.channel),thicknessMapUv:ot&&f(g.thicknessMap.channel),alphaMapUv:Tt&&f(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(vt||xt),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(dt||Tt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:St,decodeVideoTexture:dt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===de,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===de,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)S.push(E),S.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=d[g.type],E;if(S){let T=Ln[S];E=Qu.clone(T.uniforms)}else E=g.uniforms;return E}function w(g,S){let E=u.get(S);return E!==void 0?++E.usedTimes:(E=new F_(n,S,g,s),c.push(E),u.set(S,E)),E}function _(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:M}}function k_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function V_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,y,m,p){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,f,x,y,m,p,v){v.reversedDepth===!0&&(m=-m);let w=a(d,f,x,y,m,p);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):e.push(w)}function c(d,f,x,y,m,p){let v=a(d,f,x,y,m,p);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,f){e.length>1&&e.sort(d||V_),i.length>1&&i.sort(f||vf),s.length>1&&s.sort(f||vf)}function h(){for(let d=t,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function G_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mf,n.set(i,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function H_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ct};break;case"SpotLight":e={position:new B,direction:new B,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function W_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X_=0;function q_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y_(n){let t=new H_,e=W_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new te,o=new te;function a(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,x=0,y=0,m=0,p=0,v=0,w=0,_=0,b=0,M=0,g=0,S=0,E=0,T=0;c.sort(q_);for(let N=0,P=c.length;N<P;N++){let A=c[N],D=A.color,O=A.intensity,I=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===mi?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=D.r*O,h+=D.g*O,d+=D.b*O;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],O);T++}else if(A.isSunLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,W=e.get(A);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[x]=W,i.sunShadowMap[x]=F;let q=k.getViewportCount();for(let Z=0;Z<q;Z++)i.sunShadowMatrix[y+Z]=k.getMatrix(Z),i.sunShadowCascade[y+Z]=k._cascadeData[Z];y+=q,x++}i.sun[f]=z,f++}else if(A.isDirectionalLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,W=e.get(A);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=A.shadow.matrix,b++}i.directional[m]=z,m++}else if(A.isSpotLight){let z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(D).multiplyScalar(O),z.distance=I,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[v]=z;let k=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,k.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[v]=k.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=F,g++}v++}else if(A.isRectAreaLight){let z=t.get(A);z.color.copy(D).multiplyScalar(O),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=z,w++}else if(A.isPointLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let k=A.shadow,W=e.get(A);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=A.shadow.matrix,M++}i.point[p]=z,p++}else if(A.isHemisphereLight){let z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(O),z.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[_]=z,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==_||C.numSunShadows!==x||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=p,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=_,C.numSunShadows=x,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=S,C.numLightProbes=T,i.version=X_++)}function l(c,u){let h=0,d=0,f=0,x=0,y=0,m=0,p=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let _=c[v];if(_.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(_.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),x++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Sf(n){let t=new Y_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sf(n),t.set(s,[a])):r>=o.length?(a=new Sf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,$_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],j_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],bf=new te,Dr=new B,Oc=new B;function Q_(n,t,e){let i=new je,s=new mt,r=new mt,o=new xe,a=new Yo,l=new Zo,c={},u=e.maxTextureSize,h={[di]:Ke,[Ke]:di,[ye]:ye},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new he;x.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ve(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ui;let p=this.type;this.render=function(M,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===du&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ui);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=p!==this.type;P&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(D=>D.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,D=M.length;A<D;A++){let O=M[A],I=O.shadow;if(I===void 0){Kt("WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let F=I.getFrameExtents();s.multiply(F),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,I.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||P===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ss){if(O.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Je(s.x,s.y,{format:mi,type:wn,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),I.map.texture.name=O.name+".shadowMap",I.map.depthTexture=new Xn(s.x,s.y,dn),I.map.depthTexture.name=O.name+".shadowMapDepth",I.map.depthTexture.format=Vn,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Fe,I.map.depthTexture.magFilter=Fe}else O.isPointLight?(I.map=new Ur(s.x),I.map.depthTexture=new er(s.x,bn)):(I.map=new Je(s.x,s.y),I.map.depthTexture=new Xn(s.x,s.y,bn)),I.map.depthTexture.name=O.name+".shadowMap",I.map.depthTexture.format=Vn,this.type===Ui?(I.map.depthTexture.compareFunction=z?wc:bc,I.map.depthTexture.minFilter=Ae,I.map.depthTexture.magFilter=Ae):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Fe,I.map.depthTexture.magFilter=Fe);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let k=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();O.isPointLight!==!0&&I.updateMatrices(O,S);let W=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let q=0;q<k;q++){let Z=I.getCamera(q);if(O.isPointLight){let H=I.camera,K=I.matrix,et=O.distance||H.far;et!==H.far&&(H.far=et,H.updateProjectionMatrix()),Dr.setFromMatrixPosition(O.matrixWorld),H.position.copy(Dr),Oc.copy(H.position),Oc.add($_[q]),H.up.copy(j_[q]),H.lookAt(Oc),H.updateMatrixWorld(),K.makeTranslation(-Dr.x,-Dr.y,-Dr.z),bf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),I._frustum.setFromProjectionMatrix(bf,H.coordinateSystem,H.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,q),n.clear();else{q===0&&(n.setRenderTarget(I.map),n.clear());let H=I.getViewport(q);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),N.viewport(o)}i=I.getFrustum(q),_(g,S,Z,O,W,this.type)}I.isPointLightShadow!==!0&&this.type===Ss&&v(I,S),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,T,C)};function v(M,g){let S=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Je(s.x,s.y,{format:mi,type:wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,S,f,y,null)}function w(M,g,S,E){let T=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,P=g.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let D=A[P];D===void 0&&(D=T.clone(),A[P]=D,g.addEventListener("dispose",b)),T=D}if(T.visible=g.visible,T.wireframe=g.wireframe,E===Ss?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=n.properties.get(T);N.light=S}return T}function _(M,g,S,E,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ss)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let A=t.update(M),D=M.material;if(Array.isArray(D)){let O=A.groups;for(let I=0,F=O.length;I<F;I++){let z=O[I],k=D[z.materialIndex];if(k&&k.visible){let W=w(M,k,E,C);M.onBeforeShadow(n,M,g,S,A,W,z),n.renderBufferDirect(S,null,A,W,M,z),M.onAfterShadow(n,M,g,S,A,W,z)}}}else if(D.visible){let O=w(M,D,E,C);M.onBeforeShadow(n,M,g,S,A,O,null),n.renderBufferDirect(S,null,A,O,M,null),M.onAfterShadow(n,M,g,S,A,O,null)}}let P=M.children;for(let A=0,D=P.length;A<D;A++)_(P[A],g,S,E,T,C)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let E=c[S],T=M.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function ty(n,t){function e(){let G=!1,lt=new xe,ot=null,Et=new xe(0,0,0,0);return{setMask:function(Tt){ot!==Tt&&!G&&(n.colorMask(Tt,Tt,Tt,Tt),ot=Tt)},setLocked:function(Tt){G=Tt},setClear:function(Tt,Mt,Ht,ie,St){St===!0&&(Tt*=ie,Mt*=ie,Ht*=ie),lt.set(Tt,Mt,Ht,ie),Et.equals(lt)===!1&&(n.clearColor(Tt,Mt,Ht,ie),Et.copy(lt))},reset:function(){G=!1,ot=null,Et.set(-1,0,0,0)}}}function i(){let G=!1,lt=!1,ot=null,Et=null,Tt=null;return{setReversed:function(Mt){if(lt!==Mt){let Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),lt=Mt;let ie=Tt;Tt=null,this.setClear(ie)}},getReversed:function(){return lt},setTest:function(Mt){Mt?J(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!G&&(n.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(lt&&(Mt=Xu[Mt]),Et!==Mt){switch(Mt){case bo:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case To:n.depthFunc(n.LESS);break;case hs:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Eo:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Mt}},setLocked:function(Mt){G=Mt},setClear:function(Mt){Tt!==Mt&&(Tt=Mt,lt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){G=!1,ot=null,Et=null,Tt=null,lt=!1}}}function s(){let G=!1,lt=null,ot=null,Et=null,Tt=null,Mt=null,Ht=null,ie=null,St=null;return{setTest:function(Jt){G||(Jt?J(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!G&&(n.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,ne,Nt){(ot!==Jt||Et!==ne||Tt!==Nt)&&(n.stencilFunc(Jt,ne,Nt),ot=Jt,Et=ne,Tt=Nt)},setOp:function(Jt,ne,Nt){(Mt!==Jt||Ht!==ne||ie!==Nt)&&(n.stencilOp(Jt,ne,Nt),Mt=Jt,Ht=ne,ie=Nt)},setLocked:function(Jt){G=Jt},setClear:function(Jt){St!==Jt&&(n.clearStencil(Jt),St=Jt)},reset:function(){G=!1,lt=null,ot=null,Et=null,Tt=null,Mt=null,Ht=null,ie=null,St=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],y=null,m=!1,p=null,v=null,w=null,_=null,b=null,M=null,g=null,S=new Ct(0,0,0),E=0,T=!1,C=null,N=null,P=null,A=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=F>=2);let k=null,W={},q=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),H=new xe().fromArray(q),K=new xe().fromArray(Z);function et(G,lt,ot,Et){let Tt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(G,Mt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<ot;Ht++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(lt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Mt}let at={};at[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(hs),bt(!1),vt(rc),J(n.CULL_FACE),ht(Fi);function J(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function ct(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Dt(G,lt){return d[G]!==lt?(n.bindFramebuffer(G,lt),d[G]=lt,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=lt),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function dt(G,lt){let ot=x,Et=!1;if(G){ot=f.get(lt),ot===void 0&&(ot=[],f.set(lt,ot));let Tt=G.textures;if(ot.length!==Tt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ht=Tt.length;Mt<Ht;Mt++)ot[Mt]=n.COLOR_ATTACHMENT0+Mt;ot.length=Tt.length,Et=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,Et=!0);Et&&n.drawBuffers(ot)}function Rt(G){return y!==G?(n.useProgram(G),y=G,!0):!1}let At={[Oi]:n.FUNC_ADD,[pu]:n.FUNC_SUBTRACT,[mu]:n.FUNC_REVERSE_SUBTRACT};At[gu]=n.MIN,At[xu]=n.MAX;let $={[_u]:n.ZERO,[la]:n.ONE,[yu]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Tu]:n.SRC_ALPHA_SATURATE,[bu]:n.DST_COLOR,[Mu]:n.DST_ALPHA,[vu]:n.ONE_MINUS_SRC_COLOR,[wr]:n.ONE_MINUS_SRC_ALPHA,[wu]:n.ONE_MINUS_DST_COLOR,[Su]:n.ONE_MINUS_DST_ALPHA,[Au]:n.CONSTANT_COLOR,[Eu]:n.ONE_MINUS_CONSTANT_COLOR,[Cu]:n.CONSTANT_ALPHA,[Ru]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(G,lt,ot,Et,Tt,Mt,Ht,ie,St,Jt){if(G===Fi){m===!0&&(ct(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),G!==aa){if(G!==p||Jt!==T){if((v!==Oi||b!==Oi)&&(n.blendEquation(n.FUNC_ADD),v=Oi,b=Oi),Jt)switch(G){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",G);break}else switch(G){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",G);break}w=null,_=null,M=null,g=null,S.set(0,0,0),E=0,p=G,T=Jt}return}Tt=Tt||lt,Mt=Mt||ot,Ht=Ht||Et,(lt!==v||Tt!==b)&&(n.blendEquationSeparate(At[lt],At[Tt]),v=lt,b=Tt),(ot!==w||Et!==_||Mt!==M||Ht!==g)&&(n.blendFuncSeparate($[ot],$[Et],$[Mt],$[Ht]),w=ot,_=Et,M=Mt,g=Ht),(ie.equals(S)===!1||St!==E)&&(n.blendColor(ie.r,ie.g,ie.b,St),S.copy(ie),E=St),p=G,T=!1}function ft(G,lt){G.side===ye?ct(n.CULL_FACE):J(n.CULL_FACE);let ot=G.side===Ke;lt&&(ot=!ot),bt(ot),G.blending===bs&&G.transparent===!1?ht(Fi):ht(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Et=G.stencilWrite;a.setTest(Et),Et&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(G){C!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),C=G)}function vt(G){G!==uu?(J(n.CULL_FACE),G!==N&&(G===rc?n.cullFace(n.BACK):G===fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),N=G}function qt(G){G!==P&&(I&&n.lineWidth(G),P=G)}function Bt(G,lt,ot){G?(J(n.POLYGON_OFFSET_FILL),(A!==lt||D!==ot)&&(A=lt,D=ot,o.getReversed()&&(lt=-lt,ot=-ot),n.polygonOffset(lt,ot))):ct(n.POLYGON_OFFSET_FILL)}function tt(G){G?J(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function wt(G){G===void 0&&(G=n.TEXTURE0+O-1),k!==G&&(n.activeTexture(G),k=G)}function xt(G,lt,ot){ot===void 0&&(k===null?ot=n.TEXTURE0+O-1:ot=k);let Et=W[ot];Et===void 0&&(Et={type:void 0,texture:void 0},W[ot]=Et),(Et.type!==G||Et.texture!==lt)&&(k!==ot&&(n.activeTexture(ot),k=ot),n.bindTexture(G,lt||at[G]),Et.type=G,Et.texture=lt)}function V(){let G=W[k];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Zt(){try{n.compressedTexImage2D(...arguments)}catch(G){jt("WebGLState:",G)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(G){jt("WebGLState:",G)}}function Vt(){try{n.texSubImage2D(...arguments)}catch(G){jt("WebGLState:",G)}}function ut(){try{n.texSubImage3D(...arguments)}catch(G){jt("WebGLState:",G)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(G){jt("WebGLState:",G)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){jt("WebGLState:",G)}}function kt(){try{n.texStorage2D(...arguments)}catch(G){jt("WebGLState:",G)}}function U(){try{n.texStorage3D(...arguments)}catch(G){jt("WebGLState:",G)}}function R(){try{n.texImage2D(...arguments)}catch(G){jt("WebGLState:",G)}}function Y(){try{n.texImage3D(...arguments)}catch(G){jt("WebGLState:",G)}}function pt(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function it(G,lt){h[G]!==lt&&(n.pixelStorei(G,lt),h[G]=lt)}function _t(G){H.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function gt(G){K.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function st(G,lt){let ot=c.get(lt);ot===void 0&&(ot=new WeakMap,c.set(lt,ot));let Et=ot.get(G);Et===void 0&&(Et=n.getUniformBlockIndex(lt,G.name),n.uniformBlockBinding(lt,Et,Et),ot.set(G,Et))}function rt(G,lt,ot){let Tt=c.get(lt).get(G);l[Tt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,ot),l[Tt]=ot)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,W={},d={},l={},f=new WeakMap,x=[],y=null,m=!1,p=null,v=null,w=null,_=null,b=null,M=null,g=null,S=new Ct(0,0,0),E=0,T=!1,C=null,N=null,P=null,A=null,D=null,H.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ct,bindFramebuffer:Dt,drawBuffers:dt,useProgram:Rt,setBlending:ht,setMaterial:ft,setFlipSided:bt,setCullFace:vt,setLineWidth:qt,setPolygonOffset:Bt,setScissorTest:tt,activeTexture:wt,bindTexture:xt,unbindTexture:V,compressedTexImage2D:Zt,compressedTexImage3D:zt,texImage2D:R,texImage3D:Y,pixelStorei:it,getParameter:pt,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:kt,texStorage3D:U,texSubImage2D:Vt,texSubImage3D:ut,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Lt,scissor:_t,viewport:gt,reset:yt}}function ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(U=>x.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,R){return m?new OffscreenCanvas(U,R):Ys("canvas")}function v(U,R,Y){let pt=1,it=kt(U);if((it.width>Y||it.height>Y)&&(pt=Y/Math.max(it.width,it.height)),pt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let _t=Math.floor(pt*it.width),gt=Math.floor(pt*it.height);d===void 0&&(d=p(_t,gt));let st=R?p(_t,gt):d;return st.width=_t,st.height=gt,st.getContext("2d").drawImage(U,0,0,_t,gt),Kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+gt+")."),st}else return"data"in U&&Kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function w(U){return U.generateMipmaps}function _(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,R,Y,pt,it,_t=!1){if(U!==null){if(n[U]!==void 0)return n[U];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let gt;pt&&(gt=t.get("EXT_texture_norm16"),gt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=R;if(R===n.RED&&(Y===n.FLOAT&&(st=n.R32F),Y===n.HALF_FLOAT&&(st=n.R16F),Y===n.UNSIGNED_BYTE&&(st=n.R8),Y===n.UNSIGNED_SHORT&&gt&&(st=gt.R16_EXT),Y===n.SHORT&&gt&&(st=gt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.R8UI),Y===n.UNSIGNED_SHORT&&(st=n.R16UI),Y===n.UNSIGNED_INT&&(st=n.R32UI),Y===n.BYTE&&(st=n.R8I),Y===n.SHORT&&(st=n.R16I),Y===n.INT&&(st=n.R32I)),R===n.RG&&(Y===n.FLOAT&&(st=n.RG32F),Y===n.HALF_FLOAT&&(st=n.RG16F),Y===n.UNSIGNED_BYTE&&(st=n.RG8),Y===n.UNSIGNED_SHORT&&gt&&(st=gt.RG16_EXT),Y===n.SHORT&&gt&&(st=gt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RG8UI),Y===n.UNSIGNED_SHORT&&(st=n.RG16UI),Y===n.UNSIGNED_INT&&(st=n.RG32UI),Y===n.BYTE&&(st=n.RG8I),Y===n.SHORT&&(st=n.RG16I),Y===n.INT&&(st=n.RG32I)),R===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Y===n.UNSIGNED_INT&&(st=n.RGB32UI),Y===n.BYTE&&(st=n.RGB8I),Y===n.SHORT&&(st=n.RGB16I),Y===n.INT&&(st=n.RGB32I)),R===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Y===n.UNSIGNED_INT&&(st=n.RGBA32UI),Y===n.BYTE&&(st=n.RGBA8I),Y===n.SHORT&&(st=n.RGBA16I),Y===n.INT&&(st=n.RGBA32I)),R===n.RGB&&(Y===n.UNSIGNED_SHORT&&gt&&(st=gt.RGB16_EXT),Y===n.SHORT&&gt&&(st=gt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),R===n.RGBA){let rt=_t?qs:le.getTransfer(it);Y===n.FLOAT&&(st=n.RGBA32F),Y===n.HALF_FLOAT&&(st=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(st=rt===de?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&gt&&(st=gt.RGBA16_EXT),Y===n.SHORT&&gt&&(st=gt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function g(U,R){let Y;return U?R===null||R===bn||R===zi?Y=n.DEPTH24_STENCIL8:R===dn?Y=n.DEPTH32F_STENCIL8:R===Ts&&(Y=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bn||R===zi?Y=n.DEPTH_COMPONENT24:R===dn?Y=n.DEPTH_COMPONENT32F:R===Ts&&(Y=n.DEPTH_COMPONENT16),Y}function S(U,R){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==Fe&&U.minFilter!==Ae?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function E(U){let R=new WeakRef(U);i.get(U).__ref=R,x.add(R),y.register(U,R,R)}function T(U){let R=i.get(U).__ref;R!==void 0&&(x.delete(R),y.unregister(R))}function C(U){P(U.target)}function N(U){A(U.target)}function P(U){U.removeEventListener("dispose",C),T(U),O(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function A(U){U.removeEventListener("dispose",N),T(U),F(U)}function D(){for(let U of x){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?A(R):P(R))}x.clear(),h.clear()}function O(U){let R=i.get(U);if(R.__webglInit===void 0)return;let Y=U.source,pt=f.get(Y);if(pt){let it=pt[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&I(U),Object.keys(pt).length===0&&f.delete(Y)}i.remove(U)}function I(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let Y=U.source,pt=f.get(Y);delete pt[R.__cacheKey],o.memory.textures--}function F(U){let R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Y=U.depthTexture;if(Y&&Y.renderTarget===U&&P(Y),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let _t=0;_t<R.__webglFramebuffer[it].length;_t++)n.deleteFramebuffer(R.__webglFramebuffer[it][_t]);else n.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)n.deleteFramebuffer(R.__webglFramebuffer[it]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let pt=U.textures;for(let it=0,_t=pt.length;it<_t;it++){let gt=i.get(pt[it]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(pt[it])}i.remove(U)}let z=0;function k(){z=0}function W(){return z}function q(U){z=U}function Z(){let U=z;return U>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function H(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function K(U,R){let Y=i.get(U);if(U.isVideoTexture&&Ft(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){let pt=U.image;if(pt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(Y,U,R);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+R)}function et(U,R){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){ft(Y,U,R);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+R)}function at(U,R){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){ft(Y,U,R);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+R)}function J(U,R){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){bt(Y,U,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+R)}let ct={[ri]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},Dt={[Fe]:n.NEAREST,[Lu]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[Ae]:n.LINEAR,[fa]:n.LINEAR_MIPMAP_NEAREST,[hn]:n.LINEAR_MIPMAP_LINEAR},dt={[Fu]:n.NEVER,[Tc]:n.ALWAYS,[Ou]:n.LESS,[bc]:n.LEQUAL,[Bu]:n.EQUAL,[wc]:n.GEQUAL,[zu]:n.GREATER,[ku]:n.NOTEQUAL};function Rt(U,R){if(R.type===dn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ae||R.magFilter===fa||R.magFilter===Tr||R.magFilter===hn||R.minFilter===Ae||R.minFilter===fa||R.minFilter===Tr||R.minFilter===hn)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,ct[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,ct[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,ct[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Dt[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Dt[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fe||R.minFilter!==Tr&&R.minFilter!==hn||R.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function At(U,R){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",C),E(R));let pt=R.source,it=f.get(pt);it===void 0&&(it={},f.set(pt,it));let _t=H(R);if(_t!==U.__cacheKey){it[_t]===void 0&&(it[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),it[_t].usedTimes++;let gt=it[U.__cacheKey];gt!==void 0&&(it[U.__cacheKey].usedTimes--,gt.usedTimes===0&&I(R)),U.__cacheKey=_t,U.__webglTexture=it[_t].texture}return Y}function $(U,R,Y){return Math.floor(Math.floor(U/Y)/R)}function ht(U,R,Y,pt){let _t=U.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Y,pt,R.data);else{_t.sort((G,lt)=>G.start-lt.start);let gt=0;for(let G=1;G<_t.length;G++){let lt=_t[gt],ot=_t[G],Et=lt.start+lt.count,Tt=$(ot.start,R.width,4),Mt=$(lt.start,R.width,4);ot.start<=Et+1&&Tt===Mt&&$(ot.start+ot.count-1,R.width,4)===Tt?lt.count=Math.max(lt.count,ot.start+ot.count-lt.start):(++gt,_t[gt]=ot)}_t.length=gt+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let G=0,lt=_t.length;G<lt;G++){let ot=_t[G],Et=Math.floor(ot.start/4),Tt=Math.ceil(ot.count/4),Mt=Et%R.width,Ht=Math.floor(Et/R.width),ie=Tt,St=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Ht,ie,St,Y,pt,R.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function ft(U,R,Y){let pt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=n.TEXTURE_3D);let it=At(U,R),_t=R.source;e.bindTexture(pt,U.__webglTexture,n.TEXTURE0+Y);let gt=i.get(_t);if(_t.version!==gt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let St=le.getPrimaries(le.workingColorSpace),Jt=R.colorSpace===Yn?null:le.getPrimaries(R.colorSpace),ne=R.colorSpace===Yn||St===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let rt=v(R.image,!1,s.maxTextureSize);rt=Lt(R,rt);let yt=r.convert(R.format,R.colorSpace),G=r.convert(R.type),lt=M(R.internalFormat,yt,G,R.normalized,R.colorSpace,R.isVideoTexture);Rt(pt,R);let ot,Et=R.mipmaps,Tt=R.isVideoTexture!==!0,Mt=gt.__version===void 0||it===!0,Ht=_t.dataReady,ie=S(R,rt);if(R.isDepthTexture)lt=g(R.format===qn,R.type),Mt&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,lt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,lt,rt.width,rt.height,0,yt,G,null));else if(R.isDataTexture)if(Et.length>0){Tt&&Mt&&e.texStorage2D(n.TEXTURE_2D,ie,lt,Et[0].width,Et[0].height);for(let St=0,Jt=Et.length;St<Jt;St++)ot=Et[St],Tt?Ht&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ot.width,ot.height,yt,G,ot.data):e.texImage2D(n.TEXTURE_2D,St,lt,ot.width,ot.height,0,yt,G,ot.data);R.generateMipmaps=!1}else Tt?(Mt&&e.texStorage2D(n.TEXTURE_2D,ie,lt,rt.width,rt.height),Ht&&ht(R,rt,yt,G)):e.texImage2D(n.TEXTURE_2D,0,lt,rt.width,rt.height,0,yt,G,rt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Tt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,lt,Et[0].width,Et[0].height,rt.depth);for(let St=0,Jt=Et.length;St<Jt;St++)if(ot=Et[St],R.format!==Tn)if(yt!==null)if(Tt){if(Ht)if(R.layerUpdates.size>0){let ne=Uc(ot.width,ot.height,R.format,R.type);for(let Nt of R.layerUpdates){let pe=ot.data.subarray(Nt*ne/ot.data.BYTES_PER_ELEMENT,(Nt+1)*ne/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,Nt,ot.width,ot.height,1,yt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ot.width,ot.height,rt.depth,yt,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,lt,ot.width,ot.height,rt.depth,0,ot.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,ot.width,ot.height,rt.depth,yt,G,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,lt,ot.width,ot.height,rt.depth,0,yt,G,ot.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Tt&&Mt&&e.texStorage2D(n.TEXTURE_2D,ie,lt,Et[0].width,Et[0].height);for(let St=0,Jt=Et.length;St<Jt;St++)ot=Et[St],R.format!==Tn?yt!==null?Tt?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,ot.width,ot.height,yt,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,St,lt,ot.width,ot.height,0,ot.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Ht&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,ot.width,ot.height,yt,G,ot.data):e.texImage2D(n.TEXTURE_2D,St,lt,ot.width,ot.height,0,yt,G,ot.data)}else if(R.isDataArrayTexture)if(Tt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,lt,rt.width,rt.height,rt.depth),Ht)if(R.layerUpdates.size>0){let St=Uc(rt.width,rt.height,R.format,R.type);for(let Jt of R.layerUpdates){let ne=rt.data.subarray(Jt*St/rt.data.BYTES_PER_ELEMENT,(Jt+1)*St/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Jt,rt.width,rt.height,1,yt,G,ne)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,G,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,rt.width,rt.height,rt.depth,0,yt,G,rt.data);else if(R.isData3DTexture)Tt?(Mt&&e.texStorage3D(n.TEXTURE_3D,ie,lt,rt.width,rt.height,rt.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,G,rt.data)):e.texImage3D(n.TEXTURE_3D,0,lt,rt.width,rt.height,rt.depth,0,yt,G,rt.data);else if(R.isFramebufferTexture){if(Mt)if(Tt)e.texStorage2D(n.TEXTURE_2D,ie,lt,rt.width,rt.height);else{let St=rt.width,Jt=rt.height;for(let ne=0;ne<ie;ne++)e.texImage2D(n.TEXTURE_2D,ne,lt,St,Jt,0,yt,G,null),St>>=1,Jt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let St=n.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),rt.parentNode!==St){St.appendChild(rt),h.add(R),St.onpaint=Jt=>{let ne=Jt.changedElements;for(let Nt of h)ne.includes(Nt.image)&&(Nt.needsUpdate=!0)},St.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let ne=n.RGBA,Nt=n.RGBA,pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ne,Nt,pe,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Tt&&Mt){let St=kt(Et[0]);e.texStorage2D(n.TEXTURE_2D,ie,lt,St.width,St.height)}for(let St=0,Jt=Et.length;St<Jt;St++)ot=Et[St],Tt?Ht&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,yt,G,ot):e.texImage2D(n.TEXTURE_2D,St,lt,yt,G,ot);R.generateMipmaps=!1}else if(Tt){if(Mt){let St=kt(rt);e.texStorage2D(n.TEXTURE_2D,ie,lt,St.width,St.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,G,rt)}else e.texImage2D(n.TEXTURE_2D,0,lt,yt,G,rt);w(R)&&R.mipmapsAutoUpdate===!0&&_(pt),gt.__version=_t.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function bt(U,R,Y){if(R.image.length!==6)return;let pt=At(U,R),it=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Y);let _t=i.get(it);if(it.version!==_t.__version||pt===!0){e.activeTexture(n.TEXTURE0+Y);let gt=le.getPrimaries(le.workingColorSpace),st=R.colorSpace===Yn?null:le.getPrimaries(R.colorSpace),rt=R.colorSpace===Yn||gt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let yt=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,lt=[];for(let Nt=0;Nt<6;Nt++)!yt&&!G?lt[Nt]=v(R.image[Nt],!0,s.maxCubemapSize):lt[Nt]=G?R.image[Nt].image:R.image[Nt],lt[Nt]=Lt(R,lt[Nt]);let ot=lt[0],Et=r.convert(R.format,R.colorSpace),Tt=r.convert(R.type),Mt=M(R.internalFormat,Et,Tt,R.normalized,R.colorSpace),Ht=R.isVideoTexture!==!0,ie=_t.__version===void 0||pt===!0,St=it.dataReady,Jt=S(R,ot);Rt(n.TEXTURE_CUBE_MAP,R);let ne;if(R.isDepthTexture){if(Mt=g(R.format===qn,R.type),ie)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,ot.width,ot.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,ot.width,ot.height,0,Et,Tt,null)}else if(yt){Ht&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,Mt,ot.width,ot.height);for(let Nt=0;Nt<6;Nt++){ne=lt[Nt].mipmaps;for(let pe=0;pe<ne.length;pe++){let Ie=ne[pe];R.format!==Tn?Et!==null?Ht?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Ie.width,Ie.height,Et,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Mt,Ie.width,Ie.height,0,Ie.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Ie.width,Ie.height,Et,Tt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Mt,Ie.width,Ie.height,0,Et,Tt,Ie.data)}}}else{if(ne=R.mipmaps,Ht&&ie){ne.length>0&&Jt++;let Nt=kt(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,Mt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(G){Ht?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,lt[Nt].width,lt[Nt].height,Et,Tt,lt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,lt[Nt].width,lt[Nt].height,0,Et,Tt,lt[Nt].data);for(let pe=0;pe<ne.length;pe++){let $n=ne[pe].image[Nt].image;Ht?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,$n.width,$n.height,Et,Tt,$n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Mt,$n.width,$n.height,0,Et,Tt,$n.data)}}else{Ht?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Et,Tt,lt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,Et,Tt,lt[Nt]);for(let pe=0;pe<ne.length;pe++){let Ie=ne[pe];Ht?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,Et,Tt,Ie.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Mt,Et,Tt,Ie.image[Nt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),_t.__version=it.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function vt(U,R,Y,pt,it,_t){let gt=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),rt=M(Y.internalFormat,gt,st,Y.normalized,Y.colorSpace),yt=i.get(R),G=i.get(Y);if(G.__renderTarget=R,!yt.__hasExternalTextures){let lt=Math.max(1,R.width>>_t),ot=Math.max(1,R.height>>_t);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,rt,lt,ot,R.depth,0,gt,st,null):e.texImage2D(it,_t,rt,lt,ot,0,gt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),ut(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,it,G.__webglTexture,0,Vt(R)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,it,G.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(U,R,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let pt=R.depthTexture,it=pt&&pt.isDepthTexture?pt.type:null,_t=g(R.stencilBuffer,it),gt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(R),_t,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(R),_t,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,_t,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,U)}else{let pt=R.textures;for(let it=0;it<pt.length;it++){let _t=pt[it],gt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),rt=M(_t.internalFormat,gt,st,_t.normalized,_t.colorSpace);ut(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(R),rt,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(R),rt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,rt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(U,R,Y){let pt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(R.depthTexture);it.__renderTarget=R;let _t=pt?R.depthTexture.image[0]:R.depthTexture.image;(!it.__webglTexture||_t.width!==R.width||_t.height!==R.height)&&(_t.width=R.width,_t.height=R.height,R.depthTexture.needsUpdate=!0),pt?J(R.depthTexture,0):K(R.depthTexture,0);let gt=it.__webglTexture,st=Vt(R),rt=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,yt=R.depthTexture.format===qn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Vn)ut(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,rt,gt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,yt,rt,gt,0);else if(R.depthTexture.format===qn)ut(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,rt,gt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,yt,rt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(U){let R=i.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let pt=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){let it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",it)};pt.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=pt}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)Bt(R.__webglFramebuffer[pt],U,pt);else U.texture.mipmaps.length>0?Bt(R.__webglFramebuffer[0],U,0):Bt(R.__webglFramebuffer,U,0);else if(Y){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=n.createRenderbuffer(),qt(R.__webglDepthbuffer[pt],U,!1);else{let it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),qt(R.__webglDepthbuffer,U,!1);else{let it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(U,R,Y){let pt=i.get(U);R!==void 0&&vt(pt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&tt(U)}function xt(U){let R=U.texture,Y=i.get(U),pt=i.get(R);U.addEventListener("dispose",N),E(U);let it=U.textures,_t=U.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=R.version,o.memory.textures++),_t){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(R.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let rt=0;rt<R.mipmaps.length;rt++)Y.__webglFramebuffer[st][rt]=n.createFramebuffer()}else Y.__webglFramebuffer[st]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<R.mipmaps.length;st++)Y.__webglFramebuffer[st]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(gt)for(let st=0,rt=it.length;st<rt;st++){let yt=i.get(it[st]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ut(U)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<it.length;st++){let rt=it[st];Y.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let yt=r.convert(rt.format,rt.colorSpace),G=r.convert(rt.type),lt=M(rt.internalFormat,yt,G,rt.normalized,rt.colorSpace,U.isXRRenderTarget===!0),ot=Vt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,lt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,R);for(let st=0;st<6;st++)if(R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)vt(Y.__webglFramebuffer[st][rt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else vt(Y.__webglFramebuffer[st],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);w(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let st=0,rt=it.length;st<rt;st++){let yt=it[st],G=i.get(yt),lt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,G.__webglTexture),Rt(lt,yt),vt(Y.__webglFramebuffer,U,yt,n.COLOR_ATTACHMENT0+st,lt,0),w(yt)&&_(lt)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(st=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),Rt(st,R),R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)vt(Y.__webglFramebuffer[rt],U,R,n.COLOR_ATTACHMENT0,st,rt);else vt(Y.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,st,0);w(R)?_(st):R.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&tt(U)}function V(U){let R=U.textures;for(let Y=0,pt=R.length;Y<pt;Y++){let it=R[Y];if(w(it)&&it.mipmapsAutoUpdate===!0){let _t=b(U),gt=i.get(it).__webglTexture;e.bindTexture(_t,gt),_(_t),e.unbindTexture()}}}let Zt=[];function zt(U){if(U.samples>0){if(ut(U)===!1){let R=U.textures,Y=U.width,pt=U.height,it=n.COLOR_BUFFER_BIT,_t=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(U),st=R.length>1;if(st)for(let yt=0;yt<R.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<R.length;yt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let G=i.get(R[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,it,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+yt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Zt.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let yt=0;yt<R.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let G=i.get(R[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,G,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Vt(U){return Math.min(s.maxSamples,U.samples)}function ut(U){let R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ft(U){let R=o.render.frame;u.get(U)!==R&&(u.set(U,R),U.update())}function Lt(U,R){let Y=U.colorSpace,pt=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==Xs&&Y!==Yn&&(le.getTransfer(Y)===de?(pt!==Tn||it!==Qe)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Y)),R}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=q,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=at,this.setTextureCube=J,this.rebindTextures=wt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=D}function ny(n,t){function e(i,s=Yn){let r,o=le.getTransfer(s);if(i===Qe)return n.UNSIGNED_BYTE;if(i===pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ma)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xc)return n.BYTE;if(i===_c)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===da)return n.INT;if(i===bn)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===Mc)return n.ALPHA;if(i===Sc)return n.RGB;if(i===Tn)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===qn)return n.DEPTH_STENCIL;if(i===pi)return n.RED;if(i===ga)return n.RED_INTEGER;if(i===mi)return n.RG;if(i===xa)return n.RG_INTEGER;if(i===_a)return n.RGBA_INTEGER;if(i===Ar||i===Er||i===Cr||i===Rr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ya||i===va||i===Ma||i===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===wa||i===Ta||i===Aa||i===Ea||i===Pr||i===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ba||i===wa)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ta)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Aa)return r.COMPRESSED_R11_EAC;if(i===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Pr)return r.COMPRESSED_RG11_EAC;if(i===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ra||i===Pa||i===Ia||i===La||i===Da||i===Na||i===Ua||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Va||i===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ia)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===La)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Na)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ka)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Va)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ga)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Wa||i===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qa||i===Ya||i===Ir||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Te({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends vn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new Wc,p={},v=e.getContextAttributes(),w=null,_=null,b=[],M=[],g=new mt,S=null,E=null,T=new Ne;T.viewport=new xe;let C=new Ne;C.viewport=new xe;let N=[T,C],P=new oa,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=b[H];return K===void 0&&(K=new ms,b[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=b[H];return K===void 0&&(K=new ms,b[H]=K),K.getGripSpace()},this.getHand=function(H){let K=b[H];return K===void 0&&(K=new ms,b[H]=K),K.getHandSpace()};function O(H){let K=M.indexOf(H.inputSource);if(K===-1)return;let et=b[K];et!==void 0&&(et.update(H.inputSource,H.frame,c||o),et.dispatchEvent({type:H.type,data:H.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",F);for(let H=0;H<b.length;H++){let K=M[H];K!==null&&(M[H]=null,b[H].disconnect(K))}A=null,D=null,m.reset();for(let H in p)delete p[H];if(t.setRenderTarget(w),f=null,d=null,h=null,s=null,_=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),E!==null){let H=E.camera;H.fov=E.fov,H.zoom=E.zoom,H.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,at=null,J=null;v.depth&&(J=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?qn:Vn,at=v.stencil?zi:bn);let ct={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Je(d.textureWidth,d.textureHeight,{format:Tn,type:Qe,depthTexture:new Xn(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Je(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(H){for(let K=0;K<H.removed.length;K++){let et=H.removed[K],at=M.indexOf(et);at>=0&&(M[at]=null,b[at].disconnect(et))}for(let K=0;K<H.added.length;K++){let et=H.added[K],at=M.indexOf(et);if(at===-1){for(let ct=0;ct<b.length;ct++)if(ct>=M.length){M.push(et),at=ct;break}else if(M[ct]===null){M[ct]=et,at=ct;break}if(at===-1)break}let J=b[at];J&&J.connect(et)}}function z(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,et=H.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(et=m.depthFar)),P.near=C.near=T.near=K,P.far=C.far=T.far=et,(A!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,D=P.far),P.layers.mask=H.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let at=H.parent,J=P.cameras;z(P,at);for(let ct=0;ct<J.length;ct++)z(J[ct],at);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&H.isPerspectiveCamera&&(E={camera:H,fov:H.fov,zoom:H.zoom}),k(H,P,at)};function k(H,K,et){et===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(et.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ds*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(H){return p[H]};let W=null;function q(H,K){if(u=K.getViewerPose(c||o),x=K,u!==null){let et=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let at=!1;et.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let dt=0;dt<et.length;dt++){let Rt=et[dt],At=null;if(f!==null)At=f.getViewport(Rt);else{let ht=h.getViewSubImage(d,Rt);At=ht.viewport,dt===0&&(t.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(_))}let $=N[dt];$===void 0&&($=new Ne,$.layers.enable(dt),$.viewport=new xe,N[dt]=$),$.matrix.fromArray(Rt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Rt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(At.x,At.y,At.width,At.height),dt===0&&(P.matrix.copy($.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push($)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let dt=h.getDepthInformation(et[0]);dt&&dt.isValid&&dt.texture&&m.init(dt,s.renderState)}if(J&&J.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let dt=0;dt<et.length;dt++){let Rt=et[dt].camera;if(Rt){let At=p[Rt];At||(At=new nr,p[Rt]=At);let $=h.getCameraImage(Rt);At.sourceTexture=$}}}}for(let et=0;et<b.length;et++){let at=M[et],J=b[et];at!==null&&J!==void 0&&J.update(at,K,c||o)}W&&W(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}let Z=new wf;Z.setAnimationLoop(q),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}},ry=new te,Nf=new Qt;Nf.set(-1,0,0,0,1,0,0,0,1);function oy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,w,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,t,e,i){let s={},r={};function o(v,w){let _=w.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,w){let _=s[v.id];_===void 0&&(x(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let b=w.program;i.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=n.createBuffer(),_=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],_=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,g=_.length;M<g;M++){let S=_[M];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)u(S[E],M,E,b);else u(S,M,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,_,b){if(d(v,w,_,b)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let E=0;E<g.length;E++){let T=g[E],C=y(T,!0);h(T,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function h(v,w,_){typeof v=="number"||typeof v=="boolean"?w[_]=v:v.isMatrix3?(w[_]=v.elements[0],w[_+1]=v.elements[1],w[_+2]=v.elements[2],w[_+3]=0,w[_+4]=v.elements[3],w[_+5]=v.elements[4],w[_+6]=v.elements[5],w[_+7]=0,w[_+8]=v.elements[6],w[_+9]=v.elements[7],w[_+10]=v.elements[8],w[_+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-_),_):v.toArray(w,_)}function d(v,w,_,b){let M=v.value,g=w+"_"+_;if(Array.isArray(M)){b[g]===void 0&&(b[g]=[]);let S=b[g],E=!1;for(let T=0;T<M.length;T++)f(M[T],S,T)===!0&&(E=!0);return E}return f(M,b,g)}function f(v,w,_){if(w[_]===void 0)return typeof v=="number"||typeof v=="boolean"?w[_]=v:ArrayBuffer.isView(v)?w[_]=v.slice():w[_]=v.clone(),!0;{let b=w[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function x(v){let w=v.uniforms,_=0,b=16;for(let g=0,S=w.length;g<S;g++){let E=Array.isArray(w[g])?w[g]:[w[g]];for(let T=0,C=E.length;T<C;T++){let N=E[T],P=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(w[g])||Array.isArray(N.value),D=_;for(let I=0,F=P.length;I<F;I++){let z=P[I],k=y(z,A),W=_%b,q=W%k.boundary,Z=W+q;_+=q,Z!==0&&b-Z<k.storage&&(_+=b-Z),I===0&&(D=_),_+=k.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((_-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}let M=_%b;return M>0&&(_+=b-M),v.__size=_,v.__cache={},this}function y(v,w){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function cy(){return In===null&&(In=new Gn(ly,16,16,mi,wn),In.name="DFG_LUT",In.minFilter=Ae,In.magFilter=Ae,In.wrapS=En,In.wrapT=En,In.generateMipmaps=!1,In.needsUpdate=!0),In}var ja=class{constructor(t={}){let{canvas:e=Gu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=f,m=new Set([_a,xa,ga]),p=new Set([Qe,bn,Ts,zi,pa,ma]),v=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,M=null,g=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,N=null,P=null,A=null,D=null;this._outputColorSpace=sn;let O=0,I=0,F=null,z=-1,k=null,W=new xe,q=new xe,Z=null,H=new Ct(0),K=0,et=e.width,at=e.height,J=1,ct=null,Dt=null,dt=new xe(0,0,et,at),Rt=new xe(0,0,et,at),At=!1,$=new je,ht=new Uo,ft=!1,bt=!1,vt=new te,qt=new B,Bt=new xe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function xt(){return F===null?J:1}let V=i;function Zt(L,X){return e.getContext(L,X)}let zt,Vt,ut,Ft,Lt,kt,U,R,Y,pt,it,_t,gt,st,rt,yt,G,lt,ot,Et,Tt,Mt,Ht;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),V===null){let X="webgl2";if(V=Zt(X,L),V===null)throw Zt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(L){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),jt("WebGLRenderer: "+L.message),L}function ie(){zt=new vx(V),zt.init(),Tt=new ny(V,zt),Vt=new cx(V,zt,t,Tt),ut=new ty(V,zt),Vt.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),P=V.createFramebuffer(),A=V.createFramebuffer(),D=V.createFramebuffer(),Ft=new bx(V),Lt=new k_,kt=new ey(V,zt,ut,Lt,Vt,Tt,Ft),U=new yx(T),R=new Tm(V),Mt=new ax(V,R),Y=new Mx(V,R,Ft,Mt),pt=new Tx(V,Y,R,Mt,Ft),lt=new wx(V,Vt,kt),rt=new hx(Lt),it=new z_(T,U,zt,Vt,Mt,rt),_t=new oy(T,Lt),gt=new G_,st=new Z_(zt),G=new ox(T,U,ut,pt,x,l),yt=new Q_(T,pt,Vt),Ht=new ay(V,Ft,Vt,ut),ot=new lx(V,zt,Ft),Et=new Sx(V,zt,Ft),Ft.programs=it.programs,T.capabilities=Vt,T.extensions=zt,T.properties=Lt,T.renderLists=gt,T.shadowMap=yt,T.state=ut,T.info=Ft}y!==Qe&&(E=new Ex(y,e.width,e.height,a,s,r));let St=new Xc(T,V);this.xr=St,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=zt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=zt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(L){L!==void 0&&(J=L,this.setSize(et,at,!1))},this.getSize=function(L){return L.set(et,at)},this.setSize=function(L,X,nt=!0){if(St.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=L,at=X,e.width=Math.floor(L*J),e.height=Math.floor(X*J),nt===!0&&(e.style.width=L+"px",e.style.height=X+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(et*J,at*J).floor()},this.setDrawingBufferSize=function(L,X,nt){et=L,at=X,J=nt,e.width=Math.floor(L*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(y===Qe){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(dt)},this.setViewport=function(L,X,nt,j){L.isVector4?dt.set(L.x,L.y,L.z,L.w):dt.set(L,X,nt,j),ut.viewport(W.copy(dt).multiplyScalar(xt()).round())},this.getScissor=function(L){return L.copy(Rt)},this.setScissor=function(L,X,nt,j){L.isVector4?Rt.set(L.x,L.y,L.z,L.w):Rt.set(L,X,nt,j),ut.scissor(q.copy(Rt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(L){ut.setScissorTest(At=L)},this.setOpaqueSort=function(L){ct=L},this.setTransparentSort=function(L){Dt=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,nt=!0){let j=0;if(L){let Q=!1;if(F!==null){let It=F.texture.format;Q=m.has(It)}if(Q){let It=F.texture.type,Gt=p.has(It),Pt=G.getClearColor(),Ot=G.getClearAlpha(),Yt=Pt.r,ee=Pt.g,oe=Pt.b;Gt?(v[0]=Yt,v[1]=ee,v[2]=oe,v[3]=Ot,V.clearBufferuiv(V.COLOR,0,v)):(w[0]=Yt,w[1]=ee,w[2]=oe,w[3]=Ot,V.clearBufferiv(V.COLOR,0,w))}else j|=V.COLOR_BUFFER_BIT}X&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),G.dispose(),gt.dispose(),st.dispose(),kt.dispose(),Lt.dispose(),U.dispose(),pt.dispose(),Y.dispose(),Mt.dispose(),Ht.dispose(),it.dispose(),St.dispose(),St.removeEventListener("sessionstart",uh),St.removeEventListener("sessionend",fh),vi.stop()};function Jt(L){L.preventDefault(),Ec("WebGLRenderer: Context Lost."),C=!0}function ne(){Ec("WebGLRenderer: Context Restored."),C=!1;let L=Ft.autoReset,X=yt.enabled,nt=yt.autoUpdate,j=yt.needsUpdate,Q=yt.type;ie(),Ft.autoReset=L,yt.enabled=X,yt.autoUpdate=nt,yt.needsUpdate=j,yt.type=Q}function Nt(L){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function pe(L){let X=L.target;X.removeEventListener("dispose",pe),Ie(X)}function Ie(L){$n(L),Lt.remove(L)}function $n(L){let X=Lt.get(L).programs;X!==void 0&&(X.forEach(function(nt){it.releaseProgram(nt)}),L.isShaderMaterial&&it.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,nt,j,Q,It){X===null&&(X=tt);let Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pt=Gd(L,X,nt,j,Q);ut.setMaterial(j,Gt);let Ot=nt.index,Yt=1;if(j.wireframe===!0){if(Ot=Y.getWireframeAttribute(nt),Ot===void 0)return;Yt=2}let ee=nt.drawRange,oe=nt.attributes.position,Wt=ee.start*Yt,ae=(ee.start+ee.count)*Yt;It!==null&&(Wt=Math.max(Wt,It.start*Yt),ae=Math.min(ae,(It.start+It.count)*Yt)),Ot!==null?(Wt=Math.max(Wt,0),ae=Math.min(ae,Ot.count)):oe!=null&&(Wt=Math.max(Wt,0),ae=Math.min(ae,oe.count));let be=ae-Wt;if(be<0||be===1/0)return;Mt.setup(Q,j,Pt,nt,Ot);let ge,me=ot;if(Ot!==null&&(ge=R.get(Ot),me=Et,me.setIndex(ge)),Q.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*xt()),me.setMode(V.LINES)):me.setMode(V.TRIANGLES);else if(Q.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),ut.setLineWidth(ke*xt()),Q.isLineSegments?me.setMode(V.LINES):Q.isLineLoop?me.setMode(V.LINE_LOOP):me.setMode(V.LINE_STRIP)}else Q.isPoints?me.setMode(V.POINTS):Q.isSprite&&me.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))me.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ke=Q._multiDrawStarts,Xt=Q._multiDrawCounts,Ze=Q._multiDrawCount,ue=Ot?R.get(Ot).bytesPerElement:1,Mi=Lt.get(j).currentProgram.getUniforms();for(let Ve=0;Ve<Ze;Ve++)Mi.setValue(V,"_gl_DrawID",Ve),me.render(ke[Ve]/ue,Xt[Ve])}else if(Q.isInstancedMesh)me.renderInstances(Wt,be,Q.count);else if(nt.isInstancedBufferGeometry){let ke=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Xt=Math.min(nt.instanceCount,ke);me.renderInstances(Wt,be,Xt)}else me.render(Wt,be)};function hh(L,X,nt,j){N!==null&&L.isNodeMaterial&&N.setObject(j,L),ft===!0&&rt.setState(L,nt,!1),L.transparent===!0&&L.side===ye&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Rs(L,X,j),L.side=di,L.needsUpdate=!0,Rs(L,X,j),L.side=ye):Rs(L,X,j)}this.compile=function(L,X,nt=null){nt===null&&(nt=L),N!==null&&N.renderStart(L,X,nt),M=st.get(nt),M.init(X),S.push(M),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),L!==nt&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,ft=rt.init(this.clippingPlanes,bt),ft===!0&&rt.setGlobalState(this.clippingPlanes,X),N!==null&&yt.render(M.state.shadowsArray,nt,X);let j=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let It=Q.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Pt=It[Gt];hh(Pt,nt,X,Q),j.add(Pt)}else hh(It,nt,X,Q),j.add(It)}),M=S.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(L,X,nt=null){let j=this.compile(L,X,nt);return new Promise(Q=>{function It(){if(j.forEach(function(Gt){let Ot=Lt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Gt)}),j.size===0){Q(L);return}setTimeout(It,10)}zt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let yl=null;function kd(L){yl&&yl(L)}function uh(){vi.stop()}function fh(){vi.start()}let vi=new wf;vi.setAnimationLoop(kd),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(L){yl=L,St.setAnimationLoop(L),L===null?vi.stop():vi.start()},St.addEventListener("sessionstart",uh),St.addEventListener("sessionend",fh),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(L,X);let nt=St.enabled===!0&&St.isPresenting===!0,j=E!==null&&(F===null||nt)&&E.begin(T,F);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(X),X=St.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,X,F),M=st.get(L,S.length),M.init(X),M.state.textureUnits=kt.getTextureUnits(),S.push(M),vt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ht.setFromArrayCamera(X):$.setFromProjectionMatrix(vt,fn,X.reversedDepth),bt=this.localClippingEnabled,ft=rt.init(this.clippingPlanes,bt),b=gt.get(L,g.length),b.init(),g.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Gt=T.xr.getDepthSensingMesh();Gt!==null&&vl(Gt,X,-1/0,T.sortObjects)}vl(L,X,0,T.sortObjects),b.finish(),N!==null&&N.updateLights(M.state.lightsArray),T.sortObjects===!0&&b.sort(ct,Dt),wt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,wt&&G.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),ft===!0&&rt.beginShadows();let Q=M.state.shadowsArray;if(yt.render(Q,L,X),ft===!0&&rt.endShadows(),(j&&E.hasRenderPass())===!1){let Gt=b.opaque,Pt=b.transmissive;if(M.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(Pt.length>0)for(let Yt=0,ee=Ot.length;Yt<ee;Yt++){let oe=Ot[Yt];ph(Gt,Pt,L,oe)}wt&&G.render(L);for(let Yt=0,ee=Ot.length;Yt<ee;Yt++){let oe=Ot[Yt];dh(b,L,oe,oe.viewport)}}else Pt.length>0&&ph(Gt,Pt,L,X),wt&&G.render(L),dh(b,L,X)}F!==null&&I===0&&(kt.updateMultisampleRenderTarget(F),kt.updateRenderTargetMipmap(F)),j&&E.end(T),L.isScene===!0&&L.onAfterRender(T,L,X),Mt.resetDefaultState(),z=-1,k=null,S.pop(),S.length>0?(M=S[S.length-1],kt.setTextureUnits(M.state.textureUnits),ft===!0&&rt.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,N!==null&&N.renderEnd()};function vl(L,X,nt,j){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Gt=X.isArrayCamera?ht:$;if(!L.frustumCulled||L.intersectsFrustum(Gt)){j&&Bt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(vt);let Pt=pt.update(L),Ot=L.material;Ot.visible&&b.push(L,Pt,Ot,nt,Bt.z,null,X)}}else if(L.isMesh||L.isLine||L.isPoints){let Gt=X.isArrayCamera?ht:$;if(!L.frustumCulled||L.intersectsFrustum(Gt)){let Pt=pt.update(L),Ot=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Bt.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Bt.copy(Pt.boundingSphere.center)),Bt.applyMatrix4(L.matrixWorld).applyMatrix4(vt)),Array.isArray(Ot)){let Yt=Pt.groups;for(let ee=0,oe=Yt.length;ee<oe;ee++){let Wt=Yt[ee],ae=Ot[Wt.materialIndex];ae&&ae.visible&&b.push(L,Pt,ae,nt,Bt.z,Wt,X)}}else Ot.visible&&b.push(L,Pt,Ot,nt,Bt.z,null,X)}}}let It=L.children;for(let Gt=0,Pt=It.length;Gt<Pt;Gt++)vl(It[Gt],X,nt,j)}function dh(L,X,nt,j){let{opaque:Q,transmissive:It,transparent:Gt}=L;M.setupLightsView(nt),ft===!0&&rt.setGlobalState(T.clippingPlanes,nt),j&&ut.viewport(W.copy(j)),Q.length>0&&Xr(Q,X,nt),It.length>0&&Xr(It,X,nt),Gt.length>0&&Xr(Gt,X,nt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ph(L,X,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Wt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Je(1,1,{generateMipmaps:!0,type:Wt?wn:Qe,minFilter:hn,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let It=M.state.transmissionRenderTarget[j.id],Gt=j.viewport||W;It.setSize(Gt.z*T.transmissionResolutionScale,Gt.w*T.transmissionResolutionScale);let Pt=T.getRenderTarget(),Ot=T.getActiveCubeFace(),Yt=T.getActiveMipmapLevel();T.setRenderTarget(It),T.getClearColor(H),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),wt&&G.render(nt);let ee=T.toneMapping;T.toneMapping=Pn;let oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),ft===!0&&rt.setGlobalState(T.clippingPlanes,j),Xr(L,nt,j),kt.updateMultisampleRenderTarget(It),kt.updateRenderTargetMipmap(It),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ae=0,be=X.length;ae<be;ae++){let ge=X[ae],{object:me,geometry:ke,material:Xt,group:Ze}=ge;if(Xt.side===ye&&me.layers.test(j.layers)){let ue=Xt.side;Xt.side=Ke,Xt.needsUpdate=!0,mh(me,nt,j,ke,Xt,Ze),Xt.side=ue,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(kt.updateMultisampleRenderTarget(It),kt.updateRenderTargetMipmap(It))}T.setRenderTarget(Pt,Ot,Yt),T.setClearColor(H,K),oe!==void 0&&(j.viewport=oe),T.toneMapping=ee}function Xr(L,X,nt){let j=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,It=L.length;Q<It;Q++){let Gt=L[Q],{object:Pt,geometry:Ot,group:Yt}=Gt,ee=Gt.material;ee.allowOverride===!0&&j!==null&&(ee=j),Pt.layers.test(nt.layers)&&mh(Pt,X,nt,Ot,ee,Yt)}}function mh(L,X,nt,j,Q,It){N!==null&&Q.isNodeMaterial&&N.setObject(L,Q),L.onBeforeRender(T,X,nt,j,Q,It),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(T,X,nt,j,L,It),Q.transparent===!0&&Q.side===ye&&Q.forceSinglePass===!1?(Q.side=Ke,Q.needsUpdate=!0,T.renderBufferDirect(nt,X,j,Q,L,It),Q.side=di,Q.needsUpdate=!0,T.renderBufferDirect(nt,X,j,Q,L,It),Q.side=ye):T.renderBufferDirect(nt,X,j,Q,L,It),L.onAfterRender(T,X,nt,j,Q,It)}function gh(L){let X=0;for(let nt of L)nt.texture!==null&&X++;return X}function Rs(L,X,nt){X.isScene!==!0&&(X=tt);let j=Lt.get(L),Q=M.state.lights,It=M.state.shadowsArray,Gt=Q.state.version,Pt=it.getParameters(L,Q.state,It,X,nt,M.state.lightProbeGridArray),Ot=it.getProgramCacheKey(Pt),Yt=j.programs;j.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let ee=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;j.envMap=U.get(L.envMap||j.environment,ee),j.envMapRotation=j.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",pe),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let oe=Yt.get(Ot);if(oe!==void 0){if(j.currentProgram===oe&&j.lightsStateVersion===Gt)return _h(L,Pt),oe}else Pt.uniforms=it.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,nt,Pt),L.onBeforeCompile(Pt,T),oe=it.acquireProgram(Pt,Ot),Yt.set(Ot,oe),j.uniforms=Pt.uniforms;let Wt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),_h(L,Pt),j.needsLights=Wd(L),j.lightsStateVersion=Gt,j.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.lightProbe.value=Q.state.probe,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=gh(M.state.lightProbeGridArray),j.currentProgram=oe,j.uniformsList=null,oe}function Vd(L,X,nt,j,Q){let It=Lt.get(L),Gt=It.currentProgram.id+","+j+","+Q,Pt=It.programVariants.get(Gt);return Pt===void 0?(Pt=Rs(L,X,nt),It.programVariants.set(Gt,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=Q),Pt}function xh(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=As.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function _h(L,X){let nt=Lt.get(L);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Gd(L,X,nt,j,Q){X.isScene!==!0&&(X=tt),kt.resetTextureUnits();let It=X.fog,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Pt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:le.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=U.get(j.envMap||Gt,Ot),ee=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,oe=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Wt=!!nt.morphAttributes.position,ae=!!nt.morphAttributes.normal,be=!!nt.morphAttributes.color,ge=Pn;j.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ge=T.toneMapping);let me=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ke=me!==void 0?me.length:0,Xt=Lt.get(j),Ze=M.state.lights;if(ft===!0&&(bt===!0||L!==k)){let Me=L===k&&j.id===z;rt.setState(j,L,Me)}let ue=!1,Mi=!1;j.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Ze.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==Yt||j.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==oe||Xt.morphTargets!==Wt||Xt.morphNormals!==ae||Xt.morphColors!==be||Xt.morphTargetsCount!==ke||Xt.numLightProbeGrids!==gh(M.state.lightProbeGridArray)?ue=!0:(Xt.outputColorSpace!==Pt||Xt.toneMapping!==ge)&&(Mi=!0):(ue=!0,Xt.__version=j.version);let Ve=Xt.currentProgram;(ue===!0||Mi===!0)&&(Ve=Mi===!0?Vd(j,X,Q,Pt,ge):Rs(j,X,Q),N&&j.isNodeMaterial&&N.onUpdateProgram(j,Ve,Xt));let qr=!1,jn=!1,Si=!1,ce=Ve.getUniforms(),Be=Xt.uniforms;if(ut.useProgram(Ve.program)&&(qr=!0,jn=!0,Si=!0),j.id!==z&&(z=j.id,jn=!0),qr||k!==L){ut.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ce.setValue(V,"projectionMatrix",L.projectionMatrix),ce.setValue(V,"viewMatrix",L.matrixWorldInverse);let Le=ce.map.cameraPosition;Le!==void 0&&Le.setValue(V,qt.setFromMatrixPosition(L.matrixWorld)),Vt.logarithmicDepthBuffer&&ce.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ce.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,jn=!0,Si=!0)}if(Xt.needsLights&&(Ze.state.sunShadowMap.length>0&&ce.setValue(V,"sunShadowMap",Ze.state.sunShadowMap,kt),Ze.state.directionalShadowMap.length>0&&ce.setValue(V,"directionalShadowMap",Ze.state.directionalShadowMap,kt),Ze.state.spotShadowMap.length>0&&ce.setValue(V,"spotShadowMap",Ze.state.spotShadowMap,kt),Ze.state.pointShadowMap.length>0&&ce.setValue(V,"pointShadowMap",Ze.state.pointShadowMap,kt)),Q.isSkinnedMesh){ce.setOptional(V,Q,"bindMatrix"),ce.setOptional(V,Q,"bindMatrixInverse");let Me=Q.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ce.setValue(V,"boneTexture",Me.boneTexture,kt))}Q.isBatchedMesh&&(ce.setOptional(V,Q,"batchingTexture"),ce.setValue(V,"batchingTexture",Q._matricesTexture,kt),ce.setOptional(V,Q,"batchingIdTexture"),ce.setValue(V,"batchingIdTexture",Q._indirectTexture,kt),ce.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ce.setValue(V,"batchingColorTexture",Q._colorsTexture,kt));let gn=nt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&lt.update(Q,nt,Ve),(jn||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,ce.setValue(V,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(Be.envMapIntensity.value=X.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=cy()),jn){if(ce.setValue(V,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&Hd(Be,Si),It&&j.fog===!0&&_t.refreshFogUniforms(Be,It),_t.refreshMaterialUniforms(Be,j,J,at,M.state.transmissionRenderTarget[L.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Me=_,Le=0;for(let Dn of M.state.lightProbeGridArray)Dn.texture!==null&&(Me.textures[Le]=Dn.texture,Me.min[Le]=Dn.boundingBox.min,Me.max[Le]=Dn.boundingBox.max,Me.resolution[Le]=Dn.resolution,Le++);for(let Dn in Me)Me[Dn].length=Le;Be.probesSH.value=Me.textures,Be.probesMin.value=Me.min,Be.probesMax.value=Me.max,Be.probesResolution.value=Me.resolution}As.upload(V,xh(Xt),Be,kt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(As.upload(V,xh(Xt),Be,kt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ce.setValue(V,"center",Q.center),ce.setValue(V,"modelViewMatrix",Q.modelViewMatrix),ce.setValue(V,"normalMatrix",Q.normalMatrix),ce.setValue(V,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Me=j.uniformsGroups;for(let Le=0,Dn=Me.length;Le<Dn;Le++){let vh=Me[Le];Ht.update(vh,Ve),Ht.bind(vh,Ve)}}return Ve}function Hd(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function Wd(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,X,nt){let j=Lt.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Lt.get(L.texture).__webglTexture=X,Lt.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let nt=Lt.get(L);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,nt=0){F=L,O=X,I=nt;let j=null,Q=!1,It=!1;if(L){let Pt=Lt.get(L);if(Pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),W.copy(L.viewport),q.copy(L.scissor),Z=L.scissorTest,ut.viewport(W),ut.scissor(q),ut.setScissorTest(Z),z=-1;return}else if(Pt.__webglFramebuffer===void 0)kt.setupRenderTarget(L);else if(Pt.__hasExternalTextures)kt.rebindTextures(L,Lt.get(L.texture).__webglTexture,Lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ee=L.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&Lt.has(ee)&&(L.width!==ee.image.width||L.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(L)}}let Ot=L.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let Yt=Lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?j=Yt[X][nt]:j=Yt[X],Q=!0):L.samples>0&&kt.useMultisampledRTT(L)===!1?j=Lt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[nt]:j=Yt,W.copy(L.viewport),q.copy(L.scissor),Z=L.scissorTest}else W.copy(dt).multiplyScalar(J).floor(),q.copy(Rt).multiplyScalar(J).floor(),Z=At;if(nt!==0&&(j=P),ut.bindFramebuffer(V.FRAMEBUFFER,j)&&ut.drawBuffers(L,j),ut.viewport(W),ut.scissor(q),ut.setScissorTest(Z),Q){let Pt=Lt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,nt)}else if(It){let Pt=X;for(let Ot=0;Ot<L.textures.length;Ot++){let Yt=Lt.get(L.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,nt,Pt)}}else if(L!==null&&nt!==0){let Pt=Lt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,nt)}z=-1};function yh(L){let X=Lt.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=Vt.textureFormatReadable(L.format),X.__typeReadable=Vt.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,nt,j,Q,It,Gt,Pt=0){if(!(L&&L.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){ut.bindFramebuffer(V.FRAMEBUFFER,Ot);try{let Yt=L.textures[Pt],ee=Yt.format,oe=Yt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Wt=yh(Yt);if(Wt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-j&&nt>=0&&nt<=L.height-Q&&V.readPixels(X,nt,j,Q,Tt.convert(ee),Tt.convert(oe),It)}finally{let Yt=F!==null?Lt.get(F).__webglFramebuffer:null;ut.bindFramebuffer(V.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,X,nt,j,Q,It,Gt,Pt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(X>=0&&X<=L.width-j&&nt>=0&&nt<=L.height-Q){ut.bindFramebuffer(V.FRAMEBUFFER,Ot);let Yt=L.textures[Pt],ee=Yt.format,oe=Yt.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pt);let Wt=yh(Yt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.bufferData(V.PIXEL_PACK_BUFFER,It.byteLength,V.STREAM_READ),V.readPixels(X,nt,j,Q,Tt.convert(ee),Tt.convert(oe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let be=F!==null?Lt.get(F).__webglFramebuffer:null;ut.bindFramebuffer(V.FRAMEBUFFER,be);let ge=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wu(V,ge,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,It),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ae),V.deleteSync(ge),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,nt=0){let j=Math.pow(2,-nt),Q=Math.floor(L.image.width*j),It=Math.floor(L.image.height*j),Gt=X!==null?X.x:0,Pt=X!==null?X.y:0;kt.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,Gt,Pt,Q,It),ut.unbindTexture()},this.copyTextureToTexture=function(L,X,nt=null,j=null,Q=0,It=0){let Gt,Pt,Ot,Yt,ee,oe,Wt,ae,be,ge=L.isCompressedTexture?L.mipmaps[It]:L.image;if(nt!==null)Gt=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,ee=nt.min.y,oe=nt.isBox3?nt.min.z:0;else{let ce=Math.pow(2,-Q);Gt=Math.floor(ge.width*ce),Pt=Math.floor(ge.height*ce),L.isDataArrayTexture?Ot=ge.depth:L.isData3DTexture?Ot=Math.floor(ge.depth*ce):Ot=1,Yt=0,ee=0,oe=0}j!==null?(Wt=j.x,ae=j.y,be=j.z):(Wt=0,ae=0,be=0);let me=Tt.convert(X.format),ke=Tt.convert(X.type),Xt;X.isData3DTexture?(kt.setTexture3D(X,0),Xt=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(kt.setTexture2DArray(X,0),Xt=V.TEXTURE_2D_ARRAY):(kt.setTexture2D(X,0),Xt=V.TEXTURE_2D),ut.activeTexture(V.TEXTURE0),ut.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),ut.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ut.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let Ze=ut.getParameter(V.UNPACK_ROW_LENGTH),ue=ut.getParameter(V.UNPACK_IMAGE_HEIGHT),Mi=ut.getParameter(V.UNPACK_SKIP_PIXELS),Ve=ut.getParameter(V.UNPACK_SKIP_ROWS),qr=ut.getParameter(V.UNPACK_SKIP_IMAGES);ut.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Yt),ut.pixelStorei(V.UNPACK_SKIP_ROWS,ee),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,oe);let jn=L.isDataArrayTexture||L.isData3DTexture,Si=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let ce=Lt.get(L),Be=Lt.get(X),gn=Lt.get(ce.__renderTarget),Me=Lt.get(Be.__renderTarget);ut.bindFramebuffer(V.READ_FRAMEBUFFER,gn.__webglFramebuffer),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Le=0;Le<Ot;Le++)jn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,Q,oe+Le),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(X).__webglTexture,It,be+Le)),V.blitFramebuffer(Yt,ee,Yt+Gt,ee+Pt,Wt,ae,Wt+Gt,ae+Pt,V.DEPTH_BUFFER_BIT,V.NEAREST);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||Lt.has(L)){let ce=Lt.get(L),Be=Lt.get(X);ut.bindFramebuffer(V.READ_FRAMEBUFFER,A),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let gn=0;gn<Ot;gn++)jn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.__webglTexture,Q,oe+gn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ce.__webglTexture,Q),Si?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Be.__webglTexture,It,be+gn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Be.__webglTexture,It),Q!==0?V.blitFramebuffer(Yt,ee,Yt+Gt,ee+Pt,Wt,ae,Wt+Gt,ae+Pt,V.COLOR_BUFFER_BIT,V.NEAREST):Si?V.copyTexSubImage3D(Xt,It,Wt,ae,be+gn,Yt,ee,Gt,Pt):V.copyTexSubImage2D(Xt,It,Wt,ae,Yt,ee,Gt,Pt);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Si?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Xt,It,Wt,ae,be,Gt,Pt,Ot,me,ke,ge.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Xt,It,Wt,ae,be,Gt,Pt,Ot,me,ge.data):V.texSubImage3D(Xt,It,Wt,ae,be,Gt,Pt,Ot,me,ke,ge):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,It,Wt,ae,Gt,Pt,me,ke,ge.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,It,Wt,ae,ge.width,ge.height,me,ge.data):V.texSubImage2D(V.TEXTURE_2D,It,Wt,ae,Gt,Pt,me,ke,ge);ut.pixelStorei(V.UNPACK_ROW_LENGTH,Ze),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ue),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Mi),ut.pixelStorei(V.UNPACK_SKIP_ROWS,Ve),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,qr),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(Xt),ut.unbindTexture()},this.initRenderTarget=function(L){Lt.get(L).__webglFramebuffer===void 0&&kt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?kt.setTextureCube(L,0):L.isData3DTexture?kt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?kt.setTexture2DArray(L,0):kt.setTexture2D(L,0),ut.unbindTexture()},this.resetState=function(){O=0,I=0,F=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var hy=2*Math.PI,qc=n=>n-Math.floor(n),mn=n=>qc(Math.sin(n*47.175+6.198)*7153.791),uy=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function Yc(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function el(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function fy(n,t,e,i){el(n,t,e,i*5.5,"128,173,238",.38),el(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,hy),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=mn(r),a=mn(r+250);el(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+mn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function dy(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+mn(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=qc(a);if(c>.36)continue;let u=c/.36,h=Math.sin(Math.PI*u),d=t*(.17+.8*mn(l+83)-s*.03)-r*.18*u,f=e*(.025+mn(l+89)*.32+.46*u),x=r*(.043+.084*mn(l+55))*(.31+h),y=-x*(.29+mn(l+67)*.26),m=n.createLinearGradient(d,f,d+x,f+y);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(d,f),n.lineTo(d+x,f+y),n.globalAlpha=h*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=h,n.lineWidth=1.1,n.stroke(),el(n,d,f,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(d-1,f-1,2.2,2)}n.globalAlpha=1}function py(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,u=c*8+r*4.5,h=u+.5*Math.sin(u*1.8+i*.29)+.16*Math.sin(4*u-i*.21)+i*.1,d=e*(.54-.14*r+.125*Math.sin(h)+.045*Math.cos(h*3+i*.24)+.036*Math.sin(u*3.7+i*.5)),f=.68+.12*Math.sin(u*62+i)+.14*Math.sin(u*183-i*.71)+.06*Math.sin(u*29+i*.34),x=e*(.58+.22*Math.sin(h*2)+.12*f);n.globalAlpha=(r?.46:.81)*f*(.72+.27*Math.cos(h*1.5)),n.setTransform(1,0,(l/t-.5)*x*.44,x,l,d),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Uf(n){let t,e,i="";function s(r,o,a,l,c,u){let h=r.weather;if(!uy(h)||!l||!c){t&&(t.hidden=!0),i="";return}let d=o.matrixWorld.elements,f=d[0]-d[2],x=Yc(r.solar,o),y=h==="aurora"?u==="low"?7:15:30,m=!r.motion||h==="full-moon"?0:Math.floor(a*y),p=[h,l,c,m,f.toFixed(3),x.toFixed(4),r.night.toFixed(3),u].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=h;let v=Math.min(1,(u==="low"?750:u==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let w=e.createLinearGradient(0,0,0,c);w.addColorStop(0,"#060a21e0"),w.addColorStop(.35,"#10162e99"),w.addColorStop(.74,"#20254424"),w.addColorStop(1,"#21274700"),e.fillStyle=w,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let _=1;_<Math.min(360,l*.28);_++){let b=mn(_+601),M=.55+1.2*mn(_+150);e.globalAlpha=(1-b)*(.32+.62*mn(_)),e.fillRect(l*qc(mn(_+66)-f*.09),c*b*.85,M,M)}e.globalAlpha=1,h==="full-moon"&&fy(e,x*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),h==="aurora"&&py(e,l,c,m/y,f),h==="meteor-shower"&&dy(e,l,c,m/y,f)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var nl=`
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
`;function Cs(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var my=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Ff=new Map;for(let n of my)for(let[t,e]of n.options)Ff.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var gy=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function xy(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Or(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=xy((gy(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var _y=["white","blue","yellow","orange","red"],il=24;function yy(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Or(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,u=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*u,dx:c,dy:u,left:r.duration-o})}return i}function Gi(n){return n==="high-temperature"||n==="icing"?0:_y.indexOf(Ff.get(n)?.level)}function Of(n,t,e=t,i=yy(n)){let s=Or(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&Gi(l.weather)>=Gi(s)&&(s=l.weather)}return s}var Zc=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],sl=(n,t,e)=>n+(t-n)*e;function vy(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(sl(n>>s&255,t>>s&255,e))<<s;return i}function My(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=Zc.findIndex(h=>h[0]>e),s=Zc[i-1],r=Zc[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((h,d)=>(d<4?vy:sl)(h,r[d+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],u=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*u,c,-Math.sin(l)*u],night:sl(s[7],r[7],o),dusk:sl(s[8],r[8],o)}}var Sy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Bf=new Map(Object.entries(Sy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function Jn(n){return Bf.get(n)??Bf.get("clear")}function rl(n){if(!n?.time)return n;let t=Or(n.base,n.time),e=i=>Or(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Jc(n,t){return n=rl(n),n?.showEffects===!1?"clear":Of({weather:n?.base??"clear"},t,t,n?.fronts??[])}function ol(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=rl(n),r=Gi(t),o=s.filter(a=>a.radius>0&&Gi(a.weather)>=r).sort((a,l)=>Gi(a.weather)-Gi(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function gi(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function zf(n,t={x:0,y:0},e=0){let i=Jc(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=My(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...Jn(i),weather:i,bearing:r,flash:i==="thunderstorm"?gi(e):0}}var Hi=4200,Br=n=>n-Math.floor(n),zr=Zn.clamp;function al(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var kf={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function by(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...Jn(t.weather)}})}function Vf(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?zr(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function Kc(){let n=new Oe,t=new je,e=new te,i=[],s=[],r=0,o=0,a=0;function l(u,h=Hi,d){if(r=zr(Math.floor(h),0,Hi),i=[],s=[],!(!u||!r)){o=u.width/2,a=u.height/2,i=by(d??ol(u));for(let f of i)!kf[f.weather]||f.blockers.some(x=>Math.hypot(x.x-f.x,x.y-f.y)+f.radius<=x.radius)||s.push({...f,rate:kf[f.weather],weight:0})}}function c(u,h,d,f,x,y){if(!s.length||!(d>0))return 0;y?.motion===!1&&(u=0);let m=f?.matrixWorld.elements;f&&(f.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)));let p=gi(u),v=0,w=0;for(let _ of s){let b=_.global?1:Math.min(1,_.radius/d),M=_.global||Math.hypot(h.x-_.x,h.y-_.y)<=d+_.radius;_.weight=M?_.rate*Math.max(.025,b*b):0,v+=_.weight}for(let _ of s){if(!_.weight||w>=r)continue;let b=_.weather,M=_.snow,g=b==="typhoon",S=Math.min(d,500),E=_.global?d:Math.min(_.radius,d),T=_.global?h.x:zr(h.x,_.x-_.radius+E,_.x+_.radius-E),C=_.global?h.y:zr(h.y,_.y-_.radius+E,_.y+_.radius-E),N=Math.min(160,d*.38);if(b==="thunderstorm"&&p>.16&&w+16<=r){let I=Math.floor(u/6),F=Math.min(E*.14,N*.18),z=T+Math.sin(I*7.7)*F,k=C+Math.cos(I*1.7)*F,W=z,q=k,Z=N;for(let H=1;H<=16;H++){let K=z+Math.sin(H*3.91+I)*F*.17+Math.sin(H*.56)*F*.4,et=k+Math.cos(H*2.4+I)*F*.21,at=N*(1-H/16);Math.abs(K)<=o&&Math.abs(et)<=a&&Math.abs(W)<=o&&Math.abs(q)<=a&&Vf(_,W,q,K,et)&&(x(W,Z,q,K,at,et,b,p,!0),w++),W=K,q=et,Z=at}}let P=Math.min(r-w,Math.ceil(r*_.weight/Math.max(1,v))),A=Math.max(.035,S*(M?.0014+.0014*_.wind:.011+_.wind*.009)),D=(M?.45:.18)+_.wind*(M?1.7:.64),O=u*(M?.1+_.wind*.08:.56+_.wind*.36);n.radius=A*(2+D);for(let I=0;I<P;I++){let F=al(I+Hi+1),z=Br(al(I+1)+O*(.83+.34*F)),k=(1-z)*N,W=_.dx,q=_.dy,Z,H,K=al(I+2*Hi+1),et=al(I+3*Hi+1),at=(z-.5)*D*N;if(g){let Rt=T+(2*Br(K-T/(2*E))-1)*E-_.x,At=C+(2*Br(et-C/(2*E))-1)*E-_.y,$=Math.hypot(Rt,At),ht=at/($+N*.12);if($<.06*E)continue;let ft=Math.sin(ht),bt=Math.cos(ht);Z=_.x+Rt*bt-At*ft,H=_.y+Rt*ft+At*bt,W=(_.y-H)/$,q=(Z-_.x)/$}else{let Rt=M?Math.sin(I+u*2.9)*A*3.7:0;Z=T+(2*Br(K+(at*W+Rt*q-T)/(2*E))-1)*E,H=C+(2*Br(et+(at*q-Rt*W-C)/(2*E))-1)*E}if(Math.abs(Z)>o||Math.abs(H)>a||(n.center.set(Z,k,H),f&&!t.intersectsSphere(n)))continue;let J=m?zr(.5+((Z-h.x)*m[8]+(H-h.y)*m[10])/d,0,1):.5,ct=A*(.44+.58*J+.54*F),Dt=Z-ct*D*W,dt=H-ct*D*q;Math.abs(Dt)>o||Math.abs(dt)>a||!Vf(_,Z,H,Dt,dt)||(x(Z,k,H,Dt,k+ct,dt,b,.25+.34*J+.4*F,!1),w++)}}return w}return{configure:l,paint:c,get fields(){return i}}}var kr={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function wy(){let n=new Gn(Cs(),128,128,pi);n.wrapS=n.wrapT=ri,n.minFilter=hn,n.magFilter=Ae,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new Ni,e=new Sn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=il+1;function s(m){let p=new Mn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new mt},extent:{value:new mt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Ct},flash:{value:0}},u=new Te({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),h=new ve(t,u);h.frustumCulled=!1,h.renderOrder=2;let d=new Ct,f=new Ct;function x(m,p,v){c.extent.value.set(m.width*.5,m.height*.5);let w=v<=640?1:v<=2400?2:3,_=0;for(let[b,M]of p.entries()){c.cuts.value.set([M.x,M.y,M.radius*M.radius],3*b);let g=kr[M.weather];if(!g)continue;let[S,E,T,C]=g,N=C===4?1:w,P=1-(1-E)**(1/N);d.set(S);for(let A=0;A<N;A++){let D=.18+M.wind;r.setXYZW(_,M.x,M.y,M.radius,+!!M.global),o.setXYZW(_,M.dx*D,M.dy*D,M.first,M.last),a.setXYZW(_,d.r,d.g,d.b,P),l.setXYZW(_,T*(A+.23)/N,C,A,+!!M.global),_++}}t.instanceCount=_;for(let b of[r,o,a,l])b.needsUpdate=!0}function y(m,p,v,w){w?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,v),c.focus.value.set(p.x,p.y),c.flash.value=gi(m),c.light.value.set(16777215).lerp(f.set(w?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(w?.night??0))}return{mesh:h,configure:x,paint:y,dispose(){u.dispose(),t.dispose(),n.dispose()}}}function $c(n){let t=Kc(),e,i,s="",r=0,o=0,a=!1,l=new Ct(9816550),c=new Ct(16120319),u=new Ct(14085119);function h(){let m=new he;for(let p of["position","color"])m.setAttribute(p,new Ue(new Float32Array(Hi*6),3).setUsage(pn));e=new oi(m,new Wn({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=wy(),n.add(e,i.mesh)}function d(m,p=Hi){let v=p+"|"+JSON.stringify(m);v!==s&&(s=v,t.configure(m,p),a=t.fields.some(w=>kr[w.weather]),a&&(e||h(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function f(m,p,v,w,_,b,M,g,S){let{position:E,color:T}=e.geometry.attributes,C=2*r++;E.setXYZ(C,m,p,v),E.setXYZ(C+1,w,_,b);let N=S?u:M.includes("snow")||M==="blizzard"?c:l,P=S?g*1.8:g*(1-o*.53)*(N===c?1.32:1),A=N===l?P*.28:P;T.setXYZ(C,N.r*P,N.g*P,N.b*P),T.setXYZ(C+1,N.r*A,N.g*A,N.b*A)}function x(m,p,v,w,_){if(!a)return;o=_?.night??0,r=0,i.paint(m,p,v,_),t.paint(m,p,v,w,f,_);let b=e.geometry;if(e.visible=r>0,b.setDrawRange(0,r*2),r)for(let M of[b.attributes.position,b.attributes.color])M.clearUpdateRanges(),M.addUpdateRange(0,r*6),M.needsUpdate=!0}function y(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:d,paint:x,get count(){return r},active:()=>a,dispose:y}}function jc(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,u=e-s,h=c*c*(3-2*c),d=u*u*(3-2*u);return((n[a+r]*(1-h)+n[a+o]*h)*(1-d)+(n[l+r]*(1-h)+n[l+o]*h)*d)/255-.5}function Gf(){let n=Kc(),t=new te,e=Cs(),i=new B,s=new B,r=new B,o=Array.from({length:5},()=>[]),a,l,c,u,h,d,f=0,x,y,m,p;function v(T,C,N,P,A,D){(T!==a||l!==D)&&(l=D,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=C,u=Math.max(1,N),d=A,h=d.motion===!1?0:P,p=gi(h)}function w(T,C){let N=n.fields;for(let P=N.length-1;P>=0;P--){let A=N[P];if(A.global||(T-A.x)**2+(C-A.y)**2<=A.radius**2)return A}}function _(T,C,N,P,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/N-1,1-2*(C+.5)/P,A).applyMatrix4(t),w(i.x,i.z)}function b(T){if(T.global)return 1;let C=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-Zn.smoothstep(C,.47,1)}function M(T,C,N,P,A,D){if(!n.fields.length)return;t.copy(A).invert();let O=A.elements;for(let I=0,F=Math.min(2600,Math.floor(N*P/300));I<F;I++){let z=I*6,k=Math.floor((D[z]*256+D[z+1])*N/65536),W=Math.floor((D[z+2]*256+D[z+3])*P/65536),q=_(k,W,N,P,C[W*N+k]);if(!q||q.wind<.2||D[z+4]>255*q.wind)continue;let Z=-q.dy,H=q.dx;q.weather==="typhoon"&&(Z=i.x-q.x,H=i.z-q.y);let K=(Z*O[0]+H*O[8])*N,et=-(Z*O[1]+H*O[9])*P,at=Math.hypot(K,et)||1,J=Math.max(0,Math.sin(I*1.53+h*(.7+q.wind*2))),ct=(69+52*(q.weather==="sea-tide"))*b(q)*J*q.wind*(1-d.night*.68);if(!(ct<2))for(let Dt=0;Dt<2+q.wind*D[z+5]/34;Dt++){let dt=k+Math.round(Dt*K/at),Rt=W+Math.round(Dt*et/at);if(dt<0||dt>=N||Rt<0||Rt>=P||C[Rt*N+dt]===2)break;let At=(Rt*N+dt)*4;T[At]+=ct*.7,T[At+1]+=ct*.91,T[At+2]+=ct}}}function g(T,C,N){let P=Math.min(144,Math.ceil(C/9)),A=Math.min(88,Math.ceil(N/9));x||(x=document.createElement("canvas"),y=x.getContext("2d")),(!m||x.width!==P||x.height!==A)&&(x.width=P,x.height=A,m=y.createImageData(P,A));let D=m.data;D.fill(0);for(let O=0;O<A;O++)for(let I=0;I<P;I++){let F=Math.floor((I+.5)*C/P),z=Math.floor((O+.5)*N/A),k=_(F,z,C,N,T[z*C+F]);if(!k||!kr[k.weather])continue;let[W,q,Z,H]=kr[k.weather],K=(i.x-k.x)/u,et=(i.z-k.y)/u,at=(K*k.dx+et*k.dy)*8-h*(.18+k.wind*.7),J=(K*k.dy-et*k.dx)*5,ct=jc(e,at,J),Dt=1+.54*ct+.31*jc(e,at*3.3,J*2.4+ct)+.15*jc(e,J*6,at*7)+(H===3?.18*Math.sin(Math.atan2(et,K)*4-Math.hypot(K,et)*44-h*2):0),dt=Math.max(.18,1-i.y/(Z*u+1)),Rt=H===2?p:0,At=1-.64*d.night+.45*Rt,$=(O*P+I)*4;D[$]=(W>>16)*At,D[$+1]=(W>>8&255)*(At-.1*d.dusk),D[$+2]=(W&255)*(At+.13*d.night-.19*d.dusk),D[$+3]=255*b(k)*Math.min(.86,(q*Dt+Rt*.2)*Math.min(1,dt))}y.putImageData(m,0,0)}function S(T,C,N,P,A){f=0;for(let D of o)D.length=0;n.fields.length&&(t.copy(P).invert(),g(T,C,N),n.paint(h,c,u,A,(D,O,I,F,z,k,W,q,Z)=>{if(s.set(D,O,I).applyMatrix4(P),r.set(F,z,k).applyMatrix4(P),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let H=(1+s.x)*C/2,K=(1-s.y)*N/2;if(H<0||H>=C||K<0||K>=N||s.z>T[Math.floor(K)*C+Math.floor(H)]+1e-6)return;let et=Z?4:(Jn(W).snow?2:0)+(q>.58?1:0);o[et].push(H,K,(1+r.x)*C/2,(1-r.y)*N/2),f++},d))}function E(T,C,N){if(n.fields.length){T.save(),T.drawImage(x,0,0,C,N),T.lineCap="round";for(let P=0;P<o.length;P++){let A=o[P];if(A.length){T.beginPath();for(let D=0;D<A.length;D+=4)T.moveTo(A[D],A[D+1]),T.lineTo(A[D+2],A[D+3]);P===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*p,T.stroke()),T.strokeStyle=P<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][P],T.globalAlpha=P===4?p:[.24,.48,.54,.84][P]*(1-.37*d.night),T.stroke()}}T.restore()}}return{set:v,waves:M,prepare:S,draw:E,at:w,sample:_,get count(){return f},get flash(){return p}}}var Hf=n=>Math.min(1,Math.max(0,n)),Ty=[4185343,12255231,3179007,8385279],Ay=[16744992,16768116,16732180,16757281],Wf=(n,t)=>t||n==="ray"||n==="computer",Vr=n=>1-Math.exp(-Math.max(0,n+.009)*17);function Xf(n,t,e,i,s,r){if(t<0||t>.99||s<1)return;let o=e?Ty:Ay,a=Vr(t);for(let l=0;l<s;l++){let c=l+n*31,u=c*2.399963+.22*Math.sin(c*13.2),h=.5+.5*Math.sin(c*4.33+1),d=.5+.5*Math.cos(c*3.11+1),f=i?.94*Math.sin(c*8.17+.27):.74*Math.sin(c*8.17+.27)+.22,x=Math.sqrt(1-f*f),y=Math.cos(u)*x,m=Math.sin(u)*x,p=l%5===0?12.5+3*h:5.5+7*h,v=Hf(t/(.46+d*.51));if(v>=1)continue;let w=p*(.76*a+.28*v),_=w*(.018+.954*(1-(1-v)**1.94)),b=(l%5===0?.88:l%3===1?.24:.43+.24*d)*(1-.8*v),M=i?-1.5*v*v:1.95*v*v;r(y*_,f*_-M,m*_,y*w,f*w-M,m*w,b,o[l%4],(1-v*v)*(.83+.41*d))}}function qf(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,u=Math.hypot(l,c);if(u<.4||a<.004)return;let h=-c/u,d=l/u;function f(x,y,m){let p=l*.16,v=c*.16,w=h*x,_=d*x;n.globalAlpha=Hf(y),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+w,e+v+_),n.lineTo(i,s),n.lineTo(t+p-w,e+v-_),n.fill()}f(r,.14*a,o),f(Math.max(.66,r*.39),a*.78,o),f(Math.max(.37,r*.13),a,"#ffffff")}var Zf=n=>Math.max(0,Math.min(1,n)),xi=n=>(n=Zf(n),n*n*(3-2*n)),Yf={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function Jf(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Kf(n,t,e,i,s){if(!n||t<=0||t>=Yf[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,u=a?2304825:o?9747666:10389875;for(let h=0;h<l;h++){let d=h*2.399963+e*.92,f=.5+.5*Math.sin(d*6.2),x=.5+.5*Math.cos(d*2.86),y=.025+h%3*.076+f*.06,m=t-y;if(m<=0)continue;let p=Yf[n]*(h%3===1?.75:.87+.13*x)-y,v=xi(m/.24)*(1-xi((m/p-.28)/.72));if(v<.004)continue;let w=1-Math.exp(-m*1.56),_=d+m*(h%2?-.56:.66),b=.32+w*(.98+1.56*f)+m*.54,M=b*Math.cos(_),g=b*Math.sin(_);if(r){s(M,.4+m*(4+3*x),g,.32+.37*f,8642047,.58*v,d);continue}let S=h%3!==1,E=a?1.8+w*(S?3+3*x:1.5)+m*(S?1.6:.92):o?1.1+w*(2+x*3)-m*.66:.9+m*(1.25+x),T=m*(a?2.92:1.9)*(.77+.41*x),C=(.64+w*(1.15+1.39*f)+m*.64)*(a?1.19:1),N=h%4===2,P=N?c:a&&h%4===3?5464177:u,A=(N?.32:a?.68:.43)*v;s(M+T,E+Math.sin(_)*w*.63,g+T*.27,C,P,A,d+m*.31)}}var Gr=new Map;function Ey(n){let t=document.createElement("canvas"),e=64;t.width=t.height=e;let i=t.getContext("2d"),s=i.createImageData(e,e),r=s.data,o=(c,u)=>{let h=Math.imul(c+71,374761393)+Math.imul(u+13,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},a=(c,u,h)=>c+(u-c)*h,l=(c,u)=>{let h=Math.floor(c),d=Math.floor(u),f=xi(c-h),x=xi(u-d);return a(a(o(h,d),o(h+1,d),f),a(o(h,d+1),o(h+1,d+1),f),x)};for(let c=0;c<e;c++)for(let u=0;u<e;u++){let h=(u+.5)/e*2-1,d=(c+.5)/e*2-1,f=Math.hypot(h,d),x=.54*l(h*3,d*3)+.28*l(h*6,d*6)+.18*l(h*13,d*13),y=(1-xi((f-.15+.78*(x-.5))/.7))*(1-xi((f-.85)/.15)),m=.7+.54*x,p=47*xi((.12-d)*1.44)*xi(f*2.1)*x*1.8,v=(c*e+u)*4;r[v]=(n>>16)*m+p,r[v+1]=(n>>8&255)*m+p,r[v+2]=(n&255)*m+p,r[v+3]=255*y*(.57+x*.52)}return i.putImageData(s,0,0),t}function $f(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=Gr.get(s);a||(Gr.size>=16&&Gr.delete(Gr.keys().next().value),Gr.set(s,a=Ey(s))),n.save(),n.globalAlpha=Zf(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var jf=new B,qe=new B,ll=new B,cl=new B,Qc=new B,Qf=new B,Cy=new B(0,1,0),Ry=new B(1,0,0),td=new Ct,th=n=>Math.max(0,Math.min(1,n));function ed(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let u=1152;function h(f){f.applyMatrix4(e.matrixWorldInverse);let x=e.isPerspectiveCamera?-f.z:1;return x<=0||(f.applyMatrix4(e.projectionMatrix),Math.abs(f.z)>1)?0:(f.x=i*(1+f.x)*.5,f.y=s*(1-f.y)*.5,s*.5*e.projectionMatrix.elements[5]/x)}function d(f,x,y,m,p,v,w){n.beginPath(),n.moveTo(f,x),n.lineTo(y,m),n.strokeStyle=v,n.lineWidth=p,n.globalAlpha=th(w),n.stroke()}n.save(),n.lineCap="round";for(let f=0;f<c&&u;f++){let x=l.getY(f),y=l.getZ(f),m=l.getX(f);if(c>1152&&f%Math.ceil(c/960)&&x!==1)continue;ll.fromBufferAttribute(r,f);let p=h(jf.copy(ll));if(!p)continue;let v=Math.min(Math.max(i,s),m*p);if(v<.25)continue;let{x:w,y:_}=jf;if(x!==0&&x!==5&&(w<-v||w>i+v||_<-v||_>s+v))continue;u--;let b="#"+td.fromBufferAttribute(a,f).getHexString();if(n.globalCompositeOperation=x===4?"source-over":"lighter",x===0||x===5){if(qe.fromBufferAttribute(o,f).add(ll),!h(qe))continue;if(x===5&&n.fill){qf(n,w,_,qe.x,qe.y,v,b,y);continue}d(w,_,qe.x,qe.y,Math.max(1,v*1.5),b,y*.14),d(w,_,qe.x,qe.y,Math.max(.75,v*.58),b,y*.55),d(w,_,qe.x,qe.y,Math.max(.54,v*.18),"#fffcf5",y*.87)}else if(x===3){cl.fromBufferAttribute(o,f).normalize(),Qc.crossVectors(cl,Math.abs(cl.y)>.98?Ry:Cy).normalize(),Qf.crossVectors(cl,Qc),n.beginPath();let M=!0;for(let g=0;g<=32;g++){let S=g*Math.PI/16;if(qe.copy(ll).addScaledVector(Qc,.91*m*Math.cos(S)).addScaledVector(Qf,.91*m*Math.sin(S)),!h(qe)){M=!0;continue}M?n.moveTo(qe.x,qe.y):n.lineTo(qe.x,qe.y),M=!1}n.globalAlpha=th(y*.72),n.strokeStyle=b,n.lineWidth=Math.max(.65,v*.028),n.stroke()}else if(x===4&&n.drawImage)$f(n,w,_,v,td.getHex(),y,l.getW(f));else{let M=x===4,g=x===1,S=n.createRadialGradient(w,_,0,w,_,v);S.addColorStop(0,M?b:"#fffef2"),S.addColorStop(g?.14:.34,b+(M?"9a":g?"c0":"cb")),S.addColorStop(.64,b+(M?"43":"15")),S.addColorStop(1,b+"00"),n.globalAlpha=th(y),n.fillStyle=S,n.fillRect(w-v,_-v,2*v,2*v),g&&v>3&&(d(w-v*.73,_,w+v*.73,_,.7,b,y*.28),d(w-v*.22,_,w+v*.22,_,.8,"#ffffff",y*.69))}}n.restore()}function hl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new ja({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return Dy(document.createElement("canvas"))}function sd(n){return{...n,terrain:Math.min(76,n.terrain),frequency:15,dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function Py(n,t,e,i){function s(r,o,a,l,c,u,h){let d=Math.max(0,Math.ceil(c-.5)),f=Math.min(t,Math.ceil(u-.5));if(f<=d)return;let x=(o.x-r.x)/(o.y-r.y),y=(o.z-r.z)/(o.y-r.y),m=(l.x-a.x)/(l.y-a.y),p=(l.z-a.z)/(l.y-a.y);for(let v=d;v<f;v++){let w=v+.5-r.y,_=v+.5-a.y,b=r.x+w*x,M=a.x+_*m,g=r.z+w*y,S=a.z+_*p;if(M<b){let P=b,A=g;b=M,M=P,g=S,S=A}let E=Math.max(0,Math.ceil(b-.5)),T=Math.min(n,Math.ceil(M-.5));if(E>=T)continue;let C=(S-g)/(M-b),N=g+(E+.5-b)*C;for(let P=v*n+E,A=v*n+T;P<A;P++,N+=C)N<i[P]&&N>=-1&&N<=1&&(i[P]=N,e[P]=h)}}return function(o,a,l,c){if(o.y>a.y){let u=o;o=a,a=u}if(a.y>l.y){let u=l;l=a,a=u}if(o.y>a.y){let u=o;o=a,a=u}l.y<=0||o.y>=t||Math.max(o.x,a.x,l.x)<0||Math.min(o.x,a.x,l.x)>=n||(s(o,a,o,l,o.y,a.y,c),s(a,l,o,l,a.y,l.y,c))}}var Iy=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,nd=new Ct,Wi;function eh(n){if(n<=0)return 0;if(n>=1)return 255;if(!Wi){Wi=new Uint8Array(16385);for(let e=0;e<Wi.length;e++)Wi[e]=nd.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return Wi[t]===Wi[t+1]?Wi[t]:nd.setRGB(n,0,0).getHex()>>>16}function id(n,t){let e=eh(n.r)<<16|eh(n.g)<<8|eh(n.b),i=Math.round(t*255);return Iy?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function Ly(n,t,e,i,s,r,o,a,l=0,c){let u=Math.min(2048,Math.floor(e*i/350)),h=Math.min(e*.34,i*.58);for(let d=0;d<u;d++){let f=d*5,x=s[f]*i/256+s[f+1]*i/65536|0,y=(s[f+2]+s[f+3]-255)/255,m=r+h*y|0;if(m+6<0||m>=e)continue;let p=c?.(m,x,e,i,t[x*e+Math.max(0,m)]),v=1-Math.abs(y),w=s[f+4]/255,b=(.72+.28*Math.cos(l*(1+3*(p?.wind??.13))+d*1.61))*o*(1-.9*(p?.cover??0))*v*v*(1-.79*x/i)*(.17+.83*w*w);for(let M=Math.max(0,m),g=Math.min(e,m+1+w*5);M<g;M++){let S=x*e+M;t[S]!==2&&(n[S*4]+=b*a.r,n[S*4+1]+=b*a.g,n[S*4+2]+=b*a.b)}}}function Dy(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new te,i=new te,s=new te,r=new B,o=new B,a=new B,l=new B,c=new Ct,u=new Ct,h=new Ct,d=new Qt,f=new B(-.46,.82,.34).normalize(),x=[],y=new je,m=new Oe,p=1,v,w,_,b,M,g,S,E,T,C,N=!1;function P(I){return!I||v*w>21e5?(N=!1,null):(C??={vp:new te,color:new Uint32Array(v*w),water:new Float32Array(v*w),terrain:new Float32Array(v*w)},C)}function A(I,F,z,k,W){E!==W&&(N=!1),E=W,T=E.motion===!1?0:k,S??=Gf(),S.set(I,F,z,T,E,n.dataset.quality),f.fromArray(E.solar),f.y=Math.max(.12,f.y),f.normalize()}function D(I,F){C=null,N=!1,v=n.width=Math.max(1,Math.floor(I*p)),w=n.height=Math.max(1,Math.floor(F*p)),_=t.createImageData(v,w),M=new Uint32Array(_.data.buffer),b=new Float32Array(v*w),g=Py(v,w,M,b)}function O(I,F,z=!1){if(!_)return;I.updateMatrixWorld(),F.updateMatrixWorld(),e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),N&&!C.vp.equals(e)&&(N=!1),y.setFromProjectionMatrix(e);let k=[],W=[],q=[],Z=[];I.traverseVisible(J=>{if(J.isLineSegments&&q.push(J),!J.isMesh)return;let ct=J.geometry;J.userData.surface?k.push(J):ct.isInstancedBufferGeometry&&ct.attributes.style&&ct.attributes.origin?Z.push(ct):J.material.isShaderMaterial||W.push(J)});let H=k.find(J=>J.userData.surface==="water")?.material.uniforms;function K(J){let ct=J.geometry,Dt=J.material,dt=ct.attributes.position,Rt=ct.attributes.color;if(!dt||!dt.count||!Dt.visible)return;let At=J.userData.surface==="water",$=ct.attributes.paintRole,ht=$&&Dt.userData.appearance.value,ft=E?.dusk??ht?.x??0,bt=E?.night??ht?.y??0,vt=new B,qt=ct.index?.array,Bt=ct.drawRange.start,tt=Math.min(Bt+ct.drawRange.count,qt?.length??dt.count);ct.boundingSphere||ct.computeBoundingSphere();for(let wt=0,xt=J.isInstancedMesh?J.count:1;wt<xt;wt++){if(J.isInstancedMesh){if(J.getMatrixAt(wt,i),i.premultiply(J.matrixWorld),!y.intersectsSphere(m.copy(ct.boundingSphere).applyMatrix4(i)))continue}else i.copy(J.matrixWorld);d.getNormalMatrix(i);let V=S?.at(i.elements[12],i.elements[14]);$&&vt.setFromMatrixPosition(i).sub(F.position).normalize(),s.multiplyMatrices(e,i);for(let Zt=0;Zt<dt.count;Zt++){let zt=x[Zt]??=new B;zt.fromBufferAttribute(dt,Zt).applyMatrix4(s),zt.x=(1+zt.x)*v/2,zt.y=(1-zt.y)*w/2}J.instanceColor?J.getColorAt(wt,u):u.copy(Dt.color??H.sea.value);for(let Zt=Bt;Zt+2<tt;Zt+=3){let zt=qt?qt[Zt]:Zt,Vt=qt?qt[Zt+1]:Zt+1,ut=qt?qt[Zt+2]:Zt+2,Ft=x[zt],Lt=x[Vt],kt=x[ut];if(Math.max(Ft.z,Lt.z,kt.z)>1)continue;let U=Math.min(Ft.y,Lt.y,kt.y),R=Math.max(Ft.y,Lt.y,kt.y);if(R<=.5||U>=w||Math.ceil(U-.5)===Math.ceil(R-.5))continue;let Y=Math.min(Ft.x,Lt.x,kt.x),pt=Math.max(Ft.x,Lt.x,kt.x);if(pt<=.5||Y>=v||Math.ceil(Y-.5)===Math.ceil(pt-.5))continue;h.copy(u);let it=S&&J.userData.surface?S.at((dt.getX(zt)+dt.getX(Vt)+dt.getX(ut))/3,(dt.getZ(zt)+dt.getZ(Vt)+dt.getZ(ut))/3):V,_t=S?it?.cover??0:ht?.z??0,gt=it?.weather==="thunderstorm"?S.flash:0;if(At){let st=dt.getY(zt)>0||dt.getY(Vt)>0||dt.getY(ut)>0;if(h.multiplyScalar(H.tint.value*(st?1.65:1)*(1-.32*_t)),it?.weather==="aurora"){let yt=.5+.38*Math.sin((Ft.x+Lt.x+kt.x)/v*2.7+T*.12);h.g+=yt*.044,h.b+=yt*.032}gt&&h.lerp(H.haze.value,.34*gt);let rt=Math.min(1,Math.max(0,1-(Ft.y+Lt.y+kt.y)/(3*w)));h.lerp(H.haze.value,(.17+.17*_t)*rt**3)}else{if($){let st=$.getX(zt);st!==7&&h.fromBufferAttribute(Rt,zt),o.fromBufferAttribute(dt,zt),a.fromBufferAttribute(dt,Vt),l.fromBufferAttribute(dt,ut),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(d),r.dot(vt)>0&&r.negate();let rt=.46+.31*r.y,yt=Math.max(0,r.dot(f))*(1-.49*_t),G=.061*Math.pow(1+r.dot(vt),3),lt=1-bt*.65+gt*.42,ot=ft*(1-_t*.63);st!==7?(h.r=(h.r*(rt*.92+yt*(1+.56*ot))+G)*lt,h.g=(h.g*(rt+yt*(1-.32*ot))+G)*lt,h.b=(h.b*(rt*1.13+yt*(1-.71*ot))+G)*lt,st===6&&(h.r+=.094,h.g+=.049,h.b+=.04)):h.multiplyScalar(1-bt*.37)}else Rt&&Dt.vertexColors&&h.multiply(c.fromBufferAttribute(Rt,zt));if(!$&&!Dt.isMeshBasicMaterial)if(o.fromBufferAttribute(dt,zt),a.fromBufferAttribute(dt,Vt),l.fromBufferAttribute(dt,ut),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(d),E){let st=(.21+.4*Math.max(0,r.y))*(1-.8*bt)*(1-.23*_t)+gt*.48,rt=.56*E.palette[4]*Math.max(0,r.dot(f))*(1-.69*_t);h.r*=st*(.92-.19*bt)+rt*(1+.42*ft),h.g*=st+rt*(1-.32*ft),h.b*=st*(1.13+.38*bt)+rt*(1-.66*ft)}else h.multiplyScalar(.55+1.18*Math.max(0,r.dot(f)))}g(Ft,Lt,kt,id(h,At?H.alpha.value:Dt.opacity))}}}function et(J){if(!H?.windField||H.alpha.value<=0)return;let ct=r.copy(H.solar.value).transformDirection(F.matrixWorldInverse),Dt=E?.weather==="full-moon",dt=v*(Dt?Yc(E.solar,F):.5+Math.max(-.47,Math.min(.47,.285*ct.x/Math.max(.46,-ct.z)))),Rt=Dt?225:186*(1-.58*(E?.night??0))*(.21+.79*Zn.smoothstep(-ct.z,-.36,.65)),At=H.windField.value.image.data;S?.waves(_.data,J,v,w,e,At),Ly(_.data,J,v,w,At,dt,Rt,H.lightTint.value,T,S?.sample)}let at=P(z);if(at&&N)M.set(at.color),et(at.water),S?.prepare(at.terrain,v,w,e,F);else{if(H){let J=H.high.value,ct=H.haze.value;for(let Dt=0;Dt<64;Dt++)M.fill(id(h.copy(J).lerp(ct,Math.min(1,Dt/28)),1),Math.floor(Dt*w/64)*v,Math.floor((Dt+1)*w/64)*v)}else M.fill(0);b.fill(2);for(let J of k)J.userData.surface==="water"&&K(J);at?at.water.set(b):et(b);for(let J of k)J.userData.surface!=="water"&&K(J);at&&at.terrain.set(b),S?.prepare(b,v,w,e,F),b.fill(2);for(let J of W)K(J);if(at){for(let J=0;J<b.length;J++)(b[J]!==2||at.terrain[J]!==at.water[J])&&(at.water[J]=2);at.vp.copy(e),at.color.set(M),N=!0,et(at.water)}}t.putImageData(_,0,0),S?.draw(t,v,w),t.save();for(let J of q){let ct=J.geometry,Dt=ct.attributes.position,dt=ct.attributes.color;s.multiplyMatrices(e,J.matrixWorld),t.globalAlpha=J.material.opacity;for(let Rt=ct.drawRange.start,At=Math.min(Dt.count,Rt+ct.drawRange.count,Rt+8e3);Rt+1<At;Rt+=2)o.fromBufferAttribute(Dt,Rt).applyMatrix4(s),a.fromBufferAttribute(Dt,Rt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(t.strokeStyle=(dt?h.fromBufferAttribute(dt,Rt):J.material.color).getStyle(),t.beginPath(),t.moveTo((1+o.x)*v/2,(1-o.y)*w/2),t.lineTo((1+a.x)*v/2,(1-a.y)*w/2),t.stroke())}t.restore();for(let J of Z)ed(t,J,F,v,w)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(I){p=Math.min(I,1)},getPixelRatio(){return p},setSize:D,setClimate:A,get weatherCount(){return S?.count??0},render:O,forceContextLoss(){},dispose(){n.width=n.height=0,_=M=b=g=S=E=C=null,x.length=0}}}var Kn=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,frequency:20,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,frequency:30,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,frequency:45,farHz:15})});function rd(n){return Object.hasOwn(Kn,n)?Kn[n]:Kn.standard}function od(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:u,up:h,down:d}=t,f=u*o,x=[],y=[],m=[];for(let _ of n){let b=_.z*r,M=_.x-e.x,g=_.y-e.y,S=(M*c-g*l)*f,E=((M*l+g*c)*d-b*h)*f,T=Math.max(1,_.form?.length??1)*_.size*f,C=T*3+3;if(Math.abs(S)>i/2+C||Math.abs(E)>s/2+C)continue;let N=(_.selected?1e6:0)+T/(1+Math.abs(S)/i+Math.abs(E)/s),P={..._,px:S,py:E,worldY:b,lod:"far",extent:T,far:!0,rank:N};if(_.wreck){m.push(P);continue}x.push(P),_.form&&!_.symbol?.shadow&&(_.selected||T*2.8>=a.midPx)&&y.push(P)}y.sort((_,b)=>b.rank-_.rank);let p=0,v=0;for(let _ of y){if(p>=a.detail&&v>=a.medium)break;let b=_.form.kind==="city";if(p<a.detail&&(_.selected||_.extent*2.8>=a.nearPx)&&(!b||a.shadow===2))_.lod="near",p++;else if(v<a.medium&&(!b||a.shadow>0))_.lod="medium",v++;else continue;_.far=!1}let w=0;if(m.length){let _=new Set;m.sort((b,M)=>M.rank-b.rank);for(let b of m){let M=Math.floor(b.px/10)+":"+Math.floor(b.py/10);!b.selected&&(w>=a.wrecks||_.has(M))||(_.add(M),x.push(b),w++)}}return{visible:x,detailed:p,medium:v,wrecks:w,culled:n.length-x.length}}function ad(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,u)=>l[Math.round(u*(i-1)/(r||1))])})}function ld(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let u=n.keys().next().value;for(let h of n.get(u))h.dispose();n.delete(u)}return c}return{get:s,clear:i,get hits(){return e}}}var ul=il+1;function cd(n){let t=new Float32Array(4*ul),e=new Float32Array(4*ul);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=ol(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=Jn(o.weather),u=o.bearing*Math.PI/180,h=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,h],a*4),e.set([l,c,Math.sin(u),-Math.cos(u)],a*4)})}}var nh=`
uniform int zoneCount;
uniform vec4 zoneArea[${ul}],zoneSea[${ul}];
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
}`;var Ny=0;function hd(n,t,e,i,s){let r=t.uniforms,o=cd(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new mt},r.night={value:0};let a=new Gn(Cs(),128,128,pi);a.wrapS=a.wrapT=ri,a.minFilter=hn,a.magFilter=Ae,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let Z of["high","haze","lightTint","sea"])r[Z]={value:new Ct};r.solar={value:new B},r.cover={value:0},r.range={value:1},r.focus={value:new B};let l=new ve(new Sn(2,2),new Te({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));l.frustumCulled=!1,l.renderOrder=-100,n.add(l),n.fog=new Ks;let c=document.createElement("div");c.className="receiver-glass",c.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let u=document.createElement("div");u.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(u);let h=u.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),d=document.createElement("canvas");d.width=d.height=96;let f=d.getContext("2d"),x=f.createImageData(96,96);for(let Z=0;Z<x.data.length;Z+=4){let H=(Math.sin(Z*91.13)*43133.46%1+1)*127;x.data.set([H,H,H,255],Z)}f.putImageData(x,0,0);let y=document.createElement("div");y.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+d.toDataURL()+")",c.append(y),s.append(c);let m=y.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,w=new Ct(6648966),_=s.querySelector("canvas"),b="ama-rx-"+ ++Ny,M="http://www.w3.org/2000/svg",g=document.createElementNS(M,"svg");g.setAttribute("width","0"),g.setAttribute("height","0"),g.style.cssText="position:absolute;pointer-events:none",g.setAttribute("aria-hidden","true"),s.append(g);function S(Z,H,K){let et=document.createElementNS(M,H);for(let[at,J]of Object.entries(K))et.setAttribute(at,J);return Z.append(et),et}let E=S(g,"filter",{id:b,x:0,y:0,width:1,height:1}),T=S(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),C=S(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});S(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),S(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let N=S(E,"feOffset",{in:"signal",result:"lag"});S(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),S(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),S(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let P=0,A=0,D=0,O="";function I(){if(!_||!v||!D||O==="low"||document.hidden){P=0;return}let Z=++A;C.setAttribute("y",18+Z*31%62+"%"),T.setAttribute("dx",D*(O==="high"?7:4)*(Z%2?1:-1)),N.setAttribute("dx",D*(O==="high"?1.8:1)),_.style.filter="url(#"+b+")",P=setTimeout(()=>{_.style.filter="",P=setTimeout(I,3800+Z*1571%4200)},O==="high"?112:78)}function F(Z,H,K){O=K,D=Math.min(1,Math.max(0,Number(Z)||0)),c.hidden=!D,c.style.opacity=String(D);let et=!!(D&&H&&!document.hidden);if(v!==et){v=et;for(let at of[m,p,h])et?at.play():(at.pause(),at.currentTime=0)}m.playbackRate=O==="low"?.35:O==="high"?1.2:.85,et&&O!=="low"?P||(P=setTimeout(I,2600)):P&&(clearTimeout(P),P=0,_&&(_.style.filter=""))}let z=new Ct(12168663),k=new Ct(6837355);function W(Z,H,K,et=!0,at=!0,J="standard"){F(et,at,J),o(Z);let ct=zf(Z,H),{palette:Dt,cover:dt,fog:Rt,storm:At,snow:$,night:ht,dusk:ft,wind:bt,bearing:vt}=ct,qt=vt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Bt,tt)=>r[Bt].value.set(Dt[tt])),w.set(8556701).multiplyScalar(1-.89*ht-.26*ft),r.haze.value.lerp(w,dt*.86),r.high.value.lerp(w,dt*.55),r.solar.value.fromArray(ct.solar),r.cover.value=dt,r.night.value=ht,r.skyFlow.value.set(Math.sin(qt),-Math.cos(qt)).multiplyScalar(.008+bt*.087),r.focus.value.set(H.x,0,H.y),r.range.value=Math.max(K,1),n.fog.color.copy(r.haze.value),n.fog.density=(Rt?1.32:.25+dt*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(z,ft),i.groundColor.set(6452611).lerp(k,ft),ct.key=e.intensity=Dt[4]*(1-dt*.78),ct.fill=i.intensity=Dt[4]*($?1.29:At?.67:1.01),ct.motion=at,ct}function q(Z,H){r.flash.value=Z.motion?gi(H):0,r.stormLight.value=Z.flash=Z.weather==="thunderstorm"?r.flash.value:0,e.intensity=Z.key+.81*Z.flash,i.intensity=Z.fill+1.02*Z.flash,r.clock.value=H*.8}return{set:W,tick:q,dispose(){clearTimeout(P),g.remove(),_&&(_.style.filter=""),m.cancel(),p.cancel(),h.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function ud(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(c){let u=new Uint32Array(s),h=[],d=[],f=[];function x(y){if(!u[y]){let m=n[Math.floor(y/i)][y%i];h.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),d.push(e.r,e.g,e.b)),u[y]=h.length/3}f.push(u[y]-1)}return{vertex:x,finish:()=>({position:new Float32Array(h),colors:new Float32Array(d),indices:new r(f)})}}let a=o(!0),l=o(!1);for(let c=1;c<n.length;c++)for(let u=1;u<i;u++){let h=c*i+u,d=h-i-1,f=n[c-1][u-1].z<=0&&n[c][u].z<=0,x=f&&n[c-1][u].z<=0?l:a,y=f&&n[c][u-1].z<=0?l:a;x.vertex(d),x.vertex(h),x.vertex(d+1),y.vertex(d),y.vertex(h-1),y.vertex(h)}return[a.finish(),l.finish()]}var fd={type:"change"},sh={type:"start"},pd={type:"end"},fl=new Ri,dd=new rn,Uy=Math.cos(70*Zn.DEG2RAD),Pe=new B,tn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,dl=class extends Sr{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ui.ROTATE,MIDDLE:ui.DOLLY,RIGHT:ui.PAN},this.touches={ONE:fi.ROTATE,TWO:fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new ze,this._lastTargetPosition=new B,this._quat=new ze().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ms,this._sphericalDelta=new Ms,this._scale=1,this._panOffset=new B,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new B,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Oy.bind(this),this._onPointerDown=Fy.bind(this),this._onPointerUp=By.bind(this),this._onContextMenu=Xy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Gy.bind(this),this._onTouchStart=Hy.bind(this),this._onTouchMove=Wy.bind(this),this._onMouseDown=zy.bind(this),this._onMouseMove=ky.bind(this),this._interceptControlDown=qy.bind(this),this._interceptControlUp=Yy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=tn:i>Math.PI&&(i-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<Uy?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Fy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Oy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function By(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(sh)}function ky(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Vy(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pd))}function Gy(n){this.enabled!==!1&&this._handleKeyDown(n)}function Hy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fi.ROTATE:if(this.enableRotate===!1){this.state=fe.NONE;break}this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case fi.PAN:if(this.enablePan===!1){this.state=fe.NONE;break}this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(sh)}function Wy(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function Xy(n){this.enabled!==!1&&n.preventDefault()}function qy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Hr=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],Zy={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function pl(n,t){return Zy[t]?.[n]??"#8b989d"}var Wr=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Jy(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var nb=Float32Array.from({length:65536},(n,t)=>Jy(t));var rh=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],Ky=Hr[0];function md(){let n=[],t=[],e=new B,i=new ze;function s(d,f,x,y="hull"){n.push(...d,...f,...x),t.push(y)}function r(d,f,x,y,m){s(d,f,x,m),s(d,x,y,m)}function o(d,f="hull"){let x=d[0].length;for(let y=1;y<d.length;y++)for(let m=0;m<x;m++){let p=(m+1)%x;r(d[y-1][m],d[y-1][p],d[y][p],d[y][m],typeof f=="function"?f(m,y):f)}for(let y of[d[0],d.at(-1)])for(let m=2;m<x;m++)s(y[0],y[m-1],y[m],typeof f=="function"?f(0,0):f)}function a(d,f,x,y,m,p,v="steel",w=1){o([0,1].map(_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,M])=>[d+b*y*.5*(_?w:1),f+_*m,x+M*p*.5*(_?w:1)])),v)}function l(d,f,x,y="ink",m=4){e.set(...f).sub(new B(...d)).normalize(),i.setFromUnitVectors(new B(0,1,0),e),o([d,f].map(p=>Array.from({length:m},(v,w)=>{let _=(w+.5)*Math.PI*2/m;return new B(Math.cos(_)*x,0,Math.sin(_)*x).applyQuaternion(i).add(new B(...p)).toArray()})),y)}function c(d,f,x,y,m,p,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([w,_])=>Array.from({length:10},(b,M)=>{let g=M*Math.PI/5;return[d+y*_*Math.cos(g),f+m*_*Math.sin(g),x+w*p]})),v)}function u(d,f,x,y){a(d,f,x,.18*y,.13*y,1.4*y,"white"),a(d,f+.06*y,x-.14*y,1.4*y,.055*y,.28*y,"light"),a(d,f+.09*y,x+.55*y,.64*y,.06*y,.14*y,"mark"),a(d,f+.12*y,x-.27*y,.12*y,.035*y,.27*y,"ink")}function h(d=Ky){let f=new he,x=[],y=new Ct;for(let m of t){let p=rh.indexOf(m);y.set(p<0?m:d[p]);for(let v=0;v<3;v++)x.push(y.r,y.g,y.b)}return f.setAttribute("position",new $t(n,3)),f.setAttribute("color",new $t(x,3)),f.userData.roles=t,f.computeVertexNormals(),f.computeBoundingBox(),f}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:u,geometry:h}}var Ye=[-1,1];function qi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var _i=(n,t)=>n-(t-1)/2,gd={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function Yi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:u}=t,h=(_,b,M)=>[e+r*(a*_+o*M),i+b*r,s+r*(a*M-o*_)],d=(_,b,M,g,S,E,T,C=1)=>n.box(...h(_,b,M),r*(o?E:g),r*S,r*(o?g:E),T,C),f=(_,b,M,g,S=5)=>n.tube(h(..._),h(...b),r*M,g,S),x=Math.min(8,c),y=(_,b)=>_i(_,b)*Math.min(.242,.728/b),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){d(0,0,0,.95,.025,.85,"steel");for(let _ of Ye)d(.32*_,.024,0,.04,.013,.63,"white");d(0,.024,-.3,.65,.012,.046,"light");return}if(d(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){d(0,.11,0,.29,.16,.7,"steel");for(let _ of Ye)d(.12*_,.26,.12,.07,.08,1.28,"light");d(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let _=-1;_<=1;_++)f([_*.22,.08,-.16],[_*.22,.54,.16],.114,"steel");for(let _=-1;_<=1;_++)f([_*.22,.54,.16],[_*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(d(0,.1,0,.24,.32,.29,"steel"),f([0,.52,-.25],[0,.52,.17],.3,"light",8),f([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(f([0,.08,0],[0,.89,0],.08,"steel"),d(0,.54,0,1.05,.28,.15,"light",.88),d(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(d(0,.1,0,.51,.24,1.18,"white",1.17),d(0,.34,0,.43,.02,.93,"deck")):(d(0,.11,0,.94,.46,.68,"facet",.92),d(0,.57,0,.88,.065,.64,"light"),d(0,.636,0,.26,.014,.63,gd[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&d(0,.637,0,.62,.015,.23,gd[l]));return}if(!u&&c>8){d(0,.11,0,.94,.29,.78,"facet",.9),d(0,.4,0,.85,.035,.7,"ink");let _=Math.min(c,36),b=Math.ceil(Math.sqrt(_)),M=Math.ceil(_/b);for(let g=0;g<_;g++){let S=_i(g%b,b)*.79/b,E=_i(Math.floor(g/b),M)*.65/M,T=.53/b,C=.43/M;n.quad(h(S-T/2,.438,E-C/2),h(S+T/2,.438,E-C/2),h(S+T/2,.438,E+C/2),h(S-T/2,.438,E+C/2),"light")}return}if(["inertial","radar","computer"].includes(l)){d(0,.11,0,.92,.27,.68,"steel",.94);let _=Math.min(8,x),b=Math.min(4,_);for(let M=0;M<_;M++){let g=_i(M%b,b)*.81/b,S=.36+.15*Math.floor(M/b);f([g,S,-.4],[g,S+.24,.45],.072,"light",4),f([g,S+.24,.45],[g,S+.27,.55],.074,l==="radar"?"ink":l==="computer"?"steel":"facet",4)}return}if(l==="underwater"){d(0,.11,0,.9,.15,.59,"steel");let _=Math.min(x,4);for(let b=0;b<x;b++){let M=_i(b%_,_)*.78/_,g=.29+.19*Math.floor(b/_);f([M,g,-.5],[M,g,.49],.096,"light",6),f([M,g,.49],[M,g,.54],.075,"ink",6)}return}let v=(_,b,M)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([g,S])=>h(g*b,_,S*M)),w=m?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(w,.4,.3)],(_,b)=>b?_===4?"ink":b===2?"hull":"facet":"light"),d(0,w+.002,-.12,.48,.015,.062,"facet"),u){d(0,w+.025,.14,.78,.11,.46,"steel");for(let _ of Ye)f([.2*_,w,.18],[.2*_,w+.24,.9],.06,"ink");return}for(let _=0;_<x;_++){let b=y(_,x),M=m?.31:.2,g=Math.min(.054,.24/x),S=p?1.42:m?1.19:.96,E=T=>[b,M+T*(m?.3:.094),.2+(S-.2)*T];f(E(0),E(.31),g*1.24,"steel"),f(E(.3),E(1),g,p?"light":m?"facet":"ink",6),f(E(.83),E(.93),g*1.21,p?"glass":"white",5)}}var Xi=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],$y={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},jy={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function Qy(n,t,e,i){let{hull:s,size:r}=t,o=s==="armored",a=s==="auxiliary",l=s==="carrier",c=$y[s],u=Xi.map((h,d)=>{let f=e*c[d]*(d===2?1+(r-3)*.04:1),x=l||a?0:d===0?.13:d===1?.055:0;return[[-f,i+x,h],[f,i+x,h],[f*.97,i-.1,h],[f*.85,.092,h],[f*.73,.015,h],[f*.5,-.15,h*.96],[-f*.5,-.15,h*.96],[-f*.73,.015,h],[-f*.85,.092,h],[-f*.97,i-.1,h]]});n.skin(u,(h,d)=>d?h===0?"deck":h===1||h===9?"hull":h===3||h===7?"ink":h===2||h===8?o?"steel":"facet":"steel":"facet");for(let h=0;h<u.length-1;h++)for(let d of[0,1]){let[f,x,y]=u[h][d],[m,p,v]=u[h+1][d];n.quad([f,x+.005,y],[m,p+.005,v],[m*.955,p+.005,v],[f*.955,x+.005,y],"hull");let w=d?1:-1,_=(b,M,g)=>[b*(.85-.12*g)+w*.003,.092-.077*g,M];n.quad(_(f,y,.02),_(m,v,.02),_(m,v,.24),_(f,y,.24),"facet")}if(!l)for(let h of[2,3,5,6,7]){let[d,f,x]=u[h][1],y=d*.92;n.quad([-y,f+.004,x],[y,f+.004,x],[y,f+.004,x+.012],[-y,f+.004,x+.012],"facet")}for(let h of Ye){let d=h>0?1:0,f=(y,m)=>{let p=y+.056*m;return[(u[2][d][0]*(1-p)+u[3][d][0]*p)*(.85+.12*m)+h*.009,.092+(i-.192)*m,Xi[2]+p*(Xi[3]-Xi[2])]};if(t.domain!=="land")for(let[y,m]of[[.037,.146],[.191,.235]])n.quad(f(y,.05),f(m,.05),f(m,.98),f(y,.98),"mark");let x=(y,m)=>[(u[7][d][0]*(1-y)+u[8][d][0]*y)*(1-.03*m)+h*.004,i-.1*m,Xi[7]+y*(Xi[8]-Xi[7])];for(let y of[.13,.32,.51,.7])n.quad(x(y,.28),x(y+.064,.28),x(y+.064,.64),x(y,.64),"steel");if(o){let y=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([m,p])=>[[p,.12],[p+.073,.19],[p+.078,i-.14],[p,i-.11]].map(([v,w])=>[v*e*h,w,m]));n.skin(y,(m,p)=>m===2?"light":p===2?"steel":"facet")}}}function t1(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ye)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ye){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function e1(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",u=s==="combat",h=o?.793:0,d=o?-.23:-.32,f=o?.45:l?1.08:a?.63:c?1:.79,x=o?.99:1,y=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(b,M,g,S,E,T=1)=>n.box(h,e+b*y,d,f*M,S*y,x*g,E,T);n.box(h,e,0,f*1.26,.19,1.45,"facet",.91),n.box(h,e+.18,0,f*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let b=-1;b<=1;b++)n.box(h+b*.294*f,e+.92*y,d,.225*f,.039*y,.628,"glass");for(let b of Ye)n.box(h+b*.504*f,e+.92*y,d-.108,.018,.036*y,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let b of Ye)n.tube([h+b*.32,e+.43,d-.29],[h+b*.32,e+.93,d-.19],.034,"steel"),n.box(h+b*.37,e+.55,d-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*y,v=p+(a?.8:.43+r*.046),w=u?.25:.06;if(n.tube([h,p,d],[h,v,d+w],.038,"ink"),!l){for(let b of Ye)n.tube([h+f*b*.28,p-.08,d+.065],[h,v-.12,d+w-.02],.018,"light");n.box(h,v-.12,d+w-.02,a?1.22:.76,.041,.061,"steel"),n.box(h,v-.081,d+w-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(h,v+.15,d+.05,.3,.17,.289,"white"),n.box(h,v-.4,d,.91,.06,.14,"light")):n.box(h,v+.05,d+w,.05,.11,.055,"light")}if(l)for(let b of Ye){let M=[i*b*.62,e+.95,1];n.tube([.28*b,e,.34],M,.059,"hull"),n.tube([.28*b,e+.53,.34],M,.018,"ink"),n.tube(M,[M[0],e+.49,1],.015,"steel"),n.box(.28*b,e,.34,.15,.58,.22,"steel")}else{let b=(c||r===5&&!o)&&!a?2:1;for(let M=0;M<b;M++){let g=b===1?.36:.174+.354*M,S=o?.14:b===1?.2:.166;n.tube([h,e+.18,g],[h,e+.67,g+.079],S,"hull",7),n.tube([h,e+.54,g+.056],[h,e+.621,g+.071],S+.009,"facet",7),n.tube([h,e+.65,g+.079],[h,e+.758,g+.093],S+.017,"ink",7)}}qi(t.bridge,4).forEach((b,M)=>{let g=M%2?1:-1;Yi(n,b,h+g*f*.487,e+.235,.094+Math.floor(M/2)*.36,o?.205:.306,g,0)})}function n1(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,u,h,d,f]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let x=t[c].filter(b=>!o||!["parking-stand","preparation-area","runway"].includes(b.kind)),y=c==="mid"||c==="mid2",m=c==="tail",p=qi(x,y?4:6),v=p.length,w=y?Math.min(2,v):m?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let _=Math.ceil(v/w);p.forEach((b,M)=>{let g=Math.floor(M/w),S=Math.min(v-g*w,w),E=M%w,T=y||m||o||a?0:.25*g,C=_===1?(d+h)*.5:d-g*(d-h)/(_-1),N=m?e*1.29:y?e*1.58:s==="recon"&&u<0?e*1.025:1.54*e,P=Math.min(f*(s==="combat"?.84:1),N/w,_===1?1:(d-h)/(_-1)*1.07),A=_i(E,S)*P*(o?1.26:1.07),D=u*C;T&&n.box(A,i,D,.8*P,T,.61*P,"facet",.9),Yi(n,b,A,i+T,D,P,0,u)})}let l=qi(t.beam,10);for(let[c,u]of l.entries()){let h=c%2?1:-1,d=Math.ceil((l.length-c%2)/2),f=_i(Math.floor(c/2),d)*Math.min(.79,3.16/Math.max(1,d-1)),x=h*(o?1.11:e*(s==="recon"?.8:.94)),y=o?.345:a?.235:.354;n.box(x,i-.16,f,.39,.16,.487,"facet",1.06),n.box(x,i-.061,f,.421,.06,.51,"hull"),Yi(n,u,x,i,f,y,h,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let u=o?-.53+.78*(c%2):c%2?-.37:.37,h=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(u,i,h,.44,.01,.48,"shadow");let d=i+(o?.018:.2),f=o?.37:.235;n.box(u,d,h,.18*f,.13*f,1.4*f,"hull"),n.box(u,d+.06*f,h-.14*f,1.4*f,.055*f,.28*f,"light"),n.box(u,d+.09*f,h+.55*f,.64*f,.06*f,.14*f,"facet"),n.box(u,d+.12*f,h-.27*f,.12*f,.035*f,.27*f,"ink")}}function i1(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let u=Math.PI*c/6;return[Math.cos(u)*e*a,i+Math.sin(u)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ye){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ye)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=qi(o,3);l.forEach((c,u)=>Yi(n,c,_i(u,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])qi(o,4).forEach((c,u)=>Yi(n,c,u%2?.47:-.47,-.33,a+(u>=2?.44:0),.3,u%2?1:-1,0));qi(t.bridge,2).forEach((o,a)=>Yi(n,o,0,i+e,a*.44,.39))}function xd(n,t){if(!t)return;if(t.domain==="air"){i1(n,t);return}let e=t.domain==="submarine",i=t.domain==="land",s=jy[t.hull]*(.855+.042*t.size)*(e?.66:1),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(e){r=.215,n.spindle(0,-.035,0,s,.39,4,"steel"),n.box(0,r-.1,0,s*1.42,.106,6.2,"facet",.88),n.box(0,r,0,s*1.31,.014,6.09,"hull");for(let o of Ye){let a=(l,c)=>{let u=l+.032*c,h=c*.094,d=1+.32*(u+1.44)/1.76;return[o*((d-Math.tan(Math.PI/10)*Math.abs(h)/.39)*s+.004),-.035+h,u]};for(let[l,c]of[[-2.19,-2.03],[-1.96,-1.9]])for(let u of Ye)n.quad(a(l,0),a(c,0),a(c,u),a(l,u),"mark")}t.hull!=="carrier"&&(n.box(0,r,0,.48,.57,1.11,"facet",.65),n.box(0,r+.57,0,.35,.12,.75,"hull"),n.tube([0,r+.64,0],[0,r+1.09,0],.046),n.box(0,r+1.062,-.045,.097,.077,.182,"light"),qi(t.bridge,2).forEach((o,a)=>Yi(n,o,0,r+.69,a?.25:-.25,.203)));for(let o of Ye)n.tri([0,0,2.8],[o*.88,0,3.69],[0,0,3.53],"facet")}else if(Qy(n,t,s,r),i){for(let o of Ye)for(let a of[-1.73,1.73])if(n.box(s*o,-.22,a,.38,.49,2.91,"ink",.83),n.box(s*o,.24,a,.43,.086,2.57,"steel"),a<0){let l=(c,u)=>[o*(s+.192-.0323*u),-.22+.49*u,a+c+.076*u];for(let[c,u]of[[-1.09,-.94],[-.88,-.82]])n.quad(l(c,.24),l(u,.24),l(u,.88),l(c,.88),"mark")}}t.hull==="carrier"&&(r=t1(n,r,t)),(!e||t.hull==="carrier")&&e1(n,t,r,s),n1(n,t,s,r)}var ml=[-1,1];function _d(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:u,defense:h,stores:d,pods:f,bay:x}=t,y=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",w=Math.min(16,t.engines),_=l?2.55+(c-4)*.048:p?.94:(v?1.43:1.67)+c*.044,b=l?.32:p?.265:.184+.014*c;function M(C,N,P,A){o(P.map(([D,O,I,F=0])=>[[C-O,N+F,D],[C-O*.56,N+F+I,D],[C+O*.56,N+F+I,D],[C+O,N+F,D],[C+O*.64,N+F-I,D],[C-O*.64,N+F-I,D]]),A)}let g=(C,N)=>N?C<=2?"hull":C===4?"steel":"facet":"steel";l?M(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],g):p?M(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],g):M(0,0,[[-1.38,.026,.038],[-1.06,b*.78,.14],[-.62,b,.2],[.06,b,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],g),y?(M(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):M(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(N,P)=>P?N<=2?"glass":"steel":"ink");let S=l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function E(C){let N=Math.max(1,S.findIndex(O=>O[0]>=C)),P=S[N-1],A=S[N],D=(C-P[0])/(A[0]-P[0]);return P.map((O,I)=>O+(A[I]-O)*D)}for(let C of ml){let N=function([I,F,z,k,W]){let q=C*_*I,Z=z-F;return[[q,k,F],[q,k+W*.75,F+Z*.115],[q,k+W,F+Z*.43],[q,k+W*.37,z-Z*.17],[q,k,z],[q,k-W*.72,F+Z*.55],[q,k-W*.49,F+Z*.12]]},P=p?.96:l?.958:v?.9:.88,A=P-(p?.075:l?.041:.047),D=[...S,E(A),...p?[E(P)]:[]].sort((I,F)=>I[0]-F[0]),O=D.map(N);if(o(O,(I,F)=>{if(!F)return"steel";let z=D[F][0];return z>A&&z<=P?"mark":z>P&&I===0?"light":["light","hull","hull","facet","facet","steel","steel"][I]}),!p)for(let I=1;I<O.length;I++){if(D[I-1][0]<(l?.42:.41)||D[I][0]>A)continue;let F=(W,q)=>{let Z=W[3],H=W[4];return[Z[0],Z[1]+.002+q*(H[1]-Z[1]),Z[2]+q*(H[2]-Z[2])]},z=O[I-1],k=O[I];i(F(z,0),F(k,0),F(k,.055),F(z,.055),"steel")}if(!l){let I=p?.39:v?.59:.705;i([0,.1,.73],[C*I,.148,1.04],[C*I,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[C*I,.149,1.04],[C*I*.56,.169,1.003],"facet")}if(m){let I=C*.51;M(I,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],F=>F===1?"hull":"steel"),r([I,-.39,-.52],[I*.72,-.01,-.34],.03,"steel"),r([I,-.39,.23],[I*.74,0,.13],.03,"steel")}}if(!l){let C=p?1.69:1.31,N=p?.19:.077,P=v?.11:.014;for(let A of v?ml:[1]){let D=(z,k)=>[A*(P+z*(v?.36:0)),N+z,k],I=D(.421,C-.61+.322468085106383),F=D(.421,C+.028-.421*.078/.47);i(D(0,C-.61),I,F,D(0,C+.028),"hull"),i(I,D(.47,C-.25),D(.47,C-.05),F,"mark")}}for(let C=0;C<w;C++){let N=Math.floor(w/2),P=w%2===1&&C===w-1,A=P?0:(l?.18:.246)+(C>>1)*(l?.51:.37)/Math.max(1,N-1),[,D,,O,I]=E(A),F=(C%2?-1:1)*A*_,z=l?Math.min(.118,.745/Math.max(1,N)):P?.145:.122,k=P?l?.08:p?-.08:-1.32:D-.12,W=P&&l?.221:P&&p?.301:P?0:l?O+I+z*.42:O+.022,q=z*(l?5.6:3.95);M(F,W,[[k,z*.84,z*.83],[k+.045,z,z],[k+q*.62,z,z*.88],[k+q,z*.67,z*.59]],(Z,H)=>H?H===1?"light":Z===1?"facet":Z<3?"steel":"ink":"ink"),M(F,W,[[k-.009,z*.57,z*.56],[k-.004,z*.57,z*.56]],"ink"),s(F,W-z*.22,k+q,z*.72,z*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let C=0;C<4;C++){let N=C*Math.PI/2+.33,P=(A,D)=>[Math.cos(N)*A-Math.sin(N)*D,.555,-.1+Math.sin(N)*A+Math.cos(N)*D];i(P(0,-.056),P(1.39,-.04),P(1.39,.045),P(0,.056),"steel"),i(P(1.39,-.04),P(1.55,-.04),P(1.55,.045),P(1.39,.045),"mark")}}for(let[C,N]of u.entries()){let P=C===0&&u.length%2===1,A=C-u.length%2,D=P?0:(l?.285:.42)+Math.floor(A/2)*(l?.165:.119),O=(A%2?-1:1)*D*_,[,I,,F,z]=E(D),k=P?l?-1.31:p?-1.18:-1.38:I,W=P?-.066:F-z*.4;s(O,W-.04,k-.045,.14,.082,.254,"steel",.82);for(let q=0;q<N;q++){let Z=O+(q-(N-1)*.5)*.033;r([Z,W,k-.126],[Z,W,k-.365],.016,"steel"),r([Z,W,k-.33],[Z,W,k-.373],.019,"light")}}for(let[C,N]of h.entries()){let P=C===0,A=P?0:C%2?1:-1,D=A*b*.97,O=P?p?.305:.183:.058,I=P?l?.31:.25:-.32+Math.floor((C-1)/2)*.285;s(D,O-.066,I,.158,.14,.16,"facet",.74),s(D,O+.07,I,.095,.015,.09,"light");for(let F=0;F<N;F++){let z=(F-(N-1)*.5)*.033,k=[D+(P?z:0),O+.033,I+(P?0:z)],W=[D+A*.325+(P?z:0),O+.127,I+(P?.36:.156)+(P?0:z)];r(k,W,.016,"steel"),r(k.map((q,Z)=>q*.12+W[Z]*.88),W,.019,"light")}}if(x){let C=l?.226:.146,N=l?-.226:p?-.341:-.243;s(0,N,-.114,C*2,.124,1.154,"ink");for(let P of ml){s(P*C,N-.005,-.114,.05,.099,1.166,"steel");let A=P*(x==="closed"?.006:C*.76),D=N-(x==="closed"?.009:C*1.04);i([P*C,N,-.691],[A,D,-.691],[A,D,.462],[P*C,N,.462],x==="closed"?"facet":"hull"),x==="open"&&s(P*C*.78,N-.013,-.106,.016,.012,.876,"tip")}}let T=[...d,...f];for(let C=0;C<T.length;C++){let N=T[C],P=!x&&T.length%2===1&&C===0,A=C-(x?0:T.length%2),D=A%2?-1:1,O=P?0:(l?.233:.281)+Math.floor(A/2)*.139,I=O*_*D,[,F,z,k]=E(O),W=P?-.126:F+(z-F)*.42,q=P?p?-.52:-.366:k-(p?.244:.223),Z=N==="torpedo"?.485:N==="tank"?.383:N==="pod"?.251:.285;if(r([I,k,W],[I,q,W],.027,"steel"),M(I,q,[[W-Z,.019,.019],[W-Z*.67,.067,.067],[W+Z*.61,.06,.06],[W+Z,.03,.03]],(H,K)=>K===1&&N==="pod"?"glass":K===1&&H===1?"tip":N==="tank"?"hull":N==="pod"?"steel":"facet"),N!=="pod"&&N!=="tank")for(let H of ml)e([I,q,W+Z],[I+H*.109,q,W+Z],[I,q,W+Z*.44],"steel")}}function yd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,quad:r,tri:o}=n,{type:a,rank:l,sections:[c,u,h,d,f,x]}=t,y=[-1,1];function m(b,M,g){for(let S of y)for(let E of[-.41,.29,.59])i([b+S*.23,.135,M+E],[b+S*.4,.135,M+E],.143,"ink",6);e(b,.17,M,.72,.18,1.54,"steel"),e(b,.32,M-.44,.71,.41,.55,"hull",.87),e(b,.49,M-.45,.72,.137,.54,"ink",.89),e(b,.625,M-.45,.68,.062,.51,"hull"),e(b-.148,.687,M-.45,.092,.012,.47,"mark");for(let S of y)e(b+.25*S,.33,M-.72,.105,.08,.024,"glass");if(g==="supply"){e(b,.33,M+.29,.69,.44,.92,"deck",.82);for(let S of y)e(b,.34,M+.28+.28*S,.71,.46,.075,"steel",.85)}else if(g==="command"||g==="signal")e(b,.33,M+.29,.68,.39,.87,"facet"),e(b,.7,M+.29,.71,.056,.87,"light"),e(b,.75,M+.29,.15,.24,.15,"ink"),i([b-.25,.56,M+.42],[b-.25,1.56,M+.52],.018,"steel"),i([b-.25,1.54,M+.52],[b-.25,1.59,M+.52],.032,"tip"),e(b,1,M+.29,.8,.17,.11,"facet",.87),g==="signal"&&i([b,1.06,M+.29],[b,1.25,M+.24],.41,"light",8);else if(g==="medic")e(b,.32,M+.23,.75,.54,1,"white",.95),e(b,.861,M+.23,.18,.017,.59,"tip"),e(b,.862,M+.23,.55,.017,.18,"tip");else if(g==="drone"){e(b,.35,M+.28,.71,.11,.9,"steel");for(let S of y)for(let E of y)i([b,1.33,M+.25],[b+S*.45,1.37,M+.25+E*.36],.04,"hull"),e(b+S*.45,1.4,M+.25+E*.36,.48,.02,.054,"ink");e(b,1.3,M+.25,.34,.18,.46,"light",.55)}else{let S=g==="sam";e(b,.32,M+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let T=[b+E*.209,.57,M+.64],C=[b+E*.209,S?1.54:1.02,M-(S?.015:.37)];i(T,C,.137,"hull",4),i(C,[C[0],C[1]+.06,C[2]-.06],.119,E?"steel":"light",4)}}}function p(b,M,g){let S=g==="heavy"?1.33:g==="cruiser"?.88:1,E=g==="spg",T=S*.5;for(let A of y){s([.65,1.08].map(D=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([O,I])=>[b+D*A*T,I,M+O])),D=>D===4?"facet":"ink");for(let D=-1;D<=1;D++)e(b+A*T*.88,.245,M+.51*D,T*.49,.19,.49,D?"steel":"facet",.88);e(b+A*T*1.117,.26,M,.013,.116,.209,"mark")}e(b,.21,M,T*2,.325,1.71,"facet",.84),e(b,.48,M,T*1.76,.079,1.61,"hull",.95);for(let A of y)e(b+A*T*.65,.49,M-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(b,.56,M+.46+.09*A,T*.94,.014,.059,"ink");let C=E?.26:-.065;e(b,.55,M+C,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,D])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([O,I])=>[b+O*T*D*.89,A,M+C+I*D*(E?.57:.49)])),(A,D)=>D===2?"light":A===0?"steel":"hull"),e(b+.095,.92,M+C,.29,.1,.23,"steel",.87),e(b+.095,1.02,M+C,.24,.025,.14,"facet");let N=E?-1.67:-1.46,P=E?1.38:.9;i([b,.74,M+C-.24],[b,P,M+N],.065,"steel",6),i([b,P-(E?.07:.016),M+N+.13],[b,P,M+N],.092,"ink",6),i([b,P,M+N],[b,P+.004,M+N-.038],.079,"shadow",6),e(b-T*.42,.892,M+C+.05,.087,.043,.34,"mark",.96)}function v(b,M,g){for(let S of y)i([b+.23*S,.17,M],[b+.44*S,.17,M],.189,"ink",7),i([b,.32,M],[b+S*.54,.04,M+.78],.074,"steel");if(e(b,.27,M,.62,.15,.56,"facet",.85),e(b,.41,M-.12,.74,.42,.095,"hull",.65),g)for(let S of y)i([b+S*.16,.44,M],[b+S*.16,1.29,M-.74],.064,"mark");else i([b,.47,M],[b,.86,M-1.13],.078,"ink",6)}function w(b,M,g){for(let S=-1;S<=1;S++){let E=b+S*.32,T=M+Math.abs(S)*.21;for(let C of y)i([E+C*.075,.01,T+.06*C],[E+C*.043,.29,T],.055,"ink");e(E,.27,T,.21,.31,.168,"hull",.83),e(E,.52,T,.235,.055,.2,"mark"),e(E,.56,T,.148,.15,.15,"ink"),e(E,.66,T,.193,.1,.208,"steel",.7),i([E+.109,.371,T+.15],[E+.11,.51,T-.427],.027,"steel"),(g==="mountain"||g==="assault")&&e(E,.32,T+.13,.204,.32,.118,"deck"),g==="marine"&&e(E,.56,T,.208,.06,.165,"light"),g==="sof"&&e(E,.6,T-.072,.142,.052,.04,"glass")}}function _(b,M){if(["tank","heavy","cruiser","spg"].includes(a))p(b,M,a);else if(["at","artillery"].includes(a))v(b,M,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(a))m(b,M,{motor:"supply",transport:"supply",shortDrone:"drone"}[a]??a);else if(a==="cavalry")for(let g of y){e(b+g*.31,.28,M,.31,.33,.82,"deck"),e(b+g*.31,.57,M-.32,.205,.35,.31,"steel"),e(b+g*.31,.61,M,.23,.42,.26,"hull");for(let S of y)e(b+g*.31,0,M+S*.26,.166,.32,.088,"ink")}else w(b,M,a)}if(c)for(let b=0;b<l;b++)_([0,-1.46,1.46][b],b?-.96:-1.82);u&&v(-2.29,.94,!1),f&&m(0,.38,"command"),h&&m(-1.02,1.92,"ssm"),d&&m(1.82,1.22,"sam"),x&&m(.38,2.28,"supply")}var vd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],s1=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Md(n,t,e=0){let i=Hr[e].map(Wr);if(n==="army")for(let s=0;s<3;s++)i[s]=Wr(vd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=Wr(n==="army"&&s<3?vd[1][s]:Hr[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*s1[s]))}return i[7]=Wr(pl(e,t)),i}var Sd=n=>pl(0,n)??"#8b989d",r1={navy:xd,air:_d,army:yd};function bd(n){let t=md(),e=r1[n.branch];if(!e)return;e(t,n);let i=Md(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(rh.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new $s(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function oh(n,t=!1){let e=new Di({vertexColors:!0,flatShading:!0,side:ye,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}function wd(n,t={}){if(t?.plan&&!n.startsWith("star")&&!["port","airport","city"].includes(n)){let M=bd(t.plan);if(M)return M}let e=[],i=[],s=new Ct,r=new B,o=new ze,a=2237750,l=5462119,c=9736596,u=9139044,h=16760692,d=1646122;function f(M,g,S,E){e.push(...M,...g,...S),s.set(E),E===h&&s.multiplyScalar(3.5);for(let T=0;T<3;T++)i.push(s.r,s.g,s.b)}function x(M,g,S,E,T){f(M,g,S,T),f(M,S,E,T)}function y(M,g){let S=M[0].length;for(let E=1;E<M.length;E++)for(let T=0;T<S;T++){let C=(T+1)%S;x(M[E-1][T],M[E-1][C],M[E][C],M[E][T],typeof g=="function"?g(T,E):g)}for(let E of[M[0],M.at(-1)])for(let T=2;T<S;T++)f(E[0],E[T-1],E[T],typeof g=="function"?g(0,0):g)}function m(M,g,S,E,T,C,N=l,P=1){y([0,1].map(A=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D,O])=>[M+D*E*.5*(A?P:1),g+A*T,S+O*C*.5*(A?P:1)])),N)}function p(M,g,S,E=a,T=4){r.set(...g).sub(new B(...M)).normalize(),o.setFromUnitVectors(new B(0,1,0),r),y([M,g].map(C=>Array.from({length:T},(N,P)=>{let A=(P+.5)*Math.PI*2/T;return new B(Math.cos(A)*S,0,Math.sin(A)*S).applyQuaternion(o).add(new B(...C)).toArray()})),E)}function v(M,g,S,E,T,C,N){y([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([P,A])=>Array.from({length:10},(D,O)=>{let I=O*Math.PI/5;return[M+E*A*Math.cos(I),g+T*A*Math.sin(I),S+P*C]})),N)}function w(M,g,S,E){m(M,g,S,.18*E,.13*E,1.4*E,l),m(M,g+.06,S-.14*E,1.4*E,.055*E,.28*E,c),m(M,g+.09*E,S+.55*E,.64*E,.06*E,.14*E,l)}function _(M,g,S,E,T,C,N=0){C===1&&g>.24&&m(M,.23,S,.38,g-.23,.16,a),m(M,g,S,.45*C,.095*C,.18*C,a),m(M,g+.086*C,S,.44*C,.187*C,.19*C,l,.79),m(M,g+.27*C,S,.33*C,.016*C,.14*C,c);for(let P=0;P<T;P++){let A=(P-(T-1)/2)*.085*C;p([M+(N?0:A),g+.176*C,S+(N?A*.47:0)],[M+(N?N*.48*C:A),g+.31*C,S+(N?A*.47:.405*C*E)],.028*C,d)}}if(n==="skyship"){v(0,.62,0,.74,.73,1.4,M=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][M]);for(let M of[-1,1])f([0,.62,.83],[0,.62+M*1.04,1.36],[0,.62,1.29],l),f([0,.62,.83],[M*1.06,.62,1.36],[0,.62,1.29],c),v(M*.65,.18,.45,.134,.114,.35,l),p([M*.65,.18,.77],[M*.65,.18,.86],.18,a,6);for(let M of[-.43,.43])for(let g of[-1,1])p([g*.17,-.2,M],[g*.49,.17,M],.023,c);for(let M of[-.36,.36])for(let g=0;g<10;g++){let S=E=>[.745*Math.cos(E*Math.PI/5),.62+.736*Math.sin(E*Math.PI/5),M];p(S(g),S(g+1),.013,l)}m(0,-.29,0,.43,.28,1.32,l,.78),m(0,-.18,0,.45,.04,1.22,h);for(let[M,g]of[[t.fore,-1],[t.aft,1]])M?.forEach((S,E)=>_(0,-.42,g*(.26+E*.17),g,S,.48))}else if(["wing","rotor"].includes(n)){let M=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;v(0,0,0,.195,.19,1.36,l),v(0,.16,-.48,.123,.096,.38,a);for(let S of[-1,1])x([0,0,-.58],[M*S,.095,-.2],[M*S,.1,.07],[0,0,.13],c),x([0,.09,.75],[S*.64,.14,1.02],[S*.64,.14,1.2],[0,.09,1.14],l),t.water==="float"&&(v(S*.45,-.44,-.14,.083,.105,.83,l),p([S*.45,-.4,0],[S*.45,.01,0],.042));f([0,.04,.65],[0,.56,1.23],[0,.03,1.3],a),t.water==="boat"&&v(0,-.19,0,.21,.14,1.28,a);let g=t.engines||1;for(let S=0;S<g;S++){let E=(S-(g-1)/2)*M*1.54/Math.max(g,2),T=E===0?-1.12:-.41;p([E,0,T-.24],[E,0,T+.22],.146,l,7),p([E,0,T-.26],[E,0,T-.23],.136,d,7)}if(n==="rotor"){p([0,.1,0],[0,.52,0],.044);for(let S of[-1,1])p([-1.18,.52,S*1.18],[1.18,.52,-S*1.18],.04,d)}t.stores?.forEach((S,E)=>{let T=t.stores.length===1?0:(E%2?1:-1)*(.43+.26*Math.floor(E/2));p([T,0,-.1],[T,-.31,-.1],.035),v(T,-.34,-.13,.09,.088,S==="torpedo"?.85:S==="tank"?.63:.4,S==="tank"?c:a)})}else if(["armor","column","battery"].includes(n)){let M=t.type??"infantry";for(let g=0;g<(t.rank??3);g++){let S=[0,-.78,.78][g],E=[-.65,.23,.23][g];if(["infantry","mountain","marine","assault","sof","cavalry"].includes(M))for(let T=-1;T<=1;T++)m(S+T*.198,0,E,.115,.32,.12,a,.7),m(S+T*.198,.33,E,.098,.1,.097,c);else{let T=M==="heavy";m(S,0,E,T?.79:.58,T?.4:.286,.96,l,.83);for(let C of[-1,1])m(S+C*.27,0,E,.14,.16,1,d);if(["ssm","sam"].includes(M))for(let C=-1;C<=1;C++)p([S+C*.17,.34,E+.31],[S+C*.17,1,E-.53],.078,c);else if(M==="signal")p([S,.26,E],[S,1.38,E],.025);else if(M==="medic"){m(S,.27,E,.49,.25,.72,c);for(let C of[0,1])m(S,.53,E,C?.37:.1,.02,C?.1:.37,12203311)}else["motor","transport"].includes(M)?m(S,.28,E+.11,.53,.31,.63,u,.79):(M==="spg"&&m(S,.28,E+.1,.52,.21,.56,a,.8),_(S,M==="spg"?.47:T?.4:.28,E,-1,1,T?1.26:1))}}if(t.rank!==0){for(let g=0;g<t.rear;g++)p([-.5+.49*g,.14,1.18],[-.5+.49*g,.61,.62],.105,l);for(let g=0;g<t.aid;g++)m(1.23,.01,-.75+g*.54,.35,.34,.43,u,.46);for(let g=0;g<t.front;g++)m(-.6+g*.6,0,-1.3,.34,.16,.24,l,.55);t.command&&p([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let M=Number(n.slice(4));for(let g=0;g<2;g++){let S=E=>{let T=E*Math.PI/M+g*Math.PI/M,C=(E%2?.76:1.66)*(1-g*.21);return[C*Math.sin(T),.65+g*.45+C*.31*Math.sin(T+g*3),-C*Math.cos(T)]};for(let E=0;E<2*M;E++)p(S(E),S(E+1),.052,g?h:c)}for(let g=0;g<M;g++)m(1.94*Math.sin(g*6.28/M),.75+.43*Math.sin(g),1.94*Math.cos(g*6.28/M),.11,.21,.11,c,.12)}else if(["city","airport","port"].includes(n)){if(m(0,0,0,3.6,.09,3.6,a),n==="airport"){for(let g=0;g<(t.runways??1);g++){let S=(g-((t.runways??1)-1)/2)*.6;m(S,.09,0,.45,.05,3.48,l);for(let E=-3;E<=3;E++)m(S,.14,E*.43,.033,.012,.19,c)}m(-1.38,.09,-1,.29,.7,.31,l),m(-1.38,.79,-1,.46,.105,.46,h)}else if(n==="city")for(let g=0;g<(t.city==="town"?5:12);g++)m(g%4*.66-1,.09,Math.floor(g/4)*.77-.98,.53,.47+g*7%5*.32,.59,l);else for(let g=-1;g<=1;g++)m(g,.1,1,.49,.11,2.49,l),p([g,.2,.16],[g,1,.16],.076),p([g,1,.16],[g+.48,1.23,.76],.047);let M=0;for(let g of["repair","supply","control"])for(let S=0;S<t[g];S++,M++){let E=M%2?1.38:-1.38,T=1.56-Math.floor(M/2)*.36;g==="supply"?p([E,.1,T],[E,.45,T],.16,c,8):m(E,.09,T,.43,g==="repair"?.32:.65,.29,g==="repair"?u:c,.79)}for(let g=0;g<t.deck;g++)w(1.45,.2,-1.53+g*.4,.22)}else{let M=["carrier","subdeck"].includes(n)||t.runway>0,g=["sub","subdeck"].includes(n),S=M?.78:n==="armored"?.58:n==="recon"?.34:g?.32:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];if(y(E.map(([P,A,D])=>[[-A*S,D,P],[A*S,D,P],[A*S*.86,-.055,P],[-A*S*.86,-.055,P]]),P=>P===0?u:a),n==="crawler")for(let P of[-1,1])m(S*P,0,0,.28,.25,2.17,d);M?m(0,.26,0,1.63,.058,2.75,u):m(0,.23,0,S*1.46,.108,1.21,l);let T=M?.63:0,C=g?1:n==="armored"?4:2;for(let P=0;P<C;P++)m(T,.334+P*.125,-.24,.33-P*.037,.13,.21,l,.82),m(T,.447+P*.125,-.24,.39-P*.04,.023,.22,c);let N=.35+C*.125;if(!g){p([T,.32,.53],[T,.91,.53],.016,a),p([T,N+.27,-.24],[T,.9,.53],.007,d),p([T-.21,.83,.53],[T+.21,.83,.53],.012,a);for(let P of[-1,1])p([P*S*.65,.25,-.49],[T,N+.05,-.24],.009,l)}m(T,N,-.24,.32,.033,.14,h),p([T,N,-.24],[T,N+.375,-.24],.021);for(let P=0;P<(t.bridge||1);P++)m(T,N+.093+P*.078,-.24,.34-P*.04,.015,.018,d);if(!g)for(let P=0;P<(n==="armored"?2:1);P++){let A=.078+P*.219;p([T,.31,A],[T,.731,A+.04],.086,l,8),p([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[P,A]of[["fore",-1],["aft",1]])(t[P]??[]).forEach((D,O)=>_(0,.24+O*.105,A*(1.04-O*.245),A,D,1));t.mid?.forEach((P,A)=>_(-S*.61,.35,-.43+A*.31,-1,P,.51)),t.mid2?.forEach((P,A)=>_(S*.61,.35,-.26+A*.31,1,P,.51)),t.beam?.forEach((P,A)=>_((A%2?1:-1)*S,.23,-.51+Math.floor(A/2)*.32,0,P,.54,A%2?1:-1)),t.tail?.forEach((P,A)=>_((A-1)*.16,.26,1.23,1,P,.37));for(let P=0;P<t.catapult;P++)p([0,.29,1.08],[P?-.63:.63,.4,1.34],.048,c);for(let P=0;P<Math.min(t.deck,M?6:2);P++)w(P%2?-.29:.24,.41,M?-.97+Math.floor(P/2)*.74:1.19,.22);if(n!=="crawler"&&!g)for(let P of[-1,1])for(let A=1;A<E.length;A++){let[D,O,I]=E[A-1],[F,z,k]=E[A];p([S*O*P,I,D],[S*z*P,k,F],.009,c),p([.9*S*O*P,.02,D],[.9*S*z*P,.02,F],.012,c)}for(let P of[-1,1])for(let A=-3;A<=3;A++)m(S*P,.145,A*.185,.017,.02,.021,A%3?d:h)}let b=new he;return b.setAttribute("position",new $t(e,3)),b.setAttribute("color",new $t(i,3)),b.computeVertexNormals(),b}function Td(n,t=!1){let e=[],i=[];function s(c,u,h,d){e.push(...c,...u,...h);for(let f=0;f<3;f++)i.push(d,d,d)}function r(c,u,h,d=.8,f=.6){let x=c.length,y=c.reduce(([w,_],[b,M])=>[w+b/x,_+M/x],[0,0]),m=c.map(([w,_])=>[w,u,_]),p=c.map(([w,_])=>[y[0]+(w-y[0])*d,u+h,y[1]+(_-y[1])*d]),v=[y[0],u+h+.022,y[1]];for(let w=0;w<x;w++){let _=(w+1)%x,b=f*(.045+.095*(1+Math.sin(w*2.3)));if(t||(s([y[0],u,y[1]],m[w],m[_],.07),s(m[w],m[_],p[w],b),s(p[w],m[_],p[_],b)),s(p[w],p[_],v,f*(t?1:w%2?.48:.68)),!t&&h>.12){let M=[p[w][0],p[w][1]-.022,p[w][2]],g=[p[_][0],p[_][1]-.022,p[_][2]];s(M,g,p[w],.98),s(p[w],g,p[_],.98)}}}let o=(c,u,h,d,f,x,y=.62)=>r([[c-h,u-d],[c+h,u-d],[c+h,u+d],[c-h,u+d]],f,x,.82,y),a=(c,u,h=!1)=>Array.from({length:c},(d,f)=>{let x=f*2*Math.PI/c,y=h&&f%2?u*.46:u;return[Math.sin(x)*y,-Math.cos(x)*y]});if(n==="skyship")r([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),s([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),s([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72);else if(n.startsWith("star"))r(a(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||r(a(4,.65),.17,.78,.08,1);else if(n==="flying-wing"){if(r([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let c of[-1,1])o(c*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="wing"||n==="rotor")r([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||o(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&o(0,0,1.7,.046,.39,.04,1);else if(["armor","column","battery"].includes(n)){if(o(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let c of[-.5,0,.5])o(c,0,.14,.78,.38,.39,1);else o(0,.13,.53,.56,.38,.43,.85),o(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(o(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let c=0;c<6;c++)o(c%3-1,c<3?-.6:.6,.37,.41,.16,.48+c*7%5*.33,.76);else if(n==="airport")o(0,0,.13,1.47,.16,.06,1),o(.94,.36,.34,.33,.16,.81,.75);else for(let c=-1;c<=1;c++)o(c,1,.24,1,.16,.32,.93)}else{let c=n==="carrier"||n==="subdeck",u=n==="sub"||n==="subdeck",h=c?.94:n==="armored"?.85:u?.53:n==="recon"?.5:.7,d=c?.8:n==="auxiliary"?.55:.025;if(!t&&!u&&!["skyship","crawler"].includes(n))for(let f of[-1,1])for(let x=0;x<9;x++){let y=-1.4+x*.31,m=f*(h+.08)*Math.min(1,(y+1.57)*1.9);s([m,0,y],[m*1.15,.003,y+.28],[m*.8,0,y+.23],.034),s([m,.007,y],[m*1.09,.007,y+.16],[m,.007,y+.198],.66+.46*Math.sin(x*7))}if(r([[-d,-1.4],[d,-1.4],[h,-.68],[h,1.09],[h*.66,1.4],[-h*.66,1.4],[-h,1.09],[-h,-.68]],0,.3,1.03,t?1:.52),!t){if(c&&o(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let f=-1;f<2;f++)o(0,f*.75,.54,.27,.32,.31,.76);else if(o(c?.62:0,.12,c?.14:u?.16:h*.56,u?.17:.42,.31,u?.29:.35,.78),u||o(c?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let f of[-.74,.86])o(0,f,.25,.19,.32,.19,.88);if(n==="skyship"||n==="crawler")for(let f of[-1,1])o(f,.17,.22,.94,n==="crawler"?-.18:.1,.33,.84)}}let l=new he;return l.setAttribute("position",new $t(e,3)),l.setAttribute("color",new $t(i,3)),l}function o1(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new mt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new Pi(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function Ad(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new pr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of o1(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Ii(a));else for(let l=1;l<a.length;l++){let c=a[l-1],u=a[l],h=new mt(c.y-u.y,u.x-c.x).normalize().multiplyScalar(.85);e.push(new Ii([c.clone().add(h),u.clone().add(h),u.clone().sub(h),c.clone().sub(h)]))}let i=new ur(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new B),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}var a1={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},lh=new B;function ah(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(lh.setScalar(i)).setPosition(t)}function gl(n,t){let e=new Map,i=new te,s=new te,r=new an({transparent:!0,depthTest:!1,side:ye});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new Di({vertexColors:!0,flatShading:!0,side:ye}),u=c.clone();u.transparent=!0,u.forceSinglePass=!0;let h={value:new B},d=oh(h),f=oh(h,!0),x=new Ct("#ff635c"),y=new Ct(16777215),m,p=.21,v=.26,w=new an({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:ye});w.forceSinglePass=!0;let _=[],b=[],M=[],g,S,E;function T(P,A,D,O,I=6){let F=e.get(P);if(F&&e.delete(P),!F||F.instanceMatrix.count<A){let z=F?.geometry??D();F&&(n.remove(F),F.dispose());let k=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,A))));(O===d||O===f)&&z.setAttribute("amaCover",new Mn(new Float32Array(k),1).setUsage(pn)),F=new Hn(z,O,k),F.instanceMatrix.setUsage(pn),F.frustumCulled=!1,F.renderOrder=I,n.add(F)}return F.visible=!0,F.count=A,e.set(P,F),b.push(F),F}function C(P,A=0){E=A;for(let O of b)O.visible=!1;b.length=0,_.length=P.length;let D=new Map;for(let[O,I]of P.entries()){let F=I.status==="sunk"&&I.beforeStatus!=="sunk",z=I.symbol?.shadow||["classified","shadow"].includes(I.observationLevel),k=z?null:I.form,W=z?{shadow:!0}:I.symbol,q=I.lod??(I.far?"far":"near"),Z=k?.layout?.plan,H=Z?.wing&&q!=="near"?"flying-wing":k?.kind,K=H&&q!=="near"?q+":"+Number(F)+":"+H:JSON.stringify([H??W,F,q,q==="near"?Z??k?.layout:null]),et=D.get(K);et||(et={symbol:W,count:0,fade:F,form:k,lod:q,shape:H},D.set(K,et)),et.count++;let at=_[O]??={tint:new Ct},J=at.tint.set(I.color??(I.side==="ally"?6864383:I.side==="enemy"?16751461:I.side==="neutral"?16769876:12041679));z?J.set(12041679):Z&&q==="near"?J.set(Sd(I.side)):k&&q==="near"?J.lerp(y,.72):Z&&q==="medium"&&J.lerp(y,.54),at.group=et,at.heading=I.heading,at.form=k}for(let[O,I]of D){let{form:F,lod:z,fade:k}=I,W=F&&z==="near",q=W&&F.layout?.plan?k?f:d:W?k?u:c:F?k?l:a:k?o:r;I.mesh=T(O,I.count,()=>W?wd(F.kind,F.layout):F?Td(I.shape,z==="far"):Ad(I.symbol),q),I.mesh.castShadow=I.mesh.receiveShadow=!!W&&A===2}for(g=T("wrecks",P.length,()=>Ad(a1),r),g.count=0,S=A?T("shades",P.length,()=>new ir(1,10).rotateX(-Math.PI/2),w,1):null,S&&(S.count=0);e.size>b.length+12;){let[O,I]=e.entries().next().value;e.delete(O),n.remove(I),I.geometry.dispose(),I.dispose()}}C(t);function N(P,A){!P||!A||(P.clearUpdateRanges(),P.addUpdateRange(0,A*P.itemSize),P.needsUpdate=!0)}return{configure:C,lighting(P,A=0,D,O){m=O;let I=D?.night??+(P==="night");if(h.value.set(D?.dusk??+(P==="dusk"),I,A),w.opacity=.32*(1-.71*A)*(1-.48*I),D){let[F,z,k]=D.solar,W=.55-.34*z;p=-F*W,v=-k*W}},get models(){return b.reduce((P,A)=>P+(A.geometry.userData.fieldModel?A.count:0),0)},begin(P=1){M.length=0,f.opacity=u.opacity=l.opacity=o.opacity=P;for(let A of b)A.count=0},set(P,A,D,O=0,I=!1){if(!(D>0))return;if(I){let K=g.count++;g.setMatrixAt(K,ah(i,A,0,D)),g.setColorAt(K,x);return}let{group:F,heading:z,form:k,tint:W}=_[P],q=F.mesh,Z=q.count++;if(ah(i,A,z,D),k){let{length:K,ship:et}=k;i.scale(lh.set(et?1:K,et?Math.sqrt(K):K,K))}O&&i.multiply(s.makeRotationX(O)),q.setMatrixAt(Z,i),q.setColorAt(Z,W);let H=q.geometry.attributes.amaCover;if(H){let K=m?.fronts?.length?Jn(Jc(m,{x:A.x,y:A.z})).cover:h.value.z;H.setX(Z,K)}k?.kind.startsWith("star")&&F.lod==="near"&&M.push({mesh:q,index:Z,base:i.clone(),y:A.y}),S&&k&&F.lod!=="far"&&A.y>=0&&!["skyship","wing","rotor"].includes(k.kind)&&!k.kind.startsWith("star")&&(E===1||A.y===0)&&(ah(i,A,z,D),i.scale(lh.set(k.ship?.92:k.length,1,k.length*1.5)),i.elements[12]+=D*p,i.elements[13]+=.02,i.elements[14]+=D*v,S.setMatrixAt(S.count++,i))},animate(P){for(let A of M)i.copy(A.base).multiply(s.makeRotationY(P*.36)),i.elements[13]=A.y+Math.sin(P*1.31)*.25,A.mesh.setMatrixAt(A.index,i),A.mesh.instanceMatrix.needsUpdate=!0},get moving(){return M.length>0},finish(){for(let P of b)P.visible=P.count>0,N(P.instanceMatrix,P.count),N(P.instanceColor,P.count),N(P.geometry.attributes.amaCover,P.count)},dispose(){for(let P of e.values())n.remove(P),P.geometry.dispose(),P.dispose();e.clear(),_.length=b.length=M.length=0,d.dispose(),f.dispose(),c.dispose(),u.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),w.dispose()}}}function xl(n,t){let e=new fr(1),i=new an({transparent:!0,opacity:.9,depthTest:!1}),s=new Hn(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Ee,o=new Ct;s.instanceMatrix.setUsage(pn);let a=1,l=s.instanceMatrix.count;function c(h){!h||!s.count||(h.clearUpdateRanges(),h.addUpdateRange(0,h.itemSize*s.count),h.needsUpdate=!0)}function u(h,d,f,x,y,m=1){x<=0||s.count>=l||(r.position.set(h,d,f),r.scale.set(x,x*m,x),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(y)))}return{begin(h=1,d=s.instanceMatrix.count){s.count=0,a=h,l=Math.min(s.instanceMatrix.count,d)},get count(){return s.count},get full(){return s.count>=l},damage(h,d,f,x,y,m=null){if(s.count>=l||!x&&!y)return;let p=(m??0)*Math.PI/180,v=Math.ceil(5*a),w=Math.ceil(9*a);if(x)for(let _=0;_<v;_++){let b=(f*.45+_/v)%1;u(h.x+(m==null?b*3:-Math.sin(p)*b*10)*d,h.y+(.7+b*(m==null?9:1.6))*d,h.z+(m==null?0:Math.cos(p)*b*10*d),d*(.6+1.35*b)*(1-b**8),_%2?2567219:3752010)}if(y)for(let _=0;_<w;_++){let b=(f*1.7+_/w)%1;u(h.x+Math.cos(_*17+b)*d*.75,h.y+(.6+b*2.9)*d,h.z+Math.sin(_*7)*d*.74,d*(1-b)*.7,b<.32?16772228:b<.62?16747798:15221012,2.3)}},launch(h,d,f,x){if(f<0||f>=.32||s.count>=l)return;let y=f/.32;!x&&y<.3&&u(h.x,h.y+d*.8,h.z,2.2*d*(1-y/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let v=y*(.5+p/(m*1.5));u(h.x+Math.cos(p*2.4)*d*v*2,h.y+d*v*4,h.z+Math.sin(p*2.4)*d*v*2,d*(1-y)*(x?.38:.52+y),x?10022399:9934488)}},puff:u,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var l1=`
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
 }`,c1=`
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
 }`,zb=Math.PI*2,yi=n=>Math.min(1,Math.max(0,n)),ch=n=>yi((n-.085)/.615),h1={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205};function Ed(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=new Ni;r.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);function o(O,I){let F=new Mn(new Float32Array(s*I),I);return F.setUsage(pn),r.setAttribute(O,F),F}let a=o("origin",3),l=o("delta",3),c=o("hue",3),u=o("style",4),h=new Te({vertexShader:l1,fragmentShader:c1,transparent:!0,side:ye,depthTest:!1,depthWrite:!1,blending:aa,blendSrc:la,blendDst:wr});h.forceSinglePass=!0;let d=new ve(r,h);d.frustumCulled=!1,d.renderOrder=12,d.visible=!1,d.name="replay-attack-batch",n.add(d);let f=new Ct,x=new B(0,1,0),y=new B,m=new B,p=new B,v=new B,w=new B,_=new B(.23,.91,.34).normalize(),b=new Set,M=new Map,g=0,S=s;function E(O,I,F,z,k,W,q=0){W*=i,!(g>=S||W<.004||z<=0)&&(a.setXYZ(g,I.x,I.y,I.z),O===0||O===5?l.setXYZ(g,F.x-I.x,F.y-I.y,F.z-I.z):O===3&&l.setXYZ(g,F.x,F.y,F.z),f.set(k),c.setXYZ(g,f.r,f.g,f.b),u.setXYZW(g,z,O,W,q),g++)}function T(O,I,F,z,k){let W=yi(I/.36),q=1-yi((I-.095)/.16),Z=1-W,{a:H,curve:K,i:et}=O;if(K.getPoint(.04,y).sub(H).length()<1e-4)return;if(y.normalize(),m.crossVectors(y,x),m.lengthSq()<.001?m.set(1,0,0):m.normalize(),k){E(3,H,y,F*(.3+W*3.4),7007231,Z*.7,et);for(let ct=0;ct<12&&g<S;ct++){let Dt=ct*2.4+et;p.copy(H).addScaledVector(y,F*W*(ct*.32+.35)).addScaledVector(m,F*.56*Math.sin(Dt)),p.y+=F*(.45*Math.cos(Dt)+W*W),E(1,p,null,F*(.26+ct*.044),7856127,.55*Z)}return}let J=F*.55;w.copy(H),w.y+=J,E(1,w,null,F*(5.8+W*2),z,q*1.5),p.copy(w).addScaledVector(y,F*(2.8+W*4.3)),E(0,w,p,1.06*F,z,1.4*q),E(3,p,y,F*(.55+W*4.1),16763785,.56*Z,et);for(let ct=0;ct<5&&g<S;ct++)p.copy(w).addScaledVector(y,F*(1.7+2.2*W+ct*.42)),p.addScaledVector(m,(ct%2?-1:1)*F*(.28+.15*ct)),p.y+=F*.58*Math.sin(ct*7.5),E(2,p,null,F*(1.75-ct*.16),z,q*.94,et+ct*.72+W)}function C(O,I,F,z){let k=I/.47;if(k>=1||z||O.shot.kind==="ray")return;let W=.38*yi(k*4.8)*(1-k**3),q=Math.ceil(4*t.density);for(let Z=0;Z<q&&g<S;Z++){let H=O.i+Z*2.39996,K=k*(1+Z/q)*F*1.66;p.copy(O.a),p.x+=K*(Math.cos(H)+.59),p.z+=K*Math.sin(H),p.y+=k*F*(1.2+4.2*Z/q),E(4,p,null,F*(.74+k*2.7),7763833,W,H+k*.9)}}function N(O,I,F){let z=Jf(O.shot,O.b.y),k=Math.min(S-g,Math.ceil(16*t.density));Kf(z,I,O.i,k,(W,q,Z,H,K,et,at)=>{p.set(O.b.x+W*F,O.b.y+q*F,O.b.z+Z*F),E(z==="bubbles"?1:4,p,null,H*F*1.24,K,et,at)})}function P(O,I,F,z,k,W){let q=O.shot.kind==="ray",Z=q?1:I;if(Z<=0)return;let H=q?1:Math.min(I,W?.23:O.shot.large?.17:.102);O.curve.getPoint(Z,w);let K=F*(q?.84:W?.55:.69),et=q||k?1:Math.min(8,Math.max(1,S-g-1));p.copy(w);for(let at=1;at<=et&&g<S;at++)O.curve.getPoint(Z-H*at/et,v),E(0,p,v,K*(1-.4*at/et),z,(k?.42:1.23)*(1-.88*(at-1)/et)),p.copy(v);if(!k&&(E(1,w,null,F*(O.shot.large?3.4:W?1.6:2.2),z,1.26),!q))for(let at=0;at<8&&g<S;at++)O.curve.getPoint(Z-H*(at+1)/9,p),p.x+=F*.37*Math.cos(at*3.32+O.i),p.y+=F*(W?.33:-.14)*Math.sin(at*6.7+O.i),E(1,p,null,F*(.28+.33*(1-at/8)),z,.54*(1-at/9))}function A(O,I,F,z,k,W){let{b:q,i:Z,shot:H}=O,K=1-I,et=z||!k&&Math.abs(q.y)<.01,at=Wf(H.kind,z),J=k&&!H.blast&&(H.cue==="shatter"||H.cue==="equipment"),ct=et?7199487:k?at?5758207:16746011:13809311,Dt=1-yi((I-.09)/.31);if(W){E(1,q,null,F*(k?2:1.3),ct,.33*K);return}if(J){O.curve.getPoint(.96,y).sub(q),y.y=0,y.lengthSq()<1e-4&&y.set(0,0,1),y.normalize(),m.crossVectors(y,x).normalize();for(let At=0;At<15&&g<S;At++){let $=yi(I/(.24+.36*(At*31%17)/17)),ht=(2+4*(At%7)/7)*Vr(I)*F;p.copy(q).addScaledVector(y,-ht).addScaledVector(m,ht*.57*Math.cos(At*7)),p.y+=F*(.3+(1.5+1.2*Math.sin(At*11))*Vr(I)-1.4*$*$),v.copy(q).lerp(p,.24+.66*$),E(5,v,p,F*(At%3?.22:.44),at?8646399:At%3?16762480:14021887,(1-$)*1.3)}return}let dt=Vr(I);if(k&&E(1,q,null,F*(5+7*dt+I*2),ct,1.93*Dt),H.blast||(E(3,q,x,F*(k?dt*8+I*4:.42+Math.sqrt(I)*7.2),ct,.62*K*K,Z),k&&E(3,q,_,F*(dt*5.6+I*5.1),at?13565951:16766873,.55*K**3,Z+.38)),k){let At=Math.min(Math.ceil((at?83:65)*t.density),Math.floor((S-g)*.65));Xf(Z,I*1.058,at,z,At,($,ht,ft,bt,vt,qt,Bt,tt,wt)=>{p.set(q.x+$*F,q.y+ht*F,q.z+ft*F),v.set(q.x+bt*F,q.y+vt*F,q.z+qt*F),E(5,p,v,F*Bt,tt,wt)})}if(k&&!at){let At=F*(.55+dt*2.1+I*1.7);for(let $=0;$<8&&g<S;$++){let ht=Z+$*2.39996;p.copy(q),p.x+=At*Math.cos(ht)*.65,p.z+=At*Math.sin(ht)*.63,p.y+=F*(.41+I*(1+$*.63));let ft=yi(1.2-I*1.7-$*.027);E(2,p,null,At*(.88+.38*Math.sin(ht*4.9)),$%3?16737057:ct,ft*.73,Z+$+I*1.3)}}let Rt=Math.ceil((k?40:14)*t.density);for(let At=0;At<Rt&&g<S;At++){let $=Z*1.84+At*2.39996,ht=.5+.5*Math.sin(At*93.1+Z),ft=(et?3.3:k?14.2:4.2)*(.41+.85*ht)*F,bt=(et?11.7:k?8.1:3.4)*F*(.47+.55*Math.cos(At*4.14+Z)),vt=Math.min(I,.018+.094*ht),qt=(z?1.1:et?9.6:6.3)*F,Bt=(tt,wt)=>{let xt=ft*wt*(1-.31*wt);tt.set(q.x+xt*Math.cos($),q.y+bt*wt-qt*wt*wt,q.z+xt*Math.sin($))};Bt(p,I),Bt(v,I-vt),!(et&&!z&&p.y<0)&&E(0,p,v,F*(et?.51:At%4?.37:.66),et?12120063:At%4?ct:at?14024703:16772564,K*(et?.61:1.63))}}function D(O,I,F,z,k,W=1/0){if(g=0,b.clear(),M.clear(),I>=.7)for(let K of O){if(K.shot.pendingImpact)continue;let et=M.get(K.b);(!et||K.shot.hits>et.shot.hits)&&M.set(K.b,K)}let q=Math.max(1,Math.floor(s/Math.max(1,I<.7?O.length:M.size))),Z=ch(I),H=yi((I-.7)/.3);for(let K of O){if(g>=s||!i||I<.04||I>=1&&(!Number.isFinite(W)||k))break;let{shot:et,a:at,b:J}=K,ct=et.underwater||J.y<0&&I>=.7,Dt=ct?3464447:et.large?16736807:h1[et.kind]??16749101,dt=F*(et.large?1.49:1.24)*(O.length<=6?1.3:1),Rt=J,At=et.hits>0||!!et.blast,$=g;if(S=Math.min(s,$+q),I<.7&&!k&&I<.47&&!et.skipFlash&&!b.has(at)&&z(at,9*dt)){b.add(at);let ht=S;S=$+Math.floor(q*.18),C(K,I,dt,ct),S=Z===0?ht:Math.min(ht-1,$+Math.floor(q*.44)),T(K,I,dt,Dt,ct),S=ht}if(I<.7){P(K,Z,dt,Dt,k,ct);continue}M.get(Rt)!==K||!z(Rt,12*dt)||(M.delete(Rt),S=Math.min(s,$+Math.floor(q*.24)),k||N(K,H*1.058+(I>=1?W:0),dt*.8),!(I>=1)&&(S=Math.min(s,$+q),A(K,H,dt,ct,At,k)))}if(r.instanceCount=g,d.visible=g>0,g)for(let K of[a,l,c,u])K.clearUpdateRanges(),K.addUpdateRange(0,g*K.itemSize),K.needsUpdate=!0}return{paint:D,get count(){return g}}}var Cd={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function Rd(n){return n.underwater?"#00ceff":n.large?"#ff5421":Cd[n.id]??Cd.direct}function Pd(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i),l=0,c=0;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=.12*a,l=.055*a;break;case"computer":c=.065*a*(2*i-1),l=.025*a;break}let u=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let h=Math.min(n.z,t.z,0)-Math.min(6,o*.035);u=h+(n.z-h)*Math.max(0,1-4*i)**2+(t.z-h)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(u=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(u+=Math.min(3,o*.012)*a)}return{x:n.x+s*i-r*c,y:n.y+r*i+s*c,z:u}}function Id(n,t,e,i=1/0){let s=t.filter(y=>y.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(y,m)=>{let p=new an({transparent:!0,depthTest:!1,depthWrite:!1,side:ye,blending:br}),v=new Hn(y,p,r);return v.count=0,v.instanceMatrix.setUsage(pn),v.frustumCulled=!1,v.renderOrder=m,n.add(v),v},a=o(new dr(.94,1,64).rotateX(-Math.PI/2),10),l=o(new ys(1,20,12),9),c=o(new ys(1,12,8),11),u=new te,h=new Oe,d=[5696255,2528767,11270911].map(y=>new Ct(y)),f=[16764800,16751680,16772522].map(y=>new Ct(y)),x=(y,m,p,v,w)=>{y.setMatrixAt(m,u.makeScale(v,v,v).setPosition(p)),y.setColorAt(m,w)};return(y,m)=>{let p=1-y;a.material.opacity=p**.55,l.material.opacity=.19*p,c.material.opacity=Math.max(0,1-y*2.7);let v=0;if(y>0&&y<1)for(let{shot:w,b:_}of s){if(w.pendingImpact)continue;let b=w.blast.radius*Math.sqrt(Math.min(1,y*1.35)),M=Math.max(e*.012,w.blast.radius*.26)*(1+y);if(m&&!m.intersectsSphere(h.set(_,Math.max(b,M))))continue;let g=w.underwater||w.blast.center.z<0?d:f;if(x(a,v,_,b,g[0]),x(l,v,_,b,g[1]),x(c,v,_,M,g[2]),++v===r)break}for(let w of[a,l,c])w.count=v,w.visible=v>0&&w.material.opacity>0,w.visible&&(w.instanceMatrix.needsUpdate=w.instanceColor.needsUpdate=!0)}}function Ld({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,strength:u=.7,profile:h=Kn.standard}){let d=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),f=new Set(o.filter(tt=>tt.symbol?.shadow||["shadow","classified"].includes(tt.observationLevel)).map(tt=>tt.id)),x=new Map(o.map(tt=>[tt.id,new B(tt.x,tt.z,tt.y)])),y=new on().setFromPoints([...x.values()]),m=({x:tt,y:wt,z:xt})=>new B(tt,xt,wt);for(let{blast:tt}of a)if(tt){let wt=m(tt.center);y.expandByPoint(wt.clone().addScalar(tt.radius)),y.expandByPoint(wt.clone().subScalar(tt.radius))}let p=Math.max(6,y.getSize(new B).length()),v=new zn;n.add(v);let w=[],_=[],b=[];function M(tt,wt,xt){w.push(tt.x,tt.y,tt.z,wt.x,wt.y,wt.z),_.push(xt.r,xt.g,xt.b,xt.r,xt.g,xt.b)}let g=o.some(tt=>tt.form&&tt.beforeLayout&&JSON.stringify(tt.form.layout)!==JSON.stringify(tt.beforeLayout)),S=g?o.map(tt=>tt.form&&tt.beforeLayout?{...tt,form:{...tt.form,layout:tt.beforeLayout}}:tt):o,E=0,T=!0,C=0,N=1/0,P=gl(v,[]),A=xl(v,h.puffs),D=p*.013;o.forEach(tt=>{let wt=x.get(tt.id),xt=!tt.symbol?.shadow&&!["shadow","classified"].includes(tt.observationLevel),V=tt.surface??0;if(xt&&wt.y!==V){let Zt=new B(wt.x,V,wt.z);M(wt,Zt,new Ct(8302525)),y.expandByPoint(Zt)}b.push({p:wt.clone(),origin:wt,u:tt,known:xt,visible:!1})});let O=new Map,I=a.map((tt,wt)=>{let xt=x.get(tt.actorId),V=tt.blast?m(tt.blast.center):x.get(tt.targetId);if(tt.blast){let R=new Ct(16763761),Y=p*.018;for(let pt of[new B(Y,0,0),new B(0,Y,0),new B(0,0,Y)])M(V.clone().sub(pt),V.clone().add(pt),R)}if(f.has(tt.actorId)&&(tt={...tt,skipFlash:!0,kind:"direct",large:!1,underwater:!1}),f.has(tt.targetId)&&!tt.blast&&(tt={...tt,pendingImpact:!0}),!tt.hits&&!tt.blast&&!tt.ram&&!tt.pendingImpact&&Math.abs(V.y)<.01){if(!O.has(V)){let R=new B(xt.z-V.z,0,V.x-xt.x);R.lengthSq()||(R.x=1),O.set(V,V.clone().addScaledVector(R.normalize(),p*.079))}V=O.get(V)}let Zt={...tt,id:tt.kind},zt=new Ct(Rd(Zt)),Vt={x:xt.x,y:xt.z,z:xt.y},ut={x:V.x,y:V.z,z:V.y},Ft={getPoint(R,Y=new B){let pt=Pd(Vt,ut,Zt,R);return Y.set(pt.x,pt.z,pt.y)}},Lt=new on,kt=Ft.getPoint(0),U=new B;Lt.expandByPoint(kt);for(let R=1;R<=h.segments;R++){Ft.getPoint(R/h.segments,U),Lt.expandByPoint(U),(!tt.underwater||R%2)&&M(kt,U,zt);let Y=kt;kt=U,U=Y}return y.union(Lt),{curve:Ft,shot:tt,a:xt,b:V,i:wt,box:Lt.expandByScalar(p*.1)}}),F=Id(v,I,p,h.waves);function z(tt,wt){let xt=new he;return xt.setAttribute("position",new $t(tt,3)),xt.setAttribute("color",new $t(wt,3)),xt}let k=new oi(z(w,_),new Wn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));k.renderOrder=5,v.add(k);let W=Math.min(1,Math.max(0,u))/.7,q=Ed(v,h,I.length,W),Z=y.getCenter(new B),H=y.getBoundingSphere(new Oe).radius;function K(){et=null,k.material.opacity=.34;let tt=new B(.5,.65,1).normalize();if(o.length===2){let Ft=b[1].origin.clone().sub(b[0].origin);Ft.y=0,Ft.lengthSq()>.01&&(Ft.normalize(),tt.set(-Ft.z,0,Ft.x),tt.z<0&&tt.negate(),tt.addScaledVector(Ft,-.32),tt.y=.61,tt.normalize())}let wt=new B().crossVectors(t.up,tt).normalize(),xt=new B().crossVectors(tt,wt),V=Math.tan(t.fov*Math.PI/360),Zt=new B,zt=Math.max(1.2,p*(o.length===2?.151:.105)),Vt=Math.max(6,H*1.26);function ut(Ft,Lt,kt){Zt.set(Ft,Lt,kt).sub(Z),Vt=Math.max(Vt,Zt.dot(tt)+Math.max((Math.abs(Zt.dot(wt))+zt)/(.89*V*t.aspect),(Math.abs(Zt.dot(xt))+zt)/(.85*V)))}for(let Ft=0;Ft<w.length;Ft+=3)ut(w[Ft],w[Ft+1],w[Ft+2]);for(let{origin:Ft}of b)ut(Ft.x,Ft.y,Ft.z);a.some(Ft=>Ft.blast)&&(Vt=Math.max(Vt,1.12*H/Math.sin(Math.atan(V*Math.min(1,t.aspect))))),e.target.copy(Z),t.position.copy(Z).addScaledVector(tt,Vt),e.minDistance=.8,e.maxDistance=Math.max(Vt*5,200),t.far=Math.max(1e4,Vt*12),t.updateProjectionMatrix(),e.update(),r()}let et=null;function at(tt){let wt=b.find(Ft=>Ft.u.id===tt);if(!wt?.known||!wt.u.form?.layout?.plan)return;let{p:xt,u:V}=wt;et=tt,k.material.opacity=.06;let Zt=D*Math.max(1,V.form.length),zt=2.1-(V.heading||0)*Math.PI/180,Vt=new B(Math.sin(zt),.68,Math.cos(zt)).normalize(),ut=Math.max(1.2,Zt*(V.branch==="army"?4.9:3.65)/Math.min(1,t.aspect*.73));e.target.copy(xt),V.branch!=="air"&&(e.target.y+=D*.34),t.position.copy(e.target).addScaledVector(Vt,ut),e.update(),r()}K();let J=new B,ct=new te,Dt=new te,dt=new Oe,Rt=new je,At=new B,$=[],ht;function ft(tt,wt){return Rt.intersectsSphere(dt.set(tt,wt))}function bt(){let tt=E===2?o:S,wt=[],xt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,V=tt.map((Vt,ut)=>{E===1&&Vt.branch==="air"&&(Vt=o[ut]);let Ft={...Vt,lod:"far"},Lt=b[ut].origin,kt=D*Math.max(1,Vt.form?.length??1);if(!Vt.form||Vt.symbol?.shadow||!ft(Lt,kt*3))return Ft;At.copy(Lt).applyMatrix4(t.matrixWorldInverse);let U=2.8*kt*xt/Math.max(.1,-At.z);return U>=h.midPx&&wt.push({v:Ft,extent:U}),Ft});wt.sort((Vt,ut)=>ut.extent-Vt.extent);let Zt=0,zt=0;for(let{v:Vt,extent:ut}of wt){let Ft=Vt.form.kind==="city";Zt<h.detail&&ut>=h.nearPx&&(!Ft||h.shadow===2)?(Vt.lod="near",Zt++):zt<h.medium&&(!Ft||h.shadow>0)&&(Vt.lod="medium",zt++)}P.configure(V,h.shadow),T=!1;for(let[Vt,ut]of V.entries())b[Vt].far=ut.lod==="far"}function vt(tt,wt=!0,xt=1/0){C=tt,N=xt,t.updateMatrixWorld();let V=ct;Dt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),V.equals(Dt)||(T=!0,V.copy(Dt)),Rt.setFromProjectionMatrix(Dt);let Zt=!!d?.matches,zt=ch(tt),Vt=Math.max(0,(tt-.7)/.3);F(Zt||!W?0:Vt,Rt);let ut=Math.min(1,Vt/.91),Ft=ut*ut*(3-2*ut),Lt=tt>=.7?2:tt>=.32?1:0;g&&E!==Lt&&(E=Lt,T=!0),T&&bt(),P.begin(1-Ft),A.begin(h.density);let kt=0;for(let[U,R]of b.entries()){let{p:Y,origin:pt,u:it,known:_t}=R;Y.copy(pt);let gt=_t?tt<.7?it.beforeStatus:it.status:void 0,st=_t&&(tt<.7?it.beforeFire:it.fire),rt=D,yt=0,G=!1,lt=gt==="sunk"&&it.navalKind==="air";if(gt==="destroyed"&&it.branch!=="air"||gt==="rebuilding")rt*=1-Ft,G=ut>=1,G&&(rt=D);else if(gt==="sunk"&&it.navalKind==="land")G=!0;else if(gt==="sunk"&&!lt)G=ut>=1||it.beforeStatus==="sunk",G||(Y.y-=Ft*D*5,rt*=1-Ft*.35,yt=-.9*Ft);else if(lt||gt==="destroyed"&&it.branch==="air"){let Et=it.surface??0,Tt=(Mt,Ht)=>{Mt.copy(pt),Mt.y+=(Et-pt.y)*Ht*Ht};if(Tt(Y,ut),yt=-1.25*ut,ft(Y,D*12))for(let Mt=1;Mt<=10;Mt++){let Ht=ut-Mt*.054;if(Ht<0)break;Tt(J,Ht),A.puff(J.x,J.y,J.z,D*(.34+Mt*.055)*(1-Vt),Mt%2?3422528:5329753)}ut>=1&&(G=!0,yt=0)}else if(Y.y>=0&&ft(Y,D*12)){let Et=R.far?Math.floor(tt*6*h.farHz)/h.farHz:tt*6;A.damage(Y,D,Et,gt==="heavy",st,it.branch==="air"?it.heading??0:null)}if(R.visible=ft(Y,D*3*Math.max(1,it.form?.length??1)),!R.visible)continue;(!G||kt++<h.wrecks)&&P.set(U,Y,rt,yt,G);let ot=lt||it.branch==="air"?"\u589C\u843D":gt==="sunk"&&it.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";R.text=_t?it.name+"  \xB7  "+(G?ot:Y.y===pt.y?it.level:(Y.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(Y.y).toFixed(1)):it.name}P.finish(),P.animate(tt*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(P.models)&&(s.domElement.dataset.fieldModels=P.models),$.length=0;for(let U of I)Rt.intersectsBox(U.box)&&(tt>=.7&&(U.shot.pendingImpact||!ft(U.b,p*.18))||tt<.7&&U.shot.kind!=="ray"&&!ft(U.curve.getPoint(zt,J),p*.23)&&(tt>=.47||!ft(U.a,p*.13))||$.push(U));if(q.paint($,tt,D,ft,Zt,xt),l){let U=0,R=tt<.7,Y=R?Math.max(0,1-Math.max(0,tt-.1)/.14):Math.max(0,1-(tt-.7)/.13);if(!Zt&&W&&Y>0&&tt>=.04)for(let{a:pt,b:it,shot:_t}of $){let gt=R?pt:it;if(!(_t.underwater||Math.abs(gt.y)>.02||!ft(gt,D*10)||(R?_t.skipFlash:!_t.hits||_t.pendingImpact))&&!l.slice(0,U).some(st=>st.x===gt.x&&st.y===gt.z)&&(l[U++].set(gt.x,gt.z,D*(R?9:13),Y*W),U>=l.length))break}for(;U<l.length;U++)l[U].w=0}A.finish(),wt&&r()}function qt(){let tt=i.clientWidth,wt=i.clientHeight;ht??=Zr(i,!0),ht.start(tt,wt,c,{x:e.target.x,y:e.target.z},h.labels);for(let{text:xt,p:V,u:Zt,visible:zt,known:Vt}of b){if(!zt||(J.copy(V).project(t),Math.abs(J.x)>1||Math.abs(J.y)>1||Math.abs(J.z)>1))continue;let ut=(1+J.x)*tt/2,Ft=(1-J.y)*wt/2,Lt=b.length<=8?Math.min(71,wt*.125):24;ht.caption(ut,Ft,xt,Vt?Zt.side:"unknown",Lt,et===Zt.id)}ht.finish()}function Bt(){vt(C,!1,N)}return{paint:vt,names:qt,home:K,inspect:at,refresh:Bt,lighting:P.lighting,dispose(){A.dispose(),P.dispose(),e.dispose(),ht?.dispose(),v.traverse(tt=>{tt.geometry?.dispose(),tt.material?.dispose(),tt.isInstancedMesh&&tt.dispose()}),n.remove(v)}}}var _l=40,Zi=236,Dd=22,u1=.055,f1=n=>Math.max(0,Math.min(n,1));function d1(n){return n=f1(n),n*n*(3-2*n)}function p1(n){let t=d1(n),e=Zi*Math.pow(Dd/Zi,t);return{x:_l*(1-e/Zi)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function Nd(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Ud(){let n=[],t=[],e=new Ct;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let u=0;u<3;u++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,u){i(o,a,l,u),i(o,l,c,u)}function r(){let o=new he;return o.setAttribute("position",new $t(n,3)),o.setAttribute("color",new $t(t,3)),new ve(o,new an({vertexColors:!0,side:ye}))}return{tri:i,quad:s,mesh:r}}function m1(n){let t=Ud(),e=Nd(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=Zi-r,a=_l*(o/Zi)+Math.sin(2*Math.PI*Math.log(r/Zi)/Math.log(Dd/Zi))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),u=.04+(.06+.095*e())*l,h=e(),d=h<.37?8885164:h<.7?11318728:12634841,f=[],x=(e()-.5)*.08;for(let y=0;y<7;y++){let m=y*2*Math.PI/7,p=l*(.56+.44*e()),v=p*Math.cos(m);f.push([c+v,u+x*v,r+p*Math.sin(m)*.68])}for(let y=0;y<7;y++){let m=f[y],p=f[(y+1)%7],v=[m[0],0,m[2]],w=[p[0],0,p[2]];t.tri([c,u,r],m,p,d),t.quad(m,p,w,v,i[y%3]);let _=[v[0]-.14,0,v[2]+u*.81];t.quad(v,w,[w[0]-.14,0,w[2]+u*.81],_,2568521),y<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function g1(){let n=Ud(),t=2371652,e=1186861,i=6186877,s=Nd(1401);function r(c,u,h,d=8,f=t){for(let x=0;x<d;x++){let y=(x-.5)*Math.PI*2/d,m=(x+.5)*Math.PI*2/d,p=[u*Math.cos(y),c,u*Math.sin(y)],v=[u*Math.cos(m),c,u*Math.sin(m)],w=[p[0],c+h,p[2]],_=[v[0],c+h,v[2]];n.quad(p,v,_,w,x%3===0?i:x%3===1?f:e),n.tri([0,c+h,0],w,_,10265523)}}function o(c,u,h,d=t){let f=new B(...c),x=new B(...u),y=x.clone().sub(f).normalize(),p=(Math.abs(y.y)>.95?new B(1,0,0):new B(0,1,0)).cross(y).normalize().multiplyScalar(h),v=y.cross(p).normalize().multiplyScalar(h),w=p;for(let _ of[v,p.clone().negate(),v.clone().negate(),p])n.quad(f.clone().add(w).toArray(),f.clone().add(_).toArray(),x.clone().add(_).toArray(),x.clone().add(w).toArray(),d),w=_}function a(c,u,h,d,f){for(let x=0;x<f;x++){let y=(m,p)=>{let v=Math.PI*(.5+m)/2,w=(x+p)/f,_=h+(d-h)*w;return[Math.cos(v)*_,c+w*u,Math.sin(v)*_]};for(let m=0;m<4;m++){let p=y(m,0),v=y(m+1,0);o(p,y(m,1),.076,m<2?e:t),o(p,v,.044),o(p,y(m+1,1),.03),o(v,y(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let u=c*2*Math.PI/17,h=Math.cos(u),d=Math.sin(u);o([1.32*h,5.32,1.32*d],[1.32*h,5.42,1.32*d],.061,s()<.77?16765850:e),o([1.78*h,4.7,1.78*d],[1.78*h,4.99,1.78*d],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let u=11.53-c*.49,h=.38+c*.19;o([-h,u,0],[h,u,0],.034);for(let d of[-1,1])o([d*h,u,0],[d*h,u+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,u,h,d]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let f=(x,y)=>{let m=x*Math.PI/7,p=h*y*Math.cos(m),v=h*y*Math.sin(m),w=h*y*y*.35;return[c+d*(.71*w-.47*p-.51*v),u+.5*w+.86*p,.31+.5*w-.32*p+.79*v]};for(let x=0;x<14;x++)n.tri(f(x,.54),f(x+1,.54),f(0,0),t),n.quad(f(x,.54),f(x+1,.54),f(x+1,1),f(x,1),x%3===1?i:t),x%5===0&&o(f(x,1),[c+d*h*.81,u+h*.58,.31+h*.56],.015);o([0,u-.56,0],f(0,0),.08)}let l=n.mesh();return l.position.x=_l,l}function x1(n){let t=new Sn(1500,1500);t.rotateX(-Math.PI/2);let e=new Te({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${nl}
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
    }`}),i=new ve(t,e);return i.position.y=-u1,i}function _1(n="standard",t=!1){let e=hl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new Ne(47,16/9,.09,850),r=new Ci,o={value:0},a=n==="low"||e.software,l=m1(a?280:n==="high"?720:510),c=g1();r.add(l,c),e.software||r.add(x1(o));let u=e.software?null:e.getContext(),h,d=new B;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function f(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function x(m,p){if(h){if(u.clientWaitSync(h,0,0)===u.TIMEOUT_EXPIRED)return null;u.deleteSync(h),h=null}let v=p1(m);return s.position.set(v.x,v.y,v.z),o.value=p,e.render(r,s),u&&i.isConnected&&(h=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0)),d.set(_l,13,0).project(s),{x:(d.x+1)*.5,y:(1-d.y)*.5}}function y(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();h&&u.deleteSync(h),e.dispose(),i.remove(),i.width=i.height=0}return{draw:x,resize:f,dispose:y,canvas:i,software:!!e.software}}function Fd(n,t=!1){let e=hl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new Ci,r=new vr(16773331,2);r.position.set(-5,8,3);let o=new _r(14085631,6452611,1.7);s.add(r,o);let a=new mr({vertexColors:!0,flatShading:!0,roughness:.88,side:ye}),l=new ve(new he,a),c=new Ne,u=new hi,h=new Je(512,288),d=Array.from({length:4},()=>new xe(0,0,1,0)),f=new Te({uniforms:{flashes:{value:d},glare:{value:1},refl:{value:h.texture},reflecting:{value:!1},resolution:{value:new mt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${nl}
${nh}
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
  }`,side:ye}),x=new ve(new he,f);x.renderOrder=-2,f.depthWrite=!1,l.userData.surface="land",x.userData.surface="water",s.add(l,x);let y=hd(s,f,r,o,n),m=Uf(n);a.onBeforeCompile=T=>{for(let C of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])T.uniforms[C]=f.uniforms[C];T.vertexShader=`varying vec3 groundPoint;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),T.fragmentShader=nh+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=ld(),v=new B,w=new B,_=Kn.standard;s.add(r.target),e.shadowMap.type=Ui,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function b(T){_=rd(T),e.software&&(_=sd(_));let C=Math.min(devicePixelRatio,_.dpr);return e.getPixelRatio()!==C&&e.setPixelRatio(C),h.setSize(_.reflection||1,Math.ceil(_.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=_.shadow===2,r.target.position.set(0,0,0),f.uniforms.glare.value=+!!_.reflection,i.dataset.quality=_.name,_}b();function M(T,C=!0,N=T,P="grid"){let A=p.get(N,JSON.stringify([_.name,P,C]),_.terrainSlots,()=>ud(ad(T,_.terrain),C,new Ct).map((D,O)=>{let I=new he;return I.setAttribute("position",new Ue(D.position,3)),I.setIndex(new Ue(D.indices,1)),O===0&&I.setAttribute("color",new Ue(D.colors,3)),I}));for(let[D,O]of[l,x].entries())O.geometry=A[D],O.visible=O.geometry.index.count>0;i.dataset.terrainHits=p.hits}let g=-1/0;function S(T,C=!0,N=!1){let P=C&&_.reflection>0&&(T.isPerspectiveCamera||_.shadow===2)&&T.position.y>0&&x.visible;if(f.uniforms.reflecting.value=!!P,r.castShadow){let D=f.uniforms.range.value,O=r.shadow.camera;w.copy(r.position),r.target.position.copy(f.uniforms.focus.value),r.position.normalize().multiplyScalar(D*2).add(r.target.position),Object.assign(O,{left:-D,right:D,top:D,bottom:-D,near:.1,far:4*D}),O.updateProjectionMatrix(),e.shadowMap.needsUpdate=!N}f.uniforms.resolution.value.set(i.width,i.height);let A=f.uniforms.clock.value;if(P&&(!N||A<g||A-g>=.8/_.farHz)){g=A;let D=T.isPerspectiveCamera?c:u;D.copy(T,!1),D.position.y*=-1,T.getWorldDirection(v),v.y*=-1,D.lookAt(v.add(D.position)),x.visible=!1,e.setRenderTarget(h);try{e.render(s,D)}finally{e.setRenderTarget(null),x.visible=!0}}e.software?e.render(s,T,N):e.render(s,T),r.castShadow&&r.position.copy(w)}function E(){p.clear(),h.dispose(),m.dispose(),y.dispose(),r.shadow.dispose();for(let T of[l,x])T.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:S,target:h,world:y,stars:m,reflections:d,renderer:e,canvas:i,scene:s,ground:l,ocean:x,terrain:M,configure:b,dispose:E}}function Od(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:rl(n)}function Bd(n,t,e,i,s,r,o,a){let l=o.motion?a:0;n.world.tick(o,l),r.updateMatrixWorld(),n.stars.paint(o,r,l,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,l,o),t.paint(l,i,s,r,o)}function zd(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function pw(n,t=!1){let e=Fd(n,t),{scene:i,renderer:s,canvas:r,ground:o,ocean:a}=e,l=Zr(n),c=new hi(-1,1,1,-1,.1,1e5),u=new B,h=gl(i,[]),d=$c(i),f,x,y,m,p=Kn.standard,v=[],w,_=[],b,M=!1,g=-1/0,S=-1/0,E=!1,T=!1;function C(A){if(A-g<1e3/p.frequency-1){b=requestAnimationFrame(C);return}N(A,T)}function N(A,D=!1){if(g=A,b=0,Bd(e,d,y,f,x,c,m,A/1e3),h.animate(A*.001),w&&(E||A-S>=1e3/p.farHz)){S=A,w.begin(p.density,p.puffs);for(let I of _){if(w.full)break;let F=I.far?Math.floor(A*p.farHz/1e3)/p.farHz:A/1e3;w.damage(I.point,I.size,F,I.heavy,I.fire,I.air?I.heading??0:null)}w.finish()}e.render(c,!0,D);let O=String((w?.count??0)+d.count+(s.weatherCount??0));r.dataset.particles!==O&&(r.dataset.particles=O),M&&(b=requestAnimationFrame(C))}function P({weather:A,basis:D,center:O,width:I,height:F,zoom:z,vertical:k,grid:W,colored:q,items:Z,opacity:H,submerged:K,motion:et,crt:at,quality:J,terrainSource:ct,terrainKey:Dt,reveal:dt=1}){p=e.configure(J),y=Od(A),d.configure(y,p.weather),f=O,x=Math.hypot(I,F)/(z*D.k*D.down)/2,m=e.world.set(y,O,x,at,et,p.name),zd(r,y,m),h.lighting(y?.period,m.cover,m,y),i.fog.density=0,W&&e.terrain(W,q,Dt==null?W:ct,Dt),o.scale.y=k,o.material.transparent=H<1,o.material.opacity=H,a.material.transparent=H<1||K,a.material.opacity=H,a.material.uniforms.tint.value=K?.38:q?1:.55,a.material.uniforms.alpha.value=H*(K?.54:1);let{c:Rt,s:At,k:$,down:ht,up:ft}=D;(r.width!==Math.floor(I*s.getPixelRatio())||r.height!==Math.floor(F*s.getPixelRatio()))&&s.setSize(I,F,!1),c.right=I/(2*z*$),c.left=-c.right,c.top=F/(2*z*$),c.bottom=-c.top,c.position.set(O.x+At*ft*5e4,ht*5e4,O.y+Rt*ft*5e4),c.lookAt(O.x,0,O.y),c.updateProjectionMatrix(),c.updateMatrixWorld(),Z&&(v=Z);let{visible:bt,detailed:vt,medium:qt,wrecks:Bt,culled:tt}=od(v,{basis:D,center:O,width:I,height:F,vertical:k,zoom:z},p);if(dt<.42)for(let xt of bt)xt.form=null,xt.lod="far";if(l.start(I,F,A,O,p.labels),dt>.8)for(let xt of bt)l.caption(I/2+xt.px,F/2+xt.py,xt.name,xt.side,Math.min(F*.26,Math.max(14,xt.extent*.68+6)));l.finish(),h.configure(bt,p.shadow),h.begin(),_=[],S=-1/0,bt.forEach((xt,V)=>{u.set(xt.x,xt.worldY,xt.y),h.set(V,u,xt.size*(xt.form?.kind?Math.min(1,.52+dt*.55):1),xt.flood?.18:0,xt.wreck),!xt.wreck&&(xt.heavy||xt.fire)&&_.push({...xt,point:u.clone()})}),h.finish(),E=_.some(xt=>!xt.far),!w&&_.length&&(w=xl(i,Kn.high.puffs)),Object.assign(r.dataset,{fieldModels:h.models,units:v.length,visibleUnits:bt.length,detailed:vt,medium:qt,culled:tt,wrecks:Bt,smoke:_.filter(xt=>xt.heavy).length});let wt=xt=>xt==="aurora"||xt==="thunderstorm";T=!h.moving&&!_.length&&!wt(y?.base)&&!y?.fronts?.some(xt=>wt(xt.weather)),M=et&&(!s.software&&a.visible||h.moving||_.length>0||d.active()||s.software&&(m.weather!=="clear"||y?.fronts?.length>0)),cancelAnimationFrame(b),N(performance.now())}return{update:P,dispose(){l.dispose(),d.dispose(),M=!1,cancelAnimationFrame(b),h.dispose(),w?.dispose(),e.dispose()}}}function mw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7){let c=Fd(n,a),{scene:u,renderer:h,canvas:d}=c,f=c.configure(o),x=Od(s);c.terrain(t);let y=new Ne(42,1,.1,1e5),m=new dl(y,d),p=$c(u);p.configure(x,f.weather);let v=new Mr(1e3,100,5806509,4884377);v.visible=!1,v.position.set(e[0].x,.05,e[0].y),u.add(v);let w=matchMedia("(prefers-reduced-motion: reduce)"),_,b,M=!1,g=!1,S=!1,E=0,T,C,N;function P(){!b&&!M&&(b=requestAnimationFrame(()=>{b=0;let I={x:m.target.x,y:m.target.z},F=y.position.distanceTo(m.target),z=!w.matches;(!T||I.x!==C.x||I.y!==C.y||F!==N||T.motion!==z)&&(T=c.world.set(x,I,F,r,z,f.name),N=F,C=I,zd(d,x,T),_?.lighting(x?.period,T.cover,T,x)),(g||!S)&&(_?.refresh(),g=!1,S=!0),Bd(c,p,x,I,F,y,T,E*6),c.render(y,e.length<=f.medium),_?.names(),d.dataset.particles=p.count+(h.weatherCount??0)}))}function A(){g=!0,P()}function D(){let I=n.clientWidth||1,F=n.clientHeight||1;h.setSize(I,F,!1),y.aspect=I/F,y.updateProjectionMatrix(),A()}D();let O=new ResizeObserver(D);O.observe(n),m.addEventListener("change",A);try{_=Ld({scene:u,camera:y,controls:m,view:n,renderer:h,schedule:P,units:e,shots:i,profile:f,strength:l,weather:s,reflections:h.software?null:c.reflections})}catch(I){throw O.disconnect(),cancelAnimationFrame(b),m.dispose(),p.dispose(),v.dispose(),c.dispose(),I}return{..._,paint(I,F){E=I,g=!1,_.paint(I,!0,F)},grid(){v.visible=!v.visible,P()},dispose(){M=!0,O.disconnect(),cancelAnimationFrame(b),m.removeEventListener("change",A),v.dispose(),p.dispose(),_.dispose(),c.dispose()}}}export{pw as chart,_1 as makePassage,mw as play,Fd as stage};
