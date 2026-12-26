var Ap=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Zs=new Map;for(let n of Ap)for(let[t,e]of n.options)Zs.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function Ep(){return{day:1,time:"12:00",weather:"clear"}}function Cp(n){if(n===void 0)return Ep();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!Zs.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...Lp(n.climate)}}var Yh=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Zh(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function Jh(n){return Cp({time:n,weather:"clear"}),Zh(Yh(n))}function Yl(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Zh((Yh(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function Kh(n,t){let e=Zs.get(Yl(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var Rp=["white","blue","yellow","orange","red"],Pp=24;function Ip(n){if(!n||typeof n!="object"||Array.isArray(n)||!Zs.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function Lp(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>Pp||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(Ip)}}}function Dp(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Yl(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,f=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*f,dx:c,dy:f,left:r.duration-o})}return i}function qh(n){return n==="high-temperature"||n==="icing"?0:Rp.indexOf(Zs.get(n)?.level)}function $h(n,t,e=t,i=Dp(n)){let s=Yl(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&qh(l.weather)>=qh(s)&&(s=l.weather)}return s}var uo=n=>globalThis.amaTranslate?.(n)??n,jh={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},Np='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Qh={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},fo=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function Up(n,t,e){let i=fo(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Qh[o]??Qh[" "]).forEach((a,l)=>{for(let c=0;c<5;c++)a&16>>c&&s.fillRect(r*6+c,l,1,1)})}else{let r="500 "+t+"px "+Np;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let l=o.data[a];o.data[a]=l<63?0:l<104?147:255}s.putImageData(o,0,0)}return i}function Zl(n,t,e,i,s=!1){let r=Up(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),l=fo(o+20,a+20),c=l.getContext("2d"),f=r.getContext("2d");f.globalCompositeOperation="source-in",c.imageSmoothingEnabled=!1;function h(u,d,g,_,m,p){f.fillStyle=u,f.fillRect(0,0,r.width,r.height),c.globalAlpha=_,c.shadowColor=m,c.shadowBlur=p,c.drawImage(r,10+d,10+g,o,a)}return h("#0c0619",0,1,1,"#090417",5),h("#140822",0,1,.9,"#100916",3),h("#d560bc",-1,0,.46,"#be86f0",9),h("#65a3db",1,0,.44,"#6daedc",4),h(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:l,w:o,h:a}}var Fp=n=>String(n).padStart(2,"0"),Jl=(n,t,e)=>Math.max(t,Math.min(n,e));function po(n,t=!1){let e=fo(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let p=document.getElementById("gazeExit");if(p){let v=Zl(uo("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),S=Zl("<","#f3daff",0,2,!0),x=fo(v.w+38,Math.max(26,v.h+18)),M=x.getContext("2d");M.drawImage(S.sprite,0,Math.round((x.height-14)/2)-10),M.drawImage(v.sprite,19,-1),p.replaceChildren(x)}}n.append(e);let r=[],o,a,l,c,f,h;function u(p,v,S=15,x=1,M=!1){let w=[p,v,S,x,M].join("|"),y=s.get(w);return y||(y=Zl(p,v,S,x,M),s.size>=280&&s.delete(s.keys().next().value),s.set(w,y)),y}function d(p,v,S){i.drawImage(p.sprite,Math.round(v)-10,Math.round(S)-10)}function g(p,v,S,x,M){if(o=p,a=v,c=M,f=M*2,l=0,h=o<670||a<410,e.width!==o||e.height!==a?(e.width=o,e.height=a):i.clearRect(0,0,o,a),r.length=0,t||r.push([o-181,0,o,Math.max(70,a*.05+48)]),!S?.time||o<235||a<135)return;let w=Math.round(Jl(o*.04,16,70)),y=Math.round(Jl(a*.06,15,68)),b=$h({weather:S.base},x,x,S.fronts??[]),C=Jh(S.time).label,T=Kh(b).label,E="DAY "+Fp(S.day??1),D=t||h,P=u(S.time,"#fff4ff",0,D?3:4,!0),A=u(E,"#eedaff",0,D?1.55:2,!0),R=u(uo(T)+"  /  "+uo(C),"#f6e8ff",15,D?1:1.2),U=y+A.h+(D?7:11);d(A,w,y),d(P,w,U),d(R,w-1,U+P.h+(D?4:10));let L=E+" "+S.time+" "+T+" "+C;e.dataset.weather!==L&&(e.dataset.weather=L),r.push([0,0,w+Math.max(P.w,R.w)+20,U+P.h+R.h+17])}function _(p,v,S,x,M=20,w=!1){if(!S||l>=c||p<0||v<0||p>o||v>a||f--<=0)return;let y=jh[x]??jh.unknown,b=Math.max(5,Math.min(32,Math.floor((o-28)/18)));S=uo(S);let C=S.length>b?Array.from(S).slice(0,b-1).join("")+"\u2026":S,T=u(C,y,16,t||h?1:1.17),E=t?12:16,D=w?[[p-T.w/2,a-49]]:[[p+E,v-M-T.h],[p-E-T.w,v-M-T.h],[p+E,v+M],[p-E-T.w,v+M],[p-T.w/2,v-M-T.h-20],[p-T.w/2,v+M+20]];for(let[P,A]of D){let R=Math.round(P),U=Math.round(A);if(!(R<8||U<9||R+T.w>o-7||U+T.h>a-8)&&!r.some(L=>R<L[2]+6&&R+T.w>L[0]-6&&U<L[3]+2&&U+T.h>L[1]-2)){if(r.push([R,U,R+T.w,U+T.h]),!t&&!w){let L=U>v,z=L?1:-1,F=Jl(p,R+2,R+T.w-2),W=L?U-2:U+T.h+1;i.fillStyle=y,i.globalAlpha=.6;let G=Math.max(1,Math.abs(W-v));for(let J=5;J<G;J++)i.fillRect(Math.round(p+(F-p)*J/G),Math.round(v+z*J),1,1);i.globalAlpha=1}d(T,R,U),l++;break}}}function m(){e.dataset.labels=String(l)}return{start:g,caption:_,finish:m,dispose(){s.clear(),e.remove()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,Ic=1,Ou=2;var Qi=1,Bu=2,ks=3,Li=0,an=1,Ee=2,ts=0,zs=1,Vr=2,Lc=3,Dc=4,Aa=5;var es=100,ku=101,zu=102,Vu=103,Gu=104,Hu=200,Ea=201,Wu=202,Xu=203,Nc=204,Gr=205,qu=206,Yu=207,Zu=208,Ju=209,Ku=210,$u=211,ju=212,Qu=213,tf=214,Go=0,Ho=1,Wo=2,Es=3,Xo=4,qo=5,Yo=6,Zo=7,Ca=0,ef=1,nf=2,Jn=0,Uc=1,Fc=2,Oc=3,Bc=4,kc=5,zc=6,Vc=7;var Gc=300,ns=301,Vs=302,Ra=303,Pa=304,Ti=1e3,Xn=1001,Jo=1002,We=1003,sf=1004;var Hr=1005;var Fe=1006,Ia=1007;var Sn=1008;var fn=1009,Hc=1010,Wc=1011,Gs=1012,La=1013,Vn=1014,En=1015,Gn=1016,Da=1017,Na=1018,is=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Hn=1023,ai=1026,ui=1027,Di=1028,Ua=1029,Ni=1030,Fa=1031;var Oa=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ba=35840,ka=35841,za=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,Zr=37490,Ya=37491,Za=37808,Ja=37809,Ka=37810,$a=37811,ja=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,Jr=36285,dl=36286;var lr=2300,Ko=2301,zo=2302,vc=2303,Mc=2400,bc=2401,Sc=2402;var rf=3200;var Kr=0,of=1,fi="",_n="srgb",cr="srgb-linear",hr="linear",ye="srgb";var Vo=7680;var af=519,lf=512,cf=513,hf=514,Jc=515,uf=516,ff=517,Kc=518,$c=519,df=35044,Cn=35048;var jc="300 es",An=2e3,Cs=2001;function Op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=ur("canvas");return n.style.display="block",n}var tu={},Rs=null;function Qc(...n){let t="THREE."+n.shift();Rs?Rs("log",t,...n):console.log(t,...n)}function mf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=mf(n);let t="THREE."+n.shift();if(Rs)Rs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=mf(n);let t="THREE."+n.shift();if(Rs)Rs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ir(...n){let t=n.join(" ");t in tu||(tu[t]=!0,jt(...n))}function gf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xf={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[Es]:qo,[Ho]:Ho,[Yo]:Wo,[Zo]:Zo,[qo]:Es},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,sr=Math.PI/180,Ps=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function th(n,t){return(n%t+t)%t}function kp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zp(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function Vp(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function Gp(n,t=1){return t-Math.abs(th(n,t*2)-t)}function Hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qp(n,t){return n+Math.random()*(t-n)}function Yp(n){return n*(.5-Math.random())}function Zp(n){n!==void 0&&(eu=n);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(n){return n*sr}function Kp(n){return n*Ps}function $p(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function eh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*f,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(n,t){if(t.constructor===Float32Array)return n;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yf(n,t){if(t.constructor===Float32Array)return n;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var di={DEG2RAD:sr,RAD2DEG:Ps,generateUUID:ss,clamp:ae,euclideanModulo:th,mapLinear:kp,inverseLerp:zp,lerp:rr,damp:Vp,pingpong:Gp,smoothstep:Hp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Zp,degToRad:Jp,radToDeg:Kp,isPowerOfTwo:$p,ceilPowerOfTwo:jp,floorPowerOfTwo:eh,setQuaternionFromProperEuler:Qp,normalize:yf,denormalize:_f},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||l!==u||c!==d||f!==g){let m=l*u+c*d+f*g+h*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,l=l*p+u*a,c=c*p+d*a,f=f*p+g*a,h=h*p+_*a}else{l=l*p+u*a,c=c*p+d*a,f=f*p+g*a,h=h*p+_*a;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*h+l*d-c*u,t[e+1]=l*g+f*u+c*h-a*d,t[e+2]=c*g+f*d+a*u-l*h,t[e+3]=f*g-a*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"YZX":this._x=u*f*h+c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h-u*d*g;break;case"XZY":this._x=u*f*h-c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h+u*d*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new k,nu=new Ze,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],S=s[4],x=s[7],M=s[2],w=s[5],y=s[8];return r[0]=o*_+a*v+l*M,r[3]=o*m+a*S+l*w,r[6]=o*p+a*x+l*y,r[1]=c*_+f*v+h*M,r[4]=c*m+f*S+h*w,r[7]=c*p+f*x+h*y,r[2]=u*_+d*v+g*M,r[5]=u*m+d*S+g*w,r[8]=u*p+d*x+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,g=e*h+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*c-f*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new se,iu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var de=tm();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=ur("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var nm=0,Ql=new k,hn=class n extends On{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=Fe,o=Sn,a=Hn,l=fn,c=n.DEFAULT_ANISOTROPY,f=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ss(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Gc;hn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,M=(p+1)/2,w=(f+u)/4,y=(h+_)/4,b=(g+m)/4;return S>x&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=y/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=y/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(u-f)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends On{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,f,h,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,h,u,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,f,h,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,g=a*f,_=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,g=c*f,_=c*h;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,g=c*f,_=c*h;e[0]=u-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*f,d=o*h,g=a*f,_=a*h;e[0]=l*f,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*f,e[4]=_-u*h,e[8]=g*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+g,e[10]=u-_*h}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+_,e[5]=o*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),yi.crossVectors(i,gn),yi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),yi.crossVectors(i,gn)),yi.normalize(),mo.crossVectors(gn,yi),s[0]=yi.x,s[4]=mo.x,s[8]=gn.x,s[1]=yi.y,s[5]=mo.y,s[9]=gn.y,s[2]=yi.z,s[6]=mo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],S=i[7],x=i[11],M=i[15],w=s[0],y=s[4],b=s[8],C=s[12],T=s[1],E=s[5],D=s[9],P=s[13],A=s[2],R=s[6],U=s[10],L=s[14],z=s[3],F=s[7],W=s[11],G=s[15];return r[0]=o*w+a*T+l*A+c*z,r[4]=o*y+a*E+l*R+c*F,r[8]=o*b+a*D+l*U+c*W,r[12]=o*C+a*P+l*L+c*G,r[1]=f*w+h*T+u*A+d*z,r[5]=f*y+h*E+u*R+d*F,r[9]=f*b+h*D+u*U+d*W,r[13]=f*C+h*P+u*L+d*G,r[2]=g*w+_*T+m*A+p*z,r[6]=g*y+_*E+m*R+p*F,r[10]=g*b+_*D+m*U+p*W,r[14]=g*C+_*P+m*L+p*G,r[3]=v*w+S*T+x*A+M*z,r[7]=v*y+S*E+x*R+M*F,r[11]=v*b+S*D+x*U+M*W,r[15]=v*C+S*P+x*L+M*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=l*d-c*u,S=a*d-c*h,x=a*u-l*h,M=o*d-c*f,w=o*u-l*f,y=o*h-a*f;return e*(_*v-m*S+p*x)-i*(g*v-m*M+p*w)+s*(g*S-_*M+p*y)-r*(g*x-_*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-i*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*a-i*o,S=e*l-s*o,x=e*c-r*o,M=i*l-s*a,w=i*c-r*a,y=s*c-r*l,b=f*_-h*g,C=f*m-u*g,T=f*p-d*g,E=h*m-u*_,D=h*p-d*_,P=u*p-d*m,A=v*P-S*D+x*E+M*T-w*C+y*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=(a*P-l*D+c*E)*R,t[1]=(s*D-i*P-r*E)*R,t[2]=(_*y-m*w+p*M)*R,t[3]=(u*w-h*y-d*M)*R,t[4]=(l*T-o*P-c*C)*R,t[5]=(e*P-s*T+r*C)*R,t[6]=(m*x-g*y-p*S)*R,t[7]=(f*y-u*x+d*S)*R,t[8]=(o*D-a*T+c*b)*R,t[9]=(i*T-e*D-r*b)*R,t[10]=(g*w-_*x+p*v)*R,t[11]=(h*x-f*w-d*v)*R,t[12]=(a*C-o*E-l*b)*R,t[13]=(e*E-i*C+s*b)*R,t[14]=(_*S-g*M-m*v)*R,t[15]=(f*M-h*S+u*v)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,g=r*h,_=o*f,m=o*h,p=a*h,v=l*c,S=l*f,x=l*h,M=i.x,w=i.y,y=i.z;return s[0]=(1-(_+p))*M,s[1]=(d+x)*M,s[2]=(g-S)*M,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+S)*y,s[9]=(m-v)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,f=1/a,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=An,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===An)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=An,l=!1){let c=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===An)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ds=new k,Nn=new ie,im=new k(0,0,0),sm=new k(1,1,1),yi=new k,mo=new k,gn=new k,ru=new ie,ou=new Ze,qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,au=new k,ps=new Ze,ti=new ie,go=new k,Js=new k,om=new k,am=new Ze,lu=new k(1,0,0),cu=new k(0,1,0),hu=new k(0,0,1),uu={type:"added"},lm={type:"removed"},ms={type:"childadded",child:null},tc={type:"childremoved",child:null},Oe=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new qn,i=new Ze,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new se}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Js,go,this.up):ti.lookAt(go,Js,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ti),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),ms.child=t,this.dispatchEvent(ms),ms.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=th(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let i=vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return de.workingToColorSpace(Qe.copy(this),t),Math.round(ae(Qe.r*255,0,255))*65536+Math.round(ae(Qe.g*255,0,255))*256+Math.round(ae(Qe.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=_n){de.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(xo);let i=rr(vi.h,xo.h,e),s=rr(vi.s,xo.s,e),r=rr(vi.l,xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Nt;Nt.NAMES=vf;var pr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new k,ei=new k,nc=new k,ni=new k,gs=new k,xs=new k,fu=new k,ic=new k,sc=new k,rc=new k,oc=new we,ac=new we,lc=new we,wi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Un.subVectors(s,e),ei.subVectors(i,e),nc.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ei),l=Un.dot(nc),c=ei.dot(ei),f=ei.dot(nc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,g=(o*f-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),ei.subVectors(t,e),Un.cross(ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Un.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,i),xs.subVectors(r,i),ic.subVectors(t,i);let l=gs.dot(ic),c=xs.dot(ic);if(l<=0&&c<=0)return e.copy(i);sc.subVectors(t,s);let f=gs.dot(sc),h=xs.dot(sc);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(i).addScaledVector(gs,o);rc.subVectors(t,r);let d=gs.dot(rc),g=xs.dot(rc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(xs,a);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return fu.subVectors(r,s),a=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(fu,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),yo.subVectors(this.max,Ks),_s.subVectors(t.a,Ks),ys.subVectors(t.b,Ks),vs.subVectors(t.c,Ks),Mi.subVectors(ys,_s),bi.subVectors(vs,ys),Vi.subVectors(_s,vs);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Vi.y,Vi.x,0];return!cc(e,_s,ys,vs,yo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,_s,ys,vs,yo))?!1:(vo.crossVectors(Mi,bi),e=[vo.x,vo.y,vo.z],cc(e,_s,ys,vs,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,_o=new on,_s=new k,ys=new k,vs=new k,Mi=new k,bi=new k,Vi=new k,Ks=new k,yo=new k,vo=new k,Gi=new k;function cc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gi.fromArray(n,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),f=i.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var De=new k,Mo=new Et,hm=0,Ne=class extends On{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var mr=class extends Ne{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var gr=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new on,$s=new k,hc=new k,Xe=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(hc)),this.expandByPoint($s.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,Tn=new ie,uc=new Oe,Ms=new k,xn=new on,js=new on,Ge=new k,he=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(xn.min,js.min),xn.expandByPoint(Ge),Ge.addVectors(xn.max,js.max),xn.expandByPoint(Ge)):(xn.expandByPoint(js.min),xn.expandByPoint(js.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ge.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Ge.add(Ms)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;let f=new k,h=new k,u=new k,d=new Et,g=new Et,_=new Et,m=new k,p=new k;function v(C,T,E){c[C]=c[T]=c[E]=1,f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),_.fromBufferAttribute(r,E),h.sub(f),u.sub(f),g.sub(d),_.sub(d);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(D),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(D),a[C].add(m),a[T].add(m),a[E].add(m),l[C].add(p),l[T].add(p),l[E].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,T=S.length;C<T;++C){let E=S[C],D=E.start,P=E.count;for(let A=D,R=D+P;A<R;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new k,M=new k,w=new k,y=new k;function b(C){w.fromBufferAttribute(s,C),y.copy(w);let T=a[C];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),M.crossVectors(y,T);let D=M.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,T=i.count;C<T;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,f=new k,h=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let p=0;p<f;p++)u[g++]=c[d++]}return new Ne(u,f,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new k,dm=new k,pm=new se,yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fc.subVectors(i,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,Yn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Gr,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new k,dc=new k,bo=new k,So=new k,Yi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dc.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=So.dot(this.direction),l=-So.dot(bo),c=So.lengthSq(),f=Math.abs(1-o*o),h,u,d,g;if(f>0)if(h=o*l-a,u=o*a-l,g=r*f,h>=0)if(u>=-g)if(u<=g){let _=1/f;h*=_,u*=_,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dc).addScaledVector(bo,u),d}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,S=i.z-o.z,x=Math.abs(l),M=Math.abs(c),w=Math.abs(f),y,b,C,T,E,D,P,A,R,U,L,z;if(x>=M&&x>=w?(C=l,D=h,R=g,z=p,l>=0?(y=c,b=f,T=u,E=d,P=_,A=m,U=v,L=S):(y=f,b=c,T=d,E=u,P=m,A=_,U=S,L=v)):M>=w?(C=c,D=u,R=_,z=v,c>=0?(y=f,b=l,T=d,E=h,P=m,A=g,U=S,L=p):(y=l,b=f,T=h,E=d,P=g,A=m,U=p,L=S)):(C=f,D=d,R=m,z=S,f>=0?(y=l,b=c,T=h,E=u,P=g,A=_,U=p,L=v):(y=c,b=l,T=u,E=h,P=_,A=g,U=v,L=p)),C===0)return null;let F=y/C,W=b/C,G=1/C,J=T-F*D,K=E-W*D,O=P-F*R,X=A-W*R,V=U-F*z,nt=L-W*z,$=V*X-nt*O,at=J*nt-K*V,St=O*K-X*J;if(s){if($<0||at<0||St<0)return null}else if(($<0||at<0||St<0)&&($>0||at>0||St>0))return null;let ot=$+at+St;if(ot===0)return null;let st=G*($*D+at*R+St*z);return(ot>0?st<0:st>0)?null:this.at(st/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new ie,Hi=new Yi,wo=new Xe,pu=new k,To=new k,Ao=new k,Eo=new k,pc=new k,Co=new k,mu=new k,Ro=new k,Ce=class extends Oe{constructor(t=new he,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(pc.fromBufferAttribute(h,t),o?Co.addScaledVector(pc,f):Co.addScaledVector(pc.sub(e),f))}e.add(Co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(wo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(wo,pu)===null||Hi.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(du),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let w=a.getX(x),y=a.getX(x+1),b=a.getX(x+2);s=Po(this,p,t,i,c,f,h,w,y,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Po(this,o,t,i,c,f,h,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let w=x,y=x+1,b=x+2;s=Po(this,p,t,i,c,f,h,w,y,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,S=m+1,x=m+2;s=Po(this,o,t,i,c,f,h,v,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(n,t,e,i,s,r,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:n}}function Po(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,To),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Eo);let f=gm(n,t,e,i,To,Ao,Eo,mu);if(f){let h=new k;wi.getBarycoord(mu,To,Ao,Eo,h),s&&(f.uv=wi.getInterpolatedAttribute(s,a,l,c,h,new Et)),r&&(f.uv1=wi.getInterpolatedAttribute(r,a,l,c,h,new Et)),o&&(f.normal=wi.getInterpolatedAttribute(o,a,l,c,h,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};wi.getNormal(To,Ao,Eo,u.normal),f.face=u,f.barycoord=h}return f}var li=class extends hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=We,f=We,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new ie,gu=new ie,Io=[],xu=new on,xm=new ie,Qs=new Ce,tr=new Xe,ci=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),xu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),tr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(i),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),gu.multiplyMatrices(i,bs),Qs.matrixWorld=gu,Qs.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(s*this.count),s,this.count,Di,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new Xe,_m=new Et(.5,.5),Lo=new k,un=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],S=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-o,d-f,p-g,M-v).normalize(),s[1].setComponents(c+o,d+f,p+g,M+v).normalize(),s[2].setComponents(c+a,d+h,p+_,M+S).normalize(),s[3].setComponents(c-a,d-h,p-_,M-S).normalize(),i)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,p-m,M-x).normalize();else if(s[4].setComponents(c-l,d-u,p-m,M-x).normalize(),e===An)s[5].setComponents(c+l,d+u,p+m,M+x).normalize();else if(e===Cs)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=_m.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new ie,ta=class n{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new un),i[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new un),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var kn=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ea=new k,na=new k,yu=new ie,er=new Yi,Do=new Xe,mc=new k,vu=new k,ia=class extends Oe{constructor(t=new he,e=new kn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ea.fromBufferAttribute(e,s-1),na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ea.distanceTo(na);t.setAttribute("lineDistance",new $t(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;yu.copy(s).invert(),er.copy(t.ray).applyMatrix4(yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=f.getX(_),v=f.getX(_+1),S=No(this,t,er,l,p,v,_);S&&e.push(S)}if(this.isLineLoop){let _=f.getX(g-1),m=f.getX(d),p=No(this,t,er,l,_,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=No(this,t,er,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=No(this,t,er,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function No(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ea.fromBufferAttribute(a,s),na.fromBufferAttribute(a,r),e.distanceSqToSegment(ea,na,mc,vu)>i)return;mc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mc);if(!(c<t.near||c>t.far))return{distance:c,point:vu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Mu=new k,bu=new k,Zn=class extends ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Mu.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Mu.distanceTo(bu);t.setAttribute("lineDistance",new $t(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _r=class extends hn{constructor(t=[],e=ns,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var hi=class extends hn{constructor(t,e,i=Vn,s,r,o,a=We,l=We,c,f=ai,h=1){if(f!==ai&&f!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends hi{constructor(t,e=Vn,i=ns,s,r,o=We,a=We,l,c=ai){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(h,2));function g(_,m,p,v,S,x,M,w,y,b,C){let T=x/y,E=M/b,D=x/2,P=M/2,A=w/2,R=y+1,U=b+1,L=0,z=0,F=new k;for(let W=0;W<U;W++){let G=W*E-P;for(let J=0;J<R;J++){let K=J*T-D;F[_]=K*v,F[m]=G*S,F[p]=A,c.push(F.x,F.y,F.z),F[_]=0,F[m]=0,F[p]=w>0?1:-1,f.push(F.x,F.y,F.z),h.push(J/y),h.push(1-W/b),L+=1}}for(let W=0;W<b;W++)for(let G=0;G<y;G++){let J=u+G+R*W,K=u+G+R*(W+1),O=u+(G+1)+R*(W+1),X=u+(G+1)+R*W;l.push(J,K,X),l.push(K,O,X),z+=6}a.addGroup(d,z,C),d+=z,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mr=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,f=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var sa=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new k,x=new k,M=new k;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],x),d(e[w+2],M),l(S,x,M,v)}function l(v,S,x,M){let w=M+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let C=v.clone().lerp(x,b/w),T=S.clone().lerp(x,b/w),E=w-b;for(let D=0;D<=E;D++)D===0&&b===w?y[b][D]=C:y[b][D]=C.clone().lerp(T,D/E)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){let T=Math.floor(C/2);C%2===0?(u(y[b][T+1]),u(y[b+1][T]),u(y[b][T])):(u(y[b][T+1]),u(y[b+1][T+1]),u(y[b+1][T]))}}function c(v){let S=new k;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function f(){let v=new k;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(x,1-M)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],M=o[v+4],w=Math.max(S,x,M),y=Math.min(S,x,M);w>.9&&y<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let x=v*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let v=new k,S=new k,x=new k,M=new k,w=new Et,y=new Et,b=new Et;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),w.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),M.copy(v).add(S).add(x).divideScalar(3);let E=m(M);_(w,T+0,v,E),_(y,T+2,S,E),_(b,T+4,x,E)}}function _(v,S,x,M){M<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends Mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Ns{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Su=new k,wu=new k,gc=new ih,xc=new ih,_c=new ih,oa=class extends Mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),gc.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,g,_,m),xc.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,g,_,m),_c.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),xc.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),_c.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(gc.calc(l),xc.calc(l),_c.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ym(n,t){let e=1-n;return e*e*t}function vm(n,t){return 2*(1-n)*n*t}function Mm(n,t){return n*n*t}function or(n,t,e,i){return ym(n,t)+vm(n,e)+Mm(n,i)}function bm(n,t){let e=1-n;return e*e*e*t}function Sm(n,t){let e=1-n;return 3*e*e*n*t}function wm(n,t){return 3*(1-n)*n*n*t}function Tm(n,t){return n*n*n*t}function ar(n,t,e,i,s){return bm(n,t)+Sm(n,e)+wm(n,i)+Tm(n,s)}var br=class extends Mn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Mn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends Mn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Mn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zi=class extends Mn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Mn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Tu(a,l.x,c.x,f.x,h.x),Tu(a,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:oa,CubicBezierCurve:br,CubicBezierCurve3:aa,EllipseCurve:Ns,LineCurve:Sr,LineCurve3:la,QuadraticBezierCurve:Zi,QuadraticBezierCurve3:ca,SplineCurve:wr}),ha=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Tr=class extends ha{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Sr(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Zi(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new br(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ns(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ji=class extends Tr{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Tr().fromJSON(s))}return this}};function Am(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Mf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Im(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let f=a,h=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>f&&(f=d),g>h&&(h=g)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return Ar(r,o,e,a,l,c,0),o}function Mf(n,t,e,i,s){let r;if(s===Gm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Au(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Au(o/i|0,n[o],n[o+1],r);return r&&Us(r,r.next)&&(Cr(r),r=r.next),r}function Ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Us(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Fm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Cm(n,i,s,r):Em(n)){t.push(l.i,n.i,c.i),Cr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Rm(Ki(n),t),Ar(n,t,e,i,s,r,2)):o===2&&Pm(n,t,e,i,s,r):Ar(Ki(n),t,e,i,s,r,1);break}}}function Em(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=d&&nr(s,a,r,l,o,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(f,h,u),_=Math.max(a,l,c),m=Math.max(f,h,u),p=Tc(d,g,t,e,i),v=Tc(_,m,t,e,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,f,l,h,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&Pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,f,l,h,c,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Us(i,s)&&Sf(i,e,e.next,s)&&Er(i,s)&&Er(s,i)&&(t.push(i.i,e.i,s.i),Cr(e),Cr(e.next),e=n=s),e=e.next}while(e!==n);return Ki(e)}function Pm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&km(o,a)){let l=wf(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Ar(o,t,e,i,s,r,0),Ar(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Im(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Mf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Bm(c))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Dm(s[r],e);return e}function Lm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Dm(n,t){let e=Nm(n,t);if(!e)return t;let i=wf(e,n);return Ki(i,i.next),Ki(e,e.next)}function Nm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Us(n,e))return e;do{if(Us(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&bf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Er(e,n)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Um(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Um(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function Fm(n,t,e,i){let s=n;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Om(s)}function Om(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Tc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function nr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&bf(n,t,e,i,s,r,o,a)}function km(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!zm(n,t)&&(Er(n,t)&&Er(t,n)&&Vm(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Us(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Us(n,t){return n.x===t.x&&n.y===t.y}function Sf(n,t,e,i){let s=Fo(Pe(n,t,e)),r=Fo(Pe(n,t,i)),o=Fo(Pe(e,i,n)),a=Fo(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Uo(n,e,t)||r===0&&Uo(n,i,t)||o===0&&Uo(e,n,i)||a===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fo(n){return n>0?1:n<0?-1:0}function zm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Er(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function Vm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function wf(n,t){let e=Ac(n.i,n.x,n.y),i=Ac(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Au(n,t,e,i){let s=Ac(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ac(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ec=class{static triangulate(t,e,i=2){return Am(t,e,i)}},Xi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Eu(t),Cu(i,t);let o=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cu(i,e[l]);let a=Ec.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Eu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rr=class n extends he{constructor(t=new Ji([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Hm,S,x=!1,M,w,y,b;if(p){S=p.getSpacedPoints(f),x=!0,u=!1;let j=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(f,j),w=new k,y=new k,b=new k}u||(m=0,d=0,g=0,_=0);let C=a.extractPoints(c),T=C.shape,E=C.holes;if(!Xi.isClockWise(T)){T=T.reverse();for(let j=0,Q=E.length;j<Q;j++){let et=E[j];Xi.isClockWise(et)&&(E[j]=et.reverse())}}function P(j){let et=10000000000000001e-36,it=j[0];for(let gt=1;gt<=j.length;gt++){let ft=gt%j.length,bt=j[ft],Bt=bt.x-it.x,Yt=bt.y-it.y,te=Bt*Bt+Yt*Yt,q=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(it.x),Math.abs(it.y)),kt=et*q*q;if(te<=kt){j.splice(ft,1),gt--;continue}it=bt}}P(T),E.forEach(P);let A=E.length,R=T;for(let j=0;j<A;j++){let Q=E[j];T=T.concat(Q)}function U(j,Q,et){return Q||ne("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Q,et)}let L=T.length;function z(j,Q,et){let it,gt,ft,bt=j.x-Q.x,Bt=j.y-Q.y,Yt=et.x-j.x,te=et.y-j.y,q=bt*bt+Bt*Bt,kt=bt*te-Bt*Yt;if(Math.abs(kt)>Number.EPSILON){let It=Math.sqrt(q),Xt=Math.sqrt(Yt*Yt+te*te),wt=Q.x-Bt/It,ce=Q.y+bt/It,Vt=et.x-te/Xt,Ht=et.y+Yt/Xt,B=((Vt-wt)*te-(Ht-ce)*Yt)/(bt*te-Bt*Yt);it=wt+bt*B-j.x,gt=ce+Bt*B-j.y;let I=it*it+gt*gt;if(I<=2)return new Et(it,gt);ft=Math.sqrt(I/2)}else{let It=!1;bt>Number.EPSILON?Yt>Number.EPSILON&&(It=!0):bt<-Number.EPSILON?Yt<-Number.EPSILON&&(It=!0):Math.sign(Bt)===Math.sign(te)&&(It=!0),It?(it=-Bt,gt=bt,ft=Math.sqrt(q)):(it=bt,gt=Bt,ft=Math.sqrt(q/2))}return new Et(it/ft,gt/ft)}let F=[];for(let j=0,Q=R.length,et=Q-1,it=j+1;j<Q;j++,et++,it++)et===Q&&(et=0),it===Q&&(it=0),F[j]=z(R[j],R[et],R[it]);let W=[],G,J=F.concat();for(let j=0,Q=A;j<Q;j++){let et=E[j];G=[];for(let it=0,gt=et.length,ft=gt-1,bt=it+1;it<gt;it++,ft++,bt++)ft===gt&&(ft=0),bt===gt&&(bt=0),G[it]=z(et[it],et[ft],et[bt]);W.push(G),J=J.concat(G)}let K;if(m===0)K=Xi.triangulateShape(R,E);else{let j=[],Q=[];for(let et=0;et<m;et++){let it=et/m,gt=d*Math.cos(it*Math.PI/2),ft=g*Math.sin(it*Math.PI/2)+_;for(let bt=0,Bt=R.length;bt<Bt;bt++){let Yt=U(R[bt],F[bt],ft);at(Yt.x,Yt.y,-gt),it===0&&j.push(Yt)}for(let bt=0,Bt=A;bt<Bt;bt++){let Yt=E[bt];G=W[bt];let te=[];for(let q=0,kt=Yt.length;q<kt;q++){let It=U(Yt[q],G[q],ft);at(It.x,It.y,-gt),it===0&&te.push(It)}it===0&&Q.push(te)}}K=Xi.triangulateShape(j,Q)}let O=K.length,X=g+_;for(let j=0;j<L;j++){let Q=u?U(T[j],J[j],X):T[j];x?(y.copy(M.normals[0]).multiplyScalar(Q.x),w.copy(M.binormals[0]).multiplyScalar(Q.y),b.copy(S[0]).add(y).add(w),at(b.x,b.y,b.z)):at(Q.x,Q.y,0)}for(let j=1;j<=f;j++)for(let Q=0;Q<L;Q++){let et=u?U(T[Q],J[Q],X):T[Q];x?(y.copy(M.normals[j]).multiplyScalar(et.x),w.copy(M.binormals[j]).multiplyScalar(et.y),b.copy(S[j]).add(y).add(w),at(b.x,b.y,b.z)):at(et.x,et.y,h/f*j)}for(let j=m-1;j>=0;j--){let Q=j/m,et=d*Math.cos(Q*Math.PI/2),it=g*Math.sin(Q*Math.PI/2)+_;for(let gt=0,ft=R.length;gt<ft;gt++){let bt=U(R[gt],F[gt],it);at(bt.x,bt.y,h+et)}for(let gt=0,ft=E.length;gt<ft;gt++){let bt=E[gt];G=W[gt];for(let Bt=0,Yt=bt.length;Bt<Yt;Bt++){let te=U(bt[Bt],G[Bt],it);x?at(te.x,te.y+S[f-1].y,S[f-1].x+et):at(te.x,te.y,h+et)}}}V(),nt();function V(){let j=s.length/3;if(u){let Q=0,et=L*Q;for(let it=0;it<O;it++){let gt=K[it];St(gt[2]+et,gt[1]+et,gt[0]+et)}Q=f+m*2,et=L*Q;for(let it=0;it<O;it++){let gt=K[it];St(gt[0]+et,gt[1]+et,gt[2]+et)}}else{for(let Q=0;Q<O;Q++){let et=K[Q];St(et[2],et[1],et[0])}for(let Q=0;Q<O;Q++){let et=K[Q];St(et[0]+L*f,et[1]+L*f,et[2]+L*f)}}i.addGroup(j,s.length/3-j,0)}function nt(){let j=s.length/3,Q=0;$(R,Q),Q+=R.length;for(let et=0,it=E.length;et<it;et++){let gt=E[et];$(gt,Q),Q+=gt.length}i.addGroup(j,s.length/3-j,1)}function $(j,Q){let et=j.length;for(;--et>=0;){let it=et,gt=et-1;gt<0&&(gt=j.length-1);for(let ft=0,bt=f+m*2;ft<bt;ft++){let Bt=L*ft,Yt=L*(ft+1),te=Q+it+Bt,q=Q+gt+Bt,kt=Q+gt+Yt,It=Q+it+Yt;ot(te,q,kt,It)}}}function at(j,Q,et){l.push(j),l.push(Q),l.push(et)}function St(j,Q,et){st(j),st(Q),st(et);let it=s.length/3,gt=v.generateTopUV(i,s,it-3,it-2,it-1);ut(gt[0]),ut(gt[1]),ut(gt[2])}function ot(j,Q,et,it){st(j),st(Q),st(it),st(Q),st(et),st(it);let gt=s.length/3,ft=v.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);ut(ft[0]),ut(ft[1]),ut(ft[3]),ut(ft[1]),ut(ft[2]),ut(ft[3])}function st(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Wm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wc[s.type]().fromJSON(s)),new n(i,t.options)}},Hm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-h),new Et(u,1-g),new Et(_,1-p)]:[new Et(a,1-l),new Et(f,1-h),new Et(d,1-g),new Et(m,1-p)]}};function Wm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class n extends sa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zn=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=t/a,u=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){let v=p*u-o;for(let S=0;S<c;S++){let x=S*h-r;g.push(x,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,x=v+c*(p+1),M=v+1+c*(p+1),w=v+1+c*p;d.push(S,x,w),d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ir=class n extends he{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],h=t,u=(e-t)/s,d=new k,g=new Et;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,x=v+i+1,M=v+i+2,w=v+1;a.push(S,x,w),a.push(x,M,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fs=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new k,u=new k,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],S=p/i,x=o+S*a,M=t*Math.cos(x),w=Math.sqrt(t*t-M*M),y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let C=b/e,T=s+C*r;h.x=-w*Math.cos(T),h.y=M,h.z=w*Math.sin(T),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(C+y,1-S),v.push(c++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=f[p][v+1],x=f[p][v],M=f[p+1][v],w=f[p+1][v+1];(p!==0||o>0)&&d.push(S,x,w),(p!==i-1||l<Math.PI)&&d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Lr=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],h=[],u=new k,d=new k,g=new k;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),f.push(g.x,g.y,g.z),h.push(p/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,x=(s+1)*_+m;l.push(p,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ru(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ru(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Tf={clone:rs,merge:tn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $i=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fa=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ai=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Ai{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-i;break;case Sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*i-e;break;case Sc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let M=0;M!==a;++M)r[M]=p*o[f+M]+v*o[c+M]+S*o[l+M]+x*o[h+M];return r}},ma=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},ga=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Ai{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,h=this.outTangents;if(!f||!h){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=d*u+g*2,v=h[p],S=h[p+1],x=t*u+g*2,M=f[x],w=f[x+1],y=Jm(i,e,v,M,s);r[g]=Af(y,_,S,w,m)}return r}};function Af(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Zm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Jm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Af(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Zm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oo(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oo(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let g=0;g!==i;++g){let _=e[h+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Iu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ko;var Ei=class extends bn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=lr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};_a.prototype.ValueTypeName="color";var ya=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};ya.prototype.ValueTypeName="number";var va=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends bn{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=lr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends bn{constructor(t,e,i,s){super(t,e,i,s)}};Ma.prototype.ValueTypeName="vector";var ba=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new ba,Sa=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new ie,Lu=new k,Du=new k,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new un,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new k,ko=new Ze,Wn=new k,Or=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,ko,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bo,ko,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new k,Nu=new Et,Uu=new Et,He=class extends Or{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ri=class extends Or{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cc=class extends wa{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ji=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Ts=1,Os=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new He(ws,Ts,t,e);r.layers=this.layers,this.add(r);let o=new He(ws,Ts,t,e);o.layers=this.layers,this.add(o);let a=new He(ws,Ts,t,e);a.layers=this.layers,this.add(a);let l=new He(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new He(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ta=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",Km=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",$m="[^"+rh.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",oh),Qm=/(WCOD+)?/.source.replace("WCOD",$m),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),n0=new RegExp("^"+jm+Qm+t0+e0+"$"),i0=["material","materials","bones","map"],Rc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Rc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var Bs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var kr=class extends Zn{constructor(t=10,e=10,i=4473924,s=8947848){i=new Nt(i),s=new Nt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let _=u===r?i:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}let f=new he;f.setAttribute("position",new $t(l,3)),f.setAttribute("color",new $t(c,3));let h=new kn({vertexColors:!0,toneMapped:!1});super(f,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var zr=class extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ah(n,t,e,i){let s=s0(i);switch(e){case Yc:return n*t;case Di:return n*t/s.components*s.byteLength;case Ua:return n*t/s.components*s.byteLength;case Ni:return n*t*2/s.components*s.byteLength;case Fa:return n*t*2/s.components*s.byteLength;case Zc:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Oa:return n*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(n,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(n,8)*Math.max(t,8)/2;case Ga:case Ha:case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Zr:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jr:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(n){switch(n){case fn:case Hc:return{byteLength:1,components:1};case Gs:case Wc:case Gn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Vn:case La:case En:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function o0(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){let g=h[u],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:a0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:E0,color_pars_vertex:C0,color_vertex:R0,common:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:N0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:k0,envmap_pars_fragment:z0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:j0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tg,lights_phong_fragment:eg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:og,lights_fragment_end:ag,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:vg,morphnormal_vertex:Mg,morphtarget_pars_vertex:bg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Eg,normal_vertex:Cg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ng,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:kg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:qg,skinning_pars_vertex:Yg,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:$g,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:_1,linedashed_frag:y1,meshbasic_vert:v1,meshbasic_frag:M1,meshlambert_vert:b1,meshlambert_frag:S1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:E1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:P1,meshphysical_frag:I1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:N1,points_frag:U1,shadow_vert:F1,shadow_frag:O1,sprite_vert:B1,sprite_frag:k1},Ot={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},$n={basic:{uniforms:tn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:tn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:tn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:tn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:tn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Nt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:tn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:tn([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:tn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:tn([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:tn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:tn([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:tn([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:tn([Ot.lights,Ot.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};$n.physical={uniforms:tn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var pl={r:0,b:0,g:0},z1=new ie,Kf=new se;Kf.set(-1,0,0,0,1,0,0,0,1);function V1(n,t,e,i,s,r){let o=new Nt(0),a=s===!0?0:1,l,c,f=null,h=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(v){let S=!1,x=d(v);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ce(new Ds(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:rs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,(f!==x||h!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ce(new zn(2,2),new Ue({name:"BackgroundMaterial",uniforms:rs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(pl,sh(n)),e.buffers.color.setClear(pl.r,pl.g,pl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:_,dispose:p}}function G1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(E,D,P,A,R){let U=!1,L=h(E,A,P,D);r!==L&&(r=L,c(r.object)),U=d(E,A,P,R),U&&g(E,A,P,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(E,D,P,A),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function h(E,D,P,A){let R=A.wireframe===!0,U=i[D.id];U===void 0&&(U={},i[D.id]=U);let L=E.isInstancedMesh===!0?E.id:0,z=U[L];z===void 0&&(z={},U[L]=z);let F=z[P.id];F===void 0&&(F={},z[P.id]=F);let W=F[R];return W===void 0&&(W=u(l()),F[R]=W),W}function u(E){let D=[],P=[],A=[];for(let R=0;R<e;R++)D[R]=0,P[R]=0,A[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:A,object:E,attributes:{},index:null}}function d(E,D,P,A){let R=r.attributes,U=D.attributes,L=0,z=P.getAttributes();for(let F in z)if(z[F].location>=0){let G=R[F],J=U[F];if(J===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),G===void 0||G.attribute!==J||J&&G.data!==J.data)return!0;L++}return r.attributesNum!==L||r.index!==A}function g(E,D,P,A){let R={},U=D.attributes,L=0,z=P.getAttributes();for(let F in z)if(z[F].location>=0){let G=U[F];G===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(G=E.instanceColor));let J={};J.attribute=G,G&&G.data&&(J.data=G.data),R[F]=J,L++}r.attributes=R,r.attributesNum=L,r.index=A}function _(){let E=r.newAttributes;for(let D=0,P=E.length;D<P;D++)E[D]=0}function m(E){p(E,0)}function p(E,D){let P=r.newAttributes,A=r.enabledAttributes,R=r.attributeDivisors;P[E]=1,A[E]===0&&(n.enableVertexAttribArray(E),A[E]=1),R[E]!==D&&(n.vertexAttribDivisor(E,D),R[E]=D)}function v(){let E=r.newAttributes,D=r.enabledAttributes;for(let P=0,A=D.length;P<A;P++)D[P]!==E[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function S(E,D,P,A,R,U,L){L===!0?n.vertexAttribIPointer(E,D,P,R,U):n.vertexAttribPointer(E,D,P,A,R,U)}function x(E,D,P,A){_();let R=A.attributes,U=P.getAttributes(),L=D.defaultAttributeValues;for(let z in U){let F=U[z];if(F.location>=0){let W=R[z];if(W===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let G=W.normalized,J=W.itemSize,K=t.get(W);if(K===void 0)continue;let O=K.buffer,X=K.type,V=K.bytesPerElement,nt=X===n.INT||X===n.UNSIGNED_INT||W.gpuType===La;if(W.isInterleavedBufferAttribute){let $=W.data,at=$.isInterleavedBuffer===!0?$.stride:$.itemSize,St=W.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)p(F.location+ot,$.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<F.locationSize;ot++)m(F.location+ot);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ot=0;ot<F.locationSize;ot++)S(F.location+ot,J/F.locationSize,X,G,at*V,(St+J/F.locationSize*ot)*V,nt)}else{if(W.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)p(F.location+$,W.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);n.bindBuffer(n.ARRAY_BUFFER,O);for(let $=0;$<F.locationSize;$++)S(F.location+$,J/F.locationSize,X,G,J*V,J/F.locationSize*$*V,nt)}}else if(L!==void 0){let G=L[z];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(F.location,G);break;case 3:n.vertexAttrib3fv(F.location,G);break;case 4:n.vertexAttrib4fv(F.location,G);break;default:n.vertexAttrib1fv(F.location,G)}}}}v()}function M(){C();for(let E in i){let D=i[E];for(let P in D){let A=D[P];for(let R in A){let U=A[R];for(let L in U)f(U[L].object),delete U[L];delete A[R]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let D=i[E.id];for(let P in D){let A=D[P];for(let R in A){let U=A[R];for(let L in U)f(U[L].object),delete U[L];delete A[R]}}delete i[E.id]}function y(E){for(let D in i){let P=i[D];for(let A in P){let R=P[A];if(R[E.id]===void 0)continue;let U=R[E.id];for(let L in U)f(U[L].object),delete U[L];delete R[E.id]}}}function b(E){for(let D in i){let P=i[D],A=E.isInstancedMesh===!0?E.id:0,R=P[A];if(R!==void 0){for(let U in R){let L=R[U];for(let z in L)f(L[z].object),delete L[z];delete R[U]}delete P[A],Object.keys(P).length===0&&delete i[D]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function H1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Hn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==fn&&y!==En&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(jt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:M,samples:w}}function X1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let v=r?0:i,S=v*4,x=p.clippingState||null;l.value=x,x=f(g,u,S,d);for(let M=0;M!==S;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==_;++S,x+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Qr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:ts});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Sn&&(e.minFilter=Fe),new Os(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Cf=256,q1=3,Y1=20,$f=256,jf=16,Z1=3,J1=new k,K1=new Nt,gl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Ce(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=J1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(K1));let m=new Os(i,s,f);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cf,eh(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Vs?this._setSize(t.image.length===0?Cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rf(t,!1,!1),i=Math.log2(t)-q1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$1(),this._integrationMaterial=j1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Z1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Rf(n,t,e){return new Qr(n,{minFilter:Sn,generateMipmaps:t,type:Gn,colorSpace:cr,depthBuffer:e})}function to(n,t,e){return new Ue({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:an,blending:ts,depthTest:!1,depthWrite:!1})}function $1(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function j1(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function Q1(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y1}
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
	`)}function Pf(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ra||d===Pa)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Qr(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Ra||d===Pa,_=d===ns||d===Vs;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new gl(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new gl(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,d){return d===Ra?u.mapping=ns:d===Pa&&(u.mapping=Vs),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ex(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ir("WebGLRenderer: "+i+" extension not supported."),s}}}function nx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function f(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?xr:gr,x=new S(Math.ceil(v/3)*6,1),M=x.array;if(_!==null){let y=_.array;p=_.version;for(let b=0,C=0;b<v;b+=3){let T=y[b+0],E=y[b+1],D=y[b+2];M[C++]=T,M[C++]=E,M[C++]=E,M[C++]=D,M[C++]=D,M[C++]=T}}else{p=m.version;for(let y=0,b=0;y<v;y+=3){let C=y+0,T=y+1,E=y+2;M[b++]=C,M[b++]=T,M[b++]=T,M[b++]=E,M[b++]=E,M[b++]=C}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function ix(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function c(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*o,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function sx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rx(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*M*4*h),y=new fr(w,x,M,h);y.type=En,y.needsUpdate=!0;let b=S*4;for(let T=0;T<h;T++){let E=m[T],D=p[T],P=v[T],A=x*M*4*T;for(let R=0;R<E.count;R++){let U=R*b;d===!0&&(s.fromBufferAttribute(E,R),w[A+U+0]=s.x,w[A+U+1]=s.y,w[A+U+2]=s.z,w[A+U+3]=0),g===!0&&(s.fromBufferAttribute(D,R),w[A+U+4]=s.x,w[A+U+5]=s.y,w[A+U+6]=s.z,w[A+U+7]=0),_===!0&&(s.fromBufferAttribute(P,R),w[A+U+8]=s.x,w[A+U+9]=s.y,w[A+U+10]=s.z,w[A+U+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:y,size:new Et(x,M)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ox(n,t,e,i,s){let r=new WeakMap;function o(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var ax={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function lx(n,t,e,i,s,r){let o=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new he;f.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new $t([0,2,0,0,2,0],2));let h=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(f,h),d=new Ri(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,S=[],x=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(M,w)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let w=o.width,y=o.height;S.length>0&&a===null&&(a=new rn(w,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(w,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new hi(w,y),r===!0&&(c.format=ui,c.type=is)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<S.length;C++){let T=S[C];T.setSize&&T.setSize(w,y),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===Jn&&S.length===0)return!1;if(v=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return x===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Jn,!0},this.hasRenderPass=function(){return x},this.end=function(M,w){M.toneMapping=p,m=!0;let y=o,b=a;for(let C=0;C<S.length;C++){let T=S[C];T.enabled!==!1&&(T.render(M,b,y,w),T.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,h.defines={},de.getTransfer(g)===ye&&(h.defines.SRGB_TRANSFER="");let C=ax[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(v),M.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var Qf=new hn,td=new hi(1,1),ed=new yr(1),nd=new fr,id=new Qo,sd=new _r,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _l(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),ke(e,i)}}function px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),ke(e,i)}}function mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),ke(e,i)}}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function yl(n){return n.version===0&&(n.compareFunction=$c,n.needsUpdate=!0),n}function wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yl(td):r=Qf,e.setTexture2D(t||r,s)}function Tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||id,s)}function Ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yl(ed):r=sd,e.setTextureCube(t||r,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nd,s)}function Cx(n){switch(n){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}function Rx(n,t){n.uniform1fv(this.addr,t)}function Px(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Ix(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function Lx(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function Dx(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nx(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ux(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fx(n,t){n.uniform1iv(this.addr,t)}function Ox(n,t){n.uniform2iv(this.addr,t)}function Bx(n,t){n.uniform3iv(this.addr,t)}function kx(n,t){n.uniform4iv(this.addr,t)}function zx(n,t){n.uniform1uiv(this.addr,t)}function Vx(n,t){n.uniform2uiv(this.addr,t)}function Gx(n,t){n.uniform3uiv(this.addr,t)}function Hx(n,t){n.uniform4uiv(this.addr,t)}function Wx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yl(td):o=Qf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Xx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||id,r[o])}function qx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yl(ed):o=sd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Yx(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nd,r[o])}function Zx(n){switch(n){case 5126:return Rx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Vx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cx(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function Jx(n,t,e){let i=n.name,s=i.length;for(lh.lastIndex=0;;){let r=lh.exec(i),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(e,c===void 0?new hh(a,n,t):new uh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new fh(a),Of(e,h)),e=h}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Jx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Kx=37297,$x=0;function jx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var kf=new se;function Qx(n){de._getMatrix(kf,de.workingColorSpace,n);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case hr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jx(n.getShaderSource(t),a)}else return r}function t_(n,t){let e=Qx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e_={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[Bc]:"ACESFilmic",[zc]:"AgX",[Vc]:"Neutral",[kc]:"Custom"};function n_(n,t){let e=e_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new k;function i_(){de.getLuminanceCoefficients(ml);let n=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function r_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function jr(n){return n!==""}function Vf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(a_,l_)}function l_(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace(c_,h_)}function h_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var u_={[Qi]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function f_(n){return u_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[Vs]:"ENVMAP_MODE_REFRACTION"};function p_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function g_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":m_[n.combine]||"ENVMAP_BLENDING_NONE"}function x_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=p_(e),h=g_(e),u=s_(e),d=r_(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(_=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?le.tonemapping_pars_fragment:"",e.toneMapping!==Jn?n_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),o=dh(o),o=Vf(o,e),o=Gf(o,e),a=dh(a),a=Vf(a,e),a=Gf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,S=p+m+a,x=Bf(s,s.VERTEX_SHADER,v),M=Bf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",A=E.trim(),R=D.trim(),U=P.trim(),L=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,M);else{let F=zf(s,x,"vertex"),W=zf(s,M,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+F+`
`+W)}else A!==""?jt("WebGLProgram: Program Info Log:",A):(R===""||U==="")&&(z=!1);z&&(T.diagnostics={runnable:L,programLog:A,vertexShader:{log:R,prefix:_},fragmentShader:{log:U,prefix:m}})}s.deleteShader(x),s.deleteShader(M),y=new Hs(s,g),b=o_(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Kx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var __=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function y_(n){return n===Ni||n===Zr||n===Jr}function v_(n,t,e,i,s,r){let o=new dr,a=new ph,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,C,T,E,D){let P=T.fog,A=E.geometry,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,L=t.get(y.envMap||R,U),z=u[y.type],F=i.precision;y.precision!==null&&(F=i.getMaxPrecision(y.precision),F!==y.precision&&jt("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,G=W!==void 0?W.length:0,J=0;A.morphAttributes.position!==void 0&&(J=1),A.morphAttributes.normal!==void 0&&(J=2),A.morphAttributes.color!==void 0&&(J=3);let K,O,X,V;if(z){let Mt=$n[z];K=Mt.vertexShader,O=Mt.fragmentShader}else{K=y.vertexShader,O=y.fragmentShader;let Mt=a.getVertexShaderStage(y),ee=a.getFragmentShaderStage(y);a.update(y,Mt,ee),X=Mt.id,V=ee.id}let nt=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),at=E.isInstancedMesh===!0,St=E.isBatchedMesh===!0,ot=!!y.map,st=!!y.matcap,ut=!!L,j=ut&&L.isPMREMTexture===!0,Q=!!y.aoMap,et=!!y.lightMap,it=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,ft=!!y.displacementMap,bt=!!y.emissiveMap,Bt=!!y.metalnessMap,Yt=!!y.roughnessMap,te=y.anisotropy>0,q=y.clearcoat>0,kt=y.diffuseRoughness>0,It=y.dispersion>0,Xt=y.retroreflectivity>0,wt=y.iridescence>0,ce=y.sheen>0,Vt=y.transmission>0,Ht=te&&!!y.anisotropyMap,B=q&&!!y.clearcoatMap,I=q&&!!y.clearcoatNormalMap,tt=q&&!!y.clearcoatRoughnessMap,vt=kt&&!!y.diffuseRoughnessMap,mt=wt&&!!y.iridescenceMap,Tt=wt&&!!y.iridescenceThicknessMap,Lt=ce&&!!y.sheenColorMap,ht=ce&&!!y.sheenRoughnessMap,_t=!!y.specularMap,Dt=!!y.specularColorMap,Y=!!y.specularIntensityMap,xt=Vt&&!!y.transmissionMap,dt=Vt&&!!y.thicknessMap,Rt=!!y.gradientMap,Ct=!!y.alphaMap,H=y.alphaTest>0,yt=!!y.alphaHash,Pt=!!y.extensions,pt=Jn;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(pt=n.toneMapping);let At=j?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Wt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:O,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:V,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:St,batchingColor:St&&E._colorsTexture!==null,instancing:at,instancingColor:at&&E.instanceColor!==null,instancingMorph:at&&E.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ot,matcap:st,envMap:ut,envMapMode:ut&&L.mapping,envMapPMREM:j,envMapMaxLod:j?At.length-1:null,envMapSize:j?At[0].width:null,aoMap:Q,lightMap:et,bumpMap:it,normalMap:gt,displacementMap:ft,emissiveMap:bt,normalMapObjectSpace:gt&&y.normalMapType===of,normalMapTangentSpace:gt&&y.normalMapType===Kr,packedNormalMap:gt&&y.normalMapType===Kr&&y_(y.normalMap.format),metalnessMap:Bt,roughnessMap:Yt,anisotropy:te,anisotropyMap:Ht,clearcoat:q,clearcoatMap:B,clearcoatNormalMap:I,clearcoatRoughnessMap:tt,diffuseRoughness:kt,diffuseRoughnessMap:vt,dispersion:It,retroreflection:Xt,iridescence:wt,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:ce,sheenColorMap:Lt,sheenRoughnessMap:ht,specularMap:_t,specularColorMap:Dt,specularIntensityMap:Y,transmission:Vt,transmissionMap:xt,thicknessMap:dt,gradientMap:Rt,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:H,alphaHash:yt,combine:y.combine,mapUv:ot&&d(y.map.channel),aoMapUv:Q&&d(y.aoMap.channel),lightMapUv:et&&d(y.lightMap.channel),bumpMapUv:it&&d(y.bumpMap.channel),normalMapUv:gt&&d(y.normalMap.channel),displacementMapUv:ft&&d(y.displacementMap.channel),emissiveMapUv:bt&&d(y.emissiveMap.channel),metalnessMapUv:Bt&&d(y.metalnessMap.channel),roughnessMapUv:Yt&&d(y.roughnessMap.channel),anisotropyMapUv:Ht&&d(y.anisotropyMap.channel),clearcoatMapUv:B&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(y.sheenRoughnessMap.channel),specularMapUv:_t&&d(y.specularMap.channel),specularColorMapUv:Dt&&d(y.specularColorMap.channel),specularIntensityMapUv:Y&&d(y.specularIntensityMap.channel),transmissionMapUv:xt&&d(y.transmissionMap.channel),thicknessMapUv:dt&&d(y.thicknessMap.channel),alphaMapUv:Ct&&d(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(gt||te),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!A.attributes.uv&&(ot||Ct),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:ot&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&de.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ee,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=u[y.type],C;if(b){let T=$n[b];C=Tf.clone(T.uniforms)}else C=y.uniforms;return C}function S(y,b){let C=f.get(b);return C!==void 0?++C.usedTimes:(C=new x_(n,b,y,s),c.push(C),f.set(b,C)),C}function x(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:w}}function M_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,_,m,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=p),t++,v}function l(u,d,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let S=a(u,d,g,_,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,d,g,_,m,p){let v=a(u,d,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function f(u,d){e.length>1&&e.sort(u||b_),i.length>1&&i.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function h(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function S_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new qf,n.set(i,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function w_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Nt};break;case"SpotLight":e={position:new k,direction:new k,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function T_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A_=0;function E_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C_(n){let t=new w_,e=T_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ie,o=new ie;function a(c){let f=0,h=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,S=0,x=0,M=0,w=0,y=0,b=0,C=0,T=0;c.sort(E_);for(let D=0,P=c.length;D<P;D++){let A=c[D],R=A.color,U=A.intensity,L=A.distance,z=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ni?z=A.shadow.map.texture:z=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)f+=R.r*U,h+=R.g*U,u+=R.b*U;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],U);T++}else if(A.isSunLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=G,i.sunShadowMap[g]=z;let J=W.getViewportCount();for(let K=0;K<J;K++)i.sunShadowMatrix[_+K]=W.getMatrix(K),i.sunShadowCascade[_+K]=W._cascadeData[K];_+=J,g++}i.sun[d]=F,d++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=A.shadow.matrix,M++}i.directional[m]=F,m++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(R).multiplyScalar(U),F.distance=L,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[v]=F;let W=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,W.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[v]=W.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=z,y++}v++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(R).multiplyScalar(U),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=F,S++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let W=A.shadow,G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=A.shadow.matrix,w++}i.point[p]=F,p++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(U),F.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[x]=F,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==x||E.numSunShadows!==g||E.numDirectionalShadows!==M||E.numPointShadows!==w||E.numSpotShadows!==y||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,E.sunLength=d,E.directionalLength=m,E.pointLength=p,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=x,E.numSunShadows=g,E.numDirectionalShadows=M,E.numPointShadows=w,E.numSpotShadows=y,E.numSpotMaps=b,E.numLightProbes=T,i.version=A_++)}function l(c,f){let h=0,u=0,d=0,g=0,_=0,m=0,p=f.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let x=c[v];if(x.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),h++}else if(x.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(x.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Yf(n){let t=new C_(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yf(n),t.set(s,[a])):r>=o.length?(a=new Yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,L_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],D_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Zf=new ie,$r=new k,ch=new k;function N_(n,t,e){let i=new un,s=new Et,r=new Et,o=new we,a=new fa,l=new da,c={},f=e.maxTextureSize,h={[Li]:an,[an]:Li,[Ee]:Ee},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let p=this.type;this.render=function(w,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Bu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let C=n.getRenderTarget(),T=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ts),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=p!==this.type;P&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(R=>R.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,R=w.length;A<R;A++){let U=w[A],L=U.shadow;if(L===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();s.multiply(z),r.copy(L.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/z.y),s.y=r.y*z.y,L.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=F,L.map===null||P===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ks){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new rn(s.x,s.y,{format:Ni,type:Gn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new hi(s.x,s.y,En),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=ai,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=We,L.map.depthTexture.magFilter=We}else U.isPointLight?(L.map=new Qr(s.x),L.map.depthTexture=new yr(s.x,Vn)):(L.map=new rn(s.x,s.y),L.map.depthTexture=new hi(s.x,s.y,Vn)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=ai,this.type===Qi?(L.map.depthTexture.compareFunction=F?Kc:Jc,L.map.depthTexture.minFilter=Fe,L.map.depthTexture.magFilter=Fe):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=We,L.map.depthTexture.magFilter=We);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let W=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,b);let G=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let J=0;J<W;J++){let K=L.getCamera(J);if(U.isPointLight){let O=L.camera,X=L.matrix,V=U.distance||O.far;V!==O.far&&(O.far=V,O.updateProjectionMatrix()),$r.setFromMatrixPosition(U.matrixWorld),O.position.copy($r),ch.copy(O.position),ch.add(L_[J]),O.up.copy(D_[J]),O.lookAt(ch),O.updateMatrixWorld(),X.makeTranslation(-$r.x,-$r.y,-$r.z),Zf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Zf,O.coordinateSystem,O.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,J),n.clear();else{J===0&&(n.setRenderTarget(L.map),n.clear());let O=L.getViewport(J);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),D.viewport(o)}i=L.getFrustum(J),x(y,b,K,U,G,this.type)}L.isPointLightShadow!==!0&&this.type===ks&&v(L,b),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,T,E)};function v(w,y){let b=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new rn(s.x,s.y,{format:Ni,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,d,_,null)}function S(w,y,b,C){let T=null,E=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)T=E;else if(T=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=T.uuid,P=y.uuid,A=c[D];A===void 0&&(A={},c[D]=A);let R=A[P];R===void 0&&(R=T.clone(),A[P]=R,y.addEventListener("dispose",M)),T=R}if(T.visible=y.visible,T.wireframe=y.wireframe,C===ks?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:h[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=b}return T}function x(w,y,b,C,T,E){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===ks)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let A=t.update(w),R=w.material;if(Array.isArray(R)){let U=A.groups;for(let L=0,z=U.length;L<z;L++){let F=U[L],W=R[F.materialIndex];if(W&&W.visible){let G=S(w,W,C,E);w.onBeforeShadow(n,w,y,b,A,G,F),n.renderBufferDirect(b,null,A,G,w,F),w.onAfterShadow(n,w,y,b,A,G,F)}}}else if(R.visible){let U=S(w,R,C,E);w.onBeforeShadow(n,w,y,b,A,U,null),n.renderBufferDirect(b,null,A,U,w,null),w.onAfterShadow(n,w,y,b,A,U,null)}}let P=w.children;for(let A=0,R=P.length;A<R;A++)x(P[A],y,b,C,T,E)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let C=c[b],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function U_(n,t){function e(){let Y=!1,xt=new we,dt=null,Rt=new we(0,0,0,0);return{setMask:function(Ct){dt!==Ct&&!Y&&(n.colorMask(Ct,Ct,Ct,Ct),dt=Ct)},setLocked:function(Ct){Y=Ct},setClear:function(Ct,H,yt,Pt,pt){pt===!0&&(Ct*=Pt,H*=Pt,yt*=Pt),xt.set(Ct,H,yt,Pt),Rt.equals(xt)===!1&&(n.clearColor(Ct,H,yt,Pt),Rt.copy(xt))},reset:function(){Y=!1,dt=null,Rt.set(-1,0,0,0)}}}function i(){let Y=!1,xt=!1,dt=null,Rt=null,Ct=null;return{setReversed:function(H){if(xt!==H){let yt=t.get("EXT_clip_control");H?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),xt=H;let Pt=Ct;Ct=null,this.setClear(Pt)}},getReversed:function(){return xt},setTest:function(H){H?$(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(H){dt!==H&&!Y&&(n.depthMask(H),dt=H)},setFunc:function(H){if(xt&&(H=xf[H]),Rt!==H){switch(H){case Go:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Wo:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case Zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=H}},setLocked:function(H){Y=H},setClear:function(H){Ct!==H&&(Ct=H,xt&&(H=1-H),n.clearDepth(H))},reset:function(){Y=!1,dt=null,Rt=null,Ct=null,xt=!1}}}function s(){let Y=!1,xt=null,dt=null,Rt=null,Ct=null,H=null,yt=null,Pt=null,pt=null;return{setTest:function(At){Y||(At?$(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(At){xt!==At&&!Y&&(n.stencilMask(At),xt=At)},setFunc:function(At,Wt,Mt){(dt!==At||Rt!==Wt||Ct!==Mt)&&(n.stencilFunc(At,Wt,Mt),dt=At,Rt=Wt,Ct=Mt)},setOp:function(At,Wt,Mt){(H!==At||yt!==Wt||Pt!==Mt)&&(n.stencilOp(At,Wt,Mt),H=At,yt=Wt,Pt=Mt)},setLocked:function(At){Y=At},setClear:function(At){pt!==At&&(n.clearStencil(At),pt=At)},reset:function(){Y=!1,xt=null,dt=null,Rt=null,Ct=null,H=null,yt=null,Pt=null,pt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,x=null,M=null,w=null,y=null,b=new Nt(0,0,0),C=0,T=!1,E=null,D=null,P=null,A=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=z>=2);let W=null,G={},J=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),O=new we().fromArray(J),X=new we().fromArray(K);function V(Y,xt,dt,Rt){let Ct=new Uint8Array(4),H=n.createTexture();n.bindTexture(Y,H),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<dt;yt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(xt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return H}let nt={};nt[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Es),it(!1),gt(Ic),$(n.CULL_FACE),Q(ts);function $(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function at(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function St(Y,xt){return u[Y]!==xt?(n.bindFramebuffer(Y,xt),u[Y]=xt,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xt),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function ot(Y,xt){let dt=g,Rt=!1;if(Y){dt=d.get(xt),dt===void 0&&(dt=[],d.set(xt,dt));let Ct=Y.textures;if(dt.length!==Ct.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let H=0,yt=Ct.length;H<yt;H++)dt[H]=n.COLOR_ATTACHMENT0+H;dt.length=Ct.length,Rt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(dt)}function st(Y){return _!==Y?(n.useProgram(Y),_=Y,!0):!1}let ut={[es]:n.FUNC_ADD,[ku]:n.FUNC_SUBTRACT,[zu]:n.FUNC_REVERSE_SUBTRACT};ut[Vu]=n.MIN,ut[Gu]=n.MAX;let j={[Hu]:n.ZERO,[Ea]:n.ONE,[Wu]:n.SRC_COLOR,[Nc]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[Gr]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[Yu]:n.ONE_MINUS_DST_ALPHA,[$u]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[tf]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(Y,xt,dt,Rt,Ct,H,yt,Pt,pt,At){if(Y===ts){m===!0&&(at(n.BLEND),m=!1);return}if(m===!1&&($(n.BLEND),m=!0),Y!==Aa){if(Y!==p||At!==T){if((v!==es||M!==es)&&(n.blendEquation(n.FUNC_ADD),v=es,M=es),At)switch(Y){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",Y);break}else switch(Y){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lc:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",Y);break}S=null,x=null,w=null,y=null,b.set(0,0,0),C=0,p=Y,T=At}return}Ct=Ct||xt,H=H||dt,yt=yt||Rt,(xt!==v||Ct!==M)&&(n.blendEquationSeparate(ut[xt],ut[Ct]),v=xt,M=Ct),(dt!==S||Rt!==x||H!==w||yt!==y)&&(n.blendFuncSeparate(j[dt],j[Rt],j[H],j[yt]),S=dt,x=Rt,w=H,y=yt),(Pt.equals(b)===!1||pt!==C)&&(n.blendColor(Pt.r,Pt.g,Pt.b,pt),b.copy(Pt),C=pt),p=Y,T=!1}function et(Y,xt){Y.side===Ee?at(n.CULL_FACE):$(n.CULL_FACE);let dt=Y.side===an;xt&&(dt=!dt),it(dt),Y.blending===zs&&Y.transparent===!1?Q(ts):Q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Rt=Y.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),bt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){E!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),E=Y)}function gt(Y){Y!==Fu?($(n.CULL_FACE),Y!==D&&(Y===Ic?n.cullFace(n.BACK):Y===Ou?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),D=Y}function ft(Y){Y!==P&&(L&&n.lineWidth(Y),P=Y)}function bt(Y,xt,dt){Y?($(n.POLYGON_OFFSET_FILL),(A!==xt||R!==dt)&&(A=xt,R=dt,o.getReversed()&&(xt=-xt,dt=-dt),n.polygonOffset(xt,dt))):at(n.POLYGON_OFFSET_FILL)}function Bt(Y){Y?$(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Yt(Y){Y===void 0&&(Y=n.TEXTURE0+U-1),W!==Y&&(n.activeTexture(Y),W=Y)}function te(Y,xt,dt){dt===void 0&&(W===null?dt=n.TEXTURE0+U-1:dt=W);let Rt=G[dt];Rt===void 0&&(Rt={type:void 0,texture:void 0},G[dt]=Rt),(Rt.type!==Y||Rt.texture!==xt)&&(W!==dt&&(n.activeTexture(dt),W=dt),n.bindTexture(Y,xt||nt[Y]),Rt.type=Y,Rt.texture=xt)}function q(){let Y=G[W];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function kt(){try{n.compressedTexImage2D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function It(){try{n.compressedTexImage3D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function Xt(){try{n.texSubImage2D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function wt(){try{n.texSubImage3D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function Ht(){try{n.texStorage2D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function B(){try{n.texStorage3D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function I(){try{n.texImage2D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function tt(){try{n.texImage3D(...arguments)}catch(Y){ne("WebGLState:",Y)}}function vt(Y){return h[Y]!==void 0?h[Y]:n.getParameter(Y)}function mt(Y,xt){h[Y]!==xt&&(n.pixelStorei(Y,xt),h[Y]=xt)}function Tt(Y){O.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),O.copy(Y))}function Lt(Y){X.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function ht(Y,xt){let dt=c.get(xt);dt===void 0&&(dt=new WeakMap,c.set(xt,dt));let Rt=dt.get(Y);Rt===void 0&&(Rt=n.getUniformBlockIndex(xt,Y.name),n.uniformBlockBinding(xt,Rt,Rt),dt.set(Y,Rt))}function _t(Y,xt,dt){let Ct=c.get(xt).get(Y);l[Ct]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,dt),l[Ct]=dt)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},W=null,G={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,x=null,M=null,w=null,y=null,b=new Nt(0,0,0),C=0,T=!1,E=null,D=null,P=null,A=null,R=null,O.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:at,bindFramebuffer:St,drawBuffers:ot,useProgram:st,setBlending:Q,setMaterial:et,setFlipSided:it,setCullFace:gt,setLineWidth:ft,setPolygonOffset:bt,setScissorTest:Bt,activeTexture:Yt,bindTexture:te,unbindTexture:q,compressedTexImage2D:kt,compressedTexImage3D:It,texImage2D:I,texImage3D:tt,pixelStorei:mt,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:_t,texStorage2D:Ht,texStorage3D:B,texSubImage2D:Xt,texSubImage3D:wt,compressedTexSubImage2D:ce,compressedTexSubImage3D:Vt,scissor:Tt,viewport:Lt,reset:Dt}}function F_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,f=new WeakMap,h=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(B=>g.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,I){return m?new OffscreenCanvas(B,I):ur("canvas")}function v(B,I,tt){let vt=1,mt=Ht(B);if((mt.width>tt||mt.height>tt)&&(vt=tt/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Tt=Math.floor(vt*mt.width),Lt=Math.floor(vt*mt.height);u===void 0&&(u=p(Tt,Lt));let ht=I?p(Tt,Lt):u;return ht.width=Tt,ht.height=Lt,ht.getContext("2d").drawImage(B,0,0,Tt,Lt),jt("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Tt+"x"+Lt+")."),ht}else return"data"in B&&jt("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function S(B){return B.generateMipmaps}function x(B){n.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(B,I,tt,vt,mt,Tt=!1){if(B!==null){if(n[B]!==void 0)return n[B];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Lt;vt&&(Lt=t.get("EXT_texture_norm16"),Lt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=I;if(I===n.RED&&(tt===n.FLOAT&&(ht=n.R32F),tt===n.HALF_FLOAT&&(ht=n.R16F),tt===n.UNSIGNED_BYTE&&(ht=n.R8),tt===n.UNSIGNED_SHORT&&Lt&&(ht=Lt.R16_EXT),tt===n.SHORT&&Lt&&(ht=Lt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.R8UI),tt===n.UNSIGNED_SHORT&&(ht=n.R16UI),tt===n.UNSIGNED_INT&&(ht=n.R32UI),tt===n.BYTE&&(ht=n.R8I),tt===n.SHORT&&(ht=n.R16I),tt===n.INT&&(ht=n.R32I)),I===n.RG&&(tt===n.FLOAT&&(ht=n.RG32F),tt===n.HALF_FLOAT&&(ht=n.RG16F),tt===n.UNSIGNED_BYTE&&(ht=n.RG8),tt===n.UNSIGNED_SHORT&&Lt&&(ht=Lt.RG16_EXT),tt===n.SHORT&&Lt&&(ht=Lt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RG16UI),tt===n.UNSIGNED_INT&&(ht=n.RG32UI),tt===n.BYTE&&(ht=n.RG8I),tt===n.SHORT&&(ht=n.RG16I),tt===n.INT&&(ht=n.RG32I)),I===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),tt===n.UNSIGNED_INT&&(ht=n.RGB32UI),tt===n.BYTE&&(ht=n.RGB8I),tt===n.SHORT&&(ht=n.RGB16I),tt===n.INT&&(ht=n.RGB32I)),I===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ht=n.RGBA32UI),tt===n.BYTE&&(ht=n.RGBA8I),tt===n.SHORT&&(ht=n.RGBA16I),tt===n.INT&&(ht=n.RGBA32I)),I===n.RGB&&(tt===n.UNSIGNED_SHORT&&Lt&&(ht=Lt.RGB16_EXT),tt===n.SHORT&&Lt&&(ht=Lt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),I===n.RGBA){let _t=Tt?hr:de.getTransfer(mt);tt===n.FLOAT&&(ht=n.RGBA32F),tt===n.HALF_FLOAT&&(ht=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ht=_t===ye?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Lt&&(ht=Lt.RGBA16_EXT),tt===n.SHORT&&Lt&&(ht=Lt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(B,I){let tt;return B?I===null||I===Vn||I===is?tt=n.DEPTH24_STENCIL8:I===En?tt=n.DEPTH32F_STENCIL8:I===Gs&&(tt=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Vn||I===is?tt=n.DEPTH_COMPONENT24:I===En?tt=n.DEPTH_COMPONENT32F:I===Gs&&(tt=n.DEPTH_COMPONENT16),tt}function b(B,I){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==We&&B.minFilter!==Fe?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function C(B){let I=new WeakRef(B);i.get(B).__ref=I,g.add(I),_.register(B,I,I)}function T(B){let I=i.get(B).__ref;I!==void 0&&(g.delete(I),_.unregister(I))}function E(B){P(B.target)}function D(B){A(B.target)}function P(B){B.removeEventListener("dispose",E),T(B),U(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&h.delete(B)}function A(B){B.removeEventListener("dispose",D),T(B),z(B)}function R(){for(let B of g){let I=B.deref();I!==void 0&&(I.isRenderTarget===!0?A(I):P(I))}g.clear(),h.clear()}function U(B){let I=i.get(B);if(I.__webglInit===void 0)return;let tt=B.source,vt=d.get(tt);if(vt){let mt=vt[I.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&L(B),Object.keys(vt).length===0&&d.delete(tt)}i.remove(B)}function L(B){let I=i.get(B);n.deleteTexture(I.__webglTexture);let tt=B.source,vt=d.get(tt);delete vt[I.__cacheKey],o.memory.textures--}function z(B){let I=i.get(B);I.__depthDisposeCallback&&I.__depthDisposeCallback();let tt=B.depthTexture;if(tt&&tt.renderTarget===B&&P(tt),B.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(I.__webglFramebuffer[mt]))for(let Tt=0;Tt<I.__webglFramebuffer[mt].length;Tt++)n.deleteFramebuffer(I.__webglFramebuffer[mt][Tt]);else n.deleteFramebuffer(I.__webglFramebuffer[mt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[mt])}else{if(Array.isArray(I.__webglFramebuffer))for(let mt=0;mt<I.__webglFramebuffer.length;mt++)n.deleteFramebuffer(I.__webglFramebuffer[mt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let mt=0;mt<I.__webglColorRenderbuffer.length;mt++)I.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[mt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let vt=B.textures;for(let mt=0,Tt=vt.length;mt<Tt;mt++){let Lt=i.get(vt[mt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(vt[mt])}i.remove(B)}let F=0;function W(){F=0}function G(){return F}function J(B){F=B}function K(){let B=F;return B>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,B}function O(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.mipmapsAutoUpdate),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function X(B,I){let tt=i.get(B);if(B.isVideoTexture&&ce(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&tt.__version!==B.version){let vt=B.image;if(vt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(tt,B,I);return}}else B.isExternalTexture&&(tt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+I)}function V(B,I){let tt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&tt.__version!==B.version){et(tt,B,I);return}else B.isExternalTexture&&(tt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+I)}function nt(B,I){let tt=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&tt.__version!==B.version){et(tt,B,I);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+I)}function $(B,I){let tt=i.get(B);if(B.version>0&&tt.__version!==B.version){it(tt,B,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+I)}let at={[Ti]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[Jo]:n.MIRRORED_REPEAT},St={[We]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Fe]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[Sn]:n.LINEAR_MIPMAP_LINEAR},ot={[lf]:n.NEVER,[$c]:n.ALWAYS,[cf]:n.LESS,[Jc]:n.LEQUAL,[hf]:n.EQUAL,[Kc]:n.GEQUAL,[uf]:n.GREATER,[ff]:n.NOTEQUAL};function st(B,I){if(I.type===En&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Fe||I.magFilter===Ia||I.magFilter===Hr||I.magFilter===Sn||I.minFilter===Fe||I.minFilter===Ia||I.minFilter===Hr||I.minFilter===Sn)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,at[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,at[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,at[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,St[I.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,St[I.minFilter]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,ot[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===We||I.minFilter!==Hr&&I.minFilter!==Sn||I.type===En&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ut(B,I){let tt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",E),C(I));let vt=I.source,mt=d.get(vt);mt===void 0&&(mt={},d.set(vt,mt));let Tt=O(I);if(Tt!==B.__cacheKey){mt[Tt]===void 0&&(mt[Tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),mt[Tt].usedTimes++;let Lt=mt[B.__cacheKey];Lt!==void 0&&(mt[B.__cacheKey].usedTimes--,Lt.usedTimes===0&&L(I)),B.__cacheKey=Tt,B.__webglTexture=mt[Tt].texture}return tt}function j(B,I,tt){return Math.floor(Math.floor(B/tt)/I)}function Q(B,I,tt,vt){let Tt=B.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,tt,vt,I.data);else{Tt.sort((Y,xt)=>Y.start-xt.start);let Lt=0;for(let Y=1;Y<Tt.length;Y++){let xt=Tt[Lt],dt=Tt[Y],Rt=xt.start+xt.count,Ct=j(dt.start,I.width,4),H=j(xt.start,I.width,4);dt.start<=Rt+1&&Ct===H&&j(dt.start+dt.count-1,I.width,4)===Ct?xt.count=Math.max(xt.count,dt.start+dt.count-xt.start):(++Lt,Tt[Lt]=dt)}Tt.length=Lt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Y=0,xt=Tt.length;Y<xt;Y++){let dt=Tt[Y],Rt=Math.floor(dt.start/4),Ct=Math.ceil(dt.count/4),H=Rt%I.width,yt=Math.floor(Rt/I.width),Pt=Ct,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,H),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,H,yt,Pt,pt,tt,vt,I.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function et(B,I,tt){let vt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(vt=n.TEXTURE_3D);let mt=ut(B,I),Tt=I.source;e.bindTexture(vt,B.__webglTexture,n.TEXTURE0+tt);let Lt=i.get(Tt);if(Tt.version!==Lt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let pt=de.getPrimaries(de.workingColorSpace),At=I.colorSpace===fi?null:de.getPrimaries(I.colorSpace),Wt=I.colorSpace===fi||pt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let _t=v(I.image,!1,s.maxTextureSize);_t=Vt(I,_t);let Dt=r.convert(I.format,I.colorSpace),Y=r.convert(I.type),xt=w(I.internalFormat,Dt,Y,I.normalized,I.colorSpace,I.isVideoTexture);st(vt,I);let dt,Rt=I.mipmaps,Ct=I.isVideoTexture!==!0,H=Lt.__version===void 0||mt===!0,yt=Tt.dataReady,Pt=b(I,_t);if(I.isDepthTexture)xt=y(I.format===ui,I.type),H&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,xt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,xt,_t.width,_t.height,0,Dt,Y,null));else if(I.isDataTexture)if(Rt.length>0){Ct&&H&&e.texStorage2D(n.TEXTURE_2D,Pt,xt,Rt[0].width,Rt[0].height);for(let pt=0,At=Rt.length;pt<At;pt++)dt=Rt[pt],Ct?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,dt.width,dt.height,Dt,Y,dt.data):e.texImage2D(n.TEXTURE_2D,pt,xt,dt.width,dt.height,0,Dt,Y,dt.data);I.generateMipmaps=!1}else Ct?(H&&e.texStorage2D(n.TEXTURE_2D,Pt,xt,_t.width,_t.height),yt&&Q(I,_t,Dt,Y)):e.texImage2D(n.TEXTURE_2D,0,xt,_t.width,_t.height,0,Dt,Y,_t.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ct&&H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,xt,Rt[0].width,Rt[0].height,_t.depth);for(let pt=0,At=Rt.length;pt<At;pt++)if(dt=Rt[pt],I.format!==Hn)if(Dt!==null)if(Ct){if(yt)if(I.layerUpdates.size>0){let Wt=ah(dt.width,dt.height,I.format,I.type);for(let Mt of I.layerUpdates){let ee=dt.data.subarray(Mt*Wt/dt.data.BYTES_PER_ELEMENT,(Mt+1)*Wt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Mt,dt.width,dt.height,1,Dt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,dt.width,dt.height,_t.depth,Dt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,xt,dt.width,dt.height,_t.depth,0,dt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,dt.width,dt.height,_t.depth,Dt,Y,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,xt,dt.width,dt.height,_t.depth,0,Dt,Y,dt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Ct&&H&&e.texStorage2D(n.TEXTURE_2D,Pt,xt,Rt[0].width,Rt[0].height);for(let pt=0,At=Rt.length;pt<At;pt++)dt=Rt[pt],I.format!==Hn?Dt!==null?Ct?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,xt,dt.width,dt.height,0,dt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,dt.width,dt.height,Dt,Y,dt.data):e.texImage2D(n.TEXTURE_2D,pt,xt,dt.width,dt.height,0,Dt,Y,dt.data)}else if(I.isDataArrayTexture)if(Ct){if(H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,xt,_t.width,_t.height,_t.depth),yt)if(I.layerUpdates.size>0){let pt=ah(_t.width,_t.height,I.format,I.type);for(let At of I.layerUpdates){let Wt=_t.data.subarray(At*pt/_t.data.BYTES_PER_ELEMENT,(At+1)*pt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,_t.width,_t.height,1,Dt,Y,Wt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Dt,Y,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,_t.width,_t.height,_t.depth,0,Dt,Y,_t.data);else if(I.isData3DTexture)Ct?(H&&e.texStorage3D(n.TEXTURE_3D,Pt,xt,_t.width,_t.height,_t.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Dt,Y,_t.data)):e.texImage3D(n.TEXTURE_3D,0,xt,_t.width,_t.height,_t.depth,0,Dt,Y,_t.data);else if(I.isFramebufferTexture){if(H)if(Ct)e.texStorage2D(n.TEXTURE_2D,Pt,xt,_t.width,_t.height);else{let pt=_t.width,At=_t.height;for(let Wt=0;Wt<Pt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,xt,pt,At,0,Dt,Y,null),pt>>=1,At>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),_t.parentNode!==pt){pt.appendChild(_t),h.add(I),pt.onpaint=At=>{let Wt=At.changedElements;for(let Mt of h)Wt.includes(Mt.image)&&(Mt.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let Wt=n.RGBA,Mt=n.RGBA,ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,Mt,ee,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Ct&&H){let pt=Ht(Rt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,xt,pt.width,pt.height)}for(let pt=0,At=Rt.length;pt<At;pt++)dt=Rt[pt],Ct?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Dt,Y,dt):e.texImage2D(n.TEXTURE_2D,pt,xt,Dt,Y,dt);I.generateMipmaps=!1}else if(Ct){if(H){let pt=Ht(_t);e.texStorage2D(n.TEXTURE_2D,Pt,xt,pt.width,pt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Y,_t)}else e.texImage2D(n.TEXTURE_2D,0,xt,Dt,Y,_t);S(I)&&I.mipmapsAutoUpdate===!0&&x(vt),Lt.__version=Tt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function it(B,I,tt){if(I.image.length!==6)return;let vt=ut(B,I),mt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+tt);let Tt=i.get(mt);if(mt.version!==Tt.__version||vt===!0){e.activeTexture(n.TEXTURE0+tt);let Lt=de.getPrimaries(de.workingColorSpace),ht=I.colorSpace===fi?null:de.getPrimaries(I.colorSpace),_t=I.colorSpace===fi||Lt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Dt=I.isCompressedTexture||I.image[0].isCompressedTexture,Y=I.image[0]&&I.image[0].isDataTexture,xt=[];for(let Mt=0;Mt<6;Mt++)!Dt&&!Y?xt[Mt]=v(I.image[Mt],!0,s.maxCubemapSize):xt[Mt]=Y?I.image[Mt].image:I.image[Mt],xt[Mt]=Vt(I,xt[Mt]);let dt=xt[0],Rt=r.convert(I.format,I.colorSpace),Ct=r.convert(I.type),H=w(I.internalFormat,Rt,Ct,I.normalized,I.colorSpace),yt=I.isVideoTexture!==!0,Pt=Tt.__version===void 0||vt===!0,pt=mt.dataReady,At=b(I,dt);st(n.TEXTURE_CUBE_MAP,I);let Wt;if(I.isDepthTexture){if(H=y(I.format===ui,I.type),Pt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,H,dt.width,dt.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,H,dt.width,dt.height,0,Rt,Ct,null)}else if(Dt){yt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,H,dt.width,dt.height);for(let Mt=0;Mt<6;Mt++){Wt=xt[Mt].mipmaps;for(let ee=0;ee<Wt.length;ee++){let Gt=Wt[ee];I.format!==Hn?Rt!==null?yt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,Gt.width,Gt.height,Rt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,H,Gt.width,Gt.height,0,Gt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,Gt.width,Gt.height,Rt,Ct,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,H,Gt.width,Gt.height,0,Rt,Ct,Gt.data)}}}else{if(Wt=I.mipmaps,yt&&Pt){Wt.length>0&&At++;let Mt=Ht(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,H,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Y){yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,xt[Mt].width,xt[Mt].height,Rt,Ct,xt[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,H,xt[Mt].width,xt[Mt].height,0,Rt,Ct,xt[Mt].data);for(let ee=0;ee<Wt.length;ee++){let ve=Wt[ee].image[Mt].image;yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,ve.width,ve.height,Rt,Ct,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,H,ve.width,ve.height,0,Rt,Ct,ve.data)}}else{yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Rt,Ct,xt[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,H,Rt,Ct,xt[Mt]);for(let ee=0;ee<Wt.length;ee++){let Gt=Wt[ee];yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,Rt,Ct,Gt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,H,Rt,Ct,Gt.image[Mt])}}}S(I)&&I.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),Tt.__version=mt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function gt(B,I,tt,vt,mt,Tt){let Lt=r.convert(tt.format,tt.colorSpace),ht=r.convert(tt.type),_t=w(tt.internalFormat,Lt,ht,tt.normalized,tt.colorSpace),Dt=i.get(I),Y=i.get(tt);if(Y.__renderTarget=I,!Dt.__hasExternalTextures){let xt=Math.max(1,I.width>>Tt),dt=Math.max(1,I.height>>Tt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Tt,_t,xt,dt,I.depth,0,Lt,ht,null):e.texImage2D(mt,Tt,_t,xt,dt,0,Lt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),wt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,mt,Y.__webglTexture,0,Xt(I)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,mt,Y.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(B,I,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let vt=I.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Tt=y(I.stencilBuffer,mt),Lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(I),Tt,I.width,I.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(I),Tt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,B)}else{let vt=I.textures;for(let mt=0;mt<vt.length;mt++){let Tt=vt[mt],Lt=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),_t=w(Tt.internalFormat,Lt,ht,Tt.normalized,Tt.colorSpace);wt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(I),_t,I.width,I.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(I),_t,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,_t,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(B,I,tt){let vt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(I.depthTexture);mt.__renderTarget=I;let Tt=vt?I.depthTexture.image[0]:I.depthTexture.image;(!mt.__webglTexture||Tt.width!==I.width||Tt.height!==I.height)&&(Tt.width=I.width,Tt.height=I.height,I.depthTexture.needsUpdate=!0),vt?$(I.depthTexture,0):X(I.depthTexture,0);let Lt=mt.__webglTexture,ht=Xt(I),_t=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Dt=I.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===ai)wt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,_t,Lt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,_t,Lt,0);else if(I.depthTexture.format===ui)wt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,_t,Lt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,_t,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(B){let I=i.get(B),tt=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let vt=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),vt){let mt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),I.__depthDisposeCallback=mt}I.__boundDepthTexture=vt}if(B.depthTexture&&!I.__autoAllocateDepthBuffer)if(tt)for(let vt=0;vt<6;vt++)bt(I.__webglFramebuffer[vt],B,vt);else B.texture.mipmaps.length>0?bt(I.__webglFramebuffer[0],B,0):bt(I.__webglFramebuffer,B,0);else if(tt){I.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[vt]),I.__webglDepthbuffer[vt]===void 0)I.__webglDepthbuffer[vt]=n.createRenderbuffer(),ft(I.__webglDepthbuffer[vt],B,!1);else{let mt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Tt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ft(I.__webglDepthbuffer,B,!1);else{let mt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(B,I,tt){let vt=i.get(B);I!==void 0&&gt(vt.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Bt(B)}function te(B){let I=B.texture,tt=i.get(B),vt=i.get(I);B.addEventListener("dispose",D),C(B);let mt=B.textures,Tt=B.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=I.version,o.memory.textures++),Tt){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let _t=0;_t<I.mipmaps.length;_t++)tt.__webglFramebuffer[ht][_t]=n.createFramebuffer()}else tt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(I.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<I.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ht=0,_t=mt.length;ht<_t;ht++){let Dt=i.get(mt[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&wt(B)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let _t=mt[ht];tt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let Dt=r.convert(_t.format,_t.colorSpace),Y=r.convert(_t.type),xt=w(_t.internalFormat,Dt,Y,_t.normalized,_t.colorSpace,B.isXRRenderTarget===!0),dt=Xt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,xt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(tt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),st(n.TEXTURE_CUBE_MAP,I);for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)gt(tt.__webglFramebuffer[ht][_t],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else gt(tt.__webglFramebuffer[ht],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(I)?x(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ht=0,_t=mt.length;ht<_t;ht++){let Dt=mt[ht],Y=i.get(Dt),xt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(xt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Y.__webglTexture),st(xt,Dt),gt(tt.__webglFramebuffer,B,Dt,n.COLOR_ATTACHMENT0+ht,xt,0),S(Dt)&&x(xt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ht=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,vt.__webglTexture),st(ht,I),I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)gt(tt.__webglFramebuffer[_t],B,I,n.COLOR_ATTACHMENT0,ht,_t);else gt(tt.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,ht,0);S(I)?x(ht):I.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Bt(B)}function q(B){let I=B.textures;for(let tt=0,vt=I.length;tt<vt;tt++){let mt=I[tt];if(S(mt)&&mt.mipmapsAutoUpdate===!0){let Tt=M(B),Lt=i.get(mt).__webglTexture;e.bindTexture(Tt,Lt),x(Tt),e.unbindTexture()}}}let kt=[];function It(B){if(B.samples>0){if(wt(B)===!1){let I=B.textures,tt=B.width,vt=B.height,mt=n.COLOR_BUFFER_BIT,Tt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(B),ht=I.length>1;if(ht)for(let Dt=0;Dt<I.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<I.length;Dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Y=i.get(I[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,tt,vt,0,0,tt,vt,mt,n.NEAREST),l===!0&&(kt.length=0,kt.push(n.COLOR_ATTACHMENT0+Dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&kt.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<I.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Y=i.get(I[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Y,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Xt(B){return Math.min(s.maxSamples,B.samples)}function wt(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ce(B){let I=o.render.frame;f.get(B)!==I&&(f.set(B,I),B.update())}function Vt(B,I){let tt=B.colorSpace,vt=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||tt!==cr&&tt!==fi&&(de.getTransfer(tt)===ye?(vt!==Hn||mt!==fn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",tt)),I}function Ht(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=W,this.getTextureUnits=G,this.setTextureUnits=J,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=nt,this.setTextureCube=$,this.rebindTextures=Yt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=wt,this.dispose=R}function O_(n,t){function e(i,s=fi){let r,o=de.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===Gs)return n.UNSIGNED_SHORT;if(i===La)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Zc)return n.RGB;if(i===Hn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===Di)return n.RED;if(i===Ua)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===Fa)return n.RG_INTEGER;if(i===Oa)return n.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ba||i===ka||i===za||i===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Ha||i===Wa||i===Xa||i===qa||i===Zr||i===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Ha)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xa)return r.COMPRESSED_R11_EAC;if(i===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zr)return r.COMPRESSED_RG11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Za||i===Ja||i===Ka||i===$a||i===ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$a)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===fl||i===Jr||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends On{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new gh,p={},v=e.getContextAttributes(),S=null,x=null,M=[],w=[],y=new Et,b=null,C=null,T=new He;T.viewport=new we;let E=new He;E.viewport=new we;let D=[T,E],P=new Ta,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=M[O];return X===void 0&&(X=new Ls,M[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=M[O];return X===void 0&&(X=new Ls,M[O]=X),X.getGripSpace()},this.getHand=function(O){let X=M[O];return X===void 0&&(X=new Ls,M[O]=X),X.getHandSpace()};function U(O){let X=w.indexOf(O.inputSource);if(X===-1)return;let V=M[X];V!==void 0&&(V.update(O.inputSource,O.frame,c||o),V.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let O=0;O<M.length;O++){let X=w[O];X!==null&&(w[O]=null,M[O].disconnect(X))}A=null,R=null,m.reset();for(let O in p)delete p[O];if(t.setRenderTarget(S),d=null,u=null,h=null,s=null,x=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,nt=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=v.stencil?ui:ai,nt=v.stencil?is:Vn);let at={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new rn(u.textureWidth,u.textureHeight,{format:Hn,type:fn,depthTexture:new hi(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new rn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(O){for(let X=0;X<O.removed.length;X++){let V=O.removed[X],nt=w.indexOf(V);nt>=0&&(w[nt]=null,M[nt].disconnect(V))}for(let X=0;X<O.added.length;X++){let V=O.added[X],nt=w.indexOf(V);if(nt===-1){for(let at=0;at<M.length;at++)if(at>=w.length){w.push(V),nt=at;break}else if(w[at]===null){w[at]=V,nt=at;break}if(nt===-1)break}let $=M[nt];$&&$.connect(V)}}function F(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,V=O.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(V=m.depthFar)),P.near=E.near=T.near=X,P.far=E.far=T.far=V,(A!==P.near||R!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,R=P.far),P.layers.mask=O.layers.mask|6,T.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let nt=O.parent,$=P.cameras;F(P,nt);for(let at=0;at<$.length;at++)F($[at],nt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),W(O,P,nt)};function W(O,X,V){V===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(V.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ps*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(O){return p[O]};let G=null;function J(O,X){if(f=X.getViewerPose(c||o),g=X,f!==null){let V=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let nt=!1;V.length!==P.cameras.length&&(P.cameras.length=0,nt=!0);for(let ot=0;ot<V.length;ot++){let st=V[ot],ut=null;if(d!==null)ut=d.getViewport(st);else{let Q=h.getViewSubImage(u,st);ut=Q.viewport,ot===0&&(t.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(x))}let j=D[ot];j===void 0&&(j=new He,j.layers.enable(ot),j.viewport=new we,D[ot]=j),j.matrix.fromArray(st.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(st.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ut.x,ut.y,ut.width,ut.height),ot===0&&(P.matrix.copy(j.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),nt===!0&&P.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let ot=h.getDepthInformation(V[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let ot=0;ot<V.length;ot++){let st=V[ot].camera;if(st){let ut=p[st];ut||(ut=new vr,p[st]=ut);let j=h.getCameraImage(st);ut.sourceTexture=j}}}}for(let V=0;V<M.length;V++){let nt=w[V],$=M[V];nt!==null&&$!==void 0&&$.update(nt,X,c||o)}G&&G(O,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let K=new Jf;K.setAnimationLoop(J),this.setAnimationLoop=function(O){G=O},this.dispose=function(){}}},z_=new ie,rd=new se;rd.set(-1,0,0,0,1,0,0,0,1);function V_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G_(n,t,e,i){let s={},r={};function o(v,S){let x=S.program;i.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let M=S.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=n.createBuffer(),x=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],x=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,y=x.length;w<y;w++){let b=x[w];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)f(b[C],w,C,M);else f(b,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,S,x,M){if(u(v,S,x,M)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let C=0;C<y.length;C++){let T=y[C],E=_(T,!0);h(T,v.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function h(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function u(v,S,x,M){let w=v.value,y=S+"_"+x;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let b=M[y],C=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(C=!0);return C}return d(w,M,y)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let M=S[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let S=v.uniforms,x=0,M=16;for(let y=0,b=S.length;y<b;y++){let C=Array.isArray(S[y])?S[y]:[S[y]];for(let T=0,E=C.length;T<E;T++){let D=C[T],P=Array.isArray(D.value)?D.value:[D.value],A=Array.isArray(S[y])||Array.isArray(D.value),R=x;for(let L=0,z=P.length;L<z;L++){let F=P[L],W=_(F,A),G=x%M,J=G%W.boundary,K=G+J;x+=J,K!==0&&M-K<W.storage&&(x+=M-K),L===0&&(R=x),x+=W.storage}let U=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new U((x-R)/Float32Array.BYTES_PER_ELEMENT),D.__offset=R}}let w=x%M;return w>0&&(x+=M-w),v.__size=x,v.__cache={},this}function _(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function W_(){return Kn===null&&(Kn=new li(H_,16,16,Ni,Gn),Kn.name="DFG_LUT",Kn.minFilter=Fe,Kn.magFilter=Fe,Kn.wrapS=Xn,Kn.wrapT=Xn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var xl=class{constructor(t={}){let{canvas:e=pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,m=new Set([Oa,Fa,Ua]),p=new Set([fn,Vn,Gs,is,Da,Na]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,w=null,y=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,P=null,A=null,R=null;this._outputColorSpace=_n;let U=0,L=0,z=null,F=-1,W=null,G=new we,J=new we,K=null,O=new Nt(0),X=0,V=e.width,nt=e.height,$=1,at=null,St=null,ot=new we(0,0,V,nt),st=new we(0,0,V,nt),ut=!1,j=new un,Q=new ta,et=!1,it=!1,gt=new ie,ft=new k,bt=new we,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function te(){return z===null?$:1}let q=i;function kt(N,Z){return e.getContext(N,Z)}let It,Xt,wt,ce,Vt,Ht,B,I,tt,vt,mt,Tt,Lt,ht,_t,Dt,Y,xt,dt,Rt,Ct,H,yt;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),q===null){let Z="webgl2";if(q=kt(Z,N),q===null)throw kt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(N){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ne("WebGLRenderer: "+N.message),N}function Pt(){It=new ex(q),It.init(),Ct=new O_(q,It),Xt=new W1(q,It,t,Ct),wt=new U_(q,It),Xt.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),P=q.createFramebuffer(),A=q.createFramebuffer(),R=q.createFramebuffer(),ce=new sx(q),Vt=new M_,Ht=new F_(q,It,wt,Vt,Xt,Ct,ce),B=new tx(T),I=new o0(q),H=new G1(q,I),tt=new nx(q,I,ce,H),vt=new ox(q,tt,I,H,ce),xt=new rx(q,Xt,Ht),_t=new X1(Vt),mt=new v_(T,B,It,Xt,H,_t),Tt=new V_(T,Vt),Lt=new S_,ht=new R_(It),Y=new V1(T,B,wt,vt,g,l),Dt=new N_(T,vt,Xt),yt=new G_(q,ce,Xt,wt),dt=new H1(q,It,ce),Rt=new ix(q,It,ce),ce.programs=mt.programs,T.capabilities=Xt,T.extensions=It,T.properties=Vt,T.renderLists=Lt,T.shadowMap=Dt,T.state=wt,T.info=ce}_!==fn&&(C=new lx(_,e.width,e.height,a,s,r));let pt=new xh(T,q);this.xr=pt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=It.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=It.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(N){N!==void 0&&($=N,this.setSize(V,nt,!1))},this.getSize=function(N){return N.set(V,nt)},this.setSize=function(N,Z,ct=!0){if(pt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=N,nt=Z,e.width=Math.floor(N*$),e.height=Math.floor(Z*$),ct===!0&&(e.style.width=N+"px",e.style.height=Z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,N,Z)},this.getDrawingBufferSize=function(N){return N.set(V*$,nt*$).floor()},this.setDrawingBufferSize=function(N,Z,ct){V=N,nt=Z,$=ct,e.width=Math.floor(N*ct),e.height=Math.floor(Z*ct),this.setViewport(0,0,N,Z)},this.setEffects=function(N){if(_===fn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Z=0;Z<N.length;Z++)if(N[Z].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(G)},this.getViewport=function(N){return N.copy(ot)},this.setViewport=function(N,Z,ct,rt){N.isVector4?ot.set(N.x,N.y,N.z,N.w):ot.set(N,Z,ct,rt),wt.viewport(G.copy(ot).multiplyScalar(te()).round())},this.getScissor=function(N){return N.copy(st)},this.setScissor=function(N,Z,ct,rt){N.isVector4?st.set(N.x,N.y,N.z,N.w):st.set(N,Z,ct,rt),wt.scissor(J.copy(st).multiplyScalar(te()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(N){wt.setScissorTest(ut=N)},this.setOpaqueSort=function(N){at=N},this.setTransparentSort=function(N){St=N},this.getClearColor=function(N){return N.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(N=!0,Z=!0,ct=!0){let rt=0;if(N){let lt=!1;if(z!==null){let Ft=z.texture.format;lt=m.has(Ft)}if(lt){let Ft=z.texture.type,qt=p.has(Ft),Ut=Y.getClearColor(),zt=Y.getClearAlpha(),Kt=Ut.r,oe=Ut.g,ue=Ut.b;qt?(v[0]=Kt,v[1]=oe,v[2]=ue,v[3]=zt,q.clearBufferuiv(q.COLOR,0,v)):(S[0]=Kt,S[1]=oe,S[2]=ue,S[3]=zt,q.clearBufferiv(q.COLOR,0,S))}else rt|=q.COLOR_BUFFER_BIT}Z&&(rt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&q.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),D=N},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Y.dispose(),Lt.dispose(),ht.dispose(),Ht.dispose(),Vt.dispose(),B.dispose(),vt.dispose(),tt.dispose(),H.dispose(),yt.dispose(),mt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",re),pt.removeEventListener("sessionend",Me),Te.stop()};function At(N){N.preventDefault(),Qc("WebGLRenderer: Context Lost."),E=!0}function Wt(){Qc("WebGLRenderer: Context Restored."),E=!1;let N=ce.autoReset,Z=Dt.enabled,ct=Dt.autoUpdate,rt=Dt.needsUpdate,lt=Dt.type;Pt(),ce.autoReset=N,Dt.enabled=Z,Dt.autoUpdate=ct,Dt.needsUpdate=rt,Dt.type=lt}function Mt(N){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ee(N){let Z=N.target;Z.removeEventListener("dispose",ee),Gt(Z)}function Gt(N){ve(N),Vt.remove(N)}function ve(N){let Z=Vt.get(N).programs;Z!==void 0&&(Z.forEach(function(ct){mt.releaseProgram(ct)}),N.isShaderMaterial&&mt.releaseShaderCache(N))}this.renderBufferDirect=function(N,Z,ct,rt,lt,Ft){Z===null&&(Z=Bt);let qt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Ut=Ln(N,Z,ct,rt,lt);wt.setMaterial(rt,qt);let zt=ct.index,Kt=1;if(rt.wireframe===!0){if(zt=tt.getWireframeAttribute(ct),zt===void 0)return;Kt=2}let oe=ct.drawRange,ue=ct.attributes.position,Zt=oe.start*Kt,fe=(oe.start+oe.count)*Kt;Ft!==null&&(Zt=Math.max(Zt,Ft.start*Kt),fe=Math.min(fe,(Ft.start+Ft.count)*Kt)),zt!==null?(Zt=Math.max(Zt,0),fe=Math.min(fe,zt.count)):ue!=null&&(Zt=Math.max(Zt,0),fe=Math.min(fe,ue.count));let Le=fe-Zt;if(Le<0||Le===1/0)return;H.setup(lt,rt,Ut,ct,zt);let Se,be=dt;if(zt!==null&&(Se=I.get(zt),be=Rt,be.setIndex(Se)),lt.isMesh)rt.wireframe===!0?(wt.setLineWidth(rt.wireframeLinewidth*te()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(lt.isLine){let Ke=rt.linewidth;Ke===void 0&&(Ke=1),wt.setLineWidth(Ke*te()),lt.isLineSegments?be.setMode(q.LINES):lt.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else lt.isPoints?be.setMode(q.POINTS):lt.isSprite&&be.setMode(q.TRIANGLES);if(lt.isBatchedMesh)if(It.get("WEBGL_multi_draw"))be.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Ke=lt._multiDrawStarts,Jt=lt._multiDrawCounts,sn=lt._multiDrawCount,xe=zt?I.get(zt).bytesPerElement:1,ki=Vt.get(rt).currentProgram.getUniforms();for(let $e=0;$e<sn;$e++)ki.setValue(q,"_gl_DrawID",$e),be.render(Ke[$e]/xe,Jt[$e])}else if(lt.isInstancedMesh)be.renderInstances(Zt,Le,lt.count);else if(ct.isInstancedBufferGeometry){let Ke=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Jt=Math.min(ct.instanceCount,Ke);be.renderInstances(Zt,Le,Jt)}else be.render(Zt,Le)};function mn(N,Z,ct,rt){D!==null&&N.isNodeMaterial&&D.setObject(rt,N),et===!0&&_t.setState(N,ct,!1),N.transparent===!0&&N.side===Ee&&N.forceSinglePass===!1?(N.side=an,N.needsUpdate=!0,nn(N,Z,rt),N.side=Li,N.needsUpdate=!0,nn(N,Z,rt),N.side=Ee):nn(N,Z,rt)}this.compile=function(N,Z,ct=null){ct===null&&(ct=N),D!==null&&D.renderStart(N,Z,ct),w=ht.get(ct),w.init(Z),b.push(w),ct.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(w.pushLight(lt),lt.castShadow&&w.pushShadow(lt))}),N!==ct&&N.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(w.pushLight(lt),lt.castShadow&&w.pushShadow(lt))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),it=this.localClippingEnabled,et=_t.init(this.clippingPlanes,it),et===!0&&_t.setGlobalState(this.clippingPlanes,Z),D!==null&&Dt.render(w.state.shadowsArray,ct,Z);let rt=new Set;return N.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Ft=lt.material;if(Ft)if(Array.isArray(Ft))for(let qt=0;qt<Ft.length;qt++){let Ut=Ft[qt];mn(Ut,ct,Z,lt),rt.add(Ut)}else mn(Ft,ct,Z,lt),rt.add(Ft)}),w=b.pop(),D!==null&&D.renderEnd(),rt},this.compileAsync=function(N,Z,ct=null){let rt=this.compile(N,Z,ct);return new Promise(lt=>{function Ft(){if(rt.forEach(function(qt){let zt=Vt.get(qt).currentProgram;(zt===void 0||zt.isReady())&&rt.delete(qt)}),rt.size===0){lt(N);return}setTimeout(Ft,10)}It.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let jn=null;function Qt(N){jn&&jn(N)}function re(){Te.stop()}function Me(){Te.start()}let Te=new Jf;Te.setAnimationLoop(Qt),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(N){jn=N,pt.setAnimationLoop(N),N===null?Te.stop():Te.start()},pt.addEventListener("sessionstart",re),pt.addEventListener("sessionend",Me),this.render=function(N,Z){if(Z!==void 0&&Z.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(N,Z);let ct=pt.enabled===!0&&pt.isPresenting===!0,rt=C!==null&&(z===null||ct)&&C.begin(T,z);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Z),Z=pt.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,Z,z),w=ht.get(N,b.length),w.init(Z),w.state.textureUnits=Ht.getTextureUnits(),b.push(w),gt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Q.setFromArrayCamera(Z):j.setFromProjectionMatrix(gt,An,Z.reversedDepth),it=this.localClippingEnabled,et=_t.init(this.clippingPlanes,it),M=Lt.get(N,y.length),M.init(),y.push(M),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let qt=T.xr.getDepthSensingMesh();qt!==null&&pe(qt,Z,-1/0,T.sortObjects)}pe(N,Z,0,T.sortObjects),M.finish(),D!==null&&D.updateLights(w.state.lightsArray),T.sortObjects===!0&&M.sort(at,St),Yt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Yt&&Y.addToRenderList(M,N),this.info.autoReset===!0&&this.info.reset(),et===!0&&_t.beginShadows();let lt=w.state.shadowsArray;if(Dt.render(lt,N,Z),et===!0&&_t.endShadows(),(rt&&C.hasRenderPass())===!1){let qt=M.opaque,Ut=M.transmissive;if(w.setupLights(),Z.isArrayCamera){let zt=Z.cameras;if(Ut.length>0)for(let Kt=0,oe=zt.length;Kt<oe;Kt++){let ue=zt[Kt];In(qt,Ut,N,ue)}Yt&&Y.render(N);for(let Kt=0,oe=zt.length;Kt<oe;Kt++){let ue=zt[Kt];wn(M,N,ue,ue.viewport)}}else Ut.length>0&&In(qt,Ut,N,Z),Yt&&Y.render(N),wn(M,N,Z)}z!==null&&L===0&&(Ht.updateMultisampleRenderTarget(z),Ht.updateRenderTargetMipmap(z)),rt&&C.end(T),N.isScene===!0&&N.onAfterRender(T,N,Z),H.resetDefaultState(),F=-1,W=null,b.pop(),b.length>0?(w=b[b.length-1],Ht.setTextureUnits(w.state.textureUnits),et===!0&&_t.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,D!==null&&D.renderEnd()};function pe(N,Z,ct,rt){if(N.visible===!1)return;if(N.layers.test(Z.layers)){if(N.isGroup)ct=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Z);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let qt=Z.isArrayCamera?Q:j;if(!N.frustumCulled||N.intersectsFrustum(qt)){rt&&bt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(gt);let Ut=vt.update(N),zt=N.material;zt.visible&&M.push(N,Ut,zt,ct,bt.z,null,Z)}}else if(N.isMesh||N.isLine||N.isPoints){let qt=Z.isArrayCamera?Q:j;if(!N.frustumCulled||N.intersectsFrustum(qt)){let Ut=vt.update(N),zt=N.material;if(rt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),bt.copy(N.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),bt.copy(Ut.boundingSphere.center)),bt.applyMatrix4(N.matrixWorld).applyMatrix4(gt)),Array.isArray(zt)){let Kt=Ut.groups;for(let oe=0,ue=Kt.length;oe<ue;oe++){let Zt=Kt[oe],fe=zt[Zt.materialIndex];fe&&fe.visible&&M.push(N,Ut,fe,ct,bt.z,Zt,Z)}}else zt.visible&&M.push(N,Ut,zt,ct,bt.z,null,Z)}}}let Ft=N.children;for(let qt=0,Ut=Ft.length;qt<Ut;qt++)pe(Ft[qt],Z,ct,rt)}function wn(N,Z,ct,rt){let{opaque:lt,transmissive:Ft,transparent:qt}=N;w.setupLightsView(ct),et===!0&&_t.setGlobalState(T.clippingPlanes,ct),rt&&wt.viewport(G.copy(rt)),lt.length>0&&ln(lt,Z,ct),Ft.length>0&&ln(Ft,Z,ct),qt.length>0&&ln(qt,Z,ct),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function In(N,Z,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[rt.id]===void 0){let Zt=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[rt.id]=new rn(1,1,{generateMipmaps:!0,type:Zt?Gn:fn,minFilter:Sn,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Ft=w.state.transmissionRenderTarget[rt.id],qt=rt.viewport||G;Ft.setSize(qt.z*T.transmissionResolutionScale,qt.w*T.transmissionResolutionScale);let Ut=T.getRenderTarget(),zt=T.getActiveCubeFace(),Kt=T.getActiveMipmapLevel();T.setRenderTarget(Ft),T.getClearColor(O),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Yt&&Y.render(ct);let oe=T.toneMapping;T.toneMapping=Jn;let ue=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),w.setupLightsView(rt),et===!0&&_t.setGlobalState(T.clippingPlanes,rt),ln(N,ct,rt),Ht.updateMultisampleRenderTarget(Ft),Ht.updateRenderTargetMipmap(Ft),It.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let fe=0,Le=Z.length;fe<Le;fe++){let Se=Z[fe],{object:be,geometry:Ke,material:Jt,group:sn}=Se;if(Jt.side===Ee&&be.layers.test(rt.layers)){let xe=Jt.side;Jt.side=an,Jt.needsUpdate=!0,Je(be,ct,rt,Ke,Jt,sn),Jt.side=xe,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Ht.updateMultisampleRenderTarget(Ft),Ht.updateRenderTargetMipmap(Ft))}T.setRenderTarget(Ut,zt,Kt),T.setClearColor(O,X),ue!==void 0&&(rt.viewport=ue),T.toneMapping=oe}function ln(N,Z,ct){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let lt=0,Ft=N.length;lt<Ft;lt++){let qt=N[lt],{object:Ut,geometry:zt,group:Kt}=qt,oe=qt.material;oe.allowOverride===!0&&rt!==null&&(oe=rt),Ut.layers.test(ct.layers)&&Je(Ut,Z,ct,zt,oe,Kt)}}function Je(N,Z,ct,rt,lt,Ft){D!==null&&lt.isNodeMaterial&&D.setObject(N,lt),N.onBeforeRender(T,Z,ct,rt,lt,Ft),N.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),lt.onBeforeRender(T,Z,ct,rt,N,Ft),lt.transparent===!0&&lt.side===Ee&&lt.forceSinglePass===!1?(lt.side=an,lt.needsUpdate=!0,T.renderBufferDirect(ct,Z,rt,lt,N,Ft),lt.side=Li,lt.needsUpdate=!0,T.renderBufferDirect(ct,Z,rt,lt,N,Ft),lt.side=Ee):T.renderBufferDirect(ct,Z,rt,lt,N,Ft),N.onAfterRender(T,Z,ct,rt,lt,Ft)}function cn(N){let Z=0;for(let ct of N)ct.texture!==null&&Z++;return Z}function nn(N,Z,ct){Z.isScene!==!0&&(Z=Bt);let rt=Vt.get(N),lt=w.state.lights,Ft=w.state.shadowsArray,qt=lt.state.version,Ut=mt.getParameters(N,lt.state,Ft,Z,ct,w.state.lightProbeGridArray),zt=mt.getProgramCacheKey(Ut),Kt=rt.programs;rt.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Z.environment:null,rt.fog=Z.fog;let oe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;rt.envMap=B.get(N.envMap||rt.environment,oe),rt.envMapRotation=rt.environment!==null&&N.envMap===null?Z.environmentRotation:N.envMapRotation,Kt===void 0&&(N.addEventListener("dispose",ee),Kt=new Map,rt.programs=Kt,rt.programVariants=new Map);let ue=Kt.get(zt);if(ue!==void 0){if(rt.currentProgram===ue&&rt.lightsStateVersion===qt)return xi(N,Ut),ue}else Ut.uniforms=mt.getUniforms(N),D!==null&&N.isNodeMaterial&&D.build(N,ct,Ut),N.onBeforeCompile(Ut,T),ue=mt.acquireProgram(Ut,zt),Kt.set(zt,ue),rt.uniforms=Ut.uniforms;let Zt=rt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),xi(N,Ut),rt.needsLights=ql(N),rt.lightsStateVersion=qt,rt.needsLights&&(Zt.ambientLightColor.value=lt.state.ambient,Zt.lightProbe.value=lt.state.probe,Zt.sunLights.value=lt.state.sun,Zt.sunLightShadows.value=lt.state.sunShadow,Zt.directionalLights.value=lt.state.directional,Zt.directionalLightShadows.value=lt.state.directionalShadow,Zt.spotLights.value=lt.state.spot,Zt.spotLightShadows.value=lt.state.spotShadow,Zt.rectAreaLights.value=lt.state.rectArea,Zt.ltc_1.value=lt.state.rectAreaLTC1,Zt.ltc_2.value=lt.state.rectAreaLTC2,Zt.pointLights.value=lt.state.point,Zt.pointLightShadows.value=lt.state.pointShadow,Zt.hemisphereLights.value=lt.state.hemi,Zt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Zt.sunShadowCascade.value=lt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=lt.state.spotLightMatrix,Zt.spotLightMap.value=lt.state.spotLightMap,Zt.pointShadowMatrix.value=lt.state.pointShadowMatrix),rt.numLightProbeGrids=cn(w.state.lightProbeGridArray),rt.currentProgram=ue,rt.uniformsList=null,ue}function Xl(N,Z,ct,rt,lt){let Ft=Vt.get(N),qt=Ft.currentProgram.id+","+rt+","+lt,Ut=Ft.programVariants.get(qt);return Ut===void 0?(Ut=nn(N,Z,ct),Ft.programVariants.set(qt,Ut)):(Ft.currentProgram=Ut,Ft.uniformsList=null,Ft.outputColorSpace=rt,Ft.toneMapping=lt),Ut}function gi(N){if(N.uniformsList===null){let Z=N.currentProgram.getUniforms();N.uniformsList=Hs.seqWithValue(Z.seq,N.uniforms)}return N.uniformsList}function xi(N,Z){let ct=Vt.get(N);ct.outputColorSpace=Z.outputColorSpace,ct.batching=Z.batching,ct.batchingColor=Z.batchingColor,ct.instancing=Z.instancing,ct.instancingColor=Z.instancingColor,ct.instancingMorph=Z.instancingMorph,ct.skinning=Z.skinning,ct.morphTargets=Z.morphTargets,ct.morphNormals=Z.morphNormals,ct.morphColors=Z.morphColors,ct.morphTargetsCount=Z.morphTargetsCount,ct.numClippingPlanes=Z.numClippingPlanes,ct.numIntersection=Z.numClipIntersection,ct.vertexAlphas=Z.vertexAlphas,ct.vertexTangents=Z.vertexTangents,ct.toneMapping=Z.toneMapping}function Ln(N,Z,ct,rt,lt){Z.isScene!==!0&&(Z=Bt),Ht.resetTextureUnits();let Ft=Z.fog,qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?Z.environment:null,Ut=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Kt=B.get(rt.envMap||qt,zt),oe=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!ct.morphAttributes.position,fe=!!ct.morphAttributes.normal,Le=!!ct.morphAttributes.color,Se=Jn;rt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Se=T.toneMapping);let be=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ke=be!==void 0?be.length:0,Jt=Vt.get(rt),sn=w.state.lights;if(et===!0&&(it===!0||N!==W)){let Re=N===W&&rt.id===F;_t.setState(rt,N,Re)}let xe=!1,ki=!1;rt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==sn.state.version||lt.isBatchedMesh&&Jt.batching===!1||!lt.isBatchedMesh&&Jt.batching===!0||lt.isBatchedMesh&&Jt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Jt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Jt.instancing===!1||!lt.isInstancedMesh&&Jt.instancing===!0||lt.isSkinnedMesh&&Jt.skinning===!1||!lt.isSkinnedMesh&&Jt.skinning===!0||lt.isInstancedMesh&&Jt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Jt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Jt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Jt.instancingMorph===!1&&lt.morphTexture!==null||Jt.envMap!==Kt||rt.fog===!0&&Jt.fog!==Ft||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==_t.numPlanes||Jt.numIntersection!==_t.numIntersection)||Jt.vertexAlphas!==oe||Jt.vertexTangents!==ue||Jt.morphTargets!==Zt||Jt.morphNormals!==fe||Jt.morphColors!==Le||Jt.morphTargetsCount!==Ke||Jt.numLightProbeGrids!==cn(w.state.lightProbeGridArray)?xe=!0:(Jt.outputColorSpace!==Ut||Jt.toneMapping!==Se)&&(ki=!0):(xe=!0,Jt.__version=rt.version);let $e=Jt.currentProgram;(xe===!0||ki===!0)&&($e=ki===!0?Xl(rt,Z,lt,Ut,Se):nn(rt,Z,lt),D&&rt.isNodeMaterial&&D.onUpdateProgram(rt,$e,Jt));let ho=!1,_i=!1,zi=!1,ge=$e.getUniforms(),Ye=Jt.uniforms;if(wt.useProgram($e.program)&&(ho=!0,_i=!0,zi=!0),rt.id!==F&&(F=rt.id,_i=!0),ho||W!==N){wt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ge.setValue(q,"projectionMatrix",N.projectionMatrix),ge.setValue(q,"viewMatrix",N.matrixWorldInverse);let Ve=ge.map.cameraPosition;Ve!==void 0&&Ve.setValue(q,ft.setFromMatrixPosition(N.matrixWorld)),Xt.logarithmicDepthBuffer&&ge.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ge.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),W!==N&&(W=N,_i=!0,zi=!0)}if(Jt.needsLights&&(sn.state.sunShadowMap.length>0&&ge.setValue(q,"sunShadowMap",sn.state.sunShadowMap,Ht),sn.state.directionalShadowMap.length>0&&ge.setValue(q,"directionalShadowMap",sn.state.directionalShadowMap,Ht),sn.state.spotShadowMap.length>0&&ge.setValue(q,"spotShadowMap",sn.state.spotShadowMap,Ht),sn.state.pointShadowMap.length>0&&ge.setValue(q,"pointShadowMap",sn.state.pointShadowMap,Ht)),lt.isSkinnedMesh){ge.setOptional(q,lt,"bindMatrix"),ge.setOptional(q,lt,"bindMatrixInverse");let Re=lt.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ge.setValue(q,"boneTexture",Re.boneTexture,Ht))}lt.isBatchedMesh&&(ge.setOptional(q,lt,"batchingTexture"),ge.setValue(q,"batchingTexture",lt._matricesTexture,Ht),ge.setOptional(q,lt,"batchingIdTexture"),ge.setValue(q,"batchingIdTexture",lt._indirectTexture,Ht),ge.setOptional(q,lt,"batchingColorTexture"),lt._colorsTexture!==null&&ge.setValue(q,"batchingColorTexture",lt._colorsTexture,Ht));let Dn=ct.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&xt.update(lt,ct,$e),(_i||Jt.receiveShadow!==lt.receiveShadow)&&(Jt.receiveShadow=lt.receiveShadow,ge.setValue(q,"receiveShadow",lt.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&Z.environment!==null&&(Ye.envMapIntensity.value=Z.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=W_()),_i){if(ge.setValue(q,"toneMappingExposure",T.toneMappingExposure),Jt.needsLights&&Ys(Ye,zi),Ft&&rt.fog===!0&&Tt.refreshFogUniforms(Ye,Ft),Tt.refreshMaterialUniforms(Ye,rt,$,nt,w.state.transmissionRenderTarget[N.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Re=x,Ve=0;for(let Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(Re.textures[Ve]=Qn.texture,Re.min[Ve]=Qn.boundingBox.min,Re.max[Ve]=Qn.boundingBox.max,Re.resolution[Ve]=Qn.resolution,Ve++);for(let Qn in Re)Re[Qn].length=Ve;Ye.probesSH.value=Re.textures,Ye.probesMin.value=Re.min,Ye.probesMax.value=Re.max,Ye.probesResolution.value=Re.resolution}Hs.upload(q,gi(Jt),Ye,Ht)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Hs.upload(q,gi(Jt),Ye,Ht),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ge.setValue(q,"center",lt.center),ge.setValue(q,"modelViewMatrix",lt.modelViewMatrix),ge.setValue(q,"normalMatrix",lt.normalMatrix),ge.setValue(q,"modelMatrix",lt.matrixWorld),rt.uniformsGroups!==void 0){let Re=rt.uniformsGroups;for(let Ve=0,Qn=Re.length;Ve<Qn;Ve++){let Xh=Re[Ve];yt.update(Xh,$e),yt.bind(Xh,$e)}}return $e}function Ys(N,Z){N.ambientLightColor.needsUpdate=Z,N.lightProbe.needsUpdate=Z,N.sunLights.needsUpdate=Z,N.sunLightShadows.needsUpdate=Z,N.directionalLights.needsUpdate=Z,N.directionalLightShadows.needsUpdate=Z,N.pointLights.needsUpdate=Z,N.pointLightShadows.needsUpdate=Z,N.spotLights.needsUpdate=Z,N.spotLightShadows.needsUpdate=Z,N.rectAreaLights.needsUpdate=Z,N.hemisphereLights.needsUpdate=Z}function ql(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(N,Z,ct){let rt=Vt.get(N);rt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Vt.get(N.texture).__webglTexture=Z,Vt.get(N.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Z){let ct=Vt.get(N);ct.__webglFramebuffer=Z,ct.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(N,Z=0,ct=0){z=N,U=Z,L=ct;let rt=null,lt=!1,Ft=!1;if(N){let Ut=Vt.get(N);if(Ut.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(q.FRAMEBUFFER,Ut.__webglFramebuffer),G.copy(N.viewport),J.copy(N.scissor),K=N.scissorTest,wt.viewport(G),wt.scissor(J),wt.setScissorTest(K),F=-1;return}else if(Ut.__webglFramebuffer===void 0)Ht.setupRenderTarget(N);else if(Ut.__hasExternalTextures)Ht.rebindTextures(N,Vt.get(N.texture).__webglTexture,Vt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let oe=N.depthTexture;if(Ut.__boundDepthTexture!==oe){if(oe!==null&&Vt.has(oe)&&(N.width!==oe.image.width||N.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(N)}}let zt=N.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ft=!0);let Kt=Vt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?rt=Kt[Z][ct]:rt=Kt[Z],lt=!0):N.samples>0&&Ht.useMultisampledRTT(N)===!1?rt=Vt.get(N).__webglMultisampledFramebuffer:Array.isArray(Kt)?rt=Kt[ct]:rt=Kt,G.copy(N.viewport),J.copy(N.scissor),K=N.scissorTest}else G.copy(ot).multiplyScalar($).floor(),J.copy(st).multiplyScalar($).floor(),K=ut;if(ct!==0&&(rt=P),wt.bindFramebuffer(q.FRAMEBUFFER,rt)&&wt.drawBuffers(N,rt),wt.viewport(G),wt.scissor(J),wt.setScissorTest(K),lt){let Ut=Vt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut.__webglTexture,ct)}else if(Ft){let Ut=Z;for(let zt=0;zt<N.textures.length;zt++){let Kt=Vt.get(N.textures[zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+zt,Kt.__webglTexture,ct,Ut)}}else if(N!==null&&ct!==0){let Ut=Vt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ut.__webglTexture,ct)}F=-1};function us(N){let Z=Vt.get(N);return(Z.__readFormat!==N.format||Z.__readType!==N.type)&&(Z.__readFormat=N.format,Z.__readType=N.type,Z.__formatReadable=Xt.textureFormatReadable(N.format),Z.__typeReadable=Xt.textureTypeReadable(N.type)),Z}this.readRenderTargetPixels=function(N,Z,ct,rt,lt,Ft,qt,Ut=0){if(!(N&&N.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Vt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt],Array.isArray(zt)&&(zt=zt[0])),zt){wt.bindFramebuffer(q.FRAMEBUFFER,zt);try{let Kt=N.textures[Ut],oe=Kt.format,ue=Kt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ut);let Zt=us(Kt);if(Zt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=N.width-rt&&ct>=0&&ct<=N.height-lt&&q.readPixels(Z,ct,rt,lt,Ct.convert(oe),Ct.convert(ue),Ft)}finally{let Kt=z!==null?Vt.get(z).__webglFramebuffer:null;wt.bindFramebuffer(q.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(N,Z,ct,rt,lt,Ft,qt,Ut=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Vt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt],Array.isArray(zt)&&(zt=zt[0])),zt)if(Z>=0&&Z<=N.width-rt&&ct>=0&&ct<=N.height-lt){wt.bindFramebuffer(q.FRAMEBUFFER,zt);let Kt=N.textures[Ut],oe=Kt.format,ue=Kt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ut);let Zt=us(Kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,fe),q.bufferData(q.PIXEL_PACK_BUFFER,Ft.byteLength,q.STREAM_READ),q.readPixels(Z,ct,rt,lt,Ct.convert(oe),Ct.convert(ue),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Le=z!==null?Vt.get(z).__webglFramebuffer:null;wt.bindFramebuffer(q.FRAMEBUFFER,Le);let Se=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await gf(q,Se,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,fe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ft),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(fe),q.deleteSync(Se),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Z=null,ct=0){let rt=Math.pow(2,-ct),lt=Math.floor(N.image.width*rt),Ft=Math.floor(N.image.height*rt),qt=Z!==null?Z.x:0,Ut=Z!==null?Z.y:0;Ht.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ct,0,0,qt,Ut,lt,Ft),wt.unbindTexture()},this.copyTextureToTexture=function(N,Z,ct=null,rt=null,lt=0,Ft=0){let qt,Ut,zt,Kt,oe,ue,Zt,fe,Le,Se=N.isCompressedTexture?N.mipmaps[Ft]:N.image;if(ct!==null)qt=ct.max.x-ct.min.x,Ut=ct.max.y-ct.min.y,zt=ct.isBox3?ct.max.z-ct.min.z:1,Kt=ct.min.x,oe=ct.min.y,ue=ct.isBox3?ct.min.z:0;else{let ge=Math.pow(2,-lt);qt=Math.floor(Se.width*ge),Ut=Math.floor(Se.height*ge),N.isDataArrayTexture?zt=Se.depth:N.isData3DTexture?zt=Math.floor(Se.depth*ge):zt=1,Kt=0,oe=0,ue=0}rt!==null?(Zt=rt.x,fe=rt.y,Le=rt.z):(Zt=0,fe=0,Le=0);let be=Ct.convert(Z.format),Ke=Ct.convert(Z.type),Jt;Z.isData3DTexture?(Ht.setTexture3D(Z,0),Jt=q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ht.setTexture2DArray(Z,0),Jt=q.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Z,0),Jt=q.TEXTURE_2D),wt.activeTexture(q.TEXTURE0),wt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),wt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),wt.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment);let sn=wt.getParameter(q.UNPACK_ROW_LENGTH),xe=wt.getParameter(q.UNPACK_IMAGE_HEIGHT),ki=wt.getParameter(q.UNPACK_SKIP_PIXELS),$e=wt.getParameter(q.UNPACK_SKIP_ROWS),ho=wt.getParameter(q.UNPACK_SKIP_IMAGES);wt.pixelStorei(q.UNPACK_ROW_LENGTH,Se.width),wt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Se.height),wt.pixelStorei(q.UNPACK_SKIP_PIXELS,Kt),wt.pixelStorei(q.UNPACK_SKIP_ROWS,oe),wt.pixelStorei(q.UNPACK_SKIP_IMAGES,ue);let _i=N.isDataArrayTexture||N.isData3DTexture,zi=Z.isDataArrayTexture||Z.isData3DTexture;if(N.isDepthTexture){let ge=Vt.get(N),Ye=Vt.get(Z),Dn=Vt.get(ge.__renderTarget),Re=Vt.get(Ye.__renderTarget);wt.bindFramebuffer(q.READ_FRAMEBUFFER,Dn.__webglFramebuffer),wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ve=0;Ve<zt;Ve++)_i&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.get(N).__webglTexture,lt,ue+Ve),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.get(Z).__webglTexture,Ft,Le+Ve)),q.blitFramebuffer(Kt,oe,Kt+qt,oe+Ut,Zt,fe,Zt+qt,fe+Ut,q.DEPTH_BUFFER_BIT,q.NEAREST);wt.bindFramebuffer(q.READ_FRAMEBUFFER,null),wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(lt!==0||N.isRenderTargetTexture||Vt.has(N)){let ge=Vt.get(N),Ye=Vt.get(Z);wt.bindFramebuffer(q.READ_FRAMEBUFFER,A),wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,R);for(let Dn=0;Dn<zt;Dn++)_i?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ge.__webglTexture,lt,ue+Dn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ge.__webglTexture,lt),zi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.__webglTexture,Ft,Le+Dn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ye.__webglTexture,Ft),lt!==0?q.blitFramebuffer(Kt,oe,Kt+qt,oe+Ut,Zt,fe,Zt+qt,fe+Ut,q.COLOR_BUFFER_BIT,q.NEAREST):zi?q.copyTexSubImage3D(Jt,Ft,Zt,fe,Le+Dn,Kt,oe,qt,Ut):q.copyTexSubImage2D(Jt,Ft,Zt,fe,Kt,oe,qt,Ut);wt.bindFramebuffer(q.READ_FRAMEBUFFER,null),wt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else zi?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Jt,Ft,Zt,fe,Le,qt,Ut,zt,be,Ke,Se.data):Z.isCompressedArrayTexture?q.compressedTexSubImage3D(Jt,Ft,Zt,fe,Le,qt,Ut,zt,be,Se.data):q.texSubImage3D(Jt,Ft,Zt,fe,Le,qt,Ut,zt,be,Ke,Se):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ft,Zt,fe,qt,Ut,be,Ke,Se.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ft,Zt,fe,Se.width,Se.height,be,Se.data):q.texSubImage2D(q.TEXTURE_2D,Ft,Zt,fe,qt,Ut,be,Ke,Se);wt.pixelStorei(q.UNPACK_ROW_LENGTH,sn),wt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xe),wt.pixelStorei(q.UNPACK_SKIP_PIXELS,ki),wt.pixelStorei(q.UNPACK_SKIP_ROWS,$e),wt.pixelStorei(q.UNPACK_SKIP_IMAGES,ho),Ft===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&q.generateMipmap(Jt),wt.unbindTexture()},this.initRenderTarget=function(N){Vt.get(N).__webglFramebuffer===void 0&&Ht.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ht.setTextureCube(N,0):N.isData3DTexture?Ht.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ht.setTexture2DArray(N,0):Ht.setTexture2D(N,0),wt.unbindTexture()},this.resetState=function(){U=0,L=0,z=null,wt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var X_=2*Math.PI,_h=n=>n-Math.floor(n),Rn=n=>_h(Math.sin(n*47.175+6.198)*7153.791),q_=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function yh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function vl(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function Y_(n,t,e,i){vl(n,t,e,i*5.5,"128,173,238",.38),vl(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,X_),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=Rn(r),a=Rn(r+250);vl(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+Rn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function Z_(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+Rn(o)*.23)+o*.618,l=o+Math.floor(a)*23,c=_h(a);if(c>.36)continue;let f=c/.36,h=Math.sin(Math.PI*f),u=t*(.17+.8*Rn(l+83)-s*.03)-r*.18*f,d=e*(.025+Rn(l+89)*.32+.46*f),g=r*(.043+.084*Rn(l+55))*(.31+h),_=-g*(.29+Rn(l+67)*.26),m=n.createLinearGradient(u,d,u+g,d+_);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(u,d),n.lineTo(u+g,d+_),n.globalAlpha=h*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=h,n.lineWidth=1.1,n.stroke(),vl(n,u,d,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(u-1,d-1,2.2,2)}n.globalAlpha=1}function J_(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let l=-t*.13;l<t*1.15;l+=a){let c=l/t-.09*s,f=c*8+r*4.5,h=f+.5*Math.sin(f*1.8+i*.29)+.16*Math.sin(4*f-i*.21)+i*.1,u=e*(.54-.14*r+.125*Math.sin(h)+.045*Math.cos(h*3+i*.24)+.036*Math.sin(f*3.7+i*.5)),d=.68+.12*Math.sin(f*62+i)+.14*Math.sin(f*183-i*.71)+.06*Math.sin(f*29+i*.34),g=e*(.58+.22*Math.sin(h*2)+.12*d);n.globalAlpha=(r?.46:.81)*d*(.72+.27*Math.cos(h*1.5)),n.setTransform(1,0,(l/t-.5)*g*.44,g,l,u),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function od(n){let t,e,i="";function s(r,o,a,l,c,f){let h=r.weather;if(!q_(h)||!l||!c){t&&(t.hidden=!0),i="";return}let u=o.matrixWorld.elements,d=u[0]-u[2],g=yh(r.solar,o),_=h==="aurora"?f==="low"?7:15:30,m=!r.motion||h==="full-moon"?0:Math.floor(a*_),p=[h,l,c,m,d.toFixed(3),g.toFixed(4),r.night.toFixed(3),f].join("/");if(i===p)return;i=p,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=h;let v=Math.min(1,(f==="low"?750:f==="high"?1920:1320)/l);l=Math.ceil(l*v),c=Math.ceil(c*v*.42),t.width!==l||t.height!==c?(t.width=l,t.height=c):e.clearRect(0,0,l,c);let S=e.createLinearGradient(0,0,0,c);S.addColorStop(0,"#060a21e0"),S.addColorStop(.35,"#10162e99"),S.addColorStop(.74,"#20254424"),S.addColorStop(1,"#21274700"),e.fillStyle=S,e.fillRect(0,0,l,c),e.fillStyle="#d6ebff";for(let x=1;x<Math.min(360,l*.28);x++){let M=Rn(x+601),w=.55+1.2*Rn(x+150);e.globalAlpha=(1-M)*(.32+.62*Rn(x)),e.fillRect(l*_h(Rn(x+66)-d*.09),c*M*.85,w,w)}e.globalAlpha=1,h==="full-moon"&&Y_(e,g*l,c*(.45-r.solar[1]*.48),Math.min(c*.099,l*.048)),h==="aurora"&&J_(e,l,c,m/_,d),h==="meteor-shower"&&Z_(e,l,c,m/_,d)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var Ml=`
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
`;function Xs(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var K_=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],ad=new Map;for(let n of K_)for(let[t,e]of n.options)ad.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var $_=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function j_(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function eo(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=j_(($_(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var Q_=["white","blue","yellow","orange","red"],bl=24;function ty(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||eo(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let l=r.bearing*Math.PI/180,c=Math.sin(l)*r.speed,f=-Math.cos(l)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*c,y:r.y+o*f,dx:c,dy:f,left:r.duration-o})}return i}function os(n){return n==="high-temperature"||n==="icing"?0:Q_.indexOf(ad.get(n)?.level)}function ld(n,t,e=t,i=ty(n)){let s=eo(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let l of i){let c=a?Math.min(1,Math.max(0,((l.x-t.x)*r+(l.y-t.y)*o)/a)):0;(t.x+r*c-l.x)**2+(t.y+o*c-l.y)**2<=l.radius**2&&os(l.weather)>=os(s)&&(s=l.weather)}return s}var vh=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],Sl=(n,t,e)=>n+(t-n)*e;function ey(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(Sl(n>>s&255,t>>s&255,e))<<s;return i}function ny(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=vh.findIndex(h=>h[0]>e),s=vh[i-1],r=vh[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((h,u)=>(u<4?ey:Sl)(h,r[u+1],o)),l=(e-270)*Math.PI*2/1440,c=a[5],f=Math.sqrt(1-c*c);return{palette:a,solar:[Math.cos(l)*f,c,-Math.sin(l)*f],night:Sl(s[7],r[7],o),dusk:Sl(s[8],r[8],o)}}var iy={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},cd=new Map(Object.entries(iy).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function pi(n){return cd.get(n)??cd.get("clear")}function wl(n){if(!n?.time)return n;let t=eo(n.base,n.time),e=i=>eo(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function Mh(n,t){return n=wl(n),n?.showEffects===!1?"clear":ld({weather:n?.base??"clear"},t,t,n?.fronts??[])}function Tl(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=wl(n),r=os(t),o=s.filter(a=>a.radius>0&&os(a.weather)>=r).sort((a,l)=>os(a.weather)-os(l.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Ui(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function hd(n,t={x:0,y:0},e=0){let i=Mh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=ny(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...pi(i),weather:i,bearing:r,flash:i==="thunderstorm"?Ui(e):0}}var as=4200,no=n=>n-Math.floor(n),io=di.clamp;function Al(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var ud={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function sy(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let l=n[a];(t.global||Math.hypot(l.x-t.x,l.y-t.y)<=l.radius+t.radius)&&(s.push(l),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...pi(t.weather)}})}function fd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let l of n.blockers){let c=a?io(((l.x-t)*r+(l.y-e)*o)/a,0,1):0;if((t+c*r-l.x)**2+(e+c*o-l.y)**2<=l.radius**2)return!1}return!0}function bh(){let n=new Xe,t=new un,e=new ie,i=[],s=[],r=0,o=0,a=0;function l(f,h=as,u){if(r=io(Math.floor(h),0,as),i=[],s=[],!(!f||!r)){o=f.width/2,a=f.height/2,i=sy(u??Tl(f));for(let d of i)!ud[d.weather]||d.blockers.some(g=>Math.hypot(g.x-d.x,g.y-d.y)+d.radius<=g.radius)||s.push({...d,rate:ud[d.weather],weight:0})}}function c(f,h,u,d,g,_){if(!s.length||!(u>0))return 0;_?.motion===!1&&(f=0);let m=d?.matrixWorld.elements;d&&(d.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)));let p=Ui(f),v=0,S=0;for(let x of s){let M=x.global?1:Math.min(1,x.radius/u),w=x.global||Math.hypot(h.x-x.x,h.y-x.y)<=u+x.radius;x.weight=w?x.rate*Math.max(.025,M*M):0,v+=x.weight}for(let x of s){if(!x.weight||S>=r)continue;let M=x.weather,w=x.snow,y=M==="typhoon",b=Math.min(u,500),C=x.global?u:Math.min(x.radius,u),T=x.global?h.x:io(h.x,x.x-x.radius+C,x.x+x.radius-C),E=x.global?h.y:io(h.y,x.y-x.radius+C,x.y+x.radius-C),D=Math.min(160,u*.38);if(M==="thunderstorm"&&p>.16&&S+16<=r){let L=Math.floor(f/6),z=Math.min(C*.14,D*.18),F=T+Math.sin(L*7.7)*z,W=E+Math.cos(L*1.7)*z,G=F,J=W,K=D;for(let O=1;O<=16;O++){let X=F+Math.sin(O*3.91+L)*z*.17+Math.sin(O*.56)*z*.4,V=W+Math.cos(O*2.4+L)*z*.21,nt=D*(1-O/16);Math.abs(X)<=o&&Math.abs(V)<=a&&Math.abs(G)<=o&&Math.abs(J)<=a&&fd(x,G,J,X,V)&&(g(G,K,J,X,nt,V,M,p,!0),S++),G=X,J=V,K=nt}}let P=Math.min(r-S,Math.ceil(r*x.weight/Math.max(1,v))),A=Math.max(.035,b*(w?.0014+.0014*x.wind:.011+x.wind*.009)),R=(w?.45:.18)+x.wind*(w?1.7:.64),U=f*(w?.1+x.wind*.08:.56+x.wind*.36);n.radius=A*(2+R);for(let L=0;L<P;L++){let z=Al(L+as+1),F=no(Al(L+1)+U*(.83+.34*z)),W=(1-F)*D,G=x.dx,J=x.dy,K,O,X=Al(L+2*as+1),V=Al(L+3*as+1),nt=(F-.5)*R*D;if(y){let st=T+(2*no(X-T/(2*C))-1)*C-x.x,ut=E+(2*no(V-E/(2*C))-1)*C-x.y,j=Math.hypot(st,ut),Q=nt/(j+D*.12);if(j<.06*C)continue;let et=Math.sin(Q),it=Math.cos(Q);K=x.x+st*it-ut*et,O=x.y+st*et+ut*it,G=(x.y-O)/j,J=(K-x.x)/j}else{let st=w?Math.sin(L+f*2.9)*A*3.7:0;K=T+(2*no(X+(nt*G+st*J-T)/(2*C))-1)*C,O=E+(2*no(V+(nt*J-st*G-E)/(2*C))-1)*C}if(Math.abs(K)>o||Math.abs(O)>a||(n.center.set(K,W,O),d&&!t.intersectsSphere(n)))continue;let $=m?io(.5+((K-h.x)*m[8]+(O-h.y)*m[10])/u,0,1):.5,at=A*(.44+.58*$+.54*z),St=K-at*R*G,ot=O-at*R*J;Math.abs(St)>o||Math.abs(ot)>a||!fd(x,K,O,St,ot)||(g(K,W,O,St,W+at,ot,M,.25+.34*$+.4*z,!1),S++)}}return S}return{configure:l,paint:c,get fields(){return i}}}var so={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function ry(){let n=new li(Xs(),128,128,Di);n.wrapS=n.wrapT=Ti,n.minFilter=Sn,n.magFilter=Fe,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new ji,e=new zn(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=bl+1;function s(m){let p=new Bn(new Float32Array(i*3*4),4);return t.setAttribute(m,p),p}let r=s("disk"),o=s("flow"),a=s("ink"),l=s("level"),c={lattice:{value:n},focus:{value:new Et},extent:{value:new Et},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new Nt},flash:{value:0}},f=new Ue({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
   }`}),h=new Ce(t,f);h.frustumCulled=!1,h.renderOrder=2;let u=new Nt,d=new Nt;function g(m,p,v){c.extent.value.set(m.width*.5,m.height*.5);let S=v<=640?1:v<=2400?2:3,x=0;for(let[M,w]of p.entries()){c.cuts.value.set([w.x,w.y,w.radius*w.radius],3*M);let y=so[w.weather];if(!y)continue;let[b,C,T,E]=y,D=E===4?1:S,P=1-(1-C)**(1/D);u.set(b);for(let A=0;A<D;A++){let R=.18+w.wind;r.setXYZW(x,w.x,w.y,w.radius,+!!w.global),o.setXYZW(x,w.dx*R,w.dy*R,w.first,w.last),a.setXYZW(x,u.r,u.g,u.b,P),l.setXYZW(x,T*(A+.23)/D,E,A,+!!w.global),x++}}t.instanceCount=x;for(let M of[r,o,a,l])M.needsUpdate=!0}function _(m,p,v,S){S?.motion===!1&&(m=0),c.clock.value=m,c.range.value=Math.max(.01,v),c.focus.value.set(p.x,p.y),c.flash.value=Ui(m),c.light.value.set(16777215).lerp(d.set(S?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(S?.night??0))}return{mesh:h,configure:g,paint:_,dispose(){f.dispose(),t.dispose(),n.dispose()}}}function Sh(n){let t=bh(),e,i,s="",r=0,o=0,a=!1,l=new Nt(9816550),c=new Nt(16120319),f=new Nt(14085119);function h(){let m=new he;for(let p of["position","color"])m.setAttribute(p,new Ne(new Float32Array(as*6),3).setUsage(Cn));e=new Zn(m,new kn({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=ry(),n.add(e,i.mesh)}function u(m,p=as){let v=p+"|"+JSON.stringify(m);v!==s&&(s=v,t.configure(m,p),a=t.fields.some(S=>so[S.weather]),a&&(e||h(),i.configure(m,t.fields,p)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function d(m,p,v,S,x,M,w,y,b){let{position:C,color:T}=e.geometry.attributes,E=2*r++;C.setXYZ(E,m,p,v),C.setXYZ(E+1,S,x,M);let D=b?f:w.includes("snow")||w==="blizzard"?c:l,P=b?y*1.8:y*(1-o*.53)*(D===c?1.32:1),A=D===l?P*.28:P;T.setXYZ(E,D.r*P,D.g*P,D.b*P),T.setXYZ(E+1,D.r*A,D.g*A,D.b*A)}function g(m,p,v,S,x){if(!a)return;o=x?.night??0,r=0,i.paint(m,p,v,x),t.paint(m,p,v,S,d,x);let M=e.geometry;if(e.visible=r>0,M.setDrawRange(0,r*2),r)for(let w of[M.attributes.position,M.attributes.color])w.clearUpdateRanges(),w.addUpdateRange(0,r*6),w.needsUpdate=!0}function _(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:u,paint:g,get count(){return r},active:()=>a,dispose:_}}function wh(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,l=(s+1&127)*128,c=t-i,f=e-s,h=c*c*(3-2*c),u=f*f*(3-2*f);return((n[a+r]*(1-h)+n[a+o]*h)*(1-u)+(n[l+r]*(1-h)+n[l+o]*h)*u)/255-.5}function dd(){let n=bh(),t=new ie,e=Xs(),i=new k,s=new k,r=new k,o=Array.from({length:5},()=>[]),a,l,c,f,h,u,d=0,g,_,m,p;function v(T,E,D,P,A,R){(T!==a||l!==R)&&(l=R,a=T,n.configure(a,l==="low"?640:l==="high"?1400:1050)),c=E,f=Math.max(1,D),u=A,h=u.motion===!1?0:P,p=Ui(h)}function S(T,E){let D=n.fields;for(let P=D.length-1;P>=0;P--){let A=D[P];if(A.global||(T-A.x)**2+(E-A.y)**2<=A.radius**2)return A}}function x(T,E,D,P,A){if(!(!n.fields.length||A===2))return i.set(2*(T+.5)/D-1,1-2*(E+.5)/P,A).applyMatrix4(t),S(i.x,i.z)}function M(T){if(T.global)return 1;let E=((i.x-T.x)**2+(i.z-T.y)**2)/(T.radius*T.radius);return 1-di.smoothstep(E,.47,1)}function w(T,E,D,P,A,R){if(!n.fields.length)return;t.copy(A).invert();let U=A.elements;for(let L=0,z=Math.min(2600,Math.floor(D*P/300));L<z;L++){let F=L*6,W=Math.floor((R[F]*256+R[F+1])*D/65536),G=Math.floor((R[F+2]*256+R[F+3])*P/65536),J=x(W,G,D,P,E[G*D+W]);if(!J||J.wind<.2||R[F+4]>255*J.wind)continue;let K=-J.dy,O=J.dx;J.weather==="typhoon"&&(K=i.x-J.x,O=i.z-J.y);let X=(K*U[0]+O*U[8])*D,V=-(K*U[1]+O*U[9])*P,nt=Math.hypot(X,V)||1,$=Math.max(0,Math.sin(L*1.53+h*(.7+J.wind*2))),at=(69+52*(J.weather==="sea-tide"))*M(J)*$*J.wind*(1-u.night*.68);if(!(at<2))for(let St=0;St<2+J.wind*R[F+5]/34;St++){let ot=W+Math.round(St*X/nt),st=G+Math.round(St*V/nt);if(ot<0||ot>=D||st<0||st>=P||E[st*D+ot]===2)break;let ut=(st*D+ot)*4;T[ut]+=at*.7,T[ut+1]+=at*.91,T[ut+2]+=at}}}function y(T,E,D){let P=Math.min(144,Math.ceil(E/9)),A=Math.min(88,Math.ceil(D/9));g||(g=document.createElement("canvas"),_=g.getContext("2d")),(!m||g.width!==P||g.height!==A)&&(g.width=P,g.height=A,m=_.createImageData(P,A));let R=m.data;R.fill(0);for(let U=0;U<A;U++)for(let L=0;L<P;L++){let z=Math.floor((L+.5)*E/P),F=Math.floor((U+.5)*D/A),W=x(z,F,E,D,T[F*E+z]);if(!W||!so[W.weather])continue;let[G,J,K,O]=so[W.weather],X=(i.x-W.x)/f,V=(i.z-W.y)/f,nt=(X*W.dx+V*W.dy)*8-h*(.18+W.wind*.7),$=(X*W.dy-V*W.dx)*5,at=wh(e,nt,$),St=1+.54*at+.31*wh(e,nt*3.3,$*2.4+at)+.15*wh(e,$*6,nt*7)+(O===3?.18*Math.sin(Math.atan2(V,X)*4-Math.hypot(X,V)*44-h*2):0),ot=Math.max(.18,1-i.y/(K*f+1)),st=O===2?p:0,ut=1-.64*u.night+.45*st,j=(U*P+L)*4;R[j]=(G>>16)*ut,R[j+1]=(G>>8&255)*(ut-.1*u.dusk),R[j+2]=(G&255)*(ut+.13*u.night-.19*u.dusk),R[j+3]=255*M(W)*Math.min(.86,(J*St+st*.2)*Math.min(1,ot))}_.putImageData(m,0,0)}function b(T,E,D,P,A){d=0;for(let R of o)R.length=0;n.fields.length&&(t.copy(P).invert(),y(T,E,D),n.paint(h,c,f,A,(R,U,L,z,F,W,G,J,K)=>{if(s.set(R,U,L).applyMatrix4(P),r.set(z,F,W).applyMatrix4(P),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let O=(1+s.x)*E/2,X=(1-s.y)*D/2;if(O<0||O>=E||X<0||X>=D||s.z>T[Math.floor(X)*E+Math.floor(O)]+1e-6)return;let V=K?4:(pi(G).snow?2:0)+(J>.58?1:0);o[V].push(O,X,(1+r.x)*E/2,(1-r.y)*D/2),d++},u))}function C(T,E,D){if(n.fields.length){T.save(),T.drawImage(g,0,0,E,D),T.lineCap="round";for(let P=0;P<o.length;P++){let A=o[P];if(A.length){T.beginPath();for(let R=0;R<A.length;R+=4)T.moveTo(A[R],A[R+1]),T.lineTo(A[R+2],A[R+3]);P===4&&(T.strokeStyle="#8cbffa",T.lineWidth=7,T.globalAlpha=.34*p,T.stroke()),T.strokeStyle=P<2?"#c1dbf2":"#f4faff",T.lineWidth=[.8,1,1.4,2,1.8][P],T.globalAlpha=P===4?p:[.24,.48,.54,.84][P]*(1-.37*u.night),T.stroke()}}T.restore()}}return{set:v,waves:w,prepare:b,draw:C,at:S,sample:x,get count(){return d},get flash(){return p}}}var pd=n=>Math.min(1,Math.max(0,n)),oy=[4185343,12255231,3179007,8385279],ay=[16744992,16768116,16732180,16757281],md=(n,t)=>t||n==="ray"||n==="computer",ro=n=>1-Math.exp(-Math.max(0,n+.009)*17);function gd(n,t,e,i,s,r){if(t<0||t>.99||s<1)return;let o=e?oy:ay,a=ro(t);for(let l=0;l<s;l++){let c=l+n*31,f=c*2.399963+.22*Math.sin(c*13.2),h=.5+.5*Math.sin(c*4.33+1),u=.5+.5*Math.cos(c*3.11+1),d=i?.94*Math.sin(c*8.17+.27):.74*Math.sin(c*8.17+.27)+.22,g=Math.sqrt(1-d*d),_=Math.cos(f)*g,m=Math.sin(f)*g,p=l%5===0?12.5+3*h:5.5+7*h,v=pd(t/(.46+u*.51));if(v>=1)continue;let S=p*(.76*a+.28*v),x=S*(.018+.954*(1-(1-v)**1.94)),M=(l%5===0?.88:l%3===1?.24:.43+.24*u)*(1-.8*v),w=i?-1.5*v*v:1.95*v*v;r(_*x,d*x-w,m*x,_*S,d*S-w,m*S,M,o[l%4],(1-v*v)*(.83+.41*u))}}function xd(n,t,e,i,s,r,o,a){let l=i-t,c=s-e,f=Math.hypot(l,c);if(f<.4||a<.004)return;let h=-c/f,u=l/f;function d(g,_,m){let p=l*.16,v=c*.16,S=h*g,x=u*g;n.globalAlpha=pd(_),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+p+S,e+v+x),n.lineTo(i,s),n.lineTo(t+p-S,e+v-x),n.fill()}d(r,.14*a,o),d(Math.max(.66,r*.39),a*.78,o),d(Math.max(.37,r*.13),a,"#ffffff")}var yd=n=>Math.max(0,Math.min(1,n)),Fi=n=>(n=yd(n),n*n*(3-2*n)),_d={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function vd(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function Md(n,t,e,i,s){if(!n||t<=0||t>=_d[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",l=Math.min(i,a?18:r?13:o?10:7),c=a?11714512:o?13758975:13548458,f=a?2304825:o?9747666:10389875;for(let h=0;h<l;h++){let u=h*2.399963+e*.92,d=.5+.5*Math.sin(u*6.2),g=.5+.5*Math.cos(u*2.86),_=.025+h%3*.076+d*.06,m=t-_;if(m<=0)continue;let p=_d[n]*(h%3===1?.75:.87+.13*g)-_,v=Fi(m/.24)*(1-Fi((m/p-.28)/.72));if(v<.004)continue;let S=1-Math.exp(-m*1.56),x=u+m*(h%2?-.56:.66),M=.32+S*(.98+1.56*d)+m*.54,w=M*Math.cos(x),y=M*Math.sin(x);if(r){s(w,.4+m*(4+3*g),y,.32+.37*d,8642047,.58*v,u);continue}let b=h%3!==1,C=a?1.8+S*(b?3+3*g:1.5)+m*(b?1.6:.92):o?1.1+S*(2+g*3)-m*.66:.9+m*(1.25+g),T=m*(a?2.92:1.9)*(.77+.41*g),E=(.64+S*(1.15+1.39*d)+m*.64)*(a?1.19:1),D=h%4===2,P=D?c:a&&h%4===3?5464177:f,A=(D?.32:a?.68:.43)*v;s(w+T,C+Math.sin(x)*S*.63,y+T*.27,E,P,A,u+m*.31)}}var oo=new Map;function ly(n){let t=document.createElement("canvas"),e=64;t.width=t.height=e;let i=t.getContext("2d"),s=i.createImageData(e,e),r=s.data,o=(c,f)=>{let h=Math.imul(c+71,374761393)+Math.imul(f+13,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},a=(c,f,h)=>c+(f-c)*h,l=(c,f)=>{let h=Math.floor(c),u=Math.floor(f),d=Fi(c-h),g=Fi(f-u);return a(a(o(h,u),o(h+1,u),d),a(o(h,u+1),o(h+1,u+1),d),g)};for(let c=0;c<e;c++)for(let f=0;f<e;f++){let h=(f+.5)/e*2-1,u=(c+.5)/e*2-1,d=Math.hypot(h,u),g=.54*l(h*3,u*3)+.28*l(h*6,u*6)+.18*l(h*13,u*13),_=(1-Fi((d-.15+.78*(g-.5))/.7))*(1-Fi((d-.85)/.15)),m=.7+.54*g,p=47*Fi((.12-u)*1.44)*Fi(d*2.1)*g*1.8,v=(c*e+f)*4;r[v]=(n>>16)*m+p,r[v+1]=(n>>8&255)*m+p,r[v+2]=(n&255)*m+p,r[v+3]=255*_*(.57+g*.52)}return i.putImageData(s,0,0),t}function bd(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=oo.get(s);a||(oo.size>=16&&oo.delete(oo.keys().next().value),oo.set(s,a=ly(s))),n.save(),n.globalAlpha=yd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var Sd=new k,me=new k,El=new k,Cl=new k,Th=new k,wd=new k,cy=new k(0,1,0),hy=new k(1,0,0),Td=new Nt,Ah=n=>Math.max(0,Math.min(1,n));function Ad(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:l}=t.attributes,c=Math.min(t.instanceCount,r.count);if(!c)return;let f=1152,h=48;function u(_){_.applyMatrix4(e.matrixWorldInverse);let m=e.isPerspectiveCamera?-_.z:1;return m<=0||(_.applyMatrix4(e.projectionMatrix),Math.abs(_.z)>1)?0:(_.x=i*(1+_.x)*.5,_.y=s*(1-_.y)*.5,s*.5*e.projectionMatrix.elements[5]/m)}function d(_,m,p,v,S,x,M){n.beginPath(),n.moveTo(_,m),n.lineTo(p,v),n.strokeStyle=x,n.lineWidth=S,n.globalAlpha=Ah(M),n.stroke()}function g(_,m,p,v,S,x,M){let w=p-_,y=v-m,b=Math.hypot(w,y);if(b<.25)return;let C=-y*S/b,T=w*S/b,E=n.createLinearGradient(_-C,m-T,_+C,m+T);for(let D of[-.5,.5])E.addColorStop(.5+D,x+"00"),E.addColorStop(.5+D*.6,x+"0b"),E.addColorStop(.5+D*.39,x+"19"),E.addColorStop(.5+D*.29,"#ff380955"),E.addColorStop(.5+D*.18,"#ff4c0d89"),E.addColorStop(.5+D*.128,"#ff9c30ac"),E.addColorStop(.5+D*.095,"#ffc73fcc"),E.addColorStop(.5+D*.066,"#ffda7de0"),E.addColorStop(.5+D*.042,"#fffffc");n.lineCap="butt",d(_,m,p,v,S*2,E,M),d(_,m,p,v,Math.max(.7,S*.104),"#fffde8",M*.21),n.lineCap="round"}n.save(),n.lineCap="round";for(let _=0;_<c&&f;_++){let m=l.getY(_),p=l.getZ(_),v=l.getX(_);if(c>1152&&_%Math.ceil(c/960)&&m!==1&&m!==7)continue;El.fromBufferAttribute(r,_);let S=u(Sd.copy(El));if(!S)continue;let x=Math.min(Math.max(i,s),v*S);if(x<.25)continue;let{x:M,y:w}=Sd,y=m===0||m>=5;if(!y&&(M<-x||M>i+x||w<-x||w>s+x))continue;f--;let b="#"+Td.fromBufferAttribute(a,_).getHexString();if(n.globalCompositeOperation=m===4?"source-over":"lighter",y){me.fromBufferAttribute(o,_).add(El);let C=u(me);if(!C)continue;if(m===7){let T=(x+Math.min(Math.max(i,s),v*C))*.5;h>0&&n.createLinearGradient?(h--,g(M,w,me.x,me.y,T,b,p)):(d(M,w,me.x,me.y,Math.max(1,T*.56),b,p*.36),d(M,w,me.x,me.y,Math.max(.9,T*.26),"#ffb93c",p*.54),d(M,w,me.x,me.y,Math.max(.7,T*.11),"#fffffc",p));continue}if(m===8){d(M,w,me.x,me.y,Math.max(1,x*.93),b,p*.21),d(M,w,me.x,me.y,Math.max(.8,x*.39),b,p*.58),d(M,w,me.x,me.y,Math.max(.6,x*.14),"#e7ffff",p);continue}if(m===6){d(M,w,me.x,me.y,Math.max(1,x*1.45),b,p*.21),d(M,w,me.x,me.y,Math.max(.65,x*.42),b,p*.54);continue}if(m===5&&n.fill){xd(n,M,w,me.x,me.y,x,b,p);continue}d(M,w,me.x,me.y,Math.max(1,x*1.5),b,p*.14),d(M,w,me.x,me.y,Math.max(.75,x*.58),b,p*.55),d(M,w,me.x,me.y,Math.max(.54,x*.18),"#fffcf5",p*.87)}else if(m===3){Cl.fromBufferAttribute(o,_).normalize(),Th.crossVectors(Cl,Math.abs(Cl.y)>.98?hy:cy).normalize(),wd.crossVectors(Cl,Th),n.beginPath();let C=!0;for(let T=0;T<=32;T++){let E=T*Math.PI/16;if(me.copy(El).addScaledVector(Th,.91*v*Math.cos(E)).addScaledVector(wd,.91*v*Math.sin(E)),!u(me)){C=!0;continue}C?n.moveTo(me.x,me.y):n.lineTo(me.x,me.y),C=!1}n.globalAlpha=Ah(p*.72),n.strokeStyle=b,n.lineWidth=Math.max(.65,x*.028),n.stroke()}else if(m===4&&n.drawImage)bd(n,M,w,x,Td.getHex(),p,l.getW(_));else{let C=m===4,T=m===1,E=n.createRadialGradient(M,w,0,M,w,x);E.addColorStop(0,C?b:"#fffef2"),E.addColorStop(T?.14:.34,b+(C?"9a":T?"c0":"cb")),E.addColorStop(.64,b+(C?"43":"15")),E.addColorStop(1,b+"00"),n.globalAlpha=Ah(p),n.fillStyle=E,n.fillRect(M-x,w-x,2*x,2*x),T&&x>3&&(d(M-x*.73,w,M+x*.73,w,.7,b,p*.28),d(M-x*.22,w,M+x*.22,w,.8,"#ffffff",p*.69))}}n.restore()}function Rl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new xl({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return py(document.createElement("canvas"))}function Cd(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function uy(n,t,e,i){function s(r,o,a,l,c,f,h){if(f<=c)return;let u=(o.x-r.x)/(o.y-r.y),d=(o.z-r.z)/(o.y-r.y),g=(l.x-a.x)/(l.y-a.y),_=(l.z-a.z)/(l.y-a.y);for(let m=c;m<f;m++){let p=m+.5-r.y,v=m+.5-a.y,S=r.x+p*u,x=a.x+v*g,M=r.z+p*d,w=a.z+v*_;if(x<S){let E=S,D=M;S=x,x=E,M=w,w=D}let y=Math.max(0,Math.ceil(S-.5)),b=Math.min(n,Math.ceil(x-.5));if(y>=b)continue;let C=(w-M)/(x-S),T=M+(y+.5-S)*C;for(let E=m*n+y,D=m*n+b;E<D;E++,T+=C)T<i[E]&&T>=-1&&T<=1&&(i[E]=T,e[E]=h)}}return function(o,a,l,c){if(o.y>a.y){let d=o;o=a,a=d}if(a.y>l.y){let d=l;l=a,a=d}if(o.y>a.y){let d=o;o=a,a=d}let f=Math.max(0,Math.ceil(o.y-.5)),h=Math.ceil(a.y-.5),u=Math.min(t,Math.ceil(l.y-.5));f>=u||(h>f&&s(o,a,o,l,f,Math.min(h,u),c),h<u&&s(a,l,o,l,Math.max(h,f),u,c))}}var fy=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Ed=new Nt,ls;function Eh(n){if(n<=0)return 0;if(n>=1)return 255;if(!ls){ls=new Uint8Array(16385);for(let e=0;e<ls.length;e++)ls[e]=Ed.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return ls[t]===ls[t+1]?ls[t]:Ed.setRGB(n,0,0).getHex()>>>16}function Ch(n,t){let e=Eh(n.r)<<16|Eh(n.g)<<8|Eh(n.b),i=Math.round(t*255);return fy?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function dy(n,t,e,i,s,r,o,a,l=0,c){let f=Math.min(2048,Math.floor(e*i/350)),h=Math.min(e*.34,i*.58);for(let u=0;u<f;u++){let d=u*5,g=s[d]*i/256+s[d+1]*i/65536|0,_=(s[d+2]+s[d+3]-255)/255,m=r+h*_|0;if(m+6<0||m>=e)continue;let p=c?.(m,g,e,i,t[g*e+Math.max(0,m)]),v=1-Math.abs(_),S=s[d+4]/255,M=(.72+.28*Math.cos(l*(1+3*(p?.wind??.13))+u*1.61))*o*(1-.9*(p?.cover??0))*v*v*(1-.79*g/i)*(.17+.83*S*S);for(let w=Math.max(0,m),y=Math.min(e,m+1+S*5);w<y;w++){let b=g*e+w;t[b]!==2&&(n[b*4]+=M*a.r,n[b*4+1]+=M*a.g,n[b*4+2]+=M*a.b)}}}function py(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new ie,i=new ie,s=new ie,r=new k,o=new k,a=new k,l=new k,c=new Nt,f=new Nt,h=new Nt,u=new se,d=new k(-.46,.82,.34).normalize(),g=[],_=new un,m=new Xe,p=1,v,S,x,M,w,y,b,C,T,E,D=!1,P=[];function A(G){let J=P.length===G.length;P.length=G.length;for(let K=0;K<G.length;K++){let O=G[K],X=P[K]??={},V=O.instanceMatrix?.version,nt=O.instanceColor?.version,$=O.count,at=O.material.opacity;(X.mesh!==O||X.matrix!==V||X.color!==nt||X.count!==$||X.opacity!==at||!X.world?.equals(O.matrixWorld))&&(J=!1,X.mesh=O,X.matrix=V,X.color=nt,X.count=$,X.opacity=at,(X.world??=new ie).copy(O.matrixWorld))}return J}function R(G){return!G||v*S>21e5?(D=!1,null):(E??={vp:new ie,color:new Uint32Array(v*S),water:new Float32Array(v*S),terrain:new Float32Array(v*S)},E)}function U(G,J,K,O,X){C!==X&&(D=!1),C=X,T=C.motion===!1?0:O,b??=dd(),b.set(G,J,K,T,C,n.dataset.quality),d.fromArray(C.solar),d.y=Math.max(.12,d.y),d.normalize()}function L(G,J){E=null,D=!1,v=n.width=Math.max(1,Math.floor(G*p)),S=n.height=Math.max(1,Math.floor(J*p)),x=t.createImageData(v,S),w=new Uint32Array(x.data.buffer),M=new Float32Array(v*S),y=uy(v,S,w,M)}function z(G,J){let K=s.elements,O=v*.5,X=S*.5;if(K[3]===0&&K[7]===0&&K[11]===0&&K[15]===1&&J)for(let V=0,nt=0;nt<J.length;V++,nt+=3){let $=J[nt],at=J[nt+1],St=J[nt+2],ot=g[V]??=new k;ot.x=(1+(K[0]*$+K[4]*at+K[8]*St+K[12]))*O,ot.y=(1-(K[1]*$+K[5]*at+K[9]*St+K[13]))*X,ot.z=K[2]*$+K[6]*at+K[10]*St+K[14]}else{let V=J?J.length/3:G.count;for(let nt=0;nt<V;nt++){let $=g[nt]??=new k;J?$.fromArray(J,nt*3):$.fromBufferAttribute(G,nt),$.applyMatrix4(s),$.x=(1+$.x)*O,$.y=(1-$.y)*X}}}function F(G,J){G.save();for(let K of J){let O=K.geometry,X=O.attributes.position,V=O.attributes.color;s.multiplyMatrices(e,K.matrixWorld),G.globalAlpha=K.material.opacity;for(let nt=O.drawRange.start,$=Math.min(X.count,nt+O.drawRange.count,nt+8e3);nt+1<$;nt+=2)o.fromBufferAttribute(X,nt).applyMatrix4(s),a.fromBufferAttribute(X,nt+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(G.strokeStyle=(V?h.fromBufferAttribute(V,nt):K.material.color).getStyle(),G.beginPath(),G.moveTo((1+o.x)*v/2,(1-o.y)*S/2),G.lineTo((1+a.x)*v/2,(1-a.y)*S/2),G.stroke())}G.restore()}function W(G,J,K=!1){if(!x)return;G.updateMatrixWorld(),J.updateMatrixWorld(),e.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D&&!E.vp.equals(e)&&(D=!1),_.setFromProjectionMatrix(e);let O=[],X=[],V=[],nt=[];G.traverseVisible(st=>{if(st.isLineSegments&&V.push(st),!st.isMesh)return;let ut=st.geometry;st.userData.surface?O.push(st):ut.isInstancedBufferGeometry&&ut.attributes.style&&ut.attributes.origin?nt.push(ut):st.material.isShaderMaterial||X.push(st)});let $=O.find(st=>st.userData.surface==="water")?.material.uniforms;function at(st){let ut=st.geometry,j=st.material,Q=ut.attributes.position,et=ut.attributes.color;if(!Q||!Q.count||!j.visible)return;let it=st.userData.surface==="water",gt=ut.attributes.paintRole,ft=gt&&j.userData.appearance.value,bt=C?.dusk??ft?.x??0,Bt=C?.night??ft?.y??0,Yt=new k,te=ut.index?.array,q=ut.drawRange.start,kt=Math.min(q+ut.drawRange.count,te?.length??Q.count),It=!Q.isInterleavedBufferAttribute&&Q.itemSize===3&&!Q.normalized&&!Q.isFloat16BufferAttribute?Q.array:null,Xt=!it&&j.isMeshBasicMaterial&&!gt;ut.boundingSphere||ut.computeBoundingSphere();for(let wt=0,ce=st.isInstancedMesh?st.count:1;wt<ce;wt++){if(st.isInstancedMesh){if(st.getMatrixAt(wt,i),i.premultiply(st.matrixWorld),!_.intersectsSphere(m.copy(ut.boundingSphere).applyMatrix4(i)))continue}else i.copy(st.matrixWorld);!Xt&&!it&&u.getNormalMatrix(i);let Vt=Xt?null:b?.at(i.elements[12],i.elements[14]);gt&&Yt.setFromMatrixPosition(i).sub(J.position).normalize(),s.multiplyMatrices(e,i),z(Q,It),st.instanceColor?st.getColorAt(wt,f):f.copy(j.color??$.sea.value);for(let Ht=q;Ht+2<kt;Ht+=3){let B=te?te[Ht]:Ht,I=te?te[Ht+1]:Ht+1,tt=te?te[Ht+2]:Ht+2,vt=g[B],mt=g[I],Tt=g[tt];if(Math.max(vt.z,mt.z,Tt.z)>1)continue;let Lt=Math.min(vt.y,mt.y,Tt.y),ht=Math.max(vt.y,mt.y,Tt.y);if(ht<=.5||Lt>=S||Math.ceil(Lt-.5)===Math.ceil(ht-.5))continue;let _t=Math.min(vt.x,mt.x,Tt.x),Dt=Math.max(vt.x,mt.x,Tt.x);if(Dt<=.5||_t>=v||Math.ceil(_t-.5)===Math.ceil(Dt-.5))continue;if(h.copy(f),Xt){et&&j.vertexColors&&h.multiply(c.fromBufferAttribute(et,B)),y(vt,mt,Tt,Ch(h,j.opacity));continue}let Y=b&&st.userData.surface?b.at((Q.getX(B)+Q.getX(I)+Q.getX(tt))/3,(Q.getZ(B)+Q.getZ(I)+Q.getZ(tt))/3):Vt,xt=b?Y?.cover??0:ft?.z??0,dt=Y?.weather==="thunderstorm"?b.flash:0;if(it){let Rt=Q.getY(B)>0||Q.getY(I)>0||Q.getY(tt)>0;if(h.multiplyScalar($.tint.value*(Rt?1.65:1)*(1-.32*xt)),Y?.weather==="aurora"){let H=.5+.38*Math.sin((vt.x+mt.x+Tt.x)/v*2.7+T*.12);h.g+=H*.044,h.b+=H*.032}dt&&h.lerp($.haze.value,.34*dt);let Ct=Math.min(1,Math.max(0,1-(vt.y+mt.y+Tt.y)/(3*S)));h.lerp($.haze.value,(.17+.17*xt)*Ct**3)}else{if(gt){let Rt=gt.getX(B);Rt!==7&&h.fromBufferAttribute(et,B),o.fromBufferAttribute(Q,B),a.fromBufferAttribute(Q,I),l.fromBufferAttribute(Q,tt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),r.dot(Yt)>0&&r.negate();let Ct=.46+.31*r.y,H=Math.max(0,r.dot(d))*(1-.49*xt),yt=.061*Math.pow(1+r.dot(Yt),3),Pt=1-Bt*.65+dt*.42,pt=bt*(1-xt*.63);Rt!==7?(h.r=(h.r*(Ct*.92+H*(1+.56*pt))+yt)*Pt,h.g=(h.g*(Ct+H*(1-.32*pt))+yt)*Pt,h.b=(h.b*(Ct*1.13+H*(1-.71*pt))+yt)*Pt,Rt===6&&(h.r+=.094,h.g+=.049,h.b+=.04)):h.multiplyScalar(1-Bt*.37)}else et&&j.vertexColors&&h.multiply(c.fromBufferAttribute(et,B));if(!gt&&!j.isMeshBasicMaterial)if(o.fromBufferAttribute(Q,B),a.fromBufferAttribute(Q,I),l.fromBufferAttribute(Q,tt),r.crossVectors(a.sub(o),l.sub(o)).applyNormalMatrix(u),C){let Rt=(.21+.4*Math.max(0,r.y))*(1-.8*Bt)*(1-.23*xt)+dt*.48,Ct=.56*C.palette[4]*Math.max(0,r.dot(d))*(1-.69*xt);h.r*=Rt*(.92-.19*Bt)+Ct*(1+.42*bt),h.g*=Rt+Ct*(1-.32*bt),h.b*=Rt*(1.13+.38*Bt)+Ct*(1-.66*bt)}else h.multiplyScalar(.55+1.18*Math.max(0,r.dot(d)))}y(vt,mt,Tt,Ch(h,it?$.alpha.value:j.opacity))}}}function St(st){if(!$?.windField||$.alpha.value<=0)return;let ut=r.copy($.solar.value).transformDirection(J.matrixWorldInverse),j=C?.weather==="full-moon",Q=v*(j?yh(C.solar,J):.5+Math.max(-.47,Math.min(.47,.285*ut.x/Math.max(.46,-ut.z)))),et=j?225:186*(1-.58*(C?.night??0))*(.21+.79*di.smoothstep(-ut.z,-.36,.65)),it=$.windField.value.image.data;b?.waves(x.data,st,v,S,e,it),dy(x.data,st,v,S,it,Q,et,$.lightTint.value,T,b?.sample)}let ot=R(K);if(ot&&K==="replay"&&!A(X)&&(D=!1),ot&&D)w.set(ot.color),St(ot.water),b?.prepare(ot.terrain,v,S,e,J);else{if($){let st=$.high.value,ut=$.haze.value;for(let j=0;j<64;j++)w.fill(Ch(h.copy(st).lerp(ut,Math.min(1,j/28)),1),Math.floor(j*S/64)*v,Math.floor((j+1)*S/64)*v)}else w.fill(0);M.fill(2);for(let st of O)st.userData.surface==="water"&&at(st);ot?ot.water.set(M):St(M);for(let st of O)st.userData.surface!=="water"&&at(st);ot&&ot.terrain.set(M),b?.prepare(M,v,S,e,J),M.fill(2);for(let st of X)at(st);if(ot){for(let st=0;st<M.length;st++)(M[st]!==2||ot.terrain[st]!==ot.water[st])&&(ot.water[st]=2);ot.vp.copy(e),ot.color.set(w),D=!0,St(ot.water)}}if(t.putImageData(x,0,0),b?.draw(t,v,S),ot&&K==="replay"&&V.length){if(!ot.lines){let j=document.createElement("canvas");j.width=v,j.height=S,ot.lines={vp:new ie,layer:j,ctx:j.getContext("2d")}}let st=ot.lines,ut="";for(let j of V){let Q=j.geometry.drawRange;ut+=j.id+":"+j.material.opacity+":"+Q.start+":"+Q.count+"/"}(st.id!==ut||!st.vp.equals(e))&&(st.ctx.clearRect(0,0,v,S),F(st.ctx,V),st.vp.copy(e),st.id=ut),t.drawImage(st.layer,0,0)}else F(t,V);for(let st of nt)Ad(t,st,J,v,S)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(G){p=Math.min(G,1)},getPixelRatio(){return p},setSize:L,setClimate:U,get weatherCount(){return b?.count??0},render:W,forceContextLoss(){},resetReplay(){P.length=0,E=b=C=null,D=!1},dispose(){P.length=0,n.width=n.height=0,x=w=M=y=b=C=E=null,g.length=0}}}var mi=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function Rd(n){return Object.hasOwn(mi,n)?mi[n]:mi.standard}function Pd(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function Id(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:l,c,k:f,up:h,down:u}=t,d=f*o,g=[],_=[],m=[];for(let x of n){let M=x.z*r,w=x.x-e.x,y=x.y-e.y,b=(w*c-y*l)*d,C=((w*l+y*c)*u-M*h)*d,T=Math.max(1,x.form?.length??1)*x.size*d,E=T*3+3;if(Math.abs(b)>i/2+E||Math.abs(C)>s/2+E)continue;let D=(x.selected?1e6:0)+T/(1+Math.abs(b)/i+Math.abs(C)/s),P={...x,px:b,py:C,worldY:M,lod:"far",extent:T,far:!0,rank:D};if(x.wreck){m.push(P);continue}g.push(P),x.form&&!x.symbol?.shadow&&(x.selected||T*2.8>=a.midPx)&&_.push(P)}_.sort((x,M)=>M.rank-x.rank);let p=0,v=0;for(let x of _){if(p>=a.detail&&v>=a.medium)break;let M=x.form.kind==="city";if(p<a.detail&&(x.selected||x.extent*2.8>=a.nearPx)&&(!M||a.shadow===2))x.lod="near",p++;else if(v<a.medium&&(!M||a.shadow>0))x.lod="medium",v++;else continue;x.far=!1}let S=0;if(m.length){let x=new Set;m.sort((M,w)=>w.rank-M.rank);for(let M of m){let w=Math.floor(M.px/10)+":"+Math.floor(M.py/10);!M.selected&&(S>=a.wrecks||x.has(w))||(x.add(w),g.push(M),S++)}}return{visible:g,detailed:p,medium:v,wrecks:S,culled:n.length-g.length}}function Ld(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let l=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(c,f)=>l[Math.round(f*(i-1)/(r||1))])})}function Dd(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,l){t!==r&&(i(),t=r);let c=n.get(o);for(c?(e++,n.delete(o)):c=l(),n.set(o,c);n.size>a;){let f=n.keys().next().value;for(let h of n.get(f))h.dispose();n.delete(f)}return c}return{get:s,clear:i,get hits(){return e}}}var Pl=bl+1;function Nd(n){let t=new Float32Array(4*Pl),e=new Float32Array(4*Pl);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=Tl(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:l,wind:c}=pi(o.weather),f=o.bearing*Math.PI/180,h=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,h],a*4),e.set([l,c,Math.sin(f),-Math.cos(f)],a*4)})}}var Rh=`
uniform int zoneCount;
uniform vec4 zoneArea[${Pl}],zoneSea[${Pl}];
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
}`;var my=0;function Ud(n,t,e,i,s){let r=t.uniforms,o=Nd(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Et},r.night={value:0};let a=new li(Xs(),128,128,Di);a.wrapS=a.wrapT=Ti,a.minFilter=Sn,a.magFilter=Fe,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let K of["high","haze","lightTint","sea"])r[K]={value:new Nt};r.solar={value:new k},r.cover={value:0},r.range={value:1},r.focus={value:new k};let l=new Ce(new zn(2,2),new Ue({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let f=document.createElement("div");f.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",c.append(f);let h=f.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),u=document.createElement("canvas");u.width=u.height=96;let d=u.getContext("2d"),g=d.createImageData(96,96);for(let K=0;K<g.data.length;K+=4){let O=(Math.sin(K*91.13)*43133.46%1+1)*127;g.data.set([O,O,O,255],K)}d.putImageData(g,0,0);let _=document.createElement("div");_.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+u.toDataURL()+")",c.append(_),s.append(c);let m=_.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),p=c.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),v=!0,S=new Nt(6648966),x=s.querySelector("canvas"),M="ama-rx-"+ ++my,w="http://www.w3.org/2000/svg",y=document.createElementNS(w,"svg");y.setAttribute("width","0"),y.setAttribute("height","0"),y.style.cssText="position:absolute;pointer-events:none",y.setAttribute("aria-hidden","true"),s.append(y);function b(K,O,X){let V=document.createElementNS(w,O);for(let[nt,$]of Object.entries(X))V.setAttribute(nt,$);return K.append(V),V}let C=b(y,"filter",{id:M,x:0,y:0,width:1,height:1}),T=b(C,"feOffset",{in:"SourceGraphic",result:"shifted"}),E=b(C,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});b(C,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),b(C,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let D=b(C,"feOffset",{in:"signal",result:"lag"});b(C,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),b(C,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),b(C,"feBlend",{in:"red",in2:"gb",mode:"screen"});let P=0,A=0,R=0,U="";function L(){if(!x||!v||!R||U==="low"||document.hidden){P=0;return}let K=++A;E.setAttribute("y",18+K*31%62+"%"),T.setAttribute("dx",R*(U==="high"?7:4)*(K%2?1:-1)),D.setAttribute("dx",R*(U==="high"?1.8:1)),x.style.filter="url(#"+M+")",P=setTimeout(()=>{x.style.filter="",P=setTimeout(L,3800+K*1571%4200)},U==="high"?112:78)}function z(K,O,X){let V=Math.min(1,Math.max(0,Number(K)||0)),nt=!!(V&&O&&!document.hidden);if(!(U===X&&R===V&&v===nt&&(!nt||U==="low"||P))){if(U=X,R=V,c.hidden=!R,c.style.opacity=String(R),v!==nt){v=nt;for(let $ of[m,p,h])nt?$.play():($.pause(),$.currentTime=0)}m.playbackRate=U==="low"?.35:U==="high"?1.2:.85,nt&&U!=="low"?P||(P=setTimeout(L,2600)):P&&(clearTimeout(P),P=0,x&&(x.style.filter=""))}}let F=new Nt(12168663),W=new Nt(6837355);function G(K,O,X,V=!0,nt=!0,$="standard"){z(V,nt,$),o(K);let at=hd(K,O),{palette:St,cover:ot,fog:st,storm:ut,snow:j,night:Q,dusk:et,wind:it,bearing:gt}=at,ft=gt*Math.PI/180;return["high","haze","lightTint","sea"].forEach((bt,Bt)=>r[bt].value.set(St[Bt])),S.set(8556701).multiplyScalar(1-.89*Q-.26*et),r.haze.value.lerp(S,ot*.86),r.high.value.lerp(S,ot*.55),r.solar.value.fromArray(at.solar),r.cover.value=ot,r.night.value=Q,r.skyFlow.value.set(Math.sin(ft),-Math.cos(ft)).multiplyScalar(.008+it*.087),r.focus.value.set(O.x,0,O.y),r.range.value=Math.max(X,1),n.fog.color.copy(r.haze.value),n.fog.density=(st?1.32:.25+ot*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(F,et),i.groundColor.set(6452611).lerp(W,et),at.key=e.intensity=St[4]*(1-ot*.78),at.fill=i.intensity=St[4]*(j?1.29:ut?.67:1.01),at.motion=nt,at}function J(K,O){r.flash.value=K.motion?Ui(O):0,r.stormLight.value=K.flash=K.weather==="thunderstorm"?r.flash.value:0,e.intensity=K.key+.81*K.flash,i.intensity=K.fill+1.02*K.flash,r.clock.value=O*.8}return{set:G,tick:J,dispose(){clearTimeout(P),y.remove(),x&&(x.style.filter=""),m.cancel(),p.cancel(),h.cancel(),c.remove(),a.dispose(),l.geometry.dispose(),l.material.dispose(),n.remove(l)}}}function Fd(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(c){let f=new Uint32Array(s),h=[],u=[],d=[];function g(_){if(!f[_]){let m=n[Math.floor(_/i)][_%i];h.push(m.x,c?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),c&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),u.push(e.r,e.g,e.b)),f[_]=h.length/3}d.push(f[_]-1)}return{vertex:g,finish:()=>({position:new Float32Array(h),colors:new Float32Array(u),indices:new r(d)})}}let a=o(!0),l=o(!1);for(let c=1;c<n.length;c++)for(let f=1;f<i;f++){let h=c*i+f,u=h-i-1,d=n[c-1][f-1].z<=0&&n[c][f].z<=0,g=d&&n[c-1][f].z<=0?l:a,_=d&&n[c][f-1].z<=0?l:a;g.vertex(u),g.vertex(h),g.vertex(u+1),_.vertex(u),_.vertex(h-1),_.vertex(h)}return[a.finish(),l.finish()]}var Od={type:"change"},Ih={type:"start"},kd={type:"end"},Il=new Yi,Bd=new yn,gy=Math.cos(70*di.DEG2RAD),ze=new k,dn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ph=1e-6,Ll=class extends zr{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ze,this._lastTargetPosition=new k,this._quat=new Ze().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new k,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new k,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_y.bind(this),this._onPointerDown=xy.bind(this),this._onPointerUp=yy.bind(this),this._onContextMenu=Ay.bind(this),this._onMouseWheel=by.bind(this),this._onKeyDown=Sy.bind(this),this._onTouchStart=wy.bind(this),this._onTouchMove=Ty.bind(this),this._onMouseDown=vy.bind(this),this._onMouseMove=My.bind(this),this._interceptControlDown=Ey.bind(this),this._interceptControlUp=Cy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Od),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<gy?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ph||this._lastTargetPosition.distanceToSquared(this.target)>Ph?(this.dispatchEvent(Od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function xy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _y(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kd),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_e.DOLLY;break;case Pi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}break;case Pi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Ih)}function My(n){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function by(n){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(n.preventDefault(),this.dispatchEvent(Ih),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(kd))}function Sy(n){this.enabled!==!1&&this._handleKeyDown(n)}function wy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=_e.NONE;break}this._handleTouchStartRotate(n),this.state=_e.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=_e.NONE;break}this._handleTouchStartPan(n),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_e.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Ih)}function Ty(n){switch(this._trackPointer(n),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_e.NONE}}function Ay(n){this.enabled!==!1&&n.preventDefault()}function Ey(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ao=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],Ry={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Dl(n,t){return Ry[t]?.[n]??"#8b989d"}var lo=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Py(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var JS=Float32Array.from({length:65536},(n,t)=>Py(t));var Lh=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],Iy=ao[0];function zd(){let n=[],t=[],e=new k,i=new Ze;function s(u,d,g,_="hull"){n.push(...u,...d,...g),t.push(_)}function r(u,d,g,_,m){s(u,d,g,m),s(u,g,_,m)}function o(u,d="hull"){let g=u[0].length;for(let _=1;_<u.length;_++)for(let m=0;m<g;m++){let p=(m+1)%g;r(u[_-1][m],u[_-1][p],u[_][p],u[_][m],typeof d=="function"?d(m,_):d)}for(let _ of[u[0],u.at(-1)])for(let m=2;m<g;m++)s(_[0],_[m-1],_[m],typeof d=="function"?d(0,0):d)}function a(u,d,g,_,m,p,v="steel",S=1){o([0,1].map(x=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,w])=>[u+M*_*.5*(x?S:1),d+x*m,g+w*p*.5*(x?S:1)])),v)}function l(u,d,g,_="ink",m=4){e.set(...d).sub(new k(...u)).normalize(),i.setFromUnitVectors(new k(0,1,0),e),o([u,d].map(p=>Array.from({length:m},(v,S)=>{let x=(S+.5)*Math.PI*2/m;return new k(Math.cos(x)*g,0,Math.sin(x)*g).applyQuaternion(i).add(new k(...p)).toArray()})),_)}function c(u,d,g,_,m,p,v="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([S,x])=>Array.from({length:10},(M,w)=>{let y=w*Math.PI/5;return[u+_*x*Math.cos(y),d+m*x*Math.sin(y),g+S*p]})),v)}function f(u,d,g,_){a(u,d,g,.18*_,.13*_,1.4*_,"white"),a(u,d+.06*_,g-.14*_,1.4*_,.055*_,.28*_,"light"),a(u,d+.09*_,g+.55*_,.64*_,.06*_,.14*_,"mark"),a(u,d+.12*_,g-.27*_,.12*_,.035*_,.27*_,"ink")}function h(u=Iy){let d=new he,g=[],_=new Nt;for(let m of t){let p=Lh.indexOf(m);_.set(p<0?m:u[p]);for(let v=0;v<3;v++)g.push(_.r,_.g,_.b)}return d.setAttribute("position",new $t(n,3)),d.setAttribute("color",new $t(g,3)),d.userData.roles=t,d.computeVertexNormals(),d.computeBoundingBox(),d}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:l,spindle:c,plane:f,geometry:h}}var t2=Object.freeze({major:"\u5927\u8CAB\u901A",penetration:"\u8CAB\u901A",normal:"\u901A\u5E38\u547D\u4E2D",shatter:"\u7834\u7815"});var Ie=[-1,1];function Oi(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let l=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let c=0;c<l;c++)e.push({...a,cluster:a.count>l});r-=l}return e}var pn=(n,t)=>n-(t-1)/2,Vd={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function Ly(n,t,e,i){e(0,.035,0,.98,.11,.86,"hull",.92),e(0,.145,0,.86,.015,.74,"ink");let s=Math.min(36,i),r=Math.ceil(Math.sqrt(s)),o=Math.ceil(s/r),a=.82/r,l=.7/o,c=(f,h,u,d,g,_)=>n.quad(t(f-d,u,h-g),t(f+d,u,h-g),t(f+d,u,h+g),t(f-d,u,h+g),_);for(let f=0;f<s;f++){let h=pn(f%r,r)*a,u=pn(Math.floor(f/r),o)*l;c(h,u,.163,.43*a,.42*l,"light"),s<=12&&(c(h,u,.166,.34*a,.32*l,"facet"),c(h,u-.31*l,.168,.19*a,.049*l,"steel"))}}function Dy(n,t,e,i,s){e(0,.11,0,.64,.28,.5,"steel",.71);let r=Math.min(4,i),o=Math.min(.24,.41/r),a=Math.min(.133,o);if(s||i>4){let l=Math.ceil(i/r),c=.43+(l-1)*a*1.18,f=(u,d,g)=>t(u,c+.54*g+d,g-.54*d),h=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,g])=>f(d*o*r*1.12,g*l*a*1.22,u));n.skin([h(-.42),h(.4),h(.49)],(u,d)=>d?d===2?"steel":u===2?"hull":"facet":"light");for(let u=0;u<i;u++){let d=pn(u%r,r)*o*2.15,g=pn(Math.floor(u/r),l)*a*2.36,_=(m,p)=>f(d+m*o*.76,g+p*a*.78,.496);n.quad(_(-1,-1),_(1,-1),_(1,1),_(-1,1),"ink")}return}for(let l=0;l<i;l++){let c=pn(l%r,r)*o*2.15,f=.43+Math.floor(l/r)*a*2.36,h=(u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,_])=>t(c+g*o*d,f+.54*u+_*a*d,u-.54*_*a*d));n.skin([h(-.42,.9),h(-.36,1),h(.41,1),h(.49,1),h(.49,.72)],(u,d)=>d?d===1?"steel":d===2?u===2?"hull":"facet":"light":"ink")}}function Ny(n,t,e,i,s){let r=(a,l,c,f)=>[[-.63*l,c],[.63*l,c],[l,c+.19],[.86*l,f-.12],[.61*l,f],[-.61*l,f],[-.86*l,f-.12],[-l,c+.19]].map(([h,u])=>t(h,a,u));n.skin([r(.08,.51,-.45,.43),r(.18,.5,-.43,.4),r(.61,.27,-.19,.14)],(a,l)=>l?l===1?"steel":a===4?"ink":a%2?"facet":"hull":"light"),e(0,.61,-.064,.2,.018,.089,"glass");let o=Math.min(.13,.32/i);for(let a=0;a<i;a++){let l=pn(a,i)*o*2.24,c=(h,u,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,_])=>t(l+g*o*u,.33+.12*h+_*d,h));if(s||i>4){n.skin([c(.1,1,.103),c(1.4,.51,.052)],(h,u)=>u?h===2?"light":"steel":"ink");continue}n.skin([c(.1,1,.103),c(.52,.83,.079),c(1.31,.51,.052),c(1.4,.51,.052)],(h,u)=>u?u===1?"steel":u===3?"ink":h===2?"light":"facet":"ink");let f=(h,u)=>t(l+h*o*(.83-.32*u),.33+.12*(.52+.79*u)+.082-.027*u,.52+.79*u);n.quad(f(-.26,0),f(.26,0),f(.26,1),f(-.26,1),"glass")}}function Bi(n,t,e,i,s,r,o=0,a=-1){let{kind:l,barrels:c,cluster:f}=t,h=(x,M,w)=>[e+r*(a*x+o*w),i+M*r,s+r*(a*w-o*x)],u=(x,M,w,y,b,C,T,E=1)=>n.box(...h(x,M,w),r*(o?C:y),r*b,r*(o?y:C),T,E),d=(x,M,w,y,b=5)=>n.tube(h(...x),h(...M),r*w,y,b),g=Math.min(8,c),_=(x,M)=>pn(x,M)*Math.min(.242,.728/M),m=l==="lobbed",p=l==="ray";if(l==="runway"||l==="parking-stand"||l==="preparation-area"){u(0,0,0,.95,.025,.85,"steel");for(let x of Ie)u(.32*x,.024,0,.04,.013,.63,"white");u(0,.024,-.3,.65,.012,.046,"light");return}if(u(0,0,0,.89,.11,.72,"ink",.9),t.support){if(l==="catapult"){u(0,.11,0,.29,.16,.7,"steel");for(let x of Ie)u(.12*x,.26,.12,.07,.08,1.28,"light");u(0,.34,-.29,.28,.05,.18,"facet")}else if(l==="smoke-generator"||l==="bubble-launcher"||l==="flare"){for(let x=-1;x<=1;x++)d([x*.22,.08,-.16],[x*.22,.54,.16],.114,"steel");for(let x=-1;x<=1;x++)d([x*.22,.54,.16],[x*.22,.63,.22],.112,"white")}else l==="searchlight"||l==="night-observation"?(u(0,.1,0,.24,.32,.29,"steel"),d([0,.52,-.25],[0,.52,.17],.3,"light",8),d([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(l)?(d([0,.08,0],[0,.89,0],.08,"steel"),u(0,.54,0,1.05,.28,.15,"light",.88),u(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(l)?(u(0,.1,0,.51,.24,1.18,"white",1.17),u(0,.34,0,.43,.02,.93,"deck")):(u(0,.11,0,.94,.46,.68,"facet",.92),u(0,.57,0,.88,.065,.64,"light"),u(0,.636,0,.26,.014,.63,Vd[l]??"steel"),(l==="repair-station"||l==="damage-control-station")&&u(0,.637,0,.62,.015,.23,Vd[l]));return}if(l==="computer")return Ly(n,h,u,c);if(l==="radar")return Dy(n,h,u,g,f);if(t.railgun)return Ny(n,h,u,g,f);if(!f&&c>8){u(0,.11,0,.94,.29,.78,"facet",.9),u(0,.4,0,.85,.035,.7,"ink");let x=Math.min(c,36),M=Math.ceil(Math.sqrt(x)),w=Math.ceil(x/M);for(let y=0;y<x;y++){let b=pn(y%M,M)*.79/M,C=pn(Math.floor(y/M),w)*.65/w,T=.53/M,E=.43/w;n.quad(h(b-T/2,.438,C-E/2),h(b+T/2,.438,C-E/2),h(b+T/2,.438,C+E/2),h(b-T/2,.438,C+E/2),"light")}return}if(l==="inertial"){u(0,.11,0,.92,.27,.68,"steel",.94);let x=Math.min(8,g),M=Math.min(4,x);for(let w=0;w<x;w++){let y=pn(w%M,M)*.81/M,b=.36+.15*Math.floor(w/M);d([y,b,-.4],[y,b+.24,.45],.072,"light",4),d([y,b+.24,.45],[y,b+.27,.55],.074,"facet",4)}return}if(l==="underwater"){u(0,.11,0,.9,.15,.59,"steel");let x=Math.min(g,4);for(let M=0;M<g;M++){let w=pn(M%x,x)*.78/x,y=.29+.19*Math.floor(M/x);d([w,y,-.5],[w,y,.49],.096,"light",6),d([w,y,.49],[w,y,.54],.075,"ink",6)}return}let v=(x,M,w)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([y,b])=>h(y*M,x,b*w)),S=m?.49:.37;if(n.skin([v(.1,.47,.38),v(.28,.46,.37),v(S,.4,.3)],(x,M)=>M?x===4?"ink":M===2?"hull":"facet":"light"),u(0,S+.002,-.12,.48,.015,.062,"facet"),f){u(0,S+.025,.14,.78,.11,.46,"steel");for(let x of Ie)d([.2*x,S,.18],[.2*x,S+.24,.9],.06,"ink");return}for(let x=0;x<g;x++){let M=_(x,g),w=m?.31:.2,y=Math.min(.054,.24/g),b=p?1.42:m?1.19:.96,C=T=>[M,w+T*(m?.3:.094),.2+(b-.2)*T];d(C(0),C(.31),y*1.24,"steel"),d(C(.3),C(1),y,p?"light":m?"facet":"ink",6),d(C(.83),C(.93),y*1.21,p?"glass":"white",5)}}var cs=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],Uy={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Dh={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function Fy(n,t,e,i){let{hull:s,size:r,modern:o}=t,a=s==="armored",l=s==="auxiliary",c=s==="carrier",f=Uy[s],h=cs.map((u,d)=>{let g=e*f[d]*(d===2?1+(r-3)*.04:1)*(o&&d===9?1.12:1),_=c||l?0:d===0?o?.2:.13:d===1?.055:0;if(o){let m=d===0?.48:d===1?.27:d===2?.095:0;return[[-g,i+_,u],[g,i+_,u],[g*1.035,i-.1,u+m*.23],[g*1.09,.092,u+m*.78],[g*.83,.015,u+m],[g*.6,-.15,u*.96+m],[-g*.6,-.15,u*.96+m],[-g*.83,.015,u+m],[-g*1.09,.092,u+m*.78],[-g*1.035,i-.1,u+m*.23]]}return[[-g,i+_,u],[g,i+_,u],[g*.97,i-.1,u],[g*.85,.092,u],[g*.73,.015,u],[g*.5,-.15,u*.96],[-g*.5,-.15,u*.96],[-g*.73,.015,u],[-g*.85,.092,u],[-g*.97,i-.1,u]]});n.skin(h,(u,d)=>d?u===0?o?"facet":"deck":u===1||u===9?"hull":u===3||u===7?"ink":u===2||u===8?a?"steel":"facet":"steel":"facet");for(let u=0;u<h.length-1;u++)for(let d of[0,1]){let[g,_,m]=h[u][d],[p,v,S]=h[u+1][d];n.quad([g,_+.005,m],[p,v+.005,S],[p*.955,v+.005,S],[g*.955,_+.005,m],"hull");let x=d?1:-1,M=(w,y)=>{let b=w[d?3:8],C=w[d?4:7];return[b[0]+(C[0]-b[0])*y+x*.003,.092-.077*y,b[2]+(C[2]-b[2])*y]};n.quad(M(h[u],.02),M(h[u+1],.02),M(h[u+1],.24),M(h[u],.24),"facet")}if(!c)for(let u of[2,3,5,6,7]){let[d,g,_]=h[u][1],m=d*.92;n.quad([-m,g+.004,_],[m,g+.004,_],[m,g+.004,_+.012],[-m,g+.004,_+.012],"facet")}for(let u of Ie){let d=u>0?1:0,g=(m,p)=>{let v=m+.056*p;return[(h[2][d][0]*(1-v)+h[3][d][0]*v)*(o?1.09-.055*p:.85+.12*p)+u*.009,.092+(i-.192)*p,cs[2]+v*(cs[3]-cs[2])]};if(t.domain!=="land")for(let[m,p]of[[.037,.146],[.191,.235]])n.quad(g(m,.05),g(p,.05),g(p,.98),g(m,.98),"mark");let _=(m,p)=>[(h[7][d][0]*(1-m)+h[8][d][0]*m)*(1+(o?.035:-.03)*p)+u*.004,i-.1*p,cs[7]+m*(cs[8]-cs[7])];for(let m of[.13,.32,.51,.7])n.quad(_(m,.28),_(m+.064,.28),_(m+.064,.64),_(m,.64),"steel");if(a&&!o){let m=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([p,v])=>[[v,.12],[v+.073,.19],[v+.078,i-.14],[v,i-.11]].map(([S,x])=>[S*e*u,x,p]));n.skin(m,(p,v)=>p===2?"light":v===2?"steel":"facet")}}}function Gd(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([l,c])=>[l,a,c]);n.skin([s(i-.055),s(i)],(a,l)=>l?"hull":"steel");for(let a of Ie)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of Ie){for(let l of[-3.6,2])n.quad([-.16,i+.019,l],[-.16+a*.57,i+.019,l+.42],[-.16+a*.57,i+.019,l+.493],[-.16,i+.019,l+.073],"light");for(let l=0;l<4;l++)n.box(-.16+a*(.17+.13*l),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(l=>l.kind===a).reduce((l,c)=>l+c.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function Nh(n,t){let e=[[-.63,-1],[.63,-1],[1,-.61],[1,.61],[.63,1],[-.63,1],[-1,.61],[-1,-.61]],i=(o,a)=>e.map(([l,c])=>t(l*o,c*o,a)),s=i(1,.007),r=i(.84,.018);for(let o=0;o<8;o++)n.quad(s[o],s[(o+1)%8],r[(o+1)%8],r[o],"light");for(let o=2;o<8;o++)n.tri(r[0],r[o-1],r[o],"steel")}function Oy(n,t,e,i,s){let r=t.hull==="carrier",o=t.hull==="recon",a=r?.242:s*.87,l=(o?.88:.76)+t.size*.062,c=(d,g)=>[[-.31,-1],[.31,-1],[1,-.31],[1,.31],[.31,1],[-.31,1],[-1,.31],[-1,-.31]].map(([_,m])=>[e+_*a*g,i+d*l,-.15+m*.58*g]);n.skin([c(0,1.09),c(.19,1.04),c(.7,.84),c(.75,.89),c(.83,.91),c(.86,.94),c(.92,.87)],(d,g)=>g?g===1?"steel":g===4?"glass":g===5?"light":d%2?"hull":"facet":"light");let f=c(.75,.895),h=c(.83,.915);for(let d=0;d<8;d++){let g=(_,m)=>_[d].map((p,v)=>p+(_[(d+1)%8][v]-p)*m);for(let _ of[.31,.67])n.quad(g(f,_),g(f,_+.048),g(h,_+.048),g(h,_),"steel")}for(let d of Ie)for(let g of Ie)Nh(n,(_,m,p)=>{let v=.94-.077*m;return[e+d*(a*(.655+.31*_)*v+p),i+(.445+m*.195)*l,-.15+g*(.58*(.655-.31*_)*v+p)]});let u=i+.92*l;n.box(e,u,-.15,a,.39,.49,"hull",.5),n.box(e,u+.38,-.15,a*.6,.075,.25,"steel",.94),n.tube([e,u+.45,-.15],[e,u+.68,-.15],.026,"ink"),n.box(e,u+.49,-.15,a*1.48,.026,.056,"light");for(let d of Ie)n.box(e+d*a*.6,u+.51,-.15,.021,.11,.022,"steel"),n.box(e+d*a*.46,u,-.29,a*.19,.106,.093,"light",.76);o&&n.spindle(e,u+.69,-.15,.147,.132,.151,"white"),n.box(e,i,.484,a*1.69,.63*l,.47,"facet",.77);for(let d of Ie)n.box(e+d*a*.318,i+.63*l,.484,a*.45,.017,.268,"ink");Oi(t.bridge,4).forEach((d,g)=>{let _=g%2?1:-1,m=i+.23,p=.05+Math.floor(g/2)*.4;n.box(e+_*a*.93,m-.072,p,a*.61,.072,.35,"steel"),Bi(n,d,e+_*a*.99,m,p,r?.205:.306,_,0)})}function By(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",l=s==="auxiliary",c=s==="armored",f=s==="combat",h=o?.793:0,u=o?-.23:-.32;if(t.modern)return Oy(n,t,h,e,i);let d=o?.45:l?1.08:a?.63:c?1:.79,g=o?.99:1,_=(a?.59:l?.6:c?.85:.67)*(.82+r*.062),m=(M,w,y,b,C,T=1)=>n.box(h,e+M*_,u,d*w,b*_,g*y,C,T);n.box(h,e,0,d*1.26,.19,1.45,"facet",.91),n.box(h,e+.18,0,d*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let M=-1;M<=1;M++)n.box(h+M*.294*d,e+.92*_,u,.225*d,.039*_,.628,"glass");for(let M of Ie)n.box(h+M*.504*d,e+.92*_,u-.108,.018,.036*_,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),c){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let M of Ie)n.tube([h+M*.32,e+.43,u-.29],[h+M*.32,e+.93,u-.19],.034,"steel"),n.box(h+M*.37,e+.55,u-.27,.105,.34,.15,"light",.64)}let p=e+(c?1.44:1.13)*_,v=p+(a?.8:.43+r*.046),S=f?.25:.06;if(n.tube([h,p,u],[h,v,u+S],.038,"ink"),!l){for(let M of Ie)n.tube([h+d*M*.28,p-.08,u+.065],[h,v-.12,u+S-.02],.018,"light");n.box(h,v-.12,u+S-.02,a?1.22:.76,.041,.061,"steel"),n.box(h,v-.081,u+S-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(h,v+.15,u+.05,.3,.17,.289,"white"),n.box(h,v-.4,u,.91,.06,.14,"light")):n.box(h,v+.05,u+S,.05,.11,.055,"light")}if(l)for(let M of Ie){let w=[i*M*.62,e+.95,1];n.tube([.28*M,e,.34],w,.059,"hull"),n.tube([.28*M,e+.53,.34],w,.018,"ink"),n.tube(w,[w[0],e+.49,1],.015,"steel"),n.box(.28*M,e,.34,.15,.58,.22,"steel")}else{let M=(c||r===5&&!o)&&!a?2:1;for(let w=0;w<M;w++){let y=M===1?.36:.174+.354*w,b=o?.14:M===1?.2:.166;n.tube([h,e+.18,y],[h,e+.67,y+.079],b,"hull",7),n.tube([h,e+.54,y+.056],[h,e+.621,y+.071],b+.009,"facet",7),n.tube([h,e+.65,y+.079],[h,e+.758,y+.093],b+.017,"ink",7)}}Oi(t.bridge,4).forEach((M,w)=>{let y=w%2?1:-1;Bi(n,M,h+y*d*.487,e+.235,.094+Math.floor(w/2)*.36,o?.205:.306,y,0)})}function Hd(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[c,f,h,u,d]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[c].filter(M=>!o||!["parking-stand","preparation-area","runway"].includes(M.kind)),_=c==="mid"||c==="mid2",m=c==="tail",p=Oi(g,_?4:6),v=p.length,S=_?Math.min(2,v):m?Math.min(3,v):Math.ceil(v/3);if(!v)continue;let x=Math.ceil(v/S);p.forEach((M,w)=>{let y=Math.floor(w/S),b=Math.min(v-y*S,S),C=w%S,T=_||m||o||a||M.kind==="computer"?0:(M.railgun?.32:.25)*y,E=x===1?(u+h)*.5:u-y*(u-h)/(x-1),D=m?e*1.29:_?e*1.58:s==="recon"&&f<0?e*1.025:1.54*e,P=Math.min(a&&!o?e*.96/S:1/0,d*(s==="combat"?.84:1),D/S,x===1?1:(u-h)/(x-1)*1.07),A=pn(C,b)*P*(o?1.26:1.07),R=f*E;T&&n.box(A,i,R,.8*P,T,.61*P,"facet",.9),Bi(n,M,A,i+T,R,P,0,f)})}let l=Oi(t.beam,10);for(let[c,f]of l.entries()){let h=c%2?1:-1,u=Math.ceil((l.length-c%2)/2),d=pn(Math.floor(c/2),u)*Math.min(.79,3.16/Math.max(1,u-1)),g=h*(o?1.11:e*(s==="recon"?.8:.94)),_=o?.345:a?.235:.354;n.box(g,i-.16,d,.39,.16,.487,"facet",1.06),n.box(g,i-.061,d,.421,.06,.51,"hull"),Bi(n,f,g,i,d,_,h,0)}if(t.deck)for(let c=0;c<Math.min(o?6:2,t.deck);c++){let f=o?-.53+.78*(c%2):c%2?-.37:.37,h=o?-2.46+2.21*Math.floor(c/2):3.28;o&&n.box(f,i,h,.44,.01,.48,"shadow");let u=i+(o?.018:.2),d=o?.37:.235;n.box(f,u,h,.18*d,.13*d,1.4*d,"hull"),n.box(f,u+.06*d,h-.14*d,1.4*d,.055*d,.28*d,"light"),n.box(f,u+.09*d,h+.55*d,.64*d,.06*d,.14*d,"facet"),n.box(f,u+.12*d,h-.27*d,.12*d,.035*d,.27*d,"ink")}}function ky(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(l,c)=>{let f=Math.PI*c/6;return[Math.cos(f)*e*a,i+Math.sin(f)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of Ie){let a=(l,c)=>[o*(e*(1-.134*c)+.004),i+e*.5*c,l+.109*c];for(let[l,c]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(l,.02),a(c,.02),a(c,.94),a(l,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let l of[-.97,1.2])n.tube([o*.39,-.19,l],[o*.67,.64,l-.31],.034,"steel"),n.spindle(o*e,.37,l,.15,.16,.65,"hull"),n.tube([e*o,.37,l+.51],[e*o,.37,l+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of Ie)for(let a=0;a<4;a++){let l=o*.457,c=-2.2+a*.31;n.quad([l,-.27,c],[l,-.27,c+.18],[l,-.217,c+.18],[l,-.217,c],"glass")}if(t.modern)for(let o of Ie){n.box(o*.445,-.39,.51,.072,.41,1.12,"hull",.82);for(let a of[.25,.78])Nh(n,(l,c,f)=>[o*(.48+f),-.185+c*.158,a+l*.195])}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let l=Oi(o,3);l.forEach((c,f)=>Bi(n,c,pn(f,l.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])Oi(o,4).forEach((c,f)=>Bi(n,c,f%2?.47:-.47,-.33,a+(f>=2?.44:0),.3,f%2?1:-1,0));Oi(t.bridge,2).forEach((o,a)=>Bi(n,o,0,i+e,a*.44,.39))}function zy(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Dh[i]-.55),o=.342+.023*e,a=-.088,l=a+o+.027,f=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,p])=>Array.from({length:10},(v,S)=>{let x=S*Math.PI/5;return[r*p*Math.cos(x),a+o*p*Math.sin(x),m]}));n.skin(f,(m,p)=>p?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let h=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(h.map(([m,p])=>[[-p*r,l,m],[p*r,l,m],[p*r*1.17,a+.13,m],[-p*r*1.17,a+.13,m]]),(m,p)=>p&&m===0?"steel":"facet");for(let m of Ie){let p=(S,x)=>[m*(r*(1-.191*x)+.003),a+o*.588*x,S+.065*x];for(let[S,x]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(p(S,.15),p(x,.15),p(x,.99),p(S,.99),"mark");for(let[S,x]of[[-2.95,.43],[3.05,.45]]){let M=m*(r+x);n.quad([0,a,S-.14],[M,a+.041,S+.08],[M,a+.041,S+.29],[0,a,S+.31],"facet"),n.quad([0,a,S-.14],[M,a+.041,S+.08],[M,a+.055,S+.115],[0,a,S-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let v=m*r*.72;n.tube([v,a-.082,2.6],[v,a-.12,3.83],.049,"steel",5);for(let S=0;S<3;S++){let x=(w,y,b)=>[v+Math.sin(w)*y,a-.12+Math.cos(w)*y,b],M=S*2*Math.PI/3;n.quad(x(M,.02,3.8),x(M+.38,.142,3.76),x(M+.93,.146,3.8),x(M+1.1,.024,3.84),"facet")}}for(let m of Ie){let p=m<0?t.fore:[...t.aft,...t.tail],v=Math.min(8,p.reduce((S,x)=>S+(x.kind==="underwater"?x.count*x.barrels:0),0));for(let S=0;S<v;S++){let x=(S%2?1:-1)*r*(m<0?.23:.28),M=m<0?-4.006:3.86,w=a+(.5*(Math.ceil(v/2)-1)-Math.floor(S/2))*.073;n.tube([x,w,M-m*.22],[x,w,M],.041,"facet",6),n.tube([x,w,M],[x,w,M+m*.009],.032,"ink",6)}}let u=s?Gd(n,l,t):l,d=s?.793:0,g=(m,p,v,S)=>[[-.43,v],[.43,v],[1,v+.18],[1,S-.28],[.24,S],[-.24,S],[-1,S-.28],[-1,v+.18]].map(([x,M])=>[d+x*p,u+m,M]);if(n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,p)=>p?p===1?"facet":p===2?m<=2||m===7?"glass":"ink":"hull":"steel"),t.modern)for(let m of Ie)for(let p of[-.29,.12])Nh(n,(v,S,x)=>[d+m*(r*(.518-.04*S)+x),u+.21+.16*S,p+.178*v]);for(let m of[-.24,.021]){let p=u+(m<0?1.04:.93);n.tube([d,u+.55,m],[d,p,m],.034,"steel"),n.box(d,p-.048,m-.038,.068,.056,.144,"light")}Oi(t.bridge,4).forEach((m,p)=>Bi(n,m,d+(p%2?1:-1)*r*.29,u+.58,p<2?-.48:.21,r*.54));let _=m=>m.filter(p=>p.kind!=="underwater");Hd(n,{...t,fore:_(t.fore),aft:_(t.aft),tail:_(t.tail)},s?Dh.carrier:r,u)}function Vy(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of Ie)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(c,f,h=0)=>[r+e*h,f,i+c],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],l=c=>a.map(([f,h])=>o(f,h,c));n.skin([l(-.497),l(0)],(c,f)=>f&&c!==5?"steel":"ink");for(let c=-2;c<=2;c++){let f=(h,u,d)=>o(c*.548+Math.cos(h*Math.PI/4)*u,.27+Math.sin(h*Math.PI/4)*u,d);for(let h=0;h<8;h++)n.quad(f(h,.223,.003),f(h+1,.223,.003),f(h+1,.168,.025),f(h,.168,.025),"steel"),n.tri(f(h,.168,.025),f(h+1,.168,.025),o(c*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+c*.548,.025,.107,.108,"steel")}for(let c=-7;c<=7;c++){let f=c*.159;n.quad(o(f-.033,.013,.002),o(f+.033,.013,.002),o(f+.033,.068,.002),o(f-.033,.068,.002),"steel")}for(let c of Ie)for(let[f,h,u,d]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(_,m,p)=>o(c*(_+.005),m,p);n.quad(g(f,h,-.488),g(u,d,-.488),g(u,d,.01),g(f,h,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let c=-1;c<=1;c++)n.box(s+e*.181,.395,i+c*.88,.212,.23,.79,"steel",.91);if(i<0){let c=(f,h)=>o(f+.082*h,.4+.208*h,.039-.01*h);for(let[f,h]of[[-1.16,-1.02],[-.953,-.892]])n.quad(c(f,0),c(h,0),c(h,1),c(f,1),"mark")}}}function Wd(n,t){if(!t)return;if(t.domain==="air")return ky(n,t);if(t.domain==="submarine")return zy(n,t);let e=t.domain==="land",i=n.positions.length,s=Dh[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(Fy(n,t,s,r),t.hull==="carrier"&&(r=Gd(n,r,t)),By(n,t,r,s),Hd(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;Vy(n,s)}}var Nl=[-1,1];function Xd(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:l,size:c,active:f,defense:h,stores:u,pods:d,bay:g}=t,_=a==="drone"||a==="land-drone",m=a==="seaplane",p=a==="rotorcraft"&&!l,v=a==="carrier"||a==="drone",S=!l&&t.forwardSwept,x=Math.min(16,t.engines),M=l?2.55+(c-4)*.048:p?.94:(v?1.43:1.67)+c*.044,w=l?.32:p?.265:.184+.014*c;function y(P,A,R,U){o(R.map(([L,z,F,W=0])=>[[P-z,A+W,L],[P-z*.56,A+W+F,L],[P+z*.56,A+W+F,L],[P+z,A+W,L],[P+z*.64,A+W-F,L],[P-z*.64,A+W-F,L]]),U)}let b=(P,A)=>A?P<=2?"hull":P===4?"steel":"facet":"steel";l?y(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],b):p?y(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],b):y(0,0,[[-1.38,.026,.038],[-1.06,w*.78,.14],[-.62,w,.2],[.06,w,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],b),_?(y(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):y(0,p?.13:.14,p?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(A,R)=>R?A<=2?"glass":"steel":"ink");let C=p?.96:l?.958:v?.9:.88,T=l?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:S?[[0,-.28,.77,0,.087],[.18,-.31,.61,.009,.076],[.41,-.47,.28,.022,.062],[.72,-.73,-.21,.049,.045],[C,-.88,-.48,.073,.033],[1,-.94,-.63,.096,.018]]:p?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:v?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function E(P){let A=Math.max(1,T.findIndex(z=>z[0]>=P)),R=T[A-1],U=T[A],L=(P-R[0])/(U[0]-R[0]);return R.map((z,F)=>z+(U[F]-z)*L)}for(let P of Nl){let A=function([z,F,W,G,J]){let K=P*M*z,O=W-F;return[[K,G,F],[K,G+J*.75,F+O*.115],[K,G+J,F+O*.43],[K,G+J*.37,W-O*.17],[K,G,W],[K,G-J*.72,F+O*.55],[K,G-J*.49,F+O*.12]]},R=C-(p?.075:l?.041:.047),U=[...T,E(R),...p&&!S?[E(C)]:[]].sort((z,F)=>z[0]-F[0]),L=U.map(A);if(o(L,(z,F)=>{if(!F)return"steel";let W=U[F][0];return W>R&&W<=C?"mark":W>C&&z===0?"light":["light","hull","hull","facet","facet","steel","steel"][z]}),!p)for(let z=1;z<L.length;z++){if(U[z-1][0]<(l?.42:.41)||U[z][0]>R)continue;let F=(J,K)=>{let O=J[3],X=J[4];return[O[0],O[1]+.002+K*(X[1]-O[1]),O[2]+K*(X[2]-O[2])]},W=L[z-1],G=L[z];i(F(W,0),F(G,0),F(G,.055),F(W,.055),"steel")}if(!l){S&&!p&&(i([P*.09,.064,-.94],[P*.53,.081,-.69],[P*.53,.08,-.61],[P*.09,.057,-.58],"hull"),e([P*.09,.064,-.94],[P*.53,.081,-.69],[P*.17,.098,-.77],"light"));let z=p?.39:v?.59:.705;i([0,.1,.73],[P*z,.148,1.04],[P*z,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[P*z,.149,1.04],[P*z*.56,.169,1.003],"facet")}if(m){let z=P*.51;y(z,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],F=>F===1?"hull":"steel"),r([z,-.39,-.52],[z*.72,-.01,-.34],.03,"steel"),r([z,-.39,.23],[z*.74,0,.13],.03,"steel")}}if(!l){let P=p?1.69:1.31,A=p?.19:.077,R=v?.11:.014;for(let U of v?Nl:[1]){let L=(G,J)=>[U*(R+G*(v?.36:0)),A+G,J],F=L(.421,P-.61+.322468085106383),W=L(.421,P+.028-.421*.078/.47);i(L(0,P-.61),F,W,L(0,P+.028),"hull"),i(F,L(.47,P-.25),L(.47,P-.05),W,"mark")}}for(let P=0;P<x;P++){let A=Math.floor(x/2),R=x%2===1&&P===x-1,U=R?0:(l?.18:.246)+(P>>1)*(l?.51:.37)/Math.max(1,A-1),[,L,,z,F]=E(U),W=(P%2?-1:1)*U*M,G=l?Math.min(.118,.745/Math.max(1,A)):R?.145:.122,J=R?l?.08:p?-.08:S?.32:-1.32:L-.12,K=R&&l?.221:R&&p?.301:R?0:l?z+F+G*.42:z+.022,O=S&&!p?R?.96:.6-U*.7-J:G*(l?5.6:3.95);y(W,K,[[J,G*.84,G*.83],[J+.045,G,G],[J+O*.62,G,G*.88],[J+O,G*.67,G*.59]],(X,V)=>V?V===1?"light":X===1?"facet":X<3?"steel":"ink":"ink"),y(W,K,[[J-.009,G*.57,G*.56],[J-.004,G*.57,G*.56]],"ink"),s(W,K-G*.22,J+O,G*.72,G*.28,.017,"tip")}if(p){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let P=0;P<4;P++){let A=P*Math.PI/2+.33,R=(U,L)=>[Math.cos(A)*U-Math.sin(A)*L,.555,-.1+Math.sin(A)*U+Math.cos(A)*L];i(R(0,-.056),R(1.39,-.04),R(1.39,.045),R(0,.056),"steel"),i(R(1.39,-.04),R(1.55,-.04),R(1.55,.045),R(1.39,.045),"mark")}}for(let[P,A]of f.entries()){let R=P===0&&f.length%2===1,U=P-f.length%2,L=R?0:(l?.285:.42)+Math.floor(U/2)*(l?.165:.119),z=(U%2?-1:1)*L*M,[,F,,W,G]=E(L),J=R?l?-1.31:p?-1.18:-1.38:F,K=R?-.066:W-G*.4;s(z,K-.04,J-.045,.14,.082,.254,"steel",.82);for(let O=0;O<A;O++){let X=z+(O-(A-1)*.5)*.033;r([X,K,J-.126],[X,K,J-.365],.016,"steel"),r([X,K,J-.33],[X,K,J-.373],.019,"light")}}for(let[P,A]of h.entries()){let R=P===0,U=R?0:P%2?1:-1,L=U*w*.97,z=R?p?.305:.183:.058,F=R?l?.31:.25:-.32+Math.floor((P-1)/2)*.285;s(L,z-.066,F,.158,.14,.16,"facet",.74),s(L,z+.07,F,.095,.015,.09,"light");for(let W=0;W<A;W++){let G=(W-(A-1)*.5)*.033,J=[L+(R?G:0),z+.033,F+(R?0:G)],K=[L+U*.325+(R?G:0),z+.127,F+(R?.36:.156)+(R?0:G)];r(J,K,.016,"steel"),r(J.map((O,X)=>O*.12+K[X]*.88),K,.019,"light")}}if(g){let P=l?.226:.146,A=l?-.226:p?-.341:-.243;s(0,A,-.114,P*2,.124,1.154,"ink");for(let R of Nl){s(R*P,A-.005,-.114,.05,.099,1.166,"steel");let U=R*(g==="closed"?.006:P*.76),L=A-(g==="closed"?.009:P*1.04);i([R*P,A,-.691],[U,L,-.691],[U,L,.462],[R*P,A,.462],g==="closed"?"facet":"hull"),g==="open"&&s(R*P*.78,A-.013,-.106,.016,.012,.876,"tip")}}let D=[...u,...d];for(let P=0;P<D.length;P++){let A=D[P],R=!g&&D.length%2===1&&P===0,U=P-(g?0:D.length%2),L=U%2?-1:1,z=R?0:(l?.233:.281)+Math.floor(U/2)*.139,F=z*M*L,[,W,G,J]=E(z),K=R?-.126:W+(G-W)*.42,O=R?p?-.52:-.366:J-(p?.244:.223),X=A==="torpedo"?.485:A==="tank"?.383:A==="pod"?.251:.285;if(r([F,J,K],[F,O,K],.027,"steel"),y(F,O,[[K-X,.019,.019],[K-X*.67,.067,.067],[K+X*.61,.06,.06],[K+X,.03,.03]],(V,nt)=>nt===1&&A==="pod"?"glass":nt===1&&V===1?"tip":A==="tank"?"hull":A==="pod"?"steel":"facet"),A!=="pod"&&A!=="tank")for(let V of Nl)e([F,O,K+X],[F+V*.109,O,K+X],[F,O,K+X*.44],"steel")}}function qd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,tri:r}=n,{type:o,rank:a,sections:[l,c,f,h,u,d]}=t,g=[-1,1];function _(M,w,y){for(let b of g)for(let C of[-.41,.29,.59])i([M+b*.23,.135,w+C],[M+b*.4,.135,w+C],.143,"ink",6);e(M,.17,w,.72,.18,1.54,"steel"),e(M,.32,w-.44,.71,.41,.55,"hull",.87),e(M,.49,w-.45,.72,.137,.54,"ink",.89),e(M,.625,w-.45,.68,.062,.51,"hull"),e(M-.148,.687,w-.45,.092,.012,.47,"mark");for(let b of g)e(M+.25*b,.33,w-.72,.105,.08,.024,"glass");if(y==="supply"){e(M,.33,w+.29,.69,.44,.92,"deck",.82);for(let b of g)e(M,.34,w+.28+.28*b,.71,.46,.075,"steel",.85)}else if(y==="command"||y==="signal")e(M,.33,w+.29,.68,.39,.87,"facet"),e(M,.7,w+.29,.71,.056,.87,"light"),e(M,.75,w+.29,.15,.24,.15,"ink"),i([M-.25,.56,w+.42],[M-.25,1.56,w+.52],.018,"steel"),i([M-.25,1.54,w+.52],[M-.25,1.59,w+.52],.032,"tip"),e(M,1,w+.29,.8,.17,.11,"facet",.87),y==="signal"&&i([M,1.06,w+.29],[M,1.25,w+.24],.41,"light",8);else if(y==="medic")e(M,.32,w+.23,.75,.54,1,"white",.95),e(M,.861,w+.23,.18,.017,.59,"tip"),e(M,.862,w+.23,.55,.017,.18,"tip");else if(y==="drone"){e(M,.35,w+.28,.71,.11,.9,"steel");for(let b of g)for(let C of g)i([M,1.33,w+.25],[M+b*.45,1.37,w+.25+C*.36],.04,"hull"),e(M+b*.45,1.4,w+.25+C*.36,.48,.02,.054,"ink");e(M,1.3,w+.25,.34,.18,.46,"light",.55)}else{let b=y==="sam";e(M,.32,w+.35,.64,.25,.63,"steel");for(let C of[-1,0,1]){let T=[M+C*.209,.57,w+.64],E=[M+C*.209,b?1.54:1.02,w-(b?.015:.37)];i(T,E,.137,"hull",4),i(E,[E[0],E[1]+.06,E[2]-.06],.119,C?"steel":"light",4)}}}function m(M,w,y){let b=y==="heavy"?1.33:y==="cruiser"?.88:1,C=y==="spg",T=b*.5;for(let A of g){s([.65,1.08].map(R=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([U,L])=>[M+R*A*T,L,w+U])),R=>R===4?"facet":"ink");for(let R=-1;R<=1;R++)e(M+A*T*.88,.245,w+.51*R,T*.49,.19,.49,R?"steel":"facet",.88);e(M+A*T*1.117,.26,w,.013,.116,.209,"mark")}e(M,.21,w,T*2,.325,1.71,"facet",.84),e(M,.48,w,T*1.76,.079,1.61,"hull",.95);for(let A of g)e(M+A*T*.65,.49,w-.799,.1,.05,.055,"glass");for(let A=0;A<3;A++)e(M,.56,w+.46+.09*A,T*.94,.014,.059,"ink");let E=C?.26:-.065;e(M,.55,w+E,T*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([A,R])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([U,L])=>[M+U*T*R*.89,A,w+E+L*R*(C?.57:.49)])),(A,R)=>R===2?"light":A===0?"steel":"hull"),e(M+.095,.92,w+E,.29,.1,.23,"steel",.87),e(M+.095,1.02,w+E,.24,.025,.14,"facet");let D=C?-1.67:-1.46,P=C?1.38:.9;i([M,.74,w+E-.24],[M,P,w+D],.065,"steel",6),i([M,P-(C?.07:.016),w+D+.13],[M,P,w+D],.092,"ink",6),i([M,P,w+D],[M,P+.004,w+D-.038],.079,"shadow",6),e(M-T*.42,.892,w+E+.05,.087,.043,.34,"mark",.96)}function p(M,w){s([[-1.16,.51,.23,.56,.34,.62,.3],[-.94,.31,.31,.43,.49,.57,.45],[-.63,.15,.32,.37,.52,.67,.43],[.78,.15,.32,.37,.52,.67,.43],[.99,.24,.31,.38,.49,.64,.41]].map(([b,C,T,E,D,P,A])=>[[-T,C],[T,C],[D,E],[D,P-.09],[A,P],[-A,P],[-D,P-.09],[-D,E]].map(([R,U])=>[M+R,U,w+b])),b=>b===4?"hull":b===3||b===5?"light":"facet"),e(M,.594,w-1.12,.69,.06,.063,"hull",.84);for(let b of g){let C=[[-.91,.28],[-.65,.01],[.66,.01],[.91,.24],[.84,.38],[-.81,.38]];s([.31,.49].map(T=>C.map(([E,D])=>[M+T*b,D,w+E])),"ink");for(let T=-3;T<=3;T++){let E=w+T*.252,D=Math.abs(T)===3?.253:.15,P=A=>[M+b*.493,D+.11*Math.sin(A*Math.PI/4),E+.11*Math.cos(A*Math.PI/4)];for(let A=0;A<8;A++)r(P(A),P(A+1),[M+b*.515,D,E],"steel")}e(M+b*.493,.33,w,.079,.085,1.69,"hull"),e(M+b*.52,.424,w-.3,.012,.118,.186,"mark"),e(M+b*.35,.56,w-.91,.093,.048,.066,"glass"),i([M+b*.389,.408,w+.96],[M+b*.389,.408,w+1.03],.082,"ink",6),e(M+b*.166,.666,w+.397,.314,.034,.71,"facet",.93),e(M+b*.166,.698,w+.397,.27,.019,.645,"hull"),e(M+b*.079,.717,w+.397,.033,.021,.164,"steel")}e(M,.218,w+.99,.574,.395,.042,"ink"),e(M,.235,w+1.01,.535,.353,.036,"hull",.96),e(M,.242,w+1.03,.594,.055,.058,"steel"),e(M,.497,w+1.045,.19,.031,.027,"steel"),i([M+.18,.66,w-.297],[M+.18,.739,w-.297],.208,"ink",8),e(M+.18,.724,w-.297,.39,.176,.409,"hull",.68),e(M+.18,.9,w-.238,.21,.033,.129,"light"),i([M+.18,.815,w-.43],[M+.18,.895,w-.953],.034,"steel",6),i([M-.231,.66,w-.452],[M-.231,.748,w-.452],.142,"steel",8),e(M-.231,.731,w-.452,.193,.04,.16,"light",.89),e(M-.231,.694,w-.579,.149,.037,.036,"glass");for(let b=0;b<3;b++)e(M-.222,.67,w-.241+.076*b,.265,.013,.039,"ink")}function v(M,w,y){for(let b of g)i([M+.23*b,.17,w],[M+.44*b,.17,w],.189,"ink",7),i([M,.32,w],[M+b*.54,.04,w+.78],.074,"steel");if(e(M,.27,w,.62,.15,.56,"facet",.85),e(M,.41,w-.12,.74,.42,.095,"hull",.65),y)for(let b of g)i([M+b*.16,.44,w],[M+b*.16,1.29,w-.74],.064,"mark");else i([M,.47,w],[M,.86,w-1.13],.078,"ink",6)}function S(M,w,y){for(let b=-1;b<=1;b++){let C=M+b*.32,T=w+Math.abs(b)*.21;for(let E of g)i([C+E*.075,.01,T+.06*E],[C+E*.043,.29,T],.055,"ink");if(e(C,.27,T,.21,.31,.168,"hull",.83),e(C,.52,T,.235,.055,.2,"mark"),e(C,.56,T,.148,.15,.15,"ink"),e(C,.66,T,.193,.1,.208,y==="engineer"?"light":"steel",.7),y==="engineer"){e(C,.303,T+.13,.201,.252,.134,"deck",.88),e(C,.383,T+.13,.21,.046,.15,"steel"),i([C-.095,.5,T],[C-.122,.293,T-.044],.05,"facet"),i([C+.095,.5,T],[C+.125,.372,T],.05,"facet"),i([C+.125,.372,T],[C+.15,.369,T-.12],.047,"hull"),i([C+.15,.116,T-.188],[C+.15,.698,T-.035],.025,"deck"),b?(e(C+.15,.058,T-.19,.13,.153,.042,"steel",.7),e(C+.15,.672,T-.035,.112,.033,.04,"steel")):i([C+.15,.73,T-.203],[C+.15,.659,T+.128],.045,"steel");continue}i([C+.109,.371,T+.15],[C+.11,.51,T-.427],.027,"steel"),(y==="mountain"||y==="assault")&&e(C,.32,T+.13,.204,.32,.118,"deck"),y==="sof"&&e(C,.6,T-.072,.142,.052,.04,"glass")}}function x(M,w){if(["tank","heavy","cruiser","spg"].includes(o))m(M,w,o);else if(o==="marine")p(M,w);else if(["at","artillery"].includes(o))v(M,w,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(o))_(M,w,{motor:"supply",transport:"supply",shortDrone:"drone"}[o]??o);else if(o==="cavalry")for(let y of g){e(M+y*.31,.28,w,.31,.33,.82,"deck"),e(M+y*.31,.57,w-.32,.205,.35,.31,"steel"),e(M+y*.31,.61,w,.23,.42,.26,"hull");for(let b of g)e(M+y*.31,0,w+b*.26,.166,.32,.088,"ink")}else S(M,w,o)}if(l)for(let M=0;M<a;M++)x([0,-1.46,1.46][M],M?-.96:-1.82);c&&v(-2.29,.94,!1),u&&_(0,.38,"command"),f&&_(-1.02,1.92,"ssm"),h&&_(1.82,1.22,"sam"),d&&_(.38,2.28,"supply")}var Yd=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],Gy=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Zd(n,t,e=0){let i=ao[e].map(lo);if(n==="army")for(let s=0;s<3;s++)i[s]=lo(Yd[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=lo(n==="army"&&s<3?Yd[1][s]:ao[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*Gy[s]))}return i[7]=lo(Dl(e,t)),i}var Jd=n=>Dl(0,n)??"#8b989d";function Hy({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var Wy={navy:Wd,air:Xd,army:qd,ballistic:Hy};function Kd(n){let t=zd(),e=Wy[n.branch];if(!e)return;e(t,n);let i=Zd(n.branch,"ally").map(([a,l,c])=>a<<16|l<<8|c),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(Lh.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new mr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Uh(n,t=!1){let e=new $i({vertexColors:!0,flatShading:!0,side:Ee,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}var $d=n=>Math.max(1,Math.min(3,Math.floor(Number(n.runways)||1)));function jd(n,t){if(n==="port")return t.portType==="trade"||t.portType==="supply"?t.portType:"cargo";if(n==="city")return t.city==="metro"||t.city==="fortress"?t.city:"town";if(n==="airport")return t.airportType==="airship"||t.airportType==="anchorage"?t.airportType:"runway"+$d(t)}function Qd(n,t={}){let e=jd(n,t);if(e)return n+":"+e+":"+(t.permanence==="permanent"?"P":"T")}function Ul(n,t={},e="near"){let i=e==="near",s=e==="far",r=t.permanence==="permanent",o=jd(n,t),a=r?.22:.09,l=2370362,c=4739172,f=7107715,h=10066845,u=13882052,d=8939605,g=12015424,_=13208387,m=4553360,p=16761992,v=[],S=[],x=new Nt;function M(A,R,U,L,z=1){v.push(...A,...R,...U),x.set(L),i?L===p&&x.multiplyScalar(2):x.setScalar(Math.min(1,.07+.62*(x.r+x.g+x.b))*z);for(let F=0;F<3;F++)S.push(x.r,x.g,x.b)}function w(A,R,U,L,z,F){M(A,R,U,z,F),M(A,U,L,z,F)}function y(A,R,U,L,z){return[[A-U/2,z,R-L/2],[A-U/2,z,R+L/2],[A+U/2,z,R+L/2],[A+U/2,z,R-L/2]]}function b(A,R,U,L,z,F){w(...y(A,R,U,L,z),F)}function C(A,R,U){for(let L=2;L<R.length;L++)M(R[0],R[L-1],R[L],U);if(!s){for(let L=0;L<R.length;L++){let z=(L+1)%R.length;w(A[L],A[z],R[z],R[L],U,L%2?.44:.7)}if(i)for(let L=2;L<A.length;L++)M(A[0],A[L],A[L-1],U)}}function T(A,R,U,L,z,F,W=a,G=1){if(s&&W>=a)return b(A,R,U*G,L*G,a+.02+(W+z)*.025,F);C(y(A,R,U,L,W),y(A,R,U*G,L*G,W+z),F)}function E(A,R,U,L,z=a,F=i?10:6){let W=G=>Array.from({length:F},(J,K)=>{let O=K*2*Math.PI/F;return[A+Math.sin(O)*U,G,R+Math.cos(O)*U]});if(C(W(z),W(z+L),h),i){C(W(z+L),W(z+L+.045),g);let G=W(z+L+.045);for(let J=0;J<F;J++)M(G[J],G[(J+1)%F],[A,z+L+U*.46,R],u)}}function D(A,R,U,L,z,F){if(T(A,R,U,L,z,h),s)return;let[W,G,J,K]=y(A,R,U*1.06,L*1.04,a+z),O=[A,a+z+U*.31,W[2]],X=[A,a+z+U*.31,G[2]];w(W,G,X,O,F,.67),w(O,X,J,K,F),M(W,O,K,h),M(G,J,X,h),i&&(T(A,R-L/2,U*.38,.025,z*.73,l),T(A+U/2,R,.025,L*.67,.06,p,a+z*.51))}if(r&&T(0,0,3.6,3.6,.135,h,0),T(0,0,r?3.29:3.6,r?3.29:3.6,r?.085:a,c,r?.135:0),i)for(let A of[-1.68,1.68])for(let R of[-1.68,1.68])r?T(A,R,.22,.22,.15,f,.135):b(A,R,.17,.08,a+.01,_);if(n==="city")if(o==="town"){for(let A of[-.9,0,.9])for(let R of[-.69,.69])s&&R>0&&A===0||D(A,R,.61,.82,A===0?.53:.33,R<0==(A===0)?d:g);i&&T(.18,.89,.11,.15,.29,f,a+.58)}else if(o==="metro"){let A=[.6,1.12,.75,1.46,1.9,1.04,.96,.5,1.34];for(let R=0;R<9;R++){if(s&&R%2)continue;let U=(R%3-1)*.87,L=(Math.floor(R/3)-1)*.87,z=A[R];if(T(U,L,.64,.67,z,R%3?f:h),i){for(let F=.22;F<z-.08;F+=.28)T(U,L,.654,.684,.073,F>.62?m:l,a+F);T(U,L,.39,.4,.1,h,a+z)}}}else{for(let A of[-1,1])if(T(A*1,0,.28,2,.51,f),T(A*.63,-1,.74,.28,.51,f),!s)for(let R of[-1,1])T(A*1,R,.56,.56,.86,h,a,.85),i&&(T(A*1,R,.59,.59,.13,f,a+.86),T(A*1,R,.37,.37,.07,l,a+.99));if(T(0,1,1.9,.28,.51,f),T(0,0,.88,.85,1.15,h),i){T(0,-1,.64,.34,.12,h,a+.42),T(0,0,.98,.95,.14,f,a+1.15);for(let A of[-1,1])for(let R of[-.38,.38])T(A*.39,R,.19,.19,.15,h,a+1.29)}}else if(n==="port")if(b(0,-.75,2.59,1.54,a+.008,l),o==="trade"){for(let A of[-.79,.79])D(A,.69,.72,1.01,.47,d),T(A,-.58,.32,1.3,.13,h);s||T(0,-.71,.55,1.54,.14,f),T(0,.35,.55,.62,1.07,h),i&&(T(0,.35,.57,.63,.13,p,a+.82),T(0,.35,.73,.78,.4,m,a+1.07,.19))}else if(o==="supply"){for(let A of[-.7,.7])T(A,-.72,.48,1.58,.13,f),s?T(A,.61,.83,.85,.7,u):(E(A,.64,.44,.71),T(A,-.66,.09,1.51,.12,_,a+.13),i&&T(A,-1.34,.25,.14,.26,_,a+.13));if(s)T(0,0,.41,.48,.91,h);else for(let A of[.29,.99])E(0,A,.21,.42)}else{for(let A of[-.83,.83])T(A,-.61,.55,1.37,.12,f),T(A,-.23,.22,.23,.99,_,a+.12),s||(T(A,-.51,.16,1.61,.13,_,a+1.11),i&&(T(A,.18,.33,.35,.22,l,a+1.12),T(A,-1.16,.03,.03,.49,l,a+.62),T(A,-1.16,.1,.12,.08,_,a+.56)));if(s)T(0,.69,2.2,.8,.4,h);else for(let A=0;A<3;A++)for(let R=0;R<2;R++){let U=(A-1)*.8,L=.43+R*.47;T(U,L,.71,.39,.29,[m,g,_][(A+R)%3]),i&&A!==R&&T(U,L,.71,.39,.28,[_,f,m][A],a+.29)}}else if(o==="airship"){if(s)T(0,.33,1.64,1.91,1.19,h);else{let A=i?10:4,R=(U,L=0)=>[[-.84-L,a,U],...Array.from({length:A+1},(z,F)=>{let W=F*Math.PI/A;return[-(.84+L)*Math.cos(W),a+.48+(.71+L)*Math.sin(W),U]}),[.84+L,a,U]];if(C(R(1.27),R(-.65),f),i){for(let U of[-.62,0,.62,1.22]){let L=R(U,.012),z=R(U+.042,.012);for(let F=0;F<=A+1;F++)w(L[F],z[F],z[F+1],L[F+1],h)}T(0,-.657,1.22,.04,.72,l),T(0,-.68,.037,.035,.72,h)}}T(0,-1.18,.32,.32,1.32,h,a,.32),T(0,-1.18,.34,.32,.12,_,a+1.32)}else{if(o==="anchorage"){b(0,-.52,1.72,1.95,a+.009,m);for(let A of[-.44,.44])if(T(A,-.31,.29,2.21,.105,h),i){T(A,.79,.49,.33,.13,d);for(let R of[-1.24,-.88,-.52])b(A,R,.19,.05,a+.114,u)}if(!s)for(let A of[-.58,0,.58])T(A,-1.45,.12,.12,.18,g)}else{let A=$d(t);for(let R=0;R<A;R++){let U=(R-(A-1)/2)*.56;if(T(U,0,.445,3.11,.04,i?l:h),i){for(let L=-3;L<=3;L++)b(U,L*.35,.042,.17,a+.05,u);for(let L of[-1.34,1.34])for(let z of[-.1,0,.1])b(U+z,L,.056,.21,a+.05,u)}}}if(T(-1.12,-.83,.27,.28,.67,h,a,.7),T(-1.12,-.83,.42,.41,.15,i?p:u,a+.67),i){T(-1.12,-.83,.46,.46,.06,f,a+.82);for(let A of[.05,.83])D(-1.1,A,.37,.64,.26,f)}}if(i){let A=0;for(let R of["repair","supply","control"])for(let U=0;U<Math.min(6,t[R]);U++,A++){let L=A%2?1.485:-1.485,z=1.32-Math.floor(A/2)*.33;R==="supply"?E(L,z,.124,.29,a,6):T(L,z,.245,.265,R==="repair"?.29:.56,R==="repair"?d:h,a,.83)}for(let R=0;R<Math.min(5,t.deck);R++){let U=n==="airport"?1.13:(R-2)*.44,L=n==="airport"?-1.16+R*.55:1.45;T(U,L,.056,.35,.04,u),T(U,L-.044,.335,.074,.03,h,a+.04),T(U,L+.127,.14,.043,.04,f,a+.04)}}let P=new he;return P.setAttribute("position",new $t(v,3)),P.setAttribute("color",new $t(S,3)),i&&P.computeVertexNormals(),P}function Fh(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function Oh(n,t){if(!(n!=="column"||!["marine","engineer"].includes(t?.type)))return{branch:"army",type:t.type,rank:Math.max(0,Math.min(3,t.rank??3)),sections:[!0,!1,t.rear>0,!1,t.command>0,t.aid>0]}}function tp(n,t={}){if(["port","airport","city"].includes(n))return Ul(n,t);let e=t?.plan??Fh(n,t)??Oh(n,t);if(e&&!n.startsWith("star")){let y=Kd(e);if(y)return t?.plan||y.deleteAttribute("paintRole"),y}let i=[],s=[],r=new Nt,o=new k,a=new Ze,l=2237750,c=5462119,f=9736596,h=9139044,u=16760692,d=1646122;function g(y,b,C,T){i.push(...y,...b,...C),r.set(T),T===u&&r.multiplyScalar(3.5);for(let E=0;E<3;E++)s.push(r.r,r.g,r.b)}function _(y,b,C,T,E){g(y,b,C,E),g(y,C,T,E)}function m(y,b){let C=y[0].length;for(let T=1;T<y.length;T++)for(let E=0;E<C;E++){let D=(E+1)%C;_(y[T-1][E],y[T-1][D],y[T][D],y[T][E],typeof b=="function"?b(E,T):b)}for(let T of[y[0],y.at(-1)])for(let E=2;E<C;E++)g(T[0],T[E-1],T[E],typeof b=="function"?b(0,0):b)}function p(y,b,C,T,E,D,P=c,A=1){m([0,1].map(R=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,L])=>[y+U*T*.5*(R?A:1),b+R*E,C+L*D*.5*(R?A:1)])),P)}function v(y,b,C,T=l,E=4){o.set(...b).sub(new k(...y)).normalize(),a.setFromUnitVectors(new k(0,1,0),o),m([y,b].map(D=>Array.from({length:E},(P,A)=>{let R=(A+.5)*Math.PI*2/E;return new k(Math.cos(R)*C,0,Math.sin(R)*C).applyQuaternion(a).add(new k(...D)).toArray()})),T)}function S(y,b,C,T,E,D,P){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([A,R])=>Array.from({length:10},(U,L)=>{let z=L*Math.PI/5;return[y+T*R*Math.cos(z),b+E*R*Math.sin(z),C+A*D]})),P)}function x(y,b,C,T){p(y,b,C,.18*T,.13*T,1.4*T,c),p(y,b+.06,C-.14*T,1.4*T,.055*T,.28*T,f),p(y,b+.09*T,C+.55*T,.64*T,.06*T,.14*T,c)}function M(y,b,C,T,E,D,P=0){D===1&&b>.24&&p(y,.23,C,.38,b-.23,.16,l),p(y,b,C,.45*D,.095*D,.18*D,l),p(y,b+.086*D,C,.44*D,.187*D,.19*D,c,.79),p(y,b+.27*D,C,.33*D,.016*D,.14*D,f);for(let A=0;A<E;A++){let R=(A-(E-1)/2)*.085*D;v([y+(P?0:R),b+.176*D,C+(P?R*.47:0)],[y+(P?P*.48*D:R),b+.31*D,C+(P?R*.47:.405*D*T)],.028*D,d)}}if(n==="skyship"){S(0,.62,0,.74,.73,1.4,y=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][y]);for(let y of[-1,1])g([0,.62,.83],[0,.62+y*1.04,1.36],[0,.62,1.29],c),g([0,.62,.83],[y*1.06,.62,1.36],[0,.62,1.29],f),S(y*.65,.18,.45,.134,.114,.35,c),v([y*.65,.18,.77],[y*.65,.18,.86],.18,l,6);for(let y of[-.43,.43])for(let b of[-1,1])v([b*.17,-.2,y],[b*.49,.17,y],.023,f);for(let y of[-.36,.36])for(let b=0;b<10;b++){let C=T=>[.745*Math.cos(T*Math.PI/5),.62+.736*Math.sin(T*Math.PI/5),y];v(C(b),C(b+1),.013,c)}p(0,-.29,0,.43,.28,1.32,c,.78),p(0,-.18,0,.45,.04,1.22,u);for(let[y,b]of[[t.fore,-1],[t.aft,1]])y?.forEach((C,T)=>M(0,-.42,b*(.26+T*.17),b,C,.48))}else if(["wing","rotor"].includes(n)){let y=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;S(0,0,0,.195,.19,1.36,c),S(0,.16,-.48,.123,.096,.38,l);for(let C of[-1,1])_([0,0,-.58],[y*C,.095,-.2],[y*C,.1,.07],[0,0,.13],f),_([0,.09,.75],[C*.64,.14,1.02],[C*.64,.14,1.2],[0,.09,1.14],c),t.water==="float"&&(S(C*.45,-.44,-.14,.083,.105,.83,c),v([C*.45,-.4,0],[C*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],l),t.water==="boat"&&S(0,-.19,0,.21,.14,1.28,l);let b=t.engines||1;for(let C=0;C<b;C++){let T=(C-(b-1)/2)*y*1.54/Math.max(b,2),E=T===0?-1.12:-.41;v([T,0,E-.24],[T,0,E+.22],.146,c,7),v([T,0,E-.26],[T,0,E-.23],.136,d,7)}if(n==="rotor"){v([0,.1,0],[0,.52,0],.044);for(let C of[-1,1])v([-1.18,.52,C*1.18],[1.18,.52,-C*1.18],.04,d)}t.stores?.forEach((C,T)=>{let E=t.stores.length===1?0:(T%2?1:-1)*(.43+.26*Math.floor(T/2));v([E,0,-.1],[E,-.31,-.1],.035),S(E,-.34,-.13,.09,.088,C==="torpedo"?.85:C==="tank"?.63:.4,C==="tank"?f:l)})}else if(["armor","column","battery"].includes(n)){let y=t.type??"infantry";for(let b=0;b<(t.rank??3);b++){let C=[0,-.78,.78][b],T=[-.65,.23,.23][b];if(["infantry","mountain","assault","sof","cavalry"].includes(y))for(let E=-1;E<=1;E++)p(C+E*.198,0,T,.115,.32,.12,l,.7),p(C+E*.198,.33,T,.098,.1,.097,f);else{let E=y==="heavy";p(C,0,T,E?.79:.58,E?.4:.286,.96,c,.83);for(let D of[-1,1])p(C+D*.27,0,T,.14,.16,1,d);if(["ssm","sam"].includes(y))for(let D=-1;D<=1;D++)v([C+D*.17,.34,T+.31],[C+D*.17,1,T-.53],.078,f);else if(y==="signal")v([C,.26,T],[C,1.38,T],.025);else if(y==="medic"){p(C,.27,T,.49,.25,.72,f);for(let D of[0,1])p(C,.53,T,D?.37:.1,.02,D?.1:.37,12203311)}else["motor","transport"].includes(y)?p(C,.28,T+.11,.53,.31,.63,h,.79):(y==="spg"&&p(C,.28,T+.1,.52,.21,.56,l,.8),M(C,y==="spg"?.47:E?.4:.28,T,-1,1,E?1.26:1))}}if(t.rank!==0){for(let b=0;b<t.rear;b++)v([-.5+.49*b,.14,1.18],[-.5+.49*b,.61,.62],.105,c);for(let b=0;b<t.aid;b++)p(1.23,.01,-.75+b*.54,.35,.34,.43,h,.46);for(let b=0;b<t.front;b++)p(-.6+b*.6,0,-1.3,.34,.16,.24,c,.55);t.command&&v([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let y=Number(n.slice(4));for(let b=0;b<2;b++){let C=T=>{let E=T*Math.PI/y+b*Math.PI/y,D=(T%2?.76:1.66)*(1-b*.21);return[D*Math.sin(E),.65+b*.45+D*.31*Math.sin(E+b*3),-D*Math.cos(E)]};for(let T=0;T<2*y;T++)v(C(T),C(T+1),.052,b?u:f)}for(let b=0;b<y;b++)p(1.94*Math.sin(b*6.28/y),.75+.43*Math.sin(b),1.94*Math.cos(b*6.28/y),.11,.21,.11,f,.12)}else{let y=n==="carrier"||t.runway>0,b=y?.78:n==="armored"?.58:n==="recon"?.34:.46,C=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(C.map(([P,A,R])=>[[-A*b,R,P],[A*b,R,P],[A*b*.86,-.055,P],[-A*b*.86,-.055,P]]),P=>P===0?h:l),y?p(0,.26,0,1.63,.058,2.75,h):p(0,.23,0,b*1.46,.108,1.21,c);let T=y?.63:0,E=n==="armored"?4:2;for(let P=0;P<E;P++)p(T,.334+P*.125,-.24,.33-P*.037,.13,.21,c,.82),p(T,.447+P*.125,-.24,.39-P*.04,.023,.22,f);let D=.35+E*.125;v([T,.32,.53],[T,.91,.53],.016,l),v([T,D+.27,-.24],[T,.9,.53],.007,d),v([T-.21,.83,.53],[T+.21,.83,.53],.012,l);for(let P of[-1,1])v([P*b*.65,.25,-.49],[T,D+.05,-.24],.009,c);p(T,D,-.24,.32,.033,.14,u),v([T,D,-.24],[T,D+.375,-.24],.021);for(let P=0;P<(t.bridge||1);P++)p(T,D+.093+P*.078,-.24,.34-P*.04,.015,.018,d);for(let P=0;P<(n==="armored"?2:1);P++){let A=.078+P*.219;v([T,.31,A],[T,.731,A+.04],.086,c,8),v([T,.704,A+.04],[T,.77,A+.04],.093,d,8)}for(let[P,A]of[["fore",-1],["aft",1]])(t[P]??[]).forEach((R,U)=>M(0,.24+U*.105,A*(1.04-U*.245),A,R,1));t.mid?.forEach((P,A)=>M(-b*.61,.35,-.43+A*.31,-1,P,.51)),t.mid2?.forEach((P,A)=>M(b*.61,.35,-.26+A*.31,1,P,.51)),t.beam?.forEach((P,A)=>M((A%2?1:-1)*b,.23,-.51+Math.floor(A/2)*.32,0,P,.54,A%2?1:-1)),t.tail?.forEach((P,A)=>M((A-1)*.16,.26,1.23,1,P,.37));for(let P=0;P<t.catapult;P++)v([0,.29,1.08],[P?-.63:.63,.4,1.34],.048,f);for(let P=0;P<Math.min(t.deck,y?6:2);P++)x(P%2?-.29:.24,.41,y?-.97+Math.floor(P/2)*.74:1.19,.22);for(let P of[-1,1])for(let A=1;A<C.length;A++){let[R,U,L]=C[A-1],[z,F,W]=C[A];v([b*U*P,L,R],[b*F*P,W,z],.009,f),v([.9*b*U*P,.02,R],[.9*b*F*P,.02,z],.012,f)}for(let P of[-1,1])for(let A=-3;A<=3;A++)p(b*P,.145,A*.185,.017,.02,.021,A%3?d:u)}let w=new he;return w.setAttribute("position",new $t(i,3)),w.setAttribute("color",new $t(s,3)),w.computeVertexNormals(),w}function ep(n,t){return t?.branch==="army"&&t.type==="marine"?"amphibian":t?.wing?"flying-wing":t?.forwardSwept?n==="rotor"?"forward-rotor":"forward-wing":t?.modern?"modern-"+n:n}function np(n,t=!1){let e=n.startsWith("modern-");e&&(n=n.slice(7));let i=[],s=[];function r(f,h,u,d){i.push(...f,...h,...u);for(let g=0;g<3;g++)s.push(d,d,d)}function o(f,h,u,d=.8,g=.6){let _=f.length,m=f.reduce(([x,M],[w,y])=>[x+w/_,M+y/_],[0,0]),p=f.map(([x,M])=>[x,h,M]),v=f.map(([x,M])=>[m[0]+(x-m[0])*d,h+u,m[1]+(M-m[1])*d]),S=[m[0],h+u+.022,m[1]];for(let x=0;x<_;x++){let M=(x+1)%_,w=g*(.045+.095*(1+Math.sin(x*2.3)));if(t||(r([m[0],h,m[1]],p[x],p[M],.07),r(p[x],p[M],v[x],w),r(v[x],p[M],v[M],w)),r(v[x],v[M],S,g*(t?1:x%2?.48:.68)),!t&&u>.12){let y=[v[x][0],v[x][1]-.022,v[x][2]],b=[v[M][0],v[M][1]-.022,v[M][2]];r(y,b,v[x],.98),r(v[x],b,v[M],.98)}}}let a=(f,h,u,d,g,_,m=.62)=>o([[f-u,h-d],[f+u,h-d],[f+u,h+d],[f-u,h+d]],g,_,.82,m),l=(f,h,u=!1)=>Array.from({length:f},(d,g)=>{let _=g*2*Math.PI/f,m=u&&g%2?h*.46:h;return[Math.sin(_)*m,-Math.cos(_)*m]});if(n==="ballistic"){let f=l(t?3:8,t?.33:.23);for(let h=0;h<f.length;h++){let u=f[h],d=f[(h+1)%f.length],g=h%2?.58:.88;r([0,0,-1.8],[...u,-1.1],[...d,-1.1],1),r([...u,-1.1],[...d,-1.1],[...d,1.8],g),r([...u,-1.1],[...d,1.8],[...u,1.8],g),h>=2&&r([...f[0],1.8],[...f[h-1],1.8],[...u,1.8],.16)}for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]])r([0,0,.53],[h*.6,u*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let f=n==="subdeck",h=f?.36:.26,u=e?.89:.75,d=[[0,-1.4],[h*u,-1.28],[h,-.89],[h,.52],[0,1.4],[-h,.52],[-h,-.89],[-h*u,-1.28]];o(d,-.13,.26,1,t?.81:.53),r([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),r([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let g of[-1,1])r([0,0,-1.17],[g*.55,.02,-.95],[0,0,-.85],.81);f&&a(0,0,.66,1.35,.13,.07,.75),(!f||!t)&&a(f?.43:0,0,e?.15:.125,e?.32:.26,f?.2:.13,.27,.98),t||a(f?.43:0,-.09,.023,.026,f?.47:.4,.21,.63)}else if(n==="crawler"){o([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let f of[-1,1]){let h=f*.54;if(t)r([h-.17,.26,-1.06],[h+.17,.26,-1.06],[h+.17,.26,1.06],.45),r([h-.17,.26,-1.06],[h+.17,.26,1.06],[h-.17,.26,1.06],.45);else for(let u of[-.55,.55])a(h,u,.183,.54,0,.27,.44)}e?o([[-.29,-.31],[.29,-.31],[.29,.23],[-.29,.23]],.48,.49,.51,.91):a(0,-.02,.21,.29,.48,.36,.85),t||a(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")o([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),r([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),r([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72),e&&a(0,.12,.28,.46,.21,.27,.83);else if(n.startsWith("star"))o(l(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||o(l(4,.65),.17,.78,.08,1);else if(n==="flying-wing"){if(o([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let f of[-1,1])a(f*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="forward-wing"||n==="forward-rotor"){let f=n==="forward-rotor",h=f?.95:1.72;o([[0,-1.44],[.23,-.12],[0,1.37],[-.23,-.12]],-.074,.2,.96,.97);for(let u of[-1,1])o([[u*.12,-.29],[u*h,-.98],[u*h,-.64],[u*.12,.67]],0,.068,1,.86),r([0,.07,.79],[u*.62,.12,1.17],[0,.07,1.3],.68),f?r([0,.35,-.14],[u*1.58,.35,-.18],[u*1.58,.35,-.09],.98):r([0,.05,-.93],[u*.55,.085,-.65],[0,.05,-.58],.78);t||a(0,-.47,.117,.38,.1,.11,.96)}else if(n==="wing"||n==="rotor")o([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||a(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&a(0,0,1.7,.046,.39,.04,1);else if(n==="amphibian"){o([[-.44,-1.45],[.44,-1.45],[.69,-.86],[.69,1.24],[-.69,1.24],[-.69,-.86]],.17,.5,.93,.75);for(let f of[-1,1])a(f*.65,.06,.105,1.08,0,.35,.46);t||(a(.22,-.44,.27,.31,.67,.25,.95),a(.22,-.94,.045,.31,.81,.066,1))}else if(["armor","column","battery"].includes(n)){if(a(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let f of[-.5,0,.5])a(f,0,.14,.78,.38,.39,1);else a(0,.13,.53,.56,.38,.43,.85),a(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(a(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let f=0;f<6;f++)a(f%3-1,f<3?-.6:.6,.37,.41,.16,.48+f*7%5*.33,.76);else if(n==="airport")a(0,0,.13,1.47,.16,.06,1),a(.94,.36,.34,.33,.16,.81,.75);else for(let f=-1;f<=1;f++)a(f,1,.24,1,.16,.32,.93)}else{let f=n==="carrier",h=f?.94:n==="armored"?.85:n==="recon"?.5:.7,u=f?.8:n==="auxiliary"?.55:.025;if(!t)for(let d of[-1,1])for(let g=0;g<9;g++){let _=-1.4+g*.31,m=d*(h+.08)*Math.min(1,(_+1.57)*1.9);r([m,0,_],[m*1.15,.003,_+.28],[m*.8,0,_+.23],.034),r([m,.007,_],[m*1.09,.007,_+.16],[m,.007,_+.198],.66+.46*Math.sin(g*7))}if(o([[-u,-1.4],[u,-1.4],[h,-.68],[h,1.09],[h*.66,1.4],[-h*.66,1.4],[-h,1.09],[-h,-.68]],0,.3,e?.94:1.03,t?1:.52),e){let d=f?.63:0,g=f?.18:h*.71;if(o([[-.42,-.38],[.42,-.38],[1,-.18],[1,.16],[.42,.36],[-.42,.36],[-1,.16],[-1,-.18]].map(([_,m])=>[d+_*g,m]),.3,.43,.69,.97),!t&&(o([[-1,-1],[1,-1],[1,1],[-1,1]].map(([_,m])=>[d+_*g*.47,m*.15]),.73,n==="recon"?.5:.32,.36,.81),f&&a(-.19,0,.048,1.33,.32,.03,.75),n==="armored"))for(let _ of[-.74,.86])a(0,_,.25,.19,.32,.115,.88)}else if(!t){if(f&&a(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let d=-1;d<2;d++)a(0,d*.75,.54,.27,.32,.31,.76);else if(a(f?.62:0,.12,f?.14:h*.56,.42,.31,.35,.78),a(f?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let d of[-.74,.86])a(0,d,.25,.19,.32,.19,.88)}}let c=new he;return c.setAttribute("position",new $t(i,3)),c.setAttribute("color",new $t(s,3)),c}function Xy(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Et(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new Zi(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function ip(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Lr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of Xy(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Ji(a));else for(let l=1;l<a.length;l++){let c=a[l-1],f=a[l],h=new Et(c.y-f.y,f.x-c.x).normalize().multiplyScalar(.85);e.push(new Ji([c.clone().add(h),f.clone().add(h),f.clone().sub(h),c.clone().sub(h)]))}let i=new Rr(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new k),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function qy(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:f,itemSize:h})=>({data:f instanceof Float32Array?new Uint32Array(f.buffer,f.byteOffset,f.length):f,itemSize:h})),a=o[t.indexOf(n.attributes.position)].data,l=new Int32Array(e);function c(f,h){for(let{data:u,itemSize:d}of o)for(let g=0;g<d;g++)if(u[f*d+g]!==u[h*d+g])return!1;return!0}for(let f=0,h=0;f<e;f++,h+=3){let u=Math.imul(a[h],73856093)^Math.imul(a[h+1],19349663)^Math.imul(a[h+2],83492791),d=r.get(u)??-1,g=d;for(;g>=0&&!c(f,i[g]);)g=l[g];g<0&&(g=i.length,l[g]=d,r.set(u,g),i.push(f)),s.push(g)}if(i.length===e)return n;for(let[f,h]of Object.entries(n.attributes)){let{array:u,itemSize:d}=h,g=new u.constructor(i.length*d);for(let _=0,m=0;_<i.length;_++)for(let p=0;p<d;p++)g[m++]=u[i[_]*d+p];n.setAttribute(f,new Ne(g,d,h.normalized))}return n.setIndex(s),n}var Yy={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},kh=new k;function Bh(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(kh.setScalar(i)).setPosition(t)}function zh(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Fl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),zh(i,t);return}}function sp(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),zh(n.instanceColor,t))}function Ol(n,t){let e=new Map,i=new ie,s=new ie,r=new vn({transparent:!0,depthTest:!1,side:Ee});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let l=a.clone(),c=new $i({vertexColors:!0,flatShading:!0,side:Ee}),f=c.clone();f.transparent=!0,f.forceSinglePass=!0;let h={value:new k},u=Uh(h),d=Uh(h,!0),g=new Nt("#ff635c"),_=new Nt(16777215),m,p=.21,v=.26,S=new vn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:Ee});S.forceSinglePass=!0;let x=[],M=[],w=[],y,b,C;function T(A,R,U,L,z=6){let F=e.get(A);if(F&&e.delete(A),!F||F.instanceMatrix.count<R){let W=F?.geometry??qy(U());F&&(n.remove(F),F.dispose());let G=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,R))));(L===u||L===d)&&W.setAttribute("amaCover",new Bn(new Float32Array(G),1).setUsage(Cn)),F=new ci(W,L,G),F.instanceMatrix.setUsage(Cn),F.frustumCulled=!1,F.renderOrder=z,n.add(F)}return F.visible=!0,F.count=R,e.set(A,F),M.push(F),F}let E,D;function P(A,R=0,U=null){U!==E&&(E=U,D=U?new WeakMap:null),C=R;for(let z of M)z.visible=!1;M.length=0,x.length=A.length;let L=new Map;for(let[z,F]of A.entries()){let W=F.status==="sunk"&&F.beforeStatus!=="sunk",G=F.symbol?.shadow||["classified","shadow"].includes(F.observationLevel),J=G?null:F.form,K=G?{shadow:!0}:F.symbol,O=F.lod??(F.far?"far":"near");if(J&&!J.layout?.plan){let st=Oh(J.kind,J.layout)??(O==="near"?Fh(J.kind,J.layout,1+2*(J.length-1)):null);st&&(J={...J,layout:{...J.layout,plan:st}})}let X=J?.layout?.plan,V=O==="near"?J?.kind:ep(J?.kind,X),nt=O!=="near"&&Qd(V,J?.layout),$;if(V&&O!=="near")$=O+":"+Number(W)+":"+(nt||V);else{let st=O==="near"?X??J?.layout:null,ut=st??K,j=D?.get(ut);j&&j.shape===V&&j.fade===W&&j.lod===O?$=j.key:($=JSON.stringify([V??K,W,O,st]),D&&ut&&typeof ut=="object"&&!G&&D.set(ut,{key:$,shape:V,fade:W,lod:O}))}let at=L.get($);at||(at={symbol:K,count:0,fade:W,form:J,lod:O,shape:V,facility:nt},L.set($,at)),at.count++;let St=x[z]??={tint:new Nt},ot=St.tint.set(F.color??(F.side==="ally"?6864383:F.side==="enemy"?16751461:F.side==="neutral"?16769876:12041679));G?ot.set(12041679):X&&O==="near"?ot.set(Jd(F.side)):J&&O==="near"?ot.lerp(_,.72):X&&O==="medium"&&ot.lerp(_,.54),St.group=at,St.heading=F.heading,St.form=J}for(let[z,F]of L){let{form:W,lod:G,fade:J}=F,K=W&&G==="near",O=K&&W.layout?.plan?J?d:u:K?J?f:c:W?J?l:a:J?o:r;F.mesh=T(z,F.count,()=>K?tp(W.kind,W.layout):F.facility?Ul(W.kind,W.layout,G):W?np(F.shape,G==="far"):ip(F.symbol),O),F.mesh.castShadow=F.mesh.receiveShadow=!!K&&R===2}for(y=T("wrecks",A.length,()=>ip(Yy),r),y.count=0,b=R?T("shades",A.length,()=>new Mr(1,10).rotateX(-Math.PI/2),S,1):null,b&&(b.count=0);e.size>M.length+12;){let[z,F]=e.entries().next().value;e.delete(z),n.remove(F),F.geometry.dispose(),F.dispose()}}return P(t),{configure:P,lighting(A,R=0,U,L){m=L;let z=U?.night??+(A==="night");if(h.value.set(U?.dusk??+(A==="dusk"),z,R),S.opacity=.32*(1-.71*R)*(1-.48*z),U){let[F,W,G]=U.solar,J=.55-.34*W;p=-F*J,v=-G*J}},get models(){return M.reduce((A,R)=>A+(R.geometry.userData.fieldModel?R.count:0),0)},begin(A=1){w.length=0,d.opacity=f.opacity=l.opacity=o.opacity=A;for(let R of M)R.count=0},set(A,R,U,L=0,z=!1){if(!(U>0))return;if(z){let V=y.count++;Fl(y,V,Bh(i,R,0,U)),sp(y,V,g);return}let{group:F,heading:W,form:G,tint:J}=x[A],K=F.mesh,O=K.count++;if(Bh(i,R,W,U),G){let{length:V,ship:nt}=G;i.scale(kh.set(nt?1:V,nt?Math.sqrt(V):V,V))}L&&i.multiply(s.makeRotationX(L)),Fl(K,O,i),sp(K,O,J);let X=K.geometry.attributes.amaCover;if(X){let V=m?.fronts?.length?pi(Mh(m,{x:R.x,y:R.z})).cover:h.value.z;X.getX(O)!==Math.fround(V)&&(X.setX(O,V),zh(X,O))}G?.kind.startsWith("star")&&F.lod==="near"&&w.push({mesh:K,index:O,base:i.clone(),y:R.y}),b&&G&&F.lod!=="far"&&R.y>=0&&!["skyship","wing","rotor","ballistic"].includes(G.kind)&&!G.kind.startsWith("star")&&(C===1||R.y===0)&&(Bh(i,R,W,U),i.scale(kh.set(G.ship?.92:G.length,1,G.length*1.5)),i.elements[12]+=U*p,i.elements[13]+=.02,i.elements[14]+=U*v,Fl(b,b.count++,i))},animate(A){for(let R of w)i.copy(R.base).multiply(s.makeRotationY(A*.36)),i.elements[13]=R.y+Math.sin(A*1.31)*.25,Fl(R.mesh,R.index,i)},get moving(){return w.length>0},finish(){for(let A of M)A.visible=A.count>0},dispose(){for(let A of e.values())n.remove(A),A.geometry.dispose(),A.dispose();e.clear(),x.length=M.length=w.length=0,E=D=null,u.dispose(),d.dispose(),c.dispose(),f.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),S.dispose()}}}function Bl(n,t){let e=new Pr(1),i=new vn({transparent:!0,opacity:.9,depthTest:!1}),s=new ci(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Oe,o=new Nt;s.instanceMatrix.setUsage(Cn);let a=1,l=s.instanceMatrix.count;function c(h){!h||!s.count||(h.clearUpdateRanges(),h.addUpdateRange(0,h.itemSize*s.count),h.needsUpdate=!0)}function f(h,u,d,g,_,m=1){g<=0||s.count>=l||(r.position.set(h,u,d),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(_)))}return{begin(h=1,u=s.instanceMatrix.count){s.count=0,a=h,l=Math.min(s.instanceMatrix.count,u)},get count(){return s.count},get full(){return s.count>=l},damage(h,u,d,g,_,m=null){if(s.count>=l||!g&&!_)return;let p=(m??0)*Math.PI/180,v=Math.ceil(5*a),S=Math.ceil(9*a);if(g)for(let x=0;x<v;x++){let M=(d*.45+x/v)%1;f(h.x+(m==null?M*3:-Math.sin(p)*M*10)*u,h.y+(.7+M*(m==null?9:1.6))*u,h.z+(m==null?0:Math.cos(p)*M*10*u),u*(.6+1.35*M)*(1-M**8),x%2?2567219:3752010)}if(_)for(let x=0;x<S;x++){let M=(d*1.7+x/S)%1;f(h.x+Math.cos(x*17+M)*u*.75,h.y+(.6+M*2.9)*u,h.z+Math.sin(x*7)*u*.74,u*(1-M)*.7,M<.32?16772228:M<.62?16747798:15221012,2.3)}},launch(h,u,d,g){if(d<0||d>=.32||s.count>=l)return;let _=d/.32;!g&&_<.3&&f(h.x,h.y+u*.8,h.z,2.2*u*(1-_/.3),16768891);let m=Math.ceil(10*a);for(let p=0;p<m;p++){let v=_*(.5+p/(m*1.5));f(h.x+Math.cos(p*2.4)*u*v*2,h.y+u*v*4,h.z+Math.sin(p*2.4)*u*v*2,u*(1-_)*(g?.38:.52+_),g?10022399:9934488)}},puff:f,finish(){s.visible=s.count>0,c(s.instanceMatrix),c(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var co=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function Vh(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var rp={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function ap(n){return n.hotRay&&n.id==="ray"?"#ffaf42":n.railgun&&n.id==="direct"&&!n.underwater?"#74dfff":n.underwater?"#00ceff":n.large?"#ff5421":rp[n.id]??rp.direct}var zl=[.28,.57,.8],Vl=[.23],kl=[0,...zl,1],Gh=[0,.063,-.038,.024,0],op=n=>n<.12?n*n/.24:n-.06;function Zy(n){let t=0;for(;t<3&&n>kl[t+1];)t++;let e=(n-kl[t])/(kl[t+1]-kl[t]),i=e<.5?op(e)/.88:1-op(1-e)/.88;return Gh[t]+(Gh[t+1]-Gh[t])*i}function Jy(n,t,e,i,s){let r=Vl[0],o=.074,a=i-r,l=(a<=-o?0:a>=o?a:(a+o)**2/(4*o))/(1-r),c=(i-l)/r,f=t.z-n.z,h=Math.hypot(s,f),u=n.x+(t.x-n.x)*l,d=n.y+(t.y-n.y)*l,g=n.z+f*l;if(e.airLaunch||e.underwater){let _=(e.releaseSide||1)*h*.205*c;return{x:u+(s?(n.y-t.y)/s:1)*_,y:d+(s?(t.x-n.x)/s:0)*_,z:g}}return{x:u,y:d,z:g+(.265*h+Math.max(0,f)*.85)*c}}function lp(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i);if(i<=0)return{x:n.x,y:n.y,z:n.z};if(i>=1)return{x:t.x,y:t.y,z:t.z};let l=0,c=0,f;if(e.large)l=.42*a;else switch(e.id){case"lobbed":l=.21*a;break;case"inertial":l=.04*a;break;case"radar":c=Zy(i),l=.025*a;break;case"computer":if(f=Jy(n,t,e,i,o),!e.underwater)return f;break}let h=n.z+(t.z-n.z)*i+o*l;if(e.underwater){let u=Math.min(n.z,t.z,0)-Math.min(6,o*.035);h=u+(n.z-u)*Math.max(0,1-4*i)**2+(t.z-u)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(h=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(h+=Math.min(3,o*.012)*a)}return{x:f?.x??n.x+s*i-r*c,y:f?.y??n.y+r*i+s*c,z:h}}var Ky=n=>Math.max(0,Math.min(1,n)),Pn=.596;function qs(n,t){if(t?.kind==="ray")return n<Pn?0:1;let e=Ky((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function cp(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),l=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,c=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,f=Math.min(0,n.y,t.y)-Math.min(6,.035*a);return{entry:l,exit:c,getPoint(h,u=new k){if(h<=0)return u.copy(n);if(h>=1)return u.copy(t);if(o){let g=e.reentry?h*(2-h):h*h;return u.lerpVectors(n,t,g).setY(n.y+(t.y-n.y)*(e.reentry?h*h:h*(2-h)))}let d=lp(i,s,r,h);if(u.set(d.x,d.z,d.y),!e.underwater){let g=(e.deflection||0)*4*h*(1-h);return e.kind==="lobbed"&&(u.y+=a*.059*g,u.z+=(t.x-n.x)*g*.023),e.kind==="radar"&&(u.z+=(t.x-n.x)*g*.042,u.x-=(t.z-n.z)*g*.042,u.y+=a*.018*g),u}if(h<l)u.y=n.y*(1-(h/l)**2);else if(h>c)u.y=t.y*((h-c)/(1-c))**2;else{let g=(h-l)/(c-l);u.y=f+(Math.min(0,n.y)-f)*Math.max(0,1-4*g)**2+(Math.min(0,t.y)-f)*Math.max(0,4*g-3)**2,r.id==="lobbed"&&(u.y=Math.min(0,u.y+Math.min(3,a*.012)*4*g*(1-g))),r.id==="inertial"&&(u.y=Math.min(0,n.y)*(1-g*g)+Math.min(0,t.y)*g*g-Math.min(3,.021*a)*4*g*(1-g))}return u}}}var $y=[0,.006,.012,.021];function hp(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:l,time:c=n}of t)if(!(c<.04||c>=.88)&&!(o.skipFlash||o.ram||o.underwater))if(c<.7){let f=c-(o.kind==="ray"?Pn:.04);if(f<0||f>=.11||o.reentry||a.y<0||!s(a,0))continue;let h=$y[o.kickTier]??(o.kind==="lobbed"?.009:o.kind==="direct"?.006:0);r=Math.max(r,h*(1-f/.11)**2)}else o.large&&!o.pendingImpact&&(o.hits||o.blast)&&l.y>=0&&s(l,0)&&(r=Math.max(r,.043*(1-(c-.7)/.18)**3));return Math.min(1,e)*r}function Hh(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,l=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),l(),i()}finally{s[8]=r,s[9]=o,l()}}function jy(n){if(n.length<=48)return n;let t=new on;for(let r of n)t.expandByPoint(r.a).expandByPoint(r.b),r.heading=new k().subVectors(r.b,r.a).normalize(),r.distance=1/0;let e=t.max.distanceToSquared(t.min),i=[],s=n[0];for(;s&&i.length<36;){let r=s;i.push(r),s=null;let o=e*.08**2;for(let a of n){if(a.group===r.group){let l=Math.max(r.a.distanceToSquared(a.a),r.b.distanceToSquared(a.b)),c=r.heading.distanceToSquared(a.heading);a.distance=Math.min(a.distance,l+c*e*.08)}a.distance>o&&(s=a,o=a.distance)}}return i}function Qy(n){if(n.kind!=="ray")return-1;if(!n.timing)return co(Pn);let{start:t,arrival:e}=n.timing;return t+(e-t)*(Pn-.085)/.615}function up(n,t,e,i){let s=new Map;for(let{a:x,b:M,i:w,shot:y}of n){if(y.ram||y.skipFlash||i.has(y.actorId)||i.has(y.targetId)||y.pendingImpact&&!(y.large&&y.kind==="inertial"))continue;let b=[y.kind,!!y.large,!!y.underwater,!!y.reentry,!!y.pendingImpact,!!y.hotRay,!!y.railgun,y.releaseSide||0].join(":"),C=[x.x,x.y,x.z,M.x,M.y,M.z,b,y.deflection||0].join(":"),T=Qy(y);s.has(C)&&s.get(C).at<=T||s.set(C,{index:w*(e+1)*3,shot:y,a:x,b:M,group:b,at:T})}if(!s.size)return null;let r=[],o=[],a=new Nt;function l(x){let M=r.length/3,w=[],y=Math.min(e,Math.max(1,Math.floor(4e3/x.length)));x.sort((b,C)=>b.at-C.at);for(let{index:b,shot:C,at:T}of x){let E=r.length/3-M;if(E/2+y>4e3)break;C.kind==="ray"&&w.push({at:T,count:E}),a.set(ap({...C,id:C.kind}));for(let D=0;D<y;D++){let P=b+3*Math.round(e*D/y),A=b+3*Math.round(e*(D+1)/y);C.underwater&&D%2&&D<y-1||(r.push(t[P],t[P+1],t[P+2],t[A],t[A+1],t[A+2]),o.push(a.r,a.g,a.b,a.r,a.g,a.b))}}return{start:M,count:r.length/3-M,beams:w}}let c=Array.from(s.values()),f=jy(c),h=l(f),u=f===c?h:l(c),d=new he;d.setAttribute("position",new $t(r,3)),d.setAttribute("color",new $t(o,3));let g=new kn({vertexColors:!0,transparent:!0,opacity:.22,depthTest:!1,depthWrite:!1}),_=new Zn(d,g);_.renderOrder=4,_.name="replay-flight-guides",_.layers.set(1);let m=.22*Math.min(1,Math.sqrt(18/s.size)),p=Math.min(.12,.22*Math.sqrt(18/Math.sqrt(f.length*s.size))),v=!1;function S(x,M,w=1,y=co(x)){v=M||w<(v?.68:.56);let b=v?u:h;g.opacity=M?Math.min(.045,m):b===u?m:p;let{beams:C,start:T,count:E}=b,D=0,P=C.length;for(;D<P;){let A=D+P>>1;C[A].at<=y?D=A+1:P=A}d.setDrawRange(T,C[D]?.count??E)}return S(0,!1),{layer:_,update:S}}var tv=`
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
   }else if(style.y==0.||style.y>=5.){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     float cap=style.y==0.?1.:style.y==8.?.12:0.;
     a.xy+=size*(cap*position.x*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
 }`,ev=`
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
   if(mode==7.){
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
       amp=(1.-smoothstep(.04,.64,edge))+.18*exp(-r*4.);
       c=mix(c,vec3(1.,.91,.65),.88*(1.-smoothstep(-.12,.32,edge)));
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
 }`,Q2=Math.PI*2,en=n=>Math.min(1,Math.max(0,n));var nv={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205},Gl=n=>n.hotRay===!0&&n.kind==="ray"&&!n.skipFlash&&!n.underwater,Hl=n=>n.railgun===!0&&n.kind==="direct"&&!n.skipFlash&&!n.underwater;function fp(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=new ji;r.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);function o(O,X){let V=new Bn(new Float32Array(s*X),X);return V.setUsage(Cn),r.setAttribute(O,V),V}let a=o("origin",3),l=o("delta",3),c=o("hue",3),f=o("style",4),h=new Ue({vertexShader:tv,fragmentShader:ev,uniforms:{mirrorPass:{value:!1}},transparent:!0,side:Ee,depthTest:!1,depthWrite:!1,blending:Aa,blendSrc:Ea,blendDst:Gr});h.forceSinglePass=!0;let u=new Ce(r,h);u.onBeforeRender=(O,X,V)=>{h.uniforms.mirrorPass.value=!!V.userData.reflection,h.uniformsNeedUpdate=!0},u.frustumCulled=!1,u.renderOrder=12,u.visible=!1,u.name="replay-attack-batch",n.add(u);let d=new Nt,g=new k(0,1,0),_=new k,m=new k,p=new k,v=new k,S=new k,x=new k(.23,.91,.34).normalize(),M=new Set,w=new Set,y=new Map,b=0,C=s,T=1;function E(O,X,V,nt,$,at,St=0){at*=i*T,!(b>=C||at<.004||nt<=0)&&(a.setXYZ(b,X.x,X.y,X.z),O===0||O>=5?l.setXYZ(b,V.x-X.x,V.y-X.y,V.z-X.z):O===3&&l.setXYZ(b,V.x,V.y,V.z),d.set($),c.setXYZ(b,d.r,d.g,d.b),f.setXYZW(b,nt,O,at,St),b++)}let D=new k,P=new k;function A(){_.normalize(),m.crossVectors(_,g),m.lengthSq()<.001?m.set(1,0,0):m.normalize(),D.crossVectors(m,_).normalize()}function R(O,X,V){let nt=en((X-.04)/.22);if(nt>=1)return;let $=1-en((X-.085)/.175),at=1-Math.exp(-12*nt);S.copy(O.a),E(1,S,null,V*5.8,3181311,$*$*1.54),P.copy(S).addScaledVector(_,V*(1.2+at*7.4)),E(5,S,P,V*.98,8973311,1.54*$*$),p.copy(S).addScaledVector(_,V*(.55+nt*6)),E(3,p,_,V*(.48+at*1.2+nt*.88),6545151,$*.97,O.i);let St=Math.min(8,Math.floor((C-b)/2));if(!(St<3))for(let ot of[-1,1]){p.copy(S);for(let st=1;st<=St;st++){let ut=st/St,j=O.i*7+ot*st*4.3+nt*19,Q=V*at*Math.sin(Math.PI*ut);v.copy(S).lerp(P,ut),v.addScaledVector(D,ot*Q*(1.12+.69*Math.cos(j))),v.addScaledVector(m,Q*(1.1*Math.sin(j*1.7)+ot*.64)),E(8,p,v,V*.39,3317247,$*1.12),p.copy(v)}}}function U(O,X,V,nt,$){let{a:at,curve:St,i:ot,shot:st}=O;if(st.reentry||st.kind==="ray"||st.underwater&&at.y>0||St.getPoint(.04,_).sub(at).lengthSq()<1e-9)return;A();let ut=en((X-.04)/.27),j=1-ut;if($){E(3,at,_,V*(.3+ut*3.4),6735572,j*.35,ot);for(let ft=0;ft<12&&b<C;ft++){let bt=ft*2.4+ot;p.copy(at).addScaledVector(_,V*ut*(ft*.32+.35)).addScaledVector(m,V*.56*Math.sin(bt)),p.y+=V*(.45*Math.cos(bt)+ut*ut),E(1,p,null,V*(.26+ft*.044),9031642,.27*j)}return}if(Hl(st)){R(O,X,V);return}let Q=st.kind==="lobbed"||st.kind==="direct",et=(1-en((X-.072)/(Q?.13:.18)))**2;if(!et)return;let it=V*(st.kind==="direct"?.84:Q?1:.61);S.copy(at),S.y+=V*.54;let gt=1-Math.exp(-.45-16*ut);if(E(1,S,null,it*(Q?9.2:6),nt,et*(Q?2.32:1.35)),p.copy(S).addScaledVector(_,it*(Q?9.6:5)*gt),E(5,S,p,1.65*it,nt,1.65*et),Q){P.copy(S).addScaledVector(_,it*(.8+ut*9)),E(3,P,_,it*(.28+gt*2.7+ut*4.2),16766614,.76*et,ot);for(let ft of[-1,1])v.copy(S).addScaledVector(m,ft*it*(2+gt*4)).addScaledVector(_,it*.68),E(5,S,v,it*1.24,16747310,et*1.24);for(let ft=0;ft<14&&b<C;ft++){let bt=ft*2.4+ot;p.copy(S).addScaledVector(_,it*gt*(3+6*(.5+.5*Math.sin(ft*49)))),p.addScaledVector(m,it*gt*Math.cos(bt)*3).addScaledVector(D,it*gt*Math.sin(bt)*2.6),v.copy(S).lerp(p,.18+.63*ut),E(5,v,p,it*(ft%4?.19:.52),ft%3?nt:16767878,et)}}for(let ft=0;ft<6&&b<C;ft++)p.copy(S).addScaledVector(_,it*gt*(1.7+ft*.84)),p.addScaledVector(m,(ft%2?-1:1)*it*(.28+.19*ft)),p.y+=it*.58*Math.sin(ft*7.5),E(2,p,null,it*(2.1-ft*.17),nt,et*.91,ot+ft*.72+ut)}function L(O,X,V,nt){let $=(X-.04)/.6;if($>=1||nt||O.shot.kind==="ray"||O.shot.reentry||O.shot.underwater||Hl(O.shot))return;let at=.57*en($*6.8)*(1-$**2),St=Math.ceil(7*t.density);O.curve.getPoint(.04,_).sub(O.a),A();for(let ot=0;ot<St&&b<C;ot++){let st=O.i+ot*2.39996,ut=Math.sqrt($)*(1+ot/St)*V*2;p.copy(O.a).addScaledVector(_,ut*(.35+.8*Math.sin(st*4))),p.addScaledVector(m,ut*Math.cos(st)),p.x+=ut*.38,p.y+=$*V*(1.2+3.6*ot/St),E(4,p,null,V*(1.15+Math.sqrt($)*2.9),ot%2?9474455:6448756,at,st+$*.9)}}function z(O,X,V){let nt=vd(O.shot,O.b.y),$=Math.min(C-b,Math.ceil(16*t.density));Md(nt,X,O.i,$,(at,St,ot,st,ut,j,Q)=>{p.set(O.b.x+at*V,O.b.y+St*V,O.b.z+ot*V),E(nt==="bubbles"?1:4,p,null,st*V*1.24,ut,nt==="bubbles"?j*.48:j,Q)})}function F(O,X,V,nt,$){let{a:at,b:St,shot:ot}=O,st=X-Pn,ut=Gl(ot);if(st<0){if($||ot.skipFlash)return;let Q=en((X-.19)/(Pn-.19));if(!Q||(_.subVectors(St,at),!_.lengthSq()))return;A(),S.copy(at),ut||(S.y+=V*.55),E(1,S,null,V*(1.16+7.7*Q),nt,Q*Q*1.65),E(3,S,_,V*(.56+6.75*(1-Q)),ut?16763992:13153279,Q*1.08,O.i),E(3,S,g,V*(.8+5.42*(1-Q)),ut?16732693:9860348,Q*.81,O.i+.32);for(let et=0;et<18&&b<C;et++){let it=et*2.4+O.i,gt=(Q*1.32+et/18)%1;p.copy(S).addScaledVector(m,V*Math.cos(it)*7.3).addScaledVector(D,V*Math.sin(it)*7.3),p.addScaledVector(_,V*2.4*Math.sin(it*4.1)),v.copy(p).lerp(S,.3+.7*gt),p.lerp(S,gt),E(5,p,v,V*(.18+.37*Q),nt,1.3*Q*Math.sin(gt*Math.PI))}return}if(ut){let Q=st/(.7-Pn),et=1-.55*Q*Q;if(E(7,at,St,V*($?1.6:2.7+1.2*et),16721417,et*($?.31:1.42)),$)return;if(E(1,at,null,V*9.5,nt,1.64*et),E(1,St,null,V*6.9,nt,1.32*et),E(1,at,null,V*3.7,16763992,1.36*et),E(1,St,null,V*2.9,16763992,et),!ot.timing?.mass&&Q<.78&&_.subVectors(St,at).lengthSq()){A();for(let it=0;it<9&&b<C;it++){let gt=it*2.4+O.i,ft=V*(2.1+Q*3);p.copy(at).addScaledVector(_,V*(3+Q*6+2*Math.cos(gt*3.7))),p.addScaledVector(m,ft*Math.cos(gt)).addScaledVector(D,ft*Math.sin(gt)),v.copy(at).lerp(p,.18+Q),E(5,v,p,V*.22,it%2?16751651:16767601,.95*(1-Q/.78))}}return}let j=Math.exp(-st*12.4);E(0,at,St,V*(.62+j*1.19),nt,($?.28:1.76)*j),!$&&(E(0,at,St,V*4.8,nt,.46*j),E(1,at,null,V*5.9,nt,1.52*j),E(1,St,null,V*4.2,nt,1.13*j))}function W(O,X,V,nt){let{curve:$,i:at,shot:St}=O,ot=$.entry||0,st=nt?3:Math.ceil(t.density*19),ut=Math.min(X-ot,.34);if(ut<.001)return;E(1,S,null,V*1.42,8440791,nt?.19:.46);for(let Q of[-1,1]){p.copy(S);for(let et=1;et<=st&&b<C;et++){let it=et/st,gt=X-ut*it;$.getPoint(gt,v),_.subVectors(S,v),_.y=0,A();let ft=at+Q*3+gt*126;v.addScaledVector(m,Q*V*(.1+it*.77+.09*Math.cos(ft))),v.y+=V*it*(.3+.18*Math.cos(ft*2)),E(6,p,v,V*(.2+.42*it),8175047,(nt?.18:.51)*(1-it*.94),ft),p.copy(v),!nt&&et%2&&(v.addScaledVector(m,V*.43*Math.sin(ft)),v.y+=V*it*(.55+.4*Math.sin(ft)),E(1,v,null,V*(.26+.17*Math.cos(ft)),9557471,.41*(1-it)))}}let j=X-ot;if(!nt&&ot>0&&j<.26){$.getPoint(ot,P);let Q=j/.26;E(3,P,g,V*(.42+Q**.6*4.8),9687521,.66*(1-Q),at);for(let et=0;et<14&&b<C;et++){let it=et*2.4+at;v.set(P.x+V*Q*2*Math.cos(it),V*(2+1.85*Math.sin(et*8))*4*Q*(1-Q),P.z+V*Q*2*Math.sin(it)),p.copy(v).lerp(P,.46),E(6,p,v,.33*V,11920879,.57*(1-Q),et)}}if(!nt&&(St.kind==="radar"||St.kind==="computer"))for(let Q of St.kind==="radar"?zl:Vl){let et=(X-Q)/.16;Q<=ot||et<0||et>=1||($.getPoint(Q,p),E(3,p,g,V*(.48+et*1.42),9689821,.32*(1-et),at))}!nt&&St.kind==="radar"&&E(3,S,g,V*(.5+2*(X*4%1)),8837861,.25*(1-X*4%1),at)}function G(O,X,V,nt,$){if(X<=0)return;let{shot:at,curve:St,i:ot}=O;if(St.getPoint(X,S),at.underwater&&X>=(St.entry||0)&&X<=(St.exit??1)){W(O,X,V,$);return}if(at.underwater){St.getPoint(Math.max(0,X-.029),p),E(6,p,S,V*.24,13361384,.78),E(1,S,null,V*.96,12376558,$?.26:.65);return}if(at.large&&(at.pendingImpact||at.reentry)){St.getPoint(Math.max(0,X-.008),_).sub(S).normalize();let ft=at.reentry?en((X-.25)*1.5):en((.9-X)*3);if(p.copy(S).addScaledVector(_,(at.reentry?-1:1)*V*.96),E(1,p,null,V*(1+3.4*ft),at.reentry?16730140:16756826,ft*($?.28:1.31)),$)return;if(at.reentry){A();for(let bt of[-1,1])v.copy(p).addScaledVector(_,V*3.42).addScaledVector(m,bt*V*.67),E(5,p,v,V*.42,16739121,ft)}else{v.copy(p).addScaledVector(_,V*(1.4+4*ft)),E(5,p,v,V*.95,16749110,1.46*ft);for(let bt=0;bt<15&&b<C;bt++){let Bt=(bt+1)/15,Yt=X-Bt*.19;if(Yt<0)break;St.getPoint(Yt,v),v.x+=V*Bt*.6*Math.cos(Yt*82),E(4,v,null,V*(.5+Bt*1.45),8947336,.46*ft*(1-Bt),Yt*86)}}return}if(at.kind==="inertial"){E(1,S,null,V*2.82,16726093,$?.42:1.52),$||E(1,S,null,V*1.1,16766412,1);return}let ut=at.kind==="radar",j=at.kind==="computer",Q=ut||j,et=Math.min(X,ut?.2:j?.115:at.kind==="direct"?.15:.092),it=V*(Q?.59:at.kind==="direct"?.78:.98),gt=$?1:Q?8:4;E(1,S,null,V*(Q?2.24:2.7),nt,$?.27:1.48),p.copy(S);for(let ft=1;ft<=gt&&b<C;ft++)St.getPoint(X-et*ft/gt,v),E(0,p,v,it*(1-.34*ft/gt),nt,($?.33:1.47)*(1-.86*(ft-1)/gt)),p.copy(v);if(!$){if(!Q){E(5,S,p,V*.64,Hl(at)?14023423:16766582,1.1);return}if(ut){for(let ft=1;ft<=12&&b<C&&!(X<=.022*ft);ft++)St.getPoint(X-.022*ft,p),p.y+=V*.09*ft,E(4,p,null,V*(.38+ft*.066),9802643,.26*(1-ft/13),X*30-ft);if(!at.pendingImpact&&X>.36){let ft=(X-.36)/.64;E(3,O.b,g,V*(1.26+6*(1-ft)**2),16741719,.68*Math.sin(Math.PI*ft),ot)}}for(let ft of ut?zl:Vl){let bt=(X-ft)/.16;if(!(bt<-.45||bt>1)){St.getPoint(ft,P),St.getPoint(ft+.03,_).sub(P),A();for(let Bt of[-1,1])p.copy(P).addScaledVector(m,Bt*V*(.55+Math.abs(bt))),v.copy(p).addScaledVector(m,Bt*V*1.6),E(0,p,v,V*.42,nt,1.1*(1-Math.abs(bt)))}}}}function J(O,X,V,nt,$,at,St){let{b:ot,i:st,shot:ut}=O,j=1-X,Q=nt||!$&&Math.abs(ot.y)<.01,et=Gl(ut)&&!nt,it=!et&&md(ut.kind,nt),gt=$&&!ut.blast&&(ut.cue==="shatter"||ut.cue==="equipment"),ft=Q?7199487:$?it?5758207:16746011:13809311,bt=!ut.timing||ut.timing.mass&&(ut.large||!St)?1-en((X-.09)/.31):e>6?1-en((X-.021)/.069):1-en((X-.034)/.117);if(at){E(1,ot,null,V*($?2:1.3),ft,.33*j);return}if(gt){O.curve.getPoint(.96,_).sub(ot),_.y=0,_.lengthSq()<1e-4&&_.set(0,0,1),_.normalize(),m.crossVectors(_,g).normalize();for(let q=0;q<15&&b<C;q++){let kt=en(X/(.24+.36*(q*31%17)/17)),It=(2+4*(q%7)/7)*ro(X)*V;p.copy(ot).addScaledVector(_,-It).addScaledVector(m,It*.57*Math.cos(q*7)),p.y+=V*(.3+(1.5+1.2*Math.sin(q*11))*ro(X)-1.4*kt*kt),v.copy(ot).lerp(p,.24+.66*kt),E(5,v,p,V*(q%3?.22:.44),it?8646399:q%3?16762480:14021887,(1-kt)*1.3)}return}let Bt=$&&!nt&&ut.kind==="inertial",Yt=ro(X);if(Bt&&ut.large)for(let q=0;q<2&&b<C;q++){let kt=X-q*.075;if(kt<0||kt>.85)continue;let It=V*((1-Math.exp(-4.2*kt))*22+kt*4);E(3,ot,g,It,q?16764061:16743485,(1-kt/.85)**2*(q?.61:1.08),st+q),E(3,ot,g,It*.936,16772044,(1-kt/.85)**3*.42,st+q)}if($&&E(1,ot,null,V*(5+7*Yt+X*2),ft,1.93*bt),ut.blast||(E(3,ot,g,V*($?Yt*8+X*4:.42+Math.sqrt(X)*7.2),ft,.62*j*j,st),$&&E(3,ot,x,V*(Yt*5.6+X*5.1),it?13565951:16766873,.55*j**3,st+.38)),$){let q=Math.min(Math.ceil((Bt?94:nt?39:it?83:65)*t.density),Math.floor((C-b)*.65)),kt=V*(Bt?ut.large?1.59:1.34:nt?.68:1);gd(st,X*1.058,it,nt,q,(It,Xt,wt,ce,Vt,Ht,B,I,tt)=>{p.set(ot.x+It*kt,ot.y+Xt*kt,ot.z+wt*kt),v.set(ot.x+ce*kt,ot.y+Vt*kt,ot.z+Ht*kt),E(5,p,v,V*B*(Bt?1.25:1),I,tt*(Bt?1.22:1))})}if($&&!it&&!et){let q=V*(.55+Yt*2.1+X*1.7);for(let kt=0;kt<8&&b<C;kt++){let It=st+kt*2.39996;p.copy(ot),p.x+=q*Math.cos(It)*.65,p.z+=q*Math.sin(It)*.63,p.y+=V*(.41+X*(1+kt*.63));let Xt=en(1.2-X*1.7-kt*.027);E(2,p,null,q*(.88+.38*Math.sin(It*4.9)),kt%3?16737057:ft,Xt*.73,st+kt+X*1.3)}}if(ut.timing&&Q&&!$&&!nt&&X<.65)for(let q=0;q<7&&b<C;q++){let kt=q*2.4+st,It=.65+.32*Math.sin(kt*1.9),Xt=X/.65,wt=17*V*It*Xt*(1-Xt),ce=V*Xt*(.6+q%3*.68);p.set(ot.x+ce*Math.cos(kt),ot.y+wt,ot.z+ce*Math.sin(kt)),v.copy(ot).lerp(p,Xt*.87),E(5,p,v,V*(.25+.39*Xt),q%2?10142683:15268607,(1-Xt)*.91)}let te=Math.ceil(($?40:14)*t.density);for(let q=0;q<te&&b<C;q++){let kt=st*1.84+q*2.39996,It=.5+.5*Math.sin(q*93.1+st),Xt=(Q?3.3:$?14.2:4.2)*(.41+.85*It)*V,wt=(Q?11.7:$?8.1:3.4)*V*(.47+.55*Math.cos(q*4.14+st)),ce=Math.min(X,.018+.094*It),Vt=(nt?1.1:Q?9.6:6.3)*V,Ht=(B,I)=>{let tt=Xt*(Bt?1.28*(1-Math.exp(-4.6*Math.max(0,I))):I*(1-.31*I));B.set(ot.x+tt*Math.cos(kt),ot.y+wt*I-Vt*I*I,ot.z+tt*Math.sin(kt))};Ht(p,X),Ht(v,Math.max(0,X-ce)),!(Q&&!nt&&p.y<0)&&E(0,p,v,V*(Q?.51:q%4?.37:.66),Q?12120063:q%4?ft:it?14024703:16772564,j*(Q?.61:1.63))}}function K(O,X,V,nt,$,at=1/0,St=0){b=0,M.clear(),w.clear(),y.clear();let ot=0,st=0,ut=O.some(et=>et.shot.timing?.mass);if(ut)for(let et of O){let it=et.time??X;et.weight=it<.7?it<.18?6:2:it<.76?et.shot.hits||et.shot.blast?14:4:it<.9?3:it<1?1.5:.65,st+=et.weight}for(let et of O){if((et.time??X)<.7){ot++;continue}if(et.shot.pendingImpact)continue;let it=et.shot.timing?et:et.b,gt=y.get(it);(!gt||et.shot.hits>gt.shot.hits)&&y.set(it,et)}let j=(s-O.length)/Math.max(1,st),Q=Math.max(1,Math.floor(s/Math.max(1,ot+y.size)));for(let et of O){if(b>=s||!i)break;let{shot:it,a:gt,b:ft,time:bt=X}=et;if(bt<.04||bt>=1&&(!Number.isFinite(at)||$))continue;let Bt=ut?Math.max(1,1+Math.floor(j*et.weight)):Q,Yt=en((bt-.7)/.3),te=qs(bt,it),q=bt<.7?it.underwater&&gt.y<=0:ft.y<0||it.underwater&&ft.y===0,kt=et.overlap??1,It=bt>=.7&&q?.41:1;T=It*kt;let Xt=Hl(it),wt=q?3464447:Gl(it)?16732693:Xt?5885951:it.large?16736807:nv[it.kind]??16749101,ce=it.timing?.mass&&!it.large,Vt=it.timing?.mass?V*(ce?1.24*(1-.28*St)*(.7+.3*kt):1.49):V*(it.timing?e<=6?1.4:1.08:(it.large?1.49:1.24)*(O.length<=6?1.3:1)),Ht=ft,B=it.hits>0||!!it.blast,I=b;C=Math.min(s,I+Bt);let tt=Xt?w:M;if(!$&&bt<.64&&!it.skipFlash&&it.kind!=="ray"&&(it.timing||!tt.has(gt))&&nt(gt,9*Vt)){tt.add(gt);let Tt=C;C=I+Math.floor(Bt*.18),(!it.timing||it.timing.mass||it.slot===0&&it.kind==="lobbed")&&L(et,bt,Vt,q),C=te===0?Tt:Math.min(Tt-1,I+Math.floor(Bt*.44)),U(et,bt,Vt*(it.timing&&!it.timing.mass?it.slot>0?.56:.87:1),wt,q),C=Tt}if(bt<.7){it.kind==="ray"?F(et,bt,Vt,wt,$):G(et,te,Vt,wt,$);continue}let vt=it.timing?et:Ht;if(y.get(vt)!==et||!nt(Ht,(it.large?25:12)*Vt))continue;y.delete(vt),C=Math.min(s,I+(ut&&bt>=1?Bt:Math.floor(Bt*.24))),it.timing&&e>6&&(T*=it.timing.mass?1-St*.5:.48);let mt=it.timing?(bt-.7)*1.058/.3:Yt*1.058+(bt>=1?at:0);if($||z(et,mt,Vt*.8),it.timing?.mass?T=It*kt*(1-St*.66*en((Yt-.065)/.32)):it.timing&&e>6&&(T=1-.66*en((Yt-.065)/.32)),!(bt>=1)&&(C=Math.min(s,I+Bt),J(et,Yt,Vt,q,B,$,St),it.kind==="ray"&&Yt<.18&&!$)){let Tt=(1-Yt/.18)**2;Gl(it)?E(7,gt,ft,Vt*(1+2.24*Tt),16721417,.64*Tt):E(0,gt,ft,Vt*.64,wt,.41*Tt)}}if(r.instanceCount=b,u.visible=b>0,b)for(let et of[a,l,c,f])et.clearUpdateRanges(),et.addUpdateRange(0,b*et.itemSize),et.needsUpdate=!0}return{paint:K,get count(){return b}}}function dp(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let l=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",c=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",f=[l,c,o.hits>0,o.cue??"impact"].join("/")+"/",h=Math.floor(a.x/i),u=Math.floor(a.z/i),d;for(let g=h-1;g<=h+1&&!d;g++)for(let _=u-1;_<=u+1&&!d;_++){let m=e.get(f+g+","+_);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(d=m)}d?r.sharedImpact=d:e.set(f+h+","+u,r)}}function pp(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function mp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function gp(n,t,e,i=1/0){let s=t.filter(p=>p.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(p,v)=>{let S=new vn({transparent:!0,depthTest:!1,depthWrite:!1,side:Ee,blending:Vr}),x=new ci(p,S,r);return x.count=0,x.instanceMatrix.setUsage(Cn),x.frustumCulled=!1,x.renderOrder=v,n.add(x),x},a=o(new Ir(.94,1,64).rotateX(-Math.PI/2),10),l=o(new Fs(1,20,12),9),c=o(new Fs(1,12,8),11),f=new ie,h=new Xe,u=[5696255,2528767,11270911].map(p=>new Nt(p)),d=[16764800,16751680,16772522].map(p=>new Nt(p)),g=(p,v,S,x,M)=>{p.setMatrixAt(v,f.makeScale(x,x,x).setPosition(S)),p.setColorAt(v,M)},_=s.some(p=>p.shot.timing?.mass),m=new Nt;return(p,v,S,x=!1)=>{let M=1-p;a.material.opacity=M**.55,l.material.opacity=.19*M,c.material.opacity=Math.max(0,1-p*2.7),_&&(a.material.opacity=l.material.opacity=c.material.opacity=1);let w=0,y=p;if(!x&&(_||p>0&&p<1))for(let{shot:b,b:C}of s){let T=_&&b.timing?(S-b.timing.arrival)/1058:y;if(b.pendingImpact||!(T>0&&T<1))continue;let E=b.blast.radius*Math.sqrt(Math.min(1,T*1.35)),D=Math.max(e*.012,b.blast.radius*.26)*(1+T);if(v&&!v.intersectsSphere(h.set(C,Math.max(E,D))))continue;let P=b.underwater||b.blast.center.z<0?u:d;if(_){let A=1-T;g(a,w,C,E,m.copy(P[0]).multiplyScalar(A**.55)),g(l,w,C,E,m.copy(P[1]).multiplyScalar(.19*A));let R=Math.max(0,1-T*2.7);g(c,w,C,R?D:0,m.copy(P[2]).multiplyScalar(R))}else g(a,w,C,E,P[0]),g(l,w,C,E,P[1]),g(c,w,C,D,P[2]);if(++w===r)break}for(let b of[a,l,c])b.count=w,b.visible=w>0&&b.material.opacity>0,b.visible&&(b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}function xp({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:l,weather:c,strength:f=.7,profile:h=mi.standard}){let u=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new Set(o.filter(H=>H.symbol?.shadow||["shadow","classified"].includes(H.observationLevel)).map(H=>H.id)),g=new Map(o.map(H=>[H.id,new k(H.x,H.z,H.y)])),_=new on().setFromPoints([...g.values()]),m=({x:H,y:yt,z:Pt})=>new k(H,Pt,yt);for(let{blast:H}of a)if(H){let yt=m(H.center);_.expandByPoint(yt.clone().addScalar(H.radius)),_.expandByPoint(yt.clone().subScalar(H.radius))}let p=Math.max(6,_.getSize(new k).length()),v=new ri;n.add(v);let S=[],x=[],M=[],w=[],y=new Map;function b(H,yt,Pt){S.push(H.x,H.y,H.z,yt.x,yt.y,yt.z),x.push(Pt.r,Pt.g,Pt.b,Pt.r,Pt.g,Pt.b)}let C=o.some(H=>H.form&&!H.projectileState&&H.beforeLayout&&JSON.stringify(H.form.layout)!==JSON.stringify(H.beforeLayout)),T=C?o.map(H=>H.form&&!H.projectileState&&H.beforeLayout?{...H,form:{...H.form,layout:H.beforeLayout}}:H):o,E=0,D=!0,P=0,A=1/0,R=Ol(v,[]),U=Bl(v,h.puffs),L=p*.013,z=a.some(H=>H.timing?.mass),F=new Map,W=pp(),G=1,J=1,K=0;o.forEach(H=>{let yt=g.get(H.id),Pt=!H.symbol?.shadow&&!["shadow","classified"].includes(H.observationLevel),pt=H.surface??0;if(Pt&&!H.projectileState&&yt.y!==pt){let Wt=new k(yt.x,pt,yt.z);b(yt,Wt,new Nt(8302525)),_.expandByPoint(Wt)}let At={p:yt.clone(),origin:yt,u:H,known:Pt,visible:!1,index:M.length,priority:0};M.push(At),F.set(H.id,At)});let O=new Map,X=new Map,V=a.map((H,yt)=>{let Pt=g.get(H.actorId),pt=H.blast?m(H.blast.center):g.get(H.targetId);if(H.blast&&!H.reentry){let Gt=new Nt(16763761),ve=p*.018;for(let mn of[new k(ve,0,0),new k(0,ve,0),new k(0,0,ve)])b(pt.clone().sub(mn),pt.clone().add(mn),Gt)}if(d.has(H.actorId)&&(H={...H,skipFlash:!0,kind:"direct",large:!1,underwater:!1,kickTier:0,railgun:!1,hotRay:!1}),H.kind==="computer"&&F.get(H.actorId)?.u.branch==="air"){let Gt=-(X.get(H.actorId)??-1);X.set(H.actorId,Gt),H={...H,airLaunch:!0,releaseSide:Gt}}if(d.has(H.targetId)&&!H.blast&&(H={...H,pendingImpact:!0}),!H.hits&&!H.blast&&!H.ram&&!H.pendingImpact&&Math.abs(pt.y)<.01){let Gt=Number.isFinite(H.spread)?H:pt;if(!O.has(Gt)){let ve=new k(Pt.z-pt.z,0,pt.x-Pt.x);ve.lengthSq()||(ve.x=1),O.set(Gt,pt.clone().addScaledVector(ve.normalize(),p*(Number.isFinite(H.spread)?.095*H.spread:.079)))}pt=O.get(Gt)}let At=cp(Pt,pt,H),Wt=new on,Mt=new k;for(let Gt=0;Gt<=h.segments;Gt++)At.getPoint(Gt/h.segments,Mt),Wt.expandByPoint(Mt),w.push(Mt.x,Mt.y,Mt.z);_.union(Wt);let ee={curve:At,shot:H,a:Pt,b:pt,i:yt,box:Wt.expandByScalar(p*.1)};return H.large&&(H.pendingImpact||H.reentry)&&y.set(H.reentry?H.actorId:H.targetId,ee),ee});for(let H of M)H.known&&H.u.projectileState&&(H.leg=y.get(H.u.id));z&&dp(V,L);let nt=up(V,w,h.segments,d),$=t.layers.isEnabled(1);nt&&(t.layers.enable(1),v.add(nt.layer));let at=new Map;for(let{shot:H}of V)H.timing&&H.hits>0&&!H.pendingImpact&&at.set(H.targetId,Math.max(at.get(H.targetId)??0,H.timing.arrival));for(let{shot:H}of V)!H.timing&&H.hits>0&&at.has(H.targetId)&&at.set(H.targetId,Math.max(at.get(H.targetId),1242));let St=new Map;if(z){for(let H of o)Number.isFinite(H.replayHitMs)&&at.set(H.id,H.replayHitMs);for(let{shot:H}of V)if(H.timing?.mass&&!H.skipFlash){let{start:yt,arrival:Pt}=H.timing,pt=H.kind==="ray"?yt+(Pn-.085)*(Pt-yt)/.615:yt;St.set(H.actorId,Math.max(St.get(H.actorId)??0,pt))}for(let H of o)["sunk","destroyed","rebuilding"].includes(H.status)&&St.has(H.id)&&at.set(H.id,Math.max(at.get(H.id)??1242,St.get(H.id)))}let ot=gp(v,V,p,h.waves);function st(H,yt){let Pt=new he;return Pt.setAttribute("position",new $t(H,3)),Pt.setAttribute("color",new $t(yt,3)),Pt}let ut=new Zn(st(S,x),new kn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));ut.renderOrder=5,v.add(ut);let j=Math.min(1,Math.max(0,f))/.7,Q=fp(v,h,V.length,j),et=_.getCenter(new k),it=_.getBoundingSphere(new Xe).radius,gt=V.length===1&&y.size===1?M.find(H=>H.leg):null,ft=new k,bt=new k,Bt=!1;function Yt(){Bt=!1}e.addEventListener?.("start",Yt);function te(){if(!gt||!Bt||u?.matches)return;let{curve:H,shot:yt}=gt.leg,Pt=qs(P,yt);H.getPoint(Pt,bt);let pt=yt.reentry?1-Pt*Pt:Pt*(2-Pt),At=pt*pt*(3-2*pt);bt.y+=p*(yt.reentry?-.082*Math.sin(Math.PI*Pt):.105*(1-pt));let Wt=p*((yt.reentry?1.26:.91)*(1-At)+.51*At);e.target.copy(bt),t.position.copy(bt).addScaledVector(ft,Wt/Math.min(1,t.aspect)),t.lookAt(bt)}function q(){kt=null,ut.material.opacity=.34,nt?.update(P,!1);let H=new k(.5,.65,1).normalize();if(o.length===2){let Gt=M[1].origin.clone().sub(M[0].origin);Gt.y=0,Gt.lengthSq()>.01&&(Gt.normalize(),H.set(-Gt.z,0,Gt.x),H.z<0&&H.negate(),H.addScaledVector(Gt,-.32),H.y=.61,H.normalize())}let yt=new k().crossVectors(t.up,H).normalize(),Pt=new k().crossVectors(H,yt),pt=Math.tan(t.fov*Math.PI/360),At=new k,Wt=Math.max(1.2,p*(o.length===2?.151:.105)),Mt=Math.max(6,it*1.26);function ee(Gt,ve,mn){At.set(Gt,ve,mn).sub(et),Mt=Math.max(Mt,At.dot(H)+Math.max((Math.abs(At.dot(yt))+Wt)/(.89*pt*t.aspect),(Math.abs(At.dot(Pt))+Wt)/(.85*pt)))}for(let Gt=0;Gt<S.length;Gt+=3)ee(S[Gt],S[Gt+1],S[Gt+2]);for(let Gt=0;Gt<w.length;Gt+=3)ee(w[Gt],w[Gt+1],w[Gt+2]);for(let{origin:Gt}of M)ee(Gt.x,Gt.y,Gt.z);if(a.some(Gt=>Gt.blast)&&(Mt=Math.max(Mt,1.12*it/Math.sin(Math.atan(pt*Math.min(1,t.aspect))))),G=Mt,e.target.copy(et),t.position.copy(et).addScaledVector(H,Mt),e.minDistance=.8,e.maxDistance=Math.max(Mt*5,200),t.far=Math.max(1e4,Mt*12),t.updateProjectionMatrix(),gt){Bt=!0;let{a:Gt,b:ve}=gt.leg;ft.set(Gt.z-ve.z,0,ve.x-Gt.x),ft.z<0&&ft.negate(),ft.lengthSq()||(ft.z=1),ft.normalize(),ft.y=.88,ft.normalize(),te()}e.update(),r()}let kt=null;function It(H){let yt=M.find(ve=>ve.u.id===H);if(!yt?.known||!yt.u.form?.layout?.plan)return;let{p:Pt,u:pt}=yt;Yt(),kt=H,ut.material.opacity=.06,nt?.update(P,!0);let At=L*Math.max(1,pt.form.length),Wt=2.1-(pt.heading||0)*Math.PI/180,Mt=new k(Math.sin(Wt),.68,Math.cos(Wt)).normalize(),ee=yt.leg?yt.leg.shot.reentry?66:23:pt.branch==="army"?4.9:3.65,Gt=Math.max(1.2,At*ee/Math.min(1,t.aspect*.73));e.target.copy(Pt),pt.branch!=="air"&&(e.target.y+=L*.34),t.position.copy(e.target).addScaledVector(Mt,Gt),e.update(),r()}q();let Xt=new k,wt=new k,ce=0,Vt=new ie,Ht=new ie,B=new Xe,I=new un,tt=new k,vt=[],mt=[],Tt={point:new k,tile(H){return tt.copy(H).applyMatrix4(Ht),Math.floor((1+tt.x)*i.clientWidth/112)+4096*Math.floor((1-tt.y)*i.clientHeight/112)}},Lt;function ht(H,yt){return I.intersectsSphere(B.set(H,yt))}let _t=[];if(z&&C)for(let[H,yt]of o.entries()){if(!yt.beforeLayout||!yt.form||JSON.stringify(yt.form.layout)===JSON.stringify(yt.beforeLayout))continue;let Pt=yt.branch==="air"?St.get(yt.id)??568:at.get(yt.id)??1242;_t.push({i:H,at:Pt})}let Dt=_t.length?T.slice():null;function Y(){let H=Dt??(E===2?o:T),yt=[],Pt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,pt=H.map((Mt,ee)=>{!z&&E===1&&Mt.branch==="air"&&(Mt=o[ee]);let Gt={...Mt,lod:"far"},ve=M[ee].p,mn=L*Math.max(1,Mt.form?.length??1);if(!Mt.form||Mt.symbol?.shadow||!ht(ve,mn*3))return Gt;tt.copy(ve).applyMatrix4(t.matrixWorldInverse);let jn=2.8*mn*Pt/Math.max(.1,-tt.z);return jn>=h.midPx&&yt.push({v:Gt,extent:jn}),Gt});yt.sort((Mt,ee)=>ee.extent-Mt.extent);let At=0,Wt=0;for(let{v:Mt,extent:ee}of yt){let Gt=Mt.form.kind==="city";At<h.detail&&ee>=h.nearPx&&(!Gt||h.shadow===2)?(Mt.lod="near",At++):Wt<h.medium&&(!Gt||h.shadow>0)&&(Mt.lod="medium",Wt++)}R.configure(pt,h.shadow),D=!1;for(let[Mt,ee]of pt.entries())M[Mt].far=ee.lod==="far"}function xt(H,yt=!0,Pt=1/0){P=H,A=Pt,K=co(H,Pt),J=t.position.distanceTo(e.target)/G,nt?.update(H,kt!==null,J,K);for(let Qt of M)Qt.priority=Qt.u.id===kt?100:0;for(let Qt of M)if(Qt.leg){let{curve:re,shot:Me}=Qt.leg,Te=Me.timing?Vh(K,Me):H,pe=qs(Te,Me);Qt.legTime=Te,Qt.hidden=Me.reentry?Te>=.7:pe<=0,re.getPoint(pe,Xt),kt===Qt.u.id&&(wt.subVectors(Xt,Qt.p),t.position.add(wt),e.target.add(wt)),Qt.p.copy(Xt),re.getPoint(Math.min(1,pe+.002),wt).sub(re.getPoint(Math.max(0,pe-.002),Xt)),Qt.pitch=Math.atan2(wt.y,Math.hypot(wt.x,wt.z))}te(),t.updateMatrixWorld();let pt=Vt;Ht.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),pt.equals(Ht)||(D=!0,pt.copy(Ht)),I.setFromProjectionMatrix(Ht);let At=!!u?.matches,Wt=Math.max(0,(H-.7)/.3);ot(At||!j?0:Wt,I,K,At||!j);let Mt=Math.min(1,Wt/.91),ee=H>=.7?2:H>=.32?1:0;if(z)for(let{i:Qt,at:re}of _t){let Me=K>=re?o[Qt]:T[Qt];Dt[Qt]!==Me&&(Dt[Qt]=Me,D=!0)}else C&&E!==ee&&(E=ee,D=!0);D&&Y(),R.begin(z?1:1-Mt*Mt*(3-2*Mt)),U.begin(h.density);let Gt=0;for(let[Qt,re]of M.entries()){let{p:Me,origin:Te,u:pe,known:wn}=re;if(re.hidden){re.visible=!1;continue}re.leg||Me.copy(Te);let In=at.get(pe.id),ln=In===void 0?H<.7:K<In,Je=In===void 0?Mt:Math.min(1,Math.max(0,(K-In)/963)),cn=Je*Je*(3-2*Je),nn=wn?ln?pe.beforeStatus:pe.status:void 0,Xl=wn&&(ln?pe.beforeFire:pe.fire),gi=L,xi=0,Ln=!1,Ys=nn==="sunk"&&pe.navalKind==="air";if(re.leg)xi=re.pitch,gi*=1.46;else if(nn==="destroyed"&&pe.projectileState){re.visible=!1;continue}else if(nn==="destroyed"&&pe.branch!=="air"||nn==="rebuilding")gi*=1-cn,Ln=Je>=1,Ln&&(gi=L);else if(nn==="sunk"&&pe.navalKind==="land")Ln=!0;else if(nn==="sunk"&&!Ys)Ln=Je>=1||pe.beforeStatus==="sunk",Ln||(Me.y-=cn*L*5,gi*=1-cn*.35,xi=-.9*cn);else if(Ys||nn==="destroyed"&&pe.branch==="air"){let us=pe.surface??0,N=(Z,ct)=>{Z.copy(Te),Z.y+=(us-Te.y)*ct*ct};if(N(Me,Je),xi=-1.25*Je,ht(Me,L*12))for(let Z=1;Z<=10;Z++){let ct=Je-Z*.054;if(ct<0)break;N(Xt,ct),U.puff(Xt.x,Xt.y,Xt.z,L*(.34+Z*.055)*(1-(z?Je:Wt)),Z%2?3422528:5329753)}Je>=1&&(Ln=!0,xi=0)}else if(Me.y>=0&&ht(Me,L*12)){let us=re.far?Math.floor(H*6*h.farHz)/h.farHz:H*6;U.damage(Me,L,us,nn==="heavy",Xl,pe.branch==="air"?pe.heading??0:null)}if(re.visible=ht(Me,L*3*Math.max(1,pe.form?.length??1)),!re.visible)continue;(!Ln||Gt++<h.wrecks)&&R.set(Qt,Me,gi,xi,Ln);let ql=Ys||pe.branch==="air"?"\u589C\u843D":nn==="sunk"&&pe.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";re.caption=!re.leg||re.legTime>=.7||re.legTime<.085||kt===pe.id,re.text=wn?pe.name+"  \xB7  "+(Ln?ql:Me.y===Te.y?pe.level:(Me.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(Me.y).toFixed(1)):pe.name}R.finish(),R.animate(H*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(R.models)&&(s.domElement.dataset.fieldModels=R.models),vt.length=0;function ve(Qt,re){let Me=F.get(Qt);Me?.known&&re>Me.priority&&(Me.priority=re)}let mn=z&&kt===null&&J>.56,jn=mn?Math.min(1,(J-.56)/.34):0;for(let Qt of V){if(!I.intersectsBox(Qt.box))continue;let re=Qt.time=Qt.shot.timing?Vh(K,Qt.shot):P;re<.04||re>=1&&(At||!Number.isFinite(Pt))||re>=.7&&(Qt.shot.pendingImpact||!ht(Qt.b,p*(Qt.shot.large?.68:.18)))||re>1.57||(re<.7&&(Qt.progress=qs(re,Qt.shot)),!(re<.7&&Qt.shot.kind!=="ray"&&!ht(Qt.curve.getPoint(Qt.progress,Xt),p*.23)&&(re>=.47||!ht(Qt.a,p*.13)))&&(re<.7&&!Qt.shot.skipFlash&&ve(Qt.shot.actorId,re<.3?5:2),!Qt.shot.pendingImpact&&re>=.38&&re<.88&&ve(Qt.shot.targetId,re<.7?3:Qt.shot.hits?8:4),!(mn&&re>=.7&&Qt.sharedImpact&&ht(Qt.sharedImpact.b,0))&&vt.push(Qt)))}if(z&&W(vt,Tt,jn),Q.paint(vt,H,L,ht,At,Pt,jn),ce=hp(H,vt,j,At,ht),l){let Qt=0;if(!At&&j)for(let{a:re,b:Me,shot:Te,time:pe}of vt){let wn=pe<.7,In=wn?Te.kind==="ray"?Math.max(0,1-Math.abs(pe-Pn)*12):Math.max(0,1-Math.max(0,pe-.08)/.14):Math.max(0,1-(pe-.7)/(Te.timing?.045:.13));if(!In||wn&&Te.reentry)continue;let ln=wn?re:Me;if(Te.underwater||Math.abs(ln.y)>.02||!ht(ln,L*10)||(wn?Te.skipFlash:!Te.hits&&!Te.blast||Te.pendingImpact))continue;let Je=!1;for(let cn=0;cn<Qt;cn++)if(l[cn].x===ln.x&&l[cn].y===ln.z){l[cn].w=Math.max(l[cn].w,In*j),Je=!0;break}if(!Je&&(l[Qt++].set(ln.x,ln.z,L*(wn?9:13),In*j),Qt>=l.length))break}for(;Qt<l.length;Qt++)l[Qt].w=0}U.finish(),yt&&r()}function dt(){let H=i.clientWidth,yt=i.clientHeight;Lt??=po(i,!0);let Pt=mp(M.length,h.labels,H,yt,J);Lt.start(H,yt,c,{x:e.target.x,y:e.target.z},Pt),mt.length=0;for(let At of M)!At.visible||!At.caption||(Xt.copy(At.p).project(t),!(Math.abs(Xt.x)>1||Math.abs(Xt.y)>1||Math.abs(Xt.z)>1)&&(At.px=(1+Xt.x)*H/2,At.py=(1-Xt.y)*yt/2,At.rank=At.priority*2+1-Xt.z,mt.push(At)));(M.length>18||kt!==null)&&mt.sort((At,Wt)=>Wt.rank-At.rank||At.index-Wt.index);let pt=M.length<=8?Math.min(71,yt*.125):24;for(let At of mt){let Wt=M.length>18&&J>.68&&At.priority<8?At.u.name:At.text;Lt.caption(At.px,At.py,Wt,At.known?At.u.side:"unknown",pt,kt===At.u.id)}Lt.finish()}function Rt(){xt(P,!1,A)}function Ct(H){let yt=z&&Number.isFinite(K)&&K>2300?1+(K-2300)*.3/1058:P,Pt=s?.domElement;return z&&s?.software&&Pt?.style?(Hh(t,yt,ce,()=>{let pt=t.projectionMatrix.elements,At=ce?-pt[8]*i.clientWidth*.5+"px "+pt[9]*i.clientHeight*.5+"px":"";Pt.style.translate!==At&&(Pt.style.translate=At)}),H()):Hh(t,yt,ce,H)}return{paint:xt,names:dt,home:q,inspect:It,refresh:Rt,draw:Ct,lighting:R.lighting,dispose(){nt&&!$&&t.layers.disable(1),e.removeEventListener?.("start",Yt),U.dispose(),R.dispose(),e.dispose(),Lt?.dispose(),v.traverse(H=>{H.geometry?.dispose(),H.material?.dispose(),H.isInstancedMesh&&H.dispose()}),n.remove(v)}}}var Wh=new WeakMap;function _p(n,t,e,i,s,r){let o=n&&Wh.get(n);if(o&&(o.view!==t||o.quality!==e||o.forceCPU!==i||o.base.canvas.parentNode!==t||o.base.renderer.getContext?.().isContextLost())&&(o.close(),o=null),!o){let c=function(){if(!l){l=!0,n&&(Wh.delete(n),delete n.dispose);try{o.release?.()}finally{a.dispose()}}},a=s(t,i),l=!1;o={view:t,quality:e,forceCPU:i,base:a,close:c},n&&(Wh.set(n,o),n.dispose=c)}try{o.release?.();let a=r(o.base),l=()=>{if(o.release===l){o.release=null;try{a.dispose()}finally{n?o.base.resetReplay():o.close()}}};return o.release=l,{...a,dispose:l}}catch(a){throw o.close(),a}}var Wl=40,hs=236,yp=22,iv=.055,sv=n=>Math.max(0,Math.min(n,1));function rv(n){return n=sv(n),n*n*(3-2*n)}function ov(n){let t=rv(n),e=hs*Math.pow(yp/hs,t);return{x:Wl*(1-e/hs)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function vp(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Mp(){let n=[],t=[],e=new Nt;function i(o,a,l,c){e.set(c),n.push(...o,...a,...l);for(let f=0;f<3;f++)t.push(e.r,e.g,e.b)}function s(o,a,l,c,f){i(o,a,l,f),i(o,l,c,f)}function r(){let o=new he;return o.setAttribute("position",new $t(n,3)),o.setAttribute("color",new $t(t,3)),new Ce(o,new vn({vertexColors:!0,side:Ee}))}return{tri:i,quad:s,mesh:r}}function av(n){let t=Mp(),e=vp(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=hs-r,a=Wl*(o/hs)+Math.sin(2*Math.PI*Math.log(r/hs)/Math.log(yp/hs))*2.15,l=.35+2.3*e()**2,c=a+(e()>.5?1:-1)*(1.1+l+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),f=.04+(.06+.095*e())*l,h=e(),u=h<.37?8885164:h<.7?11318728:12634841,d=[],g=(e()-.5)*.08;for(let _=0;_<7;_++){let m=_*2*Math.PI/7,p=l*(.56+.44*e()),v=p*Math.cos(m);d.push([c+v,f+g*v,r+p*Math.sin(m)*.68])}for(let _=0;_<7;_++){let m=d[_],p=d[(_+1)%7],v=[m[0],0,m[2]],S=[p[0],0,p[2]];t.tri([c,f,r],m,p,u),t.quad(m,p,S,v,i[_%3]);let x=[v[0]-.14,0,v[2]+f*.81];t.quad(v,S,[S[0]-.14,0,S[2]+f*.81],x,2568521),_<3&&t.tri(m,p,[p[0]-.02,p[1]+.018,p[2]+.043],14806525)}}return t.mesh()}function lv(){let n=Mp(),t=2371652,e=1186861,i=6186877,s=vp(1401);function r(c,f,h,u=8,d=t){for(let g=0;g<u;g++){let _=(g-.5)*Math.PI*2/u,m=(g+.5)*Math.PI*2/u,p=[f*Math.cos(_),c,f*Math.sin(_)],v=[f*Math.cos(m),c,f*Math.sin(m)],S=[p[0],c+h,p[2]],x=[v[0],c+h,v[2]];n.quad(p,v,x,S,g%3===0?i:g%3===1?d:e),n.tri([0,c+h,0],S,x,10265523)}}function o(c,f,h,u=t){let d=new k(...c),g=new k(...f),_=g.clone().sub(d).normalize(),p=(Math.abs(_.y)>.95?new k(1,0,0):new k(0,1,0)).cross(_).normalize().multiplyScalar(h),v=_.cross(p).normalize().multiplyScalar(h),S=p;for(let x of[v,p.clone().negate(),v.clone().negate(),p])n.quad(d.clone().add(S).toArray(),d.clone().add(x).toArray(),g.clone().add(x).toArray(),g.clone().add(S).toArray(),u),S=x}function a(c,f,h,u,d){for(let g=0;g<d;g++){let _=(m,p)=>{let v=Math.PI*(.5+m)/2,S=(g+p)/d,x=h+(u-h)*S;return[Math.cos(v)*x,c+S*f,Math.sin(v)*x]};for(let m=0;m<4;m++){let p=_(m,0),v=_(m+1,0);o(p,_(m,1),.076,m<2?e:t),o(p,v,.044),o(p,_(m+1,1),.03),o(v,_(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let c=0;c<17;c++){let f=c*2*Math.PI/17,h=Math.cos(f),u=Math.sin(f);o([1.32*h,5.32,1.32*u],[1.32*h,5.42,1.32*u],.061,s()<.77?16765850:e),o([1.78*h,4.7,1.78*u],[1.78*h,4.99,1.78*u],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let c=0;c<3;c++){let f=11.53-c*.49,h=.38+c*.19;o([-h,f,0],[h,f,0],.034);for(let u of[-1,1])o([u*h,f,0],[u*h,f+.31,0],.013)}for(let c of[-1,1])o([c*.03,11.86,.04],[c*1.61,4.61,.3],.013),o([c*.27,10.2,0],[c*2.18,.45,.6],.012);for(let[c,f,h,u]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let d=(g,_)=>{let m=g*Math.PI/7,p=h*_*Math.cos(m),v=h*_*Math.sin(m),S=h*_*_*.35;return[c+u*(.71*S-.47*p-.51*v),f+.5*S+.86*p,.31+.5*S-.32*p+.79*v]};for(let g=0;g<14;g++)n.tri(d(g,.54),d(g+1,.54),d(0,0),t),n.quad(d(g,.54),d(g+1,.54),d(g+1,1),d(g,1),g%3===1?i:t),g%5===0&&o(d(g,1),[c+u*h*.81,f+h*.58,.31+h*.56],.015);o([0,f-.56,0],d(0,0),.08)}let l=n.mesh();return l.position.x=Wl,l}function cv(n){let t=new zn(1500,1500);t.rotateX(-Math.PI/2);let e=new Ue({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Ml}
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
    }`}),i=new Ce(t,e);return i.position.y=-iv,i}function hv(n="standard",t=!1){let e=Rl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new He(47,16/9,.09,850),r=new qi,o={value:0},a=n==="low"||e.software,l=av(a?280:n==="high"?720:510),c=lv();r.add(l,c),e.software||r.add(cv(o));let f=e.software?null:e.getContext(),h,u=new k;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function d(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,p){if(h){if(f.clientWaitSync(h,0,0)===f.TIMEOUT_EXPIRED)return null;f.deleteSync(h),h=null}let v=ov(m);return s.position.set(v.x,v.y,v.z),o.value=p,e.render(r,s),f&&i.isConnected&&(h=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0)),u.set(Wl,13,0).project(s),{x:(u.x+1)*.5,y:(1-u.y)*.5}}function _(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();h&&f.deleteSync(h),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:d,dispose:_,canvas:i,software:!!e.software}}function bp(n,t=!1){let e=Rl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new qi,r=new Br(16773331,2);r.position.set(-5,8,3);let o=new Fr(14085631,6452611,1.7);s.add(r,o);let a=new Dr({vertexColors:!0,flatShading:!0,roughness:.88,side:Ee}),l=new Ce(new he,a),c=new He,f=new Ri,h=new rn(512,288),u=Array.from({length:4},()=>new we(0,0,1,0)),d=new Ue({uniforms:{flashes:{value:u},glare:{value:1},refl:{value:h.texture},reflecting:{value:!1},resolution:{value:new Et},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${Ml}
${Rh}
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
  }`,side:Ee}),g=new Ce(new he,d);g.renderOrder=-2,d.depthWrite=!1,l.userData.surface="land",g.userData.surface="water",s.add(l,g);let _=Ud(s,d,r,o,n),m=od(n);a.onBeforeCompile=E=>{for(let D of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])E.uniforms[D]=d.uniforms[D];E.vertexShader=`varying vec3 groundPoint;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),E.fragmentShader=Rh+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let p=Dd(),v=new k,S=new k,x=mi.standard;s.add(r.target),e.shadowMap.type=Qi,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function M(E){x=Rd(E),e.software&&(x=Cd(x));let D=Math.min(devicePixelRatio,x.dpr);return e.getPixelRatio()!==D&&e.setPixelRatio(D),h.setSize(x.reflection||1,Math.ceil(x.reflection*9/16)||1),l.receiveShadow=r.castShadow=e.shadowMap.enabled=x.shadow===2,r.target.position.set(0,0,0),d.uniforms.glare.value=+!!x.reflection,i.dataset.quality=x.name,x}M();function w(E,D=!0,P=E,A="grid"){let R=p.get(P,JSON.stringify([x.name,A,D]),x.terrainSlots,()=>Fd(Ld(E,x.terrain),D,new Nt).map((U,L)=>{let z=new he;return z.setAttribute("position",new Ne(U.position,3)),z.setIndex(new Ne(U.indices,1)),L===0&&z.setAttribute("color",new Ne(U.colors,3)),z}));for(let[U,L]of[l,g].entries())L.geometry=R[U],L.visible=L.geometry.index.count>0;i.dataset.terrainHits=p.hits}let y=-1/0;function b(E,D=!0,P=!1){let A=D&&x.reflection>0&&(E.isPerspectiveCamera||x.shadow===2)&&E.position.y>0&&g.visible;if(d.uniforms.reflecting.value=!!A,r.castShadow){let U=d.uniforms.range.value,L=r.shadow.camera;S.copy(r.position),r.target.position.copy(d.uniforms.focus.value),r.position.normalize().multiplyScalar(U*2).add(r.target.position),Object.assign(L,{left:-U,right:U,top:U,bottom:-U,near:.1,far:4*U}),L.updateProjectionMatrix(),e.shadowMap.needsUpdate=!P}d.uniforms.resolution.value.set(i.width,i.height);let R=d.uniforms.clock.value;if(A&&(!P||R<y||R-y>=.8/x.farHz)){y=R;let U=E.isPerspectiveCamera?c:f;U.copy(E,!1),U.layers.disable(1),U.userData.reflection=!0,U.position.y*=-1,E.getWorldDirection(v),v.y*=-1,U.lookAt(v.add(U.position)),g.visible=!1,e.setRenderTarget(h);try{e.render(s,U)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,E,P):e.render(s,E),r.castShadow&&r.position.copy(S)}function C(){i.style.visibility="hidden",i.style.translate="";for(let E of["fieldModels","weather","period","time","solar","wind","particles"])delete i.dataset[E];m.dispose();for(let E of u)E.w=0;y=-1/0,e.renderLists?.dispose(),e.resetReplay?.()}function T(){p.clear(),h.dispose(),m.dispose(),_.dispose(),r.shadow.dispose();for(let E of[l,g])E.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:b,target:h,world:_,stars:m,reflections:u,renderer:e,canvas:i,scene:s,ground:l,ocean:g,terrain:w,configure:M,resetReplay:C,dispose:T}}function Sp(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:wl(n)}function wp(n,t,e,i,s,r,o,a){let l=o.motion?a:0;n.world.tick(o,l),r.updateMatrixWorld(),n.stars.paint(o,r,l,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,l,o),t.paint(l,i,s,r,o)}function Tp(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function Dw(n,t=!1){let e=bp(n,t),{scene:i,renderer:s,canvas:r,ground:o,ocean:a}=e,l=po(n),c=new Ri(-1,1,1,-1,.1,1e5),f=new k,h=Ol(i,[]),u=Sh(i),d,g,_,m,p=mi.standard,v=[],S,x=[],M,w=!1,y=-1/0,b=!1,C=!1,T=Pd();function E(){cancelAnimationFrame(M),M=0}function D(R){if(!T.due(R)){M=requestAnimationFrame(D);return}P(R,C)}function P(R,U=!1){if(M=0,wp(e,u,_,d,g,c,m,R/1e3),h.animate(R*.001),S&&(b||R-y>=1e3/p.farHz)){y=R,S.begin(p.density,p.puffs);for(let z of x){if(S.full)break;let F=z.far?Math.floor(R*p.farHz/1e3)/p.farHz:R/1e3;S.damage(z.point,z.size,F,z.heavy,z.fire,z.air?z.heading??0:null)}S.finish()}e.render(c,!0,U);let L=String((S?.count??0)+u.count+(s.weatherCount??0));r.dataset.particles!==L&&(r.dataset.particles=L),w&&(M=requestAnimationFrame(D))}function A({weather:R,basis:U,center:L,width:z,height:F,zoom:W,vertical:G,grid:J,colored:K,items:O,opacity:X,submerged:V,motion:nt,crt:$,quality:at,frameRate:St,terrainSource:ot,terrainKey:st,reveal:ut=1}){p=e.configure(at),_=Sp(R),u.configure(_,p.weather),d=L,g=Math.hypot(z,F)/(W*U.k*U.down)/2,m=e.world.set(_,L,g,$,nt,p.name),Tp(r,_,m),h.lighting(_?.period,m.cover,m,_),i.fog.density=0,J&&e.terrain(J,K,st==null?J:ot,st),o.scale.y=G,o.material.transparent=X<1,o.material.opacity=X,a.material.transparent=X<1||V,a.material.opacity=X,a.material.uniforms.tint.value=V?.38:K?1:.55,a.material.uniforms.alpha.value=X*(V?.54:1);let{c:j,s:Q,k:et,down:it,up:gt}=U;(r.width!==Math.floor(z*s.getPixelRatio())||r.height!==Math.floor(F*s.getPixelRatio()))&&s.setSize(z,F,!1),c.right=z/(2*W*et),c.left=-c.right,c.top=F/(2*W*et),c.bottom=-c.top,c.position.set(L.x+Q*gt*5e4,it*5e4,L.y+j*gt*5e4),c.lookAt(L.x,0,L.y),c.updateProjectionMatrix(),c.updateMatrixWorld(),O&&(v=O);let{visible:ft,detailed:bt,medium:Bt,wrecks:Yt,culled:te}=Id(v,{basis:U,center:L,width:z,height:F,vertical:G,zoom:W},p);if(ut<.42)for(let It of ft)It.form=null,It.lod="far";if(l.start(z,F,R,L,p.labels),ut>.8)for(let It of ft)l.caption(z/2+It.px,F/2+It.py,It.name,It.side,Math.min(F*.26,Math.max(14,It.extent*.68+6)));l.finish(),h.configure(ft,p.shadow,v),h.begin(),x=[],y=-1/0,ft.forEach((It,Xt)=>{f.set(It.x,It.worldY,It.y),h.set(Xt,f,It.size*(It.form?.kind?Math.min(1,.52+ut*.55):1),It.flood?.18:0,It.wreck),!It.wreck&&(It.heavy||It.fire)&&x.push({...It,point:f.clone()})}),h.finish(),b=x.some(It=>!It.far),!S&&x.length&&(S=Bl(i,mi.high.puffs)),Object.assign(r.dataset,{fieldModels:h.models,units:v.length,visibleUnits:ft.length,detailed:bt,medium:Bt,culled:te,wrecks:Yt,smoke:x.filter(It=>It.heavy).length});let q=It=>It==="aurora"||It==="thunderstorm";C=!h.moving&&!x.length&&!q(_?.base)&&!_?.fronts?.some(It=>q(It.weather)),w=nt&&(!s.software&&a.visible||h.moving||x.length>0||u.active()||s.software&&(m.weather!=="clear"||_?.fronts?.length>0)),E();let kt=document.timeline?.currentTime??performance.now();T.reset(St,kt),P(kt)}return{update:A,suspend:E,dispose(){l.dispose(),u.dispose(),w=!1,E(),h.dispose(),S?.dispose(),e.dispose()}}}function Nw(n,t,e,i,s,r=!0,o="standard",a=!1,l=.7,c){return _p(c,n,o,a,bp,f=>uv(f,n,t,e,i,s,r,o,l))}function uv(n,t,e,i,s,r,o,a,l){let{scene:c,renderer:f,canvas:h}=n,u=n.configure(a),d=Sp(r);n.terrain(e);let g=new He(42,1,.1,1e5),_=new Ll(g,h),m=W=>W==="aurora"||W==="thunderstorm",p=f.software&&s.some(W=>W.timing?.mass)&&!m(d?.base)&&!d?.fronts?.some(W=>m(W.weather))?"replay":!1,v=Sh(c);v.configure(d,u.weather);let S=new kr(1e3,100,5806509,4884377);S.visible=!1,S.position.set(i[0].x,.05,i[0].y),c.add(S);let x=matchMedia("(prefers-reduced-motion: reduce)"),M,w,y=!1,b=!1,C=!1,T=0,E,D,P;function A(){!w&&!y&&(w=requestAnimationFrame(()=>{if(w=0,y)return;let W={x:_.target.x,y:_.target.z},G=g.position.distanceTo(_.target),J=!x.matches;(!E||W.x!==D.x||W.y!==D.y||G!==P||E.motion!==J)&&(E=n.world.set(d,W,G,o,J,u.name),P=G,D=W,Tp(h,d,E),M?.lighting(d?.period,E.cover,E,d)),(b||!C)&&(M?.refresh(),b=!1,C=!0),wp(n,v,d,W,G,g,E,T*6),M.draw(()=>n.render(g,i.length<=u.medium,p)),M.names(),h.style.visibility&&(h.style.visibility=""),h.dataset.particles=v.count+(f.weatherCount??0)}))}function R(){b=!0,A()}function U(){if(y)return;let W=t.clientWidth||1,G=t.clientHeight||1;W===L&&G===z||(L=W,z=G,f.setSize(W,G,!1),g.aspect=W/G,g.updateProjectionMatrix(),R())}let L,z;U();let F=new ResizeObserver(U);F.observe(t),_.addEventListener("change",R);try{M=xp({scene:c,camera:g,controls:_,view:t,renderer:f,schedule:A,units:i,shots:s,profile:u,strength:l,weather:r,reflections:f.software?null:n.reflections})}catch(W){throw F.disconnect(),cancelAnimationFrame(w),_.dispose(),v.dispose(),c.remove(S),S.dispose(),W}return{...M,paint(W,G){y||(T=W+(W>=1&&Number.isFinite(G)?G/6:0),b=!1,M.paint(W,!0,G))},grid(){S.visible=!S.visible,A()},dispose(){y=!0,F.disconnect(),cancelAnimationFrame(w),_.removeEventListener("change",R),c.remove(S),S.dispose(),v.dispose(),M.dispose()}}}export{Dw as chart,hv as makePassage,Nw as play,bp as stage};
