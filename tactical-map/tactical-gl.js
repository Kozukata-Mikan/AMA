var hp=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],Js=new Map;for(let n of hp)for(let[t,e]of n.options)Js.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});function up(){return{day:1,time:"12:00",weather:"clear"}}function fp(n){if(n===void 0)return up();if(n===null||typeof n!="object"||Array.isArray(n))throw new Error("\u74B0\u5883\u8A2D\u5B9A\u306E\u66F8\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.time,e=n.weather;if(typeof t!="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t))throw new Error("\u6642\u523B\u306F 00:00\uFF5E23:59 \u306E\u5F62\u5F0F\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(typeof e!="string"||!Js.has(e))throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");let i=n.day??1;if(!Number.isSafeInteger(i)||i<1)throw Error("\u65E5\u6570\u306F1\u4EE5\u4E0A\u306E\u6574\u6570\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{day:i,time:t,weather:e,...gp(n.climate)}}var Oh=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function Bh(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function kh(n){return fp({time:n,weather:"clear"}),Bh(Oh(n))}function Vl(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=Bh((Oh(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}function zh(n,t){let e=Js.get(Vl(n,t));if(!e)throw new Error("\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u5929\u5019\u3067\u3059\u3002");return{...e}}var dp=["white","blue","yellow","orange","red"],pp=24;function mp(n){if(!n||typeof n!="object"||Array.isArray(n)||!Js.has(n.weather)||n.weather==="clear")throw Error("\u5C40\u5730\u5929\u5019\u306E\u7A2E\u985E\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t={weather:n.weather};for(let[e,i,s,r]of[["x",-5e4,5e4],["y",-5e4,5e4],["radius",1,3e4],["bearing",0,360,90],["speed",0,3e3,0],["growth",-3e3,3e3,0],["delay",0,1e4,0],["duration",1,1e4,12]]){let o=n[e]===void 0?r:n[e];if(!Number.isFinite(o)||o<i||o>s||["duration","delay"].includes(e)&&!Number.isInteger(o))throw Error("\u5C40\u5730\u5929\u5019\u306E\u6570\u5024\u304C\u7BC4\u56F2\u5916\u3067\u3059\uFF08"+e+"\uFF09");t[e]=o}return t}function gp(n){if(n===void 0)return{};if(!n||!Array.isArray(n.fronts)||n.fronts.length>pp||n.slowShips!==void 0&&typeof n.slowShips!="boolean")throw Error("\u5C40\u5730\u5929\u5019\u306E\u8A2D\u5B9A\u304C\u4E0D\u6B63\u3067\u3059\u3002");let t=n.age===void 0?0:n.age;if(!Number.isSafeInteger(t)||t<0)throw Error("\u6C17\u8C61\u7D4C\u904E\u6642\u9593\u304C\u4E0D\u6B63\u3067\u3059\u3002");return{climate:{age:t,slowShips:n.slowShips===!0,fronts:n.fronts.map(mp)}}}function xp(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||Vl(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let c=r.bearing*Math.PI/180,l=Math.sin(c)*r.speed,u=-Math.cos(c)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*l,y:r.y+o*u,dx:l,dy:u,left:r.duration-o})}return i}function Fh(n){return n==="high-temperature"||n==="icing"?0:dp.indexOf(Js.get(n)?.level)}function Vh(n,t,e=t,i=xp(n)){let s=Vl(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let c of i){let l=a?Math.min(1,Math.max(0,((c.x-t.x)*r+(c.y-t.y)*o)/a)):0;(t.x+r*l-c.x)**2+(t.y+o*l-c.y)**2<=c.radius**2&&Fh(c.weather)>=Fh(s)&&(s=c.weather)}return s}var fo=n=>globalThis.amaTranslate?.(n)??n,Gh={ally:"#92ddff",enemy:"#ffad73",neutral:"#ffe680",unknown:"#d2c7e8"},_p='"MS Gothic","Noto Sans CJK JP","Yu Gothic",monospace',Hh={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],":":[0,4,4,0,4,4,0],D:[30,17,17,17,17,17,30],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],"<":[2,4,8,16,8,4,2]," ":[0,0,0,0,0,0,0]},po=(n,t)=>Object.assign(document.createElement("canvas"),{width:n,height:t});function yp(n,t,e){let i=po(1,1),s=i.getContext("2d",{willReadFrequently:!0});if(e){i.width=n.length*6-1,i.height=7,s.fillStyle="white";for(let[r,o]of Array.from(n).entries())(Hh[o]??Hh[" "]).forEach((a,c)=>{for(let l=0;l<5;l++)a&16>>l&&s.fillRect(r*6+l,c,1,1)})}else{let r="500 "+t+"px "+_p;s.font=r,i.width=Math.ceil(s.measureText(n).width)+2,i.height=t+5,s.font=r,s.fillStyle="white",s.textBaseline="middle",s.fillText(n,1,i.height/2);let o=s.getImageData(0,0,i.width,i.height);for(let a=3;a<o.data.length;a+=4){let c=o.data[a];o.data[a]=c<63?0:c<104?147:255}s.putImageData(o,0,0)}return i}function Gl(n,t,e,i,s=!1){let r=yp(n,e,s),o=Math.round(r.width*i),a=Math.round(r.height*i),c=po(o+20,a+20),l=c.getContext("2d"),u=r.getContext("2d");u.globalCompositeOperation="source-in",l.imageSmoothingEnabled=!1;function h(p,f,g,v,m,d){u.fillStyle=p,u.fillRect(0,0,r.width,r.height),l.globalAlpha=v,l.shadowColor=m,l.shadowBlur=d,l.drawImage(r,10+f,10+g,o,a)}return h("#0c0619",0,1,1,"#090417",5),h("#140822",0,1,.9,"#100916",3),h("#d560bc",-1,0,.46,"#be86f0",9),h("#65a3db",1,0,.44,"#6daedc",4),h(t,0,0,1,t==="#fff4ff"?"#d5a4ff":t,3),{sprite:c,w:o,h:a}}var vp=n=>String(n).padStart(2,"0"),Hl=(n,t,e)=>Math.max(t,Math.min(n,e));function mo(n,t=!1){let e=po(1,1),i=e.getContext("2d"),s=new Map;if(e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;image-rendering:pixelated",e.className="receiver-captions",!t){e.id="gazeHud";let d=document.getElementById("gazeExit");if(d){let y=Gl(fo("\u96C6\u4E2D\u306B\u623B\u308B"),"#fff4ff",15,1.13),b=Gl("<","#f3daff",0,2,!0),_=po(y.w+38,Math.max(26,y.h+18)),S=_.getContext("2d");S.drawImage(b.sprite,0,Math.round((_.height-14)/2)-10),S.drawImage(y.sprite,19,-1),d.replaceChildren(_)}}n.append(e);let r=[],o,a,c,l,u,h;function p(d,y,b=15,_=1,S=!1){let T=[d,y,b,_,S].join("|"),x=s.get(T);return x||(x=Gl(d,y,b,_,S),s.size>=280&&s.delete(s.keys().next().value),s.set(T,x)),x}function f(d,y,b){i.drawImage(d.sprite,Math.round(y)-10,Math.round(b)-10)}function g(d,y,b,_,S){if(o=d,a=y,l=S,u=S*2,c=0,h=o<670||a<410,e.width!==o||e.height!==a?(e.width=o,e.height=a):i.clearRect(0,0,o,a),r.length=0,t||r.push([o-181,0,o,Math.max(70,a*.05+48)]),!b?.time||o<235||a<135)return;let T=Math.round(Hl(o*.04,16,70)),x=Math.round(Hl(a*.06,15,68)),M=Vh({weather:b.base},_,_,b.fronts??[]),E=kh(b.time).label,w=zh(M).label,A="DAY "+vp(b.day??1),P=t||h,I=p(b.time,"#fff4ff",0,P?3:4,!0),C=p(A,"#eedaff",0,P?1.55:2,!0),D=p(fo(w)+"  /  "+fo(E),"#f6e8ff",15,P?1:1.2),V=x+C.h+(P?7:11);f(C,T,x),f(I,T,V),f(D,T-1,V+I.h+(P?4:10));let U=A+" "+b.time+" "+w+" "+E;e.dataset.weather!==U&&(e.dataset.weather=U),r.push([0,0,T+Math.max(I.w,D.w)+20,V+I.h+D.h+17])}function v(d,y,b,_,S=20,T=!1){if(!b||c>=l||d<0||y<0||d>o||y>a||u--<=0)return;let x=Gh[_]??Gh.unknown,M=Math.max(5,Math.min(32,Math.floor((o-28)/18)));b=fo(b);let E=b.length>M?Array.from(b).slice(0,M-1).join("")+"\u2026":b,w=p(E,x,16,t||h?1:1.17),A=t?12:16,P=T?[[d-w.w/2,a-49]]:[[d+A,y-S-w.h],[d-A-w.w,y-S-w.h],[d+A,y+S],[d-A-w.w,y+S],[d-w.w/2,y-S-w.h-20],[d-w.w/2,y+S+20]];for(let[I,C]of P){let D=Math.round(I),V=Math.round(C);if(!(D<8||V<9||D+w.w>o-7||V+w.h>a-8)&&!r.some(U=>D<U[2]+6&&D+w.w>U[0]-6&&V<U[3]+2&&V+w.h>U[1]-2)){if(r.push([D,V,D+w.w,V+w.h]),!t&&!T){let U=V>y,Z=U?1:-1,O=Hl(d,D+2,D+w.w-2),Y=U?V-2:V+w.h+1;i.fillStyle=x,i.globalAlpha=.6;let q=Math.max(1,Math.abs(Y-y));for(let G=5;G<q;G++)i.fillRect(Math.round(d+(O-d)*G/q),Math.round(y+Z*G),1,1);i.globalAlpha=1}f(w,D,V),c++;break}}}function m(){e.dataset.labels=String(c)}return{start:g,caption:v,finish:m,dispose(){s.clear(),e.remove()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,Tc=1,Eu=2;var $i=1,Cu=2,Bs=3,Ri=0,rn=1,we=2,ji=0,ks=1,Gr=2,Ac=3,Ec=4,Ea=5;var Qi=100,Ru=101,Pu=102,Iu=103,Lu=104,Du=200,Ca=201,Nu=202,Uu=203,Cc=204,Hr=205,Fu=206,Ou=207,Bu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,Ho=0,Wo=1,Xo=2,As=3,qo=4,Yo=5,Zo=6,Jo=7,Ra=0,Xu=1,qu=2,qn=0,Rc=1,Pc=2,Ic=3,Lc=4,Dc=5,Nc=6,Uc=7;var Fc=300,ts=301,zs=302,Pa=303,Ia=304,bi=1e3,Gn=1001,Ko=1002,We=1003,Yu=1004;var Wr=1005;var Ue=1006,La=1007;var vn=1008;var cn=1009,Oc=1010,Bc=1011,Vs=1012,Da=1013,Bn=1014,An=1015,kn=1016,Na=1017,Ua=1018,es=1020,kc=35902,zc=35899,Vc=1021,Gc=1022,zn=1023,si=1026,li=1027,Pi=1028,Fa=1029,Ii=1030,Oa=1031;var Ba=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,ka=35840,za=35841,Va=35842,Ga=35843,Ha=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,Jr=37490,Za=37491,Ja=37808,Ka=37809,$a=37810,ja=37811,Qa=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,Kr=36285,pl=36286;var cr=2300,$o=2301,Vo=2302,pc=2303,mc=2400,gc=2401,xc=2402;var Zu=3200;var $r=0,Ju=1,ci="",mn="srgb",hr="srgb-linear",ur="linear",_e="srgb";var Go=7680;var Ku=519,$u=512,ju=513,Qu=514,Hc=515,tf=516,ef=517,Wc=518,Xc=519,nf=35044,En=35048;var qc="300 es",Tn=2e3,Es=2001;function Mp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sf(){let n=fr("canvas");return n.style.display="block",n}var Wh={},Cs=null;function Yc(...n){let t="THREE."+n.shift();Cs?Cs("log",t,...n):console.log(t,...n)}function rf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=rf(n);let t="THREE."+n.shift();if(Cs)Cs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=rf(n);let t="THREE."+n.shift();if(Cs)Cs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function sr(...n){let t=n.join(" ");t in Wh||(Wh[t]=!0,jt(...n))}function of(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var af={[Ho]:Ho,[Xo]:Zo,[qo]:qo,[As]:Yo,[Wo]:Wo,[Zo]:Xo,[Jo]:Jo,[Yo]:As},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,rr=Math.PI/180,Rs=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function Zc(n,t){return(n%t+t)%t}function Sp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wp(n,t,e){return n!==t?(e-n)/(t-n):0}function or(n,t,e){return(1-e)*n+e*t}function Tp(n,t,e,i){return or(n,t,1-Math.exp(-e*i))}function Ap(n,t=1){return t-Math.abs(Zc(n,t*2)-t)}function Ep(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pp(n,t){return n+Math.random()*(t-n)}function Ip(n){return n*(.5-Math.random())}function Lp(n){n!==void 0&&(Xh=n);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(n){return n*rr}function Np(n){return n*Rs}function Up(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Fp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Op(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),p=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*p,a*l);break;case"YZY":n.set(c*p,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*p,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(n,t){if(t.constructor===Float32Array)return n;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cf(n,t){if(t.constructor===Float32Array)return n;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var hi={DEG2RAD:rr,RAD2DEG:Rs,generateUUID:ns,clamp:re,euclideanModulo:Zc,mapLinear:Sp,inverseLerp:wp,lerp:or,damp:Tp,pingpong:Ap,smoothstep:Ep,smootherstep:Cp,randInt:Rp,randFloat:Pp,randFloatSpread:Ip,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Jc,setQuaternionFromProperEuler:Op,normalize:cf,denormalize:lf},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],p=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(h!==v||c!==p||l!==f||u!==g){let m=c*p+l*f+u*g+h*v;m<0&&(p=-p,f=-f,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);d=Math.sin(d*y)/b,a=Math.sin(a*y)/b,c=c*d+p*a,l=l*d+f*a,u=u*d+g*a,h=h*d+v*a}else{c=c*d+p*a,l=l*d+f*a,u=u*d+g*a,h=h*d+v*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*p,t[e+1]=c*g+u*p+l*h-a*f,t[e+2]=l*g+u*f+a*p-c*h,t[e+3]=u*g-a*h-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),p=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=i+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new B,qh=new Ye,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],p=i[2],f=i[5],g=i[8],v=s[0],m=s[3],d=s[6],y=s[1],b=s[4],_=s[7],S=s[2],T=s[5],x=s[8];return r[0]=o*v+a*y+c*S,r[3]=o*m+a*b+c*T,r[6]=o*d+a*_+c*x,r[1]=l*v+u*y+h*S,r[4]=l*m+u*b+h*T,r[7]=l*d+u*_+h*x,r[2]=p*v+f*y+g*S,r[5]=p*m+f*b+g*T,r[8]=p*d+f*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,g=e*h+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new ne,Yh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var fe=Bp();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=fr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var zp=0,Yl=new B,an=class n extends Nn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Ue,o=vn,a=zn,c=cn,l=n.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ns(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Fc;an.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(f+1)/2,S=(d+1)/2,T=(u+p)/4,x=(h+v)/4,M=(g+m)/4;return b>_&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=x/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=M/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(p-u)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends Nn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,u,h,p,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,p,f,g,v,m)}set(t,e,i,s,r,o,a,c,l,u,h,p,f,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,f=c*h,g=l*u,v=l*h;e[0]=p-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*h,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-p*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=p-v*h}else if(t.order==="XZY"){let p=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Gp)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(i,dn),gi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(i,dn)),gi.normalize(),go.crossVectors(dn,gi),s[0]=gi.x,s[4]=go.x,s[8]=dn.x,s[1]=gi.y,s[5]=go.y,s[9]=dn.y,s[2]=gi.z,s[6]=go.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],b=i[7],_=i[11],S=i[15],T=s[0],x=s[4],M=s[8],E=s[12],w=s[1],A=s[5],P=s[9],I=s[13],C=s[2],D=s[6],V=s[10],U=s[14],Z=s[3],O=s[7],Y=s[11],q=s[15];return r[0]=o*T+a*w+c*C+l*Z,r[4]=o*x+a*A+c*D+l*O,r[8]=o*M+a*P+c*V+l*Y,r[12]=o*E+a*I+c*U+l*q,r[1]=u*T+h*w+p*C+f*Z,r[5]=u*x+h*A+p*D+f*O,r[9]=u*M+h*P+p*V+f*Y,r[13]=u*E+h*I+p*U+f*q,r[2]=g*T+v*w+m*C+d*Z,r[6]=g*x+v*A+m*D+d*O,r[10]=g*M+v*P+m*V+d*Y,r[14]=g*E+v*I+m*U+d*q,r[3]=y*T+b*w+_*C+S*Z,r[7]=y*x+b*A+_*D+S*O,r[11]=y*M+b*P+_*V+S*Y,r[15]=y*E+b*I+_*U+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15],y=c*f-l*p,b=a*f-l*h,_=a*p-c*h,S=o*f-l*u,T=o*p-c*u,x=o*h-a*u;return e*(v*y-m*b+d*_)-i*(g*y-m*S+d*T)+s*(g*b-v*S+d*x)-r*(g*_-v*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=e*a-i*o,b=e*c-s*o,_=e*l-r*o,S=i*c-s*a,T=i*l-r*a,x=s*l-r*c,M=u*v-h*g,E=u*m-p*g,w=u*d-f*g,A=h*m-p*v,P=h*d-f*v,I=p*d-f*m,C=y*I-b*P+_*A+S*w-T*E+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(a*I-c*P+l*A)*D,t[1]=(s*P-i*I-r*A)*D,t[2]=(v*x-m*T+d*S)*D,t[3]=(p*T-h*x-f*S)*D,t[4]=(c*w-o*I-l*E)*D,t[5]=(e*I-s*w+r*E)*D,t[6]=(m*_-g*x-d*b)*D,t[7]=(u*x-p*_+f*b)*D,t[8]=(o*P-a*w+l*M)*D,t[9]=(i*w-e*P-r*M)*D,t[10]=(g*T-v*_+d*y)*D,t[11]=(h*_-u*T-f*y)*D,t[12]=(a*E-o*A-c*M)*D,t[13]=(e*A-i*E+s*M)*D,t[14]=(v*b-g*S-m*y)*D,t[15]=(u*S-h*b+p*y)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,g=r*h,v=o*u,m=o*h,d=a*h,y=c*l,b=c*u,_=c*h,S=i.x,T=i.y,x=i.z;return s[0]=(1-(v+d))*S,s[1]=(f+_)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(p+d))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+b)*x,s[9]=(m-y)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),c=fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let l=1/o,u=1/a,h=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Tn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Es)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Tn,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Tn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Es)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new B,In=new ee,Vp=new B(0,0,0),Gp=new B(1,1,1),gi=new B,go=new B,dn=new B,Jh=new ee,Kh=new Ye,Hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,$h=new B,ds=new Ye,$n=new ee,xo=new B,Ks=new B,Wp=new B,Xp=new Ye,jh=new B(1,0,0),Qh=new B(0,1,0),tu=new B(0,0,1),eu={type:"added"},qp={type:"removed"},ps={type:"childadded",child:null},Zl={type:"childremoved",child:null},Fe=class n extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Hn,i=new Ye,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ne}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ks,xo,this.up):$n.lookAt(xo,Ks,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ds.setFromRotationMatrix($n),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),ps.child=t,this.dispatchEvent(ps),ps.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new B(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Zc(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jl(o,r,t+1/3),this.g=Jl(o,r,t),this.b=Jl(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let i=hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return fe.workingToColorSpace(je.copy(this),t),Math.round(re(je.r*255,0,255))*65536+Math.round(re(je.g*255,0,255))*256+Math.round(re(je.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=mn){fe.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(_o);let i=or(xi.h,_o.h,e),s=or(xi.s,_o.s,e),r=or(xi.l,_o.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new It;It.NAMES=hf;var mr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new B,jn=new B,Kl=new B,Qn=new B,ms=new B,gs=new B,nu=new B,$l=new B,jl=new B,Ql=new B,tc=new be,ec=new be,nc=new be,Mi=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ln.subVectors(s,e),jn.subVectors(i,e),Kl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(jn),c=Ln.dot(Kl),l=jn.dot(jn),u=jn.dot(Kl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(nc,r.z),o}static isFrontFacing(t,e,i,s){return Ln.subVectors(i,e),jn.subVectors(t,e),Ln.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,i),gs.subVectors(r,i),$l.subVectors(t,i);let c=ms.dot($l),l=gs.dot($l);if(c<=0&&l<=0)return e.copy(i);jl.subVectors(t,s);let u=ms.dot(jl),h=gs.dot(jl);if(u>=0&&h<=u)return e.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(i).addScaledVector(ms,o);Ql.subVectors(t,r);let f=ms.dot(Ql),g=gs.dot(Ql);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(gs,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return nu.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(nu,a);let d=1/(m+v+p);return o=v*d,a=p*d,e.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),vo.subVectors(this.max,$s),xs.subVectors(t.a,$s),_s.subVectors(t.b,$s),ys.subVectors(t.c,$s),_i.subVectors(_s,xs),yi.subVectors(ys,_s),ki.subVectors(xs,ys);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-ki.z,ki.y,_i.z,0,-_i.x,yi.z,0,-yi.x,ki.z,0,-ki.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-ki.y,ki.x,0];return!ic(e,xs,_s,ys,vo)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,xs,_s,ys,vo))?!1:(Mo.crossVectors(_i,yi),e=[Mo.x,Mo.y,Mo.z],ic(e,xs,_s,ys,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new B,new B,new B,new B,new B,new B,new B,new B],Dn=new B,yo=new sn,xs=new B,_s=new B,ys=new B,_i=new B,yi=new B,ki=new B,$s=new B,vo=new B,Mo=new B,zi=new B;function ic(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),u=i.dot(zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Pe=new B,bo=new Mt,Zp=0,Ie=class extends Nn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.array)}};var gr=class extends Ie{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var xr=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jp=new sn,js=new B,sc=new B,Xe=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(sc)),this.expandByPoint(js.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,wn=new ee,rc=new Fe,vs=new B,pn=new sn,Qs=new sn,Ge=new B,de=class n extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(pn.min,Qs.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,Qs.max),pn.expandByPoint(Ge)):(pn.expandByPoint(Qs.min),pn.expandByPoint(Qs.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ge.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(t,l),Ge.add(vs)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ie(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new B,c[E]=new B;let u=new B,h=new B,p=new B,f=new Mt,g=new Mt,v=new Mt,m=new B,d=new B;function y(E,w,A){l[E]=l[w]=l[A]=1,u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),p.fromBufferAttribute(i,A),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),v.fromBufferAttribute(r,A),h.sub(u),p.sub(u),g.sub(f),v.sub(f);let P=1/(g.x*v.y-v.x*g.y);isFinite(P)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(P),d.copy(p).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(P),a[E].add(m),a[w].add(m),a[A].add(m),c[E].add(d),c[w].add(d),c[A].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,w=b.length;E<w;++E){let A=b[E],P=A.start,I=A.count;for(let C=P,D=P+I;C<D;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new B,S=new B,T=new B,x=new B;function M(E){T.fromBufferAttribute(s,E),x.copy(T);let w=a[E];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),S.crossVectors(x,w);let P=S.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,w=i.count;E<w;++E)l[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let d=0;d<u;d++)p[g++]=l[f++]}return new Ie(p,u,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=t(p,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new B,$p=new B,jp=new ne,gn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jp.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,Wn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ks,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Hr,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ei=new B,ac=new B,So=new B,wo=new B,Xi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ac.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=wo.dot(this.direction),c=-wo.dot(So),l=wo.lengthSq(),u=Math.abs(1-o*o),h,p,f,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let v=1/u;h*=v,p*=v,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ac).addScaledVector(So,p),f}intersectSphere(t,e){if(t.radius<0)return null;ei.subVectors(t.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,p=t.y-o.y,f=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,d=i.x-o.x,y=i.y-o.y,b=i.z-o.z,_=Math.abs(c),S=Math.abs(l),T=Math.abs(u),x,M,E,w,A,P,I,C,D,V,U,Z;if(_>=S&&_>=T?(E=c,P=h,D=g,Z=d,c>=0?(x=l,M=u,w=p,A=f,I=v,C=m,V=y,U=b):(x=u,M=l,w=f,A=p,I=m,C=v,V=b,U=y)):S>=T?(E=l,P=p,D=v,Z=y,l>=0?(x=u,M=c,w=f,A=h,I=m,C=g,V=b,U=d):(x=c,M=u,w=h,A=f,I=g,C=m,V=d,U=b)):(E=u,P=f,D=m,Z=b,u>=0?(x=c,M=l,w=h,A=p,I=g,C=v,V=d,U=y):(x=l,M=c,w=p,A=h,I=v,C=g,V=y,U=d)),E===0)return null;let O=x/E,Y=M/E,q=1/E,G=w-O*P,k=A-Y*P,N=I-O*D,K=C-Y*D,j=V-O*Z,et=U-Y*Z,Q=j*K-et*N,lt=G*et-k*j,Ct=N*k-K*G;if(s){if(Q<0||lt<0||Ct<0)return null}else if((Q<0||lt<0||Ct<0)&&(Q>0||lt>0||Ct>0))return null;let at=Q+lt+Ct;if(at===0)return null;let st=q*(Q*P+lt*D+Ct*Z);return(at>0?st<0:st>0)?null:this.at(st/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new ee,Vi=new Xi,To=new Xe,su=new B,Ao=new B,Eo=new B,Co=new B,lc=new B,Ro=new B,ru=new B,Po=new B,Te=class extends Fe{constructor(t=new de,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(lc.fromBufferAttribute(h,t),o?Ro.addScaledVector(lc,u):Ro.addScaledVector(lc.sub(e),u))}e.add(Ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(To.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(To,su)===null||Vi.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(iu),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let T=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);s=Io(this,d,t,i,l,u,h,T,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=Io(this,o,t,i,l,u,h,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let T=_,x=_+1,M=_+2;s=Io(this,d,t,i,l,u,h,T,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let y=m,b=m+1,_=m+2;s=Io(this,o,t,i,l,u,h,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function tm(n,t,e,i,s,r,o,a){let c;if(t.side===rn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ri,a),c===null)return null;Po.copy(a),Po.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Po);return l<e.near||l>e.far?null:{distance:l,point:Po.clone(),object:n}}function Io(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ao),n.getVertexPosition(c,Eo),n.getVertexPosition(l,Co);let u=tm(n,t,e,i,Ao,Eo,Co,ru);if(u){let h=new B;Mi.getBarycoord(ru,Ao,Eo,Co,h),s&&(u.uv=Mi.getInterpolatedAttribute(s,a,c,l,h,new Mt)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,a,c,l,h,new Mt)),o&&(u.normal=Mi.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};Mi.getNormal(Ao,Eo,Co,p.normal),u.face=p,u.barycoord=h}return u}var ri=class extends an{constructor(t=null,e=1,i=1,s,r,o,a,c,l=We,u=We,h,p){super(null,o,a,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new ee,ou=new ee,Lo=[],au=new sn,em=new ee,tr=new Te,er=new Xe,oi=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),au.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),er.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),ou.multiplyMatrices(i,Ms),tr.matrixWorld=ou,tr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let c=Lo[o];c.instanceId=r,c.object=this,e.push(c)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Pi,An));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new Xe,nm=new Mt(.5,.5),Do=new B,ln=class{constructor(t=new gn,e=new gn,i=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Tn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],f=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,f-u,d-g,S-y).normalize(),s[1].setComponents(l+o,f+u,d+g,S+y).normalize(),s[2].setComponents(l+a,f+h,d+v,S+b).normalize(),s[3].setComponents(l-a,f-h,d-v,S-b).normalize(),i)s[4].setComponents(c,p,m,_).normalize(),s[5].setComponents(l-c,f-p,d-m,S-_).normalize();else if(s[4].setComponents(l-c,f-p,d-m,S-_).normalize(),e===Tn)s[5].setComponents(l+c,f+p,d+m,S+_).normalize();else if(e===Es)s[5].setComponents(c,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=nm.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lu=new ee,ea=class n{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ln),i[s].setFromProjectionMatrix(lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ln),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fn=class extends Wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new B,ia=new B,cu=new ee,nr=new Xi,No=new Xe,cc=new B,hu=new B,sa=class extends Fe{constructor(t=new de,e=new Fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new Qt(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;cu.copy(s).invert(),nr.copy(t.ray).applyMatrix4(cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let d=u.getX(v),y=u.getX(v+1),b=Uo(this,t,nr,c,d,y,v);b&&e.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),d=Uo(this,t,nr,c,v,m,g-1);d&&e.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let d=Uo(this,t,nr,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){let v=Uo(this,t,nr,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,cc,hu)>i)return;cc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cc);if(!(l<t.near||l>t.far))return{distance:l,point:hu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var uu=new B,fu=new B,Xn=class extends sa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)uu.fromBufferAttribute(e,s),fu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uu.distanceTo(fu);t.setAttribute("lineDistance",new Qt(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends an{constructor(t=[],e=ts,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ai=class extends an{constructor(t,e,i=Bn,s,r,o,a=We,c=We,l,u=si,h=1){if(u!==si&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:h};super(p,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ai{constructor(t,e=Bn,i=ts,s,r,o=We,a=We,c,l=si){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ls=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function g(v,m,d,y,b,_,S,T,x,M,E){let w=_/x,A=S/M,P=_/2,I=S/2,C=T/2,D=x+1,V=M+1,U=0,Z=0,O=new B;for(let Y=0;Y<V;Y++){let q=Y*A-I;for(let G=0;G<D;G++){let k=G*w-P;O[v]=k*y,O[m]=q*b,O[d]=C,l.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[d]=T>0?1:-1,u.push(O.x,O.y,O.z),h.push(G/x),h.push(1-Y/M),U+=1}}for(let Y=0;Y<M;Y++)for(let q=0;q<x;q++){let G=p+q+D*Y,k=p+q+D*(Y+1),N=p+(q+1)+D*(Y+1),K=p+(q+1)+D*Y;c.push(G,k,K),c.push(k,N,K),Z+=6}a.addGroup(f,Z,E),f+=Z,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var br=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,u=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){let f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ra=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new B,_=new B,S=new B;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],_),f(e[T+2],S),c(b,_,S,y)}function c(y,b,_,S){let T=S+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let E=y.clone().lerp(_,M/T),w=b.clone().lerp(_,M/T),A=T-M;for(let P=0;P<=A;P++)P===0&&M===T?x[M][P]=E:x[M][P]=E.clone().lerp(w,P/A)}for(let M=0;M<T;M++)for(let E=0;E<2*(T-M)-1;E++){let w=Math.floor(E/2);E%2===0?(p(x[M][w+1]),p(x[M+1][w]),p(x[M][w])):(p(x[M][w+1]),p(x[M+1][w+1]),p(x[M+1][w]))}}function l(y){let b=new B;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let y=new B;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,S=d(y)/Math.PI+.5;o.push(_,1-S)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],S=o[y+4],T=Math.max(b,_,S),x=Math.min(b,_,S);T>.9&&x<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let y=new B,b=new B,_=new B,S=new B,T=new Mt,x=new Mt,M=new Mt;for(let E=0,w=0;E<r.length;E+=9,w+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),T.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),S.copy(y).add(b).add(_).divideScalar(3);let A=m(S);v(T,w+0,y,A),v(x,w+2,b,A),v(M,w+4,_,A)}}function v(y,b,_,S){S<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,c=new ee;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends _n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Ds{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var du=new B,pu=new B,hc=new $c,uc=new $c,fc=new $c,aa=class extends _n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),l=pu);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),hc.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,v,m),uc.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,v,m),fc.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),uc.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),fc.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return i.set(hc.calc(c),uc.calc(c),fc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function im(n,t){let e=1-n;return e*e*t}function sm(n,t){return 2*(1-n)*n*t}function rm(n,t){return n*n*t}function ar(n,t,e,i){return im(n,t)+sm(n,e)+rm(n,i)}function om(n,t){let e=1-n;return e*e*e*t}function am(n,t){let e=1-n;return 3*e*e*n*t}function lm(n,t){return 3*(1-n)*n*n*t}function cm(n,t){return n*n*n*t}function lr(n,t,e,i,s){return om(n,t)+am(n,e)+lm(n,i)+cm(n,s)}var Sr=class extends _n{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends _n{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends _n{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends _n{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qi=class extends _n{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends _n{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(mu(a,c.x,l.x,u.x,h.x),mu(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:aa,CubicBezierCurve:Sr,CubicBezierCurve3:la,EllipseCurve:Ds,LineCurve:wr,LineCurve3:ca,QuadraticBezierCurve:qi,QuadraticBezierCurve3:ha,SplineCurve:Tr}),ua=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ar=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new qi(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Sr(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Tr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Ds(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yi=class extends Ar{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ar().fromJSON(s))}return this}};function hm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=uf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=mm(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let u=a,h=c;for(let p=e;p<s;p+=e){let f=n[p],g=n[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Er(r,o,e,a,c,l,0),o}function uf(n,t,e,i,s){let r;if(s===Am(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=gu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=gu(o/i|0,n[o],n[o+1],r);return r&&Ns(r,r.next)&&(Rr(r),r=r.next),r}function Zi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Er(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?fm(n,i,s,r):um(n)){t.push(c.i,n.i,l.i),Rr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=dm(Zi(n),t),Er(n,t,e,i,s,r,2)):o===2&&pm(n,t,e,i,s,r):Er(Zi(n),t,e,i,s,r,1);break}}}function um(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),p=Math.max(s,r,o),f=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&ir(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,p=o.y,f=Math.min(a,c,l),g=Math.min(u,h,p),v=Math.max(a,c,l),m=Math.max(u,h,p),d=yc(f,g,t,e,i),y=yc(v,m,t,e,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=d&&_&&_.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ir(a,u,c,h,l,p,b.x,b.y)&&Ee(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ir(a,u,c,h,l,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=d;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ir(a,u,c,h,l,p,b.x,b.y)&&Ee(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ir(a,u,c,h,l,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ns(i,s)&&df(i,e,e.next,s)&&Cr(i,s)&&Cr(s,i)&&(t.push(i.i,e.i,s.i),Rr(e),Rr(e.next),e=n=s),e=e.next}while(e!==n);return Zi(e)}function pm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sm(o,a)){let c=pf(o,a);o=Zi(o,o.next),c=Zi(c,c.next),Er(o,t,e,i,s,r,0),Er(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=uf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(bm(l))}s.sort(gm);for(let r=0;r<s.length;r++)e=xm(s[r],e);return e}function gm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xm(n,t){let e=_m(n,t);if(!e)return t;let i=pf(e,n);return Zi(i,i.next),Zi(e,e.next)}function _m(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ns(n,e))return e;do{if(Ns(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ff(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Cr(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&ym(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function ym(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function vm(n,t,e,i){let s=n;do s.z===0&&(s.z=yc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function yc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ff(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ir(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ff(n,t,e,i,s,r,o,a)}function Sm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wm(n,t)&&(Cr(n,t)&&Cr(t,n)&&Tm(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Ns(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ns(n,t){return n.x===t.x&&n.y===t.y}function df(n,t,e,i){let s=Oo(Ee(n,t,e)),r=Oo(Ee(n,t,i)),o=Oo(Ee(e,i,n)),a=Oo(Ee(e,i,t));return!!(s!==r&&o!==a||s===0&&Fo(n,e,t)||r===0&&Fo(n,i,t)||o===0&&Fo(e,n,i)||a===0&&Fo(e,t,i))}function Fo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oo(n){return n>0?1:n<0?-1:0}function wm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Cr(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function Tm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pf(n,t){let e=vc(n.i,n.x,n.y),i=vc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gu(n,t,e,i){let s=vc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mc=class{static triangulate(t,e,i=2){return hm(t,e,i)}},Hi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];xu(t),_u(i,t);let o=t.length;e.forEach(xu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_u(i,e[c]);let a=Mc.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function xu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _u(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pr=class n extends de{constructor(t=new Yi([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Em,b,_=!1,S,T,x,M;if(d){b=d.getSpacedPoints(u),_=!0,p=!1;let X=d.isCatmullRomCurve3?d.closed:!1;S=d.computeFrenetFrames(u,X),T=new B,x=new B,M=new B}p||(m=0,f=0,g=0,v=0);let E=a.extractPoints(l),w=E.shape,A=E.holes;if(!Hi.isClockWise(w)){w=w.reverse();for(let X=0,$=A.length;X<$;X++){let pt=A[X];Hi.isClockWise(pt)&&(A[X]=pt.reverse())}}function I(X){let pt=10000000000000001e-36,rt=X[0];for(let ut=1;ut<=X.length;ut++){let Ut=ut%X.length,Lt=X[Ut],Rt=Lt.x-rt.x,Dt=Lt.y-rt.y,Wt=Rt*Rt+Dt*Dt,H=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(rt.x),Math.abs(rt.y)),ce=pt*H*H;if(Wt<=ce){X.splice(Ut,1),ut--;continue}rt=Lt}}I(w),A.forEach(I);let C=A.length,D=w;for(let X=0;X<C;X++){let $=A[X];w=w.concat($)}function V(X,$,pt){return $||te("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,pt)}let U=w.length;function Z(X,$,pt){let rt,ut,Ut,Lt=X.x-$.x,Rt=X.y-$.y,Dt=pt.x-X.x,Wt=pt.y-X.y,H=Lt*Lt+Rt*Rt,ce=Lt*Wt-Rt*Dt;if(Math.abs(ce)>Number.EPSILON){let wt=Math.sqrt(H),Kt=Math.sqrt(Dt*Dt+Wt*Wt),St=$.x-Rt/wt,me=$.y+Lt/wt,Vt=pt.x-Wt/Kt,Xt=pt.y+Dt/Kt,F=((Vt-St)*Wt-(Xt-me)*Dt)/(Lt*Wt-Rt*Dt);rt=St+Lt*F-X.x,ut=me+Rt*F-X.y;let R=rt*rt+ut*ut;if(R<=2)return new Mt(rt,ut);Ut=Math.sqrt(R/2)}else{let wt=!1;Lt>Number.EPSILON?Dt>Number.EPSILON&&(wt=!0):Lt<-Number.EPSILON?Dt<-Number.EPSILON&&(wt=!0):Math.sign(Rt)===Math.sign(Wt)&&(wt=!0),wt?(rt=-Rt,ut=Lt,Ut=Math.sqrt(H)):(rt=Lt,ut=Rt,Ut=Math.sqrt(H/2))}return new Mt(rt/Ut,ut/Ut)}let O=[];for(let X=0,$=D.length,pt=$-1,rt=X+1;X<$;X++,pt++,rt++)pt===$&&(pt=0),rt===$&&(rt=0),O[X]=Z(D[X],D[pt],D[rt]);let Y=[],q,G=O.concat();for(let X=0,$=C;X<$;X++){let pt=A[X];q=[];for(let rt=0,ut=pt.length,Ut=ut-1,Lt=rt+1;rt<ut;rt++,Ut++,Lt++)Ut===ut&&(Ut=0),Lt===ut&&(Lt=0),q[rt]=Z(pt[rt],pt[Ut],pt[Lt]);Y.push(q),G=G.concat(q)}let k;if(m===0)k=Hi.triangulateShape(D,A);else{let X=[],$=[];for(let pt=0;pt<m;pt++){let rt=pt/m,ut=f*Math.cos(rt*Math.PI/2),Ut=g*Math.sin(rt*Math.PI/2)+v;for(let Lt=0,Rt=D.length;Lt<Rt;Lt++){let Dt=V(D[Lt],O[Lt],Ut);lt(Dt.x,Dt.y,-ut),rt===0&&X.push(Dt)}for(let Lt=0,Rt=C;Lt<Rt;Lt++){let Dt=A[Lt];q=Y[Lt];let Wt=[];for(let H=0,ce=Dt.length;H<ce;H++){let wt=V(Dt[H],q[H],Ut);lt(wt.x,wt.y,-ut),rt===0&&Wt.push(wt)}rt===0&&$.push(Wt)}}k=Hi.triangulateShape(X,$)}let N=k.length,K=g+v;for(let X=0;X<U;X++){let $=p?V(w[X],G[X],K):w[X];_?(x.copy(S.normals[0]).multiplyScalar($.x),T.copy(S.binormals[0]).multiplyScalar($.y),M.copy(b[0]).add(x).add(T),lt(M.x,M.y,M.z)):lt($.x,$.y,0)}for(let X=1;X<=u;X++)for(let $=0;$<U;$++){let pt=p?V(w[$],G[$],K):w[$];_?(x.copy(S.normals[X]).multiplyScalar(pt.x),T.copy(S.binormals[X]).multiplyScalar(pt.y),M.copy(b[X]).add(x).add(T),lt(M.x,M.y,M.z)):lt(pt.x,pt.y,h/u*X)}for(let X=m-1;X>=0;X--){let $=X/m,pt=f*Math.cos($*Math.PI/2),rt=g*Math.sin($*Math.PI/2)+v;for(let ut=0,Ut=D.length;ut<Ut;ut++){let Lt=V(D[ut],O[ut],rt);lt(Lt.x,Lt.y,h+pt)}for(let ut=0,Ut=A.length;ut<Ut;ut++){let Lt=A[ut];q=Y[ut];for(let Rt=0,Dt=Lt.length;Rt<Dt;Rt++){let Wt=V(Lt[Rt],q[Rt],rt);_?lt(Wt.x,Wt.y+b[u-1].y,b[u-1].x+pt):lt(Wt.x,Wt.y,h+pt)}}}j(),et();function j(){let X=s.length/3;if(p){let $=0,pt=U*$;for(let rt=0;rt<N;rt++){let ut=k[rt];Ct(ut[2]+pt,ut[1]+pt,ut[0]+pt)}$=u+m*2,pt=U*$;for(let rt=0;rt<N;rt++){let ut=k[rt];Ct(ut[0]+pt,ut[1]+pt,ut[2]+pt)}}else{for(let $=0;$<N;$++){let pt=k[$];Ct(pt[2],pt[1],pt[0])}for(let $=0;$<N;$++){let pt=k[$];Ct(pt[0]+U*u,pt[1]+U*u,pt[2]+U*u)}}i.addGroup(X,s.length/3-X,0)}function et(){let X=s.length/3,$=0;Q(D,$),$+=D.length;for(let pt=0,rt=A.length;pt<rt;pt++){let ut=A[pt];Q(ut,$),$+=ut.length}i.addGroup(X,s.length/3-X,1)}function Q(X,$){let pt=X.length;for(;--pt>=0;){let rt=pt,ut=pt-1;ut<0&&(ut=X.length-1);for(let Ut=0,Lt=u+m*2;Ut<Lt;Ut++){let Rt=U*Ut,Dt=U*(Ut+1),Wt=$+rt+Rt,H=$+ut+Rt,ce=$+ut+Dt,wt=$+rt+Dt;at(Wt,H,ce,wt)}}}function lt(X,$,pt){c.push(X),c.push($),c.push(pt)}function Ct(X,$,pt){st(X),st($),st(pt);let rt=s.length/3,ut=y.generateTopUV(i,s,rt-3,rt-2,rt-1);ft(ut[0]),ft(ut[1]),ft(ut[2])}function at(X,$,pt,rt){st(X),st($),st(rt),st($),st(pt),st(rt);let ut=s.length/3,Ut=y.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);ft(Ut[0]),ft(Ut[1]),ft(Ut[3]),ft(Ut[1]),ft(Ut[2]),ft(Ut[3])}function st(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function ft(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new n(i,t.options)}},Em={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-h),new Mt(p,1-g),new Mt(v,1-d)]:[new Mt(a,1-c),new Mt(u,1-h),new Mt(f,1-g),new Mt(m,1-d)]}};function Cm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ir=class n extends ra{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var On=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,p=e/c,f=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let y=d*p-o;for(let b=0;b<l;b++){let _=b*h-r;g.push(_,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let b=y+l*d,_=y+l*(d+1),S=y+1+l*(d+1),T=y+1+l*d;f.push(b,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Lr=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,p=(e-t)/s,f=new B,g=new Mt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;f.x=h*Math.cos(d),f.y=h*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=p}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let y=d+m,b=y,_=y+i+1,S=y+i+2,T=y+1;a.push(b,_,T),a.push(_,S,T)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Us=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,p=new B,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let y=[],b=d/i,_=o+b*a,S=t*Math.cos(_),T=Math.sqrt(t*t-S*S),x=0;d===0&&o===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let E=M/e,w=s+E*r;h.x=-T*Math.cos(w),h.y=S,h.z=T*Math.sin(w),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(E+x,1-b),y.push(l++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let b=u[d][y+1],_=u[d][y],S=u[d+1][y],T=u[d+1][y+1];(d!==0||o>0)&&f.push(b,_,T),(d!==i-1||c<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],p=new B,f=new B,g=new B;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let d=0;d<=s;d++){let y=d/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),g.subVectors(f,p).normalize(),u.push(g.x,g.y,g.z),h.push(d/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let d=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,_=(s+1)*v+m;c.push(d,y,_),c.push(y,b,_)}this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(yu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=is(n[e]);for(let s in i)t[s]=i[s]}return t}function yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var mf={clone:is,merge:Qe},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nr=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ji=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Bo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Si=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Si{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gc:r=t,a=2*e-i;break;case xc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gc:o=t,c=2*i-e;break;case xc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let S=0;S!==a;++S)r[S]=d*o[u+S]+y*o[l+S]+b*o[c+S]+_*o[h+S];return r}},ga=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},xa=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends Si{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*g;return r}let p=a*2,f=t-1;for(let g=0;g!==a;++g){let v=o[l+g],m=o[c+g],d=f*p+g*2,y=h[d],b=h[d+1],_=t*p+g*2,S=u[_],T=u[_+1],x=Dm(i,e,y,S,s);r[g]=gf(x,v,b,T,m)}return r}};function gf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Lm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Dm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=gf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Lm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Bo(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Bo(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Bo(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){te("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,p=h-i,f=h+i;for(let g=0;g!==i;++g){let v=e[h+g];if(v!==e[p+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=$o;var wi=class extends yn{constructor(t,e,i){super(t,e,i)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=cr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};ya.prototype.ValueTypeName="color";var va=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};va.prototype.ValueTypeName="number";var Ma=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ur=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends yn{constructor(t,e,i){super(t,e,i)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=cr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};ba.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Sa,wa=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Or=class extends Fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dc=new ee,bu=new B,Su=new B,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ln,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new B,zo=new Ye,Vn=new B,Br=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,zo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,zo,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ko,zo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,zo,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new B,wu=new Mt,Tu=new Mt,He=class extends Br{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Tu),e.subVectors(Tu,wu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ai=class extends Br{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bc=class extends Ta{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ki=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,ws=1,Fs=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Ss,ws,t,e);s.layers=this.layers,this.add(s);let r=new He(Ss,ws,t,e);r.layers=this.layers,this.add(r);let o=new He(Ss,ws,t,e);o.layers=this.layers,this.add(o);let a=new He(Ss,ws,t,e);a.layers=this.layers,this.add(a);let c=new He(Ss,ws,t,e);c.layers=this.layers,this.add(c);let l=new He(Ss,ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Aa=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qc="\\[\\]\\.:\\/",Nm=new RegExp("["+Qc+"]","g"),th="[^"+Qc+"]",Um="[^"+Qc.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",th),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),zm=new RegExp("^"+Fm+Om+Bm+km+"$"),Vm=["material","materials","bones","map"],Sc=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Sc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var Os=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var zr=class extends Xn{constructor(t=10,e=10,i=4473924,s=8947848){i=new It(i),s=new It(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let p=0,f=0,g=-a;p<=e;p++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=p===r?i:s;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let u=new de;u.setAttribute("position",new Qt(c,3)),u.setAttribute("color",new Qt(l,3));let h=new Fn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Vr=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function eh(n,t,e,i){let s=Gm(i);switch(e){case Vc:return n*t;case Pi:return n*t/s.components*s.byteLength;case Fa:return n*t/s.components*s.byteLength;case Ii:return n*t*2/s.components*s.byteLength;case Oa:return n*t*2/s.components*s.byteLength;case Gc:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Ba:return n*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(n,16)*Math.max(t,8)/4;case ka:case Va:return Math.max(n,8)*Math.max(t,8)/2;case Ha:case Wa:case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case Jr:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kr:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(n){switch(n){case cn:case Oc:return{byteLength:1,components:1};case Vs:case Bc:case kn:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case Bn:case Da:case An:return{byteLength:4,components:1};case kc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wm(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){let g=h[p],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,G0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:$m,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:y0,colorspace_fragment:v0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:z0,lights_physical_fragment:V0,lights_physical_pars_fragment:G0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:$0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:vg,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Eg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Rg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:$g,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:yx,shadow_vert:vx,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Sx},Gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Zn={basic:{uniforms:Qe([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Qe([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Qe([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Qe([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Qe([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Qe([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Qe([Gt.points,Gt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Qe([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Qe([Gt.common,Gt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Qe([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Qe([Gt.sprite,Gt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Qe([Gt.common,Gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Qe([Gt.lights,Gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Zn.physical={uniforms:Qe([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ml={r:0,b:0,g:0},wx=new ee,zf=new ne;zf.set(-1,0,0,0,1,0,0,0,1);function Tx(n,t,e,i,s,r){let o=new It(0),a=s===!0?0:1,c,l,u=null,h=0,p=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function g(y){let b=!1,_=f(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,b){let _=f(b);_&&_.isCubeTexture?(l===void 0&&(l=new Te(new Ls(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:is(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zf),l.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,(u!==_||h!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Te(new On(2,2),new Le({name:"BackgroundMaterial",uniforms:is(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB(ml,jc(n)),e.buffers.color.setClear(ml.r,ml.g,ml.b,b,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:d}}function Ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(A,P,I,C,D){let V=!1,U=h(A,C,I,P);r!==U&&(r=U,l(r.object)),V=f(A,C,I,D),V&&g(A,C,I,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(A,P,I,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,P,I,C){let D=C.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let U=A.isInstancedMesh===!0?A.id:0,Z=V[U];Z===void 0&&(Z={},V[U]=Z);let O=Z[I.id];O===void 0&&(O={},Z[I.id]=O);let Y=O[D];return Y===void 0&&(Y=p(c()),O[D]=Y),Y}function p(A){let P=[],I=[],C=[];for(let D=0;D<e;D++)P[D]=0,I[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,P,I,C){let D=r.attributes,V=P.attributes,U=0,Z=I.getAttributes();for(let O in Z)if(Z[O].location>=0){let q=D[O],G=V[O];if(G===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),q===void 0||q.attribute!==G||G&&q.data!==G.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function g(A,P,I,C){let D={},V=P.attributes,U=0,Z=I.getAttributes();for(let O in Z)if(Z[O].location>=0){let q=V[O];q===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let G={};G.attribute=q,q&&q.data&&(G.data=q.data),D[O]=G,U++}r.attributes=D,r.attributesNum=U,r.index=C}function v(){let A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function m(A){d(A,0)}function d(A,P){let I=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;I[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),D[A]!==P&&(n.vertexAttribDivisor(A,P),D[A]=P)}function y(){let A=r.newAttributes,P=r.enabledAttributes;for(let I=0,C=P.length;I<C;I++)P[I]!==A[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function b(A,P,I,C,D,V,U){U===!0?n.vertexAttribIPointer(A,P,I,D,V):n.vertexAttribPointer(A,P,I,C,D,V)}function _(A,P,I,C){v();let D=C.attributes,V=I.getAttributes(),U=P.defaultAttributeValues;for(let Z in V){let O=V[Z];if(O.location>=0){let Y=D[Z];if(Y===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let q=Y.normalized,G=Y.itemSize,k=t.get(Y);if(k===void 0)continue;let N=k.buffer,K=k.type,j=k.bytesPerElement,et=K===n.INT||K===n.UNSIGNED_INT||Y.gpuType===Da;if(Y.isInterleavedBufferAttribute){let Q=Y.data,lt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ct=Y.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)d(O.location+at,Q.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<O.locationSize;at++)m(O.location+at);n.bindBuffer(n.ARRAY_BUFFER,N);for(let at=0;at<O.locationSize;at++)b(O.location+at,G/O.locationSize,K,q,lt*j,(Ct+G/O.locationSize*at)*j,et)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q,Y.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);n.bindBuffer(n.ARRAY_BUFFER,N);for(let Q=0;Q<O.locationSize;Q++)b(O.location+Q,G/O.locationSize,K,q,G*j,G/O.locationSize*Q*j,et)}}else if(U!==void 0){let q=U[Z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}y()}function S(){E();for(let A in i){let P=i[A];for(let I in P){let C=P[I];for(let D in C){let V=C[D];for(let U in V)u(V[U].object),delete V[U];delete C[D]}}delete i[A]}}function T(A){if(i[A.id]===void 0)return;let P=i[A.id];for(let I in P){let C=P[I];for(let D in C){let V=C[D];for(let U in V)u(V[U].object),delete V[U];delete C[D]}}delete i[A.id]}function x(A){for(let P in i){let I=i[P];for(let C in I){let D=I[C];if(D[A.id]===void 0)continue;let V=D[A.id];for(let U in V)u(V[U].object),delete V[U];delete D[A.id]}}}function M(A){for(let P in i){let I=i[P],C=A.isInstancedMesh===!0?A.id:0,D=I[C];if(D!==void 0){for(let V in D){let U=D[V];for(let Z in U)u(U[Z].object),delete U[Z];delete D[V]}delete I[C],Object.keys(I).length===0&&delete i[P]}}}function E(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ex(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let p=0;for(let f=0;f<u;f++)p+=l[f];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==cn&&x!==An&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(jt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:T}}function Rx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new gn,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||i!==0||s;return s=p,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:i,b=y*4,_=d.clippingState||null;c.value=_,_=u(g,p,b,f);for(let S=0;S!==b;++S)_[S]=e[S];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,p,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=f+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(h[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var to=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ji});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=Ue),new Fs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_f=256,Px=3,Ix=20,Vf=256,Gf=16,Lx=3,Dx=new B,Nx=new It,xl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Te(new Ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,p=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Nx));let m=new Fs(i,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=f,c.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,Jc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===zs?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yf(t,!1,!1),i=Math.log2(t)-Px;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Lx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function yf(n,t,e){return new to(n,{minFilter:vn,generateMipmaps:t,type:kn,colorSpace:hr,depthBuffer:e})}function eo(n,t,e){return new Le({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:rn,blending:ji,depthTest:!1,depthWrite:!1})}function Ux(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function Fx(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function Ox(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ix}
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
	`)}function vf(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Pa||f===Ia)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new to(g.height);return v.fromEquirectangularTexture(n,p),t.set(p,v),p.addEventListener("dispose",l),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===Pa||f===Ia,v=f===ts||f===zs;if(g||v){let m=e.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new xl(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return g&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new xl(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,f){return f===Pa?p.mapping=ts:f===Ia&&(p.mapping=zs),p}function c(p){let f=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&f++;return f===g}function l(p){let f=p.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(p){let f=p.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function kx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&sr("WebGLRenderer: "+i+" extension not supported."),s}}}function zx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?_r:xr,_=new b(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){let x=v.array;d=v.version;for(let M=0,E=0;M<y;M+=3){let w=x[M+0],A=x[M+1],P=x[M+2];S[E++]=w,S[E++]=A,S[E++]=A,S[E++]=P,S[E++]=P,S[E++]=w}}else{d=m.version;for(let x=0,M=0;x<y;x+=3){let E=x+0,w=x+1,A=x+2;S[M++]=E,S[M++]=w,S[M++]=w,S[M++]=A,S[M++]=A,S[M++]=E}}_.version=d;let T=r.get(g);T&&t.remove(T),r.set(g,_)}function p(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:p,dispose:f}}function Vx(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*o),e.update(p,i,1)}function l(h,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,h*o,f),e.update(p,i,f))}function u(h,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=p[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Gx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hx(n,t,e){let i=new WeakMap,s=new be;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let E=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*S*4*h),x=new dr(T,_,S,h);x.type=An,x.needsUpdate=!0;let M=b*4;for(let w=0;w<h;w++){let A=m[w],P=d[w],I=y[w],C=_*S*4*w;for(let D=0;D<A.count;D++){let V=D*M;f===!0&&(s.fromBufferAttribute(A,D),T[C+V+0]=s.x,T[C+V+1]=s.y,T[C+V+2]=s.z,T[C+V+3]=0),g===!0&&(s.fromBufferAttribute(P,D),T[C+V+4]=s.x,T[C+V+5]=s.y,T[C+V+6]=s.z,T[C+V+7]=0),v===!0&&(s.fromBufferAttribute(I,D),T[C+V+8]=s.x,T[C+V+9]=s.y,T[C+V+10]=s.z,T[C+V+11]=I.itemSize===4?s.w:1)}}p={count:h,texture:x,size:new Mt(_,S)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Wx(n,t,e,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,p=t.get(l,h);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Xx={[Rc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function qx(n,t,e,i,s,r){let o=new nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new de;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Te(u,h),f=new Ai(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,y=null,b=[],_=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),c!==null&&c.setSize(S,T);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(S,T)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let T=o.width,x=o.height;b.length>0&&a===null&&(a=new nn(T,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(T,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new ai(T,x),r===!0&&(l.format=li,l.type=es)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<b.length;E++){let w=b[E];w.setSize&&w.setSize(T,x),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(S,T){if(m||S.toneMapping===qn&&b.length===0)return!1;if(y=T,T!==null){let x=T.width,M=T.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return _===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=qn,!0},this.hasRenderPass=function(){return _},this.end=function(S,T){S.toneMapping=d,m=!0;let x=o,M=a;for(let E=0;E<b.length;E++){let w=b[E];w.enabled!==!1&&(w.render(S,M,x,T),w.needsSwap!==!1&&(x=M,M=M===a?c:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,h.defines={},fe.getTransfer(g)===_e&&(h.defines.SRGB_TRANSFER="");let E=Xx[v];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Hf=new an,Wf=new ai(1,1),Xf=new vr(1),qf=new dr,Yf=new ta,Zf=new yr,bf=[],Sf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yl(n,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function $x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Af.set(i),n.uniformMatrix2fv(this.addr,!1,Af),Be(e,i)}}function jx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Tf.set(i),n.uniformMatrix3fv(this.addr,!1,Tf),Be(e,i)}}function Qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;wf.set(i),n.uniformMatrix4fv(this.addr,!1,wf),Be(e,i)}}function t1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function i1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function s1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function vl(n){return n.version===0&&(n.compareFunction=Xc,n.needsUpdate=!0),n}function l1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vl(Wf):r=Hf,e.setTexture2D(t||r,s)}function c1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yf,s)}function h1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vl(Xf):r=Zf,e.setTextureCube(t||r,s)}function u1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qf,s)}function f1(n){switch(n){case 5126:return Yx;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(n,t){n.uniform1fv(this.addr,t)}function p1(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function m1(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function g1(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function x1(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _1(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y1(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v1(n,t){n.uniform1iv(this.addr,t)}function M1(n,t){n.uniform2iv(this.addr,t)}function b1(n,t){n.uniform3iv(this.addr,t)}function S1(n,t){n.uniform4iv(this.addr,t)}function w1(n,t){n.uniform1uiv(this.addr,t)}function T1(n,t){n.uniform2uiv(this.addr,t)}function A1(n,t){n.uniform3uiv(this.addr,t)}function E1(n,t){n.uniform4uiv(this.addr,t)}function C1(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vl(Wf):o=Hf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function R1(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yf,r[o])}function P1(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vl(Xf):o=Zf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I1(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qf,r[o])}function L1(n){switch(n){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return M1;case 35668:case 35672:return b1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=f1(e.type)}},rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Ef(n,t){n.seq.push(t),n.map[t.id]=t}function D1(n,t,e){let i=n.name,s=i.length;for(nh.lastIndex=0;;){let r=nh.exec(i),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ef(e,l===void 0?new sh(a,n,t):new rh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new oh(a),Ef(e,h)),e=h}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);D1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var N1=37297,U1=0;function F1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rf=new ne;function O1(n){fe._getMatrix(Rf,fe.workingColorSpace,n);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case ur:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F1(n.getShaderSource(t),a)}else return r}function B1(n,t){let e=O1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[Rc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[Lc]:"ACESFilmic",[Nc]:"AgX",[Uc]:"Neutral",[Dc]:"Custom"};function z1(n,t){let e=k1[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new B;function V1(){fe.getLuminanceCoefficients(gl);let n=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function H1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qr(n){return n!==""}function If(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(n){return n.replace(X1,q1)}function q1(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(n){return n.replace(Y1,Z1)}function Z1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var J1={[$i]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function K1(n){return J1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[zs]:"ENVMAP_MODE_REFRACTION"};function j1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function t_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[n.combine]||"ENVMAP_BLENDING_NONE"}function e_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=K1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=j1(e),h=t_(e),p=G1(e),f=H1(r),g=s.createProgram(),v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(v=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?oe.tonemapping_pars_fragment:"",e.toneMapping!==qn?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=ah(o),o=If(o,e),o=Lf(o,e),a=ah(a),a=If(a,e),a=Lf(a,e),o=Df(o),a=Df(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+v+o,b=d+m+a,_=Cf(s,s.VERTEX_SHADER,y),S=Cf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(w){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(S)||"",C=A.trim(),D=P.trim(),V=I.trim(),U=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,S);else{let O=Pf(s,_,"vertex"),Y=Pf(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+O+`
`+Y)}else C!==""?jt("WebGLProgram: Program Info Log:",C):(D===""||V==="")&&(Z=!1);Z&&(w.diagnostics={runnable:U,programLog:C,vertexShader:{log:D,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new Gs(s,g),M=W1(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,N1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var n_=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(n){return n===Ii||n===Jr||n===Kr}function s_(n,t,e,i,s,r){let o=new pr,a=new lh,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,E,w,A,P){let I=w.fog,C=A.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||D,V),Z=p[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=Y!==void 0?Y.length:0,G=0;C.morphAttributes.position!==void 0&&(G=1),C.morphAttributes.normal!==void 0&&(G=2),C.morphAttributes.color!==void 0&&(G=3);let k,N,K,j;if(Z){let At=Zn[Z];k=At.vertexShader,N=At.fragmentShader}else{k=x.vertexShader,N=x.fragmentShader;let At=a.getVertexShaderStage(x),kt=a.getFragmentShaderStage(x);a.update(x,At,kt),K=At.id,j=kt.id}let et=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),lt=A.isInstancedMesh===!0,Ct=A.isBatchedMesh===!0,at=!!x.map,st=!!x.matcap,ft=!!U,X=ft&&U.isPMREMTexture===!0,$=!!x.aoMap,pt=!!x.lightMap,rt=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Ut=!!x.displacementMap,Lt=!!x.emissiveMap,Rt=!!x.metalnessMap,Dt=!!x.roughnessMap,Wt=x.anisotropy>0,H=x.clearcoat>0,ce=x.diffuseRoughness>0,wt=x.dispersion>0,Kt=x.retroreflectivity>0,St=x.iridescence>0,me=x.sheen>0,Vt=x.transmission>0,Xt=Wt&&!!x.anisotropyMap,F=H&&!!x.clearcoatMap,R=H&&!!x.clearcoatNormalMap,tt=H&&!!x.clearcoatRoughnessMap,yt=ce&&!!x.diffuseRoughnessMap,_t=St&&!!x.iridescenceMap,bt=St&&!!x.iridescenceThicknessMap,Tt=me&&!!x.sheenColorMap,mt=me&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Pt=!!x.specularColorMap,W=!!x.specularIntensityMap,xt=Vt&&!!x.transmissionMap,dt=Vt&&!!x.thicknessMap,Et=!!x.gradientMap,z=!!x.alphaMap,ot=x.alphaTest>0,vt=!!x.alphaHash,Nt=!!x.extensions,ct=qn;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Ot=X?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:k,fragmentShader:N,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Ct,batchingColor:Ct&&A._colorsTexture!==null,instancing:lt,instancingColor:lt&&A.instanceColor!==null,instancingMorph:lt&&A.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:st,envMap:ft,envMapMode:ft&&U.mapping,envMapPMREM:X,envMapMaxLod:X?Ot.length-1:null,envMapSize:X?Ot[0].width:null,aoMap:$,lightMap:pt,bumpMap:rt,normalMap:ut,displacementMap:Ut,emissiveMap:Lt,normalMapObjectSpace:ut&&x.normalMapType===Ju,normalMapTangentSpace:ut&&x.normalMapType===$r,packedNormalMap:ut&&x.normalMapType===$r&&i_(x.normalMap.format),metalnessMap:Rt,roughnessMap:Dt,anisotropy:Wt,anisotropyMap:Xt,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:tt,diffuseRoughness:ce,diffuseRoughnessMap:yt,dispersion:wt,retroreflection:Kt,iridescence:St,iridescenceMap:_t,iridescenceThicknessMap:bt,sheen:me,sheenColorMap:Tt,sheenRoughnessMap:mt,specularMap:gt,specularColorMap:Pt,specularIntensityMap:W,transmission:Vt,transmissionMap:xt,thicknessMap:dt,gradientMap:Et,opaque:x.transparent===!1&&x.blending===ks&&x.alphaToCoverage===!1,alphaMap:z,alphaTest:ot,alphaHash:vt,combine:x.combine,mapUv:at&&f(x.map.channel),aoMapUv:$&&f(x.aoMap.channel),lightMapUv:pt&&f(x.lightMap.channel),bumpMapUv:rt&&f(x.bumpMap.channel),normalMapUv:ut&&f(x.normalMap.channel),displacementMapUv:Ut&&f(x.displacementMap.channel),emissiveMapUv:Lt&&f(x.emissiveMap.channel),metalnessMapUv:Rt&&f(x.metalnessMap.channel),roughnessMapUv:Dt&&f(x.roughnessMap.channel),anisotropyMapUv:Xt&&f(x.anisotropyMap.channel),clearcoatMapUv:F&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(x.sheenRoughnessMap.channel),specularMapUv:gt&&f(x.specularMap.channel),specularColorMapUv:Pt&&f(x.specularColorMap.channel),specularIntensityMapUv:W&&f(x.specularIntensityMap.channel),transmissionMapUv:xt&&f(x.transmissionMap.channel),thicknessMapUv:dt&&f(x.thicknessMap.channel),alphaMapUv:z&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ut||Wt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(at||z),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:G,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(M,x),d(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function d(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=p[x.type],E;if(M){let w=Zn[M];E=mf.clone(w.uniforms)}else E=x.uniforms;return E}function b(x,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new e_(n,M,x,s),l.push(E),u.set(M,E)),E}function _(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:T}}function r_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function o_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ff(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,v,m,d){let y=n[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},n[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=g,y.materialVariant=o(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=m,y.group=d),t++,y}function c(p,f,g,v,m,d,y){y.reversedDepth===!0&&(m=-m);let b=a(p,f,g,v,m,d);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(p,f,g,v,m,d){let y=a(p,f,g,v,m,d);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function u(p,f){e.length>1&&e.sort(p||o_),i.length>1&&i.sort(f||Uf),s.length>1&&s.sort(f||Uf)}function h(){for(let p=t,f=n.length;p<f;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function a_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ff,n.set(i,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function l_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new It};break;case"SpotLight":e={position:new B,direction:new B,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function c_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var h_=0;function u_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f_(n){let t=new l_,e=c_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new ee,o=new ee;function a(l){let u=0,h=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,y=0,b=0,_=0,S=0,T=0,x=0,M=0,E=0,w=0;l.sort(u_);for(let P=0,I=l.length;P<I;P++){let C=l[P],D=C.color,V=C.intensity,U=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ii?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*V,h+=D.g*V,p+=D.b*V;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],V);w++}else if(C.isSunLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=Z;let G=Y.getViewportCount();for(let k=0;k<G;k++)i.sunShadowMatrix[v+k]=Y.getMatrix(k),i.sunShadowCascade[v+k]=Y._cascadeData[k];v+=G,g++}i.sun[f]=O,f++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=C.shadow.matrix,S++}i.directional[m]=O,m++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(V),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[y]=O;let Y=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,Y.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[y]=Y.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=Z,x++}y++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(D).multiplyScalar(V),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[b]=O,b++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let Y=C.shadow,q=e.get(C);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=Z,i.pointShadowMatrix[d]=C.shadow.matrix,T++}i.point[d]=O,d++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(V),O.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=O,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==d||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==S||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=d,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,A.sunLength=f,A.directionalLength=m,A.pointLength=d,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=S,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=w,i.version=h_++)}function c(l,u){let h=0,p=0,f=0,g=0,v=0,m=0,d=u.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let _=l[y];if(_.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),h++}else if(_.isDirectionalLight){let S=i.directional[p];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),p++}else if(_.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),f++}else if(_.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:a,setupView:c,state:i}}function Of(n){let t=new f_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function d_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Of(n),t.set(s,[a])):r>=o.length?(a=new Of(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],x_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Bf=new ee,jr=new B,ih=new B;function __(n,t,e){let i=new ln,s=new Mt,r=new Mt,o=new be,a=new da,c=new pa,l={},u=e.maxTextureSize,h={[Ri]:rn,[rn]:Ri,[we]:we},p=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let d=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Cu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=d!==this.type;I&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=T.length;C<D;C++){let V=T[C],U=V.shadow;if(U===void 0){jt("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();s.multiply(Z),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Bs){if(V.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new nn(s.x,s.y,{format:Ii,type:kn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new ai(s.x,s.y,An),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We}else V.isPointLight?(U.map=new to(s.x),U.map.depthTexture=new vr(s.x,Bn)):(U.map=new nn(s.x,s.y),U.map.depthTexture=new ai(s.x,s.y,Bn)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=si,this.type===$i?(U.map.depthTexture.compareFunction=O?Wc:Hc,U.map.depthTexture.minFilter=Ue,U.map.depthTexture.magFilter=Ue):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,M);let q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let G=0;G<Y;G++){let k=U.getCamera(G);if(V.isPointLight){let N=U.camera,K=U.matrix,j=V.distance||N.far;j!==N.far&&(N.far=j,N.updateProjectionMatrix()),jr.setFromMatrixPosition(V.matrixWorld),N.position.copy(jr),ih.copy(N.position),ih.add(g_[G]),N.up.copy(x_[G]),N.lookAt(ih),N.updateMatrixWorld(),K.makeTranslation(-jr.x,-jr.y,-jr.z),Bf.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Bf,N.coordinateSystem,N.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,G),n.clear();else{G===0&&(n.setRenderTarget(U.map),n.clear());let N=U.getViewport(G);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),P.viewport(o)}i=U.getFrustum(G),_(x,M,k,V,q,this.type)}U.isPointLightShadow!==!0&&this.type===Bs&&y(U,M),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,A)};function y(T,x){let M=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(s.x,s.y,{format:Ii,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,M,p,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,M,f,v,null)}function b(T,x,M,E){let w=null,A=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)w=A;else if(w=M.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=w.uuid,I=x.uuid,C=l[P];C===void 0&&(C={},l[P]=C);let D=C[I];D===void 0&&(D=w.clone(),C[I]=D,x.addEventListener("dispose",S)),w=D}if(w.visible=x.visible,w.wireframe=x.wireframe,E===Bs?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=M}return w}function _(T,x,M,E,w,A){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Bs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let C=t.update(T),D=T.material;if(Array.isArray(D)){let V=C.groups;for(let U=0,Z=V.length;U<Z;U++){let O=V[U],Y=D[O.materialIndex];if(Y&&Y.visible){let q=b(T,Y,E,A);T.onBeforeShadow(n,T,x,M,C,q,O),n.renderBufferDirect(M,null,C,q,T,O),T.onAfterShadow(n,T,x,M,C,q,O)}}}else if(D.visible){let V=b(T,D,E,A);T.onBeforeShadow(n,T,x,M,C,V,null),n.renderBufferDirect(M,null,C,V,T,null),T.onAfterShadow(n,T,x,M,C,V,null)}}let I=T.children;for(let C=0,D=I.length;C<D;C++)_(I[C],x,M,E,w,A)}function S(T){T.target.removeEventListener("dispose",S);for(let M in l){let E=l[M],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function y_(n,t){function e(){let W=!1,xt=new be,dt=null,Et=new be(0,0,0,0);return{setMask:function(z){dt!==z&&!W&&(n.colorMask(z,z,z,z),dt=z)},setLocked:function(z){W=z},setClear:function(z,ot,vt,Nt,ct){ct===!0&&(z*=Nt,ot*=Nt,vt*=Nt),xt.set(z,ot,vt,Nt),Et.equals(xt)===!1&&(n.clearColor(z,ot,vt,Nt),Et.copy(xt))},reset:function(){W=!1,dt=null,Et.set(-1,0,0,0)}}}function i(){let W=!1,xt=!1,dt=null,Et=null,z=null;return{setReversed:function(ot){if(xt!==ot){let vt=t.get("EXT_clip_control");ot?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),xt=ot;let Nt=z;z=null,this.setClear(Nt)}},getReversed:function(){return xt},setTest:function(ot){ot?Q(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(ot){dt!==ot&&!W&&(n.depthMask(ot),dt=ot)},setFunc:function(ot){if(xt&&(ot=af[ot]),Et!==ot){switch(ot){case Ho:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case Xo:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=ot}},setLocked:function(ot){W=ot},setClear:function(ot){z!==ot&&(z=ot,xt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){W=!1,dt=null,Et=null,z=null,xt=!1}}}function s(){let W=!1,xt=null,dt=null,Et=null,z=null,ot=null,vt=null,Nt=null,ct=null;return{setTest:function(Ot){W||(Ot?Q(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ot){xt!==Ot&&!W&&(n.stencilMask(Ot),xt=Ot)},setFunc:function(Ot,zt,At){(dt!==Ot||Et!==zt||z!==At)&&(n.stencilFunc(Ot,zt,At),dt=Ot,Et=zt,z=At)},setOp:function(Ot,zt,At){(ot!==Ot||vt!==zt||Nt!==At)&&(n.stencilOp(Ot,zt,At),ot=Ot,vt=zt,Nt=At)},setLocked:function(Ot){W=Ot},setClear:function(Ot){ct!==Ot&&(n.clearStencil(Ot),ct=Ot)},reset:function(){W=!1,xt=null,dt=null,Et=null,z=null,ot=null,vt=null,Nt=null,ct=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,u={},h={},p={},f=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,_=null,S=null,T=null,x=null,M=new It(0,0,0),E=0,w=!1,A=null,P=null,I=null,C=null,D=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=Z>=2);let Y=null,q={},G=n.getParameter(n.SCISSOR_BOX),k=n.getParameter(n.VIEWPORT),N=new be().fromArray(G),K=new be().fromArray(k);function j(W,xt,dt,Et){let z=new Uint8Array(4),ot=n.createTexture();n.bindTexture(W,ot),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<dt;vt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,z):n.texImage2D(xt+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,z);return ot}let et={};et[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(As),rt(!1),ut(Tc),Q(n.CULL_FACE),$(ji);function Q(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function lt(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function Ct(W,xt){return p[W]!==xt?(n.bindFramebuffer(W,xt),p[W]=xt,W===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=xt),W===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function at(W,xt){let dt=g,Et=!1;if(W){dt=f.get(xt),dt===void 0&&(dt=[],f.set(xt,dt));let z=W.textures;if(dt.length!==z.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,vt=z.length;ot<vt;ot++)dt[ot]=n.COLOR_ATTACHMENT0+ot;dt.length=z.length,Et=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(dt)}function st(W){return v!==W?(n.useProgram(W),v=W,!0):!1}let ft={[Qi]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};ft[Iu]=n.MIN,ft[Lu]=n.MAX;let X={[Du]:n.ZERO,[Ca]:n.ONE,[Nu]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[zu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Hr]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[Ou]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Wu]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,xt,dt,Et,z,ot,vt,Nt,ct,Ot){if(W===ji){m===!0&&(lt(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),W!==Ea){if(W!==d||Ot!==w){if((y!==Qi||S!==Qi)&&(n.blendEquation(n.FUNC_ADD),y=Qi,S=Qi),Ot)switch(W){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",W);break}else switch(W){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",W);break}b=null,_=null,T=null,x=null,M.set(0,0,0),E=0,d=W,w=Ot}return}z=z||xt,ot=ot||dt,vt=vt||Et,(xt!==y||z!==S)&&(n.blendEquationSeparate(ft[xt],ft[z]),y=xt,S=z),(dt!==b||Et!==_||ot!==T||vt!==x)&&(n.blendFuncSeparate(X[dt],X[Et],X[ot],X[vt]),b=dt,_=Et,T=ot,x=vt),(Nt.equals(M)===!1||ct!==E)&&(n.blendColor(Nt.r,Nt.g,Nt.b,ct),M.copy(Nt),E=ct),d=W,w=!1}function pt(W,xt){W.side===we?lt(n.CULL_FACE):Q(n.CULL_FACE);let dt=W.side===rn;xt&&(dt=!dt),rt(dt),W.blending===ks&&W.transparent===!1?$(ji):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Et=W.stencilWrite;a.setTest(Et),Et&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Lt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(W){A!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),A=W)}function ut(W){W!==Au?(Q(n.CULL_FACE),W!==P&&(W===Tc?n.cullFace(n.BACK):W===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),P=W}function Ut(W){W!==I&&(U&&n.lineWidth(W),I=W)}function Lt(W,xt,dt){W?(Q(n.POLYGON_OFFSET_FILL),(C!==xt||D!==dt)&&(C=xt,D=dt,o.getReversed()&&(xt=-xt,dt=-dt),n.polygonOffset(xt,dt))):lt(n.POLYGON_OFFSET_FILL)}function Rt(W){W?Q(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Dt(W){W===void 0&&(W=n.TEXTURE0+V-1),Y!==W&&(n.activeTexture(W),Y=W)}function Wt(W,xt,dt){dt===void 0&&(Y===null?dt=n.TEXTURE0+V-1:dt=Y);let Et=q[dt];Et===void 0&&(Et={type:void 0,texture:void 0},q[dt]=Et),(Et.type!==W||Et.texture!==xt)&&(Y!==dt&&(n.activeTexture(dt),Y=dt),n.bindTexture(W,xt||et[W]),Et.type=W,Et.texture=xt)}function H(){let W=q[Y];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ce(){try{n.compressedTexImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function Kt(){try{n.texSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function St(){try{n.texSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function Xt(){try{n.texStorage2D(...arguments)}catch(W){te("WebGLState:",W)}}function F(){try{n.texStorage3D(...arguments)}catch(W){te("WebGLState:",W)}}function R(){try{n.texImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function tt(){try{n.texImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function yt(W){return h[W]!==void 0?h[W]:n.getParameter(W)}function _t(W,xt){h[W]!==xt&&(n.pixelStorei(W,xt),h[W]=xt)}function bt(W){N.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),N.copy(W))}function Tt(W){K.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function mt(W,xt){let dt=l.get(xt);dt===void 0&&(dt=new WeakMap,l.set(xt,dt));let Et=dt.get(W);Et===void 0&&(Et=n.getUniformBlockIndex(xt,W.name),n.uniformBlockBinding(xt,Et,Et),dt.set(W,Et))}function gt(W,xt,dt){let z=l.get(xt).get(W);c[z]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,z,dt),c[z]=dt)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,q={},p={},c={},f=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,_=null,S=null,T=null,x=null,M=new It(0,0,0),E=0,w=!1,A=null,P=null,I=null,C=null,D=null,N.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:lt,bindFramebuffer:Ct,drawBuffers:at,useProgram:st,setBlending:$,setMaterial:pt,setFlipSided:rt,setCullFace:ut,setLineWidth:Ut,setPolygonOffset:Lt,setScissorTest:Rt,activeTexture:Dt,bindTexture:Wt,unbindTexture:H,compressedTexImage2D:ce,compressedTexImage3D:wt,texImage2D:R,texImage3D:tt,pixelStorei:_t,getParameter:yt,updateUBOMapping:mt,uniformBlockBinding:gt,texStorage2D:Xt,texStorage3D:F,texSubImage2D:Kt,texSubImage3D:St,compressedTexSubImage2D:me,compressedTexSubImage3D:Vt,scissor:bt,viewport:Tt,reset:Pt}}function v_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,u=new WeakMap,h=new Set,p,f=new WeakMap,g=new Set,v=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(F,R){return m?new OffscreenCanvas(F,R):fr("canvas")}function y(F,R,tt){let yt=1,_t=Xt(F);if((_t.width>tt||_t.height>tt)&&(yt=tt/Math.max(_t.width,_t.height)),yt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let bt=Math.floor(yt*_t.width),Tt=Math.floor(yt*_t.height);p===void 0&&(p=d(bt,Tt));let mt=R?d(bt,Tt):p;return mt.width=bt,mt.height=Tt,mt.getContext("2d").drawImage(F,0,0,bt,Tt),jt("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+bt+"x"+Tt+")."),mt}else return"data"in F&&jt("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),F;return F}function b(F){return F.generateMipmaps}function _(F){n.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(F,R,tt,yt,_t,bt=!1){if(F!==null){if(n[F]!==void 0)return n[F];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Tt;yt&&(Tt=t.get("EXT_texture_norm16"),Tt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=R;if(R===n.RED&&(tt===n.FLOAT&&(mt=n.R32F),tt===n.HALF_FLOAT&&(mt=n.R16F),tt===n.UNSIGNED_BYTE&&(mt=n.R8),tt===n.UNSIGNED_SHORT&&Tt&&(mt=Tt.R16_EXT),tt===n.SHORT&&Tt&&(mt=Tt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(mt=n.R8UI),tt===n.UNSIGNED_SHORT&&(mt=n.R16UI),tt===n.UNSIGNED_INT&&(mt=n.R32UI),tt===n.BYTE&&(mt=n.R8I),tt===n.SHORT&&(mt=n.R16I),tt===n.INT&&(mt=n.R32I)),R===n.RG&&(tt===n.FLOAT&&(mt=n.RG32F),tt===n.HALF_FLOAT&&(mt=n.RG16F),tt===n.UNSIGNED_BYTE&&(mt=n.RG8),tt===n.UNSIGNED_SHORT&&Tt&&(mt=Tt.RG16_EXT),tt===n.SHORT&&Tt&&(mt=Tt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(mt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(mt=n.RG16UI),tt===n.UNSIGNED_INT&&(mt=n.RG32UI),tt===n.BYTE&&(mt=n.RG8I),tt===n.SHORT&&(mt=n.RG16I),tt===n.INT&&(mt=n.RG32I)),R===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),tt===n.UNSIGNED_INT&&(mt=n.RGB32UI),tt===n.BYTE&&(mt=n.RGB8I),tt===n.SHORT&&(mt=n.RGB16I),tt===n.INT&&(mt=n.RGB32I)),R===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(mt=n.RGBA32UI),tt===n.BYTE&&(mt=n.RGBA8I),tt===n.SHORT&&(mt=n.RGBA16I),tt===n.INT&&(mt=n.RGBA32I)),R===n.RGB&&(tt===n.UNSIGNED_SHORT&&Tt&&(mt=Tt.RGB16_EXT),tt===n.SHORT&&Tt&&(mt=Tt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),R===n.RGBA){let gt=bt?ur:fe.getTransfer(_t);tt===n.FLOAT&&(mt=n.RGBA32F),tt===n.HALF_FLOAT&&(mt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(mt=gt===_e?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Tt&&(mt=Tt.RGBA16_EXT),tt===n.SHORT&&Tt&&(mt=Tt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function x(F,R){let tt;return F?R===null||R===Bn||R===es?tt=n.DEPTH24_STENCIL8:R===An?tt=n.DEPTH32F_STENCIL8:R===Vs&&(tt=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bn||R===es?tt=n.DEPTH_COMPONENT24:R===An?tt=n.DEPTH_COMPONENT32F:R===Vs&&(tt=n.DEPTH_COMPONENT16),tt}function M(F,R){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==We&&F.minFilter!==Ue?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function E(F){let R=new WeakRef(F);i.get(F).__ref=R,g.add(R),v.register(F,R,R)}function w(F){let R=i.get(F).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function A(F){I(F.target)}function P(F){C(F.target)}function I(F){F.removeEventListener("dispose",A),w(F),V(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function C(F){F.removeEventListener("dispose",P),w(F),Z(F)}function D(){for(let F of g){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?C(R):I(R))}g.clear(),h.clear()}function V(F){let R=i.get(F);if(R.__webglInit===void 0)return;let tt=F.source,yt=f.get(tt);if(yt){let _t=yt[R.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&U(F),Object.keys(yt).length===0&&f.delete(tt)}i.remove(F)}function U(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let tt=F.source,yt=f.get(tt);delete yt[R.__cacheKey],o.memory.textures--}function Z(F){let R=i.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let tt=F.depthTexture;if(tt&&tt.renderTarget===F&&I(tt),F.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let bt=0;bt<R.__webglFramebuffer[_t].length;bt++)n.deleteFramebuffer(R.__webglFramebuffer[_t][bt]);else n.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)n.deleteFramebuffer(R.__webglFramebuffer[_t]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let yt=F.textures;for(let _t=0,bt=yt.length;_t<bt;_t++){let Tt=i.get(yt[_t]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),o.memory.textures--),i.remove(yt[_t])}i.remove(F)}let O=0;function Y(){O=0}function q(){return O}function G(F){O=F}function k(){let F=O;return F>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function N(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function K(F,R){let tt=i.get(F);if(F.isVideoTexture&&me(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&tt.__version!==F.version){let yt=F.image;if(yt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(tt,F,R);return}}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+R)}function j(F,R){let tt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){pt(tt,F,R);return}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+R)}function et(F,R){let tt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){pt(tt,F,R);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+R)}function Q(F,R){let tt=i.get(F);if(F.version>0&&tt.__version!==F.version){rt(tt,F,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+R)}let lt={[bi]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},Ct={[We]:n.NEAREST,[Yu]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[vn]:n.LINEAR_MIPMAP_LINEAR},at={[$u]:n.NEVER,[Xc]:n.ALWAYS,[ju]:n.LESS,[Hc]:n.LEQUAL,[Qu]:n.EQUAL,[Wc]:n.GEQUAL,[tf]:n.GREATER,[ef]:n.NOTEQUAL};function st(F,R){if(R.type===An&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ue||R.magFilter===La||R.magFilter===Wr||R.magFilter===vn||R.minFilter===Ue||R.minFilter===La||R.minFilter===Wr||R.minFilter===vn)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,lt[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,lt[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,lt[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ct[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ct[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,at[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===We||R.minFilter!==Wr&&R.minFilter!==vn||R.type===An&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ft(F,R){let tt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",A),E(R));let yt=R.source,_t=f.get(yt);_t===void 0&&(_t={},f.set(yt,_t));let bt=N(R);if(bt!==F.__cacheKey){_t[bt]===void 0&&(_t[bt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),_t[bt].usedTimes++;let Tt=_t[F.__cacheKey];Tt!==void 0&&(_t[F.__cacheKey].usedTimes--,Tt.usedTimes===0&&U(R)),F.__cacheKey=bt,F.__webglTexture=_t[bt].texture}return tt}function X(F,R,tt){return Math.floor(Math.floor(F/tt)/R)}function $(F,R,tt,yt){let bt=F.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,tt,yt,R.data);else{bt.sort((W,xt)=>W.start-xt.start);let Tt=0;for(let W=1;W<bt.length;W++){let xt=bt[Tt],dt=bt[W],Et=xt.start+xt.count,z=X(dt.start,R.width,4),ot=X(xt.start,R.width,4);dt.start<=Et+1&&z===ot&&X(dt.start+dt.count-1,R.width,4)===z?xt.count=Math.max(xt.count,dt.start+dt.count-xt.start):(++Tt,bt[Tt]=dt)}bt.length=Tt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let W=0,xt=bt.length;W<xt;W++){let dt=bt[W],Et=Math.floor(dt.start/4),z=Math.ceil(dt.count/4),ot=Et%R.width,vt=Math.floor(Et/R.width),Nt=z,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,ot,vt,Nt,ct,tt,yt,R.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function pt(F,R,tt){let yt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(yt=n.TEXTURE_3D);let _t=ft(F,R),bt=R.source;e.bindTexture(yt,F.__webglTexture,n.TEXTURE0+tt);let Tt=i.get(bt);if(bt.version!==Tt.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ct=fe.getPrimaries(fe.workingColorSpace),Ot=R.colorSpace===ci?null:fe.getPrimaries(R.colorSpace),zt=R.colorSpace===ci||ct===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let gt=y(R.image,!1,s.maxTextureSize);gt=Vt(R,gt);let Pt=r.convert(R.format,R.colorSpace),W=r.convert(R.type),xt=T(R.internalFormat,Pt,W,R.normalized,R.colorSpace,R.isVideoTexture);st(yt,R);let dt,Et=R.mipmaps,z=R.isVideoTexture!==!0,ot=Tt.__version===void 0||_t===!0,vt=bt.dataReady,Nt=M(R,gt);if(R.isDepthTexture)xt=x(R.format===li,R.type),ot&&(z?e.texStorage2D(n.TEXTURE_2D,1,xt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,xt,gt.width,gt.height,0,Pt,W,null));else if(R.isDataTexture)if(Et.length>0){z&&ot&&e.texStorage2D(n.TEXTURE_2D,Nt,xt,Et[0].width,Et[0].height);for(let ct=0,Ot=Et.length;ct<Ot;ct++)dt=Et[ct],z?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,dt.width,dt.height,Pt,W,dt.data):e.texImage2D(n.TEXTURE_2D,ct,xt,dt.width,dt.height,0,Pt,W,dt.data);R.generateMipmaps=!1}else z?(ot&&e.texStorage2D(n.TEXTURE_2D,Nt,xt,gt.width,gt.height),vt&&$(R,gt,Pt,W)):e.texImage2D(n.TEXTURE_2D,0,xt,gt.width,gt.height,0,Pt,W,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,xt,Et[0].width,Et[0].height,gt.depth);for(let ct=0,Ot=Et.length;ct<Ot;ct++)if(dt=Et[ct],R.format!==zn)if(Pt!==null)if(z){if(vt)if(R.layerUpdates.size>0){let zt=eh(dt.width,dt.height,R.format,R.type);for(let At of R.layerUpdates){let kt=dt.data.subarray(At*zt/dt.data.BYTES_PER_ELEMENT,(At+1)*zt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,At,dt.width,dt.height,1,Pt,kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,dt.width,dt.height,gt.depth,Pt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,xt,dt.width,dt.height,gt.depth,0,dt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,dt.width,dt.height,gt.depth,Pt,W,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,xt,dt.width,dt.height,gt.depth,0,Pt,W,dt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{z&&ot&&e.texStorage2D(n.TEXTURE_2D,Nt,xt,Et[0].width,Et[0].height);for(let ct=0,Ot=Et.length;ct<Ot;ct++)dt=Et[ct],R.format!==zn?Pt!==null?z?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,dt.width,dt.height,Pt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,xt,dt.width,dt.height,0,dt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,dt.width,dt.height,Pt,W,dt.data):e.texImage2D(n.TEXTURE_2D,ct,xt,dt.width,dt.height,0,Pt,W,dt.data)}else if(R.isDataArrayTexture)if(z){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,xt,gt.width,gt.height,gt.depth),vt)if(R.layerUpdates.size>0){let ct=eh(gt.width,gt.height,R.format,R.type);for(let Ot of R.layerUpdates){let zt=gt.data.subarray(Ot*ct/gt.data.BYTES_PER_ELEMENT,(Ot+1)*ct/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ot,gt.width,gt.height,1,Pt,W,zt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,W,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,gt.width,gt.height,gt.depth,0,Pt,W,gt.data);else if(R.isData3DTexture)z?(ot&&e.texStorage3D(n.TEXTURE_3D,Nt,xt,gt.width,gt.height,gt.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,W,gt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,gt.width,gt.height,gt.depth,0,Pt,W,gt.data);else if(R.isFramebufferTexture){if(ot)if(z)e.texStorage2D(n.TEXTURE_2D,Nt,xt,gt.width,gt.height);else{let ct=gt.width,Ot=gt.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(n.TEXTURE_2D,zt,xt,ct,Ot,0,Pt,W,null),ct>>=1,Ot>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),gt.parentNode!==ct){ct.appendChild(gt),h.add(R),ct.onpaint=Ot=>{let zt=Ot.changedElements;for(let At of h)zt.includes(At.image)&&(At.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{let zt=n.RGBA,At=n.RGBA,kt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,At,kt,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(z&&ot){let ct=Xt(Et[0]);e.texStorage2D(n.TEXTURE_2D,Nt,xt,ct.width,ct.height)}for(let ct=0,Ot=Et.length;ct<Ot;ct++)dt=Et[ct],z?vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Pt,W,dt):e.texImage2D(n.TEXTURE_2D,ct,xt,Pt,W,dt);R.generateMipmaps=!1}else if(z){if(ot){let ct=Xt(gt);e.texStorage2D(n.TEXTURE_2D,Nt,xt,ct.width,ct.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,W,gt)}else e.texImage2D(n.TEXTURE_2D,0,xt,Pt,W,gt);b(R)&&R.mipmapsAutoUpdate===!0&&_(yt),Tt.__version=bt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function rt(F,R,tt){if(R.image.length!==6)return;let yt=ft(F,R),_t=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+tt);let bt=i.get(_t);if(_t.version!==bt.__version||yt===!0){e.activeTexture(n.TEXTURE0+tt);let Tt=fe.getPrimaries(fe.workingColorSpace),mt=R.colorSpace===ci?null:fe.getPrimaries(R.colorSpace),gt=R.colorSpace===ci||Tt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pt=R.isCompressedTexture||R.image[0].isCompressedTexture,W=R.image[0]&&R.image[0].isDataTexture,xt=[];for(let At=0;At<6;At++)!Pt&&!W?xt[At]=y(R.image[At],!0,s.maxCubemapSize):xt[At]=W?R.image[At].image:R.image[At],xt[At]=Vt(R,xt[At]);let dt=xt[0],Et=r.convert(R.format,R.colorSpace),z=r.convert(R.type),ot=T(R.internalFormat,Et,z,R.normalized,R.colorSpace),vt=R.isVideoTexture!==!0,Nt=bt.__version===void 0||yt===!0,ct=_t.dataReady,Ot=M(R,dt);st(n.TEXTURE_CUBE_MAP,R);let zt;if(R.isDepthTexture){if(ot=x(R.format===li,R.type),Nt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ot,dt.width,dt.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ot,dt.width,dt.height,0,Et,z,null)}else if(Pt){vt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ot,dt.width,dt.height);for(let At=0;At<6;At++){zt=xt[At].mipmaps;for(let kt=0;kt<zt.length;kt++){let ae=zt[kt];R.format!==zn?Et!==null?vt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt,0,0,ae.width,ae.height,Et,ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt,ot,ae.width,ae.height,0,ae.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt,0,0,ae.width,ae.height,Et,z,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt,ot,ae.width,ae.height,0,Et,z,ae.data)}}}else{if(zt=R.mipmaps,vt&&Nt){zt.length>0&&Ot++;let At=Xt(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ot,At.width,At.height)}for(let At=0;At<6;At++)if(W){vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt[At].width,xt[At].height,Et,z,xt[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ot,xt[At].width,xt[At].height,0,Et,z,xt[At].data);for(let kt=0;kt<zt.length;kt++){let Ne=zt[kt].image[At].image;vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt+1,0,0,Ne.width,Ne.height,Et,z,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt+1,ot,Ne.width,Ne.height,0,Et,z,Ne.data)}}else{vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Et,z,xt[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ot,Et,z,xt[At]);for(let kt=0;kt<zt.length;kt++){let ae=zt[kt];vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt+1,0,0,Et,z,ae.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,kt+1,ot,Et,z,ae.image[At])}}}b(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),bt.__version=_t.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function ut(F,R,tt,yt,_t,bt){let Tt=r.convert(tt.format,tt.colorSpace),mt=r.convert(tt.type),gt=T(tt.internalFormat,Tt,mt,tt.normalized,tt.colorSpace),Pt=i.get(R),W=i.get(tt);if(W.__renderTarget=R,!Pt.__hasExternalTextures){let xt=Math.max(1,R.width>>bt),dt=Math.max(1,R.height>>bt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,bt,gt,xt,dt,R.depth,0,Tt,mt,null):e.texImage2D(_t,bt,gt,xt,dt,0,Tt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,W.__webglTexture,0,Kt(R)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,W.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(F,R,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let yt=R.depthTexture,_t=yt&&yt.isDepthTexture?yt.type:null,bt=x(R.stencilBuffer,_t),Tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(R),bt,R.width,R.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(R),bt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,bt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,F)}else{let yt=R.textures;for(let _t=0;_t<yt.length;_t++){let bt=yt[_t],Tt=r.convert(bt.format,bt.colorSpace),mt=r.convert(bt.type),gt=T(bt.internalFormat,Tt,mt,bt.normalized,bt.colorSpace);St(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(R),gt,R.width,R.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(R),gt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,gt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(F,R,tt){let yt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=i.get(R.depthTexture);_t.__renderTarget=R;let bt=yt?R.depthTexture.image[0]:R.depthTexture.image;(!_t.__webglTexture||bt.width!==R.width||bt.height!==R.height)&&(bt.width=R.width,bt.height=R.height,R.depthTexture.needsUpdate=!0),yt?Q(R.depthTexture,0):K(R.depthTexture,0);let Tt=_t.__webglTexture,mt=Kt(R),gt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Pt=R.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===si)St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,gt,Tt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,gt,Tt,0);else if(R.depthTexture.format===li)St(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,gt,Tt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,gt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(F){let R=i.get(F),tt=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let yt=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),yt){let _t=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,yt.removeEventListener("dispose",_t)};yt.addEventListener("dispose",_t),R.__depthDisposeCallback=_t}R.__boundDepthTexture=yt}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)Lt(R.__webglFramebuffer[yt],F,yt);else F.texture.mipmaps.length>0?Lt(R.__webglFramebuffer[0],F,0):Lt(R.__webglFramebuffer,F,0);else if(tt){R.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[yt]),R.__webglDepthbuffer[yt]===void 0)R.__webglDepthbuffer[yt]=n.createRenderbuffer(),Ut(R.__webglDepthbuffer[yt],F,!1);else{let _t=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,bt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Ut(R.__webglDepthbuffer,F,!1);else{let _t=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(F,R,tt){let yt=i.get(F);R!==void 0&&ut(yt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Rt(F)}function Wt(F){let R=F.texture,tt=i.get(F),yt=i.get(R);F.addEventListener("dispose",P),E(F);let _t=F.textures,bt=F.isWebGLCubeRenderTarget===!0,Tt=_t.length>1;if(Tt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=R.version,o.memory.textures++),bt){tt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps.length>0){tt.__webglFramebuffer[mt]=[];for(let gt=0;gt<R.mipmaps.length;gt++)tt.__webglFramebuffer[mt][gt]=n.createFramebuffer()}else tt.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){tt.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)tt.__webglFramebuffer[mt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let mt=0,gt=_t.length;mt<gt;mt++){let Pt=i.get(_t[mt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&St(F)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let mt=0;mt<_t.length;mt++){let gt=_t[mt];tt.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[mt]);let Pt=r.convert(gt.format,gt.colorSpace),W=r.convert(gt.type),xt=T(gt.internalFormat,Pt,W,gt.normalized,gt.colorSpace,F.isXRRenderTarget===!0),dt=Kt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,xt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(tt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),st(n.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)ut(tt.__webglFramebuffer[mt][gt],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else ut(tt.__webglFramebuffer[mt],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);b(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let mt=0,gt=_t.length;mt<gt;mt++){let Pt=_t[mt],W=i.get(Pt),xt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,W.__webglTexture),st(xt,Pt),ut(tt.__webglFramebuffer,F,Pt,n.COLOR_ATTACHMENT0+mt,xt,0),b(Pt)&&_(xt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,yt.__webglTexture),st(mt,R),R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)ut(tt.__webglFramebuffer[gt],F,R,n.COLOR_ATTACHMENT0,mt,gt);else ut(tt.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,mt,0);b(R)?_(mt):R.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Rt(F)}function H(F){let R=F.textures;for(let tt=0,yt=R.length;tt<yt;tt++){let _t=R[tt];if(b(_t)&&_t.mipmapsAutoUpdate===!0){let bt=S(F),Tt=i.get(_t).__webglTexture;e.bindTexture(bt,Tt),_(bt),e.unbindTexture()}}}let ce=[];function wt(F){if(F.samples>0){if(St(F)===!1){let R=F.textures,tt=F.width,yt=F.height,_t=n.COLOR_BUFFER_BIT,bt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(F),mt=R.length>1;if(mt)for(let Pt=0;Pt<R.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let W=i.get(R[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,_t,n.NEAREST),c===!0&&(ce.length=0,ce.push(n.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ce.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Pt=0;Pt<R.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let W=i.get(R[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Kt(F){return Math.min(s.maxSamples,F.samples)}function St(F){let R=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function me(F){let R=o.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function Vt(F,R){let tt=F.colorSpace,yt=F.format,_t=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||tt!==hr&&tt!==ci&&(fe.getTransfer(tt)===_e?(yt!==zn||_t!==cn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",tt)),R}function Xt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=Y,this.getTextureUnits=q,this.setTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=et,this.setTextureCube=Q,this.rebindTextures=Dt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=St,this.dispose=D}function M_(n,t){function e(i,s=ci){let r,o=fe.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Na)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oc)return n.BYTE;if(i===Bc)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Da)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Vc)return n.ALPHA;if(i===Gc)return n.RGB;if(i===zn)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===Pi)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===Oa)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Zr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===za||i===Va||i===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ha||i===Wa||i===Xa||i===qa||i===Ya||i===Jr||i===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ha||i===Wa)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qa)return r.COMPRESSED_R11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ja||i===Ka||i===$a||i===ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===hl||i===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===dl||i===Kr||i===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Nn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new hh,d={},y=e.getContextAttributes(),b=null,_=null,S=[],T=[],x=new Mt,M=null,E=null,w=new He;w.viewport=new be;let A=new He;A.viewport=new be;let P=[w,A],I=new Aa,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=S[N];return K===void 0&&(K=new Is,S[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=S[N];return K===void 0&&(K=new Is,S[N]=K),K.getGripSpace()},this.getHand=function(N){let K=S[N];return K===void 0&&(K=new Is,S[N]=K),K.getHandSpace()};function V(N){let K=T.indexOf(N.inputSource);if(K===-1)return;let j=S[K];j!==void 0&&(j.update(N.inputSource,N.frame,l||o),j.dispatchEvent({type:N.type,data:N.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let N=0;N<S.length;N++){let K=T[N];K!==null&&(T[N]=null,S[N].disconnect(K))}C=null,D=null,m.reset();for(let N in d)delete d[N];if(t.setRenderTarget(b),f=null,p=null,h=null,s=null,_=null,k.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),E!==null){let N=E.camera;N.fov=E.fov,N.zoom=E.zoom,N.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,et=null,Q=null;y.depth&&(Q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?li:si,et=y.stencil?es:Bn);let lt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new nn(p.textureWidth,p.textureHeight,{format:zn,type:cn,depthTexture:new ai(p.textureWidth,p.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new nn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(N){for(let K=0;K<N.removed.length;K++){let j=N.removed[K],et=T.indexOf(j);et>=0&&(T[et]=null,S[et].disconnect(j))}for(let K=0;K<N.added.length;K++){let j=N.added[K],et=T.indexOf(j);if(et===-1){for(let lt=0;lt<S.length;lt++)if(lt>=T.length){T.push(j),et=lt;break}else if(T[lt]===null){T[lt]=j,et=lt;break}if(et===-1)break}let Q=S[et];Q&&Q.connect(j)}}function O(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let K=N.near,j=N.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(j=m.depthFar)),I.near=A.near=w.near=K,I.far=A.far=w.far=j,(C!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,D=I.far),I.layers.mask=N.layers.mask|6,w.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let et=N.parent,Q=I.cameras;O(I,et);for(let lt=0;lt<Q.length;lt++)O(Q[lt],et);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&N.isPerspectiveCamera&&(E={camera:N,fov:N.fov,zoom:N.zoom}),Y(N,I,et)};function Y(N,K,j){j===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Rs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(N){c=N,p!==null&&(p.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(N){return d[N]};let q=null;function G(N,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let et=!1;j.length!==I.cameras.length&&(I.cameras.length=0,et=!0);for(let at=0;at<j.length;at++){let st=j[at],ft=null;if(f!==null)ft=f.getViewport(st);else{let $=h.getViewSubImage(p,st);ft=$.viewport,at===0&&(t.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(_))}let X=P[at];X===void 0&&(X=new He,X.layers.enable(at),X.viewport=new be,P[at]=X),X.matrix.fromArray(st.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(st.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ft.x,ft.y,ft.width,ft.height),at===0&&(I.matrix.copy(X.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),et===!0&&I.cameras.push(X)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let at=h.getDepthInformation(j[0]);at&&at.isValid&&at.texture&&m.init(at,s.renderState)}if(Q&&Q.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let at=0;at<j.length;at++){let st=j[at].camera;if(st){let ft=d[st];ft||(ft=new Mr,d[st]=ft);let X=h.getCameraImage(st);ft.sourceTexture=X}}}}for(let j=0;j<S.length;j++){let et=T[j],Q=S[j];et!==null&&Q!==void 0&&Q.update(et,K,l||o)}q&&q(N,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let k=new kf;k.setAnimationLoop(G),this.setAnimationLoop=function(N){q=N},this.dispose=function(){}}},w_=new ee,Jf=new ne;Jf.set(-1,0,0,0,1,0,0,0,1);function T_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,jc(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===rn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===rn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,t,e,i){let s={},r={};function o(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function a(y,b){let _=s[y.id];_===void 0&&(g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let S=b.program;i.updateUBOMapping(y,S);let T=t.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let b=n.createBuffer(),_=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,x=_.length;T<x;T++){let M=_[T];if(Array.isArray(M))for(let E=0,w=M.length;E<w;E++)u(M[E],T,E,S);else u(M,T,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,_,S){if(p(y,b,_,S)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let w=x[E],A=v(w,!0);h(w,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function p(y,b,_,S){let T=y.value,x=b+"_"+_;if(Array.isArray(T)){S[x]===void 0&&(S[x]=[]);let M=S[x],E=!1;for(let w=0;w<T.length;w++)f(T[w],M,w)===!0&&(E=!0);return E}return f(T,S,x)}function f(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let S=b[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let b=y.uniforms,_=0,S=16;for(let x=0,M=b.length;x<M;x++){let E=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,A=E.length;w<A;w++){let P=E[w],I=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(b[x])||Array.isArray(P.value),D=_;for(let U=0,Z=I.length;U<Z;U++){let O=I[U],Y=v(O,C),q=_%S,G=q%Y.boundary,k=q+G;_+=G,k!==0&&S-k<Y.storage&&(_+=S-k),U===0&&(D=_),_+=Y.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((_-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let T=_%S;return T>0&&(_+=S-T),y.__size=_,y.__cache={},this}function v(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:d}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function C_(){return Yn===null&&(Yn=new ri(E_,16,16,Ii,kn),Yn.name="DFG_LUT",Yn.minFilter=Ue,Yn.magFilter=Ue,Yn.wrapS=Gn,Yn.wrapT=Gn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var _l=class{constructor(t={}){let{canvas:e=sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=cn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,m=new Set([Ba,Oa,Fa]),d=new Set([cn,Bn,Vs,es,Na,Ua]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,T=null,x=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,P=null,I=null,C=null,D=null;this._outputColorSpace=mn;let V=0,U=0,Z=null,O=-1,Y=null,q=new be,G=new be,k=null,N=new It(0),K=0,j=e.width,et=e.height,Q=1,lt=null,Ct=null,at=new be(0,0,j,et),st=new be(0,0,j,et),ft=!1,X=new ln,$=new ea,pt=!1,rt=!1,ut=new ee,Ut=new B,Lt=new be,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Wt(){return Z===null?Q:1}let H=i;function ce(L,J){return e.getContext(L,J)}let wt,Kt,St,me,Vt,Xt,F,R,tt,yt,_t,bt,Tt,mt,gt,Pt,W,xt,dt,Et,z,ot,vt;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let J="webgl2";if(H=ce(J,L),H===null)throw ce(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(L){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),te("WebGLRenderer: "+L.message),L}function Nt(){wt=new kx(H),wt.init(),z=new M_(H,wt),Kt=new Cx(H,wt,t,z),St=new y_(H,wt),Kt.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),I=H.createFramebuffer(),C=H.createFramebuffer(),D=H.createFramebuffer(),me=new Gx(H),Vt=new r_,Xt=new v_(H,wt,St,Vt,Kt,z,me),F=new Bx(w),R=new Wm(H),ot=new Ax(H,R),tt=new zx(H,R,me,ot),yt=new Wx(H,tt,R,ot,me),xt=new Hx(H,Kt,Xt),gt=new Rx(Vt),_t=new s_(w,F,wt,Kt,ot,gt),bt=new T_(w,Vt),Tt=new a_,mt=new d_(wt),W=new Tx(w,F,St,yt,g,c),Pt=new __(w,yt,Kt),vt=new A_(H,me,Kt,St),dt=new Ex(H,wt,me),Et=new Vx(H,wt,me),me.programs=_t.programs,w.capabilities=Kt,w.extensions=wt,w.properties=Vt,w.renderLists=Tt,w.shadowMap=Pt,w.state=St,w.info=me}v!==cn&&(E=new qx(v,e.width,e.height,a,s,r));let ct=new uh(w,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=wt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=wt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(L){L!==void 0&&(Q=L,this.setSize(j,et,!1))},this.getSize=function(L){return L.set(j,et)},this.setSize=function(L,J,ht=!0){if(ct.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=L,et=J,e.width=Math.floor(L*Q),e.height=Math.floor(J*Q),ht===!0&&(e.style.width=L+"px",e.style.height=J+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(j*Q,et*Q).floor()},this.setDrawingBufferSize=function(L,J,ht){j=L,et=J,Q=ht,e.width=Math.floor(L*ht),e.height=Math.floor(J*ht),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(v===cn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(at)},this.setViewport=function(L,J,ht,nt){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,J,ht,nt),St.viewport(q.copy(at).multiplyScalar(Wt()).round())},this.getScissor=function(L){return L.copy(st)},this.setScissor=function(L,J,ht,nt){L.isVector4?st.set(L.x,L.y,L.z,L.w):st.set(L,J,ht,nt),St.scissor(G.copy(st).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(L){St.setScissorTest(ft=L)},this.setOpaqueSort=function(L){lt=L},this.setTransparentSort=function(L){Ct=L},this.getClearColor=function(L){return L.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,ht=!0){let nt=0;if(L){let it=!1;if(Z!==null){let Bt=Z.texture.format;it=m.has(Bt)}if(it){let Bt=Z.texture.type,qt=d.has(Bt),Ft=W.getClearColor(),Ht=W.getClearAlpha(),Jt=Ft.r,ie=Ft.g,he=Ft.b;qt?(y[0]=Jt,y[1]=ie,y[2]=he,y[3]=Ht,H.clearBufferuiv(H.COLOR,0,y)):(b[0]=Jt,b[1]=ie,b[2]=he,b[3]=Ht,H.clearBufferiv(H.COLOR,0,b))}else nt|=H.COLOR_BUFFER_BIT}J&&(nt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),W.dispose(),Tt.dispose(),mt.dispose(),Xt.dispose(),Vt.dispose(),F.dispose(),yt.dispose(),tt.dispose(),ot.dispose(),vt.dispose(),_t.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ye),ct.removeEventListener("sessionend",Ce),le.stop()};function Ot(L){L.preventDefault(),Yc("WebGLRenderer: Context Lost."),A=!0}function zt(){Yc("WebGLRenderer: Context Restored."),A=!1;let L=me.autoReset,J=Pt.enabled,ht=Pt.autoUpdate,nt=Pt.needsUpdate,it=Pt.type;Nt(),me.autoReset=L,Pt.enabled=J,Pt.autoUpdate=ht,Pt.needsUpdate=nt,Pt.type=it}function At(L){te("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function kt(L){let J=L.target;J.removeEventListener("dispose",kt),ae(J)}function ae(L){Ne(L),Vt.remove(L)}function Ne(L){let J=Vt.get(L).programs;J!==void 0&&(J.forEach(function(ht){_t.releaseProgram(ht)}),L.isShaderMaterial&&_t.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,ht,nt,it,Bt){J===null&&(J=Rt);let qt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Ft=qs(L,J,ht,nt,it);St.setMaterial(nt,qt);let Ht=ht.index,Jt=1;if(nt.wireframe===!0){if(Ht=tt.getWireframeAttribute(ht),Ht===void 0)return;Jt=2}let ie=ht.drawRange,he=ht.attributes.position,Yt=ie.start*Jt,ue=(ie.start+ie.count)*Jt;Bt!==null&&(Yt=Math.max(Yt,Bt.start*Jt),ue=Math.min(ue,(Bt.start+Bt.count)*Jt)),Ht!==null?(Yt=Math.max(Yt,0),ue=Math.min(ue,Ht.count)):he!=null&&(Yt=Math.max(Yt,0),ue=Math.min(ue,he.count));let Re=ue-Yt;if(Re<0||Re===1/0)return;ot.setup(it,nt,Ft,ht,Ht);let Me,ve=dt;if(Ht!==null&&(Me=R.get(Ht),ve=Et,ve.setIndex(Me)),it.isMesh)nt.wireframe===!0?(St.setLineWidth(nt.wireframeLinewidth*Wt()),ve.setMode(H.LINES)):ve.setMode(H.TRIANGLES);else if(it.isLine){let Je=nt.linewidth;Je===void 0&&(Je=1),St.setLineWidth(Je*Wt()),it.isLineSegments?ve.setMode(H.LINES):it.isLineLoop?ve.setMode(H.LINE_LOOP):ve.setMode(H.LINE_STRIP)}else it.isPoints?ve.setMode(H.POINTS):it.isSprite&&ve.setMode(H.TRIANGLES);if(it.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ve.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Je=it._multiDrawStarts,Zt=it._multiDrawCounts,en=it._multiDrawCount,ge=Ht?R.get(Ht).bytesPerElement:1,Oi=Vt.get(nt).currentProgram.getUniforms();for(let Ke=0;Ke<en;Ke++)Oi.setValue(H,"_gl_DrawID",Ke),ve.render(Je[Ke]/ge,Zt[Ke])}else if(it.isInstancedMesh)ve.renderInstances(Yt,Re,it.count);else if(ht.isInstancedBufferGeometry){let Je=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Zt=Math.min(ht.instanceCount,Je);ve.renderInstances(Yt,Re,Zt)}else ve.render(Yt,Re)};function di(L,J,ht,nt){P!==null&&L.isNodeMaterial&&P.setObject(nt,L),pt===!0&&gt.setState(L,ht,!1),L.transparent===!0&&L.side===we&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,Ui(L,J,nt),L.side=Ri,L.needsUpdate=!0,Ui(L,J,nt),L.side=we):Ui(L,J,nt)}this.compile=function(L,J,ht=null){ht===null&&(ht=L),P!==null&&P.renderStart(L,J,ht),T=mt.get(ht),T.init(J),M.push(T),ht.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),L!==ht&&L.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),rt=this.localClippingEnabled,pt=gt.init(this.clippingPlanes,rt),pt===!0&&gt.setGlobalState(this.clippingPlanes,J),P!==null&&Pt.render(T.state.shadowsArray,ht,J);let nt=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Bt=it.material;if(Bt)if(Array.isArray(Bt))for(let qt=0;qt<Bt.length;qt++){let Ft=Bt[qt];di(Ft,ht,J,it),nt.add(Ft)}else di(Bt,ht,J,it),nt.add(Bt)}),T=M.pop(),P!==null&&P.renderEnd(),nt},this.compileAsync=function(L,J,ht=null){let nt=this.compile(L,J,ht);return new Promise(it=>{function Bt(){if(nt.forEach(function(qt){let Ht=Vt.get(qt).currentProgram;(Ht===void 0||Ht.isReady())&&nt.delete(qt)}),nt.size===0){it(L);return}setTimeout(Bt,10)}wt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let $t=null;function se(L){$t&&$t(L)}function ye(){le.stop()}function Ce(){le.start()}let le=new kf;le.setAnimationLoop(se),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(L){$t=L,ct.setAnimationLoop(L),L===null?le.stop():le.start()},ct.addEventListener("sessionstart",ye),ct.addEventListener("sessionend",Ce),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(L,J);let ht=ct.enabled===!0&&ct.isPresenting===!0,nt=E!==null&&(Z===null||ht)&&E.begin(w,Z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(J),J=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,J,Z),T=mt.get(L,M.length),T.init(J),T.state.textureUnits=Xt.getTextureUnits(),M.push(T),ut.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?$.setFromArrayCamera(J):X.setFromProjectionMatrix(ut,Tn,J.reversedDepth),rt=this.localClippingEnabled,pt=gt.init(this.clippingPlanes,rt),S=Tt.get(L,x.length),S.init(),x.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let qt=w.xr.getDepthSensingMesh();qt!==null&&fn(qt,J,-1/0,w.sortObjects)}fn(L,J,0,w.sortObjects),S.finish(),P!==null&&P.updateLights(T.state.lightsArray),w.sortObjects===!0&&S.sort(lt,Ct),Dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Dt&&W.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),pt===!0&&gt.beginShadows();let it=T.state.shadowsArray;if(Pt.render(it,L,J),pt===!0&&gt.endShadows(),(nt&&E.hasRenderPass())===!1){let qt=S.opaque,Ft=S.transmissive;if(T.setupLights(),J.isArrayCamera){let Ht=J.cameras;if(Ft.length>0)for(let Jt=0,ie=Ht.length;Jt<ie;Jt++){let he=Ht[Jt];Mn(qt,Ft,L,he)}Dt&&W.render(L);for(let Jt=0,ie=Ht.length;Jt<ie;Jt++){let he=Ht[Jt];Rn(S,L,he,he.viewport)}}else Ft.length>0&&Mn(qt,Ft,L,J),Dt&&W.render(L),Rn(S,L,J)}Z!==null&&U===0&&(Xt.updateMultisampleRenderTarget(Z),Xt.updateRenderTargetMipmap(Z)),nt&&E.end(w),L.isScene===!0&&L.onAfterRender(w,L,J),ot.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(T=M[M.length-1],Xt.setTextureUnits(T.state.textureUnits),pt===!0&&gt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,P!==null&&P.renderEnd()};function fn(L,J,ht,nt){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)ht=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){let qt=J.isArrayCamera?$:X;if(!L.frustumCulled||L.intersectsFrustum(qt)){nt&&Lt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ut);let Ft=yt.update(L),Ht=L.material;Ht.visible&&S.push(L,Ft,Ht,ht,Lt.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){let qt=J.isArrayCamera?$:X;if(!L.frustumCulled||L.intersectsFrustum(qt)){let Ft=yt.update(L),Ht=L.material;if(nt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Lt.copy(L.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Lt.copy(Ft.boundingSphere.center)),Lt.applyMatrix4(L.matrixWorld).applyMatrix4(ut)),Array.isArray(Ht)){let Jt=Ft.groups;for(let ie=0,he=Jt.length;ie<he;ie++){let Yt=Jt[ie],ue=Ht[Yt.materialIndex];ue&&ue.visible&&S.push(L,Ft,ue,ht,Lt.z,Yt,J)}}else Ht.visible&&S.push(L,Ft,Ht,ht,Lt.z,null,J)}}}let Bt=L.children;for(let qt=0,Ft=Bt.length;qt<Ft;qt++)fn(Bt[qt],J,ht,nt)}function Rn(L,J,ht,nt){let{opaque:it,transmissive:Bt,transparent:qt}=L;T.setupLightsView(ht),pt===!0&&gt.setGlobalState(w.clippingPlanes,ht),nt&&St.viewport(q.copy(nt)),it.length>0&&ze(it,J,ht),Bt.length>0&&ze(Bt,J,ht),qt.length>0&&ze(qt,J,ht),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Mn(L,J,ht,nt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[nt.id]===void 0){let Yt=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[nt.id]=new nn(1,1,{generateMipmaps:!0,type:Yt?kn:cn,minFilter:vn,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Bt=T.state.transmissionRenderTarget[nt.id],qt=nt.viewport||q;Bt.setSize(qt.z*w.transmissionResolutionScale,qt.w*w.transmissionResolutionScale);let Ft=w.getRenderTarget(),Ht=w.getActiveCubeFace(),Jt=w.getActiveMipmapLevel();w.setRenderTarget(Bt),w.getClearColor(N),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),Dt&&W.render(ht);let ie=w.toneMapping;w.toneMapping=qn;let he=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),T.setupLightsView(nt),pt===!0&&gt.setGlobalState(w.clippingPlanes,nt),ze(L,ht,nt),Xt.updateMultisampleRenderTarget(Bt),Xt.updateRenderTargetMipmap(Bt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ue=0,Re=J.length;ue<Re;ue++){let Me=J[ue],{object:ve,geometry:Je,material:Zt,group:en}=Me;if(Zt.side===we&&ve.layers.test(nt.layers)){let ge=Zt.side;Zt.side=rn,Zt.needsUpdate=!0,on(ve,ht,nt,Je,Zt,en),Zt.side=ge,Zt.needsUpdate=!0,Yt=!0}}Yt===!0&&(Xt.updateMultisampleRenderTarget(Bt),Xt.updateRenderTargetMipmap(Bt))}w.setRenderTarget(Ft,Ht,Jt),w.setClearColor(N,K),he!==void 0&&(nt.viewport=he),w.toneMapping=ie}function ze(L,J,ht){let nt=J.isScene===!0?J.overrideMaterial:null;for(let it=0,Bt=L.length;it<Bt;it++){let qt=L[it],{object:Ft,geometry:Ht,group:Jt}=qt,ie=qt.material;ie.allowOverride===!0&&nt!==null&&(ie=nt),Ft.layers.test(ht.layers)&&on(Ft,J,ht,Ht,ie,Jt)}}function on(L,J,ht,nt,it,Bt){P!==null&&it.isNodeMaterial&&P.setObject(L,it),L.onBeforeRender(w,J,ht,nt,it,Bt),L.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(w,J,ht,nt,L,Bt),it.transparent===!0&&it.side===we&&it.forceSinglePass===!1?(it.side=rn,it.needsUpdate=!0,w.renderBufferDirect(ht,J,nt,it,L,Bt),it.side=Ri,it.needsUpdate=!0,w.renderBufferDirect(ht,J,nt,it,L,Bt),it.side=we):w.renderBufferDirect(ht,J,nt,it,L,Bt),L.onAfterRender(w,J,ht,nt,it,Bt)}function bn(L){let J=0;for(let ht of L)ht.texture!==null&&J++;return J}function Ui(L,J,ht){J.isScene!==!0&&(J=Rt);let nt=Vt.get(L),it=T.state.lights,Bt=T.state.shadowsArray,qt=it.state.version,Ft=_t.getParameters(L,it.state,Bt,J,ht,T.state.lightProbeGridArray),Ht=_t.getProgramCacheKey(Ft),Jt=nt.programs;nt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,nt.fog=J.fog;let ie=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;nt.envMap=F.get(L.envMap||nt.environment,ie),nt.envMapRotation=nt.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",kt),Jt=new Map,nt.programs=Jt,nt.programVariants=new Map);let he=Jt.get(Ht);if(he!==void 0){if(nt.currentProgram===he&&nt.lightsStateVersion===qt)return Sn(L,Ft),he}else Ft.uniforms=_t.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,ht,Ft),L.onBeforeCompile(Ft,w),he=_t.acquireProgram(Ft,Ht),Jt.set(Ht,he),nt.uniforms=Ft.uniforms;let Yt=nt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Yt.clippingPlanes=gt.uniform),Sn(L,Ft),nt.needsLights=Ys(L),nt.lightsStateVersion=qt,nt.needsLights&&(Yt.ambientLightColor.value=it.state.ambient,Yt.lightProbe.value=it.state.probe,Yt.sunLights.value=it.state.sun,Yt.sunLightShadows.value=it.state.sunShadow,Yt.directionalLights.value=it.state.directional,Yt.directionalLightShadows.value=it.state.directionalShadow,Yt.spotLights.value=it.state.spot,Yt.spotLightShadows.value=it.state.spotShadow,Yt.rectAreaLights.value=it.state.rectArea,Yt.ltc_1.value=it.state.rectAreaLTC1,Yt.ltc_2.value=it.state.rectAreaLTC2,Yt.pointLights.value=it.state.point,Yt.pointLightShadows.value=it.state.pointShadow,Yt.hemisphereLights.value=it.state.hemi,Yt.sunShadowMatrix.value=it.state.sunShadowMatrix,Yt.sunShadowCascade.value=it.state.sunShadowCascade,Yt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Yt.spotLightMatrix.value=it.state.spotLightMatrix,Yt.spotLightMap.value=it.state.spotLightMap,Yt.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=bn(T.state.lightProbeGridArray),nt.currentProgram=he,nt.uniformsList=null,he}function Fi(L,J,ht,nt,it){let Bt=Vt.get(L),qt=Bt.currentProgram.id+","+nt+","+it,Ft=Bt.programVariants.get(qt);return Ft===void 0?(Ft=Ui(L,J,ht),Bt.programVariants.set(qt,Ft)):(Bt.currentProgram=Ft,Bt.uniformsList=null,Bt.outputColorSpace=nt,Bt.toneMapping=it),Ft}function pi(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=Gs.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Sn(L,J){let ht=Vt.get(L);ht.outputColorSpace=J.outputColorSpace,ht.batching=J.batching,ht.batchingColor=J.batchingColor,ht.instancing=J.instancing,ht.instancingColor=J.instancingColor,ht.instancingMorph=J.instancingMorph,ht.skinning=J.skinning,ht.morphTargets=J.morphTargets,ht.morphNormals=J.morphNormals,ht.morphColors=J.morphColors,ht.morphTargetsCount=J.morphTargetsCount,ht.numClippingPlanes=J.numClippingPlanes,ht.numIntersection=J.numClipIntersection,ht.vertexAlphas=J.vertexAlphas,ht.vertexTangents=J.vertexTangents,ht.toneMapping=J.toneMapping}function qs(L,J,ht,nt,it){J.isScene!==!0&&(J=Rt),Xt.resetTextureUnits();let Bt=J.fog,qt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?J.environment:null,Ft=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:fe.workingColorSpace,Ht=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Jt=F.get(nt.envMap||qt,Ht),ie=nt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,he=!!ht.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Yt=!!ht.morphAttributes.position,ue=!!ht.morphAttributes.normal,Re=!!ht.morphAttributes.color,Me=qn;nt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Me=w.toneMapping);let ve=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Je=ve!==void 0?ve.length:0,Zt=Vt.get(nt),en=T.state.lights;if(pt===!0&&(rt===!0||L!==Y)){let Ae=L===Y&&nt.id===O;gt.setState(nt,L,Ae)}let ge=!1,Oi=!1;nt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==en.state.version||it.isBatchedMesh&&Zt.batching===!1||!it.isBatchedMesh&&Zt.batching===!0||it.isBatchedMesh&&Zt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Zt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Zt.instancing===!1||!it.isInstancedMesh&&Zt.instancing===!0||it.isSkinnedMesh&&Zt.skinning===!1||!it.isSkinnedMesh&&Zt.skinning===!0||it.isInstancedMesh&&Zt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Zt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Zt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Zt.instancingMorph===!1&&it.morphTexture!==null||Zt.envMap!==Jt||nt.fog===!0&&Zt.fog!==Bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==he||Zt.morphTargets!==Yt||Zt.morphNormals!==ue||Zt.morphColors!==Re||Zt.morphTargetsCount!==Je||Zt.numLightProbeGrids!==bn(T.state.lightProbeGridArray)?ge=!0:(Zt.outputColorSpace!==Ft||Zt.toneMapping!==Me)&&(Oi=!0):(ge=!0,Zt.__version=nt.version);let Ke=Zt.currentProgram;(ge===!0||Oi===!0)&&(Ke=Oi===!0?Fi(nt,J,it,Ft,Me):Ui(nt,J,it),P&&nt.isNodeMaterial&&P.onUpdateProgram(nt,Ke,Zt));let uo=!1,mi=!1,Bi=!1,pe=Ke.getUniforms(),qe=Zt.uniforms;if(St.useProgram(Ke.program)&&(uo=!0,mi=!0,Bi=!0),nt.id!==O&&(O=nt.id,mi=!0),uo||Y!==L){St.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),pe.setValue(H,"projectionMatrix",L.projectionMatrix),pe.setValue(H,"viewMatrix",L.matrixWorldInverse);let Ve=pe.map.cameraPosition;Ve!==void 0&&Ve.setValue(H,Ut.setFromMatrixPosition(L.matrixWorld)),Kt.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&pe.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),Y!==L&&(Y=L,mi=!0,Bi=!0)}if(Zt.needsLights&&(en.state.sunShadowMap.length>0&&pe.setValue(H,"sunShadowMap",en.state.sunShadowMap,Xt),en.state.directionalShadowMap.length>0&&pe.setValue(H,"directionalShadowMap",en.state.directionalShadowMap,Xt),en.state.spotShadowMap.length>0&&pe.setValue(H,"spotShadowMap",en.state.spotShadowMap,Xt),en.state.pointShadowMap.length>0&&pe.setValue(H,"pointShadowMap",en.state.pointShadowMap,Xt)),it.isSkinnedMesh){pe.setOptional(H,it,"bindMatrix"),pe.setOptional(H,it,"bindMatrixInverse");let Ae=it.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),pe.setValue(H,"boneTexture",Ae.boneTexture,Xt))}it.isBatchedMesh&&(pe.setOptional(H,it,"batchingTexture"),pe.setValue(H,"batchingTexture",it._matricesTexture,Xt),pe.setOptional(H,it,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",it._indirectTexture,Xt),pe.setOptional(H,it,"batchingColorTexture"),it._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",it._colorsTexture,Xt));let Pn=ht.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&xt.update(it,ht,Ke),(mi||Zt.receiveShadow!==it.receiveShadow)&&(Zt.receiveShadow=it.receiveShadow,pe.setValue(H,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&J.environment!==null&&(qe.envMapIntensity.value=J.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=C_()),mi){if(pe.setValue(H,"toneMappingExposure",w.toneMappingExposure),Zt.needsLights&&zl(qe,Bi),Bt&&nt.fog===!0&&bt.refreshFogUniforms(qe,Bt),bt.refreshMaterialUniforms(qe,nt,Q,et,T.state.transmissionRenderTarget[L.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ae=_,Ve=0;for(let Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(Ae.textures[Ve]=Kn.texture,Ae.min[Ve]=Kn.boundingBox.min,Ae.max[Ve]=Kn.boundingBox.max,Ae.resolution[Ve]=Kn.resolution,Ve++);for(let Kn in Ae)Ae[Kn].length=Ve;qe.probesSH.value=Ae.textures,qe.probesMin.value=Ae.min,qe.probesMax.value=Ae.max,qe.probesResolution.value=Ae.resolution}Gs.upload(H,pi(Zt),qe,Xt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Gs.upload(H,pi(Zt),qe,Xt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&pe.setValue(H,"center",it.center),pe.setValue(H,"modelViewMatrix",it.modelViewMatrix),pe.setValue(H,"normalMatrix",it.normalMatrix),pe.setValue(H,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Ae=nt.uniformsGroups;for(let Ve=0,Kn=Ae.length;Ve<Kn;Ve++){let Uh=Ae[Ve];vt.update(Uh,Ke),vt.bind(Uh,Ke)}}return Ke}function zl(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Ys(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(L,J,ht){let nt=Vt.get(L);nt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Vt.get(L.texture).__webglTexture=J,Vt.get(L.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ht,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let ht=Vt.get(L);ht.__webglFramebuffer=J,ht.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,ht=0){Z=L,V=J,U=ht;let nt=null,it=!1,Bt=!1;if(L){let Ft=Vt.get(L);if(Ft.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,Ft.__webglFramebuffer),q.copy(L.viewport),G.copy(L.scissor),k=L.scissorTest,St.viewport(q),St.scissor(G),St.setScissorTest(k),O=-1;return}else if(Ft.__webglFramebuffer===void 0)Xt.setupRenderTarget(L);else if(Ft.__hasExternalTextures)Xt.rebindTextures(L,Vt.get(L.texture).__webglTexture,Vt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ie=L.depthTexture;if(Ft.__boundDepthTexture!==ie){if(ie!==null&&Vt.has(ie)&&(L.width!==ie.image.width||L.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(L)}}let Ht=L.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Bt=!0);let Jt=Vt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[J])?nt=Jt[J][ht]:nt=Jt[J],it=!0):L.samples>0&&Xt.useMultisampledRTT(L)===!1?nt=Vt.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?nt=Jt[ht]:nt=Jt,q.copy(L.viewport),G.copy(L.scissor),k=L.scissorTest}else q.copy(at).multiplyScalar(Q).floor(),G.copy(st).multiplyScalar(Q).floor(),k=ft;if(ht!==0&&(nt=I),St.bindFramebuffer(H.FRAMEBUFFER,nt)&&St.drawBuffers(L,nt),St.viewport(q),St.scissor(G),St.setScissorTest(k),it){let Ft=Vt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ft.__webglTexture,ht)}else if(Bt){let Ft=J;for(let Ht=0;Ht<L.textures.length;Ht++){let Jt=Vt.get(L.textures[Ht]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,ht,Ft)}}else if(L!==null&&ht!==0){let Ft=Vt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,ht)}O=-1};function Zs(L){let J=Vt.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=Kt.textureFormatReadable(L.format),J.__typeReadable=Kt.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,ht,nt,it,Bt,qt,Ft=0){if(!(L&&L.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Ht=Ht[qt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){St.bindFramebuffer(H.FRAMEBUFFER,Ht);try{let Jt=L.textures[Ft],ie=Jt.format,he=Jt.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let Yt=Zs(Jt);if(Yt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-nt&&ht>=0&&ht<=L.height-it&&H.readPixels(J,ht,nt,it,z.convert(ie),z.convert(he),Bt)}finally{let Jt=Z!==null?Vt.get(Z).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,J,ht,nt,it,Bt,qt,Ft=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Ht=Ht[qt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(J>=0&&J<=L.width-nt&&ht>=0&&ht<=L.height-it){St.bindFramebuffer(H.FRAMEBUFFER,Ht);let Jt=L.textures[Ft],ie=Jt.format,he=Jt.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let Yt=Zs(Jt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.bufferData(H.PIXEL_PACK_BUFFER,Bt.byteLength,H.STREAM_READ),H.readPixels(J,ht,nt,it,z.convert(ie),z.convert(he),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Re=Z!==null?Vt.get(Z).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Re);let Me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await of(H,Me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ue),H.deleteSync(Me),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,ht=0){let nt=Math.pow(2,-ht),it=Math.floor(L.image.width*nt),Bt=Math.floor(L.image.height*nt),qt=J!==null?J.x:0,Ft=J!==null?J.y:0;Xt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,ht,0,0,qt,Ft,it,Bt),St.unbindTexture()},this.copyTextureToTexture=function(L,J,ht=null,nt=null,it=0,Bt=0){let qt,Ft,Ht,Jt,ie,he,Yt,ue,Re,Me=L.isCompressedTexture?L.mipmaps[Bt]:L.image;if(ht!==null)qt=ht.max.x-ht.min.x,Ft=ht.max.y-ht.min.y,Ht=ht.isBox3?ht.max.z-ht.min.z:1,Jt=ht.min.x,ie=ht.min.y,he=ht.isBox3?ht.min.z:0;else{let pe=Math.pow(2,-it);qt=Math.floor(Me.width*pe),Ft=Math.floor(Me.height*pe),L.isDataArrayTexture?Ht=Me.depth:L.isData3DTexture?Ht=Math.floor(Me.depth*pe):Ht=1,Jt=0,ie=0,he=0}nt!==null?(Yt=nt.x,ue=nt.y,Re=nt.z):(Yt=0,ue=0,Re=0);let ve=z.convert(J.format),Je=z.convert(J.type),Zt;J.isData3DTexture?(Xt.setTexture3D(J,0),Zt=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Xt.setTexture2DArray(J,0),Zt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(J,0),Zt=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);let en=St.getParameter(H.UNPACK_ROW_LENGTH),ge=St.getParameter(H.UNPACK_IMAGE_HEIGHT),Oi=St.getParameter(H.UNPACK_SKIP_PIXELS),Ke=St.getParameter(H.UNPACK_SKIP_ROWS),uo=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,Me.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Jt),St.pixelStorei(H.UNPACK_SKIP_ROWS,ie),St.pixelStorei(H.UNPACK_SKIP_IMAGES,he);let mi=L.isDataArrayTexture||L.isData3DTexture,Bi=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let pe=Vt.get(L),qe=Vt.get(J),Pn=Vt.get(pe.__renderTarget),Ae=Vt.get(qe.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,Pn.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<Ht;Ve++)mi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(L).__webglTexture,it,he+Ve),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(J).__webglTexture,Bt,Re+Ve)),H.blitFramebuffer(Jt,ie,Jt+qt,ie+Ft,Yt,ue,Yt+qt,ue+Ft,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||Vt.has(L)){let pe=Vt.get(L),qe=Vt.get(J);St.bindFramebuffer(H.READ_FRAMEBUFFER,C),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Pn=0;Pn<Ht;Pn++)mi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pe.__webglTexture,it,he+Pn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,it),Bi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.__webglTexture,Bt,Re+Pn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qe.__webglTexture,Bt),it!==0?H.blitFramebuffer(Jt,ie,Jt+qt,ie+Ft,Yt,ue,Yt+qt,ue+Ft,H.COLOR_BUFFER_BIT,H.NEAREST):Bi?H.copyTexSubImage3D(Zt,Bt,Yt,ue,Re+Pn,Jt,ie,qt,Ft):H.copyTexSubImage2D(Zt,Bt,Yt,ue,Jt,ie,qt,Ft);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bi?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Zt,Bt,Yt,ue,Re,qt,Ft,Ht,ve,Je,Me.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Zt,Bt,Yt,ue,Re,qt,Ft,Ht,ve,Me.data):H.texSubImage3D(Zt,Bt,Yt,ue,Re,qt,Ft,Ht,ve,Je,Me):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Bt,Yt,ue,qt,Ft,ve,Je,Me.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Bt,Yt,ue,Me.width,Me.height,ve,Me.data):H.texSubImage2D(H.TEXTURE_2D,Bt,Yt,ue,qt,Ft,ve,Je,Me);St.pixelStorei(H.UNPACK_ROW_LENGTH,en),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Oi),St.pixelStorei(H.UNPACK_SKIP_ROWS,Ke),St.pixelStorei(H.UNPACK_SKIP_IMAGES,uo),Bt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&H.generateMipmap(Zt),St.unbindTexture()},this.initRenderTarget=function(L){Vt.get(L).__webglFramebuffer===void 0&&Xt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xt.setTextureCube(L,0):L.isData3DTexture?Xt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xt.setTexture2DArray(L,0):Xt.setTexture2D(L,0),St.unbindTexture()},this.resetState=function(){V=0,U=0,Z=null,St.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var R_=2*Math.PI,fh=n=>n-Math.floor(n),Cn=n=>fh(Math.sin(n*47.175+6.198)*7153.791),P_=n=>n==="full-moon"||n==="meteor-shower"||n==="aurora";function dh(n,t){let e=t.matrixWorld.elements;return .5+.27*(n[0]*e[0]+n[2]*e[2])}function Ml(n,t,e,i,s,r){let o=n.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,"rgba("+s+","+r+")"),o.addColorStop(.24,"rgba("+s+","+r*.44+")"),o.addColorStop(1,"rgba("+s+",0)"),n.fillStyle=o,n.fillRect(t-i,e-i,2*i,2*i)}function I_(n,t,e,i){Ml(n,t,e,i*5.5,"128,173,238",.38),Ml(n,t,e,i*1.8,"201,235,255",.7),n.save(),n.beginPath(),n.arc(t,e,i,0,R_),n.clip();let s=n.createRadialGradient(t-i*.22,e-i*.27,0,t,e,i);s.addColorStop(0,"#fbfaf1"),s.addColorStop(.78,"#e5f2ff"),s.addColorStop(1,"#afcaee"),n.fillStyle=s,n.fillRect(t-i,e-i,2*i,2*i);for(let r=1;r<=94;r++){let o=Cn(r),a=Cn(r+250);Ml(n,t+i*(2*o-1),e+i*(2*a-1),i*(r<17?.24:.014)*(1+Cn(970+r)),"80,108,144",r<17?.2:.24)}n.restore()}function L_(n,t,e,i,s){let r=Math.min(t,e*4);for(let o=0;o<9;o++){let a=i*(.39+Cn(o)*.23)+o*.618,c=o+Math.floor(a)*23,l=fh(a);if(l>.36)continue;let u=l/.36,h=Math.sin(Math.PI*u),p=t*(.17+.8*Cn(c+83)-s*.03)-r*.18*u,f=e*(.025+Cn(c+89)*.32+.46*u),g=r*(.043+.084*Cn(c+55))*(.31+h),v=-g*(.29+Cn(c+67)*.26),m=n.createLinearGradient(p,f,p+g,f+v);m.addColorStop(0,"#f4fbff"),m.addColorStop(.17,"#a4d9ff"),m.addColorStop(1,"#7d97ed00"),n.strokeStyle=m,n.beginPath(),n.moveTo(p,f),n.lineTo(p+g,f+v),n.globalAlpha=h*.14,n.lineWidth=4,n.stroke(),n.globalAlpha=h,n.lineWidth=1.1,n.stroke(),Ml(n,p,f,7,"163,220,255",.92),n.fillStyle="#fff",n.fillRect(p-1,f-1,2.2,2)}n.globalAlpha=1}function D_(n,t,e,i,s){n.save(),n.globalCompositeOperation="lighter";for(let r=0;r<2;r++){let o=n.createLinearGradient(0,-1,0,.12);o.addColorStop(0,"#957eff00"),o.addColorStop(.3,"#716ac42e"),o.addColorStop(.68,r?"#4192c666":"#31b8aa68"),o.addColorStop(.86,r?"#a292e97a":"#56f5bf96"),o.addColorStop(.895,r?"#afa4ef8a":"#90ffdcba"),o.addColorStop(.94,"#30a6ad24"),o.addColorStop(1,"#2646a600"),n.fillStyle=o;let a=t>950?2:1;for(let c=-t*.13;c<t*1.15;c+=a){let l=c/t-.09*s,u=l*8+r*4.5,h=u+.5*Math.sin(u*1.8+i*.29)+.16*Math.sin(4*u-i*.21)+i*.1,p=e*(.54-.14*r+.125*Math.sin(h)+.045*Math.cos(h*3+i*.24)+.036*Math.sin(u*3.7+i*.5)),f=.68+.12*Math.sin(u*62+i)+.14*Math.sin(u*183-i*.71)+.06*Math.sin(u*29+i*.34),g=e*(.58+.22*Math.sin(h*2)+.12*f);n.globalAlpha=(r?.46:.81)*f*(.72+.27*Math.cos(h*1.5)),n.setTransform(1,0,(c/t-.5)*g*.44,g,c,p),n.fillRect(0,-1,a+.4,1.12)}}n.restore()}function Kf(n){let t,e,i="";function s(r,o,a,c,l,u){let h=r.weather;if(!P_(h)||!c||!l){t&&(t.hidden=!0),i="";return}let p=o.matrixWorld.elements,f=p[0]-p[2],g=dh(r.solar,o),v=h==="aurora"?u==="low"?7:15:30,m=!r.motion||h==="full-moon"?0:Math.floor(a*v),d=[h,c,l,m,f.toFixed(3),g.toFixed(4),r.night.toFixed(3),u].join("/");if(i===d)return;i=d,t||(t=document.createElement("canvas"),t.className="receiver-sky",t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;top:0;left:0;width:100%;height:42%;pointer-events:none;z-index:0",n.append(t),e=t.getContext("2d")),t.hidden=!1,t.dataset.sky=h;let y=Math.min(1,(u==="low"?750:u==="high"?1920:1320)/c);c=Math.ceil(c*y),l=Math.ceil(l*y*.42),t.width!==c||t.height!==l?(t.width=c,t.height=l):e.clearRect(0,0,c,l);let b=e.createLinearGradient(0,0,0,l);b.addColorStop(0,"#060a21e0"),b.addColorStop(.35,"#10162e99"),b.addColorStop(.74,"#20254424"),b.addColorStop(1,"#21274700"),e.fillStyle=b,e.fillRect(0,0,c,l),e.fillStyle="#d6ebff";for(let _=1;_<Math.min(360,c*.28);_++){let S=Cn(_+601),T=.55+1.2*Cn(_+150);e.globalAlpha=(1-S)*(.32+.62*Cn(_)),e.fillRect(c*fh(Cn(_+66)-f*.09),l*S*.85,T,T)}e.globalAlpha=1,h==="full-moon"&&I_(e,g*c,l*(.45-r.solar[1]*.48),Math.min(l*.099,c*.048)),h==="aurora"&&D_(e,c,l,m/v,f),h==="meteor-shower"&&L_(e,c,l,m/v,f)}return{paint:s,dispose(){t?.remove(),t=e=null,i=""}}}var bl=`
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
`;function Ws(){let n=new Uint8Array(16384),t=5981;for(let e=0;e<n.length;e++)t=Math.imul(t,1664525)+1013904223>>>0,n[e]=t>>>24;return n}var N_=[{level:"white",label:"\u767D\u8272\u5929\u5019",color:"#f1f5f9",options:[["clear","\u6674\u308C"],["aurora","\u30AA\u30FC\u30ED\u30E9"],["meteor-shower","\u6D41\u661F\u7FA4"],["full-moon","\u6E80\u6708"]]},{level:"blue",label:"\u9752\u8272\u5929\u5019",color:"#70b7ff",options:[["cloudy","\u66C7\u308A"],["light-rain","\u5C0F\u96E8"],["light-snow","\u5C0F\u96EA"]]},{level:"yellow",label:"\u9EC4\u8272\u5929\u5019",color:"#f6d65b",options:[["fog","\u9727"],["thunderstorm","\u96F7\u96E8"],["heavy-rain","\u5927\u96E8"],["heavy-snow","\u5927\u96EA"],["high-temperature","\u9AD8\u6E29"],["icing","\u7D50\u6C37"]]},{level:"orange",label:"\u6A59\u8272\u5929\u5019",color:"#ffa15c",options:[["dense-fog","\u6FC3\u9727"],["torrential-rain","\u66B4\u96E8"],["blizzard","\u66B4\u96EA"],["sea-tide","\u6D77\u6F6E"]]},{level:"red",label:"\u8D64\u8272\u5929\u5019",color:"#ff7070",options:[["typhoon","\u53F0\u98A8"]]}],$f=new Map;for(let n of N_)for(let[t,e]of n.options)$f.set(t,{id:t,label:e,level:n.level,levelLabel:n.label,color:n.color});var U_=n=>Number(n.slice(0,2))*60+Number(n.slice(3));function F_(n){return n>=240&&n<=329?{id:"dawn",label:"\u9ECE\u660E"}:n>=330&&n<=1140?{id:"day",label:"\u767D\u663C"}:n>=1141&&n<=1230?{id:"dusk",label:"\u5915\u713C"}:{id:"night",label:"\u9ED2\u591C"}}function no(n,t,e=0){if(!t||n!=="full-moon"&&n!=="aurora"&&n!=="meteor-shower")return n;let i=F_((U_(t)+e*30)%1440).id;return i==="day"||n==="full-moon"&&i!=="night"?"clear":n}var O_=["white","blue","yellow","orange","red"],Sl=24;function B_(n,t=0){let e=n?.climate;if(!e)return[];let i=[];for(let[s,r]of e.fronts.entries()){let o=Math.floor(e.age/30)+t-r.delay;if(o<0||o>=r.duration||no(r.weather,n.time,t)==="clear")continue;let a=Math.min(3e4,r.radius+r.growth*o);if(a<=0)continue;let c=r.bearing*Math.PI/180,l=Math.sin(c)*r.speed,u=-Math.cos(c)*r.speed;i.push({...r,index:s,radius:a,x:r.x+o*l,y:r.y+o*u,dx:l,dy:u,left:r.duration-o})}return i}function ss(n){return n==="high-temperature"||n==="icing"?0:O_.indexOf($f.get(n)?.level)}function jf(n,t,e=t,i=B_(n)){let s=no(n?.weather??"clear",n?.time);if(!i.length||![t?.x,t?.y,e?.x,e?.y].every(Number.isFinite))return s;let r=e.x-t.x,o=e.y-t.y,a=r*r+o*o;for(let c of i){let l=a?Math.min(1,Math.max(0,((c.x-t.x)*r+(c.y-t.y)*o)/a)):0;(t.x+r*l-c.x)**2+(t.y+o*l-c.y)**2<=c.radius**2&&ss(c.weather)>=ss(s)&&(s=c.weather)}return s}var ph=[[0,264216,2898781,9217998,529191,.25,.26,1,0],[205,792370,4609912,11192557,1056826,.36,.12,.91,.02],[248,2504024,11897751,16759706,1453638,.68,.045,.57,.48],[290,3755889,15447974,16766122,2377049,1.06,.13,.18,.66],[355,4416396,15913648,16768954,2314345,1.35,.28,.03,.33],[535,3167865,12899542,16772813,1659753,1.59,.63,0,.03],[740,2444145,12113116,16774371,1398637,1.84,.84,0,0],[965,3034218,12832211,16770752,1525855,1.58,.55,0,.12],[1090,4541803,15315084,16764049,2308944,1.42,.28,0,.57],[1155,4340826,14785394,16758649,3024700,1.66,.143,.06,.96],[1185,3485514,12614761,16754537,2235701,1.27,.065,.23,1],[1215,2107208,8543863,15967634,1448752,.61,.027,.64,.64],[1260,1055030,4806011,11716332,923953,.34,.11,.92,.12],[1440,264216,2898781,9217998,529191,.25,.26,1,0]],wl=(n,t,e)=>n+(t-n)*e;function k_(n,t,e){let i=0;for(let s of[16,8,0])i|=Math.round(wl(n>>s&255,t>>s&255,e))<<s;return i}function z_(n){let t=n?.time,e=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t)?Number(t.slice(0,2))*60+Number(t.slice(3)):{dawn:290,dusk:1165,night:0,day:720}[n?.period]??720,i=ph.findIndex(h=>h[0]>e),s=ph[i-1],r=ph[i],o=(e-s[0])/(r[0]-s[0]),a=s.slice(1,7).map((h,p)=>(p<4?k_:wl)(h,r[p+1],o)),c=(e-270)*Math.PI*2/1440,l=a[5],u=Math.sqrt(1-l*l);return{palette:a,solar:[Math.cos(c)*u,l,-Math.sin(c)*u],night:wl(s[7],r[7],o),dusk:wl(s[8],r[8],o)}}var V_={clear:[0,.13],cloudy:[.48,.28],"light-rain":[.43,.34],"heavy-rain":[.72,.63],"torrential-rain":[.91,.85],thunderstorm:[.86,.78],"light-snow":[.46,.24],"heavy-snow":[.79,.5],blizzard:[.97,.94],fog:[.91,.085],"dense-fog":[.99,.04],"high-temperature":[.18,.08],icing:[.48,.02],"sea-tide":[.45,.74],typhoon:[.96,1]},Qf=new Map(Object.entries(V_).map(([n,[t,e]])=>[n,Object.freeze({cover:t,wind:e,fog:/fog|blizzard/.test(n),storm:/typhoon|thunder|heavy|torrential|blizzard/.test(n),snow:/snow|blizzard/.test(n)})]));function ui(n){return Qf.get(n)??Qf.get("clear")}function Tl(n){if(!n?.time)return n;let t=no(n.base,n.time),e=i=>no(i.weather,n.time)===i.weather;return t===n.base&&(!n.fronts||n.fronts.every(e))?n:{...n,base:t,fronts:(n.fronts??[]).filter(e)}}function mh(n,t){return n=Tl(n),n?.showEffects===!1?"clear":jf({weather:n?.base??"clear"},t,t,n?.fronts??[])}function Al(n){if(!n||n.showEffects===!1)return[];let{base:t="clear",width:e=0,height:i=0,fronts:s=[]}=Tl(n),r=ss(t),o=s.filter(a=>a.radius>0&&ss(a.weather)>=r).sort((a,c)=>ss(a.weather)-ss(c.weather)).map(a=>({...a,bearing:a.bearing??115,global:!1}));return t!=="clear"&&o.unshift({x:0,y:0,bearing:115,weather:t,global:!0,radius:Math.hypot(e,i)/2}),o}function Li(n){let t=n%6;return t<.21||t>.96?0:t<.33?(t-.21)/.12:Math.max(0,(Math.exp(-8*(t-.33))-.0065)/.9935)}function td(n,t={x:0,y:0},e=0){let i=mh(n,t),s=n?.fronts?.findLast(a=>a.weather===i&&Math.hypot(t.x-a.x,t.y-a.y)<=a.radius),r=i==="typhoon"?Math.atan2(t.y-(s?.y??0),t.x-(s?.x??0))*180/Math.PI+180:s?.bearing??115,o=z_(n);return i==="full-moon"&&(o.palette[2]=13362431,o.palette[4]+=.36,o.night*=.76),{...o,...ui(i),weather:i,bearing:r,flash:i==="thunderstorm"?Li(e):0}}var rs=4200,io=n=>n-Math.floor(n),so=hi.clamp;function El(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}var ed={"light-rain":.17,"heavy-rain":.58,"torrential-rain":.9,thunderstorm:.72,typhoon:1,"light-snow":.19,"heavy-snow":.61,blizzard:.94};function G_(n){return n.map((t,e)=>{let i=(t.bearing??115)*Math.PI/180,s=[],r=n.length,o=0;for(let a=e+1;a<n.length;a++){let c=n[a];(t.global||Math.hypot(c.x-t.x,c.y-t.y)<=c.radius+t.radius)&&(s.push(c),r=Math.min(r,a),o=a+1)}return{...t,first:r,last:o,blockers:s,dx:Math.sin(i),dy:-Math.cos(i),...ui(t.weather)}})}function nd(n,t,e,i,s){if(!n.global&&((t-n.x)**2+(e-n.y)**2>n.radius**2||(i-n.x)**2+(s-n.y)**2>n.radius**2))return!1;if(!n.blockers.length)return!0;let r=i-t,o=s-e,a=r*r+o*o;for(let c of n.blockers){let l=a?so(((c.x-t)*r+(c.y-e)*o)/a,0,1):0;if((t+l*r-c.x)**2+(e+l*o-c.y)**2<=c.radius**2)return!1}return!0}function gh(){let n=new Xe,t=new ln,e=new ee,i=[],s=[],r=0,o=0,a=0;function c(u,h=rs,p){if(r=so(Math.floor(h),0,rs),i=[],s=[],!(!u||!r)){o=u.width/2,a=u.height/2,i=G_(p??Al(u));for(let f of i)!ed[f.weather]||f.blockers.some(g=>Math.hypot(g.x-f.x,g.y-f.y)+f.radius<=g.radius)||s.push({...f,rate:ed[f.weather],weight:0})}}function l(u,h,p,f,g,v){if(!s.length||!(p>0))return 0;v?.motion===!1&&(u=0);let m=f?.matrixWorld.elements;f&&(f.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)));let d=Li(u),y=0,b=0;for(let _ of s){let S=_.global?1:Math.min(1,_.radius/p),T=_.global||Math.hypot(h.x-_.x,h.y-_.y)<=p+_.radius;_.weight=T?_.rate*Math.max(.025,S*S):0,y+=_.weight}for(let _ of s){if(!_.weight||b>=r)continue;let S=_.weather,T=_.snow,x=S==="typhoon",M=Math.min(p,500),E=_.global?p:Math.min(_.radius,p),w=_.global?h.x:so(h.x,_.x-_.radius+E,_.x+_.radius-E),A=_.global?h.y:so(h.y,_.y-_.radius+E,_.y+_.radius-E),P=Math.min(160,p*.38);if(S==="thunderstorm"&&d>.16&&b+16<=r){let U=Math.floor(u/6),Z=Math.min(E*.14,P*.18),O=w+Math.sin(U*7.7)*Z,Y=A+Math.cos(U*1.7)*Z,q=O,G=Y,k=P;for(let N=1;N<=16;N++){let K=O+Math.sin(N*3.91+U)*Z*.17+Math.sin(N*.56)*Z*.4,j=Y+Math.cos(N*2.4+U)*Z*.21,et=P*(1-N/16);Math.abs(K)<=o&&Math.abs(j)<=a&&Math.abs(q)<=o&&Math.abs(G)<=a&&nd(_,q,G,K,j)&&(g(q,k,G,K,et,j,S,d,!0),b++),q=K,G=j,k=et}}let I=Math.min(r-b,Math.ceil(r*_.weight/Math.max(1,y))),C=Math.max(.035,M*(T?.0014+.0014*_.wind:.011+_.wind*.009)),D=(T?.45:.18)+_.wind*(T?1.7:.64),V=u*(T?.1+_.wind*.08:.56+_.wind*.36);n.radius=C*(2+D);for(let U=0;U<I;U++){let Z=El(U+rs+1),O=io(El(U+1)+V*(.83+.34*Z)),Y=(1-O)*P,q=_.dx,G=_.dy,k,N,K=El(U+2*rs+1),j=El(U+3*rs+1),et=(O-.5)*D*P;if(x){let st=w+(2*io(K-w/(2*E))-1)*E-_.x,ft=A+(2*io(j-A/(2*E))-1)*E-_.y,X=Math.hypot(st,ft),$=et/(X+P*.12);if(X<.06*E)continue;let pt=Math.sin($),rt=Math.cos($);k=_.x+st*rt-ft*pt,N=_.y+st*pt+ft*rt,q=(_.y-N)/X,G=(k-_.x)/X}else{let st=T?Math.sin(U+u*2.9)*C*3.7:0;k=w+(2*io(K+(et*q+st*G-w)/(2*E))-1)*E,N=A+(2*io(j+(et*G-st*q-A)/(2*E))-1)*E}if(Math.abs(k)>o||Math.abs(N)>a||(n.center.set(k,Y,N),f&&!t.intersectsSphere(n)))continue;let Q=m?so(.5+((k-h.x)*m[8]+(N-h.y)*m[10])/p,0,1):.5,lt=C*(.44+.58*Q+.54*Z),Ct=k-lt*D*q,at=N-lt*D*G;Math.abs(Ct)>o||Math.abs(at)>a||!nd(_,k,N,Ct,at)||(g(k,Y,N,Ct,Y+lt,at,S,.25+.34*Q+.4*Z,!1),b++)}}return b}return{configure:c,paint:l,get fields(){return i}}}var ro={cloudy:[10267583,.22,.26,0],fog:[12701659,.37,.09,0],"dense-fog":[13097441,.6,.13,0],"light-rain":[9481663,.095,.18,1],"heavy-rain":[7902641,.23,.2,1],"torrential-rain":[6850719,.39,.24,1],thunderstorm:[7964832,.32,.25,2],typhoon:[8955575,.46,.27,3],"light-snow":[13819627,.12,.12,0],"heavy-snow":[14477035,.27,.16,0],blizzard:[13360361,.51,.17,0],icing:[11787253,.16,.009,4],"sea-tide":[8378092,.21,.003,4],"high-temperature":[16760962,.16,.042,4]};function H_(){let n=new ri(Ws(),128,128,Pi);n.wrapS=n.wrapT=bi,n.minFilter=vn,n.magFilter=Ue,n.generateMipmaps=!0,n.needsUpdate=!0;let t=new Ki,e=new On(2,2);t.setIndex(e.index),t.setAttribute("position",e.attributes.position);let i=Sl+1;function s(m){let d=new Un(new Float32Array(i*3*4),4);return t.setAttribute(m,d),d}let r=s("disk"),o=s("flow"),a=s("ink"),c=s("level"),l={lattice:{value:n},focus:{value:new Mt},extent:{value:new Mt},clock:{value:0},range:{value:1},cuts:{value:new Float32Array(i*3)},light:{value:new It},flash:{value:0}},u=new Le({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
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
   }`}),h=new Te(t,u);h.frustumCulled=!1,h.renderOrder=2;let p=new It,f=new It;function g(m,d,y){l.extent.value.set(m.width*.5,m.height*.5);let b=y<=640?1:y<=2400?2:3,_=0;for(let[S,T]of d.entries()){l.cuts.value.set([T.x,T.y,T.radius*T.radius],3*S);let x=ro[T.weather];if(!x)continue;let[M,E,w,A]=x,P=A===4?1:b,I=1-(1-E)**(1/P);p.set(M);for(let C=0;C<P;C++){let D=.18+T.wind;r.setXYZW(_,T.x,T.y,T.radius,+!!T.global),o.setXYZW(_,T.dx*D,T.dy*D,T.first,T.last),a.setXYZW(_,p.r,p.g,p.b,I),c.setXYZW(_,w*(C+.23)/P,A,C,+!!T.global),_++}}t.instanceCount=_;for(let S of[r,o,a,c])S.needsUpdate=!0}function v(m,d,y,b){b?.motion===!1&&(m=0),l.clock.value=m,l.range.value=Math.max(.01,y),l.focus.value.set(d.x,d.y),l.flash.value=Li(m),l.light.value.set(16777215).lerp(f.set(b?.palette?.[2]??16777215),.33).multiplyScalar(1-.81*(b?.night??0))}return{mesh:h,configure:g,paint:v,dispose(){u.dispose(),t.dispose(),n.dispose()}}}function xh(n){let t=gh(),e,i,s="",r=0,o=0,a=!1,c=new It(9816550),l=new It(16120319),u=new It(14085119);function h(){let m=new de;for(let d of["position","color"])m.setAttribute(d,new Ie(new Float32Array(rs*6),3).setUsage(En));e=new Xn(m,new Fn({vertexColors:!0,transparent:!0,opacity:.63,depthWrite:!1})),e.frustumCulled=!1,e.renderOrder=3,i=H_(),n.add(e,i.mesh)}function p(m,d=rs){let y=d+"|"+JSON.stringify(m);y!==s&&(s=y,t.configure(m,d),a=t.fields.some(b=>ro[b.weather]),a&&(e||h(),i.configure(m,t.fields,d)),r=0,e&&(e.visible=!1,e.geometry.setDrawRange(0,0),i.mesh.visible=a))}function f(m,d,y,b,_,S,T,x,M){let{position:E,color:w}=e.geometry.attributes,A=2*r++;E.setXYZ(A,m,d,y),E.setXYZ(A+1,b,_,S);let P=M?u:T.includes("snow")||T==="blizzard"?l:c,I=M?x*1.8:x*(1-o*.53)*(P===l?1.32:1),C=P===c?I*.28:I;w.setXYZ(A,P.r*I,P.g*I,P.b*I),w.setXYZ(A+1,P.r*C,P.g*C,P.b*C)}function g(m,d,y,b,_){if(!a)return;o=_?.night??0,r=0,i.paint(m,d,y,_),t.paint(m,d,y,b,f,_);let S=e.geometry;if(e.visible=r>0,S.setDrawRange(0,r*2),r)for(let T of[S.attributes.position,S.attributes.color])T.clearUpdateRanges(),T.addUpdateRange(0,r*6),T.needsUpdate=!0}function v(){a=!1,r=0,e&&(n.remove(e,i.mesh),e.geometry.dispose(),e.material.dispose(),i.dispose())}return{configure:p,paint:g,get count(){return r},active:()=>a,dispose:v}}function _h(n,t,e){let i=Math.floor(t),s=Math.floor(e),r=i&127,o=i+1&127,a=(s&127)*128,c=(s+1&127)*128,l=t-i,u=e-s,h=l*l*(3-2*l),p=u*u*(3-2*u);return((n[a+r]*(1-h)+n[a+o]*h)*(1-p)+(n[c+r]*(1-h)+n[c+o]*h)*p)/255-.5}function id(){let n=gh(),t=new ee,e=Ws(),i=new B,s=new B,r=new B,o=Array.from({length:5},()=>[]),a,c,l,u,h,p,f=0,g,v,m,d;function y(w,A,P,I,C,D){(w!==a||c!==D)&&(c=D,a=w,n.configure(a,c==="low"?640:c==="high"?1400:1050)),l=A,u=Math.max(1,P),p=C,h=p.motion===!1?0:I,d=Li(h)}function b(w,A){let P=n.fields;for(let I=P.length-1;I>=0;I--){let C=P[I];if(C.global||(w-C.x)**2+(A-C.y)**2<=C.radius**2)return C}}function _(w,A,P,I,C){if(!(!n.fields.length||C===2))return i.set(2*(w+.5)/P-1,1-2*(A+.5)/I,C).applyMatrix4(t),b(i.x,i.z)}function S(w){if(w.global)return 1;let A=((i.x-w.x)**2+(i.z-w.y)**2)/(w.radius*w.radius);return 1-hi.smoothstep(A,.47,1)}function T(w,A,P,I,C,D){if(!n.fields.length)return;t.copy(C).invert();let V=C.elements;for(let U=0,Z=Math.min(2600,Math.floor(P*I/300));U<Z;U++){let O=U*6,Y=Math.floor((D[O]*256+D[O+1])*P/65536),q=Math.floor((D[O+2]*256+D[O+3])*I/65536),G=_(Y,q,P,I,A[q*P+Y]);if(!G||G.wind<.2||D[O+4]>255*G.wind)continue;let k=-G.dy,N=G.dx;G.weather==="typhoon"&&(k=i.x-G.x,N=i.z-G.y);let K=(k*V[0]+N*V[8])*P,j=-(k*V[1]+N*V[9])*I,et=Math.hypot(K,j)||1,Q=Math.max(0,Math.sin(U*1.53+h*(.7+G.wind*2))),lt=(69+52*(G.weather==="sea-tide"))*S(G)*Q*G.wind*(1-p.night*.68);if(!(lt<2))for(let Ct=0;Ct<2+G.wind*D[O+5]/34;Ct++){let at=Y+Math.round(Ct*K/et),st=q+Math.round(Ct*j/et);if(at<0||at>=P||st<0||st>=I||A[st*P+at]===2)break;let ft=(st*P+at)*4;w[ft]+=lt*.7,w[ft+1]+=lt*.91,w[ft+2]+=lt}}}function x(w,A,P){let I=Math.min(144,Math.ceil(A/9)),C=Math.min(88,Math.ceil(P/9));g||(g=document.createElement("canvas"),v=g.getContext("2d")),(!m||g.width!==I||g.height!==C)&&(g.width=I,g.height=C,m=v.createImageData(I,C));let D=m.data;D.fill(0);for(let V=0;V<C;V++)for(let U=0;U<I;U++){let Z=Math.floor((U+.5)*A/I),O=Math.floor((V+.5)*P/C),Y=_(Z,O,A,P,w[O*A+Z]);if(!Y||!ro[Y.weather])continue;let[q,G,k,N]=ro[Y.weather],K=(i.x-Y.x)/u,j=(i.z-Y.y)/u,et=(K*Y.dx+j*Y.dy)*8-h*(.18+Y.wind*.7),Q=(K*Y.dy-j*Y.dx)*5,lt=_h(e,et,Q),Ct=1+.54*lt+.31*_h(e,et*3.3,Q*2.4+lt)+.15*_h(e,Q*6,et*7)+(N===3?.18*Math.sin(Math.atan2(j,K)*4-Math.hypot(K,j)*44-h*2):0),at=Math.max(.18,1-i.y/(k*u+1)),st=N===2?d:0,ft=1-.64*p.night+.45*st,X=(V*I+U)*4;D[X]=(q>>16)*ft,D[X+1]=(q>>8&255)*(ft-.1*p.dusk),D[X+2]=(q&255)*(ft+.13*p.night-.19*p.dusk),D[X+3]=255*S(Y)*Math.min(.86,(G*Ct+st*.2)*Math.min(1,at))}v.putImageData(m,0,0)}function M(w,A,P,I,C){f=0;for(let D of o)D.length=0;n.fields.length&&(t.copy(I).invert(),x(w,A,P),n.paint(h,l,u,C,(D,V,U,Z,O,Y,q,G,k)=>{if(s.set(D,V,U).applyMatrix4(I),r.set(Z,O,Y).applyMatrix4(I),Math.abs(s.z)>1||Math.abs(r.z)>1)return;let N=(1+s.x)*A/2,K=(1-s.y)*P/2;if(N<0||N>=A||K<0||K>=P||s.z>w[Math.floor(K)*A+Math.floor(N)]+1e-6)return;let j=k?4:(ui(q).snow?2:0)+(G>.58?1:0);o[j].push(N,K,(1+r.x)*A/2,(1-r.y)*P/2),f++},p))}function E(w,A,P){if(n.fields.length){w.save(),w.drawImage(g,0,0,A,P),w.lineCap="round";for(let I=0;I<o.length;I++){let C=o[I];if(C.length){w.beginPath();for(let D=0;D<C.length;D+=4)w.moveTo(C[D],C[D+1]),w.lineTo(C[D+2],C[D+3]);I===4&&(w.strokeStyle="#8cbffa",w.lineWidth=7,w.globalAlpha=.34*d,w.stroke()),w.strokeStyle=I<2?"#c1dbf2":"#f4faff",w.lineWidth=[.8,1,1.4,2,1.8][I],w.globalAlpha=I===4?d:[.24,.48,.54,.84][I]*(1-.37*p.night),w.stroke()}}w.restore()}}return{set:y,waves:T,prepare:M,draw:E,at:b,sample:_,get count(){return f},get flash(){return d}}}var sd=n=>Math.min(1,Math.max(0,n)),W_=[4185343,12255231,3179007,8385279],X_=[16744992,16768116,16732180,16757281],rd=(n,t)=>t||n==="ray"||n==="computer",oo=n=>1-Math.exp(-Math.max(0,n+.009)*17);function od(n,t,e,i,s,r){if(t<0||t>.99||s<1)return;let o=e?W_:X_,a=oo(t);for(let c=0;c<s;c++){let l=c+n*31,u=l*2.399963+.22*Math.sin(l*13.2),h=.5+.5*Math.sin(l*4.33+1),p=.5+.5*Math.cos(l*3.11+1),f=i?.94*Math.sin(l*8.17+.27):.74*Math.sin(l*8.17+.27)+.22,g=Math.sqrt(1-f*f),v=Math.cos(u)*g,m=Math.sin(u)*g,d=c%5===0?12.5+3*h:5.5+7*h,y=sd(t/(.46+p*.51));if(y>=1)continue;let b=d*(.76*a+.28*y),_=b*(.018+.954*(1-(1-y)**1.94)),S=(c%5===0?.88:c%3===1?.24:.43+.24*p)*(1-.8*y),T=i?-1.5*y*y:1.95*y*y;r(v*_,f*_-T,m*_,v*b,f*b-T,m*b,S,o[c%4],(1-y*y)*(.83+.41*p))}}function ad(n,t,e,i,s,r,o,a){let c=i-t,l=s-e,u=Math.hypot(c,l);if(u<.4||a<.004)return;let h=-l/u,p=c/u;function f(g,v,m){let d=c*.16,y=l*.16,b=h*g,_=p*g;n.globalAlpha=sd(v),n.fillStyle=m,n.beginPath(),n.moveTo(t,e),n.lineTo(t+d+b,e+y+_),n.lineTo(i,s),n.lineTo(t+d-b,e+y-_),n.fill()}f(r,.14*a,o),f(Math.max(.66,r*.39),a*.78,o),f(Math.max(.37,r*.13),a,"#ffffff")}var cd=n=>Math.max(0,Math.min(1,n)),Di=n=>(n=cd(n),n*n*(3-2*n)),ld={smoke:3.02,spray:1.62,bubbles:1.75,dust:1.94,deflect:.82};function hd(n,t,e=n.underwater){if(!n.pendingImpact)return e||t<0?"bubbles":n.cue==="equipment"||n.cue==="shatter"?"deflect":n.hits>0||n.blast?"smoke":Math.abs(t)<.01?"spray":"dust"}function ud(n,t,e,i,s){if(!n||t<=0||t>=ld[n]||i<1)return;let r=n==="bubbles",o=n==="spray",a=n==="smoke",c=Math.min(i,a?18:r?13:o?10:7),l=a?11714512:o?13758975:13548458,u=a?2304825:o?9747666:10389875;for(let h=0;h<c;h++){let p=h*2.399963+e*.92,f=.5+.5*Math.sin(p*6.2),g=.5+.5*Math.cos(p*2.86),v=.025+h%3*.076+f*.06,m=t-v;if(m<=0)continue;let d=ld[n]*(h%3===1?.75:.87+.13*g)-v,y=Di(m/.24)*(1-Di((m/d-.28)/.72));if(y<.004)continue;let b=1-Math.exp(-m*1.56),_=p+m*(h%2?-.56:.66),S=.32+b*(.98+1.56*f)+m*.54,T=S*Math.cos(_),x=S*Math.sin(_);if(r){s(T,.4+m*(4+3*g),x,.32+.37*f,8642047,.58*y,p);continue}let M=h%3!==1,E=a?1.8+b*(M?3+3*g:1.5)+m*(M?1.6:.92):o?1.1+b*(2+g*3)-m*.66:.9+m*(1.25+g),w=m*(a?2.92:1.9)*(.77+.41*g),A=(.64+b*(1.15+1.39*f)+m*.64)*(a?1.19:1),P=h%4===2,I=P?l:a&&h%4===3?5464177:u,C=(P?.32:a?.68:.43)*y;s(T+w,E+Math.sin(_)*b*.63,x+w*.27,A,I,C,p+m*.31)}}var ao=new Map;function q_(n){let t=document.createElement("canvas"),e=64;t.width=t.height=e;let i=t.getContext("2d"),s=i.createImageData(e,e),r=s.data,o=(l,u)=>{let h=Math.imul(l+71,374761393)+Math.imul(u+13,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},a=(l,u,h)=>l+(u-l)*h,c=(l,u)=>{let h=Math.floor(l),p=Math.floor(u),f=Di(l-h),g=Di(u-p);return a(a(o(h,p),o(h+1,p),f),a(o(h,p+1),o(h+1,p+1),f),g)};for(let l=0;l<e;l++)for(let u=0;u<e;u++){let h=(u+.5)/e*2-1,p=(l+.5)/e*2-1,f=Math.hypot(h,p),g=.54*c(h*3,p*3)+.28*c(h*6,p*6)+.18*c(h*13,p*13),v=(1-Di((f-.15+.78*(g-.5))/.7))*(1-Di((f-.85)/.15)),m=.7+.54*g,d=47*Di((.12-p)*1.44)*Di(f*2.1)*g*1.8,y=(l*e+u)*4;r[y]=(n>>16)*m+d,r[y+1]=(n>>8&255)*m+d,r[y+2]=(n&255)*m+d,r[y+3]=255*v*(.57+g*.52)}return i.putImageData(s,0,0),t}function fd(n,t,e,i,s,r,o){if(i<.25||r<.004)return;let a=ao.get(s);a||(ao.size>=16&&ao.delete(ao.keys().next().value),ao.set(s,a=q_(s))),n.save(),n.globalAlpha=cd(r),n.translate(t,e),n.rotate(.65*Math.sin(o)),n.drawImage(a,-i,-i,2*i,2*i),n.restore()}var dd=new B,De=new B,Cl=new B,Rl=new B,yh=new B,pd=new B,Y_=new B(0,1,0),Z_=new B(1,0,0),md=new It,vh=n=>Math.max(0,Math.min(1,n));function gd(n,t,e,i,s){let{origin:r,delta:o,hue:a,style:c}=t.attributes,l=Math.min(t.instanceCount,r.count);if(!l)return;let u=1152;function h(f){f.applyMatrix4(e.matrixWorldInverse);let g=e.isPerspectiveCamera?-f.z:1;return g<=0||(f.applyMatrix4(e.projectionMatrix),Math.abs(f.z)>1)?0:(f.x=i*(1+f.x)*.5,f.y=s*(1-f.y)*.5,s*.5*e.projectionMatrix.elements[5]/g)}function p(f,g,v,m,d,y,b){n.beginPath(),n.moveTo(f,g),n.lineTo(v,m),n.strokeStyle=y,n.lineWidth=d,n.globalAlpha=vh(b),n.stroke()}n.save(),n.lineCap="round";for(let f=0;f<l&&u;f++){let g=c.getY(f),v=c.getZ(f),m=c.getX(f);if(l>1152&&f%Math.ceil(l/960)&&g!==1)continue;Cl.fromBufferAttribute(r,f);let d=h(dd.copy(Cl));if(!d)continue;let y=Math.min(Math.max(i,s),m*d);if(y<.25)continue;let{x:b,y:_}=dd;if(g!==0&&g!==5&&g!==6&&(b<-y||b>i+y||_<-y||_>s+y))continue;u--;let S="#"+md.fromBufferAttribute(a,f).getHexString();if(n.globalCompositeOperation=g===4?"source-over":"lighter",g===0||g===5||g===6){if(De.fromBufferAttribute(o,f).add(Cl),!h(De))continue;if(g===6){p(b,_,De.x,De.y,Math.max(1,y*1.45),S,v*.21),p(b,_,De.x,De.y,Math.max(.65,y*.42),S,v*.54);continue}if(g===5&&n.fill){ad(n,b,_,De.x,De.y,y,S,v);continue}p(b,_,De.x,De.y,Math.max(1,y*1.5),S,v*.14),p(b,_,De.x,De.y,Math.max(.75,y*.58),S,v*.55),p(b,_,De.x,De.y,Math.max(.54,y*.18),"#fffcf5",v*.87)}else if(g===3){Rl.fromBufferAttribute(o,f).normalize(),yh.crossVectors(Rl,Math.abs(Rl.y)>.98?Z_:Y_).normalize(),pd.crossVectors(Rl,yh),n.beginPath();let T=!0;for(let x=0;x<=32;x++){let M=x*Math.PI/16;if(De.copy(Cl).addScaledVector(yh,.91*m*Math.cos(M)).addScaledVector(pd,.91*m*Math.sin(M)),!h(De)){T=!0;continue}T?n.moveTo(De.x,De.y):n.lineTo(De.x,De.y),T=!1}n.globalAlpha=vh(v*.72),n.strokeStyle=S,n.lineWidth=Math.max(.65,y*.028),n.stroke()}else if(g===4&&n.drawImage)fd(n,b,_,y,md.getHex(),v,c.getW(f));else{let T=g===4,x=g===1,M=n.createRadialGradient(b,_,0,b,_,y);M.addColorStop(0,T?S:"#fffef2"),M.addColorStop(x?.14:.34,S+(T?"9a":x?"c0":"cb")),M.addColorStop(.64,S+(T?"43":"15")),M.addColorStop(1,S+"00"),n.globalAlpha=vh(v),n.fillStyle=M,n.fillRect(b-y,_-y,2*y,2*y),x&&y>3&&(p(b-y*.73,_,b+y*.73,_,.7,S,v*.28),p(b-y*.22,_,b+y*.22,_,.8,"#ffffff",v*.69))}}n.restore()}function Pl(n,t=!1){if(!t){let e=document.createElement("canvas");try{let i=e.getContext("webgl2",{...n,depth:!0,alpha:!0});if(i){let s=new _l({...n,canvas:e,context:i});return e.dataset.backend="webgl2",s}}catch(i){console.warn("WebGL 2 initialization failed, switching to compatibility 3D",i)}}return j_(document.createElement("canvas"))}function _d(n){return{...n,terrain:Math.min(76,n.terrain),dpr:1,reflection:0,shadow:0,detail:Math.min(18,n.detail),medium:Math.min(72,n.medium),weather:0,puffs:128,trails:900,waves:24,segments:16,labels:Math.min(42,n.labels)}}function J_(n,t,e,i){function s(r,o,a,c,l,u,h){if(u<=l)return;let p=(o.x-r.x)/(o.y-r.y),f=(o.z-r.z)/(o.y-r.y),g=(c.x-a.x)/(c.y-a.y),v=(c.z-a.z)/(c.y-a.y);for(let m=l;m<u;m++){let d=m+.5-r.y,y=m+.5-a.y,b=r.x+d*p,_=a.x+y*g,S=r.z+d*f,T=a.z+y*v;if(_<b){let A=b,P=S;b=_,_=A,S=T,T=P}let x=Math.max(0,Math.ceil(b-.5)),M=Math.min(n,Math.ceil(_-.5));if(x>=M)continue;let E=(T-S)/(_-b),w=S+(x+.5-b)*E;for(let A=m*n+x,P=m*n+M;A<P;A++,w+=E)w<i[A]&&w>=-1&&w<=1&&(i[A]=w,e[A]=h)}}return function(o,a,c,l){if(o.y>a.y){let f=o;o=a,a=f}if(a.y>c.y){let f=c;c=a,a=f}if(o.y>a.y){let f=o;o=a,a=f}let u=Math.max(0,Math.ceil(o.y-.5)),h=Math.ceil(a.y-.5),p=Math.min(t,Math.ceil(c.y-.5));u>=p||(h>u&&s(o,a,o,c,u,Math.min(h,p),l),h<p&&s(a,c,o,c,Math.max(h,u),p,l))}}var K_=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,xd=new It,os;function Mh(n){if(n<=0)return 0;if(n>=1)return 255;if(!os){os=new Uint8Array(16385);for(let e=0;e<os.length;e++)os[e]=xd.setRGB(e/16384,0,0).getHex()>>>16}let t=n*16384|0;return os[t]===os[t+1]?os[t]:xd.setRGB(n,0,0).getHex()>>>16}function bh(n,t){let e=Mh(n.r)<<16|Mh(n.g)<<8|Mh(n.b),i=Math.round(t*255);return K_?i<<24|(e&255)<<16|e&65280|e>>>16:e<<8|i}function $_(n,t,e,i,s,r,o,a,c=0,l){let u=Math.min(2048,Math.floor(e*i/350)),h=Math.min(e*.34,i*.58);for(let p=0;p<u;p++){let f=p*5,g=s[f]*i/256+s[f+1]*i/65536|0,v=(s[f+2]+s[f+3]-255)/255,m=r+h*v|0;if(m+6<0||m>=e)continue;let d=l?.(m,g,e,i,t[g*e+Math.max(0,m)]),y=1-Math.abs(v),b=s[f+4]/255,S=(.72+.28*Math.cos(c*(1+3*(d?.wind??.13))+p*1.61))*o*(1-.9*(d?.cover??0))*y*y*(1-.79*g/i)*(.17+.83*b*b);for(let T=Math.max(0,m),x=Math.min(e,m+1+b*5);T<x;T++){let M=g*e+T;t[M]!==2&&(n[M*4]+=S*a.r,n[M*4+1]+=S*a.g,n[M*4+2]+=S*a.b)}}}function j_(n){let t=n.getContext("2d");if(!t)throw Error("Canvas 2D unavailable");n.dataset.backend="cpu";let e=new ee,i=new ee,s=new ee,r=new B,o=new B,a=new B,c=new B,l=new It,u=new It,h=new It,p=new ne,f=new B(-.46,.82,.34).normalize(),g=[],v=new ln,m=new Xe,d=1,y,b,_,S,T,x,M,E,w,A,P=!1,I=[];function C(q){let G=I.length===q.length;I.length=q.length;for(let k=0;k<q.length;k++){let N=q[k],K=I[k]??={},j=N.instanceMatrix?.version,et=N.instanceColor?.version,Q=N.count,lt=N.material.opacity;(K.mesh!==N||K.matrix!==j||K.color!==et||K.count!==Q||K.opacity!==lt||!K.world?.equals(N.matrixWorld))&&(G=!1,K.mesh=N,K.matrix=j,K.color=et,K.count=Q,K.opacity=lt,(K.world??=new ee).copy(N.matrixWorld))}return G}function D(q){return!q||y*b>21e5?(P=!1,null):(A??={vp:new ee,color:new Uint32Array(y*b),water:new Float32Array(y*b),terrain:new Float32Array(y*b)},A)}function V(q,G,k,N,K){E!==K&&(P=!1),E=K,w=E.motion===!1?0:N,M??=id(),M.set(q,G,k,w,E,n.dataset.quality),f.fromArray(E.solar),f.y=Math.max(.12,f.y),f.normalize()}function U(q,G){A=null,P=!1,y=n.width=Math.max(1,Math.floor(q*d)),b=n.height=Math.max(1,Math.floor(G*d)),_=t.createImageData(y,b),T=new Uint32Array(_.data.buffer),S=new Float32Array(y*b),x=J_(y,b,T,S)}function Z(q,G){let k=s.elements,N=y*.5,K=b*.5;if(k[3]===0&&k[7]===0&&k[11]===0&&k[15]===1&&G)for(let j=0,et=0;et<G.length;j++,et+=3){let Q=G[et],lt=G[et+1],Ct=G[et+2],at=g[j]??=new B;at.x=(1+(k[0]*Q+k[4]*lt+k[8]*Ct+k[12]))*N,at.y=(1-(k[1]*Q+k[5]*lt+k[9]*Ct+k[13]))*K,at.z=k[2]*Q+k[6]*lt+k[10]*Ct+k[14]}else{let j=G?G.length/3:q.count;for(let et=0;et<j;et++){let Q=g[et]??=new B;G?Q.fromArray(G,et*3):Q.fromBufferAttribute(q,et),Q.applyMatrix4(s),Q.x=(1+Q.x)*N,Q.y=(1-Q.y)*K}}}function O(q,G){q.save();for(let k of G){let N=k.geometry,K=N.attributes.position,j=N.attributes.color;s.multiplyMatrices(e,k.matrixWorld),q.globalAlpha=k.material.opacity;for(let et=N.drawRange.start,Q=Math.min(K.count,et+N.drawRange.count,et+8e3);et+1<Q;et+=2)o.fromBufferAttribute(K,et).applyMatrix4(s),a.fromBufferAttribute(K,et+1).applyMatrix4(s),!(Math.abs(o.z)>1||Math.abs(a.z)>1)&&(q.strokeStyle=(j?h.fromBufferAttribute(j,et):k.material.color).getStyle(),q.beginPath(),q.moveTo((1+o.x)*y/2,(1-o.y)*b/2),q.lineTo((1+a.x)*y/2,(1-a.y)*b/2),q.stroke())}q.restore()}function Y(q,G,k=!1){if(!_)return;q.updateMatrixWorld(),G.updateMatrixWorld(),e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),P&&!A.vp.equals(e)&&(P=!1),v.setFromProjectionMatrix(e);let N=[],K=[],j=[],et=[];q.traverseVisible(st=>{if(st.isLineSegments&&j.push(st),!st.isMesh)return;let ft=st.geometry;st.userData.surface?N.push(st):ft.isInstancedBufferGeometry&&ft.attributes.style&&ft.attributes.origin?et.push(ft):st.material.isShaderMaterial||K.push(st)});let Q=N.find(st=>st.userData.surface==="water")?.material.uniforms;function lt(st){let ft=st.geometry,X=st.material,$=ft.attributes.position,pt=ft.attributes.color;if(!$||!$.count||!X.visible)return;let rt=st.userData.surface==="water",ut=ft.attributes.paintRole,Ut=ut&&X.userData.appearance.value,Lt=E?.dusk??Ut?.x??0,Rt=E?.night??Ut?.y??0,Dt=new B,Wt=ft.index?.array,H=ft.drawRange.start,ce=Math.min(H+ft.drawRange.count,Wt?.length??$.count),wt=!$.isInterleavedBufferAttribute&&$.itemSize===3&&!$.normalized&&!$.isFloat16BufferAttribute?$.array:null,Kt=!rt&&X.isMeshBasicMaterial&&!ut;ft.boundingSphere||ft.computeBoundingSphere();for(let St=0,me=st.isInstancedMesh?st.count:1;St<me;St++){if(st.isInstancedMesh){if(st.getMatrixAt(St,i),i.premultiply(st.matrixWorld),!v.intersectsSphere(m.copy(ft.boundingSphere).applyMatrix4(i)))continue}else i.copy(st.matrixWorld);!Kt&&!rt&&p.getNormalMatrix(i);let Vt=Kt?null:M?.at(i.elements[12],i.elements[14]);ut&&Dt.setFromMatrixPosition(i).sub(G.position).normalize(),s.multiplyMatrices(e,i),Z($,wt),st.instanceColor?st.getColorAt(St,u):u.copy(X.color??Q.sea.value);for(let Xt=H;Xt+2<ce;Xt+=3){let F=Wt?Wt[Xt]:Xt,R=Wt?Wt[Xt+1]:Xt+1,tt=Wt?Wt[Xt+2]:Xt+2,yt=g[F],_t=g[R],bt=g[tt];if(Math.max(yt.z,_t.z,bt.z)>1)continue;let Tt=Math.min(yt.y,_t.y,bt.y),mt=Math.max(yt.y,_t.y,bt.y);if(mt<=.5||Tt>=b||Math.ceil(Tt-.5)===Math.ceil(mt-.5))continue;let gt=Math.min(yt.x,_t.x,bt.x),Pt=Math.max(yt.x,_t.x,bt.x);if(Pt<=.5||gt>=y||Math.ceil(gt-.5)===Math.ceil(Pt-.5))continue;if(h.copy(u),Kt){pt&&X.vertexColors&&h.multiply(l.fromBufferAttribute(pt,F)),x(yt,_t,bt,bh(h,X.opacity));continue}let W=M&&st.userData.surface?M.at(($.getX(F)+$.getX(R)+$.getX(tt))/3,($.getZ(F)+$.getZ(R)+$.getZ(tt))/3):Vt,xt=M?W?.cover??0:Ut?.z??0,dt=W?.weather==="thunderstorm"?M.flash:0;if(rt){let Et=$.getY(F)>0||$.getY(R)>0||$.getY(tt)>0;if(h.multiplyScalar(Q.tint.value*(Et?1.65:1)*(1-.32*xt)),W?.weather==="aurora"){let ot=.5+.38*Math.sin((yt.x+_t.x+bt.x)/y*2.7+w*.12);h.g+=ot*.044,h.b+=ot*.032}dt&&h.lerp(Q.haze.value,.34*dt);let z=Math.min(1,Math.max(0,1-(yt.y+_t.y+bt.y)/(3*b)));h.lerp(Q.haze.value,(.17+.17*xt)*z**3)}else{if(ut){let Et=ut.getX(F);Et!==7&&h.fromBufferAttribute(pt,F),o.fromBufferAttribute($,F),a.fromBufferAttribute($,R),c.fromBufferAttribute($,tt),r.crossVectors(a.sub(o),c.sub(o)).applyNormalMatrix(p),r.dot(Dt)>0&&r.negate();let z=.46+.31*r.y,ot=Math.max(0,r.dot(f))*(1-.49*xt),vt=.061*Math.pow(1+r.dot(Dt),3),Nt=1-Rt*.65+dt*.42,ct=Lt*(1-xt*.63);Et!==7?(h.r=(h.r*(z*.92+ot*(1+.56*ct))+vt)*Nt,h.g=(h.g*(z+ot*(1-.32*ct))+vt)*Nt,h.b=(h.b*(z*1.13+ot*(1-.71*ct))+vt)*Nt,Et===6&&(h.r+=.094,h.g+=.049,h.b+=.04)):h.multiplyScalar(1-Rt*.37)}else pt&&X.vertexColors&&h.multiply(l.fromBufferAttribute(pt,F));if(!ut&&!X.isMeshBasicMaterial)if(o.fromBufferAttribute($,F),a.fromBufferAttribute($,R),c.fromBufferAttribute($,tt),r.crossVectors(a.sub(o),c.sub(o)).applyNormalMatrix(p),E){let Et=(.21+.4*Math.max(0,r.y))*(1-.8*Rt)*(1-.23*xt)+dt*.48,z=.56*E.palette[4]*Math.max(0,r.dot(f))*(1-.69*xt);h.r*=Et*(.92-.19*Rt)+z*(1+.42*Lt),h.g*=Et+z*(1-.32*Lt),h.b*=Et*(1.13+.38*Rt)+z*(1-.66*Lt)}else h.multiplyScalar(.55+1.18*Math.max(0,r.dot(f)))}x(yt,_t,bt,bh(h,rt?Q.alpha.value:X.opacity))}}}function Ct(st){if(!Q?.windField||Q.alpha.value<=0)return;let ft=r.copy(Q.solar.value).transformDirection(G.matrixWorldInverse),X=E?.weather==="full-moon",$=y*(X?dh(E.solar,G):.5+Math.max(-.47,Math.min(.47,.285*ft.x/Math.max(.46,-ft.z)))),pt=X?225:186*(1-.58*(E?.night??0))*(.21+.79*hi.smoothstep(-ft.z,-.36,.65)),rt=Q.windField.value.image.data;M?.waves(_.data,st,y,b,e,rt),$_(_.data,st,y,b,rt,$,pt,Q.lightTint.value,w,M?.sample)}let at=D(k);if(at&&k==="replay"&&!C(K)&&(P=!1),at&&P)T.set(at.color),Ct(at.water),M?.prepare(at.terrain,y,b,e,G);else{if(Q){let st=Q.high.value,ft=Q.haze.value;for(let X=0;X<64;X++)T.fill(bh(h.copy(st).lerp(ft,Math.min(1,X/28)),1),Math.floor(X*b/64)*y,Math.floor((X+1)*b/64)*y)}else T.fill(0);S.fill(2);for(let st of N)st.userData.surface==="water"&&lt(st);at?at.water.set(S):Ct(S);for(let st of N)st.userData.surface!=="water"&&lt(st);at&&at.terrain.set(S),M?.prepare(S,y,b,e,G),S.fill(2);for(let st of K)lt(st);if(at){for(let st=0;st<S.length;st++)(S[st]!==2||at.terrain[st]!==at.water[st])&&(at.water[st]=2);at.vp.copy(e),at.color.set(T),P=!0,Ct(at.water)}}if(t.putImageData(_,0,0),M?.draw(t,y,b),at&&k==="replay"&&j.length){if(!at.lines){let X=document.createElement("canvas");X.width=y,X.height=b,at.lines={vp:new ee,layer:X,ctx:X.getContext("2d")}}let st=at.lines,ft="";for(let X of j){let $=X.geometry.drawRange;ft+=X.id+":"+X.material.opacity+":"+$.start+":"+$.count+"/"}(st.id!==ft||!st.vp.equals(e))&&(st.ctx.clearRect(0,0,y,b),O(st.ctx,j),st.vp.copy(e),st.id=ft),t.drawImage(st.layer,0,0)}else O(t,j);for(let st of et)gd(t,st,G,y,b)}return{software:!0,domElement:n,shadowMap:{},setPixelRatio(q){d=Math.min(q,1)},getPixelRatio(){return d},setSize:U,setClimate:V,get weatherCount(){return M?.count??0},render:Y,forceContextLoss(){},dispose(){n.width=n.height=0,_=T=S=x=M=E=A=null,g.length=0}}}var fi=Object.freeze({low:Object.freeze({name:"low",density:.44,dpr:1,terrain:96,terrainSlots:2,reflection:0,shadow:0,detail:0,medium:96,nearPx:1/0,midPx:18,wrecks:200,labels:42,weather:640,puffs:512,trails:2500,waves:48,segments:12,farHz:6}),standard:Object.freeze({name:"standard",density:1,dpr:1.45,terrain:190,terrainSlots:3,reflection:384,shadow:1,detail:144,medium:384,nearPx:18,midPx:8,wrecks:420,labels:82,weather:2400,puffs:2304,trails:1e4,waves:144,segments:24,farHz:10}),high:Object.freeze({name:"high",density:1.5,dpr:1.8,terrain:288,terrainSlots:3,reflection:640,shadow:2,detail:320,medium:800,nearPx:11,midPx:6,wrecks:800,labels:130,weather:4200,puffs:4800,trails:24e3,waves:320,segments:36,farHz:15})});function yd(n){return Object.hasOwn(fi,n)?fi[n]:fi.standard}function vd(){let n=0,t=0;return{reset(e,i){n=e==="display"?0:1e3/(+e==30?30:+e==120?120:60),t=i+n},due(e){if(!n)return!0;let i=e+.5-t;return i<0?!1:(t+=(Math.floor(i/n)+1)*n,!0)}}}function Md(n,{basis:t,center:e,width:i,height:s,vertical:r,zoom:o},a){let{s:c,c:l,k:u,up:h,down:p}=t,f=u*o,g=[],v=[],m=[];for(let _ of n){let S=_.z*r,T=_.x-e.x,x=_.y-e.y,M=(T*l-x*c)*f,E=((T*c+x*l)*p-S*h)*f,w=Math.max(1,_.form?.length??1)*_.size*f,A=w*3+3;if(Math.abs(M)>i/2+A||Math.abs(E)>s/2+A)continue;let P=(_.selected?1e6:0)+w/(1+Math.abs(M)/i+Math.abs(E)/s),I={..._,px:M,py:E,worldY:S,lod:"far",extent:w,far:!0,rank:P};if(_.wreck){m.push(I);continue}g.push(I),_.form&&!_.symbol?.shadow&&(_.selected||w*2.8>=a.midPx)&&v.push(I)}v.sort((_,S)=>S.rank-_.rank);let d=0,y=0;for(let _ of v){if(d>=a.detail&&y>=a.medium)break;let S=_.form.kind==="city";if(d<a.detail&&(_.selected||_.extent*2.8>=a.nearPx)&&(!S||a.shadow===2))_.lod="near",d++;else if(y<a.medium&&(!S||a.shadow>0))_.lod="medium",y++;else continue;_.far=!1}let b=0;if(m.length){let _=new Set;m.sort((S,T)=>T.rank-S.rank);for(let S of m){let T=Math.floor(S.px/10)+":"+Math.floor(S.py/10);!S.selected&&(b>=a.wrecks||_.has(T))||(_.add(T),g.push(S),b++)}}return{visible:g,detailed:d,medium:y,wrecks:b,culled:n.length-g.length}}function bd(n,t){let e=n.length,i=n[0]?.length??0;if(i<=t+1&&e<=t+1)return n;let s=Math.min(e-1,t),r=Math.min(i-1,t);return Array.from({length:s+1},(o,a)=>{let c=n[Math.round(a*(e-1)/(s||1))];return Array.from({length:r+1},(l,u)=>c[Math.round(u*(i-1)/(r||1))])})}function Sd(){let n=new Map,t,e=0;function i(){for(let r of n.values())for(let o of r)o.dispose();n.clear(),t=void 0}function s(r,o,a,c){t!==r&&(i(),t=r);let l=n.get(o);for(l?(e++,n.delete(o)):l=c(),n.set(o,l);n.size>a;){let u=n.keys().next().value;for(let h of n.get(u))h.dispose();n.delete(u)}return l}return{get:s,clear:i,get hits(){return e}}}var Il=Sl+1;function wd(n){let t=new Float32Array(4*Il),e=new Float32Array(4*Il);n.zoneArea={value:t},n.zoneSea={value:e},n.zoneCount={value:0};let i;return s=>{if(s===i)return;i=s;let r=Al(s);n.zoneCount.value=r.length,r.forEach((o,a)=>{let{cover:c,wind:l}=ui(o.weather),u=o.bearing*Math.PI/180,h=o.weather==="typhoon"?1:o.weather==="icing"?2:o.weather==="sea-tide"?3:o.weather==="thunderstorm"?4:/rain/.test(o.weather)?5:o.weather==="aurora"?6:o.weather==="full-moon"?7:0;t.set([o.x,o.y,o.global?-1:o.radius*o.radius,h],a*4),e.set([c,l,Math.sin(u),-Math.cos(u)],a*4)})}}var Sh=`
uniform int zoneCount;
uniform vec4 zoneArea[${Il}],zoneSea[${Il}];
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
}`;var Q_=0;function Td(n,t,e,i,s){let r=t.uniforms,o=wd(r);r.flash={value:0},r.stormLight={value:0},r.skyFlow={value:new Mt},r.night={value:0};let a=new ri(Ws(),128,128,Pi);a.wrapS=a.wrapT=bi,a.minFilter=vn,a.magFilter=Ue,a.generateMipmaps=!0,a.needsUpdate=!0,r.windField={value:a};for(let k of["high","haze","lightTint","sea"])r[k]={value:new It};r.solar={value:new B},r.cover={value:0},r.range={value:1},r.focus={value:new B};let c=new Te(new On(2,2),new Le({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec3 ray;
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
  }`}));c.frustumCulled=!1,c.renderOrder=-100,n.add(c),n.fog=new mr;let l=document.createElement("div");l.className="receiver-glass",l.style.cssText=`position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1;
 background:repeating-linear-gradient(0deg,#0b061534 0 1px,#efddff08 1px 2px,transparent 2px 4px),
 radial-gradient(ellipse at center,transparent 43%,#34155744 76%,#10071eec 107%),
 linear-gradient(90deg,#45167992,transparent 13% 87%,#54167886),
 linear-gradient(0deg,#3d116e9c,transparent 15% 85%,#53197473);
 box-shadow:inset 0 0 5vmin #13072199,inset 0 0 1.3vmin #07040de0`;let u=document.createElement("div");u.style.cssText="position:absolute;inset:-22% 0 100% 0;background:linear-gradient(0deg,transparent,#ccbbff06 60%,#e9bbff15 83%,transparent 84%,#dac6ff07 90%,transparent)",l.append(u);let h=u.animate([{transform:"translateY(0)"},{transform:"translateY(650%)"}],{duration:11400,iterations:1/0}),p=document.createElement("canvas");p.width=p.height=96;let f=p.getContext("2d"),g=f.createImageData(96,96);for(let k=0;k<g.data.length;k+=4){let N=(Math.sin(k*91.13)*43133.46%1+1)*127;g.data.set([N,N,N,255],k)}f.putImageData(g,0,0);let v=document.createElement("div");v.style.cssText="position:absolute;inset:-22px;opacity:.113;background-image:url("+p.toDataURL()+")",l.append(v),s.append(l);let m=v.animate([{transform:"translate(-20px,-18px)"},{transform:"translate(22px,21px)"}],{duration:426,easing:"steps(6)",iterations:1/0}),d=l.animate([{offset:0,backgroundColor:"transparent"},{offset:.342,backgroundColor:"transparent"},{offset:.352,backgroundColor:"#9c74d916"},{offset:.357,backgroundColor:"transparent"},{offset:.91,backgroundColor:"transparent"},{offset:.919,backgroundColor:"#b299ec14"},{offset:.933,backgroundColor:"transparent"},{offset:1,backgroundColor:"transparent"}],{duration:13600,iterations:1/0}),y=!0,b=new It(6648966),_=s.querySelector("canvas"),S="ama-rx-"+ ++Q_,T="http://www.w3.org/2000/svg",x=document.createElementNS(T,"svg");x.setAttribute("width","0"),x.setAttribute("height","0"),x.style.cssText="position:absolute;pointer-events:none",x.setAttribute("aria-hidden","true"),s.append(x);function M(k,N,K){let j=document.createElementNS(T,N);for(let[et,Q]of Object.entries(K))j.setAttribute(et,Q);return k.append(j),j}let E=M(x,"filter",{id:S,x:0,y:0,width:1,height:1}),w=M(E,"feOffset",{in:"SourceGraphic",result:"shifted"}),A=M(E,"feFlood",{"flood-color":"white",y:"35%",height:"2.2%",result:"mask"});M(E,"feComposite",{in:"shifted",in2:"mask",operator:"in",result:"line"}),M(E,"feComposite",{in:"line",in2:"SourceGraphic",operator:"over",result:"signal"});let P=M(E,"feOffset",{in:"signal",result:"lag"});M(E,"feColorMatrix",{in:"lag",values:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"red"}),M(E,"feColorMatrix",{in:"signal",values:"0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",result:"gb"}),M(E,"feBlend",{in:"red",in2:"gb",mode:"screen"});let I=0,C=0,D=0,V="";function U(){if(!_||!y||!D||V==="low"||document.hidden){I=0;return}let k=++C;A.setAttribute("y",18+k*31%62+"%"),w.setAttribute("dx",D*(V==="high"?7:4)*(k%2?1:-1)),P.setAttribute("dx",D*(V==="high"?1.8:1)),_.style.filter="url(#"+S+")",I=setTimeout(()=>{_.style.filter="",I=setTimeout(U,3800+k*1571%4200)},V==="high"?112:78)}function Z(k,N,K){let j=Math.min(1,Math.max(0,Number(k)||0)),et=!!(j&&N&&!document.hidden);if(!(V===K&&D===j&&y===et&&(!et||V==="low"||I))){if(V=K,D=j,l.hidden=!D,l.style.opacity=String(D),y!==et){y=et;for(let Q of[m,d,h])et?Q.play():(Q.pause(),Q.currentTime=0)}m.playbackRate=V==="low"?.35:V==="high"?1.2:.85,et&&V!=="low"?I||(I=setTimeout(U,2600)):I&&(clearTimeout(I),I=0,_&&(_.style.filter=""))}}let O=new It(12168663),Y=new It(6837355);function q(k,N,K,j=!0,et=!0,Q="standard"){Z(j,et,Q),o(k);let lt=td(k,N),{palette:Ct,cover:at,fog:st,storm:ft,snow:X,night:$,dusk:pt,wind:rt,bearing:ut}=lt,Ut=ut*Math.PI/180;return["high","haze","lightTint","sea"].forEach((Lt,Rt)=>r[Lt].value.set(Ct[Rt])),b.set(8556701).multiplyScalar(1-.89*$-.26*pt),r.haze.value.lerp(b,at*.86),r.high.value.lerp(b,at*.55),r.solar.value.fromArray(lt.solar),r.cover.value=at,r.night.value=$,r.skyFlow.value.set(Math.sin(Ut),-Math.cos(Ut)).multiplyScalar(.008+rt*.087),r.focus.value.set(N.x,0,N.y),r.range.value=Math.max(K,1),n.fog.color.copy(r.haze.value),n.fog.density=(st?1.32:.25+at*.45)/r.range.value,e.color.copy(r.lightTint.value),e.position.copy(r.solar.value),e.position.y=Math.max(.12,e.position.y),i.color.set(14085631).lerp(O,pt),i.groundColor.set(6452611).lerp(Y,pt),lt.key=e.intensity=Ct[4]*(1-at*.78),lt.fill=i.intensity=Ct[4]*(X?1.29:ft?.67:1.01),lt.motion=et,lt}function G(k,N){r.flash.value=k.motion?Li(N):0,r.stormLight.value=k.flash=k.weather==="thunderstorm"?r.flash.value:0,e.intensity=k.key+.81*k.flash,i.intensity=k.fill+1.02*k.flash,r.clock.value=N*.8}return{set:q,tick:G,dispose(){clearTimeout(I),x.remove(),_&&(_.style.filter=""),m.cancel(),d.cancel(),h.cancel(),l.remove(),a.dispose(),c.geometry.dispose(),c.material.dispose(),n.remove(c)}}}function Ad(n,t,e){let i=n[0]?.length??0,s=n.length*i,r=s<=65535?Uint16Array:Uint32Array;function o(l){let u=new Uint32Array(s),h=[],p=[],f=[];function g(v){if(!u[v]){let m=n[Math.floor(v/i)][v%i];h.push(m.x,l?Math.max(0,m.z):m.kind==="shallow"?.02:0,m.y),l&&(e.set(t?m.road?11573364:m.kind==="river"?4102328:m.z<=0?14073734:m.z>28?11318956:m.z>12?7898731:4618595:4217447),p.push(e.r,e.g,e.b)),u[v]=h.length/3}f.push(u[v]-1)}return{vertex:g,finish:()=>({position:new Float32Array(h),colors:new Float32Array(p),indices:new r(f)})}}let a=o(!0),c=o(!1);for(let l=1;l<n.length;l++)for(let u=1;u<i;u++){let h=l*i+u,p=h-i-1,f=n[l-1][u-1].z<=0&&n[l][u].z<=0,g=f&&n[l-1][u].z<=0?c:a,v=f&&n[l][u-1].z<=0?c:a;g.vertex(p),g.vertex(h),g.vertex(p+1),v.vertex(p),v.vertex(h-1),v.vertex(h)}return[a.finish(),c.finish()]}var Ed={type:"change"},Th={type:"start"},Rd={type:"end"},Ll=new Xi,Cd=new gn,ty=Math.cos(70*hi.DEG2RAD),ke=new B,hn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,Dl=class extends Vr{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ye,this._lastTargetPosition=new B,this._quat=new Ye().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new B,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new B,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ny.bind(this),this._onPointerDown=ey.bind(this),this._onPointerUp=iy.bind(this),this._onContextMenu=hy.bind(this),this._onMouseWheel=oy.bind(this),this._onKeyDown=ay.bind(this),this._onTouchStart=ly.bind(this),this._onTouchMove=cy.bind(this),this._onMouseDown=sy.bind(this),this._onMouseMove=ry.bind(this),this._interceptControlDown=uy.bind(this),this._interceptControlUp=fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ed),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ke.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<ty?this.object.lookAt(this.target):(Cd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(Cd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent(Ed),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hn/60*this.autoRotateSpeed*t:hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ey(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ny(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function iy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rd),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function sy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case Ei.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case Ei.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Th)}function ry(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function oy(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Rd))}function ay(n){this.enabled!==!1&&this._handleKeyDown(n)}function ly(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Th)}function cy(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function hy(n){this.enabled!==!1&&n.preventDefault()}function uy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lo=[["#91a29e","#626f72","#b1bdbb","#20272c","#505d62","#897e69","#233b47","#6897bc","#9b5134","#c4c7bf","#171f22"],["#575d60","#45494b","#787e7c","#191c1c","#393e41","#585552","#22333d","#7296b6","#955535","#9c9b8e","#13171b"],["#737681","#52545f","#999995","#24252b","#42434e","#746359","#2d3643","#7ca2c1","#974a36","#b5afa6","#191c24"]],dy={ally:["#488bbc","#548fb6","#6597c2"],enemy:["#d87a40","#ca723d","#e5824a"],neutral:["#dcb04c","#c9a04c","#dfb150"]};function Nl(n,t){return dy[t]?.[n]??"#8b989d"}var co=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function py(n){let t=n+252521|0;return t=Math.imul(t^t>>>15,461845907),t=Math.imul(t^t>>>13,2246822507),((t^t>>>16)>>>0)/4294967296}var TS=Float32Array.from({length:65536},(n,t)=>py(t));var Ah=["hull","facet","light","ink","steel","deck","glass","mark","tip","white","shadow"],my=lo[0];function Pd(){let n=[],t=[],e=new B,i=new Ye;function s(p,f,g,v="hull"){n.push(...p,...f,...g),t.push(v)}function r(p,f,g,v,m){s(p,f,g,m),s(p,g,v,m)}function o(p,f="hull"){let g=p[0].length;for(let v=1;v<p.length;v++)for(let m=0;m<g;m++){let d=(m+1)%g;r(p[v-1][m],p[v-1][d],p[v][d],p[v][m],typeof f=="function"?f(m,v):f)}for(let v of[p[0],p.at(-1)])for(let m=2;m<g;m++)s(v[0],v[m-1],v[m],typeof f=="function"?f(0,0):f)}function a(p,f,g,v,m,d,y="steel",b=1){o([0,1].map(_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,T])=>[p+S*v*.5*(_?b:1),f+_*m,g+T*d*.5*(_?b:1)])),y)}function c(p,f,g,v="ink",m=4){e.set(...f).sub(new B(...p)).normalize(),i.setFromUnitVectors(new B(0,1,0),e),o([p,f].map(d=>Array.from({length:m},(y,b)=>{let _=(b+.5)*Math.PI*2/m;return new B(Math.cos(_)*g,0,Math.sin(_)*g).applyQuaternion(i).add(new B(...d)).toArray()})),v)}function l(p,f,g,v,m,d,y="hull"){o([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([b,_])=>Array.from({length:10},(S,T)=>{let x=T*Math.PI/5;return[p+v*_*Math.cos(x),f+m*_*Math.sin(x),g+b*d]})),y)}function u(p,f,g,v){a(p,f,g,.18*v,.13*v,1.4*v,"white"),a(p,f+.06*v,g-.14*v,1.4*v,.055*v,.28*v,"light"),a(p,f+.09*v,g+.55*v,.64*v,.06*v,.14*v,"mark"),a(p,f+.12*v,g-.27*v,.12*v,.035*v,.27*v,"ink")}function h(p=my){let f=new de,g=[],v=new It;for(let m of t){let d=Ah.indexOf(m);v.set(d<0?m:p[d]);for(let y=0;y<3;y++)g.push(v.r,v.g,v.b)}return f.setAttribute("position",new Qt(n,3)),f.setAttribute("color",new Qt(g,3)),f.userData.roles=t,f.computeVertexNormals(),f.computeBoundingBox(),f}return{positions:n,materials:t,tri:s,quad:r,skin:o,box:a,tube:c,spindle:l,plane:u,geometry:h}}var tn=[-1,1];function ls(n,t){let e=[];if(!n.length)return e;let i=n.reduce((o,a)=>o+a.count,0),s=n.slice(0,t),r=Math.min(i,t);for(let[o,a]of s.entries()){let c=Math.min(a.count,r-s.length+o+1,Math.max(1,Math.round(a.count*t/i)));for(let l=0;l<c;l++)e.push({...a,cluster:a.count>c});r-=c}return e}var Ni=(n,t)=>n-(t-1)/2,Id={"repair-station":"steel","supply-station":"facet","damage-control-station":"white"};function cs(n,t,e,i,s,r,o=0,a=-1){let{kind:c,barrels:l,cluster:u}=t,h=(_,S,T)=>[e+r*(a*_+o*T),i+S*r,s+r*(a*T-o*_)],p=(_,S,T,x,M,E,w,A=1)=>n.box(...h(_,S,T),r*(o?E:x),r*M,r*(o?x:E),w,A),f=(_,S,T,x,M=5)=>n.tube(h(..._),h(...S),r*T,x,M),g=Math.min(8,l),v=(_,S)=>Ni(_,S)*Math.min(.242,.728/S),m=c==="lobbed",d=c==="ray";if(c==="runway"||c==="parking-stand"||c==="preparation-area"){p(0,0,0,.95,.025,.85,"steel");for(let _ of tn)p(.32*_,.024,0,.04,.013,.63,"white");p(0,.024,-.3,.65,.012,.046,"light");return}if(p(0,0,0,.89,.11,.72,"ink",.9),t.support){if(c==="catapult"){p(0,.11,0,.29,.16,.7,"steel");for(let _ of tn)p(.12*_,.26,.12,.07,.08,1.28,"light");p(0,.34,-.29,.28,.05,.18,"facet")}else if(c==="smoke-generator"||c==="bubble-launcher"||c==="flare"){for(let _=-1;_<=1;_++)f([_*.22,.08,-.16],[_*.22,.54,.16],.114,"steel");for(let _=-1;_<=1;_++)f([_*.22,.54,.16],[_*.22,.63,.22],.112,"white")}else c==="searchlight"||c==="night-observation"?(p(0,.1,0,.24,.32,.29,"steel"),f([0,.52,-.25],[0,.52,.17],.3,"light",8),f([0,.52,.17],[0,.52,.26],.25,"glass",8)):/signal|electronic|remote|observation|spotter/.test(c)?(f([0,.08,0],[0,.89,0],.08,"steel"),p(0,.54,0,1.05,.28,.15,"light",.88),p(0,.6,.078,.89,.09,.025,"ink")):/boat/.test(c)?(p(0,.1,0,.51,.24,1.18,"white",1.17),p(0,.34,0,.43,.02,.93,"deck")):(p(0,.11,0,.94,.46,.68,"facet",.92),p(0,.57,0,.88,.065,.64,"light"),p(0,.636,0,.26,.014,.63,Id[c]??"steel"),(c==="repair-station"||c==="damage-control-station")&&p(0,.637,0,.62,.015,.23,Id[c]));return}if(!u&&l>8){p(0,.11,0,.94,.29,.78,"facet",.9),p(0,.4,0,.85,.035,.7,"ink");let _=Math.min(l,36),S=Math.ceil(Math.sqrt(_)),T=Math.ceil(_/S);for(let x=0;x<_;x++){let M=Ni(x%S,S)*.79/S,E=Ni(Math.floor(x/S),T)*.65/T,w=.53/S,A=.43/T;n.quad(h(M-w/2,.438,E-A/2),h(M+w/2,.438,E-A/2),h(M+w/2,.438,E+A/2),h(M-w/2,.438,E+A/2),"light")}return}if(["inertial","radar","computer"].includes(c)){p(0,.11,0,.92,.27,.68,"steel",.94);let _=Math.min(8,g),S=Math.min(4,_);for(let T=0;T<_;T++){let x=Ni(T%S,S)*.81/S,M=.36+.15*Math.floor(T/S);f([x,M,-.4],[x,M+.24,.45],.072,"light",4),f([x,M+.24,.45],[x,M+.27,.55],.074,c==="radar"?"ink":c==="computer"?"steel":"facet",4)}return}if(c==="underwater"){p(0,.11,0,.9,.15,.59,"steel");let _=Math.min(g,4);for(let S=0;S<g;S++){let T=Ni(S%_,_)*.78/_,x=.29+.19*Math.floor(S/_);f([T,x,-.5],[T,x,.49],.096,"light",6),f([T,x,.49],[T,x,.54],.075,"ink",6)}return}let y=(_,S,T)=>[[-.7,-1],[.7,-1],[1,-.6],[1,.48],[.7,1],[-.7,1],[-1,.48],[-1,-.6]].map(([x,M])=>h(x*S,_,M*T)),b=m?.49:.37;if(n.skin([y(.1,.47,.38),y(.28,.46,.37),y(b,.4,.3)],(_,S)=>S?_===4?"ink":S===2?"hull":"facet":"light"),p(0,b+.002,-.12,.48,.015,.062,"facet"),u){p(0,b+.025,.14,.78,.11,.46,"steel");for(let _ of tn)f([.2*_,b,.18],[.2*_,b+.24,.9],.06,"ink");return}for(let _=0;_<g;_++){let S=v(_,g),T=m?.31:.2,x=Math.min(.054,.24/g),M=d?1.42:m?1.19:.96,E=w=>[S,T+w*(m?.3:.094),.2+(M-.2)*w];f(E(0),E(.31),x*1.24,"steel"),f(E(.3),E(1),x,d?"light":m?"facet":"ink",6),f(E(.83),E(.93),x*1.21,d?"glass":"white",5)}}var as=[-4,-3.55,-2.88,-1.58,-.82,.88,1.55,2.82,3.52,4],gy={combat:[.024,.3,.64,.95,1,1,.99,.93,.82,.52],armored:[.034,.38,.74,1,1,1,.99,.91,.68,.42],carrier:[.27,.73,.95,1,1,1,1,.98,.89,.62],auxiliary:[.3,.78,.97,1,1,1,1,.99,.96,.87],recon:[.015,.21,.44,.73,.84,.98,1,.94,.71,.15]},Eh={combat:.63,armored:.79,carrier:.82,recon:.55,auxiliary:.88};function xy(n,t,e,i){let{hull:s,size:r}=t,o=s==="armored",a=s==="auxiliary",c=s==="carrier",l=gy[s],u=as.map((h,p)=>{let f=e*l[p]*(p===2?1+(r-3)*.04:1),g=c||a?0:p===0?.13:p===1?.055:0;return[[-f,i+g,h],[f,i+g,h],[f*.97,i-.1,h],[f*.85,.092,h],[f*.73,.015,h],[f*.5,-.15,h*.96],[-f*.5,-.15,h*.96],[-f*.73,.015,h],[-f*.85,.092,h],[-f*.97,i-.1,h]]});n.skin(u,(h,p)=>p?h===0?"deck":h===1||h===9?"hull":h===3||h===7?"ink":h===2||h===8?o?"steel":"facet":"steel":"facet");for(let h=0;h<u.length-1;h++)for(let p of[0,1]){let[f,g,v]=u[h][p],[m,d,y]=u[h+1][p];n.quad([f,g+.005,v],[m,d+.005,y],[m*.955,d+.005,y],[f*.955,g+.005,v],"hull");let b=p?1:-1,_=(S,T,x)=>[S*(.85-.12*x)+b*.003,.092-.077*x,T];n.quad(_(f,v,.02),_(m,y,.02),_(m,y,.24),_(f,v,.24),"facet")}if(!c)for(let h of[2,3,5,6,7]){let[p,f,g]=u[h][1],v=p*.92;n.quad([-v,f+.004,g],[v,f+.004,g],[v,f+.004,g+.012],[-v,f+.004,g+.012],"facet")}for(let h of tn){let p=h>0?1:0,f=(v,m)=>{let d=v+.056*m;return[(u[2][p][0]*(1-d)+u[3][p][0]*d)*(.85+.12*m)+h*.009,.092+(i-.192)*m,as[2]+d*(as[3]-as[2])]};if(t.domain!=="land")for(let[v,m]of[[.037,.146],[.191,.235]])n.quad(f(v,.05),f(m,.05),f(m,.98),f(v,.98),"mark");let g=(v,m)=>[(u[7][p][0]*(1-v)+u[8][p][0]*v)*(1-.03*m)+h*.004,i-.1*m,as[7]+v*(as[8]-as[7])];for(let v of[.13,.32,.51,.7])n.quad(g(v,.28),g(v+.064,.28),g(v+.064,.64),g(v,.64),"steel");if(o){let v=[[-2.4,.74],[-1.58,.96],[1.55,.955],[2.4,.905]].map(([m,d])=>[[d,.12],[d+.073,.19],[d+.078,i-.14],[d,i-.11]].map(([y,b])=>[y*e*h,b,m]));n.skin(v,(m,d)=>m===2?"light":d===2?"steel":"facet")}}}function Ld(n,t,e){let i=t+.145;n.box(0,t,0,1.75,.125,7.23,"steel",1.05);let s=a=>[[-.88,-3.96],[.73,-3.96],[1.03,-3.24],[1.03,3.59],[.85,4],[-.84,4],[-1.11,3.52],[-1.11,-1.63]].map(([c,l])=>[c,a,l]);n.skin([s(i-.055),s(i)],(a,c)=>c?"hull":"steel");for(let a of tn)n.box(-.16+a*.665,i,.02,.028,.01,7.56,"light");for(let a=0;a<15;a++)n.box(-.16,i,-3.52+.5*a,.038,.012,.235,"white");for(let a of tn){for(let c of[-3.6,2])n.quad([-.16,i+.019,c],[-.16+a*.57,i+.019,c+.42],[-.16+a*.57,i+.019,c+.493],[-.16,i+.019,c+.073],"light");for(let c=0;c<4;c++)n.box(-.16+a*(.17+.13*c),i,3.5,.054,.012,.36,"white")}for(let a of[-2.19,2.87])n.box(.735,i,a,.28,.012,.73,"facet"),n.box(.735,i+.013,a,.239,.007,.685,"steel");n.box(-1.062,i,.9,.028,.012,4.78,"facet");let r=[...e.fore,...e.mid,...e.mid2,...e.aft,...e.tail],o=a=>r.filter(c=>c.kind===a).reduce((c,l)=>c+l.count,0);for(let a=0;a<Math.min(3,o("runway"));a++)n.box(-.16,i+.016,3.14-.105*a,.94,.009,.043,"light");for(let a=0;a<Math.min(4,o("preparation-area"));a++)n.box(-.92,i+.006,.98-a*.49,.248,.014,.4,"facet"),n.box(-.92,i+.02,.98-a*.49,.135,.008,.24,"steel");return i+.025}function _y(n,t,e,i){let{hull:s,size:r}=t,o=s==="carrier",a=s==="recon",c=s==="auxiliary",l=s==="armored",u=s==="combat",h=o?.793:0,p=o?-.23:-.32,f=o?.45:c?1.08:a?.63:l?1:.79,g=o?.99:1,v=(a?.59:c?.6:l?.85:.67)*(.82+r*.062),m=(S,T,x,M,E,w=1)=>n.box(h,e+S*v,p,f*T,M*v,g*x,E,w);n.box(h,e,0,f*1.26,.19,1.45,"facet",.91),n.box(h,e+.18,0,f*1.19,.055,1.36,"steel"),m(.285,1,.65,.3,"hull",.72),m(.55,.96,.62,.13,"steel",.89),m(.67,.87,.54,.16,"hull",.81),m(.82,1,.6,.1,"ink");for(let S=-1;S<=1;S++)n.box(h+S*.294*f,e+.92*v,p,.225*f,.039*v,.628,"glass");for(let S of tn)n.box(h+S*.504*f,e+.92*v,p-.108,.018,.036*v,.26,"glass");if(m(.97,1.09,.63,.071,"light",.97),m(1.04,.63,.43,.095,"hull",.86),l){m(1.13,.68,.42,.2,"facet",.72),m(1.32,.7,.46,.078,"ink"),m(1.39,.72,.5,.047,"light");for(let S of tn)n.tube([h+S*.32,e+.43,p-.29],[h+S*.32,e+.93,p-.19],.034,"steel"),n.box(h+S*.37,e+.55,p-.27,.105,.34,.15,"light",.64)}let d=e+(l?1.44:1.13)*v,y=d+(a?.8:.43+r*.046),b=u?.25:.06;if(n.tube([h,d,p],[h,y,p+b],.038,"ink"),!c){for(let S of tn)n.tube([h+f*S*.28,d-.08,p+.065],[h,y-.12,p+b-.02],.018,"light");n.box(h,y-.12,p+b-.02,a?1.22:.76,.041,.061,"steel"),n.box(h,y-.081,p+b-.02,a?1.04:.51,.13,.059,"facet",.86),a?(n.spindle(h,y+.15,p+.05,.3,.17,.289,"white"),n.box(h,y-.4,p,.91,.06,.14,"light")):n.box(h,y+.05,p+b,.05,.11,.055,"light")}if(c)for(let S of tn){let T=[i*S*.62,e+.95,1];n.tube([.28*S,e,.34],T,.059,"hull"),n.tube([.28*S,e+.53,.34],T,.018,"ink"),n.tube(T,[T[0],e+.49,1],.015,"steel"),n.box(.28*S,e,.34,.15,.58,.22,"steel")}else{let S=(l||r===5&&!o)&&!a?2:1;for(let T=0;T<S;T++){let x=S===1?.36:.174+.354*T,M=o?.14:S===1?.2:.166;n.tube([h,e+.18,x],[h,e+.67,x+.079],M,"hull",7),n.tube([h,e+.54,x+.056],[h,e+.621,x+.071],M+.009,"facet",7),n.tube([h,e+.65,x+.079],[h,e+.758,x+.093],M+.017,"ink",7)}}ls(t.bridge,4).forEach((S,T)=>{let x=T%2?1:-1;cs(n,S,h+x*f*.487,e+.235,.094+Math.floor(T/2)*.36,o?.205:.306,x,0)})}function Dd(n,t,e,i){let{hull:s,domain:r}=t,o=s==="carrier",a=r==="submarine";for(let[l,u,h,p,f]of[["fore",-1,1.78,2.74,.83],["aft",1,1.81,2.67,.82],["mid",-1,.95,1.21,.46],["mid2",1,.95,1.21,.46],["tail",1,3.05,3.46,.39]]){let g=t[l].filter(S=>!o||!["parking-stand","preparation-area","runway"].includes(S.kind)),v=l==="mid"||l==="mid2",m=l==="tail",d=ls(g,v?4:6),y=d.length,b=v?Math.min(2,y):m?Math.min(3,y):Math.ceil(y/3);if(!y)continue;let _=Math.ceil(y/b);d.forEach((S,T)=>{let x=Math.floor(T/b),M=Math.min(y-x*b,b),E=T%b,w=v||m||o||a?0:.25*x,A=_===1?(p+h)*.5:p-x*(p-h)/(_-1),P=m?e*1.29:v?e*1.58:s==="recon"&&u<0?e*1.025:1.54*e,I=Math.min(a&&!o?e*.96/b:1/0,f*(s==="combat"?.84:1),P/b,_===1?1:(p-h)/(_-1)*1.07),C=Ni(E,M)*I*(o?1.26:1.07),D=u*A;w&&n.box(C,i,D,.8*I,w,.61*I,"facet",.9),cs(n,S,C,i+w,D,I,0,u)})}let c=ls(t.beam,10);for(let[l,u]of c.entries()){let h=l%2?1:-1,p=Math.ceil((c.length-l%2)/2),f=Ni(Math.floor(l/2),p)*Math.min(.79,3.16/Math.max(1,p-1)),g=h*(o?1.11:e*(s==="recon"?.8:.94)),v=o?.345:a?.235:.354;n.box(g,i-.16,f,.39,.16,.487,"facet",1.06),n.box(g,i-.061,f,.421,.06,.51,"hull"),cs(n,u,g,i,f,v,h,0)}if(t.deck)for(let l=0;l<Math.min(o?6:2,t.deck);l++){let u=o?-.53+.78*(l%2):l%2?-.37:.37,h=o?-2.46+2.21*Math.floor(l/2):3.28;o&&n.box(u,i,h,.44,.01,.48,"shadow");let p=i+(o?.018:.2),f=o?.37:.235;n.box(u,p,h,.18*f,.13*f,1.4*f,"hull"),n.box(u,p+.06*f,h-.14*f,1.4*f,.055*f,.28*f,"light"),n.box(u,p+.09*f,h+.55*f,.64*f,.06*f,.14*f,"facet"),n.box(u,p+.12*f,h-.27*f,.12*f,.035*f,.27*f,"ink")}}function yy(n,t){let e=.76+t.size*.043,i=1,r=[[-4,.025],[-3.73,.56],[-3.1,.88],[-1.83,1],[1.2,1],[2.62,.78],[3.53,.44],[4,.094]].map(([o,a])=>Array.from({length:12},(c,l)=>{let u=Math.PI*l/6;return[Math.cos(u)*e*a,i+Math.sin(u)*e*a,o]}));n.skin(r,(o,a)=>a?o===0||o===5?"light":o<6?"hull":o===8||o===9?"steel":"facet":"facet");for(let o of tn){let a=(c,l)=>[o*(e*(1-.134*l)+.004),i+e*.5*l,c+.109*l];for(let[c,l]of[[-1.74,-1.54],[-1.45,-1.38]])n.quad(a(c,.02),a(l,.02),a(l,.94),a(c,.94),"mark");n.tri([0,i,2.2],[o*1.46,i,3.81],[0,i,3.69],"light"),n.tri([0,i,2.22],[0,i+o*1.33,3.9],[0,i,3.77],"steel");for(let c of[-.97,1.2])n.tube([o*.39,-.19,c],[o*.67,.64,c-.31],.034,"steel"),n.spindle(o*e,.37,c,.15,.16,.65,"hull"),n.tube([e*o,.37,c+.51],[e*o,.37,c+.68],.14,"ink",8)}n.box(0,-.43,0,.92,.49,4.76,"steel",.81),n.box(0,-.39,0,.65,.047,6.21,"facet"),n.box(0,-.39,0,1.23,.086,2.61,"steel"),n.box(0,-.28,0,.902,.078,4.7,"facet");for(let o of tn)for(let a=0;a<4;a++){let c=o*.457,l=-2.2+a*.31;n.quad([c,-.27,l],[c,-.27,l+.18],[c,-.217,l+.18],[c,-.217,l],"glass")}for(let[o,a]of[[t.fore,-1],[t.aft,1],[t.tail,1]]){let c=ls(o,3);c.forEach((l,u)=>cs(n,l,Ni(u,c.length)*.33,-.28,a*(o===t.tail?2.94:2.43),.343,0,a))}for(let[o,a]of[[t.mid,-.94],[t.mid2,.94],[t.beam,0]])ls(o,4).forEach((l,u)=>cs(n,l,u%2?.47:-.47,-.33,a+(u>=2?.44:0),.3,u%2?1:-1,0));ls(t.bridge,2).forEach((o,a)=>cs(n,o,0,i+e,a*.44,.39))}function vy(n,t){let{size:e,hull:i}=t,s=i==="carrier",r=.32+.027*e+.1*(Eh[i]-.55),o=.342+.023*e,a=-.088,c=a+o+.027,u=[[-4,.47],[-3.87,.69],[-3.48,.92],[-2.86,1],[-1.4,1],[1.32,1],[2.67,.86],[3.36,.61],[3.79,.32],[4,.13]].map(([m,d])=>Array.from({length:10},(y,b)=>{let _=b*Math.PI/5;return[r*d*Math.cos(_),a+o*d*Math.sin(_),m]}));n.skin(u,(m,d)=>d?m===2?"hull":m===1||m===3?"facet":m<5?"steel":"ink":"ink");let h=[[-3.7,.13],[-3.1,.47],[-1.6,.56],[1.36,.56],[3.06,.44],[3.51,.15]];n.skin(h.map(([m,d])=>[[-d*r,c,m],[d*r,c,m],[d*r*1.17,a+.13,m],[-d*r*1.17,a+.13,m]]),(m,d)=>d&&m===0?"steel":"facet");for(let m of tn){let d=(b,_)=>[m*(r*(1-.191*_)+.003),a+o*.588*_,b+.065*_];for(let[b,_]of[[-2.75,-2.58],[-2.5,-2.43]])n.quad(d(b,.15),d(_,.15),d(_,.99),d(b,.99),"mark");for(let[b,_]of[[-2.95,.43],[3.05,.45]]){let S=m*(r+_);n.quad([0,a,b-.14],[S,a+.041,b+.08],[S,a+.041,b+.29],[0,a,b+.31],"facet"),n.quad([0,a,b-.14],[S,a+.041,b+.08],[S,a+.055,b+.115],[0,a,b-.093],"light")}n.quad([0,a,2.84],[0,a+m*.63,3.26],[0,a+m*.61,3.53],[0,a,3.68],"steel");let y=m*r*.72;n.tube([y,a-.082,2.6],[y,a-.12,3.83],.049,"steel",5);for(let b=0;b<3;b++){let _=(T,x,M)=>[y+Math.sin(T)*x,a-.12+Math.cos(T)*x,M],S=b*2*Math.PI/3;n.quad(_(S,.02,3.8),_(S+.38,.142,3.76),_(S+.93,.146,3.8),_(S+1.1,.024,3.84),"facet")}}for(let m of tn){let d=m<0?t.fore:[...t.aft,...t.tail],y=Math.min(8,d.reduce((b,_)=>b+(_.kind==="underwater"?_.count*_.barrels:0),0));for(let b=0;b<y;b++){let _=(b%2?1:-1)*r*(m<0?.23:.28),S=m<0?-4.006:3.86,T=a+(.5*(Math.ceil(y/2)-1)-Math.floor(b/2))*.073;n.tube([_,T,S-m*.22],[_,T,S],.041,"facet",6),n.tube([_,T,S],[_,T,S+m*.009],.032,"ink",6)}}let p=s?Ld(n,c,t):c,f=s?.793:0,g=(m,d,y,b)=>[[-.43,y],[.43,y],[1,y+.18],[1,b-.28],[.24,b],[-.24,b],[-1,b-.28],[-1,y+.18]].map(([_,S])=>[f+_*d,p+m,S]);n.skin([g(-.04,r*.58,-.76,.79),g(.43,r*.46,-.68,.61),g(.515,r*.46,-.68,.61),g(.58,r*.41,-.65,.56)],(m,d)=>d?d===1?"facet":d===2?m<=2||m===7?"glass":"ink":"hull":"steel");for(let m of[-.24,.021]){let d=p+(m<0?1.04:.93);n.tube([f,p+.55,m],[f,d,m],.034,"steel"),n.box(f,d-.048,m-.038,.068,.056,.144,"light")}ls(t.bridge,4).forEach((m,d)=>cs(n,m,f+(d%2?1:-1)*r*.29,p+.58,d<2?-.48:.21,r*.54));let v=m=>m.filter(d=>d.kind!=="underwater");Dd(n,{...t,fore:v(t.fore),aft:v(t.aft),tail:v(t.tail)},s?Eh.carrier:r,p)}function My(n,t){n.box(0,.38,0,t*1.8,.22,5.7,"ink",.92);for(let e of tn)for(let i of[-1.57,1.57]){let s=e*t*.93,r=s+e*.249,o=(l,u,h=0)=>[r+e*h,u,i+l],a=[[-1.49,.35],[-1.32,.55],[1.31,.55],[1.49,.36],[1.49,.21],[1.21,0],[-1.21,0],[-1.49,.21]],c=l=>a.map(([u,h])=>o(u,h,l));n.skin([c(-.497),c(0)],(l,u)=>u&&l!==5?"steel":"ink");for(let l=-2;l<=2;l++){let u=(h,p,f)=>o(l*.548+Math.cos(h*Math.PI/4)*p,.27+Math.sin(h*Math.PI/4)*p,f);for(let h=0;h<8;h++)n.quad(u(h,.223,.003),u(h+1,.223,.003),u(h+1,.168,.025),u(h,.168,.025),"steel"),n.tri(u(h,.168,.025),u(h+1,.168,.025),o(l*.548,.27,.021),"facet");n.box(r+e*.036,.216,i+l*.548,.025,.107,.108,"steel")}for(let l=-7;l<=7;l++){let u=l*.159;n.quad(o(u-.033,.013,.002),o(u+.033,.013,.002),o(u+.033,.068,.002),o(u-.033,.068,.002),"steel")}for(let l of tn)for(let[u,h,p,f]of[[1.306,.072,1.36,.112],[1.49,.24,1.49,.303],[1.43,.42,1.39,.468]]){let g=(v,m,d)=>o(l*(v+.005),m,d);n.quad(g(u,h,-.488),g(p,f,-.488),g(p,f,.01),g(u,h,.01),"facet")}n.box(s,.53,i,.56,.105,2.94,"facet",.93),n.box(s,.636,i,.527,.032,2.72,"hull");for(let l=-1;l<=1;l++)n.box(s+e*.181,.395,i+l*.88,.212,.23,.79,"steel",.91);if(i<0){let l=(u,h)=>o(u+.082*h,.4+.208*h,.039-.01*h);for(let[u,h]of[[-1.16,-1.02],[-.953,-.892]])n.quad(l(u,0),l(h,0),l(h,1),l(u,1),"mark")}}}function Nd(n,t){if(!t)return;if(t.domain==="air")return yy(n,t);if(t.domain==="submarine")return vy(n,t);let e=t.domain==="land",i=n.positions.length,s=Eh[t.hull]*(.855+.042*t.size),r=.318+t.size*.043+(t.hull==="auxiliary"?.105:0);if(xy(n,t,s,r),t.hull==="carrier"&&(r=Ld(n,r,t)),_y(n,t,r,s),Dd(n,t,s,r),e){for(let o=i+1;o<n.positions.length;o+=3)n.positions[o]+=.59;My(n,s)}}var Ul=[-1,1];function Ud(n,t){if(!t)return;let{tri:e,quad:i,box:s,tube:r,skin:o}=n,{type:a,wing:c,size:l,active:u,defense:h,stores:p,pods:f,bay:g}=t,v=a==="drone"||a==="land-drone",m=a==="seaplane",d=a==="rotorcraft"&&!c,y=a==="carrier"||a==="drone",b=Math.min(16,t.engines),_=c?2.55+(l-4)*.048:d?.94:(y?1.43:1.67)+l*.044,S=c?.32:d?.265:.184+.014*l;function T(A,P,I,C){o(I.map(([D,V,U,Z=0])=>[[A-V,P+Z,D],[A-V*.56,P+Z+U,D],[A+V*.56,P+Z+U,D],[A+V,P+Z,D],[A+V*.64,P+Z-U,D],[A-V*.64,P+Z-U,D]]),C)}let x=(A,P)=>P?A<=2?"hull":A===4?"steel":"facet":"steel";c?T(0,0,[[-1.32,.026,.035],[-.92,.225,.132],[-.45,.36,.208],[.24,.32,.18],[.69,.15,.083],[.95,.019,.026]],x):d?T(0,0,[[-1.18,.08,.08],[-.85,.29,.25],[-.24,.31,.31],[.28,.27,.27],[.65,.098,.114,.07],[1.54,.051,.08,.19]],x):T(0,0,[[-1.38,.026,.038],[-1.06,S*.78,.14],[-.62,S,.2],[.06,S,.212],[.88,.125,.102,.03],[1.35,.04,.056,.055]],x),v?(T(0,.105,[[-.92,.075,.07],[-.59,.14,.136],[-.26,.123,.11]],"facet"),s(0,.19,-.72,.125,.043,.085,"glass")):T(0,d?.13:.14,d?[[-1.12,.094,.1,-.006],[-.78,.25,.194,.031],[-.36,.252,.165,.03],[-.25,.214,.13]]:[[-.98,.069,.012,-.053],[-.73,.127,.113],[-.47,.14,.141],[-.12,.087,.044]],(P,I)=>I?P<=2?"glass":"steel":"ink");let M=c?[[0,-1.14,.87,0,.142],[.42,-.25,.88,.012,.113],[.56,.024,.68,.018,.084],[.69,.278,.95,.026,.071],[.85,.556,1.02,.044,.05],[.958,.767,1.074,.074,.028],[1,.86,1.08,.084,.018]]:d?[[0,-.36,.11,0,.06],[.78,-.26,.04,.01,.05],[1,-.15,.03,.02,.021]]:y?[[0,-.66,.42,0,.078],[.46,-.38,.38,.012,.065],[.72,-.23,.32,.065,.046],[.9,-.129,.28,.13,.04],[1,-.04,.205,.181,.019]]:[[0,-.59,.37,0,.09],[.41,-.5,.36,.025,.066],[.73,-.37,.3,.045,.051],[.88,-.31,.25,.055,.042],[1,-.21,.155,.072,.02]];function E(A){let P=Math.max(1,M.findIndex(V=>V[0]>=A)),I=M[P-1],C=M[P],D=(A-I[0])/(C[0]-I[0]);return I.map((V,U)=>V+(C[U]-V)*D)}for(let A of Ul){let P=function([U,Z,O,Y,q]){let G=A*_*U,k=O-Z;return[[G,Y,Z],[G,Y+q*.75,Z+k*.115],[G,Y+q,Z+k*.43],[G,Y+q*.37,O-k*.17],[G,Y,O],[G,Y-q*.72,Z+k*.55],[G,Y-q*.49,Z+k*.12]]},I=d?.96:c?.958:y?.9:.88,C=I-(d?.075:c?.041:.047),D=[...M,E(C),...d?[E(I)]:[]].sort((U,Z)=>U[0]-Z[0]),V=D.map(P);if(o(V,(U,Z)=>{if(!Z)return"steel";let O=D[Z][0];return O>C&&O<=I?"mark":O>I&&U===0?"light":["light","hull","hull","facet","facet","steel","steel"][U]}),!d)for(let U=1;U<V.length;U++){if(D[U-1][0]<(c?.42:.41)||D[U][0]>C)continue;let Z=(q,G)=>{let k=q[3],N=q[4];return[k[0],k[1]+.002+G*(N[1]-k[1]),k[2]+G*(N[2]-k[2])]},O=V[U-1],Y=V[U];i(Z(O,0),Z(Y,0),Z(Y,.055),Z(O,.055),"steel")}if(!c){let U=d?.39:y?.59:.705;i([0,.1,.73],[A*U,.148,1.04],[A*U,.146,1.16],[0,.096,1.27],"hull"),e([0,.111,.73],[A*U,.149,1.04],[A*U*.56,.169,1.003],"facet")}if(m){let U=A*.51;T(U,-.447,[[-1.12,.03,.031,.072],[-.78,.093,.076],[.28,.119,.102],[.73,.07,.066,.04]],Z=>Z===1?"hull":"steel"),r([U,-.39,-.52],[U*.72,-.01,-.34],.03,"steel"),r([U,-.39,.23],[U*.74,0,.13],.03,"steel")}}if(!c){let A=d?1.69:1.31,P=d?.19:.077,I=y?.11:.014;for(let C of y?Ul:[1]){let D=(O,Y)=>[C*(I+O*(y?.36:0)),P+O,Y],U=D(.421,A-.61+.322468085106383),Z=D(.421,A+.028-.421*.078/.47);i(D(0,A-.61),U,Z,D(0,A+.028),"hull"),i(U,D(.47,A-.25),D(.47,A-.05),Z,"mark")}}for(let A=0;A<b;A++){let P=Math.floor(b/2),I=b%2===1&&A===b-1,C=I?0:(c?.18:.246)+(A>>1)*(c?.51:.37)/Math.max(1,P-1),[,D,,V,U]=E(C),Z=(A%2?-1:1)*C*_,O=c?Math.min(.118,.745/Math.max(1,P)):I?.145:.122,Y=I?c?.08:d?-.08:-1.32:D-.12,q=I&&c?.221:I&&d?.301:I?0:c?V+U+O*.42:V+.022,G=O*(c?5.6:3.95);T(Z,q,[[Y,O*.84,O*.83],[Y+.045,O,O],[Y+G*.62,O,O*.88],[Y+G,O*.67,O*.59]],(k,N)=>N?N===1?"light":k===1?"facet":k<3?"steel":"ink":"ink"),T(Z,q,[[Y-.009,O*.57,O*.56],[Y-.004,O*.57,O*.56]],"ink"),s(Z,q-O*.22,Y+G,O*.72,O*.28,.017,"tip")}if(d){r([0,.22,-.1],[0,.56,-.1],.048,"ink",6);for(let A=0;A<4;A++){let P=A*Math.PI/2+.33,I=(C,D)=>[Math.cos(P)*C-Math.sin(P)*D,.555,-.1+Math.sin(P)*C+Math.cos(P)*D];i(I(0,-.056),I(1.39,-.04),I(1.39,.045),I(0,.056),"steel"),i(I(1.39,-.04),I(1.55,-.04),I(1.55,.045),I(1.39,.045),"mark")}}for(let[A,P]of u.entries()){let I=A===0&&u.length%2===1,C=A-u.length%2,D=I?0:(c?.285:.42)+Math.floor(C/2)*(c?.165:.119),V=(C%2?-1:1)*D*_,[,U,,Z,O]=E(D),Y=I?c?-1.31:d?-1.18:-1.38:U,q=I?-.066:Z-O*.4;s(V,q-.04,Y-.045,.14,.082,.254,"steel",.82);for(let G=0;G<P;G++){let k=V+(G-(P-1)*.5)*.033;r([k,q,Y-.126],[k,q,Y-.365],.016,"steel"),r([k,q,Y-.33],[k,q,Y-.373],.019,"light")}}for(let[A,P]of h.entries()){let I=A===0,C=I?0:A%2?1:-1,D=C*S*.97,V=I?d?.305:.183:.058,U=I?c?.31:.25:-.32+Math.floor((A-1)/2)*.285;s(D,V-.066,U,.158,.14,.16,"facet",.74),s(D,V+.07,U,.095,.015,.09,"light");for(let Z=0;Z<P;Z++){let O=(Z-(P-1)*.5)*.033,Y=[D+(I?O:0),V+.033,U+(I?0:O)],q=[D+C*.325+(I?O:0),V+.127,U+(I?.36:.156)+(I?0:O)];r(Y,q,.016,"steel"),r(Y.map((G,k)=>G*.12+q[k]*.88),q,.019,"light")}}if(g){let A=c?.226:.146,P=c?-.226:d?-.341:-.243;s(0,P,-.114,A*2,.124,1.154,"ink");for(let I of Ul){s(I*A,P-.005,-.114,.05,.099,1.166,"steel");let C=I*(g==="closed"?.006:A*.76),D=P-(g==="closed"?.009:A*1.04);i([I*A,P,-.691],[C,D,-.691],[C,D,.462],[I*A,P,.462],g==="closed"?"facet":"hull"),g==="open"&&s(I*A*.78,P-.013,-.106,.016,.012,.876,"tip")}}let w=[...p,...f];for(let A=0;A<w.length;A++){let P=w[A],I=!g&&w.length%2===1&&A===0,C=A-(g?0:w.length%2),D=C%2?-1:1,V=I?0:(c?.233:.281)+Math.floor(C/2)*.139,U=V*_*D,[,Z,O,Y]=E(V),q=I?-.126:Z+(O-Z)*.42,G=I?d?-.52:-.366:Y-(d?.244:.223),k=P==="torpedo"?.485:P==="tank"?.383:P==="pod"?.251:.285;if(r([U,Y,q],[U,G,q],.027,"steel"),T(U,G,[[q-k,.019,.019],[q-k*.67,.067,.067],[q+k*.61,.06,.06],[q+k,.03,.03]],(N,K)=>K===1&&P==="pod"?"glass":K===1&&N===1?"tip":P==="tank"?"hull":P==="pod"?"steel":"facet"),P!=="pod"&&P!=="tank")for(let N of Ul)e([U,G,q+k],[U+N*.109,G,q+k],[U,G,q+k*.44],"steel")}}function Fd(n,t){if(!t?.rank)return;let{box:e,tube:i,skin:s,quad:r,tri:o}=n,{type:a,rank:c,sections:[l,u,h,p,f,g]}=t,v=[-1,1];function m(S,T,x){for(let M of v)for(let E of[-.41,.29,.59])i([S+M*.23,.135,T+E],[S+M*.4,.135,T+E],.143,"ink",6);e(S,.17,T,.72,.18,1.54,"steel"),e(S,.32,T-.44,.71,.41,.55,"hull",.87),e(S,.49,T-.45,.72,.137,.54,"ink",.89),e(S,.625,T-.45,.68,.062,.51,"hull"),e(S-.148,.687,T-.45,.092,.012,.47,"mark");for(let M of v)e(S+.25*M,.33,T-.72,.105,.08,.024,"glass");if(x==="supply"){e(S,.33,T+.29,.69,.44,.92,"deck",.82);for(let M of v)e(S,.34,T+.28+.28*M,.71,.46,.075,"steel",.85)}else if(x==="command"||x==="signal")e(S,.33,T+.29,.68,.39,.87,"facet"),e(S,.7,T+.29,.71,.056,.87,"light"),e(S,.75,T+.29,.15,.24,.15,"ink"),i([S-.25,.56,T+.42],[S-.25,1.56,T+.52],.018,"steel"),i([S-.25,1.54,T+.52],[S-.25,1.59,T+.52],.032,"tip"),e(S,1,T+.29,.8,.17,.11,"facet",.87),x==="signal"&&i([S,1.06,T+.29],[S,1.25,T+.24],.41,"light",8);else if(x==="medic")e(S,.32,T+.23,.75,.54,1,"white",.95),e(S,.861,T+.23,.18,.017,.59,"tip"),e(S,.862,T+.23,.55,.017,.18,"tip");else if(x==="drone"){e(S,.35,T+.28,.71,.11,.9,"steel");for(let M of v)for(let E of v)i([S,1.33,T+.25],[S+M*.45,1.37,T+.25+E*.36],.04,"hull"),e(S+M*.45,1.4,T+.25+E*.36,.48,.02,.054,"ink");e(S,1.3,T+.25,.34,.18,.46,"light",.55)}else{let M=x==="sam";e(S,.32,T+.35,.64,.25,.63,"steel");for(let E of[-1,0,1]){let w=[S+E*.209,.57,T+.64],A=[S+E*.209,M?1.54:1.02,T-(M?.015:.37)];i(w,A,.137,"hull",4),i(A,[A[0],A[1]+.06,A[2]-.06],.119,E?"steel":"light",4)}}}function d(S,T,x){let M=x==="heavy"?1.33:x==="cruiser"?.88:1,E=x==="spg",w=M*.5;for(let C of v){s([.65,1.08].map(D=>[[-.91,.28],[-.71,.01],[.77,.01],[.92,.28],[.75,.405],[-.79,.405]].map(([V,U])=>[S+D*C*w,U,T+V])),D=>D===4?"facet":"ink");for(let D=-1;D<=1;D++)e(S+C*w*.88,.245,T+.51*D,w*.49,.19,.49,D?"steel":"facet",.88);e(S+C*w*1.117,.26,T,.013,.116,.209,"mark")}e(S,.21,T,w*2,.325,1.71,"facet",.84),e(S,.48,T,w*1.76,.079,1.61,"hull",.95);for(let C of v)e(S+C*w*.65,.49,T-.799,.1,.05,.055,"glass");for(let C=0;C<3;C++)e(S,.56,T+.46+.09*C,w*.94,.014,.059,"ink");let A=E?.26:-.065;e(S,.55,T+A,w*1.54,.094,.81,"ink",.93),s([[.62,1],[.88,.78],[.92,.57]].map(([C,D])=>[[-.55,-1],[.55,-1],[1,-.41],[1,.78],[.68,1],[-.68,1],[-1,.78],[-1,-.41]].map(([V,U])=>[S+V*w*D*.89,C,T+A+U*D*(E?.57:.49)])),(C,D)=>D===2?"light":C===0?"steel":"hull"),e(S+.095,.92,T+A,.29,.1,.23,"steel",.87),e(S+.095,1.02,T+A,.24,.025,.14,"facet");let P=E?-1.67:-1.46,I=E?1.38:.9;i([S,.74,T+A-.24],[S,I,T+P],.065,"steel",6),i([S,I-(E?.07:.016),T+P+.13],[S,I,T+P],.092,"ink",6),i([S,I,T+P],[S,I+.004,T+P-.038],.079,"shadow",6),e(S-w*.42,.892,T+A+.05,.087,.043,.34,"mark",.96)}function y(S,T,x){for(let M of v)i([S+.23*M,.17,T],[S+.44*M,.17,T],.189,"ink",7),i([S,.32,T],[S+M*.54,.04,T+.78],.074,"steel");if(e(S,.27,T,.62,.15,.56,"facet",.85),e(S,.41,T-.12,.74,.42,.095,"hull",.65),x)for(let M of v)i([S+M*.16,.44,T],[S+M*.16,1.29,T-.74],.064,"mark");else i([S,.47,T],[S,.86,T-1.13],.078,"ink",6)}function b(S,T,x){for(let M=-1;M<=1;M++){let E=S+M*.32,w=T+Math.abs(M)*.21;for(let A of v)i([E+A*.075,.01,w+.06*A],[E+A*.043,.29,w],.055,"ink");e(E,.27,w,.21,.31,.168,"hull",.83),e(E,.52,w,.235,.055,.2,"mark"),e(E,.56,w,.148,.15,.15,"ink"),e(E,.66,w,.193,.1,.208,"steel",.7),i([E+.109,.371,w+.15],[E+.11,.51,w-.427],.027,"steel"),(x==="mountain"||x==="assault")&&e(E,.32,w+.13,.204,.32,.118,"deck"),x==="marine"&&e(E,.56,w,.208,.06,.165,"light"),x==="sof"&&e(E,.6,w-.072,.142,.052,.04,"glass")}}function _(S,T){if(["tank","heavy","cruiser","spg"].includes(a))d(S,T,a);else if(["at","artillery"].includes(a))y(S,T,!1);else if(["motor","signal","medic","transport","ssm","sam","shortDrone"].includes(a))m(S,T,{motor:"supply",transport:"supply",shortDrone:"drone"}[a]??a);else if(a==="cavalry")for(let x of v){e(S+x*.31,.28,T,.31,.33,.82,"deck"),e(S+x*.31,.57,T-.32,.205,.35,.31,"steel"),e(S+x*.31,.61,T,.23,.42,.26,"hull");for(let M of v)e(S+x*.31,0,T+M*.26,.166,.32,.088,"ink")}else b(S,T,a)}if(l)for(let S=0;S<c;S++)_([0,-1.46,1.46][S],S?-.96:-1.82);u&&y(-2.29,.94,!1),f&&m(0,.38,"command"),h&&m(-1.02,1.92,"ssm"),p&&m(1.82,1.22,"sam"),g&&m(.38,2.28,"supply")}var Od=[["#787f6d","#515950","#9c9f88"],["#5c5b48","#48463e","#776e58"],["#7a6c5c","#554c44","#97836e"]],by=[.06,.39,.07,.64,.73,.2,.42,0,.4,.18,.7];function Bd(n,t,e=0){let i=lo[e].map(co);if(n==="army")for(let s=0;s<3;s++)i[s]=co(Od[e][s]);if(e===0)for(let s=0;s<i.length;s++){let r=co(n==="army"&&s<3?Od[1][s]:lo[1][s]);i[s]=i[s].map((o,a)=>Math.round(o+(r[a]-o)*by[s]))}return i[7]=co(Nl(e,t)),i}var kd=n=>Nl(0,n)??"#8b989d";function Sy({skin:n,quad:t}){let e=[[-1.8,.012,"ink"],[-1.31,.17,"light"],[-1.12,.205,"hull"],[-.99,.205,"mark"],[.46,.205,"white"],[.54,.228,"steel"],[1.43,.228,"hull"],[1.56,.116,"facet"],[1.8,.171,"steel"],[1.8,.129,"light"],[1.63,.084,"ink"]];n(e.map(([i,s])=>Array.from({length:8},(r,o)=>{let a=(o+.5)*Math.PI/4;return[Math.cos(a)*s,Math.sin(a)*s,i]})),(i,s)=>e[s][2]);for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=(o,a)=>[i*o,s*o,a];t(r(.18,.73),r(.53,1.29),r(.53,1.57),r(.18,1.43),"facet"),t(r(.53,1.29),r(.6,1.4),r(.6,1.6),r(.53,1.57),"mark")}}var wy={navy:Nd,air:Ud,army:Fd,ballistic:Sy};function zd(n){let t=Pd(),e=wy[n.branch];if(!e)return;e(t,n);let i=Bd(n.branch,"ally").map(([a,c,l])=>a<<16|c<<8|l),s=t.geometry(i),r=n.branch==="air"&&n.wing;n.branch==="navy"?s.scale(.66,.47,.35):n.branch==="army"?s.scale(.57,.57,.57):s.scale(...r?[.83,.94,1.06]:[1,1,1]);let o=new Uint8Array(t.materials.length*3);for(let a=0;a<t.materials.length;a++)o.fill(Ah.indexOf(t.materials[a]),3*a,3*a+3);return s.setAttribute("paintRole",new gr(o,1)),delete s.userData.roles,s.userData.fieldModel=n.branch,s.computeBoundingBox(),s.computeBoundingSphere(),s}function Ch(n,t=!1){let e=new Ji({vertexColors:!0,flatShading:!0,side:we,transparent:t});return e.forceSinglePass=!0,e.userData.appearance=n,e.customProgramCacheKey=()=>"ama-maritime-594",e.onBeforeCompile=i=>{i.uniforms.amaLight=n,i.vertexShader=`attribute float paintRole,amaCover;varying float role,cloud;varying vec3 paintPoint;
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
  `)},e}function Rh(n,t={},e=1){if(n!=="sub"&&n!=="subdeck"&&n!=="crawler")return;t??={},e=Math.min(5,Math.max(1,e||1));let i=n==="subdeck"||t.runway>0,s={branch:"navy",domain:n==="crawler"?"land":"submarine",hull:i?"carrier":"combat",size:e,deck:Math.min(6,t.deck||0),bridge:[]};for(let r of["fore","mid","mid2","beam","aft","tail"]){let o=Array.isArray(t[r])?t[r]:[];s[r]=o.slice(0,r==="beam"?10:6).map(a=>({kind:"direct",count:1,barrels:Math.max(1,Number(a)||1)}))}return t.bridge>0&&s.bridge.push({kind:"station",support:!0,count:t.bridge}),t.catapult>0&&s.tail.push({kind:"catapult",support:!0,count:t.catapult}),t.runway>0&&s.tail.push({kind:"runway",support:!0,count:t.runway}),s}function Vd(n,t={}){let e=t?.plan??Rh(n,t);if(e&&!n.startsWith("star")&&!["port","airport","city"].includes(n)){let x=zd(e);if(x)return t?.plan||x.deleteAttribute("paintRole"),x}let i=[],s=[],r=new It,o=new B,a=new Ye,c=2237750,l=5462119,u=9736596,h=9139044,p=16760692,f=1646122;function g(x,M,E,w){i.push(...x,...M,...E),r.set(w),w===p&&r.multiplyScalar(3.5);for(let A=0;A<3;A++)s.push(r.r,r.g,r.b)}function v(x,M,E,w,A){g(x,M,E,A),g(x,E,w,A)}function m(x,M){let E=x[0].length;for(let w=1;w<x.length;w++)for(let A=0;A<E;A++){let P=(A+1)%E;v(x[w-1][A],x[w-1][P],x[w][P],x[w][A],typeof M=="function"?M(A,w):M)}for(let w of[x[0],x.at(-1)])for(let A=2;A<E;A++)g(w[0],w[A-1],w[A],typeof M=="function"?M(0,0):M)}function d(x,M,E,w,A,P,I=l,C=1){m([0,1].map(D=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V,U])=>[x+V*w*.5*(D?C:1),M+D*A,E+U*P*.5*(D?C:1)])),I)}function y(x,M,E,w=c,A=4){o.set(...M).sub(new B(...x)).normalize(),a.setFromUnitVectors(new B(0,1,0),o),m([x,M].map(P=>Array.from({length:A},(I,C)=>{let D=(C+.5)*Math.PI*2/A;return new B(Math.cos(D)*E,0,Math.sin(D)*E).applyQuaternion(a).add(new B(...P)).toArray()})),w)}function b(x,M,E,w,A,P,I){m([[-1,.065],[-.8,.68],[-.36,1],[.36,.97],[.79,.62],[1,.052]].map(([C,D])=>Array.from({length:10},(V,U)=>{let Z=U*Math.PI/5;return[x+w*D*Math.cos(Z),M+A*D*Math.sin(Z),E+C*P]})),I)}function _(x,M,E,w){d(x,M,E,.18*w,.13*w,1.4*w,l),d(x,M+.06,E-.14*w,1.4*w,.055*w,.28*w,u),d(x,M+.09*w,E+.55*w,.64*w,.06*w,.14*w,l)}function S(x,M,E,w,A,P,I=0){P===1&&M>.24&&d(x,.23,E,.38,M-.23,.16,c),d(x,M,E,.45*P,.095*P,.18*P,c),d(x,M+.086*P,E,.44*P,.187*P,.19*P,l,.79),d(x,M+.27*P,E,.33*P,.016*P,.14*P,u);for(let C=0;C<A;C++){let D=(C-(A-1)/2)*.085*P;y([x+(I?0:D),M+.176*P,E+(I?D*.47:0)],[x+(I?I*.48*P:D),M+.31*P,E+(I?D*.47:.405*P*w)],.028*P,f)}}if(n==="skyship"){b(0,.62,0,.74,.73,1.4,x=>[6907510,9998490,11971229,10064539,7763073,5067366,4277848,3422543,4277848,5067366][x]);for(let x of[-1,1])g([0,.62,.83],[0,.62+x*1.04,1.36],[0,.62,1.29],l),g([0,.62,.83],[x*1.06,.62,1.36],[0,.62,1.29],u),b(x*.65,.18,.45,.134,.114,.35,l),y([x*.65,.18,.77],[x*.65,.18,.86],.18,c,6);for(let x of[-.43,.43])for(let M of[-1,1])y([M*.17,-.2,x],[M*.49,.17,x],.023,u);for(let x of[-.36,.36])for(let M=0;M<10;M++){let E=w=>[.745*Math.cos(w*Math.PI/5),.62+.736*Math.sin(w*Math.PI/5),x];y(E(M),E(M+1),.013,l)}d(0,-.29,0,.43,.28,1.32,l,.78),d(0,-.18,0,.45,.04,1.22,p);for(let[x,M]of[[t.fore,-1],[t.aft,1]])x?.forEach((E,w)=>S(0,-.42,M*(.26+w*.17),M,E,.48))}else if(["wing","rotor"].includes(n)){let x=t.role==="bomber"?2.05:t.role==="attack"?1.65:1.48;b(0,0,0,.195,.19,1.36,l),b(0,.16,-.48,.123,.096,.38,c);for(let E of[-1,1])v([0,0,-.58],[x*E,.095,-.2],[x*E,.1,.07],[0,0,.13],u),v([0,.09,.75],[E*.64,.14,1.02],[E*.64,.14,1.2],[0,.09,1.14],l),t.water==="float"&&(b(E*.45,-.44,-.14,.083,.105,.83,l),y([E*.45,-.4,0],[E*.45,.01,0],.042));g([0,.04,.65],[0,.56,1.23],[0,.03,1.3],c),t.water==="boat"&&b(0,-.19,0,.21,.14,1.28,c);let M=t.engines||1;for(let E=0;E<M;E++){let w=(E-(M-1)/2)*x*1.54/Math.max(M,2),A=w===0?-1.12:-.41;y([w,0,A-.24],[w,0,A+.22],.146,l,7),y([w,0,A-.26],[w,0,A-.23],.136,f,7)}if(n==="rotor"){y([0,.1,0],[0,.52,0],.044);for(let E of[-1,1])y([-1.18,.52,E*1.18],[1.18,.52,-E*1.18],.04,f)}t.stores?.forEach((E,w)=>{let A=t.stores.length===1?0:(w%2?1:-1)*(.43+.26*Math.floor(w/2));y([A,0,-.1],[A,-.31,-.1],.035),b(A,-.34,-.13,.09,.088,E==="torpedo"?.85:E==="tank"?.63:.4,E==="tank"?u:c)})}else if(["armor","column","battery"].includes(n)){let x=t.type??"infantry";for(let M=0;M<(t.rank??3);M++){let E=[0,-.78,.78][M],w=[-.65,.23,.23][M];if(["infantry","mountain","marine","assault","sof","cavalry"].includes(x))for(let A=-1;A<=1;A++)d(E+A*.198,0,w,.115,.32,.12,c,.7),d(E+A*.198,.33,w,.098,.1,.097,u);else{let A=x==="heavy";d(E,0,w,A?.79:.58,A?.4:.286,.96,l,.83);for(let P of[-1,1])d(E+P*.27,0,w,.14,.16,1,f);if(["ssm","sam"].includes(x))for(let P=-1;P<=1;P++)y([E+P*.17,.34,w+.31],[E+P*.17,1,w-.53],.078,u);else if(x==="signal")y([E,.26,w],[E,1.38,w],.025);else if(x==="medic"){d(E,.27,w,.49,.25,.72,u);for(let P of[0,1])d(E,.53,w,P?.37:.1,.02,P?.1:.37,12203311)}else["motor","transport"].includes(x)?d(E,.28,w+.11,.53,.31,.63,h,.79):(x==="spg"&&d(E,.28,w+.1,.52,.21,.56,c,.8),S(E,x==="spg"?.47:A?.4:.28,w,-1,1,A?1.26:1))}}if(t.rank!==0){for(let M=0;M<t.rear;M++)y([-.5+.49*M,.14,1.18],[-.5+.49*M,.61,.62],.105,l);for(let M=0;M<t.aid;M++)d(1.23,.01,-.75+M*.54,.35,.34,.43,h,.46);for(let M=0;M<t.front;M++)d(-.6+M*.6,0,-1.3,.34,.16,.24,l,.55);t.command&&y([0,.03,.49],[0,.97,.49],.023)}}else if(n.startsWith("star")){let x=Number(n.slice(4));for(let M=0;M<2;M++){let E=w=>{let A=w*Math.PI/x+M*Math.PI/x,P=(w%2?.76:1.66)*(1-M*.21);return[P*Math.sin(A),.65+M*.45+P*.31*Math.sin(A+M*3),-P*Math.cos(A)]};for(let w=0;w<2*x;w++)y(E(w),E(w+1),.052,M?p:u)}for(let M=0;M<x;M++)d(1.94*Math.sin(M*6.28/x),.75+.43*Math.sin(M),1.94*Math.cos(M*6.28/x),.11,.21,.11,u,.12)}else if(["city","airport","port"].includes(n)){if(d(0,0,0,3.6,.09,3.6,c),n==="airport"){for(let M=0;M<(t.runways??1);M++){let E=(M-((t.runways??1)-1)/2)*.6;d(E,.09,0,.45,.05,3.48,l);for(let w=-3;w<=3;w++)d(E,.14,w*.43,.033,.012,.19,u)}d(-1.38,.09,-1,.29,.7,.31,l),d(-1.38,.79,-1,.46,.105,.46,p)}else if(n==="city")for(let M=0;M<(t.city==="town"?5:12);M++)d(M%4*.66-1,.09,Math.floor(M/4)*.77-.98,.53,.47+M*7%5*.32,.59,l);else for(let M=-1;M<=1;M++)d(M,.1,1,.49,.11,2.49,l),y([M,.2,.16],[M,1,.16],.076),y([M,1,.16],[M+.48,1.23,.76],.047);let x=0;for(let M of["repair","supply","control"])for(let E=0;E<t[M];E++,x++){let w=x%2?1.38:-1.38,A=1.56-Math.floor(x/2)*.36;M==="supply"?y([w,.1,A],[w,.45,A],.16,u,8):d(w,.09,A,.43,M==="repair"?.32:.65,.29,M==="repair"?h:u,.79)}for(let M=0;M<t.deck;M++)_(1.45,.2,-1.53+M*.4,.22)}else{let x=n==="carrier"||t.runway>0,M=x?.78:n==="armored"?.58:n==="recon"?.34:.46,E=[[-1.4,.018,.31],[-1.15,.6,.25],[-.72,.95,.23],[-.3,1,.23],[.61,1,.23],[1.17,.7,.21],[1.4,.33,.18]];m(E.map(([I,C,D])=>[[-C*M,D,I],[C*M,D,I],[C*M*.86,-.055,I],[-C*M*.86,-.055,I]]),I=>I===0?h:c),x?d(0,.26,0,1.63,.058,2.75,h):d(0,.23,0,M*1.46,.108,1.21,l);let w=x?.63:0,A=n==="armored"?4:2;for(let I=0;I<A;I++)d(w,.334+I*.125,-.24,.33-I*.037,.13,.21,l,.82),d(w,.447+I*.125,-.24,.39-I*.04,.023,.22,u);let P=.35+A*.125;y([w,.32,.53],[w,.91,.53],.016,c),y([w,P+.27,-.24],[w,.9,.53],.007,f),y([w-.21,.83,.53],[w+.21,.83,.53],.012,c);for(let I of[-1,1])y([I*M*.65,.25,-.49],[w,P+.05,-.24],.009,l);d(w,P,-.24,.32,.033,.14,p),y([w,P,-.24],[w,P+.375,-.24],.021);for(let I=0;I<(t.bridge||1);I++)d(w,P+.093+I*.078,-.24,.34-I*.04,.015,.018,f);for(let I=0;I<(n==="armored"?2:1);I++){let C=.078+I*.219;y([w,.31,C],[w,.731,C+.04],.086,l,8),y([w,.704,C+.04],[w,.77,C+.04],.093,f,8)}for(let[I,C]of[["fore",-1],["aft",1]])(t[I]??[]).forEach((D,V)=>S(0,.24+V*.105,C*(1.04-V*.245),C,D,1));t.mid?.forEach((I,C)=>S(-M*.61,.35,-.43+C*.31,-1,I,.51)),t.mid2?.forEach((I,C)=>S(M*.61,.35,-.26+C*.31,1,I,.51)),t.beam?.forEach((I,C)=>S((C%2?1:-1)*M,.23,-.51+Math.floor(C/2)*.32,0,I,.54,C%2?1:-1)),t.tail?.forEach((I,C)=>S((C-1)*.16,.26,1.23,1,I,.37));for(let I=0;I<t.catapult;I++)y([0,.29,1.08],[I?-.63:.63,.4,1.34],.048,u);for(let I=0;I<Math.min(t.deck,x?6:2);I++)_(I%2?-.29:.24,.41,x?-.97+Math.floor(I/2)*.74:1.19,.22);for(let I of[-1,1])for(let C=1;C<E.length;C++){let[D,V,U]=E[C-1],[Z,O,Y]=E[C];y([M*V*I,U,D],[M*O*I,Y,Z],.009,u),y([.9*M*V*I,.02,D],[.9*M*O*I,.02,Z],.012,u)}for(let I of[-1,1])for(let C=-3;C<=3;C++)d(M*I,.145,C*.185,.017,.02,.021,C%3?f:p)}let T=new de;return T.setAttribute("position",new Qt(i,3)),T.setAttribute("color",new Qt(s,3)),T.computeVertexNormals(),T}function Gd(n,t=!1){let e=[],i=[];function s(l,u,h,p){e.push(...l,...u,...h);for(let f=0;f<3;f++)i.push(p,p,p)}function r(l,u,h,p=.8,f=.6){let g=l.length,v=l.reduce(([b,_],[S,T])=>[b+S/g,_+T/g],[0,0]),m=l.map(([b,_])=>[b,u,_]),d=l.map(([b,_])=>[v[0]+(b-v[0])*p,u+h,v[1]+(_-v[1])*p]),y=[v[0],u+h+.022,v[1]];for(let b=0;b<g;b++){let _=(b+1)%g,S=f*(.045+.095*(1+Math.sin(b*2.3)));if(t||(s([v[0],u,v[1]],m[b],m[_],.07),s(m[b],m[_],d[b],S),s(d[b],m[_],d[_],S)),s(d[b],d[_],y,f*(t?1:b%2?.48:.68)),!t&&h>.12){let T=[d[b][0],d[b][1]-.022,d[b][2]],x=[d[_][0],d[_][1]-.022,d[_][2]];s(T,x,d[b],.98),s(d[b],x,d[_],.98)}}}let o=(l,u,h,p,f,g,v=.62)=>r([[l-h,u-p],[l+h,u-p],[l+h,u+p],[l-h,u+p]],f,g,.82,v),a=(l,u,h=!1)=>Array.from({length:l},(p,f)=>{let g=f*2*Math.PI/l,v=h&&f%2?u*.46:u;return[Math.sin(g)*v,-Math.cos(g)*v]});if(n==="ballistic"){let l=a(t?3:8,t?.33:.23);for(let u=0;u<l.length;u++){let h=l[u],p=l[(u+1)%l.length],f=u%2?.58:.88;s([0,0,-1.8],[...h,-1.1],[...p,-1.1],1),s([...h,-1.1],[...p,-1.1],[...p,1.8],f),s([...h,-1.1],[...p,1.8],[...h,1.8],f),u>=2&&s([...l[0],1.8],[...l[u-1],1.8],[...h,1.8],.16)}for(let[u,h]of[[1,0],[-1,0],[0,1],[0,-1]])s([0,0,.53],[u*.6,h*.6,1.6],[0,0,1.44],.89)}else if(n==="sub"||n==="subdeck"){let l=n==="subdeck",u=l?.36:.26,h=[[0,-1.4],[u*.75,-1.28],[u,-.89],[u,.52],[0,1.4],[-u,.52],[-u,-.89],[-u*.75,-1.28]];r(h,-.13,.26,1,t?.81:.53),s([0,.01,.85],[.55,.01,1.2],[-.55,.01,1.2],.68),s([0,.01,.89],[0,.34,1.22],[0,.01,1.28],.96);for(let p of[-1,1])s([0,0,-1.17],[p*.55,.02,-.95],[0,0,-.85],.81);l&&o(0,0,.66,1.35,.13,.07,.75),(!l||!t)&&o(l?.43:0,0,.125,.26,l?.2:.13,.27,.98),t||o(l?.43:0,-.09,.023,.026,l?.47:.4,.21,.63)}else if(n==="crawler"){r([[0,-1.4],[.48,-.78],[.54,1.08],[.29,1.4],[-.29,1.4],[-.54,1.08],[-.48,-.78]],.24,.24,1,t?1:.64);for(let l of[-1,1]){let u=l*.54;if(t)s([u-.17,.26,-1.06],[u+.17,.26,-1.06],[u+.17,.26,1.06],.45),s([u-.17,.26,-1.06],[u+.17,.26,1.06],[u-.17,.26,1.06],.45);else for(let h of[-.55,.55])o(u,h,.183,.54,0,.27,.44)}o(0,-.02,.21,.29,.48,.36,.85),t||o(0,-.73,.16,.19,.48,.16,.69)}else if(n==="skyship")r([[0,-1.4],[.53,-1.08],[.78,-.4],[.65,.82],[0,1.4],[-.65,.82],[-.78,-.4],[-.53,-1.08]],.45,.33,1,.91),s([0,.8,.65],[0,1.65,1.36],[0,.8,1.29],.84),s([-1,.8,1.29],[1,.8,1.29],[0,.8,.76],.72);else if(n.startsWith("star"))r(a(2*Number(n.slice(4)),1.8,!0),0,.16,.95,.85),t||r(a(4,.65),.17,.78,.08,1);else if(n==="flying-wing"){if(r([[0,-1.35],[2.14,.77],[2.03,1.06],[.71,.51],[.49,.84],[0,.68],[-.49,.84],[-.71,.51],[-2.03,1.06],[-2.14,.77]],.02,.14,1,.94),!t)for(let l of[-1,1])o(l*.57,-.09,.16,.48,.15,.16,.82)}else if(n==="wing"||n==="rotor")r([[0,-2],[.24,-.5],[1.85,.64],[.2,.34],[.44,1.24],[0,1],[-.44,1.24],[-.2,.34],[-1.85,.64],[-.24,-.5]],0,.1,.98,.85),t||o(0,-.24,.13,.81,.09,.17,1),n==="rotor"&&o(0,0,1.7,.046,.39,.04,1);else if(["armor","column","battery"].includes(n)){if(o(0,0,1,1.3,0,.38,.47),!t)if(n==="column")for(let l of[-.5,0,.5])o(l,0,.14,.78,.38,.39,1);else o(0,.13,.53,.56,.38,.43,.85),o(0,-.84,.085,.87,.73,n==="battery"?.38:.11,1)}else if(["port","airport","city"].includes(n)){if(o(0,0,1.7,1.5,0,.16,.38),!t)if(n==="city")for(let l=0;l<6;l++)o(l%3-1,l<3?-.6:.6,.37,.41,.16,.48+l*7%5*.33,.76);else if(n==="airport")o(0,0,.13,1.47,.16,.06,1),o(.94,.36,.34,.33,.16,.81,.75);else for(let l=-1;l<=1;l++)o(l,1,.24,1,.16,.32,.93)}else{let l=n==="carrier",u=l?.94:n==="armored"?.85:n==="recon"?.5:.7,h=l?.8:n==="auxiliary"?.55:.025;if(!t)for(let p of[-1,1])for(let f=0;f<9;f++){let g=-1.4+f*.31,v=p*(u+.08)*Math.min(1,(g+1.57)*1.9);s([v,0,g],[v*1.15,.003,g+.28],[v*.8,0,g+.23],.034),s([v,.007,g],[v*1.09,.007,g+.16],[v,.007,g+.198],.66+.46*Math.sin(f*7))}if(r([[-h,-1.4],[h,-1.4],[u,-.68],[u,1.09],[u*.66,1.4],[-u*.66,1.4],[-u,1.09],[-u,-.68]],0,.3,1.03,t?1:.52),!t){if(l&&o(-.19,0,.048,1.33,.32,.03,1),n==="auxiliary")for(let p=-1;p<2;p++)o(0,p*.75,.54,.27,.32,.31,.76);else if(o(l?.62:0,.12,l?.14:u*.56,.42,.31,.35,.78),o(l?.62:0,.12,.092,.11,.66,n==="recon"?.59:.28,1),n==="armored")for(let p of[-.74,.86])o(0,p,.25,.19,.32,.19,.88)}}let c=new de;return c.setAttribute("position",new Qt(e,3)),c.setAttribute("color",new Qt(i,3)),c}function Ty(n){let t=n.trim().split(/\s+/),e=[],i;for(let s=0;s<t.length;){let r=t[s++],o=()=>new Mt(+t[s++],+t[s++]);if(r==="M")i=[o()],e.push(i);else if(r==="L")i.push(o());else if(r==="Q")i.push(...new qi(i.at(-1),o(),o()).getPoints(8).slice(1));else if(r==="Z")i.closed=!0,i.push(i[0]);else throw Error("Unsupported map path: "+r)}return e}function Hd(n){let t=n?.parts??[{d:"M 0 -12 L 10 0 L 0 12 L -10 0 Z",fill:"currentColor"}];if(n?.shadow)return new Dr(1.6,.16,6,24).scale(1,.5,1).rotateX(Math.PI/2);let e=[];for(let o of t)for(let a of Ty(o.d))if(a.closed&&o.fill==="currentColor")e.push(new Yi(a));else for(let c=1;c<a.length;c++){let l=a[c-1],u=a[c],h=new Mt(l.y-u.y,u.x-l.x).normalize().multiplyScalar(.85);e.push(new Yi([l.clone().add(h),u.clone().add(h),u.clone().sub(h),l.clone().sub(h)]))}let i=new Pr(e,{depth:1,bevelEnabled:!1});i.computeBoundingBox();let s=i.boundingBox.getSize(new B),r=n?.mapScale??5/Math.max(1,s.x,s.y);return i.center().scale(r,r,.85).rotateX(Math.PI/2)}function Ay(n){if(n.index)return n;let t=Object.values(n.attributes),e=n.attributes.position.count,i=[],s=[],r=new Map,o=t.map(({array:u,itemSize:h})=>({data:u instanceof Float32Array?new Uint32Array(u.buffer,u.byteOffset,u.length):u,itemSize:h})),a=o[t.indexOf(n.attributes.position)].data,c=new Int32Array(e);function l(u,h){for(let{data:p,itemSize:f}of o)for(let g=0;g<f;g++)if(p[u*f+g]!==p[h*f+g])return!1;return!0}for(let u=0,h=0;u<e;u++,h+=3){let p=Math.imul(a[h],73856093)^Math.imul(a[h+1],19349663)^Math.imul(a[h+2],83492791),f=r.get(p)??-1,g=f;for(;g>=0&&!l(u,i[g]);)g=c[g];g<0&&(g=i.length,c[g]=f,r.set(p,g),i.push(u)),s.push(g)}if(i.length===e)return n;for(let[u,h]of Object.entries(n.attributes)){let{array:p,itemSize:f}=h,g=new p.constructor(i.length*f);for(let v=0,m=0;v<i.length;v++)for(let d=0;d<f;d++)g[m++]=p[i[v]*f+d];n.setAttribute(u,new Ie(g,f,h.normalized))}return n.setIndex(s),n}var Ey={parts:[{d:"M -9 -9 L 9 9 M -9 9 L 9 -9"}]},Ih=new B;function Ph(n,t,e,i=1){let s=Number.isFinite(e)?e:0;return n.makeRotationY(-s*Math.PI/180).scale(Ih.setScalar(i)).setPosition(t)}function Lh(n,t){let e=t*n.itemSize,i=e+n.itemSize,s=n.updateRanges[0];if(s){let r=Math.max(i,s.start+s.count);s.start=Math.min(e,s.start),s.count=r-s.start}else n.addUpdateRange(e,n.itemSize);n.version||n.onUpload(()=>n.clearUpdateRanges()),n.needsUpdate=!0}function Fl(n,t,e){let i=n.instanceMatrix,s=t*16;for(let r=0;r<16;r++)if(!Object.is(i.array[s+r],Math.fround(e.elements[r]))){n.setMatrixAt(t,e),Lh(i,t);return}}function Wd(n,t,e){let i=n.instanceColor?.array,s=t*3;i&&i[s]===Math.fround(e.r)&&i[s+1]===Math.fround(e.g)&&i[s+2]===Math.fround(e.b)||(n.setColorAt(t,e),Lh(n.instanceColor,t))}function Ol(n,t){let e=new Map,i=new ee,s=new ee,r=new xn({transparent:!0,depthTest:!1,side:we});r.forceSinglePass=!0;let o=r.clone(),a=r.clone();a.vertexColors=!0;let c=a.clone(),l=new Ji({vertexColors:!0,flatShading:!0,side:we}),u=l.clone();u.transparent=!0,u.forceSinglePass=!0;let h={value:new B},p=Ch(h),f=Ch(h,!0),g=new It("#ff635c"),v=new It(16777215),m,d=.21,y=.26,b=new xn({color:725285,transparent:!0,opacity:.32,depthWrite:!1,side:we});b.forceSinglePass=!0;let _=[],S=[],T=[],x,M,E;function w(C,D,V,U,Z=6){let O=e.get(C);if(O&&e.delete(C),!O||O.instanceMatrix.count<D){let Y=O?.geometry??Ay(V());O&&(n.remove(O),O.dispose());let q=Math.max(1,2**Math.ceil(Math.log2(Math.max(1,D))));(U===p||U===f)&&Y.setAttribute("amaCover",new Un(new Float32Array(q),1).setUsage(En)),O=new oi(Y,U,q),O.instanceMatrix.setUsage(En),O.frustumCulled=!1,O.renderOrder=Z,n.add(O)}return O.visible=!0,O.count=D,e.set(C,O),S.push(O),O}let A,P;function I(C,D=0,V=null){V!==A&&(A=V,P=V?new WeakMap:null),E=D;for(let Z of S)Z.visible=!1;S.length=0,_.length=C.length;let U=new Map;for(let[Z,O]of C.entries()){let Y=O.status==="sunk"&&O.beforeStatus!=="sunk",q=O.symbol?.shadow||["classified","shadow"].includes(O.observationLevel),G=q?null:O.form,k=q?{shadow:!0}:O.symbol,N=O.lod??(O.far?"far":"near");if(N==="near"&&G&&!G.layout?.plan){let at=Rh(G.kind,G.layout,1+2*(G.length-1));at&&(G={...G,layout:{...G.layout,plan:at}})}let K=G?.layout?.plan,j=K?.wing&&N!=="near"?"flying-wing":G?.kind,et;if(j&&N!=="near")et=N+":"+Number(Y)+":"+j;else{let at=N==="near"?K??G?.layout:null,st=at??k,ft=P?.get(st);ft&&ft.shape===j&&ft.fade===Y&&ft.lod===N?et=ft.key:(et=JSON.stringify([j??k,Y,N,at]),P&&st&&typeof st=="object"&&!q&&P.set(st,{key:et,shape:j,fade:Y,lod:N}))}let Q=U.get(et);Q||(Q={symbol:k,count:0,fade:Y,form:G,lod:N,shape:j},U.set(et,Q)),Q.count++;let lt=_[Z]??={tint:new It},Ct=lt.tint.set(O.color??(O.side==="ally"?6864383:O.side==="enemy"?16751461:O.side==="neutral"?16769876:12041679));q?Ct.set(12041679):K&&N==="near"?Ct.set(kd(O.side)):G&&N==="near"?Ct.lerp(v,.72):K&&N==="medium"&&Ct.lerp(v,.54),lt.group=Q,lt.heading=O.heading,lt.form=G}for(let[Z,O]of U){let{form:Y,lod:q,fade:G}=O,k=Y&&q==="near",N=k&&Y.layout?.plan?G?f:p:k?G?u:l:Y?G?c:a:G?o:r;O.mesh=w(Z,O.count,()=>k?Vd(Y.kind,Y.layout):Y?Gd(O.shape,q==="far"):Hd(O.symbol),N),O.mesh.castShadow=O.mesh.receiveShadow=!!k&&D===2}for(x=w("wrecks",C.length,()=>Hd(Ey),r),x.count=0,M=D?w("shades",C.length,()=>new br(1,10).rotateX(-Math.PI/2),b,1):null,M&&(M.count=0);e.size>S.length+12;){let[Z,O]=e.entries().next().value;e.delete(Z),n.remove(O),O.geometry.dispose(),O.dispose()}}return I(t),{configure:I,lighting(C,D=0,V,U){m=U;let Z=V?.night??+(C==="night");if(h.value.set(V?.dusk??+(C==="dusk"),Z,D),b.opacity=.32*(1-.71*D)*(1-.48*Z),V){let[O,Y,q]=V.solar,G=.55-.34*Y;d=-O*G,y=-q*G}},get models(){return S.reduce((C,D)=>C+(D.geometry.userData.fieldModel?D.count:0),0)},begin(C=1){T.length=0,f.opacity=u.opacity=c.opacity=o.opacity=C;for(let D of S)D.count=0},set(C,D,V,U=0,Z=!1){if(!(V>0))return;if(Z){let j=x.count++;Fl(x,j,Ph(i,D,0,V)),Wd(x,j,g);return}let{group:O,heading:Y,form:q,tint:G}=_[C],k=O.mesh,N=k.count++;if(Ph(i,D,Y,V),q){let{length:j,ship:et}=q;i.scale(Ih.set(et?1:j,et?Math.sqrt(j):j,j))}U&&i.multiply(s.makeRotationX(U)),Fl(k,N,i),Wd(k,N,G);let K=k.geometry.attributes.amaCover;if(K){let j=m?.fronts?.length?ui(mh(m,{x:D.x,y:D.z})).cover:h.value.z;K.getX(N)!==Math.fround(j)&&(K.setX(N,j),Lh(K,N))}q?.kind.startsWith("star")&&O.lod==="near"&&T.push({mesh:k,index:N,base:i.clone(),y:D.y}),M&&q&&O.lod!=="far"&&D.y>=0&&!["skyship","wing","rotor","ballistic"].includes(q.kind)&&!q.kind.startsWith("star")&&(E===1||D.y===0)&&(Ph(i,D,Y,V),i.scale(Ih.set(q.ship?.92:q.length,1,q.length*1.5)),i.elements[12]+=V*d,i.elements[13]+=.02,i.elements[14]+=V*y,Fl(M,M.count++,i))},animate(C){for(let D of T)i.copy(D.base).multiply(s.makeRotationY(C*.36)),i.elements[13]=D.y+Math.sin(C*1.31)*.25,Fl(D.mesh,D.index,i)},get moving(){return T.length>0},finish(){for(let C of S)C.visible=C.count>0},dispose(){for(let C of e.values())n.remove(C),C.geometry.dispose(),C.dispose();e.clear(),_.length=S.length=T.length=0,A=P=null,p.dispose(),f.dispose(),l.dispose(),u.dispose(),r.dispose(),o.dispose(),a.dispose(),c.dispose(),b.dispose()}}}function Bl(n,t){let e=new Ir(1),i=new xn({transparent:!0,opacity:.9,depthTest:!1}),s=new oi(e,i,Math.max(1,Math.min(3e4,t)));s.count=0,s.frustumCulled=!1,s.renderOrder=7,n.add(s);let r=new Fe,o=new It;s.instanceMatrix.setUsage(En);let a=1,c=s.instanceMatrix.count;function l(h){!h||!s.count||(h.clearUpdateRanges(),h.addUpdateRange(0,h.itemSize*s.count),h.needsUpdate=!0)}function u(h,p,f,g,v,m=1){g<=0||s.count>=c||(r.position.set(h,p,f),r.scale.set(g,g*m,g),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(v)))}return{begin(h=1,p=s.instanceMatrix.count){s.count=0,a=h,c=Math.min(s.instanceMatrix.count,p)},get count(){return s.count},get full(){return s.count>=c},damage(h,p,f,g,v,m=null){if(s.count>=c||!g&&!v)return;let d=(m??0)*Math.PI/180,y=Math.ceil(5*a),b=Math.ceil(9*a);if(g)for(let _=0;_<y;_++){let S=(f*.45+_/y)%1;u(h.x+(m==null?S*3:-Math.sin(d)*S*10)*p,h.y+(.7+S*(m==null?9:1.6))*p,h.z+(m==null?0:Math.cos(d)*S*10*p),p*(.6+1.35*S)*(1-S**8),_%2?2567219:3752010)}if(v)for(let _=0;_<b;_++){let S=(f*1.7+_/b)%1;u(h.x+Math.cos(_*17+S)*p*.75,h.y+(.6+S*2.9)*p,h.z+Math.sin(_*7)*p*.74,p*(1-S)*.7,S<.32?16772228:S<.62?16747798:15221012,2.3)}},launch(h,p,f,g){if(f<0||f>=.32||s.count>=c)return;let v=f/.32;!g&&v<.3&&u(h.x,h.y+p*.8,h.z,2.2*p*(1-v/.3),16768891);let m=Math.ceil(10*a);for(let d=0;d<m;d++){let y=v*(.5+d/(m*1.5));u(h.x+Math.cos(d*2.4)*p*y*2,h.y+p*y*4,h.z+Math.sin(d*2.4)*p*y*2,p*(1-v)*(g?.38:.52+v),g?10022399:9934488)}},puff:u,finish(){s.visible=s.count>0,l(s.instanceMatrix),l(s.instanceColor)},dispose(){n.remove(s),s.dispose(),i.dispose(),e.dispose()}}}var ho=(n,t=0)=>n<.7?n*1242/.7:1242+(n-.7)*1058/.3+(n>=1?t*1e3:0);function Dh(n,t){let{start:e,arrival:i}=t.timing;return n<e?.085+(n-e)*.7/1242:n<i?.085+.615*(n-e)/(i-e):.7+.3*(n-i)/1058}var Xd={direct:"#ff8426",lobbed:"#ffa223",inertial:"#ffb354",ray:"#aa76ff",radar:"#ff3432",computer:"#37e9ab"};function qd(n){return n.underwater?"#00ceff":n.large?"#ff5421":Xd[n.id]??Xd.direct}function Yd(n,t,e,i){let s=t.x-n.x,r=t.y-n.y,o=Math.hypot(s,r),a=4*i*(1-i),c=0,l=0;if(e.large)c=.42*a;else switch(e.id){case"lobbed":c=.21*a;break;case"inertial":c=.04*a;break;case"radar":l=.12*a,c=.055*a;break;case"computer":l=.065*a*(2*i-1),c=.025*a;break}let u=n.z+(t.z-n.z)*i+o*c;if(e.underwater){let h=Math.min(n.z,t.z,0)-Math.min(6,o*.035);u=h+(n.z-h)*Math.max(0,1-4*i)**2+(t.z-h)*Math.max(0,4*i-3)**2,e.id==="inertial"&&(u=n.z+(t.z-n.z)*i*i),e.id==="lobbed"&&(u+=Math.min(3,o*.012)*a)}return{x:n.x+s*i-r*l,y:n.y+r*i+s*l,z:u}}var Cy=n=>Math.max(0,Math.min(1,n)),Jn=.596;function Xs(n,t){if(t?.kind==="ray")return n<Jn?0:1;let e=Cy((n-.085)/.615);return t?.reentry?.63*e+.37*e*e:t?.large&&t.pendingImpact?.58*e+.42*e*e:t?.underwater?e:t?.kind==="lobbed"?e+.049*Math.sin(2*Math.PI*e):t?.kind==="direct"?e+.033*Math.sin(2*Math.PI*e):e}function Zd(n,t,e){let i={x:n.x,y:n.z,z:n.y},s={x:t.x,y:t.z,z:t.y},r={...e,id:e.kind},o=e.large&&(e.pendingImpact||e.reentry),a=Math.hypot(t.x-n.x,t.z-n.z),c=e.underwater&&n.y>0?Math.min(.46,.22+n.y/(a+1)*.48):0,l=e.underwater&&t.y>0?1-Math.min(.4,.18+t.y/(a+1)*.48):1,u=Math.min(0,n.y,t.y)-Math.min(6,.035*a),h=[0,.28,.57,.8,1],p=[0,.063,-.038,.024,0];return{entry:c,exit:l,getPoint(f,g=new B){if(f<=0)return g.copy(n);if(f>=1)return g.copy(t);if(o){let m=e.reentry?f*(2-f):f*f;return g.lerpVectors(n,t,m).setY(n.y+(t.y-n.y)*(e.reentry?f*f:f*(2-f)))}let v=Yd(i,s,r,f);if(g.set(v.x,v.z,v.y),r.id==="computer"){let m=0;for(;m<3&&f>h[m+1];)m++;let d=(f-h[m])/(h[m+1]-h[m]),y=S=>S<.12?S*S/.24:S-.06,b=d<.5?y(d)/.88:1-y(1-d)/.88,_=p[m]+(p[m+1]-p[m])*b;g.x=n.x+(t.x-n.x)*f-(t.z-n.z)*_,g.z=n.z+(t.z-n.z)*f+(t.x-n.x)*_}if(!e.underwater){let m=(e.deflection||0)*4*f*(1-f);return e.kind==="lobbed"&&(g.y+=a*.059*m,g.z+=(t.x-n.x)*m*.023),e.kind==="radar"&&(g.z+=(t.x-n.x)*m*.136,g.x-=(t.z-n.z)*m*.136,g.y+=a*.029*m),g}if(f<c)g.y=n.y*(1-(f/c)**2);else if(f>l)g.y=t.y*((f-l)/(1-l))**2;else{let m=(f-c)/(l-c);g.y=u+(Math.min(0,n.y)-u)*Math.max(0,1-4*m)**2+(Math.min(0,t.y)-u)*Math.max(0,4*m-3)**2,r.id==="lobbed"&&(g.y=Math.min(0,g.y+Math.min(3,a*.012)*4*m*(1-m))),r.id==="inertial"&&(g.y=Math.min(0,n.y)*(1-m*m)+Math.min(0,t.y)*m*m-Math.min(3,.021*a)*4*m*(1-m))}return g}}}function Jd(n,t,e,i,s){if(i||!e)return 0;let r=0;for(let{shot:o,a,b:c,time:l=n}of t)if(!(l<.04||l>=.88)&&!(o.skipFlash||o.ram||o.underwater)){if(l<.7){if(l>.15||a.y<0||!["lobbed","direct"].includes(o.kind)||!s(a,0))continue;r=Math.max(r,(o.kind==="lobbed"?.009:.006)*(1-(l-.04)/.11)**2)}else if(o.large&&!o.pendingImpact&&(o.hits||o.blast)&&c.y>=0&&s(c,0)){r=.043*(1-(l-.7)/.18)**3;break}}return Math.min(1,e)*r}function Nh(n,t,e,i){if(!e)return i();let s=n.projectionMatrix.elements,r=s[8],o=s[9],a=t<.7?(t-.04)*1.775:(t-.7)*3.527,c=()=>n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{return s[8]+=e*(.68*Math.cos(a*73)+.32*Math.sin(a*127))/n.aspect,s[9]+=e*(.74*Math.cos(a*91)+.26*Math.cos(a*163)),c(),i()}finally{s[8]=r,s[9]=o,c()}}function Ry(n){if(n.length<=48)return n;let t=new sn;for(let r of n)t.expandByPoint(r.a).expandByPoint(r.b),r.heading=new B().subVectors(r.b,r.a).normalize(),r.distance=1/0;let e=t.max.distanceToSquared(t.min),i=[],s=n[0];for(;s&&i.length<36;){let r=s;i.push(r),s=null;let o=e*.08**2;for(let a of n){if(a.group===r.group){let c=Math.max(r.a.distanceToSquared(a.a),r.b.distanceToSquared(a.b)),l=r.heading.distanceToSquared(a.heading);a.distance=Math.min(a.distance,c+l*e*.08)}a.distance>o&&(s=a,o=a.distance)}}return i}function Py(n){if(n.kind!=="ray")return-1;if(!n.timing)return ho(Jn);let{start:t,arrival:e}=n.timing;return t+(e-t)*(Jn-.085)/.615}function Kd(n,t,e,i){let s=new Map;for(let{a:_,b:S,i:T,shot:x}of n){if(x.ram||x.skipFlash||i.has(x.actorId)||i.has(x.targetId)||x.pendingImpact&&!(x.large&&x.kind==="inertial"))continue;let M=[x.kind,!!x.large,!!x.underwater,!!x.reentry,!!x.pendingImpact].join(":"),E=[_.x,_.y,_.z,S.x,S.y,S.z,M,x.deflection||0].join(":"),w=Py(x);s.has(E)&&s.get(E).at<=w||s.set(E,{index:T*(e+1)*3,shot:x,a:_,b:S,group:M,at:w})}if(!s.size)return null;let r=[],o=[],a=new It;function c(_){let S=r.length/3,T=[],x=Math.min(e,Math.max(1,Math.floor(4e3/_.length)));_.sort((M,E)=>M.at-E.at);for(let{index:M,shot:E,at:w}of _){let A=r.length/3-S;if(A/2+x>4e3)break;E.kind==="ray"&&T.push({at:w,count:A}),a.set(qd({id:E.kind,large:E.large,underwater:E.underwater}));for(let P=0;P<x;P++){let I=M+3*Math.round(e*P/x),C=M+3*Math.round(e*(P+1)/x);E.underwater&&P%2&&P<x-1||(r.push(t[I],t[I+1],t[I+2],t[C],t[C+1],t[C+2]),o.push(a.r,a.g,a.b,a.r,a.g,a.b))}}return{start:S,count:r.length/3-S,beams:T}}let l=Array.from(s.values()),u=Ry(l),h=c(u),p=u===l?h:c(l),f=new de;f.setAttribute("position",new Qt(r,3)),f.setAttribute("color",new Qt(o,3));let g=new Fn({vertexColors:!0,transparent:!0,opacity:.22,depthTest:!1,depthWrite:!1}),v=new Xn(f,g);v.renderOrder=4,v.name="replay-flight-guides",v.layers.set(1);let m=.22*Math.min(1,Math.sqrt(18/s.size)),d=Math.min(.12,.22*Math.sqrt(18/Math.sqrt(u.length*s.size))),y=!1;function b(_,S,T=1,x=ho(_)){y=S||T<(y?.68:.56);let M=y?p:h;g.opacity=S?Math.min(.045,m):M===p?m:d;let{beams:E,start:w,count:A}=M,P=0,I=E.length;for(;P<I;){let C=P+I>>1;E[C].at<=x?P=C+1:I=C}f.setDrawRange(w,E[P]?.count??A)}return b(0,!1),{layer:v,update:b}}var Iy=`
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
   }else if(style.y==0.||style.y==5.||style.y==6.){
     vec2 axis=length(d.xy)>.0001?normalize(d.xy):vec2(1.,0.);
     a.xyz+=d*(position.x*.5+.5);
     a.xy+=size*((style.y==0.?position.x:0.)*axis+position.y*vec2(-axis.y,axis.x));
   }else a.xy+=size*position.xy;
   gl_Position=projectionMatrix*a;
 }`,Ly=`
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
   if(mode==6.){
     float ripple=.62+.38*noise(p*3.+v.w);
     amp=ripple*exp(-3.1*abs(p.y));
   }else if(mode==5.){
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
 }`,_w=Math.PI*2,un=n=>Math.min(1,Math.max(0,n));var Dy={direct:16741658,lobbed:16752184,inertial:16757325,ray:11241727,radar:16734516,computer:3862205};function $d(n,t,e,i=1){let s=Math.max(1,Math.min(t.trails,e*164)),r=new Ki;r.setAttribute("position",new Qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);function o(G,k){let N=new Un(new Float32Array(s*k),k);return N.setUsage(En),r.setAttribute(G,N),N}let a=o("origin",3),c=o("delta",3),l=o("hue",3),u=o("style",4),h=new Le({vertexShader:Iy,fragmentShader:Ly,uniforms:{mirrorPass:{value:!1}},transparent:!0,side:we,depthTest:!1,depthWrite:!1,blending:Ea,blendSrc:Ca,blendDst:Hr});h.forceSinglePass=!0;let p=new Te(r,h);p.onBeforeRender=(G,k,N)=>{h.uniforms.mirrorPass.value=!!N.userData.reflection,h.uniformsNeedUpdate=!0},p.frustumCulled=!1,p.renderOrder=12,p.visible=!1,p.name="replay-attack-batch",n.add(p);let f=new It,g=new B(0,1,0),v=new B,m=new B,d=new B,y=new B,b=new B,_=new B(.23,.91,.34).normalize(),S=new Set,T=new Map,x=0,M=s,E=1;function w(G,k,N,K,j,et,Q=0){et*=i*E,!(x>=M||et<.004||K<=0)&&(a.setXYZ(x,k.x,k.y,k.z),G===0||G===5||G===6?c.setXYZ(x,N.x-k.x,N.y-k.y,N.z-k.z):G===3&&c.setXYZ(x,N.x,N.y,N.z),f.set(j),l.setXYZ(x,f.r,f.g,f.b),u.setXYZW(x,K,G,et,Q),x++)}let A=new B,P=new B;function I(){v.normalize(),m.crossVectors(v,g),m.lengthSq()<.001?m.set(1,0,0):m.normalize(),A.crossVectors(m,v).normalize()}function C(G,k,N,K,j){let{a:et,curve:Q,i:lt,shot:Ct}=G;if(Ct.reentry||Ct.kind==="ray"||Ct.underwater&&et.y>0||Q.getPoint(.04,v).sub(et).lengthSq()<1e-9)return;I();let at=un((k-.04)/.27),st=1-at;if(j){w(3,et,v,N*(.3+at*3.4),6735572,st*.35,lt);for(let rt=0;rt<12&&x<M;rt++){let ut=rt*2.4+lt;d.copy(et).addScaledVector(v,N*at*(rt*.32+.35)).addScaledVector(m,N*.56*Math.sin(ut)),d.y+=N*(.45*Math.cos(ut)+at*at),w(1,d,null,N*(.26+rt*.044),9031642,.27*st)}return}let ft=Ct.kind==="lobbed"||Ct.kind==="direct",X=(1-un((k-.072)/(ft?.13:.18)))**2;if(!X)return;let $=N*(Ct.kind==="direct"?.84:ft?1:.61);b.copy(et),b.y+=N*.54;let pt=1-Math.exp(-.45-16*at);if(w(1,b,null,$*(ft?9.2:6),K,X*(ft?2.32:1.35)),d.copy(b).addScaledVector(v,$*(ft?9.6:5)*pt),w(5,b,d,1.65*$,K,1.65*X),ft){P.copy(b).addScaledVector(v,$*(.8+at*9)),w(3,P,v,$*(.28+pt*2.7+at*4.2),16766614,.76*X,lt);for(let rt of[-1,1])y.copy(b).addScaledVector(m,rt*$*(2+pt*4)).addScaledVector(v,$*.68),w(5,b,y,$*1.24,16747310,X*1.24);for(let rt=0;rt<14&&x<M;rt++){let ut=rt*2.4+lt;d.copy(b).addScaledVector(v,$*pt*(3+6*(.5+.5*Math.sin(rt*49)))),d.addScaledVector(m,$*pt*Math.cos(ut)*3).addScaledVector(A,$*pt*Math.sin(ut)*2.6),y.copy(b).lerp(d,.18+.63*at),w(5,y,d,$*(rt%4?.19:.52),rt%3?K:16767878,X)}}for(let rt=0;rt<6&&x<M;rt++)d.copy(b).addScaledVector(v,$*pt*(1.7+rt*.84)),d.addScaledVector(m,(rt%2?-1:1)*$*(.28+.19*rt)),d.y+=$*.58*Math.sin(rt*7.5),w(2,d,null,$*(2.1-rt*.17),K,X*.91,lt+rt*.72+at)}function D(G,k,N,K){let j=(k-.04)/.6;if(j>=1||K||G.shot.kind==="ray"||G.shot.reentry||G.shot.underwater)return;let et=.57*un(j*6.8)*(1-j**2),Q=Math.ceil(7*t.density);G.curve.getPoint(.04,v).sub(G.a),I();for(let lt=0;lt<Q&&x<M;lt++){let Ct=G.i+lt*2.39996,at=Math.sqrt(j)*(1+lt/Q)*N*2;d.copy(G.a).addScaledVector(v,at*(.35+.8*Math.sin(Ct*4))),d.addScaledVector(m,at*Math.cos(Ct)),d.x+=at*.38,d.y+=j*N*(1.2+3.6*lt/Q),w(4,d,null,N*(1.15+Math.sqrt(j)*2.9),lt%2?9474455:6448756,et,Ct+j*.9)}}function V(G,k,N){let K=hd(G.shot,G.b.y),j=Math.min(M-x,Math.ceil(16*t.density));ud(K,k,G.i,j,(et,Q,lt,Ct,at,st,ft)=>{d.set(G.b.x+et*N,G.b.y+Q*N,G.b.z+lt*N),w(K==="bubbles"?1:4,d,null,Ct*N*1.24,at,K==="bubbles"?st*.48:st,ft)})}function U(G,k,N,K,j){let{a:et,b:Q,shot:lt}=G,Ct=k-Jn;if(Ct<0){if(j||lt.skipFlash)return;let st=un((k-.19)/(Jn-.19));if(!st||(v.subVectors(Q,et),!v.lengthSq()))return;I(),b.copy(et),b.y+=N*.55,w(1,b,null,N*(1.16+7.7*st),K,st*st*1.65),w(3,b,v,N*(.56+6.75*(1-st)),13153279,st*1.08,G.i),w(3,b,g,N*(.8+5.42*(1-st)),9860348,st*.81,G.i+.32);for(let ft=0;ft<18&&x<M;ft++){let X=ft*2.4+G.i,$=(st*1.32+ft/18)%1;d.copy(b).addScaledVector(m,N*Math.cos(X)*7.3).addScaledVector(A,N*Math.sin(X)*7.3),d.addScaledVector(v,N*2.4*Math.sin(X*4.1)),y.copy(d).lerp(b,.3+.7*$),d.lerp(b,$),w(5,d,y,N*(.18+.37*st),K,1.3*st*Math.sin($*Math.PI))}return}let at=Math.exp(-Ct*12.4);w(0,et,Q,N*(.62+at*1.19),K,(j?.28:1.76)*at),!j&&(w(0,et,Q,N*4.8,K,.46*at),w(1,et,null,N*5.9,K,1.52*at),w(1,Q,null,N*4.2,K,1.13*at))}function Z(G,k,N,K){let{curve:j,i:et,shot:Q}=G,lt=j.entry||0,Ct=K?3:Math.ceil(t.density*19),at=Math.min(k-lt,.34);if(at<.001)return;w(1,b,null,N*1.42,8440791,K?.19:.46);for(let ft of[-1,1]){d.copy(b);for(let X=1;X<=Ct&&x<M;X++){let $=X/Ct,pt=k-at*$;j.getPoint(pt,y),v.subVectors(b,y),v.y=0,I();let rt=et+ft*3+pt*126;y.addScaledVector(m,ft*N*(.1+$*.77+.09*Math.cos(rt))),y.y+=N*$*(.3+.18*Math.cos(rt*2)),w(6,d,y,N*(.2+.42*$),8175047,(K?.18:.51)*(1-$*.94),rt),d.copy(y),!K&&X%2&&(y.addScaledVector(m,N*.43*Math.sin(rt)),y.y+=N*$*(.55+.4*Math.sin(rt)),w(1,y,null,N*(.26+.17*Math.cos(rt)),9557471,.41*(1-$)))}}let st=k-lt;if(!K&&lt>0&&st<.26){j.getPoint(lt,P);let ft=st/.26;w(3,P,g,N*(.42+ft**.6*4.8),9687521,.66*(1-ft),et);for(let X=0;X<14&&x<M;X++){let $=X*2.4+et;y.set(P.x+N*ft*2*Math.cos($),N*(2+1.85*Math.sin(X*8))*4*ft*(1-ft),P.z+N*ft*2*Math.sin($)),d.copy(y).lerp(P,.46),w(6,d,y,.33*N,11920879,.57*(1-ft),X)}}if(!K&&Q.kind==="computer")for(let ft of[.28,.57,.8]){let X=(k-ft)/.16;ft<=lt||X<0||X>=1||(j.getPoint(ft,d),w(3,d,g,N*(.48+X*1.42),9689821,.32*(1-X),et))}!K&&Q.kind==="radar"&&w(3,b,g,N*(.5+2*(k*4%1)),8837861,.25*(1-k*4%1),et)}function O(G,k,N,K,j){if(k<=0)return;let{shot:et,curve:Q,i:lt}=G;if(Q.getPoint(k,b),et.underwater&&k>=(Q.entry||0)&&k<=(Q.exit??1)){Z(G,k,N,j);return}if(et.underwater){Q.getPoint(Math.max(0,k-.029),d),w(6,d,b,N*.24,13361384,.78),w(1,b,null,N*.96,12376558,j?.26:.65);return}if(et.large&&(et.pendingImpact||et.reentry)){Q.getPoint(Math.max(0,k-.008),v).sub(b).normalize();let rt=et.reentry?un((k-.25)*1.5):un((.9-k)*3);if(d.copy(b).addScaledVector(v,(et.reentry?-1:1)*N*.96),w(1,d,null,N*(1+3.4*rt),et.reentry?16730140:16756826,rt*(j?.28:1.31)),j)return;if(et.reentry){I();for(let ut of[-1,1])y.copy(d).addScaledVector(v,N*3.42).addScaledVector(m,ut*N*.67),w(5,d,y,N*.42,16739121,rt)}else{y.copy(d).addScaledVector(v,N*(1.4+4*rt)),w(5,d,y,N*.95,16749110,1.46*rt);for(let ut=0;ut<15&&x<M;ut++){let Ut=(ut+1)/15,Lt=k-Ut*.19;if(Lt<0)break;Q.getPoint(Lt,y),y.x+=N*Ut*.6*Math.cos(Lt*82),w(4,y,null,N*(.5+Ut*1.45),8947336,.46*rt*(1-Ut),Lt*86)}}return}if(et.kind==="inertial"){w(1,b,null,N*2.82,16726093,j?.42:1.52),j||w(1,b,null,N*1.1,16766412,1);return}let at=et.kind==="radar",st=et.kind==="computer",ft=at||st,X=Math.min(k,at?.2:st?.115:et.kind==="direct"?.15:.092),$=N*(ft?.59:et.kind==="direct"?.78:.98),pt=j?1:ft?8:4;w(1,b,null,N*(ft?2.24:2.7),K,j?.27:1.48),d.copy(b);for(let rt=1;rt<=pt&&x<M;rt++)Q.getPoint(k-X*rt/pt,y),w(0,d,y,$*(1-.34*rt/pt),K,(j?.33:1.47)*(1-.86*(rt-1)/pt)),d.copy(y);if(!j){if(!ft){w(5,b,d,N*.64,16766582,1.1);return}if(at){for(let rt=1;rt<=12&&x<M&&!(k<=.022*rt);rt++)Q.getPoint(k-.022*rt,d),d.y+=N*.09*rt,w(4,d,null,N*(.38+rt*.066),9802643,.26*(1-rt/13),k*30-rt);if(!et.pendingImpact&&k>.36){let rt=(k-.36)/.64;w(3,G.b,g,N*(1.26+6*(1-rt)**2),16741719,.68*Math.sin(Math.PI*rt),lt)}}else for(let rt of[.28,.57,.8]){let ut=(k-rt)/.16;if(!(ut<-.45||ut>1)){Q.getPoint(rt,P),Q.getPoint(rt+.03,v).sub(P),I();for(let Ut of[-1,1])d.copy(P).addScaledVector(m,Ut*N*(.55+Math.abs(ut))),y.copy(d).addScaledVector(m,Ut*N*1.6),w(0,d,y,N*.42,K,1.1*(1-Math.abs(ut)))}}}}function Y(G,k,N,K,j,et,Q){let{b:lt,i:Ct,shot:at}=G,st=1-k,ft=K||!j&&Math.abs(lt.y)<.01,X=rd(at.kind,K),$=j&&!at.blast&&(at.cue==="shatter"||at.cue==="equipment"),pt=ft?7199487:j?X?5758207:16746011:13809311,rt=!at.timing||at.timing.mass&&(at.large||!Q)?1-un((k-.09)/.31):e>6?1-un((k-.021)/.069):1-un((k-.034)/.117);if(et){w(1,lt,null,N*(j?2:1.3),pt,.33*st);return}if($){G.curve.getPoint(.96,v).sub(lt),v.y=0,v.lengthSq()<1e-4&&v.set(0,0,1),v.normalize(),m.crossVectors(v,g).normalize();for(let Rt=0;Rt<15&&x<M;Rt++){let Dt=un(k/(.24+.36*(Rt*31%17)/17)),Wt=(2+4*(Rt%7)/7)*oo(k)*N;d.copy(lt).addScaledVector(v,-Wt).addScaledVector(m,Wt*.57*Math.cos(Rt*7)),d.y+=N*(.3+(1.5+1.2*Math.sin(Rt*11))*oo(k)-1.4*Dt*Dt),y.copy(lt).lerp(d,.24+.66*Dt),w(5,y,d,N*(Rt%3?.22:.44),X?8646399:Rt%3?16762480:14021887,(1-Dt)*1.3)}return}let ut=j&&!K&&at.kind==="inertial",Ut=oo(k);if(ut&&at.large)for(let Rt=0;Rt<2&&x<M;Rt++){let Dt=k-Rt*.075;if(Dt<0||Dt>.85)continue;let Wt=N*((1-Math.exp(-4.2*Dt))*22+Dt*4);w(3,lt,g,Wt,Rt?16764061:16743485,(1-Dt/.85)**2*(Rt?.61:1.08),Ct+Rt),w(3,lt,g,Wt*.936,16772044,(1-Dt/.85)**3*.42,Ct+Rt)}if(j&&w(1,lt,null,N*(5+7*Ut+k*2),pt,1.93*rt),at.blast||(w(3,lt,g,N*(j?Ut*8+k*4:.42+Math.sqrt(k)*7.2),pt,.62*st*st,Ct),j&&w(3,lt,_,N*(Ut*5.6+k*5.1),X?13565951:16766873,.55*st**3,Ct+.38)),j){let Rt=Math.min(Math.ceil((ut?94:K?39:X?83:65)*t.density),Math.floor((M-x)*.65)),Dt=N*(ut?at.large?1.59:1.34:K?.68:1);od(Ct,k*1.058,X,K,Rt,(Wt,H,ce,wt,Kt,St,me,Vt,Xt)=>{d.set(lt.x+Wt*Dt,lt.y+H*Dt,lt.z+ce*Dt),y.set(lt.x+wt*Dt,lt.y+Kt*Dt,lt.z+St*Dt),w(5,d,y,N*me*(ut?1.25:1),Vt,Xt*(ut?1.22:1))})}if(j&&!X){let Rt=N*(.55+Ut*2.1+k*1.7);for(let Dt=0;Dt<8&&x<M;Dt++){let Wt=Ct+Dt*2.39996;d.copy(lt),d.x+=Rt*Math.cos(Wt)*.65,d.z+=Rt*Math.sin(Wt)*.63,d.y+=N*(.41+k*(1+Dt*.63));let H=un(1.2-k*1.7-Dt*.027);w(2,d,null,Rt*(.88+.38*Math.sin(Wt*4.9)),Dt%3?16737057:pt,H*.73,Ct+Dt+k*1.3)}}if(at.timing&&ft&&!j&&!K&&k<.65)for(let Rt=0;Rt<7&&x<M;Rt++){let Dt=Rt*2.4+Ct,Wt=.65+.32*Math.sin(Dt*1.9),H=k/.65,ce=17*N*Wt*H*(1-H),wt=N*H*(.6+Rt%3*.68);d.set(lt.x+wt*Math.cos(Dt),lt.y+ce,lt.z+wt*Math.sin(Dt)),y.copy(lt).lerp(d,H*.87),w(5,d,y,N*(.25+.39*H),Rt%2?10142683:15268607,(1-H)*.91)}let Lt=Math.ceil((j?40:14)*t.density);for(let Rt=0;Rt<Lt&&x<M;Rt++){let Dt=Ct*1.84+Rt*2.39996,Wt=.5+.5*Math.sin(Rt*93.1+Ct),H=(ft?3.3:j?14.2:4.2)*(.41+.85*Wt)*N,ce=(ft?11.7:j?8.1:3.4)*N*(.47+.55*Math.cos(Rt*4.14+Ct)),wt=Math.min(k,.018+.094*Wt),Kt=(K?1.1:ft?9.6:6.3)*N,St=(me,Vt)=>{let Xt=H*(ut?1.28*(1-Math.exp(-4.6*Math.max(0,Vt))):Vt*(1-.31*Vt));me.set(lt.x+Xt*Math.cos(Dt),lt.y+ce*Vt-Kt*Vt*Vt,lt.z+Xt*Math.sin(Dt))};St(d,k),St(y,Math.max(0,k-wt)),!(ft&&!K&&d.y<0)&&w(0,d,y,N*(ft?.51:Rt%4?.37:.66),ft?12120063:Rt%4?pt:X?14024703:16772564,st*(ft?.61:1.63))}}function q(G,k,N,K,j,et=1/0,Q=0){x=0,S.clear(),T.clear();let lt=0,Ct=0,at=G.some(X=>X.shot.timing?.mass);if(at)for(let X of G){let $=X.time??k;X.weight=$<.7?$<.18?6:2:$<.76?X.shot.hits||X.shot.blast?14:4:$<.9?3:$<1?1.5:.65,Ct+=X.weight}for(let X of G){if((X.time??k)<.7){lt++;continue}if(X.shot.pendingImpact)continue;let $=X.shot.timing?X:X.b,pt=T.get($);(!pt||X.shot.hits>pt.shot.hits)&&T.set($,X)}let st=(s-G.length)/Math.max(1,Ct),ft=Math.max(1,Math.floor(s/Math.max(1,lt+T.size)));for(let X of G){if(x>=s||!i)break;let{shot:$,a:pt,b:rt,time:ut=k}=X;if(ut<.04||ut>=1&&(!Number.isFinite(et)||j))continue;let Ut=at?Math.max(1,1+Math.floor(st*X.weight)):ft,Lt=un((ut-.7)/.3),Rt=Xs(ut,$),Dt=ut<.7?$.underwater&&pt.y<=0:rt.y<0||$.underwater&&rt.y===0,Wt=X.overlap??1,H=ut>=.7&&Dt?.41:1;E=H*Wt;let ce=Dt?3464447:$.large?16736807:Dy[$.kind]??16749101,wt=$.timing?.mass&&!$.large,Kt=$.timing?.mass?N*(wt?1.24*(1-.28*Q)*(.7+.3*Wt):1.49):N*($.timing?e<=6?1.4:1.08:($.large?1.49:1.24)*(G.length<=6?1.3:1)),St=rt,me=$.hits>0||!!$.blast,Vt=x;if(M=Math.min(s,Vt+Ut),ut<.7&&!j&&ut<.64&&!$.skipFlash&&($.timing||!S.has(pt))&&K(pt,9*Kt)){S.add(pt);let R=M;M=Vt+Math.floor(Ut*.18),(!$.timing||$.timing.mass||$.slot===0&&$.kind==="lobbed")&&D(X,ut,Kt,Dt),M=Rt===0?R:Math.min(R-1,Vt+Math.floor(Ut*.44)),C(X,ut,Kt*($.timing&&!$.timing.mass?$.slot>0?.56:.87:1),ce,Dt),M=R}if(ut<.7){$.kind==="ray"?U(X,ut,Kt,ce,j):O(X,Rt,Kt,ce,j);continue}let Xt=$.timing?X:St;if(T.get(Xt)!==X||!K(St,($.large?25:12)*Kt))continue;T.delete(Xt),M=Math.min(s,Vt+(at&&ut>=1?Ut:Math.floor(Ut*.24))),$.timing&&e>6&&(E*=$.timing.mass?1-Q*.5:.48);let F=$.timing?(ut-.7)*1.058/.3:Lt*1.058+(ut>=1?et:0);j||V(X,F,Kt*.8),$.timing?.mass?E=H*Wt*(1-Q*.66*un((Lt-.065)/.32)):$.timing&&e>6&&(E=1-.66*un((Lt-.065)/.32)),!(ut>=1)&&(M=Math.min(s,Vt+Ut),Y(X,Lt,Kt,Dt,me,j,Q),$.kind==="ray"&&Lt<.18&&!j&&w(0,pt,rt,Kt*.64,ce,.41*(1-Lt/.18)**2))}if(r.instanceCount=x,p.visible=x>0,x)for(let X of[a,c,l,u])X.clearUpdateRanges(),X.addUpdateRange(0,x*X.itemSize),X.needsUpdate=!0}return{paint:q,get count(){return x}}}function jd(n,t){let e=new Map,i=Math.max(.001,t*2.6),s=n.filter(r=>r.shot.timing?.mass&&!r.shot.pendingImpact).sort((r,o)=>r.shot.timing.arrival-o.shot.timing.arrival||r.i-o.i);for(let r of s){let{shot:o,b:a}=r;if(o.large||o.ram||o.blast||o.kind==="ray"||o.skipFlash)continue;let c=a.y<0||o.underwater?"wet":Math.abs(a.y)<.01?"sea":"dry",l=o.kind==="inertial"||o.kind==="computer"?o.kind:"shell",u=[c,l,o.hits>0,o.cue??"impact"].join("/")+"/",h=Math.floor(a.x/i),p=Math.floor(a.z/i),f;for(let g=h-1;g<=h+1&&!f;g++)for(let v=p-1;v<=p+1&&!f;v++){let m=e.get(u+g+","+v);m&&o.timing.arrival-m.shot.timing.arrival<=112&&a.distanceToSquared(m.b)<=i*i&&(f=m)}f?r.sharedImpact=f:e.set(u+h+","+p,r)}}function Qd(){let n=new Map;return(t,e,i)=>{n.clear();for(let s of t){let r=s.time;if(s.overlap=1,r>=1||!s.shot.timing?.mass)continue;let o=r>=.7?s.b:r<.085?s.a:s.curve.getPoint(s.progress,e.point),a=s.tile=e.tile(o);n.set(a,(n.get(a)??0)+1)}for(let s of t){if(s.time>=1||!s.shot.timing?.mass)continue;let r=s.tile,o=n.get(r)-1,a=(n.get(r-1)??0)+(n.get(r+1)??0)+(n.get(r-4096)??0)+(n.get(r+4096)??0);s.overlap=1/Math.sqrt(1+i*(o*.54+a*.12))}}}function tp(n,t,e,i,s){if(n<=18)return t;let r=Math.max(.36,Math.min(2,e*i/(1280*720)));return Math.min(t,Math.max(5,Math.round(11*Math.sqrt(r)/Math.max(.24,s))))}function ep(n,t,e,i=1/0){let s=t.filter(d=>d.shot.blast);if(!s.length)return()=>{};let r=Math.min(s.length,i),o=(d,y)=>{let b=new xn({transparent:!0,depthTest:!1,depthWrite:!1,side:we,blending:Gr}),_=new oi(d,b,r);return _.count=0,_.instanceMatrix.setUsage(En),_.frustumCulled=!1,_.renderOrder=y,n.add(_),_},a=o(new Lr(.94,1,64).rotateX(-Math.PI/2),10),c=o(new Us(1,20,12),9),l=o(new Us(1,12,8),11),u=new ee,h=new Xe,p=[5696255,2528767,11270911].map(d=>new It(d)),f=[16764800,16751680,16772522].map(d=>new It(d)),g=(d,y,b,_,S)=>{d.setMatrixAt(y,u.makeScale(_,_,_).setPosition(b)),d.setColorAt(y,S)},v=s.some(d=>d.shot.timing?.mass),m=new It;return(d,y,b,_=!1)=>{let S=1-d;a.material.opacity=S**.55,c.material.opacity=.19*S,l.material.opacity=Math.max(0,1-d*2.7),v&&(a.material.opacity=c.material.opacity=l.material.opacity=1);let T=0,x=d;if(!_&&(v||d>0&&d<1))for(let{shot:M,b:E}of s){let w=v&&M.timing?(b-M.timing.arrival)/1058:x;if(M.pendingImpact||!(w>0&&w<1))continue;let A=M.blast.radius*Math.sqrt(Math.min(1,w*1.35)),P=Math.max(e*.012,M.blast.radius*.26)*(1+w);if(y&&!y.intersectsSphere(h.set(E,Math.max(A,P))))continue;let I=M.underwater||M.blast.center.z<0?p:f;if(v){let C=1-w;g(a,T,E,A,m.copy(I[0]).multiplyScalar(C**.55)),g(c,T,E,A,m.copy(I[1]).multiplyScalar(.19*C));let D=Math.max(0,1-w*2.7);g(l,T,E,D?P:0,m.copy(I[2]).multiplyScalar(D))}else g(a,T,E,A,I[0]),g(c,T,E,A,I[1]),g(l,T,E,P,I[2]);if(++T===r)break}for(let M of[a,c,l])M.count=T,M.visible=T>0&&M.material.opacity>0,M.visible&&(M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}function np({scene:n,camera:t,controls:e,view:i,renderer:s,schedule:r,units:o,shots:a,reflections:c,weather:l,strength:u=.7,profile:h=fi.standard}){let p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),f=new Set(o.filter(z=>z.symbol?.shadow||["shadow","classified"].includes(z.observationLevel)).map(z=>z.id)),g=new Map(o.map(z=>[z.id,new B(z.x,z.z,z.y)])),v=new sn().setFromPoints([...g.values()]),m=({x:z,y:ot,z:vt})=>new B(z,vt,ot);for(let{blast:z}of a)if(z){let ot=m(z.center);v.expandByPoint(ot.clone().addScalar(z.radius)),v.expandByPoint(ot.clone().subScalar(z.radius))}let d=Math.max(6,v.getSize(new B).length()),y=new ni;n.add(y);let b=[],_=[],S=[],T=[],x=new Map;function M(z,ot,vt){b.push(z.x,z.y,z.z,ot.x,ot.y,ot.z),_.push(vt.r,vt.g,vt.b,vt.r,vt.g,vt.b)}let E=o.some(z=>z.form&&!z.projectileState&&z.beforeLayout&&JSON.stringify(z.form.layout)!==JSON.stringify(z.beforeLayout)),w=E?o.map(z=>z.form&&!z.projectileState&&z.beforeLayout?{...z,form:{...z.form,layout:z.beforeLayout}}:z):o,A=0,P=!0,I=0,C=1/0,D=Ol(y,[]),V=Bl(y,h.puffs),U=d*.013,Z=a.some(z=>z.timing?.mass),O=new Map,Y=Qd(),q=1,G=1,k=0;o.forEach(z=>{let ot=g.get(z.id),vt=!z.symbol?.shadow&&!["shadow","classified"].includes(z.observationLevel),Nt=z.surface??0;if(vt&&!z.projectileState&&ot.y!==Nt){let Ot=new B(ot.x,Nt,ot.z);M(ot,Ot,new It(8302525)),v.expandByPoint(Ot)}let ct={p:ot.clone(),origin:ot,u:z,known:vt,visible:!1,index:S.length,priority:0};S.push(ct),O.set(z.id,ct)});let N=new Map,K=a.map((z,ot)=>{let vt=g.get(z.actorId),Nt=z.blast?m(z.blast.center):g.get(z.targetId);if(z.blast&&!z.reentry){let kt=new It(16763761),ae=d*.018;for(let Ne of[new B(ae,0,0),new B(0,ae,0),new B(0,0,ae)])M(Nt.clone().sub(Ne),Nt.clone().add(Ne),kt)}if(f.has(z.actorId)&&(z={...z,skipFlash:!0,kind:"direct",large:!1,underwater:!1}),f.has(z.targetId)&&!z.blast&&(z={...z,pendingImpact:!0}),!z.hits&&!z.blast&&!z.ram&&!z.pendingImpact&&Math.abs(Nt.y)<.01){let kt=Number.isFinite(z.spread)?z:Nt;if(!N.has(kt)){let ae=new B(vt.z-Nt.z,0,Nt.x-vt.x);ae.lengthSq()||(ae.x=1),N.set(kt,Nt.clone().addScaledVector(ae.normalize(),d*(Number.isFinite(z.spread)?.095*z.spread:.079)))}Nt=N.get(kt)}let ct=Zd(vt,Nt,z),Ot=new sn,zt=new B;for(let kt=0;kt<=h.segments;kt++)ct.getPoint(kt/h.segments,zt),Ot.expandByPoint(zt),T.push(zt.x,zt.y,zt.z);v.union(Ot);let At={curve:ct,shot:z,a:vt,b:Nt,i:ot,box:Ot.expandByScalar(d*.1)};return z.large&&(z.pendingImpact||z.reentry)&&x.set(z.reentry?z.actorId:z.targetId,At),At});for(let z of S)z.known&&z.u.projectileState&&(z.leg=x.get(z.u.id));Z&&jd(K,U);let j=Kd(K,T,h.segments,f),et=t.layers.isEnabled(1);j&&(t.layers.enable(1),y.add(j.layer));let Q=new Map;for(let{shot:z}of K)z.timing&&z.hits>0&&!z.pendingImpact&&Q.set(z.targetId,Math.max(Q.get(z.targetId)??0,z.timing.arrival));for(let{shot:z}of K)!z.timing&&z.hits>0&&Q.has(z.targetId)&&Q.set(z.targetId,Math.max(Q.get(z.targetId),1242));let lt=new Map;if(Z){for(let z of o)Number.isFinite(z.replayHitMs)&&Q.set(z.id,z.replayHitMs);for(let{shot:z}of K)if(z.timing?.mass&&!z.skipFlash){let{start:ot,arrival:vt}=z.timing,Nt=z.kind==="ray"?ot+(Jn-.085)*(vt-ot)/.615:ot;lt.set(z.actorId,Math.max(lt.get(z.actorId)??0,Nt))}for(let z of o)["sunk","destroyed","rebuilding"].includes(z.status)&&lt.has(z.id)&&Q.set(z.id,Math.max(Q.get(z.id)??1242,lt.get(z.id)))}let Ct=ep(y,K,d,h.waves);function at(z,ot){let vt=new de;return vt.setAttribute("position",new Qt(z,3)),vt.setAttribute("color",new Qt(ot,3)),vt}let st=new Xn(at(b,_),new Fn({vertexColors:!0,transparent:!0,opacity:.34,depthTest:!1}));st.renderOrder=5,y.add(st);let ft=Math.min(1,Math.max(0,u))/.7,X=$d(y,h,K.length,ft),$=v.getCenter(new B),pt=v.getBoundingSphere(new Xe).radius,rt=K.length===1&&x.size===1?S.find(z=>z.leg):null,ut=new B,Ut=new B,Lt=!1;function Rt(){Lt=!1}e.addEventListener?.("start",Rt);function Dt(){if(!rt||!Lt||p?.matches)return;let{curve:z,shot:ot}=rt.leg,vt=Xs(I,ot);z.getPoint(vt,Ut);let Nt=ot.reentry?1-vt*vt:vt*(2-vt),ct=Nt*Nt*(3-2*Nt);Ut.y+=d*(ot.reentry?-.082*Math.sin(Math.PI*vt):.105*(1-Nt));let Ot=d*((ot.reentry?1.26:.91)*(1-ct)+.51*ct);e.target.copy(Ut),t.position.copy(Ut).addScaledVector(ut,Ot/Math.min(1,t.aspect)),t.lookAt(Ut)}function Wt(){H=null,st.material.opacity=.34,j?.update(I,!1);let z=new B(.5,.65,1).normalize();if(o.length===2){let kt=S[1].origin.clone().sub(S[0].origin);kt.y=0,kt.lengthSq()>.01&&(kt.normalize(),z.set(-kt.z,0,kt.x),z.z<0&&z.negate(),z.addScaledVector(kt,-.32),z.y=.61,z.normalize())}let ot=new B().crossVectors(t.up,z).normalize(),vt=new B().crossVectors(z,ot),Nt=Math.tan(t.fov*Math.PI/360),ct=new B,Ot=Math.max(1.2,d*(o.length===2?.151:.105)),zt=Math.max(6,pt*1.26);function At(kt,ae,Ne){ct.set(kt,ae,Ne).sub($),zt=Math.max(zt,ct.dot(z)+Math.max((Math.abs(ct.dot(ot))+Ot)/(.89*Nt*t.aspect),(Math.abs(ct.dot(vt))+Ot)/(.85*Nt)))}for(let kt=0;kt<b.length;kt+=3)At(b[kt],b[kt+1],b[kt+2]);for(let kt=0;kt<T.length;kt+=3)At(T[kt],T[kt+1],T[kt+2]);for(let{origin:kt}of S)At(kt.x,kt.y,kt.z);if(a.some(kt=>kt.blast)&&(zt=Math.max(zt,1.12*pt/Math.sin(Math.atan(Nt*Math.min(1,t.aspect))))),q=zt,e.target.copy($),t.position.copy($).addScaledVector(z,zt),e.minDistance=.8,e.maxDistance=Math.max(zt*5,200),t.far=Math.max(1e4,zt*12),t.updateProjectionMatrix(),rt){Lt=!0;let{a:kt,b:ae}=rt.leg;ut.set(kt.z-ae.z,0,ae.x-kt.x),ut.z<0&&ut.negate(),ut.lengthSq()||(ut.z=1),ut.normalize(),ut.y=.88,ut.normalize(),Dt()}e.update(),r()}let H=null;function ce(z){let ot=S.find(ae=>ae.u.id===z);if(!ot?.known||!ot.u.form?.layout?.plan)return;let{p:vt,u:Nt}=ot;Rt(),H=z,st.material.opacity=.06,j?.update(I,!0);let ct=U*Math.max(1,Nt.form.length),Ot=2.1-(Nt.heading||0)*Math.PI/180,zt=new B(Math.sin(Ot),.68,Math.cos(Ot)).normalize(),At=ot.leg?ot.leg.shot.reentry?66:23:Nt.branch==="army"?4.9:3.65,kt=Math.max(1.2,ct*At/Math.min(1,t.aspect*.73));e.target.copy(vt),Nt.branch!=="air"&&(e.target.y+=U*.34),t.position.copy(e.target).addScaledVector(zt,kt),e.update(),r()}Wt();let wt=new B,Kt=new B,St=0,me=new ee,Vt=new ee,Xt=new Xe,F=new ln,R=new B,tt=[],yt=[],_t={point:new B,tile(z){return R.copy(z).applyMatrix4(Vt),Math.floor((1+R.x)*i.clientWidth/112)+4096*Math.floor((1-R.y)*i.clientHeight/112)}},bt;function Tt(z,ot){return F.intersectsSphere(Xt.set(z,ot))}let mt=[];if(Z&&E)for(let[z,ot]of o.entries()){if(!ot.beforeLayout||!ot.form||JSON.stringify(ot.form.layout)===JSON.stringify(ot.beforeLayout))continue;let vt=ot.branch==="air"?lt.get(ot.id)??568:Q.get(ot.id)??1242;mt.push({i:z,at:vt})}let gt=mt.length?w.slice():null;function Pt(){let z=gt??(A===2?o:w),ot=[],vt=(i.clientHeight||1)*t.projectionMatrix.elements[5]/2,Nt=z.map((zt,At)=>{!Z&&A===1&&zt.branch==="air"&&(zt=o[At]);let kt={...zt,lod:"far"},ae=S[At].p,Ne=U*Math.max(1,zt.form?.length??1);if(!zt.form||zt.symbol?.shadow||!Tt(ae,Ne*3))return kt;R.copy(ae).applyMatrix4(t.matrixWorldInverse);let di=2.8*Ne*vt/Math.max(.1,-R.z);return di>=h.midPx&&ot.push({v:kt,extent:di}),kt});ot.sort((zt,At)=>At.extent-zt.extent);let ct=0,Ot=0;for(let{v:zt,extent:At}of ot){let kt=zt.form.kind==="city";ct<h.detail&&At>=h.nearPx&&(!kt||h.shadow===2)?(zt.lod="near",ct++):Ot<h.medium&&(!kt||h.shadow>0)&&(zt.lod="medium",Ot++)}D.configure(Nt,h.shadow),P=!1;for(let[zt,At]of Nt.entries())S[zt].far=At.lod==="far"}function W(z,ot=!0,vt=1/0){I=z,C=vt,k=ho(z,vt),G=t.position.distanceTo(e.target)/q,j?.update(z,H!==null,G,k);for(let $t of S)$t.priority=$t.u.id===H?100:0;for(let $t of S)if($t.leg){let{curve:se,shot:ye}=$t.leg,Ce=ye.timing?Dh(k,ye):z,le=Xs(Ce,ye);$t.legTime=Ce,$t.hidden=ye.reentry?Ce>=.7:le<=0,se.getPoint(le,wt),H===$t.u.id&&(Kt.subVectors(wt,$t.p),t.position.add(Kt),e.target.add(Kt)),$t.p.copy(wt),se.getPoint(Math.min(1,le+.002),Kt).sub(se.getPoint(Math.max(0,le-.002),wt)),$t.pitch=Math.atan2(Kt.y,Math.hypot(Kt.x,Kt.z))}Dt(),t.updateMatrixWorld();let Nt=me;Vt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Nt.equals(Vt)||(P=!0,Nt.copy(Vt)),F.setFromProjectionMatrix(Vt);let ct=!!p?.matches,Ot=Math.max(0,(z-.7)/.3);Ct(ct||!ft?0:Ot,F,k,ct||!ft);let zt=Math.min(1,Ot/.91),At=z>=.7?2:z>=.32?1:0;if(Z)for(let{i:$t,at:se}of mt){let ye=k>=se?o[$t]:w[$t];gt[$t]!==ye&&(gt[$t]=ye,P=!0)}else E&&A!==At&&(A=At,P=!0);P&&Pt(),D.begin(Z?1:1-zt*zt*(3-2*zt)),V.begin(h.density);let kt=0;for(let[$t,se]of S.entries()){let{p:ye,origin:Ce,u:le,known:fn}=se;if(se.hidden){se.visible=!1;continue}se.leg||ye.copy(Ce);let Rn=Q.get(le.id),Mn=Rn===void 0?z<.7:k<Rn,ze=Rn===void 0?zt:Math.min(1,Math.max(0,(k-Rn)/963)),on=ze*ze*(3-2*ze),bn=fn?Mn?le.beforeStatus:le.status:void 0,Ui=fn&&(Mn?le.beforeFire:le.fire),Fi=U,pi=0,Sn=!1,qs=bn==="sunk"&&le.navalKind==="air";if(se.leg)pi=se.pitch,Fi*=1.46;else if(bn==="destroyed"&&le.projectileState){se.visible=!1;continue}else if(bn==="destroyed"&&le.branch!=="air"||bn==="rebuilding")Fi*=1-on,Sn=ze>=1,Sn&&(Fi=U);else if(bn==="sunk"&&le.navalKind==="land")Sn=!0;else if(bn==="sunk"&&!qs)Sn=ze>=1||le.beforeStatus==="sunk",Sn||(ye.y-=on*U*5,Fi*=1-on*.35,pi=-.9*on);else if(qs||bn==="destroyed"&&le.branch==="air"){let Ys=le.surface??0,Zs=(L,J)=>{L.copy(Ce),L.y+=(Ys-Ce.y)*J*J};if(Zs(ye,ze),pi=-1.25*ze,Tt(ye,U*12))for(let L=1;L<=10;L++){let J=ze-L*.054;if(J<0)break;Zs(wt,J),V.puff(wt.x,wt.y,wt.z,U*(.34+L*.055)*(1-(Z?ze:Ot)),L%2?3422528:5329753)}ze>=1&&(Sn=!0,pi=0)}else if(ye.y>=0&&Tt(ye,U*12)){let Ys=se.far?Math.floor(z*6*h.farHz)/h.farHz:z*6;V.damage(ye,U,Ys,bn==="heavy",Ui,le.branch==="air"?le.heading??0:null)}if(se.visible=Tt(ye,U*3*Math.max(1,le.form?.length??1)),!se.visible)continue;(!Sn||kt++<h.wrecks)&&D.set($t,ye,Fi,pi,Sn);let zl=qs||le.branch==="air"?"\u589C\u843D":bn==="sunk"&&le.navalKind!=="land"?"\u6C88\u6CA1":"\u640D\u58CA";se.caption=!se.leg||se.legTime>=.7||se.legTime<.085||H===le.id,se.text=fn?le.name+"  \xB7  "+(Sn?zl:ye.y===Ce.y?le.level:(ye.y<0?"\u6DF1\u5EA6 ":"\u9AD8\u5EA6 ")+Math.abs(ye.y).toFixed(1)):le.name}D.finish(),D.animate(z*6),s?.domElement&&s.domElement.dataset.fieldModels!==String(D.models)&&(s.domElement.dataset.fieldModels=D.models),tt.length=0;function ae($t,se){let ye=O.get($t);ye?.known&&se>ye.priority&&(ye.priority=se)}let Ne=Z&&H===null&&G>.56,di=Ne?Math.min(1,(G-.56)/.34):0;for(let $t of K){if(!F.intersectsBox($t.box))continue;let se=$t.time=$t.shot.timing?Dh(k,$t.shot):I;se<.04||se>=1&&(ct||!Number.isFinite(vt))||se>=.7&&($t.shot.pendingImpact||!Tt($t.b,d*($t.shot.large?.68:.18)))||se>1.57||(se<.7&&($t.progress=Xs(se,$t.shot)),!(se<.7&&$t.shot.kind!=="ray"&&!Tt($t.curve.getPoint($t.progress,wt),d*.23)&&(se>=.47||!Tt($t.a,d*.13)))&&(se<.7&&!$t.shot.skipFlash&&ae($t.shot.actorId,se<.3?5:2),!$t.shot.pendingImpact&&se>=.38&&se<.88&&ae($t.shot.targetId,se<.7?3:$t.shot.hits?8:4),!(Ne&&se>=.7&&$t.sharedImpact&&Tt($t.sharedImpact.b,0))&&tt.push($t)))}if(Z&&Y(tt,_t,di),X.paint(tt,z,U,Tt,ct,vt,di),St=Jd(z,tt,ft,ct,Tt),c){let $t=0;if(!ct&&ft)for(let{a:se,b:ye,shot:Ce,time:le}of tt){let fn=le<.7,Rn=fn?Ce.kind==="ray"?Math.max(0,1-Math.abs(le-Jn)*12):Math.max(0,1-Math.max(0,le-.08)/.14):Math.max(0,1-(le-.7)/(Ce.timing?.045:.13));if(!Rn||fn&&Ce.reentry)continue;let Mn=fn?se:ye;if(Ce.underwater||Math.abs(Mn.y)>.02||!Tt(Mn,U*10)||(fn?Ce.skipFlash:!Ce.hits&&!Ce.blast||Ce.pendingImpact))continue;let ze=!1;for(let on=0;on<$t;on++)if(c[on].x===Mn.x&&c[on].y===Mn.z){c[on].w=Math.max(c[on].w,Rn*ft),ze=!0;break}if(!ze&&(c[$t++].set(Mn.x,Mn.z,U*(fn?9:13),Rn*ft),$t>=c.length))break}for(;$t<c.length;$t++)c[$t].w=0}V.finish(),ot&&r()}function xt(){let z=i.clientWidth,ot=i.clientHeight;bt??=mo(i,!0);let vt=tp(S.length,h.labels,z,ot,G);bt.start(z,ot,l,{x:e.target.x,y:e.target.z},vt),yt.length=0;for(let ct of S)!ct.visible||!ct.caption||(wt.copy(ct.p).project(t),!(Math.abs(wt.x)>1||Math.abs(wt.y)>1||Math.abs(wt.z)>1)&&(ct.px=(1+wt.x)*z/2,ct.py=(1-wt.y)*ot/2,ct.rank=ct.priority*2+1-wt.z,yt.push(ct)));(S.length>18||H!==null)&&yt.sort((ct,Ot)=>Ot.rank-ct.rank||ct.index-Ot.index);let Nt=S.length<=8?Math.min(71,ot*.125):24;for(let ct of yt){let Ot=S.length>18&&G>.68&&ct.priority<8?ct.u.name:ct.text;bt.caption(ct.px,ct.py,Ot,ct.known?ct.u.side:"unknown",Nt,H===ct.u.id)}bt.finish()}function dt(){W(I,!1,C)}function Et(z){let ot=Z&&Number.isFinite(k)&&k>2300?1+(k-2300)*.3/1058:I,vt=s?.domElement;return Z&&s?.software&&vt?.style?(Nh(t,ot,St,()=>{let Nt=t.projectionMatrix.elements,ct=St?-Nt[8]*i.clientWidth*.5+"px "+Nt[9]*i.clientHeight*.5+"px":"";vt.style.translate!==ct&&(vt.style.translate=ct)}),z()):Nh(t,ot,St,z)}return{paint:W,names:xt,home:Wt,inspect:ce,refresh:dt,draw:Et,lighting:D.lighting,dispose(){j&&!et&&t.layers.disable(1),e.removeEventListener?.("start",Rt),V.dispose(),D.dispose(),e.dispose(),bt?.dispose(),y.traverse(z=>{z.geometry?.dispose(),z.material?.dispose(),z.isInstancedMesh&&z.dispose()}),n.remove(y)}}}var kl=40,hs=236,ip=22,Ny=.055,Uy=n=>Math.max(0,Math.min(n,1));function Fy(n){return n=Uy(n),n*n*(3-2*n)}function Oy(n){let t=Fy(n),e=hs*Math.pow(ip/hs,t);return{x:kl*(1-e/hs)+Math.sin(2*Math.PI*t)*2.15,y:5.9-3.75*Math.sin(Math.PI*t)+.92*t,z:e}}function sp(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function rp(){let n=[],t=[],e=new It;function i(o,a,c,l){e.set(l),n.push(...o,...a,...c);for(let u=0;u<3;u++)t.push(e.r,e.g,e.b)}function s(o,a,c,l,u){i(o,a,c,u),i(o,c,l,u)}function r(){let o=new de;return o.setAttribute("position",new Qt(n,3)),o.setAttribute("color",new Qt(t,3)),new Te(o,new xn({vertexColors:!0,side:we}))}return{tri:i,quad:s,mesh:r}}function By(n){let t=rp(),e=sp(434),i=[5529978,4542568,3358297];for(let s=0;s<n;s++){let r=5+e()*242,o=hs-r,a=kl*(o/hs)+Math.sin(2*Math.PI*Math.log(r/hs)/Math.log(ip/hs))*2.15,c=.35+2.3*e()**2,l=a+(e()>.5?1:-1)*(1.1+c+Math.pow(e(),1.45)*Math.min(64,11+Math.abs(o)*.66)),u=.04+(.06+.095*e())*c,h=e(),p=h<.37?8885164:h<.7?11318728:12634841,f=[],g=(e()-.5)*.08;for(let v=0;v<7;v++){let m=v*2*Math.PI/7,d=c*(.56+.44*e()),y=d*Math.cos(m);f.push([l+y,u+g*y,r+d*Math.sin(m)*.68])}for(let v=0;v<7;v++){let m=f[v],d=f[(v+1)%7],y=[m[0],0,m[2]],b=[d[0],0,d[2]];t.tri([l,u,r],m,d,p),t.quad(m,d,b,y,i[v%3]);let _=[y[0]-.14,0,y[2]+u*.81];t.quad(y,b,[b[0]-.14,0,b[2]+u*.81],_,2568521),v<3&&t.tri(m,d,[d[0]-.02,d[1]+.018,d[2]+.043],14806525)}}return t.mesh()}function ky(){let n=rp(),t=2371652,e=1186861,i=6186877,s=sp(1401);function r(l,u,h,p=8,f=t){for(let g=0;g<p;g++){let v=(g-.5)*Math.PI*2/p,m=(g+.5)*Math.PI*2/p,d=[u*Math.cos(v),l,u*Math.sin(v)],y=[u*Math.cos(m),l,u*Math.sin(m)],b=[d[0],l+h,d[2]],_=[y[0],l+h,y[2]];n.quad(d,y,_,b,g%3===0?i:g%3===1?f:e),n.tri([0,l+h,0],b,_,10265523)}}function o(l,u,h,p=t){let f=new B(...l),g=new B(...u),v=g.clone().sub(f).normalize(),d=(Math.abs(v.y)>.95?new B(1,0,0):new B(0,1,0)).cross(v).normalize().multiplyScalar(h),y=v.cross(d).normalize().multiplyScalar(h),b=d;for(let _ of[y,d.clone().negate(),y.clone().negate(),d])n.quad(f.clone().add(b).toArray(),f.clone().add(_).toArray(),g.clone().add(_).toArray(),g.clone().add(b).toArray(),p),b=_}function a(l,u,h,p,f){for(let g=0;g<f;g++){let v=(m,d)=>{let y=Math.PI*(.5+m)/2,b=(g+d)/f,_=h+(p-h)*b;return[Math.cos(y)*_,l+b*u,Math.sin(y)*_]};for(let m=0;m<4;m++){let d=v(m,0),y=v(m+1,0);o(d,v(m,1),.076,m<2?e:t),o(d,y,.044),o(d,v(m+1,1),.03),o(y,v(m,1),.03)}}}r(0,2.42,.43,12),r(.42,2.08,.18),a(.57,4.05,1.88,1.03,3),r(.56,.43,5.3),r(4.52,1.88,.18),r(4.7,1.25,1.02),r(5.7,1.58,.14),r(5.84,.61,.48);for(let l=0;l<17;l++){let u=l*2*Math.PI/17,h=Math.cos(u),p=Math.sin(u);o([1.32*h,5.32,1.32*p],[1.32*h,5.42,1.32*p],.061,s()<.77?16765850:e),o([1.78*h,4.7,1.78*p],[1.78*h,4.99,1.78*p],.014)}r(4.99,1.79,.018,17),a(5.84,4.45,.97,.31,5),r(10.26,.76,.13),r(10.39,.17,1.72),r(12.1,.087,.82),r(12.88,.11,.17,8,16768683);for(let l=0;l<3;l++){let u=11.53-l*.49,h=.38+l*.19;o([-h,u,0],[h,u,0],.034);for(let p of[-1,1])o([p*h,u,0],[p*h,u+.31,0],.013)}for(let l of[-1,1])o([l*.03,11.86,.04],[l*1.61,4.61,.3],.013),o([l*.27,10.2,0],[l*2.18,.45,.6],.012);for(let[l,u,h,p]of[[-1,8.51,.93,-1],[.92,7.28,.61,1]]){let f=(g,v)=>{let m=g*Math.PI/7,d=h*v*Math.cos(m),y=h*v*Math.sin(m),b=h*v*v*.35;return[l+p*(.71*b-.47*d-.51*y),u+.5*b+.86*d,.31+.5*b-.32*d+.79*y]};for(let g=0;g<14;g++)n.tri(f(g,.54),f(g+1,.54),f(0,0),t),n.quad(f(g,.54),f(g+1,.54),f(g+1,1),f(g,1),g%3===1?i:t),g%5===0&&o(f(g,1),[l+p*h*.81,u+h*.58,.31+h*.56],.015);o([0,u-.56,0],f(0,0),.08)}let c=n.mesh();return c.position.x=kl,c}function zy(n){let t=new On(1500,1500);t.rotateX(-Math.PI/2);let e=new Le({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 at;
   void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${bl}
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
    }`}),i=new Te(t,e);return i.position.y=-Ny,i}function Vy(n="standard",t=!1){let e=Pl({alpha:!0,antialias:n!=="low",powerPreference:"low-power"},t),i=e.domElement,s=new He(47,16/9,.09,850),r=new Wi,o={value:0},a=n==="low"||e.software,c=By(a?280:n==="high"?720:510),l=ky();r.add(c,l),e.software||r.add(zy(o));let u=e.software?null:e.getContext(),h,p=new B;s.rotation.x=-.008,i.setAttribute("aria-hidden","true");function f(m){m=Math.max(480,Math.min(Math.floor(m),a?864:n==="high"?1700:1360)),e.setSize(m,Math.round(m*9/16),!1)}function g(m,d){if(h){if(u.clientWaitSync(h,0,0)===u.TIMEOUT_EXPIRED)return null;u.deleteSync(h),h=null}let y=Oy(m);return s.position.set(y.x,y.y,y.z),o.value=d,e.render(r,s),u&&i.isConnected&&(h=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0)),p.set(kl,13,0).project(s),{x:(p.x+1)*.5,y:(1-p.y)*.5}}function v(){for(let m of r.children)m.geometry.dispose(),m.material.dispose();h&&u.deleteSync(h),e.dispose(),i.remove(),i.width=i.height=0}return{draw:g,resize:f,dispose:v,canvas:i,software:!!e.software}}function op(n,t=!1){let e=Pl({antialias:!0,alpha:!0},t);e.setPixelRatio(Math.min(devicePixelRatio,1.6));let i=e.domElement;i.style.cssText="position:absolute;inset:0;width:100%;height:100%",n.prepend(i);let s=new Wi,r=new kr(16773331,2);r.position.set(-5,8,3);let o=new Or(14085631,6452611,1.7);s.add(r,o);let a=new Nr({vertexColors:!0,flatShading:!0,roughness:.88,side:we}),c=new Te(new de,a),l=new He,u=new Ai,h=new nn(512,288),p=Array.from({length:4},()=>new be(0,0,1,0)),f=new Le({uniforms:{flashes:{value:p},glare:{value:1},refl:{value:h.texture},reflecting:{value:!1},resolution:{value:new Mt},alpha:{value:1},clock:{value:0},tint:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
${bl}
${Sh}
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
  }`,side:we}),g=new Te(new de,f);g.renderOrder=-2,f.depthWrite=!1,c.userData.surface="land",g.userData.surface="water",s.add(c,g);let v=Td(s,f,r,o,n),m=Kf(n);a.onBeforeCompile=w=>{for(let A of["focus","range","haze","cover","zoneArea","zoneSea","zoneCount"])w.uniforms[A]=f.uniforms[A];w.vertexShader=`varying vec3 groundPoint;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=(modelMatrix*vec4(position,1.)).xyz;`),w.fragmentShader=Sh+`varying vec3 groundPoint;uniform vec3 focus,haze;uniform float range,cover;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
   float surfaceKind,edgeWeight;
   float localCover=conditionsAt(groundPoint.xz,surfaceKind,edgeWeight).x;
   outgoingLight*=clamp((1.-.56*localCover)/(1.-.56*cover),.42,2.);
   if(isOrthographic){
    float f=smoothstep(.16,1.08,length(groundPoint-focus)/range);
    outgoingLight=mix(outgoingLight,haze,f*(.29+localCover*.45));
   }
   #include <opaque_fragment>`)};let d=Sd(),y=new B,b=new B,_=fi.standard;s.add(r.target),e.shadowMap.type=$i,e.shadowMap.autoUpdate=!1,r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.015;function S(w){_=yd(w),e.software&&(_=_d(_));let A=Math.min(devicePixelRatio,_.dpr);return e.getPixelRatio()!==A&&e.setPixelRatio(A),h.setSize(_.reflection||1,Math.ceil(_.reflection*9/16)||1),c.receiveShadow=r.castShadow=e.shadowMap.enabled=_.shadow===2,r.target.position.set(0,0,0),f.uniforms.glare.value=+!!_.reflection,i.dataset.quality=_.name,_}S();function T(w,A=!0,P=w,I="grid"){let C=d.get(P,JSON.stringify([_.name,I,A]),_.terrainSlots,()=>Ad(bd(w,_.terrain),A,new It).map((D,V)=>{let U=new de;return U.setAttribute("position",new Ie(D.position,3)),U.setIndex(new Ie(D.indices,1)),V===0&&U.setAttribute("color",new Ie(D.colors,3)),U}));for(let[D,V]of[c,g].entries())V.geometry=C[D],V.visible=V.geometry.index.count>0;i.dataset.terrainHits=d.hits}let x=-1/0;function M(w,A=!0,P=!1){let I=A&&_.reflection>0&&(w.isPerspectiveCamera||_.shadow===2)&&w.position.y>0&&g.visible;if(f.uniforms.reflecting.value=!!I,r.castShadow){let D=f.uniforms.range.value,V=r.shadow.camera;b.copy(r.position),r.target.position.copy(f.uniforms.focus.value),r.position.normalize().multiplyScalar(D*2).add(r.target.position),Object.assign(V,{left:-D,right:D,top:D,bottom:-D,near:.1,far:4*D}),V.updateProjectionMatrix(),e.shadowMap.needsUpdate=!P}f.uniforms.resolution.value.set(i.width,i.height);let C=f.uniforms.clock.value;if(I&&(!P||C<x||C-x>=.8/_.farHz)){x=C;let D=w.isPerspectiveCamera?l:u;D.copy(w,!1),D.layers.disable(1),D.userData.reflection=!0,D.position.y*=-1,w.getWorldDirection(y),y.y*=-1,D.lookAt(y.add(D.position)),g.visible=!1,e.setRenderTarget(h);try{e.render(s,D)}finally{e.setRenderTarget(null),g.visible=!0}}e.software?e.render(s,w,P):e.render(s,w),r.castShadow&&r.position.copy(b)}function E(){d.clear(),h.dispose(),m.dispose(),v.dispose(),r.shadow.dispose();for(let w of[c,g])w.material.dispose();e.dispose(),e.forceContextLoss(),i.remove()}return{render:M,target:h,world:v,stars:m,reflections:p,renderer:e,canvas:i,scene:s,ground:c,ocean:g,terrain:T,configure:S,dispose:E}}function ap(n){return n?.showEffects===!1?{...n,base:"clear",fronts:[]}:Tl(n)}function lp(n,t,e,i,s,r,o,a){let c=o.motion?a:0;n.world.tick(o,c),r.updateMatrixWorld(),n.stars.paint(o,r,c,n.canvas.width,n.canvas.height,n.canvas.dataset.quality),n.renderer.setClimate?.(e,i,s,c,o),t.paint(c,i,s,r,o)}function cp(n,t,e){Object.assign(n.dataset,{period:t?.period??"day",time:t?.time??"",weather:e.weather,wind:e.wind,solar:e.solar.join(",")})}function Kw(n,t=!1){let e=op(n,t),{scene:i,renderer:s,canvas:r,ground:o,ocean:a}=e,c=mo(n),l=new Ai(-1,1,1,-1,.1,1e5),u=new B,h=Ol(i,[]),p=xh(i),f,g,v,m,d=fi.standard,y=[],b,_=[],S,T=!1,x=-1/0,M=!1,E=!1,w=vd();function A(){cancelAnimationFrame(S),S=0}function P(D){if(!w.due(D)){S=requestAnimationFrame(P);return}I(D,E)}function I(D,V=!1){if(S=0,lp(e,p,v,f,g,l,m,D/1e3),h.animate(D*.001),b&&(M||D-x>=1e3/d.farHz)){x=D,b.begin(d.density,d.puffs);for(let Z of _){if(b.full)break;let O=Z.far?Math.floor(D*d.farHz/1e3)/d.farHz:D/1e3;b.damage(Z.point,Z.size,O,Z.heavy,Z.fire,Z.air?Z.heading??0:null)}b.finish()}e.render(l,!0,V);let U=String((b?.count??0)+p.count+(s.weatherCount??0));r.dataset.particles!==U&&(r.dataset.particles=U),T&&(S=requestAnimationFrame(P))}function C({weather:D,basis:V,center:U,width:Z,height:O,zoom:Y,vertical:q,grid:G,colored:k,items:N,opacity:K,submerged:j,motion:et,crt:Q,quality:lt,frameRate:Ct,terrainSource:at,terrainKey:st,reveal:ft=1}){d=e.configure(lt),v=ap(D),p.configure(v,d.weather),f=U,g=Math.hypot(Z,O)/(Y*V.k*V.down)/2,m=e.world.set(v,U,g,Q,et,d.name),cp(r,v,m),h.lighting(v?.period,m.cover,m,v),i.fog.density=0,G&&e.terrain(G,k,st==null?G:at,st),o.scale.y=q,o.material.transparent=K<1,o.material.opacity=K,a.material.transparent=K<1||j,a.material.opacity=K,a.material.uniforms.tint.value=j?.38:k?1:.55,a.material.uniforms.alpha.value=K*(j?.54:1);let{c:X,s:$,k:pt,down:rt,up:ut}=V;(r.width!==Math.floor(Z*s.getPixelRatio())||r.height!==Math.floor(O*s.getPixelRatio()))&&s.setSize(Z,O,!1),l.right=Z/(2*Y*pt),l.left=-l.right,l.top=O/(2*Y*pt),l.bottom=-l.top,l.position.set(U.x+$*ut*5e4,rt*5e4,U.y+X*ut*5e4),l.lookAt(U.x,0,U.y),l.updateProjectionMatrix(),l.updateMatrixWorld(),N&&(y=N);let{visible:Ut,detailed:Lt,medium:Rt,wrecks:Dt,culled:Wt}=Md(y,{basis:V,center:U,width:Z,height:O,vertical:q,zoom:Y},d);if(ft<.42)for(let wt of Ut)wt.form=null,wt.lod="far";if(c.start(Z,O,D,U,d.labels),ft>.8)for(let wt of Ut)c.caption(Z/2+wt.px,O/2+wt.py,wt.name,wt.side,Math.min(O*.26,Math.max(14,wt.extent*.68+6)));c.finish(),h.configure(Ut,d.shadow,y),h.begin(),_=[],x=-1/0,Ut.forEach((wt,Kt)=>{u.set(wt.x,wt.worldY,wt.y),h.set(Kt,u,wt.size*(wt.form?.kind?Math.min(1,.52+ft*.55):1),wt.flood?.18:0,wt.wreck),!wt.wreck&&(wt.heavy||wt.fire)&&_.push({...wt,point:u.clone()})}),h.finish(),M=_.some(wt=>!wt.far),!b&&_.length&&(b=Bl(i,fi.high.puffs)),Object.assign(r.dataset,{fieldModels:h.models,units:y.length,visibleUnits:Ut.length,detailed:Lt,medium:Rt,culled:Wt,wrecks:Dt,smoke:_.filter(wt=>wt.heavy).length});let H=wt=>wt==="aurora"||wt==="thunderstorm";E=!h.moving&&!_.length&&!H(v?.base)&&!v?.fronts?.some(wt=>H(wt.weather)),T=et&&(!s.software&&a.visible||h.moving||_.length>0||p.active()||s.software&&(m.weather!=="clear"||v?.fronts?.length>0)),A();let ce=document.timeline?.currentTime??performance.now();w.reset(Ct,ce),I(ce)}return{update:C,suspend:A,dispose(){c.dispose(),p.dispose(),T=!1,A(),h.dispose(),b?.dispose(),e.dispose()}}}function $w(n,t,e,i,s,r=!0,o="standard",a=!1,c=.7){let l=op(n,a),{scene:u,renderer:h,canvas:p}=l,f=l.configure(o),g=ap(s);l.terrain(t);let v=new He(42,1,.1,1e5),m=new Dl(v,p),d=O=>O==="aurora"||O==="thunderstorm",y=h.software&&i.some(O=>O.timing?.mass)&&!d(g?.base)&&!g?.fronts?.some(O=>d(O.weather))?"replay":!1,b=xh(u);b.configure(g,f.weather);let _=new zr(1e3,100,5806509,4884377);_.visible=!1,_.position.set(e[0].x,.05,e[0].y),u.add(_);let S=matchMedia("(prefers-reduced-motion: reduce)"),T,x,M=!1,E=!1,w=!1,A=0,P,I,C;function D(){!x&&!M&&(x=requestAnimationFrame(()=>{x=0;let O={x:m.target.x,y:m.target.z},Y=v.position.distanceTo(m.target),q=!S.matches;(!P||O.x!==I.x||O.y!==I.y||Y!==C||P.motion!==q)&&(P=l.world.set(g,O,Y,r,q,f.name),C=Y,I=O,cp(p,g,P),T?.lighting(g?.period,P.cover,P,g)),(E||!w)&&(T?.refresh(),E=!1,w=!0),lp(l,b,g,O,Y,v,P,A*6),T.draw(()=>l.render(v,e.length<=f.medium,y)),T.names(),p.dataset.particles=b.count+(h.weatherCount??0)}))}function V(){E=!0,D()}function U(){let O=n.clientWidth||1,Y=n.clientHeight||1;h.setSize(O,Y,!1),v.aspect=O/Y,v.updateProjectionMatrix(),V()}U();let Z=new ResizeObserver(U);Z.observe(n),m.addEventListener("change",V);try{T=np({scene:u,camera:v,controls:m,view:n,renderer:h,schedule:D,units:e,shots:i,profile:f,strength:c,weather:s,reflections:h.software?null:l.reflections})}catch(O){throw Z.disconnect(),cancelAnimationFrame(x),m.dispose(),b.dispose(),_.dispose(),l.dispose(),O}return{...T,paint(O,Y){A=O+(O>=1&&Number.isFinite(Y)?Y/6:0),E=!1,T.paint(O,!0,Y)},grid(){_.visible=!_.visible,D()},dispose(){M=!0,Z.disconnect(),cancelAnimationFrame(x),m.removeEventListener("change",V),_.dispose(),b.dispose(),T.dispose(),l.dispose()}}}export{Kw as chart,Vy as makePassage,$w as play,op as stage};
