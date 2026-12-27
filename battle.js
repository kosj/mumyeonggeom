(()=>{var ou=0,pc=1,lu=2;var Jn=1,cu=2,Vs=3,Vi=0,we=1,ge=2,Zn=0,Cn=1,Ii=2,mc=3,gc=4,xo=5;var $n=100,hu=101,uu=102,du=103,fu=104,pu=200,Kr=201,mu=202,gu=203,xc=204,Ws=205,xu=206,bu=207,vu=208,_u=209,yu=210,Mu=211,wu=212,Su=213,Eu=214,za=0,Ha=1,Ga=2,ws=3,Va=4,Wa=5,qa=6,Xa=7,Yr=0,Tu=1,Au=2,Wi=0,bc=1,vc=2,_c=3,yc=4,Mc=5,wc=6,Sc=7,rc="attached",Ru="detached",Ec=300,Qn=301,qs=302,bo=303,vo=304,Ai=1e3,Oi=1001,Ss=1002,qe=1003,Cu=1004;var Jr=1005;var Ue=1006,_o=1007;var Di=1008;var ei=1009,Tc=1010,Ac=1011,Xs=1012,yo=1013,Li=1014,pi=1015,mi=1016,Mo=1017,wo=1018,ts=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,ci=1023,an=1026,hn=1027,So=1028,Eo=1029,Pn=1030,To=1031;var Ao=1033,Zr=33776,$r=33777,Qr=33778,ta=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Do=36196,Lo=37492,Fo=37496,No=37488,Uo=37489,ea=37490,ko=37491,Oo=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,qo=37815,Xo=37816,jo=37817,Ko=37818,Yo=37819,Jo=37820,Zo=37821,$o=36492,Qo=36494,tl=36495,el=36283,il=36284,ia=36285,nl=36286,sl=2200,rl=2201,al=2202,fr=2300,ja=2301,ka=2302,ac=2303,zn=2400,Hn=2401,pr=2402,ol=2500,Pu=2501;var Iu=3200;var js=0,Du=1,un="",Me="srgb",mr="srgb-linear",gr="linear",fe="srgb";var Oa=7680;var Lu=519,Fu=512,Nu=513,Uu=514,Dc=515,ku=516,Ou=517,Lc=518,Fc=519,Bu=35044,na=35048;var Nc="300 es",vi=2e3,Es=2001;function xf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function bf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zu(){let s=Ts("canvas");return s.style.display="block",s}var wh={},As=null;function Uc(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function Hu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Hu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Hu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function hr(...s){let t=s.join(" ");t in wh||(wh[t]=!0,zt(...s))}function Gu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vu={[za]:za,[Ga]:qa,[Va]:Va,[ws]:Wa,[Ha]:Ha,[qa]:Ga,[Xa]:Xa,[Wa]:ws},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Ka=180/Math.PI;function In(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function vf(s,t){return(s%t+t)%t}function Ll(s,t,e){return(1-e)*s+e*t}function Wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function yf(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*x;g<0&&(f=-f,p=-p,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),p=l(n/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new R,Sh=new ce,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],x=n[0],g=n[3],m=n[6],v=n[1],y=n[4],b=n[7],M=n[2],S=n[5],_=n[8];return r[0]=a*x+o*v+l*M,r[3]=a*g+o*y+l*S,r[6]=a*m+o*b+l*_,r[1]=c*x+h*v+u*M,r[4]=c*g+h*y+u*S,r[7]=c*m+h*b+u*_,r[2]=f*x+p*v+d*M,r[5]=f*g+p*y+d*S,r[8]=f*m+p*b+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+i*f+n*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ht,Eh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let s={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?gr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[mr]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),s}var oe=Mf();function rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ls,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Ts("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=rn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wf=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ul(n[a].image)):r.push(Ul(n[a]))}else r=Ul(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ya.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Sf=0,kl=new R,$e=class s extends Ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Oi,n=Oi,r=Ue,a=Di,o=ci,l=ei,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=In(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Ec;$e.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(p+1)/2,M=(m+1)/2,S=(h+f)/4,_=(u+x)/4,w=(d+g)/4;return y>b&&y>M?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=S/i,r=_/i):b>M?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=w/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=_/r,n=w/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g)}set(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Tf)}lookAt(t,e,i){let n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),gn.crossVectors(i,hi),gn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),gn.crossVectors(i,hi)),gn.normalize(),pa.crossVectors(hi,gn),n[0]=gn.x,n[4]=pa.x,n[8]=hi.x,n[1]=gn.y,n[5]=pa.y,n[9]=hi.y,n[2]=gn.z,n[6]=pa.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],b=i[11],M=i[15],S=n[0],_=n[4],w=n[8],C=n[12],T=n[1],I=n[5],D=n[9],B=n[13],L=n[2],z=n[6],X=n[10],H=n[14],et=n[3],U=n[7],F=n[11],G=n[15];return r[0]=a*S+o*T+l*L+c*et,r[4]=a*_+o*I+l*z+c*U,r[8]=a*w+o*D+l*X+c*F,r[12]=a*C+o*B+l*H+c*G,r[1]=h*S+u*T+f*L+p*et,r[5]=h*_+u*I+f*z+p*U,r[9]=h*w+u*D+f*X+p*F,r[13]=h*C+u*B+f*H+p*G,r[2]=d*S+x*T+g*L+m*et,r[6]=d*_+x*I+g*z+m*U,r[10]=d*w+x*D+g*X+m*F,r[14]=d*C+x*B+g*H+m*G,r[3]=v*S+y*T+b*L+M*et,r[7]=v*_+y*I+b*z+M*U,r[11]=v*w+y*D+b*X+M*F,r[15]=v*C+y*B+b*H+M*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],v=l*p-c*f,y=o*p-c*u,b=o*f-l*u,M=a*p-c*h,S=a*f-l*h,_=a*u-o*h;return e*(x*v-g*y+m*b)-i*(d*v-g*M+m*S)+n*(d*y-x*M+m*_)-r*(d*b-x*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,y=e*l-n*a,b=e*c-r*a,M=i*l-n*o,S=i*c-r*o,_=n*c-r*l,w=h*x-u*d,C=h*g-f*d,T=h*m-p*d,I=u*g-f*x,D=u*m-p*x,B=f*m-p*g,L=v*B-y*D+b*I+M*T-S*C+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*B-l*D+c*I)*z,t[1]=(n*D-i*B-r*I)*z,t[2]=(x*_-g*S+m*M)*z,t[3]=(f*S-u*_-p*M)*z,t[4]=(l*T-a*B-c*C)*z,t[5]=(e*B-n*T+r*C)*z,t[6]=(g*b-d*_-m*y)*z,t[7]=(h*_-f*b+p*y)*z,t[8]=(a*D-o*T+c*w)*z,t[9]=(i*T-e*D-r*w)*z,t[10]=(d*S-x*b+m*v)*z,t[11]=(u*b-h*S-p*v)*z,t[12]=(o*C-a*I-l*w)*z,t[13]=(e*I-i*C+n*w)*z,t[14]=(x*y-d*M-g*v)*z,t[15]=(h*M-u*y+f*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,g=a*u,m=o*u,v=l*c,y=l*h,b=l*u,M=i.x,S=i.y,_=i.z;return n[0]=(1-(x+m))*M,n[1]=(p+b)*M,n[2]=(d-y)*M,n[3]=0,n[4]=(p-b)*S,n[5]=(1-(f+m))*S,n[6]=(g+v)*S,n[7]=0,n[8]=(d+y)*_,n[9]=(g-v)*_,n[10]=(1-(f+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=cs.set(n[0],n[1],n[2]).length(),o=cs.set(n[4],n[5],n[6]).length(),l=cs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),p=(i+n)/(i-n),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===vi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Es)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),p=-(i+n)/(i-n),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===vi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Es)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new R,wi=new Dt,Ef=new R(0,0,0),Tf=new R(1,1,1),gn=new R,pa=new R,hi=new R,Ah=new Dt,Rh=new ce,Qe=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Af=0,Ch=new R,hs=new ce,Qi=new Dt,ma=new R,er=new R,Rf=new R,Cf=new ce,Ph=new R(1,0,0),Ih=new R(0,1,0),Dh=new R(0,0,1),Lh={type:"added"},Pf={type:"removed"},us={type:"childadded",child:null},Ol={type:"childremoved",child:null},Ie=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new Qe,i=new ce,n=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(er,ma,this.up):Qi.lookAt(ma,er,this.up),this.quaternion.setFromRotationMatrix(Qi),n&&(Qi.extractRotation(n.matrixWorld),hs.setFromRotationMatrix(Qi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),us.child=t,this.dispatchEvent(us),us.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new R(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(If)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Bl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=vf(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=Me){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let i=qu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return oe.workingToColorSpace(Je.copy(this),t),Math.round(ee(Je.r*255,0,255))*65536+Math.round(ee(Je.g*255,0,255))*256+Math.round(ee(Je.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let i=Je.r,n=Je.g,r=Je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Me){oe.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,n=Je.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(ga);let i=Ll(xn.h,ga.h,e),n=Ll(xn.s,ga.s,e),r=Ll(xn.l,ga.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Lt;Lt.NAMES=qu;var Vn=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new R,tn=new R,zl=new R,en=new R,ds=new R,fs=new R,Fh=new R,Hl=new R,Gl=new R,Vl=new R,Wl=new le,ql=new le,Xl=new le,Mn=class s{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Si.subVectors(t,e),n.cross(Si);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Si.subVectors(n,e),tn.subVectors(i,e),zl.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(tn),l=Si.dot(zl),c=tn.dot(tn),h=tn.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,en.x),l.addScaledVector(a,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(t,e,i,n){return Si.subVectors(i,e),tn.subVectors(t,e),Si.cross(tn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Si.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ds.subVectors(n,i),fs.subVectors(r,i),Hl.subVectors(t,i);let l=ds.dot(Hl),c=fs.dot(Hl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,n);let h=ds.dot(Gl),u=fs.dot(Gl);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ds,a);Vl.subVectors(t,r);let p=ds.dot(Vl),d=fs.dot(Vl);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(fs,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return Fh.subVectors(r,n),o=(u-h)/(u-h+(p-d)),e.copy(n).addScaledVector(Fh,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),ba.subVectors(this.max,ir),ps.subVectors(t.a,ir),ms.subVectors(t.b,ir),gs.subVectors(t.c,ir),bn.subVectors(ms,ps),vn.subVectors(gs,ms),Un.subVectors(ps,gs);let e=[0,-bn.z,bn.y,0,-vn.z,vn.y,0,-Un.z,Un.y,bn.z,0,-bn.x,vn.z,0,-vn.x,Un.z,0,-Un.x,-bn.y,bn.x,0,-vn.y,vn.x,0,-Un.y,Un.x,0];return!jl(e,ps,ms,gs,ba)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,ps,ms,gs,ba))?!1:(va.crossVectors(bn,vn),e=[va.x,va.y,va.z],jl(e,ps,ms,gs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nn=[new R,new R,new R,new R,new R,new R,new R,new R],Ei=new R,xa=new Ci,ps=new R,ms=new R,gs=new R,bn=new R,vn=new R,Un=new R,ir=new R,ba=new R,va=new R,kn=new R;function jl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){kn.fromArray(s,r);let o=n.x*Math.abs(kn.x)+n.y*Math.abs(kn.y)+n.z*Math.abs(kn.z),l=t.dot(kn),c=e.dot(kn),h=i.dot(kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ne=new R,_a=new nt,Df=0,Jt=class extends Ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var vr=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lf=new Ci,nr=new R,Kl=new R,Bi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(nr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Kl)),this.expandByPoint(nr.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ff=0,bi=new Dt,Yl=new Ie,xs=new R,ui=new Ci,sr=new Ci,We=new R,ve=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xf(t)?_r:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(ui.min,sr.min),ui.expandByPoint(We),We.addVectors(ui.max,sr.max),ui.expandByPoint(We)):(ui.expandByPoint(sr.min),ui.expandByPoint(sr.max))}ui.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)We.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),We.add(xs)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new R,l[C]=new R;let h=new R,u=new R,f=new R,p=new nt,d=new nt,x=new nt,g=new R,m=new R;function v(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let D=1/(d.x*x.y-x.x*d.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(D),o[C].add(g),o[T].add(g),o[I].add(g),l[C].add(m),l[T].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,T=y.length;C<T;++C){let I=y[C],D=I.start,B=I.count;for(let L=D,z=D+B;L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new R,M=new R,S=new R,_=new R;function w(C){S.fromBufferAttribute(n,C),_.copy(S);let T=o[C];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(_,T);let D=M.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,D)}for(let C=0,T=i.count;C<T;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new Jt(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new R,Nf=new R,Uf=new Ht,Ti=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jl.subVectors(i,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Uf.getNormalMatrix(t),n=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kf=0,Pi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Cn,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=Ws,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new R,Zl=new R,ya=new R,Ma=new R,yr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Zl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Zl).addScaledVector(ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),n=sn.dot(sn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(h),_,w,C,T,I,D,B,L,z,X,H,et;if(b>=M&&b>=S?(C=l,D=u,z=d,et=m,l>=0?(_=c,w=h,T=f,I=p,B=x,L=g,X=v,H=y):(_=h,w=c,T=p,I=f,B=g,L=x,X=y,H=v)):M>=S?(C=c,D=f,z=x,et=v,c>=0?(_=h,w=l,T=p,I=u,B=g,L=d,X=y,H=m):(_=l,w=h,T=u,I=p,B=d,L=g,X=m,H=y)):(C=h,D=p,z=g,et=y,h>=0?(_=l,w=c,T=u,I=f,B=d,L=x,X=m,H=v):(_=c,w=l,T=f,I=u,B=x,L=d,X=v,H=m)),C===0)return null;let U=_/C,F=w/C,G=1/C,it=T-U*D,_t=I-F*D,K=B-U*z,at=L-F*z,St=X-U*et,Pt=H-F*et,mt=St*at-Pt*K,Nt=it*Pt-_t*St,pe=K*_t-at*it;if(n){if(mt<0||Nt<0||pe<0)return null}else if((mt<0||Nt<0||pe<0)&&(mt>0||Nt>0||pe>0))return null;let kt=mt+Nt+pe;if(kt===0)return null;let Xt=G*(mt*D+Nt*z+pe*et);return(kt>0?Xt<0:Xt>0)?null:this.at(Xt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new Dt,On=new yr,wa=new Bi,Uh=new R,Sa=new R,Ea=new R,Ta=new R,$l=new R,Aa=new R,kh=new R,Ra=new R,Tt=class extends Ie{constructor(t=new ve,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($l.fromBufferAttribute(u,t),a?Aa.addScaledVector($l,h):Aa.addScaledVector($l.sub(e),h))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),On.copy(t.ray).recast(t.near),!(wa.containsPoint(On.origin)===!1&&(On.intersectSphere(wa,Uh)===null||On.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),On.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,M=y;b<M;b+=3){let S=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);n=Ca(this,m,t,i,c,h,u,S,_,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);n=Ca(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,M=y;b<M;b+=3){let S=b,_=b+1,w=b+2;n=Ca(this,m,t,i,c,h,u,S,_,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=g,y=g+1,b=g+2;n=Ca(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Of(s,t,e,i,n,r,a,o){let l;if(t.side===we?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Vi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:s}}function Ca(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Sa),s.getVertexPosition(l,Ea),s.getVertexPosition(c,Ta);let h=Of(s,t,e,i,Sa,Ea,Ta,kh);if(h){let u=new R;Mn.getBarycoord(kh,Sa,Ea,Ta,u),n&&(h.uv=Mn.getInterpolatedAttribute(n,o,l,c,u,new nt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,l,c,u,new nt)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};Mn.getNormal(Sa,Ea,Ta,f.normal),h.face=f,h.barycoord=u}return h}var rr=new le,Oh=new le,Bh=new le,Bf=new le,zh=new Dt,Pa=new R,Ql=new Bi,Hh=new Dt,tc=new yr,zi=class extends Tt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(n),t.ray.intersectsSphere(Ql)!==!1&&(Hh.copy(n).invert(),tc.copy(t.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,tc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ru?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Oh.fromBufferAttribute(n.attributes.skinIndex,t),Bh.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(rr.copy(e),e.set(0,0,0,0)):(rr.set(e.x,e.y,e.z,1),e.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bh.getComponent(r);if(a!==0){let o=Oh.getComponent(r);zh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Bf.copy(rr).applyMatrix4(zh),a)}}return e.isVector4&&(e.w=rr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ps=class extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends $e{constructor(t=null,e=1,i=1,n,r,a,o,l,c=qe,h=qe,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gh=new Dt,zf=new Dt,Is=class s{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Dt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:zf;Gh.multiplyMatrices(o,e[r]),Gh.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Hi(e,t,t,ci,pi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(zt("Skeleton: No bone found with UUID:",r),a=new Ps),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},wn=class extends Jt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Dt,Vh=new Dt,Ia=[],Wh=new Ci,Hf=new Dt,ar=new Tt,or=new Bi,Wn=class extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Wh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),or.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,bs),Vh.multiplyMatrices(i,bs),ar.matrixWorld=Vh,ar.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(n*this.count),n,this.count,So,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bn=new Bi,Gf=new nt(.5,.5),Da=new R,Sn=class{constructor(t=new Ti,e=new Ti,i=new Ti,n=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],b=r[14],M=r[15];if(n[0].setComponents(c-a,p-h,m-d,M-v).normalize(),n[1].setComponents(c+a,p+h,m+d,M+v).normalize(),n[2].setComponents(c+o,p+u,m+x,M+y).normalize(),n[3].setComponents(c-o,p-u,m-x,M-y).normalize(),i)n[4].setComponents(l,f,g,b).normalize(),n[5].setComponents(c-l,p-f,m-g,M-b).normalize();else if(n[4].setComponents(c-l,p-f,m-g,M-b).normalize(),e===vi)n[5].setComponents(c+l,p+f,m+g,M+b).normalize();else if(e===Es)n[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){Bn.center.set(0,0,0);let e=Gf.distanceTo(t.center);return Bn.radius=.7071067811865476+e,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Da.x=n.normal.x>0?t.max.x:t.min.x,Da.y=n.normal.y>0?t.max.y:t.min.y,Da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new Dt,$a=class s{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Sn),i[n].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Sn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Mr=class extends $e{constructor(t=[],e=Qn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends $e{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends $e{constructor(t,e,i=Li,n,r,a,o=qe,l=qe,c,h=an,u=1){if(h!==an&&h!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends on{constructor(t,e=Li,i=Qn,n,r,a=qe,o=qe,l,c=an){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends ve{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,r,4),d("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function d(x,g,m,v,y,b,M,S,_,w,C){let T=b/_,I=M/w,D=b/2,B=M/2,L=S/2,z=_+1,X=w+1,H=0,et=0,U=new R;for(let F=0;F<X;F++){let G=F*I-B;for(let it=0;it<z;it++){let _t=it*T-D;U[x]=_t*v,U[g]=G*y,U[m]=L,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=S>0?1:-1,h.push(U.x,U.y,U.z),u.push(it/_),u.push(1-F/w),H+=1}}for(let F=0;F<w;F++)for(let G=0;G<_;G++){let it=f+G+z*F,_t=f+G+z*(F+1),K=f+(G+1)+z*(F+1),at=f+(G+1)+z*F;l.push(it,_t,at),l.push(_t,K,at),et+=6}o.addGroup(p,et,C),p+=et,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class s extends ve{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new R,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},di=class s extends ve{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function v(){let b=new R,M=new R,S=0,_=(e-t)/i;for(let w=0;w<=r;w++){let C=[],T=w/r,I=T*(e-t)+t;for(let D=0;D<=n;D++){let B=D/n,L=B*l+o,z=Math.sin(L),X=Math.cos(L);M.x=I*z,M.y=-T*i+g,M.z=I*X,u.push(M.x,M.y,M.z),b.set(z,_,X).normalize(),f.push(b.x,b.y,b.z),p.push(B,1-T),C.push(d++)}x.push(C)}for(let w=0;w<n;w++)for(let C=0;C<r;C++){let T=x[C][w],I=x[C+1][w],D=x[C+1][w+1],B=x[C][w+1];(t>0||C!==0)&&(h.push(T,I,B),S+=3),(e>0||C!==r-1)&&(h.push(I,D,B),S+=3)}c.addGroup(m,S,0),m+=S}function y(b){let M=d,S=new nt,_=new R,w=0,C=b===!0?t:e,T=b===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),d++;let I=d;for(let D=0;D<=n;D++){let L=D/n*l+o,z=Math.cos(L),X=Math.sin(L);_.x=C*X,_.y=g*T,_.z=C*z,u.push(_.x,_.y,_.z),f.push(0,T,0),S.x=z*.5+.5,S.y=X*.5*T+.5,p.push(S.x,S.y),d++}for(let D=0;D<n;D++){let B=M+D,L=I+D;b===!0?h.push(L,L+1,B):h.push(L+1,L,B),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class s extends di{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class s extends ve{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new R,b=new R,M=new R;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],b),p(e[S+2],M),l(y,b,M,v)}function l(v,y,b,M){let S=M+1,_=[];for(let w=0;w<=S;w++){_[w]=[];let C=v.clone().lerp(b,w/S),T=y.clone().lerp(b,w/S),I=S-w;for(let D=0;D<=I;D++)D===0&&w===S?_[w][D]=C:_[w][D]=C.clone().lerp(T,D/I)}for(let w=0;w<S;w++)for(let C=0;C<2*(S-w)-1;C++){let T=Math.floor(C/2);C%2===0?(f(_[w][T+1]),f(_[w+1][T]),f(_[w][T])):(f(_[w][T+1]),f(_[w+1][T+1]),f(_[w+1][T]))}}function c(v){let y=new R;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new R;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=g(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;a.push(b,1-M)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],M=a[v+4],S=Math.max(y,b,M),_=Math.min(y,b,M);S>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function d(){let v=new R,y=new R,b=new R,M=new R,S=new nt,_=new nt,w=new nt;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),S.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),M.copy(v).add(y).add(b).divideScalar(3);let I=g(M);x(S,T+0,v,I),x(_,T+2,y,I),x(w,T+4,b,I)}}function x(v,y,b,M){M<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,p=(a-h)/f;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new nt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,n=[],r=[],a=[],o=new R,l=new Dt;for(let p=0;p<=t;p++){let d=p/t;n[p]=this.getTangentAt(d,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ee(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(n[d],p*d)),a[d].crossVectors(n[d],r[d])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends fi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends Ds{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,n(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Xh=new R,jh=new R,ec=new Oc,ic=new Oc,nc=new Oc,qn=class extends fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(jh.subVectors(n[0],n[1]).add(n[0]),c=jh);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Xh.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Xh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,g),ic.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,g),nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ic.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ec.calc(l),ic.calc(l),nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kh(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Vf(s,t){let e=1-s;return e*e*t}function Wf(s,t){return 2*(1-s)*s*t}function qf(s,t){return s*s*t}function ur(s,t,e,i){return Vf(s,t)+Wf(s,e)+qf(s,i)}function Xf(s,t){let e=1-s;return e*e*e*t}function jf(s,t){let e=1-s;return 3*e*e*s*t}function Kf(s,t){return 3*(1-s)*s*s*t}function Yf(s,t){return s*s*s*t}function dr(s,t,e,i,n){return Xf(s,t)+jf(s,e)+Kf(s,i)+Yf(s,n)}var Tr=class extends fi{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(dr(t,n.x,r.x,a.x,o.x),dr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends fi{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(dr(t,n.x,r.x,a.x,o.x),dr(t,n.y,r.y,a.y,o.y),dr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends fi{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends fi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends fi{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ur(t,n.x,r.x,a.x),ur(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends fi{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ur(t,n.x,r.x,a.x),ur(t,n.y,r.y,a.y),ur(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Kh(o,l.x,c.x,h.x,u.x),Kh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new nt().fromArray(n))}return this}},no=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:qn,CubicBezierCurve:Tr,CubicBezierCurve3:eo,EllipseCurve:Ds,LineCurve:Ar,LineCurve3:io,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Cr,SplineCurve:Pr}),so=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new no[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ir=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ar(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Rr(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Tr(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ds(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ls=class extends Ir{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ir().fromJSON(n))}return this}};function Jf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Xu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ep(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<n;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Dr(r,a,e,o,l,c,0),a}function Xu(s,t,e,i,n){let r;if(n===dp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Yh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Yh(a/i|0,s[a],s[a+1],r);return r&&Fs(r,r.next)&&(Fr(r),r=r.next),r}function Xn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Fs(e,e.next)||Te(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&ap(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?$f(s,i,n,r):Zf(s)){t.push(l.i,s.i,c.i),Fr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Qf(Xn(s),t),Dr(s,t,e,i,n,r,2)):a===2&&tp(s,t,e,i,n,r):Dr(Xn(s),t,e,i,n,r,1);break}}}function Zf(s){let t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),f=Math.max(n,r,a),p=Math.max(o,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&lr(n,o,r,l,a,c,d.x,d.y)&&Te(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function $f(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=oc(p,d,t,e,i),v=oc(x,g,t,e,i),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&lr(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==n&&b!==a&&lr(o,h,l,u,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&lr(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==n&&b!==a&&lr(o,h,l,u,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qf(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Fs(i,n)&&Ku(i,e,e.next,n)&&Lr(i,n)&&Lr(n,i)&&(t.push(i.i,e.i,n.i),Fr(e),Fr(e.next),e=s=n),e=e.next}while(e!==s);return Xn(e)}function tp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cp(a,o)){let l=Yu(a,o);a=Xn(a,a.next),l=Xn(l,l.next),Dr(a,t,e,i,n,r,0),Dr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function ep(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Xu(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(lp(c))}n.sort(ip);for(let r=0;r<n.length;r++)e=np(n[r],e);return e}function ip(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function np(s,t){let e=sp(s,t);if(!e)return t;let i=Yu(e,s);return Xn(i,i.next),Xn(e,e.next)}function sp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Fs(s,e))return e;do{if(Fs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ju(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Lr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&rp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function rp(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function ap(s,t,e,i){let n=s;do n.z===0&&(n.z=oc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,op(n)}function op(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function oc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function lp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ju(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function lr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&ju(s,t,e,i,n,r,a,o)}function cp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!hp(s,t)&&(Lr(s,t)&&Lr(t,s)&&up(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Fs(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function Ku(s,t,e,i){let n=Fa(Te(s,t,e)),r=Fa(Te(s,t,i)),a=Fa(Te(e,i,s)),o=Fa(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&La(s,e,t)||r===0&&La(s,i,t)||a===0&&La(e,s,i)||o===0&&La(e,t,i))}function La(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fa(s){return s>0?1:s<0?-1:0}function hp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ku(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function up(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Yu(s,t){let e=lc(s.i,s.x,s.y),i=lc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yh(s,t,e,i){let n=lc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var cc=class{static triangulate(t,e,i=2){return Jf(t,e,i)}},Gn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Jh(t),Zh(i,t);let a=t.length;e.forEach(Jh);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Zh(i,e[l]);let o=cc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Zh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Nr=class s extends ve{constructor(t=new Ls([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(n,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:fp,y,b=!1,M,S,_,w;if(m){y=m.getSpacedPoints(h),b=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(h,tt),S=new R,_=new R,w=new R}f||(g=0,p=0,d=0,x=0);let C=o.extractPoints(c),T=C.shape,I=C.holes;if(!Gn.isClockWise(T)){T=T.reverse();for(let tt=0,ut=I.length;tt<ut;tt++){let lt=I[tt];Gn.isClockWise(lt)&&(I[tt]=lt.reverse())}}function B(tt){let lt=10000000000000001e-36,Et=tt[0];for(let vt=1;vt<=tt.length;vt++){let jt=vt%tt.length,Ft=tt[jt],ne=Ft.x-Et.x,se=Ft.y-Et.y,ue=ne*ne+se*se,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Et.x),Math.abs(Et.y)),Le=lt*O*O;if(ue<=Le){tt.splice(jt,1),vt--;continue}Et=Ft}}B(T),I.forEach(B);let L=I.length,z=T;for(let tt=0;tt<L;tt++){let ut=I[tt];T=T.concat(ut)}function X(tt,ut,lt){return ut||Gt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,lt)}let H=T.length;function et(tt,ut,lt){let Et,vt,jt,Ft=tt.x-ut.x,ne=tt.y-ut.y,se=lt.x-tt.x,ue=lt.y-tt.y,O=Ft*Ft+ne*ne,Le=Ft*ue-ne*se;if(Math.abs(Le)>Number.EPSILON){let te=Math.sqrt(O),xe=Math.sqrt(se*se+ue*ue),gt=ut.x-ne/te,Re=ut.y+Ft/te,Bt=lt.x-ue/xe,Vt=lt.y+se/xe,P=((Bt-gt)*ue-(Vt-Re)*se)/(Ft*ue-ne*se);Et=gt+Ft*P-tt.x,vt=Re+ne*P-tt.y;let E=Et*Et+vt*vt;if(E<=2)return new nt(Et,vt);jt=Math.sqrt(E/2)}else{let te=!1;Ft>Number.EPSILON?se>Number.EPSILON&&(te=!0):Ft<-Number.EPSILON?se<-Number.EPSILON&&(te=!0):Math.sign(ne)===Math.sign(ue)&&(te=!0),te?(Et=-ne,vt=Ft,jt=Math.sqrt(O)):(Et=Ft,vt=ne,jt=Math.sqrt(O/2))}return new nt(Et/jt,vt/jt)}let U=[];for(let tt=0,ut=z.length,lt=ut-1,Et=tt+1;tt<ut;tt++,lt++,Et++)lt===ut&&(lt=0),Et===ut&&(Et=0),U[tt]=et(z[tt],z[lt],z[Et]);let F=[],G,it=U.concat();for(let tt=0,ut=L;tt<ut;tt++){let lt=I[tt];G=[];for(let Et=0,vt=lt.length,jt=vt-1,Ft=Et+1;Et<vt;Et++,jt++,Ft++)jt===vt&&(jt=0),Ft===vt&&(Ft=0),G[Et]=et(lt[Et],lt[jt],lt[Ft]);F.push(G),it=it.concat(G)}let _t;if(g===0)_t=Gn.triangulateShape(z,I);else{let tt=[],ut=[];for(let lt=0;lt<g;lt++){let Et=lt/g,vt=p*Math.cos(Et*Math.PI/2),jt=d*Math.sin(Et*Math.PI/2)+x;for(let Ft=0,ne=z.length;Ft<ne;Ft++){let se=X(z[Ft],U[Ft],jt);Nt(se.x,se.y,-vt),Et===0&&tt.push(se)}for(let Ft=0,ne=L;Ft<ne;Ft++){let se=I[Ft];G=F[Ft];let ue=[];for(let O=0,Le=se.length;O<Le;O++){let te=X(se[O],G[O],jt);Nt(te.x,te.y,-vt),Et===0&&ue.push(te)}Et===0&&ut.push(ue)}}_t=Gn.triangulateShape(tt,ut)}let K=_t.length,at=d+x;for(let tt=0;tt<H;tt++){let ut=f?X(T[tt],it[tt],at):T[tt];b?(_.copy(M.normals[0]).multiplyScalar(ut.x),S.copy(M.binormals[0]).multiplyScalar(ut.y),w.copy(y[0]).add(_).add(S),Nt(w.x,w.y,w.z)):Nt(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<H;ut++){let lt=f?X(T[ut],it[ut],at):T[ut];b?(_.copy(M.normals[tt]).multiplyScalar(lt.x),S.copy(M.binormals[tt]).multiplyScalar(lt.y),w.copy(y[tt]).add(_).add(S),Nt(w.x,w.y,w.z)):Nt(lt.x,lt.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){let ut=tt/g,lt=p*Math.cos(ut*Math.PI/2),Et=d*Math.sin(ut*Math.PI/2)+x;for(let vt=0,jt=z.length;vt<jt;vt++){let Ft=X(z[vt],U[vt],Et);Nt(Ft.x,Ft.y,u+lt)}for(let vt=0,jt=I.length;vt<jt;vt++){let Ft=I[vt];G=F[vt];for(let ne=0,se=Ft.length;ne<se;ne++){let ue=X(Ft[ne],G[ne],Et);b?Nt(ue.x,ue.y+y[h-1].y,y[h-1].x+lt):Nt(ue.x,ue.y,u+lt)}}}St(),Pt();function St(){let tt=n.length/3;if(f){let ut=0,lt=H*ut;for(let Et=0;Et<K;Et++){let vt=_t[Et];pe(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ut=h+g*2,lt=H*ut;for(let Et=0;Et<K;Et++){let vt=_t[Et];pe(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ut=0;ut<K;ut++){let lt=_t[ut];pe(lt[2],lt[1],lt[0])}for(let ut=0;ut<K;ut++){let lt=_t[ut];pe(lt[0]+H*h,lt[1]+H*h,lt[2]+H*h)}}i.addGroup(tt,n.length/3-tt,0)}function Pt(){let tt=n.length/3,ut=0;mt(z,ut),ut+=z.length;for(let lt=0,Et=I.length;lt<Et;lt++){let vt=I[lt];mt(vt,ut),ut+=vt.length}i.addGroup(tt,n.length/3-tt,1)}function mt(tt,ut){let lt=tt.length;for(;--lt>=0;){let Et=lt,vt=lt-1;vt<0&&(vt=tt.length-1);for(let jt=0,Ft=h+g*2;jt<Ft;jt++){let ne=H*jt,se=H*(jt+1),ue=ut+Et+ne,O=ut+vt+ne,Le=ut+vt+se,te=ut+Et+se;kt(ue,O,Le,te)}}}function Nt(tt,ut,lt){l.push(tt),l.push(ut),l.push(lt)}function pe(tt,ut,lt){Xt(tt),Xt(ut),Xt(lt);let Et=n.length/3,vt=v.generateTopUV(i,n,Et-3,Et-2,Et-1);ie(vt[0]),ie(vt[1]),ie(vt[2])}function kt(tt,ut,lt,Et){Xt(tt),Xt(ut),Xt(Et),Xt(ut),Xt(lt),Xt(Et);let vt=n.length/3,jt=v.generateSideWallUV(i,n,vt-6,vt-3,vt-2,vt-1);ie(jt[0]),ie(jt[1]),ie(jt[3]),ie(jt[1]),ie(jt[2]),ie(jt[3])}function Xt(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function ie(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new no[n.type]().fromJSON(n)),new s(i,t.options)}},fp={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],p=t[n*3+1],d=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(f,1-d),new nt(x,1-m)]:[new nt(o,1-l),new nt(h,1-u),new nt(p,1-d),new nt(g,1-m)]}};function pp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ur=class s extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},kr=class s extends ve{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ee(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,f=new nt,p=new R,d=new R,x=new R,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let y=i+v*h*n,b=Math.sin(y),M=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*M,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let _=l[3*S+0]*b,w=l[3*S+1],C=l[3*S+0]*M;c.push(_,w,C)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,M=b,S=b+t.length,_=b+t.length+1,w=b+1;r.push(M,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class s extends ve{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let y=0;y<c;y++){let b=y*u-r;d.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,b=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;p.push(y,b,S),p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ai=class s extends ve{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,f=new R,p=[],d=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,b=a+y*o,M=t*Math.cos(b),S=Math.sqrt(t*t-M*M),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let C=w/e,T=n+C*r;u.x=-S*Math.cos(T),u.y=M,u.z=S*Math.sin(T),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],b=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&p.push(y,b,S),(m!==i-1||l<Math.PI)&&p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class s extends ve{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new R,p=new R,d=new R;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,y=(n+1)*(x-1)+g,b=(n+1)*x+g;l.push(m,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Or=class s extends ve{constructor(t=new Cr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new nt,h=new R,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){h=t.getPointAt(y/e,h);let b=a.normals[y],M=a.binormals[y];for(let S=0;S<=n;S++){let _=S/n*Math.PI*2,w=Math.sin(_),C=-Math.cos(_);l.x=C*b.x+w*M.x,l.y=C*b.y+w*M.y,l.z=C*b.z+w*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){let M=(n+1)*(y-1)+(b-1),S=(n+1)*y+(b-1),_=(n+1)*y+b,w=(n+1)*(y-1)+b;d.push(M,S,w),d.push(S,_,w)}}function v(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)c.x=y/e,c.y=b/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Br=class extends Pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Lt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function es(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if($h(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if($h(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ii(s){let t={};for(let e=0;e<s.length;e++){let i=es(s[e]);for(let n in i)t[n]=i[n]}return t}function $h(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function mp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ju={clone:es,merge:ii},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ti=class extends Pi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Us=class extends Pi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Lt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oi=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ks=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function bp(s){function t(n,r){return s[n]-s[r]}let e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function Qh(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)n[a++]=s[o+l]}return n}function vp(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}var Tn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zn,endingEnd:zn}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hn:r=t,o=2*e-i;break;case pr:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hn:a=t,l=2*i-e;break;case pr:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(n-e),x=d*d,g=x*d,m=-f*g+2*f*x-f*d,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,y=(-1-p)*g+(1.5+p)*x+.5*d,b=p*g-p*x;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+v*a[c+M]+y*a[l+M]+b*a[u+M];return r}},zr=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},lo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends Tn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-e)/(n-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=p*f+d*2,v=u[m],y=u[m+1],b=t*f+d*2,M=h[b],S=h[b+1],_=yp(i,e,v,M,n);r[d]=Zu(_,x,y,S,g)}return r}};function Zu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function _p(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function yp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Zu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=_p(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yn(e,this.TimeBufferType),this.values=yn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yn(t.times,Array),values:yn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),cr(t.settings)&&(i.settings={inTangents:yn(t.settings.inTangents,Array),outTangents:yn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;cr(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;cr(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&bf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,cr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=ja;var ln=class extends li{constructor(t,e,i){super(t,e,i)}};ln.prototype.ValueTypeName="bool";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=fr;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Hr.prototype.ValueTypeName="color";var Os=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Os.prototype.ValueTypeName="number";var ho=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},An=class extends li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};An.prototype.ValueTypeName="quaternion";An.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends li{constructor(t,e,i){super(t,e,i)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=fr;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};jn.prototype.ValueTypeName="vector";var Kn=class{constructor(t="",e=-1,i=[],n=ol){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(wp(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(li.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=bp(l);l=Qh(l,1,h),c=Qh(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Os(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=n[u];f||(n[u]=f=[]),f.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,n=t.length;i!==n;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Mp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return Hr;case"quaternion":return An;case"bool":case"boolean":return ln;case"string":return cn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Mp(s.type);if(s.times===void 0){let i=[],n=[];vp(s.keys,i,n,"value"),s.times=i,s.values=n}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),cr(s.settings)&&(e.settings={inTangents:yn(s.settings.inTangents,Float32Array),outTangents:yn(s.settings.outTangents,Float32Array)}),e}var Ba={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(iu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!iu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function iu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var uo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new uo,Bs=class{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,fo=class extends Bs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=vs.get(a);u===void 0&&(u=[],vs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Ts("img");function l(){h(),e&&e(this);let u=vs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),Ba.remove(`image:${t}`);let f=vs.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ba.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Rn=class extends Bs{constructor(t){super(t)}load(t,e,i,n){let r=new $e,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},zs=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends zs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sc=new Dt,nu=new R,su=new R,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new R,Ua=new ce,ki=new R,Wr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Na,Ua,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_n=new R,ru=new nt,au=new nt,Ze=class extends Wr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hc=class extends Vr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends zs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yn=class extends Wr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uc=class extends Vr{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _s=-90,ys=1,Gs=class extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(_s,ys,t,e);n.layers=this.layers,this.add(n);let r=new Ze(_s,ys,t,e);r.layers=this.layers,this.add(r);let a=new Ze(_s,ys,t,e);a.layers=this.layers,this.add(a);let o=new Ze(_s,ys,t,e);o.layers=this.layers,this.add(o);let l=new Ze(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new Ze(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},po=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mo=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,r,a;switch(e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){ce.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;ce.multiplyQuaternionsFlat(t,a,t,e,t,i),ce.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},zc="\\[\\]\\.:\\/",Sp=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",Ep="[^"+zc.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Ap=/(WCOD+)?/.source.replace("WCOD",Ep),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Pp=new RegExp("^"+Tp+Ap+Rp+Cp+"$"),Ip=["material","materials","bones","map"],dc=class{constructor(t,e,i){let n=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Ip.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=dc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var go=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:zn,endingEnd:zn};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=rl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Pu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ol:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===al;if(t===0)return r===-1?n:a&&(r&1)===1?e-n:n;if(i===sl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings;i?(n.endingStart=Hn,n.endingEnd=Hn):(t?n.endingStart=this.zeroSlopeAtStart?Hn:zn:n.endingStart=pr,e?n.endingEnd=this.zeroSlopeAtEnd?Hn:zn:n.endingEnd=pr)}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},Dp=new Float32Array(1),jr=class extends Ri{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=n[u],p=f.name,d=h[p];if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new mo(ye.create(i,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip[n];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n[e];a===void 0&&(a={},n[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new zr(new Float32Array(2),new Float32Array(2),1,Dp),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?Kn.findByName(n,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=ol),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new go(this,a,e,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?Kn.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let n=this._bindingsByRootAndName,r=n[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Gc(s,t,e,i){let n=Lp(i);switch(e){case Pc:return s*t;case So:return s*t/n.components*n.byteLength;case Eo:return s*t/n.components*n.byteLength;case Pn:return s*t*2/n.components*n.byteLength;case To:return s*t*2/n.components*n.byteLength;case Ic:return s*t*3/n.components*n.byteLength;case ci:return s*t*4/n.components*n.byteLength;case Ao:return s*t*4/n.components*n.byteLength;case Zr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Io:return Math.max(s,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(t,8)/2;case Do:case Lo:case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case ea:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $o:case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case el:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ia:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lp(s){switch(s){case ei:case Tc:return{byteLength:1,components:1};case Xs:case Ac:case mi:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case Li:case yo:case pi:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _d(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],x=u[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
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
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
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
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,W0=`uniform float backgroundBlurriness;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Wp,alphamap_pars_fragment:qp,alphatest_fragment:Xp,alphatest_pars_fragment:jp,aomap_fragment:Kp,aomap_pars_fragment:Yp,batching_pars_vertex:Jp,batching_vertex:Zp,begin_vertex:$p,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:im,clipping_planes_fragment:nm,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:bm,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:wm,fog_vertex:Sm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:km,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:jm,map_fragment:Km,map_pars_fragment:Ym,map_particle_fragment:Jm,map_particle_pars_fragment:Zm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:i0,morphtarget_pars_vertex:n0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:b0,dithering_fragment:v0,dithering_pars_fragment:_0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:S0,shadowmap_vertex:E0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:D0,tonemapping_fragment:L0,tonemapping_pars_fragment:F0,transmission_fragment:N0,transmission_pars_fragment:U0,uv_pars_fragment:k0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:H0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:q0,cube_frag:X0,depth_vert:j0,depth_frag:K0,distance_vert:Y0,distance_frag:J0,equirect_vert:Z0,equirect_frag:$0,linedashed_vert:Q0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ig,meshlambert_vert:ng,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:bg,sprite_vert:vg,sprite_frag:_g},Mt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Xi={basic:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ii([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ii([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ii([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ii([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ii([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ii([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ii([Mt.common,Mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ii([Mt.lights,Mt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Xi.physical={uniforms:ii([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ll={r:0,b:0,g:0},yg=new Dt,yd=new Ht;yd.set(-1,0,0,0,1,0,0,0,1);function Mg(s,t,e,i,n,r){let a=new Lt(0),o=n===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=t.get(y,b)}return y}function d(v){let y=!1,b=p(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,y){let b=p(y);b&&b.isCubeTexture?(c===void 0&&(c=new Tt(new Gi(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:es(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Tt(new Ce(2,2),new Ae({name:"BackgroundMaterial",uniforms:es(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(ll,Bc(s)),e.buffers.color.setClear(ll.r,ll.g,ll.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:d,addToRenderList:x,dispose:m}}function wg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(I,D,B,L,z){let X=!1,H=u(I,L,B,D);r!==H&&(r=H,c(r.object)),X=p(I,L,B,z),X&&d(I,L,B,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(I,D,B,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,D,B,L){let z=L.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let H=I.isInstancedMesh===!0?I.id:0,et=X[H];et===void 0&&(et={},X[H]=et);let U=et[B.id];U===void 0&&(U={},et[B.id]=U);let F=U[z];return F===void 0&&(F=f(l()),U[z]=F),F}function f(I){let D=[],B=[],L=[];for(let z=0;z<e;z++)D[z]=0,B[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,D,B,L){let z=r.attributes,X=D.attributes,H=0,et=B.getAttributes();for(let U in et)if(et[U].location>=0){let G=z[U],it=X[U];if(it===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(it=I.instanceColor)),G===void 0||G.attribute!==it||it&&G.data!==it.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function d(I,D,B,L){let z={},X=D.attributes,H=0,et=B.getAttributes();for(let U in et)if(et[U].location>=0){let G=X[U];G===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));let it={};it.attribute=G,G&&G.data&&(it.data=G.data),z[U]=it,H++}r.attributes=z,r.attributesNum=H,r.index=L}function x(){let I=r.newAttributes;for(let D=0,B=I.length;D<B;D++)I[D]=0}function g(I){m(I,0)}function m(I,D){let B=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;B[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),z[I]!==D&&(s.vertexAttribDivisor(I,D),z[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==I[B]&&(s.disableVertexAttribArray(B),D[B]=0)}function y(I,D,B,L,z,X,H){H===!0?s.vertexAttribIPointer(I,D,B,z,X):s.vertexAttribPointer(I,D,B,L,z,X)}function b(I,D,B,L){x();let z=L.attributes,X=B.getAttributes(),H=D.defaultAttributeValues;for(let et in X){let U=X[et];if(U.location>=0){let F=z[et];if(F===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(F=I.instanceColor)),F!==void 0){let G=F.normalized,it=F.itemSize,_t=t.get(F);if(_t===void 0)continue;let K=_t.buffer,at=_t.type,St=_t.bytesPerElement,Pt=at===s.INT||at===s.UNSIGNED_INT||F.gpuType===yo;if(F.isInterleavedBufferAttribute){let mt=F.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,pe=F.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let kt=0;kt<U.locationSize;kt++)m(U.location+kt,mt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let kt=0;kt<U.locationSize;kt++)g(U.location+kt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let kt=0;kt<U.locationSize;kt++)y(U.location+kt,it/U.locationSize,at,G,Nt*St,(pe+it/U.locationSize*kt)*St,Pt)}else{if(F.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt,F.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let mt=0;mt<U.locationSize;mt++)y(U.location+mt,it/U.locationSize,at,G,it*St,it/U.locationSize*mt*St,Pt)}}else if(H!==void 0){let G=H[et];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(U.location,G);break;case 3:s.vertexAttrib3fv(U.location,G);break;case 4:s.vertexAttrib4fv(U.location,G);break;default:s.vertexAttrib1fv(U.location,G)}}}}v()}function M(){C();for(let I in i){let D=i[I];for(let B in D){let L=D[B];for(let z in L){let X=L[z];for(let H in X)h(X[H].object),delete X[H];delete L[z]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let B in D){let L=D[B];for(let z in L){let X=L[z];for(let H in X)h(X[H].object),delete X[H];delete L[z]}}delete i[I.id]}function _(I){for(let D in i){let B=i[D];for(let L in B){let z=B[L];if(z[I.id]===void 0)continue;let X=z[I.id];for(let H in X)h(X[H].object),delete X[H];delete z[I.id]}}}function w(I){for(let D in i){let B=i[D],L=I.isInstancedMesh===!0?I.id:0,z=B[L];if(z!==void 0){for(let X in z){let H=z[X];for(let et in H)h(H[et].object),delete H[et];delete z[X]}delete B[L],Object.keys(B).length===0&&delete i[D]}}}function C(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Sg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==ci&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ei&&_!==pi&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:M,samples:S}}function Tg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ti,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||d===null||d.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,y=v*4,b=m.clippingState||null;l.value=b,b=h(d,f,y,p);for(let M=0;M!==y;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var aa=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Mr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gi(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:we,blending:Zn});r.uniforms.tEquirect.value=e;let a=new Tt(n,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ue),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Qu=256,Ag=3,Rg=20,Md=256,wd=16,Cg=3,Pg=new R,Ig=new Lt,hl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Tt(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ig));let g=new Gs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qu,Wu(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===qs?this._setSize(t.image.length===0?Qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=td(t,!1,!1),i=Math.log2(t)-Ag;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qn||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dg(),this._integrationMaterial=Lg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Cg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function td(s,t,e){return new aa(s,{minFilter:Di,generateMipmaps:t,type:mi,colorSpace:mr,depthBuffer:e})}function oa(s,t,e){return new Ae({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:we,blending:Zn,depthTest:!1,depthWrite:!1})}function Dg(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function Lg(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function Fg(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function ed(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ng(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===bo||p===vo)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new aa(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===bo||p===vo,x=p===Qn||p===qs;if(d||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new hl(s)),g=d?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new hl(s)),g=d?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===bo?f.mapping=Qn:p===vo&&(f.mapping=qs),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Ug(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&hr("WebGLRenderer: "+i+" extension not supported."),n}}}function kg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?_r:vr,b=new y(Math.ceil(v/3)*6,1),M=b.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,C=0;w<v;w+=3){let T=_[w+0],I=_[w+1],D=_[w+2];M[C++]=T,M[C++]=I,M[C++]=I,M[C++]=D,M[C++]=D,M[C++]=T}}else{m=g.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,T=_+1,I=_+2;M[w++]=C,M[w++]=T,M[w++]=T,M[w++]=I,M[w++]=I,M[w++]=C}}b.version=m;let S=r.get(d);S&&t.remove(S),r.set(d,b)}function f(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in n){let x=n[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Og(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,u*a,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zg(s,t,e){let i=new WeakMap,n=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*M*4*u),_=new xr(S,b,M,u);_.type=pi,_.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let I=g[T],D=m[T],B=v[T],L=b*M*4*T;for(let z=0;z<I.count;z++){let X=z*w;p===!0&&(n.fromBufferAttribute(I,z),S[L+X+0]=n.x,S[L+X+1]=n.y,S[L+X+2]=n.z,S[L+X+3]=0),d===!0&&(n.fromBufferAttribute(D,z),S[L+X+4]=n.x,S[L+X+5]=n.y,S[L+X+6]=n.z,S[L+X+7]=0),x===!0&&(n.fromBufferAttribute(B,z),S[L+X+8]=n.x,S[L+X+9]=n.y,S[L+X+10]=n.z,S[L+X+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new nt(b,M)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Hg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Gg={[bc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function Vg(s,t,e,i,n,r){let a=new si(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(h,u),p=new Yn(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,v=null,y=[],b=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let _=0;_<y.length;_++){let w=y[_];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let S=a.width,_=a.height;y.length>0&&o===null&&(o=new si(S,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new si(S,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new on(S,_),r===!0&&(c.format=hn,c.type=ts)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<y.length;C++){let T=y[C];T.setSize&&T.setSize(S,_),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===Wi&&y.length===0)return!1;if(v=S,S!==null){let _=S.width,w=S.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return b===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Wi,!0},this.hasRenderPass=function(){return b},this.end=function(M,S){M.toneMapping=m,g=!0;let _=a,w=o;for(let C=0;C<y.length;C++){let T=y[C];T.enabled!==!1&&(T.render(M,w,_,S),T.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,u.defines={},oe.getTransfer(d)===fe&&(u.defines.SRGB_TRANSFER="");let C=Gg[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Sd=new $e,Ed=new on(1,1),Td=new wr(1),Ad=new xr,Rd=new Za,Cd=new Mr,nd=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function Ys(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=nd[n];if(r===void 0&&(r=new Float32Array(n),nd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function dl(s,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Kg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;od.set(i),s.uniformMatrix2fv(this.addr,!1,od),ze(e,i)}}function Yg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;ad.set(i),s.uniformMatrix3fv(this.addr,!1,ad),ze(e,i)}}function Jg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;rd.set(i),s.uniformMatrix4fv(this.addr,!1,rd),ze(e,i)}}function Zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function ex(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function fl(s){return s.version===0&&(s.compareFunction=Fc,s.needsUpdate=!0),s}function rx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=fl(Ed):r=Sd,e.setTexture2D(t||r,n)}function ax(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rd,n)}function ox(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fl(Td):r=Cd,e.setTextureCube(t||r,n)}function lx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ad,n)}function cx(s){switch(s){case 5126:return Wg;case 35664:return qg;case 35665:return Xg;case 35666:return jg;case 35674:return Kg;case 35675:return Yg;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return ix;case 36295:return nx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(s,t){s.uniform1fv(this.addr,t)}function ux(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function dx(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function fx(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function px(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mx(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gx(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xx(s,t){s.uniform1iv(this.addr,t)}function bx(s,t){s.uniform2iv(this.addr,t)}function vx(s,t){s.uniform3iv(this.addr,t)}function _x(s,t){s.uniform4iv(this.addr,t)}function yx(s,t){s.uniform1uiv(this.addr,t)}function Mx(s,t){s.uniform2uiv(this.addr,t)}function wx(s,t){s.uniform3uiv(this.addr,t)}function Sx(s,t){s.uniform4uiv(this.addr,t)}function Ex(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=fl(Ed):a=Sd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Tx(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Rd,r[a])}function Ax(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=fl(Td):a=Cd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Rx(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function Cx(s){switch(s){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return bx;case 35668:case 35672:return vx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return Mx;case 36295:return wx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}},Xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function ld(s,t){s.seq.push(t),s.map[t.id]=t}function Px(s,t,e){let i=s.name,n=i.length;for(Vc.lastIndex=0;;){let r=Vc.exec(i),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ld(e,c===void 0?new qc(o,s,t):new Xc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new jc(o),ld(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Px(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function cd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ix=37297,Dx=0;function Lx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var hd=new Ht;function Fx(s){oe._getMatrix(hd,oe.workingColorSpace,s);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ud(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Lx(s.getShaderSource(t),o)}else return r}function Nx(s,t){let e=Fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[bc]:"Linear",[vc]:"Reinhard",[_c]:"Cineon",[yc]:"ACESFilmic",[wc]:"AgX",[Sc]:"Neutral",[Mc]:"Custom"};function kx(s,t){let e=Ux[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new R;function Ox(){oe.getLuminanceCoefficients(cl);let s=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function zx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ra(s){return s!==""}function dd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(s){return s.replace(Gx,Vx)}function Vx(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(s){return s.replace(Wx,qx)}function qx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function md(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xx={[Jn]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function jx(s){return Xx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[qs]:"ENVMAP_MODE_REFRACTION"};function Yx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[Yr]:"ENVMAP_BLENDING_MULTIPLY",[Tu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function Zx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[s.combine]||"ENVMAP_BLENDING_NONE"}function $x(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yx(e),u=Zx(e),f=Bx(e),p=zx(r),d=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ra).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(x=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Nx("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Kc(a),a=dd(a,e),a=fd(a,e),o=Kc(o),o=dd(o,e),o=fd(o,e),a=pd(a),o=pd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,b=cd(n,n.VERTEX_SHADER,v),M=cd(n,n.FRAGMENT_SHADER,y);n.attachShader(d,b),n.attachShader(d,M),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function S(T){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(d)||"",D=n.getShaderInfoLog(b)||"",B=n.getShaderInfoLog(M)||"",L=I.trim(),z=D.trim(),X=B.trim(),H=!0,et=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,d,b,M);else{let U=ud(n,b,"vertex"),F=ud(n,M,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+U+`
`+F)}else L!==""?zt("WebGLProgram: Program Info Log:",L):(z===""||X==="")&&(et=!1);et&&(T.diagnostics={runnable:H,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:g}})}n.deleteShader(b),n.deleteShader(M),_=new Ks(n,d),w=Hx(n,d)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(d,Ix)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=M,this}var Qx=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jc(t),e.set(t,i)),i}},Jc=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function tb(s){return s===Pn||s===ea||s===ia}function eb(s,t,e,i,n,r){let a=new br,o=new Yc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,C,T,I,D){let B=T.fog,L=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||z,X),et=f[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=F!==void 0?F.length:0,it=0;L.morphAttributes.position!==void 0&&(it=1),L.morphAttributes.normal!==void 0&&(it=2),L.morphAttributes.color!==void 0&&(it=3);let _t,K,at,St;if(et){let yt=Xi[et];_t=yt.vertexShader,K=yt.fragmentShader}else{_t=_.vertexShader,K=_.fragmentShader;let yt=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,yt,me),at=yt.id,St=me.id}let Pt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,pe=I.isBatchedMesh===!0,kt=!!_.map,Xt=!!_.matcap,ie=!!H,tt=ie&&H.isPMREMTexture===!0,ut=!!_.aoMap,lt=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,jt=!!_.displacementMap,Ft=!!_.emissiveMap,ne=!!_.metalnessMap,se=!!_.roughnessMap,ue=_.anisotropy>0,O=_.clearcoat>0,Le=_.diffuseRoughness>0,te=_.dispersion>0,xe=_.retroreflectivity>0,gt=_.iridescence>0,Re=_.sheen>0,Bt=_.transmission>0,Vt=ue&&!!_.anisotropyMap,P=O&&!!_.clearcoatMap,E=O&&!!_.clearcoatNormalMap,W=O&&!!_.clearcoatRoughnessMap,st=Le&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,ct=gt&&!!_.iridescenceThicknessMap,xt=Re&&!!_.sheenColorMap,J=Re&&!!_.sheenRoughnessMap,Z=!!_.specularMap,dt=!!_.specularColorMap,N=!!_.specularIntensityMap,$=Bt&&!!_.transmissionMap,Y=Bt&&!!_.thicknessMap,ft=!!_.gradientMap,ot=!!_.alphaMap,ht=_.alphaTest>0,Ut=!!_.alphaHash,Yt=!!_.extensions,rt=Wi;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Ot=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Kt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:K,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:pe,batchingColor:pe&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Xt,envMap:ie,envMapMode:ie&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ot.length-1:null,envMapSize:tt?Ot[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Et,normalMap:vt,displacementMap:jt,emissiveMap:Ft,normalMapObjectSpace:vt&&_.normalMapType===Du,normalMapTangentSpace:vt&&_.normalMapType===js,packedNormalMap:vt&&_.normalMapType===js&&tb(_.normalMap.format),metalnessMap:ne,roughnessMap:se,anisotropy:ue,anisotropyMap:Vt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Le,diffuseRoughnessMap:st,dispersion:te,retroreflection:xe,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:dt,specularIntensityMap:N,transmission:Bt,transmissionMap:$,thicknessMap:Y,gradientMap:ft,opaque:_.transparent===!1&&_.blending===Cn&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ut,combine:_.combine,mapUv:kt&&p(_.map.channel),aoMapUv:ut&&p(_.aoMap.channel),lightMapUv:lt&&p(_.lightMap.channel),bumpMapUv:Et&&p(_.bumpMap.channel),normalMapUv:vt&&p(_.normalMap.channel),displacementMapUv:jt&&p(_.displacementMap.channel),emissiveMapUv:Ft&&p(_.emissiveMap.channel),metalnessMapUv:ne&&p(_.metalnessMap.channel),roughnessMapUv:se&&p(_.roughnessMap.channel),anisotropyMapUv:Vt&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:dt&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:$&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:ot&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||ue),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(kt||ot),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:it,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ge,flipSided:_.side===we,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=f[_.type],C;if(w){let T=Xi[w];C=Ju.clone(T.uniforms)}else C=_.uniforms;return C}function y(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new $x(s,w,_,n),c.push(C),h.set(w,C)),C}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function S(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function ib(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function nb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function gd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,g,m){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,p,d,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(f,p,d,x,g,m);d.transmission>0?i.push(y):d.transparent===!0?n.push(y):e.push(y)}function c(f,p,d,x,g,m){let v=o(f,p,d,x,g,m);d.transmission>0?i.unshift(v):d.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||nb),i.length>1&&i.sort(p||gd),n.length>1&&n.sort(p||gd)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function sb(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new xd,s.set(i,[a])):n>=r.length?(a=new xd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function rb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function ab(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ob=0;function lb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cb(s){let t=new rb,e=ab(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let n=new R,r=new Dt,a=new Dt;function o(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,d=0,x=0,g=0,m=0,v=0,y=0,b=0,M=0,S=0,_=0,w=0,C=0,T=0;c.sort(lb);for(let D=0,B=c.length;D<B;D++){let L=c[D],z=L.color,X=L.intensity,H=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Pn?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*X,u+=z.g*X,f+=z.b*X;else if(L.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(L.sh.coefficients[U],X);T++}else if(L.isSunLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,G=e.get(L);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[d]=G,i.sunShadowMap[d]=et;let it=F.getViewportCount();for(let _t=0;_t<it;_t++)i.sunShadowMatrix[x+_t]=F.getMatrix(_t),i.sunShadowCascade[x+_t]=F._cascadeData[_t];x+=it,d++}i.sun[p]=U,p++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,G=e.get(L);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=U,g++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(z).multiplyScalar(X),U.distance=H,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,i.spot[v]=U;let F=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,F.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=F.matrix,L.castShadow){let G=e.get(L);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=et,_++}v++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(z).multiplyScalar(X),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=U,y++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let F=L.shadow,G=e.get(L);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=et,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=U,m++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(X),U.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[b]=U,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==b||I.numSunShadows!==d||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=b,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=b,I.numSunShadows=d,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=T,i.version=ob++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),f++}else if(b.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function bd(s){let t=new cb(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hb(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new bd(s),t.set(n,[o])):r>=a.length?(o=new bd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,db=`uniform sampler2D shadow_pass;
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
}`,fb=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],pb=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],vd=new Dt,sa=new R,Wc=new R;function mb(s,t,e){let i=new Sn,n=new nt,r=new nt,a=new le,o=new ks,l=new ao,c={},h=e.maxTextureSize,u={[Vi]:we,[we]:Vi,[ge]:ge},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:ub,fragmentShader:db}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ve;d.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jn;let m=this.type;this.render=function(S,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===cu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jn);let C=s.getRenderTarget(),T=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=S.length;L<z;L++){let X=S[L],H=X.shadow;if(H===void 0){zt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let et=H.getFrameExtents();n.multiply(et),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,H.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=U,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vs){if(X.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new si(n.x,n.y,{format:Pn,type:mi,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new on(n.x,n.y,pi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=an,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=qe,H.map.depthTexture.magFilter=qe}else X.isPointLight?(H.map=new aa(n.x),H.map.depthTexture=new wr(n.x,Li)):(H.map=new si(n.x,n.y),H.map.depthTexture=new on(n.x,n.y,Li)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=an,this.type===Jn?(H.map.depthTexture.compareFunction=U?Lc:Dc,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=qe,H.map.depthTexture.magFilter=qe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let F=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,w);let G=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let it=0;it<F;it++){let _t=H.getCamera(it);if(X.isPointLight){let K=H.camera,at=H.matrix,St=X.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),sa.setFromMatrixPosition(X.matrixWorld),K.position.copy(sa),Wc.copy(K.position),Wc.add(fb[it]),K.up.copy(pb[it]),K.lookAt(Wc),K.updateMatrixWorld(),at.makeTranslation(-sa.x,-sa.y,-sa.z),vd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(vd,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,it),s.clear();else{it===0&&(s.setRenderTarget(H.map),s.clear());let K=H.getViewport(it);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=H.getFrustum(it),b(_,w,_t,X,G,this.type)}H.isPointLightShadow!==!0&&this.type===Vs&&v(H,w),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,T,I)};function v(S,_){let w=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new si(n.x,n.y,{format:Pn,type:mi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,p,x,null)}function y(S,_,w,C){let T=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=T.uuid,B=_.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let z=L[B];z===void 0&&(z=T.clone(),L[B]=z,_.addEventListener("dispose",M)),T=z}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Vs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=s.properties.get(T);D.light=w}return T}function b(S,_,w,C,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Vs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=t.update(S),z=S.material;if(Array.isArray(z)){let X=L.groups;for(let H=0,et=X.length;H<et;H++){let U=X[H],F=z[U.materialIndex];if(F&&F.visible){let G=y(S,F,C,I);S.onBeforeShadow(s,S,_,w,L,G,U),s.renderBufferDirect(w,null,L,G,S,U),S.onAfterShadow(s,S,_,w,L,G,U)}}}else if(z.visible){let X=y(S,z,C,I);S.onBeforeShadow(s,S,_,w,L,X,null),s.renderBufferDirect(w,null,L,X,S,null),S.onAfterShadow(s,S,_,w,L,X,null)}}let B=S.children;for(let L=0,z=B.length;L<z;L++)b(B[L],_,w,C,T,I)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let C=c[w],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function gb(s,t){function e(){let N=!1,$=new le,Y=null,ft=new le(0,0,0,0);return{setMask:function(ot){Y!==ot&&!N&&(s.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){N=ot},setClear:function(ot,ht,Ut,Yt,rt){rt===!0&&(ot*=Yt,ht*=Yt,Ut*=Yt),$.set(ot,ht,Ut,Yt),ft.equals($)===!1&&(s.clearColor(ot,ht,Ut,Yt),ft.copy($))},reset:function(){N=!1,Y=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,Y=null,ft=null,ot=null;return{setReversed:function(ht){if($!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=ht;let Yt=ot;ot=null,this.setClear(Yt)}},getReversed:function(){return $},setTest:function(ht){ht?mt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!N&&(s.depthMask(ht),Y=ht)},setFunc:function(ht){if($&&(ht=Vu[ht]),ft!==ht){switch(ht){case za:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ht}},setLocked:function(ht){N=ht},setClear:function(ht){ot!==ht&&(ot=ht,$&&(ht=1-ht),s.clearDepth(ht))},reset:function(){N=!1,Y=null,ft=null,ot=null,$=!1}}}function n(){let N=!1,$=null,Y=null,ft=null,ot=null,ht=null,Ut=null,Yt=null,rt=null;return{setTest:function(Ot){N||(Ot?mt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Ot){$!==Ot&&!N&&(s.stencilMask(Ot),$=Ot)},setFunc:function(Ot,Kt,yt){(Y!==Ot||ft!==Kt||ot!==yt)&&(s.stencilFunc(Ot,Kt,yt),Y=Ot,ft=Kt,ot=yt)},setOp:function(Ot,Kt,yt){(ht!==Ot||Ut!==Kt||Yt!==yt)&&(s.stencilOp(Ot,Kt,yt),ht=Ot,Ut=Kt,Yt=yt)},setLocked:function(Ot){N=Ot},setClear:function(Ot){rt!==Ot&&(s.clearStencil(Ot),rt=Ot)},reset:function(){N=!1,$=null,Y=null,ft=null,ot=null,ht=null,Ut=null,Yt=null,rt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,y=null,b=null,M=null,S=null,_=null,w=new Lt(0,0,0),C=0,T=!1,I=null,D=null,B=null,L=null,z=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=et>=1):U.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=et>=2);let F=null,G={},it=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),K=new le().fromArray(it),at=new le().fromArray(_t);function St(N,$,Y,ft){let ot=new Uint8Array(4),ht=s.createTexture();s.bindTexture(N,ht),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<Y;Ut++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D($+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ht}let Pt={};Pt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(ws),Et(!1),vt(pc),mt(s.CULL_FACE),ut(Zn);function mt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function pe(N,$){return f[N]!==$?(s.bindFramebuffer(N,$),f[N]=$,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=$),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=$),!0):!1}function kt(N,$){let Y=d,ft=!1;if(N){Y=p.get($),Y===void 0&&(Y=[],p.set($,Y));let ot=N.textures;if(Y.length!==ot.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ut=ot.length;ht<Ut;ht++)Y[ht]=s.COLOR_ATTACHMENT0+ht;Y.length=ot.length,ft=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ft=!0);ft&&s.drawBuffers(Y)}function Xt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let ie={[$n]:s.FUNC_ADD,[hu]:s.FUNC_SUBTRACT,[uu]:s.FUNC_REVERSE_SUBTRACT};ie[du]=s.MIN,ie[fu]=s.MAX;let tt={[pu]:s.ZERO,[Kr]:s.ONE,[mu]:s.SRC_COLOR,[xc]:s.SRC_ALPHA,[yu]:s.SRC_ALPHA_SATURATE,[vu]:s.DST_COLOR,[xu]:s.DST_ALPHA,[gu]:s.ONE_MINUS_SRC_COLOR,[Ws]:s.ONE_MINUS_SRC_ALPHA,[_u]:s.ONE_MINUS_DST_COLOR,[bu]:s.ONE_MINUS_DST_ALPHA,[Mu]:s.CONSTANT_COLOR,[wu]:s.ONE_MINUS_CONSTANT_COLOR,[Su]:s.CONSTANT_ALPHA,[Eu]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(N,$,Y,ft,ot,ht,Ut,Yt,rt,Ot){if(N===Zn){g===!0&&(Nt(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),N!==xo){if(N!==m||Ot!==T){if((v!==$n||M!==$n)&&(s.blendEquation(s.FUNC_ADD),v=$n,M=$n),Ot)switch(N){case Cn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}y=null,b=null,S=null,_=null,w.set(0,0,0),C=0,m=N,T=Ot}return}ot=ot||$,ht=ht||Y,Ut=Ut||ft,($!==v||ot!==M)&&(s.blendEquationSeparate(ie[$],ie[ot]),v=$,M=ot),(Y!==y||ft!==b||ht!==S||Ut!==_)&&(s.blendFuncSeparate(tt[Y],tt[ft],tt[ht],tt[Ut]),y=Y,b=ft,S=ht,_=Ut),(Yt.equals(w)===!1||rt!==C)&&(s.blendColor(Yt.r,Yt.g,Yt.b,rt),w.copy(Yt),C=rt),m=N,T=!1}function lt(N,$){N.side===ge?Nt(s.CULL_FACE):mt(s.CULL_FACE);let Y=N.side===we;$&&(Y=!Y),Et(Y),N.blending===Cn&&N.transparent===!1?ut(Zn):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function vt(N){N!==ou?(mt(s.CULL_FACE),N!==D&&(N===pc?s.cullFace(s.BACK):N===lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),D=N}function jt(N){N!==B&&(H&&s.lineWidth(N),B=N)}function Ft(N,$,Y){N?(mt(s.POLYGON_OFFSET_FILL),(L!==$||z!==Y)&&(L=$,z=Y,a.getReversed()&&($=-$,Y=-Y),s.polygonOffset($,Y))):Nt(s.POLYGON_OFFSET_FILL)}function ne(N){N?mt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function se(N){N===void 0&&(N=s.TEXTURE0+X-1),F!==N&&(s.activeTexture(N),F=N)}function ue(N,$,Y){Y===void 0&&(F===null?Y=s.TEXTURE0+X-1:Y=F);let ft=G[Y];ft===void 0&&(ft={type:void 0,texture:void 0},G[Y]=ft),(ft.type!==N||ft.texture!==$)&&(F!==Y&&(s.activeTexture(Y),F=Y),s.bindTexture(N,$||Pt[N]),ft.type=N,ft.texture=$)}function O(){let N=G[F];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function xe(){try{s.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function gt(){try{s.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Vt(){try{s.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function P(){try{s.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function E(){try{s.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function W(){try{s.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function st(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function Q(N,$){u[N]!==$&&(s.pixelStorei(N,$),u[N]=$)}function ct(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function xt(N){at.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function J(N,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let ft=Y.get(N);ft===void 0&&(ft=s.getUniformBlockIndex($,N.name),s.uniformBlockBinding($,ft,ft),Y.set(N,ft))}function Z(N,$,Y){let ot=c.get($).get(N);l[ot]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,G={},f={},l={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,y=null,b=null,M=null,S=null,_=null,w=new Lt(0,0,0),C=0,T=!1,I=null,D=null,B=null,L=null,z=null,K.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:pe,drawBuffers:kt,useProgram:Xt,setBlending:ut,setMaterial:lt,setFlipSided:Et,setCullFace:vt,setLineWidth:jt,setPolygonOffset:Ft,setScissorTest:ne,activeTexture:se,bindTexture:ue,unbindTexture:O,compressedTexImage2D:Le,compressedTexImage3D:te,texImage2D:E,texImage3D:W,pixelStorei:Q,getParameter:st,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Vt,texStorage3D:P,texSubImage2D:xe,texSubImage3D:gt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Bt,scissor:ct,viewport:xt,reset:dt}}function xb(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(P=>d.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):Ts("canvas")}function v(P,E,W){let st=1,Q=Vt(P);if((Q.width>W||Q.height>W)&&(st=W/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(st*Q.width),xt=Math.floor(st*Q.height);f===void 0&&(f=m(ct,xt));let J=E?m(ct,xt):f;return J.width=ct,J.height=xt,J.getContext("2d").drawImage(P,0,0,ct,xt),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+xt+")."),J}else return"data"in P&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function y(P){return P.generateMipmaps}function b(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,E,W,st,Q,ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),W===s.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),E===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),W===s.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(W===s.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),W===s.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let Z=ct?gr:oe.getTransfer(Q);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Z===fe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),W===s.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,E){let W;return P?E===null||E===Li||E===ts?W=s.DEPTH24_STENCIL8:E===pi?W=s.DEPTH32F_STENCIL8:E===Xs&&(W=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===ts?W=s.DEPTH_COMPONENT24:E===pi?W=s.DEPTH_COMPONENT32F:E===Xs&&(W=s.DEPTH_COMPONENT16),W}function w(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==Ue?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);i.get(P).__ref=E,d.add(E),x.register(P,E,E)}function T(P){let E=i.get(P).__ref;E!==void 0&&(d.delete(E),x.unregister(E))}function I(P){B(P.target)}function D(P){L(P.target)}function B(P){P.removeEventListener("dispose",I),T(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",D),T(P),et(P)}function z(){for(let P of d){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):B(E))}d.clear(),u.clear()}function X(P){let E=i.get(P);if(E.__webglInit===void 0)return;let W=P.source,st=p.get(W);if(st){let Q=st[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(P),Object.keys(st).length===0&&p.delete(W)}i.remove(P)}function H(P){let E=i.get(P);s.deleteTexture(E.__webglTexture);let W=P.source,st=p.get(W);delete st[E.__cacheKey],a.memory.textures--}function et(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&B(W),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ct=0;ct<E.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(E.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=P.textures;for(let Q=0,ct=st.length;Q<ct;Q++){let xt=i.get(st[Q]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(st[Q])}i.remove(P)}let U=0;function F(){U=0}function G(){return U}function it(P){U=P}function _t(){let P=U;return P>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),U+=1,P}function K(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function at(P,E){let W=i.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let st=P.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function St(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function Pt(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,E);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function mt(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){Et(W,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let Nt={[Ai]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Ss]:s.MIRRORED_REPEAT},pe={[qe]:s.NEAREST,[Cu]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[_o]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},kt={[Fu]:s.NEVER,[Fc]:s.ALWAYS,[Nu]:s.LESS,[Dc]:s.LEQUAL,[Uu]:s.EQUAL,[Lc]:s.GEQUAL,[ku]:s.GREATER,[Ou]:s.NOTEQUAL};function Xt(P,E){if(E.type===pi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ue||E.magFilter===_o||E.magFilter===Jr||E.magFilter===Di||E.minFilter===Ue||E.minFilter===_o||E.minFilter===Jr||E.minFilter===Di)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Nt[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Nt[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Nt[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,pe[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Jr&&E.minFilter!==Di||E.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ie(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),C(E));let st=E.source,Q=p.get(st);Q===void 0&&(Q={},p.set(st,Q));let ct=K(E);if(ct!==P.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[ct].usedTimes++;let xt=Q[P.__cacheKey];xt!==void 0&&(Q[P.__cacheKey].usedTimes--,xt.usedTimes===0&&H(E)),P.__cacheKey=ct,P.__webglTexture=Q[ct].texture}return W}function tt(P,E,W){return Math.floor(Math.floor(P/W)/E)}function ut(P,E,W,st){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,W,st,E.data);else{ct.sort((N,$)=>N.start-$.start);let xt=0;for(let N=1;N<ct.length;N++){let $=ct[xt],Y=ct[N],ft=$.start+$.count,ot=tt(Y.start,E.width,4),ht=tt($.start,E.width,4);Y.start<=ft+1&&ot===ht&&tt(Y.start+Y.count-1,E.width,4)===ot?$.count=Math.max($.count,Y.start+Y.count-$.start):(++xt,ct[xt]=Y)}ct.length=xt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let N=0,$=ct.length;N<$;N++){let Y=ct[N],ft=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),ht=ft%E.width,Ut=Math.floor(ft/E.width),Yt=ot,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,ht,Ut,Yt,rt,W,st,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function lt(P,E,W){let st=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=s.TEXTURE_3D);let Q=ie(P,E),ct=E.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+W);let xt=i.get(ct);if(ct.version!==xt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),Ot=E.colorSpace===un?null:oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===un||rt===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=v(E.image,!1,n.maxTextureSize);Z=Bt(E,Z);let dt=r.convert(E.format,E.colorSpace),N=r.convert(E.type),$=S(E.internalFormat,dt,N,E.normalized,E.colorSpace,E.isVideoTexture);Xt(st,E);let Y,ft=E.mipmaps,ot=E.isVideoTexture!==!0,ht=xt.__version===void 0||Q===!0,Ut=ct.dataReady,Yt=w(E,Z);if(E.isDepthTexture)$=_(E.format===hn,E.type),ht&&(ot?e.texStorage2D(s.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,dt,N,null));else if(E.isDataTexture)if(ft.length>0){ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Yt,$,ft[0].width,ft[0].height);for(let rt=0,Ot=ft.length;rt<Ot;rt++)Y=ft[rt],ot?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,N,Y.data):e.texImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,dt,N,Y.data);E.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(s.TEXTURE_2D,Yt,$,Z.width,Z.height),Ut&&ut(E,Z,dt,N)):e.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,dt,N,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,$,ft[0].width,ft[0].height,Z.depth);for(let rt=0,Ot=ft.length;rt<Ot;rt++)if(Y=ft[rt],E.format!==ci)if(dt!==null)if(ot){if(Ut)if(E.layerUpdates.size>0){let Kt=Gc(Y.width,Y.height,E.format,E.type);for(let yt of E.layerUpdates){let me=Y.data.subarray(yt*Kt/Y.data.BYTES_PER_ELEMENT,(yt+1)*Kt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,yt,Y.width,Y.height,1,dt,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Z.depth,dt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,$,Y.width,Y.height,Z.depth,0,Y.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Z.depth,dt,N,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,$,Y.width,Y.height,Z.depth,0,dt,N,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Yt,$,ft[0].width,ft[0].height);for(let rt=0,Ot=ft.length;rt<Ot;rt++)Y=ft[rt],E.format!==ci?dt!==null?ot?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,Y.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,N,Y.data):e.texImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,dt,N,Y.data)}else if(E.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,$,Z.width,Z.height,Z.depth),Ut)if(E.layerUpdates.size>0){let rt=Gc(Z.width,Z.height,E.format,E.type);for(let Ot of E.layerUpdates){let Kt=Z.data.subarray(Ot*rt/Z.data.BYTES_PER_ELEMENT,(Ot+1)*rt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ot,Z.width,Z.height,1,dt,N,Kt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,dt,N,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,dt,N,Z.data);else if(E.isData3DTexture)ot?(ht&&e.texStorage3D(s.TEXTURE_3D,Yt,$,Z.width,Z.height,Z.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,dt,N,Z.data)):e.texImage3D(s.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,dt,N,Z.data);else if(E.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(s.TEXTURE_2D,Yt,$,Z.width,Z.height);else{let rt=Z.width,Ot=Z.height;for(let Kt=0;Kt<Yt;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,$,rt,Ot,0,dt,N,null),rt>>=1,Ot>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Z.parentNode!==rt){rt.appendChild(Z),u.add(E),rt.onpaint=Ot=>{let Kt=Ot.changedElements;for(let yt of u)Kt.includes(yt.image)&&(yt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Kt=s.RGBA,yt=s.RGBA,me=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Kt,yt,me,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ht){let rt=Vt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Yt,$,rt.width,rt.height)}for(let rt=0,Ot=ft.length;rt<Ot;rt++)Y=ft[rt],ot?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,dt,N,Y):e.texImage2D(s.TEXTURE_2D,rt,$,dt,N,Y);E.generateMipmaps=!1}else if(ot){if(ht){let rt=Vt(Z);e.texStorage2D(s.TEXTURE_2D,Yt,$,rt.width,rt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,N,Z)}else e.texImage2D(s.TEXTURE_2D,0,$,dt,N,Z);y(E)&&E.mipmapsAutoUpdate===!0&&b(st),xt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,W){if(E.image.length!==6)return;let st=ie(P,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let ct=i.get(Q);if(Q.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+W);let xt=oe.getPrimaries(oe.workingColorSpace),J=E.colorSpace===un?null:oe.getPrimaries(E.colorSpace),Z=E.colorSpace===un||xt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,$=[];for(let yt=0;yt<6;yt++)!dt&&!N?$[yt]=v(E.image[yt],!0,n.maxCubemapSize):$[yt]=N?E.image[yt].image:E.image[yt],$[yt]=Bt(E,$[yt]);let Y=$[0],ft=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),ht=S(E.internalFormat,ft,ot,E.normalized,E.colorSpace),Ut=E.isVideoTexture!==!0,Yt=ct.__version===void 0||st===!0,rt=Q.dataReady,Ot=w(E,Y);Xt(s.TEXTURE_CUBE_MAP,E);let Kt;if(E.isDepthTexture){if(ht=_(E.format===hn,E.type),Yt)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,Y.width,Y.height,0,ft,ot,null)}else if(dt){Ut&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ht,Y.width,Y.height);for(let yt=0;yt<6;yt++){Kt=$[yt].mipmaps;for(let me=0;me<Kt.length;me++){let Ge=Kt[me];E.format!==ci?ft!==null?Ut?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,Ge.width,Ge.height,ft,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,ht,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,Ge.width,Ge.height,ft,ot,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,ht,Ge.width,Ge.height,0,ft,ot,Ge.data)}}}else{if(Kt=E.mipmaps,Ut&&Yt){Kt.length>0&&Ot++;let yt=Vt($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ht,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(N){Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$[yt].width,$[yt].height,ft,ot,$[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,$[yt].width,$[yt].height,0,ft,ot,$[yt].data);for(let me=0;me<Kt.length;me++){let pn=Kt[me].image[yt].image;Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,pn.width,pn.height,ft,ot,pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,ht,pn.width,pn.height,0,ft,ot,pn.data)}}else{Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft,ot,$[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,ft,ot,$[yt]);for(let me=0;me<Kt.length;me++){let Ge=Kt[me];Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,ft,ot,Ge.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,ht,ft,ot,Ge.image[yt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function vt(P,E,W,st,Q,ct){let xt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Z=S(W.internalFormat,xt,J,W.normalized,W.colorSpace),dt=i.get(E),N=i.get(W);if(N.__renderTarget=E,!dt.__hasExternalTextures){let $=Math.max(1,E.width>>ct),Y=Math.max(1,E.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,Z,$,Y,E.depth,0,xt,J,null):e.texImage2D(Q,ct,Z,$,Y,0,xt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),gt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,N.__webglTexture,0,xe(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,N.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(P,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,Q=st&&st.isDepthTexture?st.type:null,ct=_(E.stencilBuffer,Q),xt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(E),ct,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(E),ct,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ct,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{let st=E.textures;for(let Q=0;Q<st.length;Q++){let ct=st[Q],xt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),Z=S(ct.internalFormat,xt,J,ct.normalized,ct.colorSpace);gt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(E),Z,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(E),Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(P,E,W){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let ct=st?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||ct.width!==E.width||ct.height!==E.height)&&(ct.width=E.width,ct.height=E.height,E.depthTexture.needsUpdate=!0),st?mt(E.depthTexture,0):at(E.depthTexture,0);let xt=Q.__webglTexture,J=xe(E),Z=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,dt=E.depthTexture.format===hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===an)gt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Z,xt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Z,xt,0);else if(E.depthTexture.format===hn)gt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Z,xt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Z,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(P){let E=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Ft(E.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],P,0):Ft(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=s.createRenderbuffer(),jt(E.__webglDepthbuffer[st],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),jt(E.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(P,E,W){let st=i.get(P);E!==void 0&&vt(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ne(P)}function ue(P){let E=P.texture,W=i.get(P),st=i.get(E);P.addEventListener("dispose",D),C(P);let Q=P.textures,ct=P.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=E.version,a.memory.textures++),ct){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Z=0;Z<E.mipmaps.length;Z++)W.__webglFramebuffer[J][Z]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(xt)for(let J=0,Z=Q.length;J<Z;J++){let dt=i.get(Q[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let Z=Q[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let dt=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),$=S(Z.internalFormat,dt,N,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),Y=xe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,$,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),jt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)vt(W.__webglFramebuffer[J][Z],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else vt(W.__webglFramebuffer[J],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,Z=Q.length;J<Z;J++){let dt=Q[J],N=i.get(dt),$=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,N.__webglTexture),Xt($,dt),vt(W.__webglFramebuffer,P,dt,s.COLOR_ATTACHMENT0+J,$,0),y(dt)&&b($)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Xt(J,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)vt(W.__webglFramebuffer[Z],P,E,s.COLOR_ATTACHMENT0,J,Z);else vt(W.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,J,0);y(E)?b(J):E.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ne(P)}function O(P){let E=P.textures;for(let W=0,st=E.length;W<st;W++){let Q=E[W];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ct=M(P),xt=i.get(Q).__webglTexture;e.bindTexture(ct,xt),b(ct),e.unbindTexture()}}}let Le=[];function te(P){if(P.samples>0){if(gt(P)===!1){let E=P.textures,W=P.width,st=P.height,Q=s.COLOR_BUFFER_BIT,ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(P),J=E.length>1;if(J)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let N=i.get(E[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,Q,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Le.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let N=i.get(E[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function xe(P){return Math.min(n.maxSamples,P.samples)}function gt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Bt(P,E){let W=P.colorSpace,st=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==mr&&W!==un&&(oe.getTransfer(W)===fe?(st!==ci||Q!==ei)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",W)),E}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=se,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt,this.dispose=z}function bb(s,t){function e(i,n=un){let r,a=oe.getTransfer(n);if(i===ei)return s.UNSIGNED_BYTE;if(i===Mo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Cc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return s.BYTE;if(i===Ac)return s.SHORT;if(i===Xs)return s.UNSIGNED_SHORT;if(i===yo)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===mi)return s.HALF_FLOAT;if(i===Pc)return s.ALPHA;if(i===Ic)return s.RGB;if(i===ci)return s.RGBA;if(i===an)return s.DEPTH_COMPONENT;if(i===hn)return s.DEPTH_STENCIL;if(i===So)return s.RED;if(i===Eo)return s.RED_INTEGER;if(i===Pn)return s.RG;if(i===To)return s.RG_INTEGER;if(i===Ao)return s.RGBA_INTEGER;if(i===Zr||i===$r||i===Qr||i===ta)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Do||i===Lo||i===Fo||i===No||i===Uo||i===ea||i===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Do||i===Lo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===No)return r.COMPRESSED_R11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===jo||i===Ko||i===Yo||i===Jo||i===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Qo||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===il||i===ia||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ae({vertexShader:vb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Ri{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new Zc,m={},v=e.getContextAttributes(),y=null,b=null,M=[],S=[],_=new nt,w=null,C=null,T=new Ze;T.viewport=new le;let I=new Ze;I.viewport=new le;let D=[T,I],B=new po,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=M[K];return at===void 0&&(at=new Cs,M[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=M[K];return at===void 0&&(at=new Cs,M[K]=at),at.getGripSpace()},this.getHand=function(K){let at=M[K];return at===void 0&&(at=new Cs,M[K]=at),at.getHandSpace()};function X(K){let at=S.indexOf(K.inputSource);if(at===-1)return;let St=M[at];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",et);for(let K=0;K<M.length;K++){let at=S[K];at!==null&&(S[K]=null,M[K].disconnect(at))}L=null,z=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(y),p=null,f=null,u=null,n=null,b=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",H),n.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?hn:an,Pt=v.stencil?ts:Li);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new si(f.textureWidth,f.textureHeight,{format:ci,type:ei,depthTexture:new on(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new si(p.framebufferWidth,p.framebufferHeight,{format:ci,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(K){for(let at=0;at<K.removed.length;at++){let St=K.removed[at],Pt=S.indexOf(St);Pt>=0&&(S[Pt]=null,M[Pt].disconnect(St))}for(let at=0;at<K.added.length;at++){let St=K.added[at],Pt=S.indexOf(St);if(Pt===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=S.length){S.push(St),Pt=Nt;break}else if(S[Nt]===null){S[Nt]=St,Pt=Nt;break}if(Pt===-1)break}let mt=M[Pt];mt&&mt.connect(St)}}function U(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let at=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(St=g.depthFar)),B.near=I.near=T.near=at,B.far=I.far=T.far=St,(L!==B.near||z!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,z=B.far),B.layers.mask=K.layers.mask|6,T.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let Pt=K.parent,mt=B.cameras;U(B,Pt);for(let Nt=0;Nt<mt.length;Nt++)U(mt[Nt],Pt);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),F(K,B,Pt)};function F(K,at,St){St===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ka*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(K){return m[K]};let G=null;function it(K,at){if(h=at.getViewerPose(c||a),d=at,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Pt=!1;St.length!==B.cameras.length&&(B.cameras.length=0,Pt=!0);for(let kt=0;kt<St.length;kt++){let Xt=St[kt],ie=null;if(p!==null)ie=p.getViewport(Xt);else{let ut=u.getViewSubImage(f,Xt);ie=ut.viewport,kt===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let tt=D[kt];tt===void 0&&(tt=new Ze,tt.layers.enable(kt),tt.viewport=new le,D[kt]=tt),tt.matrix.fromArray(Xt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Xt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ie.x,ie.y,ie.width,ie.height),kt===0&&(B.matrix.copy(tt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pt===!0&&B.cameras.push(tt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let kt=u.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,n.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<St.length;kt++){let Xt=St[kt].camera;if(Xt){let ie=m[Xt];ie||(ie=new Sr,m[Xt]=ie);let tt=u.getCameraImage(Xt);ie.sourceTexture=tt}}}}for(let St=0;St<M.length;St++){let Pt=S[St],mt=M[St];Pt!==null&&mt!==void 0&&mt.update(Pt,at,c||a)}G&&G(K,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),d=null}let _t=new _d;_t.setAnimationLoop(it),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},yb=new Dt,Pd=new Ht;Pd.set(-1,0,0,0,1,0,0,0,1);function Mb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===we&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===we&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===we&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wb(s,t,e,i){let n={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,n[v.id])}function o(v,y){let b=n[v.id];b===void 0&&(d(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=s.createBuffer(),b=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=n[v.id],b=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,_=b.length;S<_;S++){let w=b[S];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],S,C,M);else h(w,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,M){if(f(v,y,b,M)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let T=_[C],I=x(T,!0);u(T,v.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function f(v,y,b,M){let S=v.value,_=y+"_"+b;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);let w=M[_],C=!1;for(let T=0;T<S.length;T++)p(S[T],w,T)===!0&&(C=!0);return C}return p(S,M,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let M=y[b];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function d(v){let y=v.uniforms,b=0,M=16;for(let _=0,w=y.length;_<w;_++){let C=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,I=C.length;T<I;T++){let D=C[T],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(y[_])||Array.isArray(D.value),z=b;for(let H=0,et=B.length;H<et;H++){let U=B[H],F=x(U,L),G=b%M,it=G%F.boundary,_t=G+it;b+=it,_t!==0&&M-_t<F.storage&&(b+=M-_t),H===0&&(z=b),b+=F.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((b-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let S=b%M;return S>0&&(b+=M-S),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let y=v.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Eb(){return qi===null&&(qi=new Hi(Sb,16,16,Pn,mi),qi.name="DFG_LUT",qi.minFilter=Ue,qi.magFilter=Ue,qi.wrapS=Oi,qi.wrapT=Oi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ul=class{constructor(t={}){let{canvas:e=zu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=p,g=new Set([Ao,To,Eo]),m=new Set([ei,Li,Xs,ts,Mo,wo]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,S=null,_=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,D=null,B=null,L=null,z=null;this._outputColorSpace=Me;let X=0,H=0,et=null,U=-1,F=null,G=new le,it=new le,_t=null,K=new Lt(0),at=0,St=e.width,Pt=e.height,mt=1,Nt=null,pe=null,kt=new le(0,0,St,Pt),Xt=new le(0,0,St,Pt),ie=!1,tt=new Sn,ut=new $a,lt=!1,Et=!1,vt=new Dt,jt=new R,Ft=new le,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return et===null?mt:1}let O=i;function Le(A,k){return e.getContext(A,k)}let te,xe,gt,Re,Bt,Vt,P,E,W,st,Q,ct,xt,J,Z,dt,N,$,Y,ft,ot,ht,Ut;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let k="webgl2";if(O=Le(k,A),O===null)throw Le(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(A){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+A.message),A}function Yt(){te=new Ug(O),te.init(),ot=new bb(O,te),xe=new Eg(O,te,t,ot),gt=new gb(O,te),xe.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),B=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),Re=new Bg(O),Bt=new ib,Vt=new xb(O,te,gt,Bt,xe,ot,Re),P=new Ng(T),E=new Hp(O),ht=new wg(O,E),W=new kg(O,E,Re,ht),st=new Hg(O,W,E,ht,Re),$=new zg(O,xe,Vt),Z=new Tg(Bt),Q=new eb(T,P,te,xe,ht,Z),ct=new Mb(T,Bt),xt=new sb,J=new hb(te),N=new Mg(T,P,gt,st,d,l),dt=new mb(T,st,xe),Ut=new wb(O,Re,xe,gt),Y=new Sg(O,te,Re),ft=new Og(O,te,Re),Re.programs=Q.programs,T.capabilities=xe,T.extensions=te,T.properties=Bt,T.renderLists=xt,T.shadowMap=dt,T.state=gt,T.info=Re}x!==ei&&(C=new Vg(x,e.width,e.height,o,n,r));let rt=new $c(T,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A!==void 0&&(mt=A,this.setSize(St,Pt,!1))},this.getSize=function(A){return A.set(St,Pt)},this.setSize=function(A,k,j=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=A,Pt=k,e.width=Math.floor(A*mt),e.height=Math.floor(k*mt),j===!0&&(e.style.width=A+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(St*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(A,k,j){St=A,Pt=k,mt=j,e.width=Math.floor(A*j),e.height=Math.floor(k*j),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(x===ei){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,k,j,V){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,k,j,V),gt.viewport(G.copy(kt).multiplyScalar(ue()).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,k,j,V){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,k,j,V),gt.scissor(it.copy(Xt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){gt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Nt=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,j=!0){let V=0;if(A){let q=!1;if(et!==null){let bt=et.texture.format;q=g.has(bt)}if(q){let bt=et.texture.type,At=m.has(bt),pt=N.getClearColor(),wt=N.getClearAlpha(),It=pt.r,Wt=pt.g,re=pt.b;At?(v[0]=It,v[1]=Wt,v[2]=re,v[3]=wt,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=It,y[1]=Wt,y[2]=re,y[3]=wt,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}k&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),N.dispose(),xt.dispose(),J.dispose(),Vt.dispose(),Bt.dispose(),P.dispose(),st.dispose(),W.dispose(),ht.dispose(),Ut.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",fh),rt.removeEventListener("sessionend",ph),Ln.stop()};function Ot(A){A.preventDefault(),Uc("WebGLRenderer: Context Lost."),I=!0}function Kt(){Uc("WebGLRenderer: Context Restored."),I=!1;let A=Re.autoReset,k=dt.enabled,j=dt.autoUpdate,V=dt.needsUpdate,q=dt.type;Yt(),Re.autoReset=A,dt.enabled=k,dt.autoUpdate=j,dt.needsUpdate=V,dt.type=q}function yt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let k=A.target;k.removeEventListener("dispose",me),Ge(k)}function Ge(A){pn(A),Bt.remove(A)}function pn(A){let k=Bt.get(A).programs;k!==void 0&&(k.forEach(function(j){Q.releaseProgram(j)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,j,V,q,bt){k===null&&(k=ne);let At=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=pf(A,k,j,V,q);gt.setMaterial(V,At);let wt=j.index,It=1;if(V.wireframe===!0){if(wt=W.getWireframeAttribute(j),wt===void 0)return;It=2}let Wt=j.drawRange,re=j.attributes.position,Rt=Wt.start*It,ae=(Wt.start+Wt.count)*It;bt!==null&&(Rt=Math.max(Rt,bt.start*It),ae=Math.min(ae,(bt.start+bt.count)*It)),wt!==null?(Rt=Math.max(Rt,0),ae=Math.min(ae,wt.count)):re!=null&&(Rt=Math.max(Rt,0),ae=Math.min(ae,re.count));let Fe=ae-Rt;if(Fe<0||Fe===1/0)return;ht.setup(q,V,pt,j,wt);let _e,be=Y;if(wt!==null&&(_e=E.get(wt),be=ft,be.setIndex(_e)),q.isMesh)V.wireframe===!0?(gt.setLineWidth(V.wireframeLinewidth*ue()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(q.isLine){let je=V.linewidth;je===void 0&&(je=1),gt.setLineWidth(je*ue()),q.isLineSegments?be.setMode(O.LINES):q.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else q.isPoints?be.setMode(O.POINTS):q.isSprite&&be.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(te.get("WEBGL_multi_draw"))be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let je=q._multiDrawStarts,Ct=q._multiDrawCounts,ni=q._multiDrawCount,de=wt?E.get(wt).bytesPerElement:1,Fn=Bt.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<ni;Ke++)Fn.setValue(O,"_gl_DrawID",Ke),be.render(je[Ke]/de,Ct[Ke])}else if(q.isInstancedMesh)be.renderInstances(Rt,Fe,q.count);else if(j.isInstancedBufferGeometry){let je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,je);be.renderInstances(Rt,Fe,Ct)}else be.render(Rt,Fe)};function dh(A,k,j,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),lt===!0&&Z.setState(A,j,!1),A.transparent===!0&&A.side===ge&&A.forceSinglePass===!1?(A.side=we,A.needsUpdate=!0,tr(A,k,V),A.side=Vi,A.needsUpdate=!0,tr(A,k,V),A.side=ge):tr(A,k,V)}this.compile=function(A,k,j=null){j===null&&(j=A),D!==null&&D.renderStart(A,k,j),S=J.get(j),S.init(k),w.push(S),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,lt=Z.init(this.clippingPlanes,Et),lt===!0&&Z.setGlobalState(this.clippingPlanes,k),D!==null&&dt.render(S.state.shadowsArray,j,k);let V=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let At=0;At<bt.length;At++){let pt=bt[At];dh(pt,j,k,q),V.add(pt)}else dh(bt,j,k,q),V.add(bt)}),S=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,k,j=null){let V=this.compile(A,k,j);return new Promise(q=>{function bt(){if(V.forEach(function(At){let wt=Bt.get(At).currentProgram;(wt===void 0||wt.isReady())&&V.delete(At)}),V.size===0){q(A);return}setTimeout(bt,10)}te.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Pl=null;function df(A){Pl&&Pl(A)}function fh(){Ln.stop()}function ph(){Ln.start()}let Ln=new _d;Ln.setAnimationLoop(df),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(A){Pl=A,rt.setAnimationLoop(A),A===null?Ln.stop():Ln.start()},rt.addEventListener("sessionstart",fh),rt.addEventListener("sessionend",ph),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,k);let j=rt.enabled===!0&&rt.isPresenting===!0,V=C!==null&&(et===null||j)&&C.begin(T,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,k,et),S=J.get(A,w.length),S.init(k),S.state.textureUnits=Vt.getTextureUnits(),w.push(S),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ut.setFromArrayCamera(k):tt.setFromProjectionMatrix(vt,vi,k.reversedDepth),Et=this.localClippingEnabled,lt=Z.init(this.clippingPlanes,Et),M=xt.get(A,_.length),M.init(),_.push(M),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=T.xr.getDepthSensingMesh();At!==null&&Il(At,k,-1/0,T.sortObjects)}Il(A,k,0,T.sortObjects),M.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&M.sort(Nt,pe),se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,se&&N.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Z.beginShadows();let q=S.state.shadowsArray;if(dt.render(q,A,k),lt===!0&&Z.endShadows(),(V&&C.hasRenderPass())===!1){let At=M.opaque,pt=M.transmissive;if(S.setupLights(),k.isArrayCamera){let wt=k.cameras;if(pt.length>0)for(let It=0,Wt=wt.length;It<Wt;It++){let re=wt[It];gh(At,pt,A,re)}se&&N.render(A);for(let It=0,Wt=wt.length;It<Wt;It++){let re=wt[It];mh(M,A,re,re.viewport)}}else pt.length>0&&gh(At,pt,A,k),se&&N.render(A),mh(M,A,k)}et!==null&&H===0&&(Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et)),V&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,k),ht.resetDefaultState(),U=-1,F=null,w.pop(),w.length>0?(S=w[w.length-1],Vt.setTextureUnits(S.state.textureUnits),lt===!0&&Z.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,D!==null&&D.renderEnd()};function Il(A,k,j,V){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let At=k.isArrayCamera?ut:tt;if(!A.frustumCulled||A.intersectsFrustum(At)){V&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let pt=st.update(A),wt=A.material;wt.visible&&M.push(A,pt,wt,j,Ft.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let At=k.isArrayCamera?ut:tt;if(!A.frustumCulled||A.intersectsFrustum(At)){let pt=st.update(A),wt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ft.copy(pt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let It=pt.groups;for(let Wt=0,re=It.length;Wt<re;Wt++){let Rt=It[Wt],ae=wt[Rt.materialIndex];ae&&ae.visible&&M.push(A,pt,ae,j,Ft.z,Rt,k)}}else wt.visible&&M.push(A,pt,wt,j,Ft.z,null,k)}}}let bt=A.children;for(let At=0,pt=bt.length;At<pt;At++)Il(bt[At],k,j,V)}function mh(A,k,j,V){let{opaque:q,transmissive:bt,transparent:At}=A;S.setupLightsView(j),lt===!0&&Z.setGlobalState(T.clippingPlanes,j),V&&gt.viewport(G.copy(V)),q.length>0&&da(q,k,j),bt.length>0&&da(bt,k,j),At.length>0&&da(At,k,j),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function gh(A,k,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Rt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new si(1,1,{generateMipmaps:!0,type:Rt?mi:ei,minFilter:Di,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let bt=S.state.transmissionRenderTarget[V.id],At=V.viewport||G;bt.setSize(At.z*T.transmissionResolutionScale,At.w*T.transmissionResolutionScale);let pt=T.getRenderTarget(),wt=T.getActiveCubeFace(),It=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(K),at=T.getClearAlpha(),at<1&&T.setClearColor(16777215,.5),T.clear(),se&&N.render(j);let Wt=T.toneMapping;T.toneMapping=Wi;let re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),lt===!0&&Z.setGlobalState(T.clippingPlanes,V),da(A,j,V),Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ae=0,Fe=k.length;ae<Fe;ae++){let _e=k[ae],{object:be,geometry:je,material:Ct,group:ni}=_e;if(Ct.side===ge&&be.layers.test(V.layers)){let de=Ct.side;Ct.side=we,Ct.needsUpdate=!0,xh(be,j,V,je,Ct,ni),Ct.side=de,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt))}T.setRenderTarget(pt,wt,It),T.setClearColor(K,at),re!==void 0&&(V.viewport=re),T.toneMapping=Wt}function da(A,k,j){let V=k.isScene===!0?k.overrideMaterial:null;for(let q=0,bt=A.length;q<bt;q++){let At=A[q],{object:pt,geometry:wt,group:It}=At,Wt=At.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),pt.layers.test(j.layers)&&xh(pt,k,j,wt,Wt,It)}}function xh(A,k,j,V,q,bt){D!==null&&q.isNodeMaterial&&D.setObject(A,q),A.onBeforeRender(T,k,j,V,q,bt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(T,k,j,V,A,bt),q.transparent===!0&&q.side===ge&&q.forceSinglePass===!1?(q.side=we,q.needsUpdate=!0,T.renderBufferDirect(j,k,V,q,A,bt),q.side=Vi,q.needsUpdate=!0,T.renderBufferDirect(j,k,V,q,A,bt),q.side=ge):T.renderBufferDirect(j,k,V,q,A,bt),A.onAfterRender(T,k,j,V,q,bt)}function bh(A){let k=0;for(let j of A)j.texture!==null&&k++;return k}function tr(A,k,j){k.isScene!==!0&&(k=ne);let V=Bt.get(A),q=S.state.lights,bt=S.state.shadowsArray,At=q.state.version,pt=Q.getParameters(A,q.state,bt,k,j,S.state.lightProbeGridArray),wt=Q.getProgramCacheKey(pt),It=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Wt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,Wt),V.envMapRotation=V.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",me),It=new Map,V.programs=It,V.programVariants=new Map);let re=It.get(wt);if(re!==void 0){if(V.currentProgram===re&&V.lightsStateVersion===At)return _h(A,pt),re}else pt.uniforms=Q.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,j,pt),A.onBeforeCompile(pt,T),re=Q.acquireProgram(pt,wt),It.set(wt,re),V.uniforms=pt.uniforms;let Rt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=Z.uniform),_h(A,pt),V.needsLights=gf(A),V.lightsStateVersion=At,V.needsLights&&(Rt.ambientLightColor.value=q.state.ambient,Rt.lightProbe.value=q.state.probe,Rt.sunLights.value=q.state.sun,Rt.sunLightShadows.value=q.state.sunShadow,Rt.directionalLights.value=q.state.directional,Rt.directionalLightShadows.value=q.state.directionalShadow,Rt.spotLights.value=q.state.spot,Rt.spotLightShadows.value=q.state.spotShadow,Rt.rectAreaLights.value=q.state.rectArea,Rt.ltc_1.value=q.state.rectAreaLTC1,Rt.ltc_2.value=q.state.rectAreaLTC2,Rt.pointLights.value=q.state.point,Rt.pointLightShadows.value=q.state.pointShadow,Rt.hemisphereLights.value=q.state.hemi,Rt.sunShadowMatrix.value=q.state.sunShadowMatrix,Rt.sunShadowCascade.value=q.state.sunShadowCascade,Rt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Rt.spotLightMatrix.value=q.state.spotLightMatrix,Rt.spotLightMap.value=q.state.spotLightMap,Rt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=bh(S.state.lightProbeGridArray),V.currentProgram=re,V.uniformsList=null,re}function ff(A,k,j,V,q){let bt=Bt.get(A),At=bt.currentProgram.id+","+V+","+q,pt=bt.programVariants.get(At);return pt===void 0?(pt=tr(A,k,j),bt.programVariants.set(At,pt)):(bt.currentProgram=pt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=q),pt}function vh(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Ks.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function _h(A,k){let j=Bt.get(A);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function pf(A,k,j,V,q){k.isScene!==!0&&(k=ne),Vt.resetTextureUnits();let bt=k.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,pt=et===null?T.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:oe.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=P.get(V.envMap||At,wt),Wt=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,re=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,Fe=!!j.morphAttributes.color,_e=Wi;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_e=T.toneMapping);let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,je=be!==void 0?be.length:0,Ct=Bt.get(V),ni=S.state.lights;if(lt===!0&&(Et===!0||A!==F)){let Ee=A===F&&V.id===U;Z.setState(V,A,Ee)}let de=!1,Fn=!1;V.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ni.state.version||q.isBatchedMesh&&Ct.batching===!1||!q.isBatchedMesh&&Ct.batching===!0||q.isBatchedMesh&&Ct.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ct.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ct.instancing===!1||!q.isInstancedMesh&&Ct.instancing===!0||q.isSkinnedMesh&&Ct.skinning===!1||!q.isSkinnedMesh&&Ct.skinning===!0||q.isInstancedMesh&&Ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ct.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ct.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ct.instancingMorph===!1&&q.morphTexture!==null||Ct.envMap!==It||V.fog===!0&&Ct.fog!==bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==re||Ct.morphTargets!==Rt||Ct.morphNormals!==ae||Ct.morphColors!==Fe||Ct.morphTargetsCount!==je||Ct.numLightProbeGrids!==bh(S.state.lightProbeGridArray)?de=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==_e)&&(Fn=!0):(de=!0,Ct.__version=V.version);let Ke=Ct.currentProgram;(de===!0||Fn===!0)&&(Ke=Fn===!0?ff(V,k,q,pt,_e):tr(V,k,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Ke,Ct));let fa=!1,mn=!1,Nn=!1,he=Ke.getUniforms(),Xe=Ct.uniforms;if(gt.useProgram(Ke.program)&&(fa=!0,mn=!0,Nn=!0),V.id!==U&&(U=V.id,mn=!0),fa||F!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),he.setValue(O,"projectionMatrix",A.projectionMatrix),he.setValue(O,"viewMatrix",A.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,jt.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,mn=!0,Nn=!0)}if(Ct.needsLights&&(ni.state.sunShadowMap.length>0&&he.setValue(O,"sunShadowMap",ni.state.sunShadowMap,Vt),ni.state.directionalShadowMap.length>0&&he.setValue(O,"directionalShadowMap",ni.state.directionalShadowMap,Vt),ni.state.spotShadowMap.length>0&&he.setValue(O,"spotShadowMap",ni.state.spotShadowMap,Vt),ni.state.pointShadowMap.length>0&&he.setValue(O,"pointShadowMap",ni.state.pointShadowMap,Vt)),q.isSkinnedMesh){he.setOptional(O,q,"bindMatrix"),he.setOptional(O,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),he.setValue(O,"boneTexture",Ee.boneTexture,Vt))}q.isBatchedMesh&&(he.setOptional(O,q,"batchingTexture"),he.setValue(O,"batchingTexture",q._matricesTexture,Vt),he.setOptional(O,q,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",q._indirectTexture,Vt),he.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",q._colorsTexture,Vt));let Mi=j.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&$.update(q,j,Ke),(mn||Ct.receiveShadow!==q.receiveShadow)&&(Ct.receiveShadow=q.receiveShadow,he.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Xe.envMapIntensity.value=k.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Eb()),mn){if(he.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ct.needsLights&&mf(Xe,Nn),bt&&V.fog===!0&&ct.refreshFogUniforms(Xe,bt),ct.refreshMaterialUniforms(Xe,V,mt,Pt,S.state.transmissionRenderTarget[A.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ee=b,Ve=0;for(let $i of S.state.lightProbeGridArray)$i.texture!==null&&(Ee.textures[Ve]=$i.texture,Ee.min[Ve]=$i.boundingBox.min,Ee.max[Ve]=$i.boundingBox.max,Ee.resolution[Ve]=$i.resolution,Ve++);for(let $i in Ee)Ee[$i].length=Ve;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution}Ks.upload(O,vh(Ct),Xe,Vt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ks.upload(O,vh(Ct),Xe,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(O,"center",q.center),he.setValue(O,"modelViewMatrix",q.modelViewMatrix),he.setValue(O,"normalMatrix",q.normalMatrix),he.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let Ve=0,$i=Ee.length;Ve<$i;Ve++){let Mh=Ee[Ve];Ut.update(Mh,Ke),Ut.bind(Mh,Ke)}}return Ke}function mf(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function gf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,k,j){let V=Bt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Bt.get(A.texture).__webglTexture=k,Bt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let j=Bt.get(A);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,j=0){et=A,X=k,H=j;let V=null,q=!1,bt=!1;if(A){let pt=Bt.get(A);if(pt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,pt.__webglFramebuffer),G.copy(A.viewport),it.copy(A.scissor),_t=A.scissorTest,gt.viewport(G),gt.scissor(it),gt.setScissorTest(_t),U=-1;return}else if(pt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(pt.__hasExternalTextures)Vt.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Wt=A.depthTexture;if(pt.__boundDepthTexture!==Wt){if(Wt!==null&&Bt.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(bt=!0);let It=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[k])?V=It[k][j]:V=It[k],q=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?V=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[j]:V=It,G.copy(A.viewport),it.copy(A.scissor),_t=A.scissorTest}else G.copy(kt).multiplyScalar(mt).floor(),it.copy(Xt).multiplyScalar(mt).floor(),_t=ie;if(j!==0&&(V=B),gt.bindFramebuffer(O.FRAMEBUFFER,V)&&gt.drawBuffers(A,V),gt.viewport(G),gt.scissor(it),gt.setScissorTest(_t),q){let pt=Bt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,j)}else if(bt){let pt=k;for(let wt=0;wt<A.textures.length;wt++){let It=Bt.get(A.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,It.__webglTexture,j,pt)}}else if(A!==null&&j!==0){let pt=Bt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,j)}U=-1};function yh(A){let k=Bt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=xe.textureFormatReadable(A.format),k.__typeReadable=xe.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,j,V,q,bt,At,pt=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At],Array.isArray(wt)&&(wt=wt[0])),wt){gt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let It=A.textures[pt],Wt=It.format,re=It.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Rt=yh(It);if(Rt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-V&&j>=0&&j<=A.height-q&&O.readPixels(k,j,V,q,ot.convert(Wt),ot.convert(re),bt)}finally{let It=et!==null?Bt.get(et).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,k,j,V,q,bt,At,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At],Array.isArray(wt)&&(wt=wt[0])),wt)if(k>=0&&k<=A.width-V&&j>=0&&j<=A.height-q){gt.bindFramebuffer(O.FRAMEBUFFER,wt);let It=A.textures[pt],Wt=It.format,re=It.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Rt=yh(It);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(k,j,V,q,ot.convert(Wt),ot.convert(re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Fe=et!==null?Bt.get(et).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Fe);let _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Gu(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(_e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,j=0){let V=Math.pow(2,-j),q=Math.floor(A.image.width*V),bt=Math.floor(A.image.height*V),At=k!==null?k.x:0,pt=k!==null?k.y:0;Vt.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,At,pt,q,bt),gt.unbindTexture()},this.copyTextureToTexture=function(A,k,j=null,V=null,q=0,bt=0){let At,pt,wt,It,Wt,re,Rt,ae,Fe,_e=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(j!==null)At=j.max.x-j.min.x,pt=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Wt=j.min.y,re=j.isBox3?j.min.z:0;else{let he=Math.pow(2,-q);At=Math.floor(_e.width*he),pt=Math.floor(_e.height*he),A.isDataArrayTexture?wt=_e.depth:A.isData3DTexture?wt=Math.floor(_e.depth*he):wt=1,It=0,Wt=0,re=0}V!==null?(Rt=V.x,ae=V.y,Fe=V.z):(Rt=0,ae=0,Fe=0);let be=ot.convert(k.format),je=ot.convert(k.type),Ct;k.isData3DTexture?(Vt.setTexture3D(k,0),Ct=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Ct=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Ct=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let ni=gt.getParameter(O.UNPACK_ROW_LENGTH),de=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Fn=gt.getParameter(O.UNPACK_SKIP_PIXELS),Ke=gt.getParameter(O.UNPACK_SKIP_ROWS),fa=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,_e.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,It),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let mn=A.isDataArrayTexture||A.isData3DTexture,Nn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let he=Bt.get(A),Xe=Bt.get(k),Mi=Bt.get(he.__renderTarget),Ee=Bt.get(Xe.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Mi.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ve=0;Ve<wt;Ve++)mn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,q,re+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(k).__webglTexture,bt,Fe+Ve)),O.blitFramebuffer(It,Wt,It+At,Wt+pt,Rt,ae,Rt+At,ae+pt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Bt.has(A)){let he=Bt.get(A),Xe=Bt.get(k);gt.bindFramebuffer(O.READ_FRAMEBUFFER,L),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Mi=0;Mi<wt;Mi++)mn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,q,re+Mi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,q),Nn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,Fe+Mi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,bt),q!==0?O.blitFramebuffer(It,Wt,It+At,Wt+pt,Rt,ae,Rt+At,ae+pt,O.COLOR_BUFFER_BIT,O.NEAREST):Nn?O.copyTexSubImage3D(Ct,bt,Rt,ae,Fe+Mi,It,Wt,At,pt):O.copyTexSubImage2D(Ct,bt,Rt,ae,It,Wt,At,pt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Nn?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ct,bt,Rt,ae,Fe,At,pt,wt,be,je,_e.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,bt,Rt,ae,Fe,At,pt,wt,be,_e.data):O.texSubImage3D(Ct,bt,Rt,ae,Fe,At,pt,wt,be,je,_e):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Rt,ae,At,pt,be,je,_e.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Rt,ae,_e.width,_e.height,be,_e.data):O.texSubImage2D(O.TEXTURE_2D,bt,Rt,ae,At,pt,be,je,_e);gt.pixelStorei(O.UNPACK_ROW_LENGTH,ni),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Fn),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,fa),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),gt.unbindTexture()},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){X=0,H=0,et=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function is(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=Id(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Id(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Jt(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}function Ld(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,a=0,o=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=t*.5,p=Math.log10(1/t),d=Math.pow(10,p),x=f*d;for(let m=0;m<r;m++){let v=i?i.getX(m):m,y="";for(let b=0,M=o.length;b<M;b++){let S=o[b],_=s.getAttribute(S),w=_.itemSize;for(let C=0;C<w;C++)y+=`${Math.trunc(_[u[C]](v)*d+x)},`}y in e?h.push(e[y]):(l.push(v),e[y]=a,h.push(a),a++)}let g=s.clone();for(let m in s.attributes)g.setAttribute(m,Dd(s.attributes[m],l,c));for(let m in s.morphAttributes)g.morphAttributes[m]=s.morphAttributes[m].map(v=>Dd(v,l,c));return g.setIndex(h),g}function Fd(s,t=Math.PI/3){let e=s.index?s.toNonIndexed():s,i=e.attributes.position,n=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(n*3);for(let b=0;b<n;b++)r[3*b+0]=i.getX(b),r[3*b+1]=i.getY(b),r[3*b+2]=i.getZ(b)}let a=Math.cos(t),o=(1+1e-10)*100,l=n/3,c=new Float64Array(l*3);for(let b=0;b<l;b++){let M=9*b,S=r[M+0],_=r[M+1],w=r[M+2],C=r[M+3],T=r[M+4],I=r[M+5],D=r[M+6],B=r[M+7],L=r[M+8],z=D-C,X=B-T,H=L-I,et=S-C,U=_-T,F=w-I,G=X*F-H*U,it=H*et-z*F,_t=z*U-X*et,K=1/(Math.sqrt(G*G+it*it+_t*_t)||1);c[3*b+0]=G*K,c[3*b+1]=it*K,c[3*b+2]=_t*K}let h=new Int32Array(n),u=new Float64Array(n*3),f=1;for(;f<n*2;)f<<=1;let p=f-1,d=new Int32Array(f),x=0;for(let b=0;b<n;b++){let M=3*b,S=Math.trunc(r[M+0]*o),_=Math.trunc(r[M+1]*o),w=Math.trunc(r[M+2]*o),C=(Math.imul(S,73856093)^Math.imul(_,19349663)^Math.imul(w,83492791))&p;for(;;){let T=d[C];if(T===0){let D=3*x;u[D+0]=S,u[D+1]=_,u[D+2]=w,d[C]=x+1,h[b]=x++;break}let I=3*(T-1);if(u[I+0]===S&&u[I+1]===_&&u[I+2]===w){h[b]=T-1;break}C=C+1&p}}let g=new Int32Array(x+1);for(let b=0;b<n;b++)g[h[b]+1]++;for(let b=0;b<x;b++)g[b+1]+=g[b];let m=new Int32Array(n),v=g.slice(0,x);for(let b=0;b<l;b++){let M=3*b;m[v[h[M+0]]++]=b,m[v[h[M+1]]++]=b,m[v[h[M+2]]++]=b}let y=new Float32Array(n*3);for(let b=0;b<l;b++){let M=3*b,S=c[M+0],_=c[M+1],w=c[M+2];for(let C=0;C<3;C++){let T=M+C,I=h[T],D=0,B=0,L=0;for(let X=g[I],H=g[I+1];X<H;X++){let et=3*m[X],U=c[et+0],F=c[et+1],G=c[et+2];S*U+_*F+w*G>a&&(D+=U,B+=F,L+=G)}let z=1/(Math.sqrt(D*D+B*B+L*L)||1);y[3*T+0]=D*z,y[3*T+1]=B*z,y[3*T+2]=L*z}}return e.setAttribute("normal",new Jt(y,3,!1)),e}function Dd(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,a=i?e.get(n):void 0;if(a===void 0){let l=new n.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[t[c]*r+h];a=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(n.usage),i&&e.set(n,a)}let o=i?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,i||(o.gpuType=s.gpuType),o}var gl=s=>new Lt(s),ns=(s,t,e)=>gl(s).lerp(gl(t),e);function pl(s,t=.0016,e=1183243){let i=new De({color:e,side:we});return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * `+t.toFixed(4)+";")},new Tt(s,i)}function Nd(s,t,e,i,n=22){let r=[],a=[];for(let o=0;o<=n;o++){let l=o/n,c=t/2-l*t;if(s==="dao"){let u=e*(1+.28*Math.min(1,l/.82)),f=i*(1-.45*l),p=-.05*t*l*l,d=l<.82?0:Math.pow((l-.82)/(1-.82),1.35),x=-u*.5+p,g=u*.5+p-d*u*.96,m=x+(g-x)*.62,v=f*(1-d*.85);r.push([[0,g,c],[v*.5,m,c],[v*.5,x,c],[-v*.5,x,c],[-v*.5,m,c]]),a.push([1,.35,.1,.1,.35])}else{let u=l<.9?0:(l-.9)/.09999999999999998,f=e*(1-.2*Math.min(l,.9))*(1-u),p=i*(1-.35*l)*(1-u*.9);r.push([[0,f*.5,c],[p*.5,0,c],[0,-f*.5,c],[-p*.5,0,c]]),a.push([1,0,1,0])}}return{R:r,Cc:a,N:n}}function Qc(s,t,e,i,n=1){let r=[],a=[],o=[],l=s[0].length,c=s.length;s.forEach((u,f)=>u.forEach((p,d)=>{r.push(...p),a.push(t[f][d])}));for(let u=0;u<c-1;u++)for(let f=0;f<l;f++){let p=u*l+f,d=u*l+(f+1)%l,x=p+l,g=d+l;o.push(p,d,x,d,g,x)}if(i){let u=r.length/3;r.push(...i),a.push(n);for(let f=0;f<l;f++)o.push((c-1)*l+f,(c-1)*l+(f+1)%l,u)}if(e){let u=r.length/3;r.push(...e),a.push(n);for(let f=0;f<l;f++)o.push((f+1)%l,f,u)}let h=new ve;return h.setAttribute("position",new Qt(r,3)),h.setAttribute("edge",new Qt(a,1)),h.setIndex(o),h.computeVertexNormals(),h}var ml=s=>{let t=0,e=0,i=0;return s.forEach(n=>{t+=n[0],e+=n[1],i+=n[2]}),[t/s.length,e/s.length,i/s.length]};function Tb(s,t,e,i){let{R:n,Cc:r,N:a}=Nd(s,t,e,i),o=ml(n[a]);return Qc(n,r,null,[o[0],o[1],-t/2-.004])}function Ab(s,t,e,i,n){let{R:r,Cc:a,N:o}=Nd(s,t,e,i),l=Math.max(2,Math.min(o-3,Math.round(n*o))),c=[.011,-.004,.007,-.009,.004],h=r[l].map((M,S)=>[M[0],M[1],M[2]-c[S%c.length]]),u=r[l].map((M,S)=>[M[0],M[1],M[2]-c[S%c.length]+.0015]),f=r.slice(0,l).concat([h]),p=a.slice(0,l+1),d=Qc(f,p,null,ml(h).map((M,S)=>S===2?M+.003:M),.5),x=t/2-r[l][0][2];d.translate(0,0,x/2-t/2);let g=[u].concat(r.slice(l+1)),m=a.slice(l),v=ml(r[o]),y=Qc(g,m,ml(u).map((M,S)=>S===2?M-.003:M),[v[0],v[1],-t/2-.004],.5),b=(r[l][0][2]+-t/2)/2;return y.translate(0,0,-b),{keep:d,Lk:x,frag:y,fragZ:b}}function Rb(s,t){let e=new Ls;e.moveTo(-s,-.01),e.quadraticCurveTo(-s*.55,.004,0,.012),e.quadraticCurveTo(s*.55,.004,s,-.01),e.quadraticCurveTo(s*.98,-.019,s*.82,-.014),e.quadraticCurveTo(s*.4,-.004,0,-.012),e.quadraticCurveTo(-s*.4,-.004,-s*.82,-.014),e.quadraticCurveTo(-s*.98,-.019,-s,-.01);let i=new Nr(e,{depth:t,bevelEnabled:!0,bevelThickness:.002,bevelSize:.0015,bevelSegments:3,curveSegments:26});return i.applyMatrix4(new Dt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),i.translate(-t/2,0,0),Fd(i,.7)}function Cb(s,t){let e=document.createElement("canvas");e.width=64,e.height=128;let i=e.getContext("2d");i.fillStyle="#"+gl(s).getHexString(),i.fillRect(0,0,64,128),i.strokeStyle="#"+gl(t).getHexString(),i.lineWidth=9;for(let r=-128;r<256;r+=22)i.beginPath(),i.moveTo(0,r),i.lineTo(64,r+40),i.stroke(),i.beginPath(),i.moveTo(64,r),i.lineTo(0,r+40),i.stroke();i.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<128;r+=22)i.fillRect(0,r+9,64,2);let n=new _i(e);return n.colorSpace=Me,n.wrapS=n.wrapT=Ai,n.repeat.set(2,2.2),n}function Ud(s={}){if(s.kind==="branch")return Pb(s);let t=s.kind||"jian",e=s.len||.46,i=s.w||(t==="dao"?.036:.026),n=e+.045,r=new Oe,a=s.blade||14673646,o=s.guard||9071150,l=s.grip||3806482,c=Tb(t,n,i,t==="dao"?.0085:.0065),h=ns(a,2764856,s.ink?.2:.55),u=ns(a,16777215,s.ink?.25:.6),f=new ti({color:16777215,flatShading:!0,shininess:95,specular:s.ink?8417440:15266047,emissive:ns(a,0,.82)});f.onBeforeCompile=w=>{w.uniforms.uDark={value:h},w.uniforms.uLight={value:u},w.vertexShader=`attribute float edge; varying float vEdge; varying vec3 vBl;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEdge = edge; vBl = position;`),w.fragmentShader=`uniform vec3 uDark; uniform vec3 uLight; varying float vEdge; varying vec3 vBl;
      float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
      `+w.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );",`float hz = vBl.z * 1000.0, wv = sin(hz * .085) * .05 + sin(hz * .19 + 1.3) * .03 + (bn(vec2(hz * .12, 3.0)) - .5) * .12;
      vec3 bc = mix(uDark, uLight, .16 + .3 * vEdge); bc *= .9 + .2 * bn(vec2(hz * .05 + vEdge * 2.0, vEdge * 26.0 + bn(vec2(hz * .03, 7.0)) * 6.0));
      bc = mix(bc, uLight, smoothstep(.62, .72, vEdge + wv) * .62); bc += uLight * .22 * smoothstep(.05, .0, abs(vEdge + wv - .66)); bc = mix(bc, vec3(1.0), smoothstep(.95, 1.0, vEdge) * .55);
      bc *= 1.0 - .5 * smoothstep(.05, .02, abs(vEdge - .16)) * smoothstep(${(-n*.28).toFixed(4)}, ${(-n*.2).toFixed(4)}, vBl.z); vec4 diffuseColor = vec4( bc, opacity );`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight / max(1.0, max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)) / 1.02);
#include <opaque_fragment>`)};let p=new Tt(c,f);p.position.z=-(.052+n/2);let d=pl(c,.0014);d.position.copy(p.position),r.add(p,d);let x;if(t==="dao"){let w=new di(.03,.03,.008,28);w.rotateX(Math.PI/2),w.scale(.78,1,1),x=new Tt(w,new ti({color:o,shininess:60,specular:8939093}));let C=new Tt(new Ns(.03,.0025,6,28),new ti({color:ns(o,14200928,.6),shininess:80}));C.scale.set(.78,1,1),x.add(C),r.add(pl(w,.0012).translateZ(-.05))}else{let w=Rb(Math.max(.034,i*1.6),.016);x=new Tt(w,new ti({color:o,shininess:70,specular:16769184})),r.add(pl(w,.0012).translateZ(-.05))}x.position.z=-.05,r.add(x);let g=.105,m=new di(.0098,.0108,g,14,1);m.rotateX(Math.PI/2),m.scale(.82,1,1);let v=new Tt(m,new ti({map:Cb(l,ns(l,0,.45)),shininess:12}));r.add(v);let y=new ti({color:ns(o,14200928,.4),shininess:80,specular:16771248});for(let w of[-.043,.048]){let C=new Tt(new di(.0118,.0118,.008,14),y);C.rotation.x=Math.PI/2,C.scale.set(.82,1,1),C.position.z=w,r.add(C)}let b;if(t==="dao")b=new Tt(new Ns(.014,.0035,8,20),y),b.rotation.y=Math.PI/2,b.position.z=.068;else{let w=[[0,0],[.011,.001],[.0135,.007],[.012,.013],[.006,.018],[0,.019]].map(T=>new nt(T[0],T[1])),C=new kr(w,16);C.rotateX(Math.PI/2),C.scale(.85,1,1),b=new Tt(C,y),b.position.z=.052}r.add(b);let M=new Ie;M.position.z=t==="dao"?.082:.072,r.add(M);let S=t==="dao"?.0085:.0065;return{group:r,blade:p,len:e,L:n,anchor:M,snap:w=>{let C=Ab(t,n,i,S,w);p.geometry.dispose(),p.geometry=C.keep,d.geometry=C.keep;let T=p.position.z;return p.position.z=d.position.z=-(.052+C.Lk/2),{frag:C.frag,fragZ:C.fragZ,oldZ:T,Lk:C.Lk,mat:f}},tassel:s.tassel===void 0?t==="jian"?11019804:null:s.tassel}}function Pb(s){let t=s.len||.5,e=t+.045,i=new Oe,n=new ti({color:s.bark||3877410,shininess:6,flatShading:!0}),r=[];for(let m=0;m<=8;m++){let v=m/8;r.push(new R(Math.sin(v*5.1)*.012*v,Math.sin(v*3.3+1)*.016*v,.07-v*(e+.12)))}let a=new qn(r),o=(m,v,y,b=28)=>{let M=new Or(m,b,1,6,!1),S=M.attributes.position,_=new R;for(let w=0;w<S.count;w++){let C=Math.floor(w/7)/b,T=m.getPointAt(Math.min(1,C));_.fromBufferAttribute(S,w).sub(T).multiplyScalar(v+(y-v)*C).add(T),S.setXYZ(w,_.x,_.y,_.z)}return M.computeVertexNormals(),M},l=o(a,.013,.0035);i.add(new Tt(l,n),pl(l,.0012));let c=new ti({color:s.petal||16239060,shininess:4,side:ge,emissive:3806752}),h=new ti({color:16774133,shininess:4,side:ge,emissive:2759196}),u=new De({color:15911244}),f=new En(.0125,12);f.scale(1,.85,1),f.translate(0,.0125,0);let p=(m,v,y,b)=>{let M=new Oe;for(let _=0;_<5;_++){let w=new Tt(f,y);w.rotation.z=_*Math.PI*.4,M.add(w)}let S=new Tt(new ai(.0045,6,4),u);S.position.z=.002,M.add(S),M.position.copy(m),M.scale.setScalar(v),M.lookAt(m.clone().add(b)),i.add(M)},d=(m,v)=>{let y=new Tt(new ai(.0075,8,6),v);y.scale.set(1,1,1.3),y.position.copy(m),i.add(y)};for(let[m,v,y,b]of[[.42,1,.6,.11],[.68,-.8,.9,.09]]){let M=a.getPointAt(m),S=new qn([M,M.clone().add(new R(v*b*.4,y*b*.5,-b*.5)),M.clone().add(new R(v*b*.7,y*b,-b))]),_=o(S,.005,.0016,10);i.add(new Tt(_,n)),!s.bare&&(p(S.getPointAt(1),1.05,c,new R(v,y,.2)),d(S.getPointAt(.55),c))}if(!s.bare)for(let[m,v,y,b]of[[.24,1,[.9,-.3],h],[.38,.85,[-.6,-.7],c],[.55,1.05,[-.7,.6],c],[.66,.8,[.8,-.5],h],[.8,.95,[.6,.8],h],[.93,.8,[-.4,.9],c]]){let M=a.getPointAt(m);p(M.clone().add(new R(y[0]*.011,y[1]*.011,0)),v,b,new R(y[0],y[1],.3))}s.bare||d(a.getPointAt(.18).add(new R(.006,.004,0)),c),s.bare||d(a.getPointAt(.99),c);let x=new Ie;x.position.z=-(.052+e/2),i.add(x);let g=new Ie;return g.position.z=.072,i.add(g),{group:i,blade:x,len:t,L:e,anchor:g,tassel:null,snap:null}}var xl=class{constructor(t,e,i,n=1){this.root=t,this.anchor=e,this.n=4,this.seg=.026*n,this.p=[],this.q=[],this.init=!1,this.g=new Oe,t.add(this.g);let r=new ti({color:ns(i,0,.25),shininess:20});this.links=[];let a=new di(.0022,.0022,1,5);for(let h=0;h<this.n;h++){let u=new Tt(a,r);this.g.add(u),this.links.push(u)}let o=new Tt(new ai(.0055,8,6),new ti({color:14200928,shininess:70})),l=new Er(.011,.05,10,1,!0);l.translate(0,-.025,0);let c=new Tt(l,new ti({color:i,side:ge,shininess:10}));this.end=new Oe,this.end.add(o,c),this.g.add(this.end),this.tmp=new R,this.up=new R(0,1,0),this.inv=new Dt}update(t,e){if(this.g.visible=e,!e){this.init=!1;return}let i=this.anchor.getWorldPosition(this.tmp).clone();if(!this.init){for(let o=0;o<=this.n;o++)this.p[o]=i.clone().add(new R(0,-this.seg*o,0)),this.q[o]=this.p[o].clone();this.init=!0}if(this.p[0].copy(i),this.q[0].copy(i),t>0){let o=Math.min(t,.03333333333333333);for(let l=1;l<=this.n;l++){let c=this.p[l],h=c.clone().sub(this.q[l]).multiplyScalar(.9);this.q[l].copy(c),c.add(h),c.y-=9.8*o*o}}for(let o=0;o<3;o++)for(let l=1;l<=this.n;l++){let c=this.p[l-1],h=this.p[l],u=h.clone().sub(c),f=u.length()||1e-6;h.copy(c).addScaledVector(u,this.seg/f)}this.root.updateMatrixWorld(),this.inv.copy(this.root.matrixWorld).invert();let n=this.p.map(o=>o.clone().applyMatrix4(this.inv));for(let o=0;o<this.n;o++){let l=n[o],c=n[o+1],h=this.links[o],u=c.clone().sub(l),f=u.length();h.position.copy(l).add(c).multiplyScalar(.5),h.scale.set(1,f,1),h.quaternion.setFromUnitVectors(this.up,u.normalize())}let r=n[this.n],a=r.clone().sub(n[this.n-1]).normalize();this.end.position.copy(r),this.end.quaternion.setFromUnitVectors(this.up.clone().negate(),a)}};var ss=s=>typeof s=="string"?Uint8Array.from(atob(s),t=>t.charCodeAt(0)):s,ji=(s,t)=>{let e=ss(t);return new s(e.buffer,e.byteOffset,e.byteLength/s.BYTES_PER_ELEMENT)},Js=4;function kd(s,t,e,i,n,r,a){let o=h=>{if(i===1)h=(h%(t-1)+(t-1))%(t-1);else for(;h<0||h>=t;)h=h<0?-h:2*(t-1)-h;return h},l=new Float32Array(s.length),c=new Float32Array(t);for(let h=0;h<t;h++){let u=o(h-1)*e,f=o(h+1)*e,p=0;for(let d=0;d<e;d++)p+=(s[f+d]-s[u+d])**2;c[h]=Math.sqrt(p)/2}for(let h=0;h<t;h++){let u=Math.min(1,c[h]/n),f=a+(r-a)*u,p=Math.ceil(f*2.5),d=0;for(let x=0;x<e;x++)l[h*e+x]=0;for(let x=-p;x<=p;x++){let g=Math.exp(-.5*(x/f)**2),m=o(h+x)*e;d+=g;for(let v=0;v<e;v++)l[h*e+v]+=s[m+v]*g}for(let x=0;x<e;x++)l[h*e+x]/=d}if(i===1)for(let h=0;h<e;h++)l[(t-1)*e+h]=l[h];return l}function Od(s,t,e,i){let n=(t-1)*Js+1,r=new Float32Array(n*e),a=o=>i===1?(o%(t-1)+(t-1))%(t-1):Math.max(0,Math.min(t-1,o));for(let o=0;o<t-1;o++)for(let l=0;l<Js;l++){let c=l/Js,h=c*c,u=h*c,f=a(o-1)*e,p=o*e,d=a(o+1)*e,x=a(o+2)*e,g=(o*Js+l)*e;for(let m=0;m<e;m++)r[g+m]=.5*(2*s[p+m]+(-s[f+m]+s[d+m])*c+(2*s[f+m]-5*s[p+m]+4*s[d+m]-s[x+m])*h+(-s[f+m]+3*s[p+m]-3*s[d+m]+s[x+m])*u)}for(let o=0;o<e;o++)r[(n-1)*e+o]=s[(t-1)*e+o];return r}function Bd(s){for(let t=0;t<s.length;t+=4){let e=Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1;s[t]/=e,s[t+1]/=e,s[t+2]/=e,s[t+3]/=e}return s}function Hd(s,t){let e={},i=typeof window<"u"&&window.__rawClips;for(let n in s){let r=s[n],a=[],o=r.frames,l=r.loop||0,c=i?o:(o-1)*Js+1,h=new Float32Array(c);for(let u=0;u<c;u++)h[u]=u/(i?r.fps:r.fps*Js);for(let u in r.rot){let f=ji(Int16Array,r.rot[u]),p=new Float32Array(f.length);for(let d=0;d<f.length;d++)p[d]=f[d]/32767;for(let d=4;d<p.length;d+=4)if(p[d]*p[d-4]+p[d+1]*p[d-3]+p[d+2]*p[d-2]+p[d+3]*p[d-1]<0)for(let x=0;x<4;x++)p[d+x]=-p[d+x];i||(p=Bd(Od(Bd(kd(p,o,4,l,.035,.55,1.6)),o,4,l))),a.push(new An(u+".quaternion",h,p))}if(r.tr&&r.tr.Root){let u=ji(Float32Array,r.tr.Root),f=new Float32Array(u.length);for(let p=0;p<u.length;p+=3)f[p]=u[p]-t[0],f[p+1]=u[p+1]-t[1],f[p+2]=u[p+2]-t[2];i||(f=Od(kd(f,o,3,l,.02,.6,1.4),o,3,l)),a.push(new jn("RootDelta.position",h,f))}e[n]=new Kn(n,(o-1)/r.fps,a),e[n].meta={loop:l,hit:r.hit||[],reach:r.reach||0,pos:r.pos||[],rm:r.rm||null,fps:r.fps}}return e}function Ib(s,t,e,i){let n=s.names.indexOf(i);if(n<0||!s.ibm)return null;let r=new Dt().fromArray(s.ibm,n*16),a=r.clone().invert(),o=ss(s.jo),l=ss(s.we),c=new Ht().setFromMatrix4(r),h=new R,u=[],f=[],p=new R;for(let F=0;F<s.n;F++){let G=0;for(let it=0;it<4;it++)o[F*4+it]===n&&(G+=l[F*4+it]);G<128||(h.set(t[F*3],t[F*3+1],t[F*3+2]).applyMatrix4(r),u.push(F),f.push(h.clone()),p.add(h))}if(u.length<30)return null;let d=p.clone().divideScalar(u.length).normalize(),x=new R(0,1,0).applyMatrix3(c),g=x.addScaledVector(d,-x.dot(d)).normalize(),m=new R(0,0,1).applyMatrix3(c),v=new R().crossVectors(d,g).normalize();v.dot(m)<0&&v.negate();let y=0,b=f.map(F=>{let G=F.dot(d);return G>y&&(y=G),G}),M=.47*y,S=.68*y,_=.85*y,w=.012*y/.12,C=f.filter((F,G)=>b[G]<M).map(F=>F.dot(g)).sort((F,G)=>F-G),T=C.length?C[C.length>>1]:0,I=F=>(F=Math.max(0,Math.min(1,F)),F*F*(3-2*F)),D=f.filter((F,G)=>b[G]>M*.7&&b[G]<M*1.02).map(F=>F.dot(v)).sort((F,G)=>F-G),B=F=>D.length?D[Math.min(D.length-1,Math.floor(D.length*F))]:0,L=(B(.04)+B(.96))/2,z=Math.max(.02,(B(.96)-B(.04))/2),X=new Ht().setFromMatrix4(a),H=new R,et=(F,G,it,_t)=>{let K=F.dot(d),at=I((K-(it-w))/(2*w));if(at<=0)return;let St=_t*at,Pt=Math.cos(St),mt=Math.sin(St),Nt=K-it,pe=F.dot(g)-T;F.addScaledVector(d,Nt*Pt+pe*mt-Nt).addScaledVector(g,-Nt*mt+pe*Pt-pe);let kt=G.dot(d),Xt=G.dot(g);G.addScaledVector(d,kt*Pt+Xt*mt-kt).addScaledVector(g,-kt*mt+Xt*Pt-Xt)};u.forEach((F,G)=>{let it=f[G];H.set(e[F*3],e[F*3+1],e[F*3+2]).applyMatrix3(c).normalize();{let _t=it.dot(d),K=I((_t-M*.82)/(M*.5)),at=it.dot(v)-L;K>0&&Math.abs(at)>z&&it.addScaledVector(v,-Math.sign(at)*(Math.abs(at)-z)*.82*K)}et(it,H,_,1),et(it,H,S,1.35),et(it,H,M,1.3),it.applyMatrix4(a),t[F*3]=it.x,t[F*3+1]=it.y,t[F*3+2]=it.z,H.applyMatrix3(X).normalize(),e[F*3]=H.x,e[F*3+1]=H.y,e[F*3+2]=H.z});let U=(.73*y-M)*.5;return{c:d.clone().multiplyScalar(M+U*.25).addScaledVector(g,T-U*.95),f:d,d:g,t:v,L:y}}var th=(()=>{let t=new Uint8Array(256),e=(n,r,a)=>{let o=Math.max(0,Math.min(1,(a-n)/(r-n)));return o*o*(3-2*o)};for(let n=0;n<64;n++){let r=n/63,a=255*(.16+.5*e(.46,.56,r)+.34*e(.7,.82,r));t.set([a,a,a,255],n*4)}let i=new Hi(t,64,1,ci);return i.minFilter=i.magFilter=Ue,i.needsUpdate=!0,i})(),dn={rim:{value:new R(.8,.8,.85)},rimDir:{value:new R(-.5,.5,-.6)},px:{value:new nt(1/960,1/540)},line:{value:1.5}};function Db(s,t,e){let i=new Map,n=new Uint32Array(e),r=[];for(let o=0;o<e;o++){let l=s[o*3]*4294967296+s[o*3+1]*65536+s[o*3+2],c=i.get(l);c===void 0&&(c=r.length/3,i.set(l,c),r.push(0,0,0)),n[o]=c;for(let h=0;h<3;h++)r[c*3+h]+=t[o*3+h]}let a=new Float32Array(e*3);for(let o=0;o<e;o++){let l=n[o]*3,c=Math.hypot(r[l],r[l+1],r[l+2])||1;for(let h=0;h<3;h++)a[o*3+h]=r[l+h]/c}return a}function Lb(s,t,e,i,n,r){let a=new Map,o=new Uint32Array(n),l=0;for(let f=0;f<n;f++){let p=s[f*3]*4294967296+s[f*3+1]*65536+s[f*3+2],d=a.get(p);d===void 0&&a.set(p,d=l++),o[f]=d}let c=new Float32Array(l*3);for(let f=0;f<n;f++)for(let p=0;p<3;p++)c[o[f]*3+p]=t[f*3+p];let h=new Float32Array(l*3);for(let f=0;f<14;f++){let p=new Float32Array(c.length);for(let d=0;d<i.length;d+=3){let x=o[i[d]]*3,g=o[i[d+1]]*3,m=o[i[d+2]]*3;for(let v=0;v<3;v++){let y=c[x+v]+c[g+v]+c[m+v];p[x+v]+=y,p[g+v]+=y,p[m+v]+=y}}for(let d=0;d<p.length;d+=3){let x=Math.hypot(p[d],p[d+1],p[d+2])||1;p[d]/=x,p[d+1]/=x,p[d+2]/=x}c=p,f===4&&h.set(c)}let u=new Float32Array(n*3);for(let f=0;f<n;f++){let p=o[f]*3,d=r[f],x=[0,0,0];for(let m=0;m<3;m++)x[m]=e[f*3+m]*(.3*(1-d)+.06*d)+h[p+m]*.7*(1-d)+c[p+m]*.94*d;let g=Math.hypot(x[0],x[1],x[2])||1;for(let m=0;m<3;m++)u[f*3+m]=x[m]/g}return u}var eh=.036,zd={mj:-.018,bh:-.0115,ng:.019,mask:.006};function Fb(s,t,e,i,n){let r=new Float32Array(e*3),a=i.x-eh,o=i.y+zd[n],l=40,c=new Float32Array(l*l).fill(-9);if(zd[n]===void 0)return r;let h=u=>[(s[u*3]-a)/(2*eh),(s[u*3+1]-o)/(2*eh)];for(let u=0;u<e;u++){let[f,p]=h(u);if(r[u*3]=f,r[u*3+1]=p,f<0||p<0||f>=1||p>=1||s[u*3+2]<i.z)continue;let d=(p*l|0)*l+(f*l|0);s[u*3+2]>c[d]&&(c[d]=s[u*3+2])}for(let u=0;u<e;u++){let f=r[u*3],p=r[u*3+1];if(f<0||p<0||f>=1||p>=1||s[u*3+2]<i.z||t[u*3+2]<.05)continue;let d=c[(p*l|0)*l+(f*l|0)],x=d-s[u*3+2];r[u*3+2]=Math.max(0,Math.min(1,(.009-x)/.005))*Math.min(1,t[u*3+2]*4)}return r}var Nb=new ce().setFromAxisAngle(new R(1,0,0),-.16),Ub=new ce().setFromAxisAngle(new R(1,0,0),-.12),bl=class{constructor(t,e,i={}){let n=t,r=new ve,a=ji(Uint16Array,n.pos),o=new Float32Array(n.n*3);for(let U=0;U<n.n;U++)for(let F=0;F<3;F++)o[U*3+F]=n.min[F]+a[U*3+F]/65535*(n.max[F]-n.min[F]);let l=ji(Int8Array,n.nor),c=new Float32Array(n.n*3);for(let U=0;U<c.length;U++)c[U]=l[U]/127;let h=i.sword&&(i.sword.len||.46)>.05,u=h&&i.fist!==!1?Ib(n,o,c,"RightHand"):null;r.setAttribute("position",new Jt(o,3)),r.setAttribute("normal",new Jt(c,3)),r.setAttribute("uv",new Jt(ji(Uint16Array,n.uv),2,!0)),r.setAttribute("skinIndex",new Jt(new Uint16Array(ss(n.jo)),4)),r.setAttribute("skinWeight",new Jt(ji(Uint8Array,n.we),4,!0)),r.setIndex(new Jt(n.idx32?ji(Uint32Array,n.idx):ji(Uint16Array,n.idx),1));let f=n.names.map(U=>{let F=new Ps;return F.name=U,F});n.names.forEach((U,F)=>{let G=n.rest[F],it=f[F];it.position.set(G[0],G[1],G[2]),it.quaternion.set(G[3],G[4],G[5],G[6]),it.scale.set(G[7],G[8],G[9]),n.parent[F]>=0&&f[n.parent[F]].add(it)});let p=n.ibm?n.names.map((U,F)=>new Dt().fromArray(n.ibm,F*16)):void 0;this.skeleton=new Is(f,p),this.root=new Oe,this.lean=new Oe,this.root.add(this.lean),this.rootDelta=new Oe,this.rootDelta.name="RootDelta",this.lean.add(this.rootDelta),f.filter((U,F)=>n.parent[F]<0).forEach(U=>this.rootDelta.add(U));let x=i.ink;this.mat=new Us(x?{color:1512207,gradientMap:th}:{map:e,gradientMap:th,side:Vi}),!x&&e&&(e.colorSpace=Me,e.flipY=!1);let g=this.drag={value:new R},m=i.hem===void 0?.12:i.hem,v=this.hangU={a:{value:new R},l:{value:new R},r:{value:new R}},y=new Float32Array(n.n*3);if(n.cloth){let U=ss(n.cloth);for(let F=0;F<n.n;F++)y[F*3]=U[F*3]/255,y[F*3+1]=U[F*3+1]/510,y[F*3+2]=U[F*3+2]/510}else for(let U=0;U<n.n;U++){let F=o[U*3],G=o[U*3+1],it=o[U*3+2],_t=(K,at,St)=>{let Pt=Math.max(0,Math.min(1,(St-K)/(at-K)));return Pt*Pt*(3-2*Pt)};y[U*3]=_t(.52,m+.02,G)*_t(m-.05,m+.01,G)*_t(.05,.13,Math.hypot(F,it))}let b=Db(a,c,n.n),M=r.index.array,S=new Float32Array(n.n),_=new Float32Array(n.n);{let U=n.names.indexOf("Head"),F=ss(n.jo),G=ss(n.we),it=new R;n.ibm&&it.setFromMatrixPosition(new Dt().fromArray(n.ibm,U*16).invert());for(let _t=0;_t<n.n;_t++){let K=0;for(let at=0;at<4;at++)F[_t*4+at]===U&&(K+=G[_t*4+at]);_[_t]=K/255,S[_t]=K>128&&c[_t*3+2]>.1&&o[_t*3+2]>it.z?1:0}r.setAttribute("aFace",new Jt(i.face?Fb(o,c,n.n,it,i.faceKey):new Float32Array(n.n*3),3))}r.setAttribute("aHd",new Jt(_,1)),r.setAttribute("aCloth",new Jt(y,3)),r.setAttribute("aSN",new Jt(b,3)),c.set(Lb(a,b,c,M,n.n,S)),this.ex={value:new le(0,0,0,.3)},this.exT={n:-1,w:0,t:0},this.blink=1+Math.random()*3,i.face&&(i.face.colorSpace=Me,i.face.flipY=!0,i.face.anisotropy=4,i.face.needsUpdate=!0),this.clothBones=n.clothBones||[null,null],this.flash={value:new le(1,1,1,0)};let w=(U,F=0)=>{U.uniforms.uDrag=g,U.uniforms.uHa=v.a,U.uniforms.uSL=v.l,U.uniforms.uSR=v.r,U.vertexShader=`attribute vec3 aCloth;
uniform vec3 uDrag, uHa, uSL, uSR;
`+U.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed += uDrag * aCloth.x + uHa * aCloth.y + (position.x > 0.0 ? uSL : uSR) * aCloth.z;`).replace("#include <project_vertex>",`#include <project_vertex>
 { float hk = min(1.0, aCloth.x * 3.0); vec4 fz = projectionMatrix * (mvPosition + vec4(0.0, 0.0, .045 * hk`+[""," - .016 - .045 * hk"," - .021 - .045 * hk"][F]+", 0.0)); gl_Position.z = fz.z / fz.w * gl_Position.w; }")},C=this.flash,T=U=>F=>{w(F,U),Object.assign(F.uniforms,{uRim:dn.rim,uRimD:dn.rimDir,uFl:C,uEx:this.ex,uFace:{value:i.face||null}});let G=!!i.face&&!U;G&&(F.vertexShader=`attribute vec3 aFace; varying vec3 vFace;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFace = aFace;`)),G&&(F.fragmentShader=`varying vec3 vFace; uniform sampler2D uFace; uniform vec4 uEx;
`+F.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 fq = clamp(vFace.xy, .004, .996); fq.x /= 3.0; float fz = vFace.z * step(.001, vFace.x) * step(vFace.x, .999) * step(.001, vFace.y) * step(vFace.y, .999); vec2 fdx = dFdx(vFace.xy) * vec2(.3333, 1.0), fdy = dFdy(vFace.xy) * vec2(.3333, 1.0);
 if (fz > 0.0) for (int k = 0; k < 3; k++) { float w = (k == 0 ? uEx.x : k == 1 ? uEx.y : uEx.z) * fz; if (w > .003) { vec4 e = textureGrad(uFace, fq + vec2(float(k) / 3.0, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, e.rgb, w * e.a); } }`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * uEx.w * vFace.z;
#include <opaque_fragment>`)),F.fragmentShader=`uniform vec3 uRim, uRimD; uniform vec4 uFl;
`+F.fragmentShader.replace("#include <opaque_fragment>",`float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); float rs = clamp(dot(normal, uRimD) * .8 + .35, 0.0, 1.0); float rl = dot(diffuseColor.rgb, vec3(.3, .59, .11)); outgoingLight += uRim * diffuseColor.rgb * (.25 + .85 * smoothstep(.02, .3, rl)) * smoothstep(.46, .82, fr * rs + fr * fr * .1); outgoingLight += uFl.rgb * uFl.w * (diffuseColor.rgb * 1.5 + .06 + fr * fr * .9);
#include <opaque_fragment>`)};this.mat.onBeforeCompile=T(0),this.mat.customProgramCacheKey=()=>"body"+(i.face?1:0)+(x?1:0),this.mesh=new zi(r,this.mat),this.mesh.bind(this.skeleton,new Dt),this.mesh.frustumCulled=!1,this.root.add(this.mesh);let I=U=>{if(!U)return r;let F=new ve;return Object.keys(r.attributes).forEach(G=>F.setAttribute(G,r.attributes[G])),F.setIndex(new Jt(n.idx32?ji(Uint32Array,U):ji(Uint16Array,U),1)),F},D=new De(x?{color:8002580,side:we}:{map:e,color:2760476,side:we});if(D.onBeforeCompile=U=>{w(U,2),U.uniforms.uPx=dn.px,U.uniforms.uLn=dn.line,U.vertexShader=`attribute vec3 aSN; attribute float aHd; uniform vec2 uPx; uniform float uLn;
`+U.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        vec3 vn = normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz); vec2 on = normalize((projectionMatrix * vec4(vn, 0.0)).xy / uPx + 1e-5); float wd = uLn * clamp(1.9 / max(.5, -mvPosition.z) + .28, .55, 1.5) * (1.0 - .5 * aHd);
        gl_Position.xy += on * uPx * 2.0 * wd * gl_Position.w;`)},this.outline=new zi(I(n.lod&&n.lodL),D),this.outline.bind(this.skeleton,new Dt),this.outline.frustumCulled=!1,this.root.add(this.outline),!x){let U=new Us({map:e,gradientMap:th,side:we,color:14472922});U.onBeforeCompile=T(1),U.customProgramCacheKey=()=>"lining";let F=this.lining=new zi(this.outline.geometry,U);F.bind(this.skeleton,new Dt),F.frustumCulled=!1,this.root.add(F)}let B=new zi(I(n.lod&&n.lodS),new De({colorWrite:!1,depthWrite:!1}));B.bind(this.skeleton,new Dt),B.frustumCulled=!1,B.castShadow=!0;let L=new ks({side:ge});L.onBeforeCompile=U=>w(U),B.customDepthMaterial=L,this.caster=B,this.root.add(B),this.subs=[this.outline.geometry,B.geometry].filter(U=>U!==r),this.ghosts=[],this.ghostCol=i.ghost||10475775,this.ghostGeo=r,this.ghostInv=this.skeleton.boneInverses,this.mixer=new jr(this.lean),this.actions={},this.cur=null,this.bone=Object.fromEntries(f.map(U=>[U.name,U])),this.height=n.max[1]-n.min[1];let z=Ud(i.sword||{}),X=z.group,H=z.blade,et=z.len;if(u){let U=i.tilt===void 0?1:i.tilt,F=u.t.clone().multiplyScalar(Math.cos(U)).addScaledVector(u.f,Math.sin(U)).normalize(),G=F.clone().negate(),it=u.f.clone().addScaledVector(F,-u.f.dot(F)).normalize(),_t=new R().crossVectors(it,G);X.quaternion.setFromRotationMatrix(new Dt().makeBasis(_t,it,G)),X.position.copy(u.c)}else X.position.set(-.035,-.012,0);this.sword=X,this.blade=H,this.swordLen=et+.045,this.grip=u,this.bone.RightHand&&this.bone.RightHand.add(X),this.tassel=h&&z.tassel?new xl(this.root,z.anchor,z.tassel):null,this.S=z,this.tip=new R,this.base=new R,this.lf=[],this.trn=0,this.swing=!1,this.gz=0,this.nk=0,this.foe=null,this.neck0=this.bone.Neck?this.bone.Neck.position.clone():null,this.hipY=.5,this.aim=0,this.y=0,this.kn=0,this.knT=0,this.knD=.5,this.nod=0,this.meet=null,this.brT=Math.random()*6,this.brW=0,this.x=0,this.z=0,this.face=1,this.kx=0,this.kv=0,this.kz=0,this.kzv=0,this.tilt=0,this.tiltV=0}ghost(t,e=.3,i=.2){let n=this.ghosts.find(o=>o.t>=o.ttl);if(!n){if(this.ghosts.length>=7)return;let o=new De({color:this.ghostCol,transparent:!0,opacity:0,depthWrite:!1,blending:Ii});o.onBeforeCompile=h=>{h.vertexShader=`varying vec3 vGN, vGV;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vGN = normalize(normalMatrix * objectNormal); vGV = -mvPosition.xyz;`),h.fragmentShader=`varying vec3 vGN, vGV;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a *= .25 + 2.4 * pow(1.0 - abs(dot(normalize(vGN), normalize(vGV))), 1.6);`)};let l=new Is(this.skeleton.bones,this.ghostInv);l.update=()=>{},l.computeBoneTexture();let c=new zi(this.outline.geometry,o);c.bind(l,new Dt),c.bindMode="detached",c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=-1,n={me:c,sk:l,t:1,ttl:0},this.ghosts.push(n),t.add(c)}let r=n.sk.boneMatrices,a=new Dt;this.skeleton.bones.forEach((o,l)=>{a.multiplyMatrices(o.matrixWorld,this.ghostInv[l]),a.toArray(r,l*16)}),n.sk.boneTexture.needsUpdate=!0,n.t=0,n.ttl=e,n.op=i,n.me.visible=!0}shroud(t,e,i=.6){let n=this.shU={uAmp:{value:i},uK:{value:0},uT:{value:0},uHot:{value:new Lt(e)}},r=new De({color:t,side:we,transparent:!0,depthWrite:!1,blending:Ii});r.onBeforeCompile=o=>{Object.assign(o.uniforms,n);let l=`float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;o.vertexShader=`attribute vec3 aSN; uniform float uK, uT; varying vec3 vSP; varying float vRise, vFc, vNr;
`+l+o.vertexShader.replace("#include <project_vertex>",`vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        float q = vn(transformed * vec3(9.0, 5.0, 9.0) + vec3(20.0, 20.0 - uT * 5.0, 20.0)), q2 = vn(transformed * vec3(21.0, 11.0, 21.0) + vec3(40.0, 40.0 - uT * 9.0, 40.0)); vRise = q;
        transformed += normalize(sn.xyz + 1e-5) * (.005 + .026 * q * q + .009 * q2) * min(uK, 1.4) + vec3(0.0, (.02 + .16 * q * q * q2) * uK, 0.0); vSP = transformed;
        #include <project_vertex>
        vFc = dot(normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz + 1e-5), normalize(mvPosition.xyz)); vNr = smoothstep(.7, 2.2, -mvPosition.z);
        gl_Position.z += .012 * gl_Position.w / max(1.0, -mvPosition.z);`),o.fragmentShader=`uniform float uK, uT, uAmp; uniform vec3 uHot; varying vec3 vSP; varying float vRise, vFc, vNr;
`+l+o.fragmentShader.replace("#include <opaque_fragment>",`float n = vn(vSP * vec3(16.0, 7.0, 16.0) + vec3(9.0, 60.0 - uT * 7.0, 9.0)); float al = smoothstep(.25, .75, n + .25) * (1.0 - vRise * .55) * min(uK, 1.3) * smoothstep(.0, .75, vFc) * mix(.35, 1.45, vNr); outgoingLight = mix(uHot, diffuse, smoothstep(.15, .6, vRise)) * al * uAmp; diffuseColor.a = 1.0;
#include <opaque_fragment>`)};let a=this.shell=new zi(this.outline.geometry,r);return a.bind(this.skeleton,new Dt),a.frustumCulled=!1,a.renderOrder=2,a.visible=!1,this.root.add(a),n}setClips(t){let e=new Set;for(let i in t){let n=this.mixer.clipAction(t[i]);n.clampWhenFinished=!0,n.setLoop(t[i].meta.loop===2?al:t[i].meta.loop?rl:sl,1/0),this.actions[i]=n,t[i].tracks.forEach(r=>e.add(r.name.split(".")[0]))}this.chan=[...e].map(i=>{let n=i==="RootDelta"?this.rootDelta:this.bone[i];if(!n)return null;let r=i!=="RootDelta";return{o:n,isQ:r,br:i==="Spine1"?1:i==="Spine2"?.7:i==="Head"?-1.1:0,nod:i==="Neck"?.5:i==="Head"?.6:0,lift:i==="Neck"?Nb:i==="Head"?Ub:null,lim:i==="Head"?.9:i==="Neck"?.62:0,clip:r?n.quaternion.clone():n.position.clone(),out:r?n.quaternion.clone():n.position.clone(),pre:r?n.quaternion.clone():n.position.clone(),prev:r?n.quaternion.clone():n.position.clone(),ax:new R,c:null}}).filter(Boolean),this.it={t:0,T:0},this.lastDt=1/60}play(t,e=.15,i=1,n=0){let r=this.actions[t];if(!r)return null;let a=this.bone.Hips?this.bone.Hips.matrixWorld.elements[13]/(this.root.scale.x||1)-this.y:.5,o=Math.max(0,Math.min(1,(this.hipY-.09-a)/.16)),l=this.cur,c=e>0&&l&&this.chan?Math.max(Math.min(.42,Math.max(.1,e*1.6)),e>=.12?o*.52:0):0;return l&&l!==r&&l.stop(),r.reset(),r.time=n,r.setEffectiveTimeScale(i),r.setEffectiveWeight(1),r.play(),this.cur=r,this.curName=t,this.rmA=null,this.at0=n,c&&!this.sampling?this.inertialize(r,n,i,c):this.it&&(this.it.T=0,this.velOK=!1,this.velN=0),r}inertialize(t,e,i,n){let r=.016666666666666666,a=this.chan,o=[],l=[],c=y=>a.forEach((b,M)=>{y[M]=b.isQ?b.o.quaternion.clone():b.o.position.clone()});t.time=e,this.mixer.update(0),c(o),t.time=e+r*i,this.mixer.update(0),c(l),t.time=e,this.mixer.update(0);let h=new ce,u=new R,f=new R,p=Math.max(1/240,this.lastDt),d=(y,b,M,S)=>{h.copy(y).multiply(b.clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w)),w=2*Math.acos(Math.min(1,h.w));return _<1e-6?S.set(0,0,0):S.set(h.x/_,h.y/_,h.z/_).multiplyScalar(w/M)};a.forEach((y,b)=>{let M,S;if(y.isQ){h.copy(y.pre).multiply(o[b].clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w));if(M=2*Math.acos(Math.min(1,h.w)),_<1e-6||M<1e-5){y.c=null;return}y.ax.set(h.x/_,h.y/_,h.z/_),d(y.pre,y.prev,p,u),d(l[b],o[b],r,f),S=u.sub(f).dot(y.ax)}else{let _=y.pre.clone().sub(o[b]);if(M=_.length(),M<1e-6){y.c=null;return}y.ax.copy(_).divideScalar(M),S=y.pre.clone().sub(y.prev).divideScalar(p).sub(l[b].clone().sub(o[b]).divideScalar(r)).dot(y.ax)}y.c={x0:M,v0:S}});let x=0,g=0;a.forEach(y=>{y.c&&y.isQ&&(x+=y.c.x0,g+=y.c.v0)});let m=this.velOK&&x>1e-6?Math.min(0,Math.max(-5/n,g/x)):0,v=Math.max(0,(-8*m*n-20)/(n*n));a.forEach(y=>{if(!y.c)return;let b=y.c.x0,M=m*b,S=v*b;y.c={x0:b,v0:M,a0:S,T:n,A:-(S*n*n+6*M*n+12*b)/(2*n**5),B:(3*S*n*n+16*M*n+30*b)/(2*n**4),C:-(3*S*n*n+12*M*n+20*b)/(2*n**3)}}),this.it.t=0,this.it.T=n}pose(t){this.it.T>0&&!this.sampling&&(this.it.t+=t,this.it.t>=this.it.T&&(this.it.T=0));let e=this.it,i=this.sampling&&this.sampleIt!==void 0,n=e.T>0&&(!this.sampling||i),r=i?Math.max(0,this.sampleIt):e.t,a=this._qo||(this._qo=new ce);{let h=this.cur,u=h&&(h.paused||h.getClip().meta.loop===0&&h.time>=h.getClip().duration-.02);this.brW+=((u?1:0)-this.brW)*Math.min(1,t*3),this.brT+=t*2.3}let o=Math.sin(this.brT)*.026*this.brW,l=this._x1||(this._x1=new R(1,0,0)),c=this._qb||(this._qb=new ce);for(let h of this.chan){let u=h.o,f=h.isQ?u.quaternion:u.position;f.equals(h.out)||h.clip.copy(f),h.prev.copy(h.pre);let p=0;if(n&&h.c){let d=h.c;r<d.T&&(p=((((d.A*r+d.B)*r+d.C)*r+d.a0/2)*r+d.v0)*r+d.x0)}if(h.isQ){if(p?(a.setFromAxisAngle(h.ax,p),h.pre.copy(a).multiply(h.clip)):h.pre.copy(h.clip),f.copy(h.pre),h.lift&&f.multiply(h.lift),(h.br&&o||h.nod&&this.nod)&&f.multiply(c.setFromAxisAngle(l,(h.br||0)*o+(h.nod||0)*this.nod)),h.lim){let d=Math.min(1,Math.abs(f.w)),x=2*Math.acos(d);if(x>h.lim){let g=h.lim+(x-h.lim)*.25,m=Math.sin(g/2)/(Math.sin(x/2)||1),v=f.w<0?-1:1;f.set(f.x*m*v,f.y*m*v,f.z*m*v,Math.cos(g/2))}}}else h.pre.copy(h.clip),p&&h.pre.addScaledVector(h.ax,p),f.copy(h.pre);h.out.copy(f)}t>0&&(this.lastDt=t,this.velN=(this.velN||0)+1,this.velOK=this.velN>=2)}breakSword(t=.48){if(!this.S||!this.S.snap)return null;this.root.updateMatrixWorld(!0);let e=this.blade.matrixWorld.clone(),i=this.S.snap(t);return this.swordLen=i.Lk,this.root.updateMatrixWorld(!0),{geo:i.frag,mat:i.mat,matrix:e.multiply(new Dt().makeTranslation(0,0,i.fragZ))}}kick(t){this.kv+=t}tip_(t){this.tiltV+=t}express(t,e=.8,i=1){this.exT.n=t,this.exT.t=e,this.exT.w=i}update(t){this.lean.position.y=0,this.kn!==this.knT&&(this.kn+=Math.max(-t/this.knD,Math.min(t/this.knD,this.knT-this.kn)));{let n=this.ex.value,r=this.exT,a=r.t>0;r.t-=t,this.blink-=t,this.blink<-.13&&(this.blink=1.6+Math.random()*3.4);let o=this.blink<0&&!(a&&r.n!==0)?1:0,l=(c,h,u)=>c+(h-c)*(1-Math.exp(-t*u));n.x=l(n.x,a&&r.n===0?r.w:0,a?22:7),n.y=l(n.y,a&&r.n===1?r.w:0,a?26:6),n.z=l(n.z,Math.max(o,a&&r.n===2?r.w:0),o||a?34:24)}this.mixer.update(t),this.chan&&this.pose(t);let e=5.5;this.kv+=(-e*e*this.kx-2*e*this.kv)*t,this.kx+=this.kv*t;let i=8;if(this.tiltV+=(-i*i*this.tilt-2*i*this.tiltV)*t,this.tilt+=this.tiltV*t,this.root.position.set(this.x+this.kx,this.y,this.z),this.root.rotation.y=(this.face>0?Math.PI/2:-Math.PI/2)+this.aim+this.trn,this.lean.rotation.x=-this.tilt,this.root.updateMatrixWorld(!0),!this.sampling&&this.chan&&(this.foe&&this.open(t),this.posture(t),this.gaze(t),this.neckLim(),this.trem>.001&&this.tremble(t),this.feet(t),this.kn>.001&&this.kneeling(),this.meet&&this.arm(t)),!this.sampling&&t>0){let n=this.bone.Hips,r=this._hw||(this._hw=new R);r.setFromMatrixPosition(n.matrixWorld),(!this._hl||this._hl.distanceTo(r)>.7)&&(this._hl=r.clone(),this._hv=new R);let a=95,o=11,l=Math.max(1,Math.ceil(t/.012)),c=t/l;for(let u=0;u<l;u++)this._hv.addScaledVector(r.clone().sub(this._hl),a*c).multiplyScalar(Math.max(0,1-o*c)),this._hl.addScaledVector(this._hv,c);let h=this._hl.clone().sub(r).clampLength(0,.11);h.y*=.5,this.drag.value.copy(h.applyQuaternion(this.root.getWorldQuaternion(new ce).invert()).divideScalar(this.root.scale.x||1)),this.hang(t);for(let u of this.ghosts)if(u.t<u.ttl){u.t+=t;let f=Math.min(1,u.t/u.ttl);u.me.material.opacity=u.op*(1-f)*(1-f),u.me.visible=f<1}}this.tassel&&!this.sampling&&this.tassel.update(t,this.sword.visible&&this.root.visible),this.tip.set(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld),this.base.set(0,0,-this.swordLen*.02).applyMatrix4(this.blade.matrixWorld)}open(t){let e=this.bone.Spine2.matrixWorld.elements,i=Math.hypot(e[8],e[10]);if(t<=0)return;this.dash&&(this.trn*=Math.exp(-t*20));let n=0;if(!this.swing&&!this.dash&&!this.down&&this.curName!=="roll"&&this.curName!=="hop"&&i>.35){let a=Math.atan2(e[8],e[10])-this.trn-(this.face>0?Math.PI/2:-Math.PI/2),o=(this.face>0?-1:1)*Math.atan2(Math.sin(a),Math.cos(a)),l=-.42,c=1.15,h=o<l?l-o:o>c?c-o:0;n=(this.face>0?-1:1)*Math.max(-1.9,Math.min(1.9,h))}let r=1-Math.exp(-t*(this.swing?13:9));this.trn+=(n-this.trn)*r,Math.abs(this.trn)<1e-4&&(this.trn=0)}posture(t){let e=this.bone,i=this.root.scale.x||1,n=R,r=f=>new n().setFromMatrixPosition(e[f].matrixWorld),a=this.swing||this.down||this.kn>.001||this.nod>.2||["fall","roll","heavy","duck"].includes(this.curName);if(this.pw=(this.pw||0)+((a?0:1)-(this.pw||0))*(1-Math.exp(-t*(a?16:11))),this.pw<.01)return;let o=r("Hips"),l=Math.max(0,this.hipY*.74-(o.y-this.y)/i)*this.pw;if(l>.004){let f=["Left","Right"].map(d=>r(d+"Foot")),p=["Left","Right"].map(d=>r(d+"Leg"));this.lean.position.y+=l,this.lean.updateMatrixWorld(!0),["Left","Right"].forEach((d,x)=>{let g=r(d+"UpLeg");f[x].y>this.y+.14*i||this.leg(e[d+"UpLeg"],e[d+"Leg"],e[d+"Foot"],f[x],p[x].sub(g).add(new n(this.face*.2*i,0,0)))}),this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}let c=r("Neck").sub(r("Hips")).normalize(),h=Math.acos(Math.max(-1,Math.min(1,c.y))),u=.42;if(h>u){let f=new n(0,1,0).lerp(c,.5).normalize(),p=new n(c.x,0,c.z).normalize(),d=u+(h-u)*.3;f.set(p.x*Math.sin(d),Math.cos(d),p.z*Math.sin(d));let x=r("RightHand"),g=r("RightForeArm").sub(r("RightArm"));if(this.turn(e.Spine,c,f,this.pw),e.RightHand&&this.sword.visible){let m=r("RightHand");this.leg(e.RightArm,e.RightForeArm,e.RightHand,x.lerp(m,.3),g)}this.keep(/^(Spine|RightArm|RightForeArm|RightHand)$/)}}neckLim(){let t=!1;for(let[e,i]of[["Neck",.95],["Head",1.12]]){let n=this.bone[e].quaternion,r=2*Math.acos(Math.min(1,Math.abs(n.w)));r>i&&(n.slerp(this._q1||(this._q1=new ce),1-i/r),t=!0)}t&&(this.bone.Neck.updateMatrixWorld(!0),this.keep(/^(Neck|Head)$/))}tremble(){let t=this.brT*9,e=this.bone.RightForeArm,i=this._qt||(this._qt=new ce),n=this._et||(this._et=new Qe);n.set(Math.sin(t*2.3)*.03*this.trem,Math.sin(t*3.1+1)*.035*this.trem,Math.sin(t*2.7+2)*.03*this.trem),e.quaternion.multiply(i.setFromEuler(n)),e.updateMatrixWorld(!0),this.keep(/^RightForeArm$/)}gaze(t){let e=this.bone.Neck,i=this.bone.Head,n=this.foe,r=R;if(!e||!i)return;let a=["hit","reel","heavy","fall","stagger","roll"].includes(this.curName),o=this.nod>.2||this.kn>.3||this.noGaze?0:a?.15:1;this.gz+=(o-this.gz)*(1-Math.exp(-t*(a?20:7)));let l=i.matrixWorld.elements,c=(this.bone.LeftArm.matrixWorld.elements[13]+this.bone.RightArm.matrixWorld.elements[13])/2,h=this.root.scale.x||1,u=Math.max(0,Math.min(1,(.075-(l[13]-c)/h)/.045));if(this.nk+=(u-this.nk)*(1-Math.exp(-t*10)),e.position.copy(this.neck0).multiplyScalar(1+.3*this.nk),e.updateMatrixWorld(!0),this.gz<.01)return;let f=new r().setFromMatrixPosition(i.matrixWorld),p=new r;if(n&&n.root.visible&&!this.away?(p.setFromMatrixPosition(n.bone.Head.matrixWorld).sub(f),p.x*this.face<.05&&p.set(this.face,0,0)):p.set(this.face,0,0),p.lengthSq()<1e-4)return;p.normalize(),p.z+=.16,p.y=Math.max(-.32,Math.min(.3,p.y))+.02,p.normalize();let d=()=>new r().setFromMatrixColumn(i.matrixWorld,2).normalize(),x=d().angleTo(p);if(x>2.3)return;let g=this.gz*(1-Math.max(0,(x-1.5)/.8)),m=1.05;this.turn(e,d(),p.clone(),g*.45,m*.5),this.turn(i,d(),p.clone(),g*.9,m*.75);let v=d(),y=new r().setFromMatrixColumn(i.matrixWorld,1),b=new r(0,1,0).addScaledVector(v,-v.y),M=y.addScaledVector(v,-y.dot(v));b.lengthSq()>.05&&M.lengthSq()>.05&&this.turn(i,M,b,g*.6,.6),this.keep(/^(Neck|Head)$/)}hang(t){let[e,i]=this.clothBones,n=R;if(!e&&!i)return;let r=this._hj||(this._hj=[[e,"a",.1,.9],[i&&"Left"+i,"l",.13,.82],[i&&"Right"+i,"r",.13,.82]].filter(u=>u[0]&&this.bone[u[0]]).map(([u,f,p,d])=>({b:this.bone[u],u:f,L:p,k:d,d:new n(0,-1,0),v:new n,p:null,pv:new n,q0:this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone[u])]}))),a=this.root.getWorldQuaternion(this._rq||(this._rq=new ce)).invert(),o=this._w1||(this._w1=new n),l=this._w2||(this._w2=new n),c=this._w3||(this._w3=new n),h=this._m1||(this._m1=new Dt);for(let u of r){o.setFromMatrixPosition(u.b.matrixWorld),(!u.p||u.p.distanceTo(o)>.6)&&(u.p=o.clone(),u.pv.set(0,0,0)),l.copy(o).sub(u.p).divideScalar(Math.max(t,1/240)).clampLength(0,9),u.p.copy(o),u.pv.lerp(l,.6),c.set(0,-1,0).addScaledVector(u.pv,-.42),c.x+=(this.windX||0)*.5,c.normalize();let f=130,p=11,d=Math.max(1,Math.ceil(t/.01)),x=t/d;for(let g=0;g<d;g++)u.v.addScaledVector(l.copy(c).sub(u.d),f*x).multiplyScalar(Math.max(0,1-p*x)),u.d.addScaledVector(u.v,x),u.d.lengthSq()>1e-6&&u.d.normalize();l.set(0,-1,0).transformDirection(h.multiplyMatrices(u.b.matrixWorld,u.q0)),c.copy(u.d).multiplyScalar(1).sub(l).multiplyScalar(u.k),this.hangU[u.u].value.copy(c.applyQuaternion(a))}}leg(t,e,i,n,r){let a=R,o=ce,l=new a().setFromMatrixPosition(t.matrixWorld),c=new a().setFromMatrixPosition(e.matrixWorld),h=new a().setFromMatrixPosition(i.matrixWorld),u=i.getWorldQuaternion(new o),f=l.distanceTo(c),p=c.distanceTo(h),d=n.clone().sub(l),x=Math.min(d.length(),(f+p)*.998);d.normalize(),n=l.clone().addScaledVector(d,x);let g=r.clone().addScaledVector(d,-r.dot(d)).normalize(),m=Math.max(-1,Math.min(1,(f*f+x*x-p*p)/(2*f*x||1))),v=l.clone().addScaledVector(d,f*m).addScaledVector(g,f*Math.sqrt(1-m*m));this.turn(t,c.sub(l),v.sub(l)),c.setFromMatrixPosition(e.matrixWorld),h.setFromMatrixPosition(i.matrixWorld),this.turn(e,h.sub(c),n.sub(c)),i.quaternion.copy(e.getWorldQuaternion(new o).invert().multiply(u)),i.updateMatrixWorld(!0)}turn(t,e,i,n=1,r=9){let a=ce,o=new a().setFromUnitVectors(e.normalize(),i.normalize()),l=2*Math.acos(Math.min(1,Math.abs(o.w)));n*=Math.min(1,r/(l||1)),n<1&&o.slerp(new a,1-n);let c=t.parent.getWorldQuaternion(new a);t.quaternion.premultiply(c).premultiply(o).premultiply(c.invert()),t.updateMatrixWorld(!0)}keep(t){for(let e of this.chan)e.isQ&&t.test(e.o.name)&&e.out.copy(e.o.quaternion)}kneel(t=1,e=.5){this.knT=t,this.knD=e}kneeling(){let t=R,e=this.root.scale.x,i=this.kn*this.kn*(3-2*this.kn),n=this.bone,r=g=>new t().setFromMatrixPosition(n[g].matrixWorld),a=this.root.rotation.y,o=new t(Math.sin(a),0,Math.cos(a)),l=new t(0,1,0),c=g=>r(g+"Foot").sub(r("Hips")).dot(o),h=this.knF||(this.knF=c("Left")>c("Right")?"Left":"Right"),u=h==="Left"?"Right":"Left",f=r("LeftUpLeg").distanceTo(r("LeftLeg")),p=r("LeftLeg").distanceTo(r("LeftFoot")),d={};for(let g of["Left","Right"])d[g]=r(g+"Foot");let x=Math.min(r("LeftUpLeg").y,r("RightUpLeg").y);this.lean.position.y=Math.min(0,(f*.99+.035*e+this.y-x)*i)/e,this.lean.updateMatrixWorld(!0);for(let g of[h,u]){let m=n[g+"UpLeg"],v=n[g+"Leg"],y=n[g+"Foot"],b=r(g+"UpLeg"),M=r(g+"Leg").sub(b).normalize(),S=g===h?b.clone().addScaledVector(o,f*.86).setY(this.y+.05*e):b.clone().addScaledVector(o,-p*.82).setY(this.y+.045*e),_=M.lerp(g===h?o.clone().addScaledVector(l,.5):o.clone().addScaledVector(l,-.9),i);this.leg(m,v,y,d[g].lerp(S,i),_),g===u&&this.turn(y,o.clone(),o.clone().multiplyScalar(.25).addScaledVector(l,-1),i*.9)}this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}arm(t){let e=this.meet,i=R;e.t=(e.t||0)+t;let n=e.t<e.a?e.t/e.a:e.hold?1:1-(e.t-e.a)/e.b;if(n<=0){this.meet=null;return}let r=n*n*(3-2*n),a=this.bone.RightArm,o=this.bone.RightForeArm;if(!a||!this.sword.visible)return;let l=()=>[new i(0,0,this.swordLen*.3).applyMatrix4(this.blade.matrixWorld),new i(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld)],c=e.at();if(c){for(let h=0;h<3;h++){let[u,f]=l(),p,d;if(c.isVector3)p=c.clone(),d=e.tip?f:u.clone().lerp(f,.6);else{let m=9;for(let v=0;v<=12;v++){let y=c[0].clone().lerp(c[1],v/12),b=f.clone().sub(u),M=u.clone().addScaledVector(b,Math.max(0,Math.min(1,y.clone().sub(u).dot(b)/(b.lengthSq()||1)))),S=y.distanceTo(M)+Math.abs(v/12-.55)*.05;S<m&&(m=S,p=y,d=M)}}let x=h===1?o:a,g=new i().setFromMatrixPosition(x.matrixWorld);this.turn(x,d.clone().sub(g),p.clone().sub(g),r,e.lim||.5)}this.keep(/^Right(Arm|ForeArm)$/)}}feet(t){let e=R,i=ce,n=this.root.scale.x||1,r=this._ft||(this._ft=[0,1].map(()=>({on:!1,L:new e,o:new e,t:1}))),a=this.down||this.kn>0||["fall","roll","leap","stagger","broad"].includes(this.curName),o=this.root.position.x;this._rx!==void 0&&Math.abs(o-this._rx)>.4&&r.forEach(h=>{h.on=!1,h.t=1}),this._rx=o;let l=this._fv||(this._fv=Array.from({length:8},()=>new e)),c=this._fq||(this._fq=Array.from({length:4},()=>new i));["Left","Right"].forEach((h,u)=>{let f=this.bone[h+"UpLeg"],p=this.bone[h+"Leg"],d=this.bone[h+"Foot"],x=r[u];if(!f||!p||!d)return;let[g,m,v,y,b,M,S,_]=l;g.setFromMatrixPosition(f.matrixWorld),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(d.matrixWorld),(x.h===void 0||v.y<x.h)&&(x.h=Math.max(.02*n,v.y));let w=v.y<x.h+.045*n,C=Math.hypot(v.x-x.L.x,v.z-x.L.z);if(a){x.on=!1,x.t=1;return}if(x.on&&(v.y>x.h+.075*n||C>.15*n)&&(x.on=!1,x.t=0,x.o.set(x.L.x-v.x,0,x.L.z-v.z),x.lift=v.y>x.h+.05*n?0:Math.min(.06,C*.35)*n),!x.on&&x.t<1&&(x.t=Math.min(1,x.t+t/.17)),!x.on&&x.t>=1&&w&&(x.on=!0,x.L.copy(v)),x.on)y.set(x.L.x,v.y,x.L.z);else if(x.t<1){let F=x.t,G=1-F*F*F*(10-15*F+6*F*F);y.copy(v).addScaledVector(x.o,G),y.y+=Math.sin(Math.PI*F)*(x.lift||0)}else return;if(y.distanceToSquared(v)<1e-7)return;let T=g.distanceTo(m),I=m.distanceTo(v);b.copy(y).sub(g);let D=b.length(),B=(T+I)*.998;if(b.divideScalar(D||1),D>B&&(D=B,y.copy(g).addScaledVector(b,D)),M.copy(m).sub(g),M.addScaledVector(b,-M.dot(b)),M.lengthSq()<1e-8)return;M.normalize();let L=Math.max(-1,Math.min(1,(T*T+D*D-I*I)/(2*T*D||1)));S.copy(g).addScaledVector(b,T*L).addScaledVector(M,T*Math.sqrt(1-L*L));let[z,X,H,et]=c;d.getWorldQuaternion(H);let U=(F,G,it)=>{z.setFromUnitVectors(G.normalize(),it.normalize()),F.parent.getWorldQuaternion(X),F.quaternion.premultiply(X).premultiply(z).premultiply(X.invert()),F.updateMatrixWorld(!0)};U(f,_.copy(m).sub(g),b.copy(S).sub(g)),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(d.matrixWorld),U(p,_.copy(v).sub(m),b.copy(y).sub(m)),p.getWorldQuaternion(et),d.quaternion.copy(et.invert().multiply(H)),d.updateMatrixWorld(!0),this._lc||(this._lc=this.chan.filter(F=>/^(Left|Right)(UpLeg|Leg|Foot)$/.test(F.o.name)));for(let F of this._lc)F.out.copy(F.o.quaternion)})}dispose(){(this.subs||[]).forEach(t=>t.dispose()),this.shell&&this.shell.material.dispose(),this.lining&&this.lining.material.dispose(),this.ghosts.forEach(t=>{t.me.removeFromParent(),t.me.material.dispose(),t.sk.dispose()}),this.mesh.geometry.dispose(),this.mat.dispose(),this.mat.map&&this.mat.map.dispose()}};var Gd="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",vl={transparent:!0,depthWrite:!1,blending:xo,blendSrc:Kr,blendDst:Ws,blendSrcAlpha:Kr,blendDstAlpha:Ws};function Ki(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let r=new _i(n);return i&&(r.colorSpace=Me),r}var rs=s=>()=>(s=(s*9301+49297)%233280)/233280,qt={dot:0,spark:1,petal:2,maple:3,bamboo:4,snow:5,smoke:6,drop:7,shard:8,blossom:9},kb=()=>Ki(512,512,s=>{let t=(n,r)=>{s.save(),s.beginPath(),s.rect(n%4*128,(n>>2)*128,128,128),s.clip(),s.translate(n%4*128+64,(n>>2)*128+64),r(),s.restore()},e=(n,r)=>{let a=s.createRadialGradient(0,0,0,0,0,n);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},i=rs(9);t(0,()=>{s.fillStyle=e(60,[[0,"#fff"],[.35,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128)}),t(1,()=>{s.scale(1,.2),s.fillStyle=e(60,[[0,"#fff"],[.5,"rgba(255,255,255,.9)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-320,128,640)}),t(2,()=>{let n=s.createLinearGradient(0,-50,0,50);n.addColorStop(0,"#fff"),n.addColorStop(1,"#d9a9b6"),s.fillStyle=n,s.beginPath(),s.moveTo(0,50),s.bezierCurveTo(-52,14,-34,-52,-6,-44),s.lineTo(0,-34),s.lineTo(8,-45),s.bezierCurveTo(36,-50,50,14,0,50),s.fill()}),t(3,()=>{s.fillStyle="#fff",s.beginPath();for(let n=0;n<7;n++){let r=-Math.PI/2+(n-3)*.62,a=[26,40,48,56,48,40,26][n];s.lineTo(Math.cos(r-.2)*20,Math.sin(r-.2)*20+8),s.lineTo(Math.cos(r-.07)*a*.8,Math.sin(r-.07)*a*.8+8),s.lineTo(Math.cos(r)*a,Math.sin(r)*a+8),s.lineTo(Math.cos(r+.1)*a*.72,Math.sin(r+.1)*a*.72+8)}s.lineTo(3,14),s.lineTo(4,54),s.lineTo(-3,54),s.lineTo(-3,14),s.fill(),s.strokeStyle="rgba(70,30,10,.4)",s.lineWidth=2;for(let n=1;n<6;n++){let r=-Math.PI/2+(n-3)*.62;s.beginPath(),s.moveTo(0,14),s.lineTo(Math.cos(r)*40,Math.sin(r)*40+8),s.stroke()}}),t(4,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-58,0),s.quadraticCurveTo(-10,-17,58,0),s.quadraticCurveTo(-10,15,-58,0),s.fill(),s.strokeStyle="rgba(20,50,40,.5)",s.beginPath(),s.moveTo(-56,0),s.lineTo(54,0),s.stroke()}),t(5,()=>{for(let n=0;n<6;n++){let r=(i()-.5)*26,a=(i()-.5)*26;s.save(),s.translate(r,a),s.fillStyle=e(34,[[0,"rgba(255,255,255,.85)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(6,()=>{for(let n=0;n<22;n++){s.save(),s.translate((i()-.5)*58,(i()-.5)*58);let r=14+i()*18;s.fillStyle=e(r,[[0,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(7,()=>{s.fillStyle="#fff",s.beginPath(),s.ellipse(8,0,26,18,0,0,7),s.fill(),s.beginPath(),s.moveTo(8,-17),s.quadraticCurveTo(-34,-5,-56,0),s.quadraticCurveTo(-34,5,8,17),s.fill()}),t(8,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-40,8),s.lineTo(-6,-26),s.lineTo(42,-8),s.lineTo(18,24),s.fill(),s.fillStyle="rgba(0,0,0,.35)",s.beginPath(),s.moveTo(-40,8),s.lineTo(18,24),s.lineTo(-2,0),s.fill()}),t(9,()=>{for(let n=0;n<5;n++){s.rotate(1.2566);let r=s.createRadialGradient(0,-30,4,0,-30,34);r.addColorStop(0,"#fff"),r.addColorStop(1,"#e8a0b0"),s.fillStyle=r,s.beginPath(),s.ellipse(0,-31,23,27,0,0,7),s.fill()}s.fillStyle="#ffe28a",s.beginPath(),s.arc(0,0,9,0,7),s.fill()})}),_l=class{constructor(t,e=900){this.max=e;let i=a=>new Float32Array(e*a);this.pos=i(3),this.vel=i(3),this.col=i(4),this.par=i(4),this.mix=i(3),this.life=i(1).fill(-1),this.ttl=i(1),this.grav=i(1),this.drag=i(1),this.amb=new Uint8Array(e),this.base=i(1),this.spin=i(1),this.grow=i(1),this.s0=i(1),this.flip=i(1);let n=new Xr;n.setAttribute("position",new Jt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=(a,o,l)=>{let c=new wn(o,l);return c.setUsage(na),n.setAttribute(a,c),c};this.dirty=[r("iPos",this.pos,3),r("iVel",this.vel,3),r("iCol",this.col,4),r("iPar",this.par,4),r("iMix",this.mix,3)],n.instanceCount=0,this.g=n,this.mat=new Ae(Object.assign({},vl,{uniforms:{map:{value:kb()}},vertexShader:`attribute vec3 iPos, iVel, iMix; attribute vec4 iCol, iPar; varying vec2 vU; varying vec4 vC; varying float vA;
        void main(){ vec4 mv = viewMatrix * vec4(iPos, 1.0); float z = -mv.z, s = min(iPar.x, z * .16); vec2 q = position.xy;
          if (iPar.w > 0.0) { vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz; float sp = length(v.xy); vec2 d = sp > 1e-3 ? v.xy / sp : vec2(1.0, 0.0); mv.xy += d * q.x * (s + min(sp * iPar.w, 1.1)) + vec2(-d.y, d.x) * q.y * s; }
          else { q.x *= iMix.z; float c = cos(iPar.y), n = sin(iPar.y); mv.xy += mat2(c, n, -n, c) * q * s; }
          float t = iPar.z; vec2 cell = vec2(mod(t, 4.0), 3.0 - floor(t / 4.0)); vU = (cell + position.xy * .96 + .5) / 4.0; vC = vec4(pow(iCol.rgb, vec3(2.2)) * iMix.y, iCol.a * smoothstep(.4, 1.0, z)); vA = iMix.x; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vU; varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); float a = t.a * vC.a; if (a < .003) discard; gl_FragColor = vec4(t.rgb * vC.rgb * a, a * (1.0 - vA)); }"})),this.points=new Tt(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.cursor=0}spawn(t,e,i,n,r,a=0,o=0,l=0,c={}){let h=this.cursor;for(let u=0;u<this.max&&!(this.life[h]<0);u++)h=(h+1)%this.max;return this.cursor=(h+1)%this.max,this.pos.set(t,h*3),this.vel.set(e,h*3),this.col.set(i,h*4),this.life[h]=0,this.ttl[h]=r,this.grav[h]=a,this.drag[h]=o,this.amb[h]=l,this.base[h]=i[3],this.s0[h]=n*.62,this.grow[h]=c.grow||0,this.spin[h]=c.spin||0,this.flip[h]=c.flip||0,this.par.set([n*.62,c.rot===void 0?Math.random()*6.283:c.rot,c.tile||0,c.stretch||0],h*4),this.mix.set([c.add===void 0?0:c.add,c.glow||1,1],h*3),h}kill(t){this.life[t]=-1,this.col[t*4+3]=0}burst(t,e,i){for(let n=0;n<e;n++){let r=Math.random()*6.283,a=Math.acos(2*Math.random()-1),o=i.speed*(.25+Math.random()*1),l=i.dir||[0,0,0],c=i.jit||0;this.spawn([t.x+(Math.random()-.5)*c,t.y+(Math.random()-.5)*c,t.z+(Math.random()-.5)*c],[Math.sin(a)*Math.cos(r)*o+l[0]*(.5+Math.random()),Math.abs(Math.cos(a))*o*(i.up===void 0?1:i.up)+l[1]*(.5+Math.random()),Math.sin(a)*Math.sin(r)*o+l[2]],i.color,i.size*(.6+Math.random()*.8),i.ttl*(.5+Math.random()*.8),i.grav||0,i.drag||0,0,i)}}update(t,e=0){let i=this.pos,n=this.vel,r=this.col,a=0;for(let o=0;o<this.max;o++){if(this.life[o]<0)continue;this.life[o]+=t;let l=this.life[o]/this.ttl[o],c=o*3;if(l>=1){this.life[o]=-1,r[o*4+3]=0,i[c+1]=-99;continue}n[c+1]-=this.grav[o]*t;let h=Math.exp(-this.drag[o]*t);n[c]*=h,n[c+1]*=h,n[c+2]*=h;let u=this.amb[o],f=u?e+Math.sin(this.life[o]*2+o)*.1:0;i[c]+=(n[c]+f)*t,i[c+1]+=n[c+1]*t,i[c+2]+=(n[c+2]+(u?Math.cos(this.life[o]*1.7+o*2)*.06:0))*t,i[c+1]<.012&&n[c+1]<0&&this.par[o*4+2]>1&&(i[c+1]=.012,n[c]*=.82,n[c+2]*=.82,n[c+1]=0,this.spin[o]*=.8,this.flip[o]*=.9),this.par[o*4+1]+=this.spin[o]*t,this.par[o*4]=this.s0[o]*(1+this.grow[o]*this.life[o]),this.mix[c+2]=this.flip[o]?Math.cos(this.life[o]*this.flip[o]+o)*.85+.15:1,r[o*4+3]=this.base[o]*(u?Math.min(1,l*6)*Math.min(1,(1-l)*6):1-l*l),a=o+1}this.g.instanceCount=a,this.dirty.forEach(o=>{o.needsUpdate=!0})}clear(){this.life.fill(-1),this.g.instanceCount=0}dispose(){this.g.dispose(),this.mat.uniforms.map.value.dispose(),this.mat.dispose(),this.points.removeFromParent()}},Ob=()=>{let s=Ki(512,128,(t,e,i)=>{let n=rs(41);t.fillStyle="#000",t.fillRect(0,0,e,i);for(let r=0;r<420;r++){let a=n()*i,o=n()*e,l=60+n()*380,c=.05+n()*.22;t.strokeStyle="rgba(255,255,255,"+c+")",t.lineWidth=.6+n()*3.2;for(let h of[0,-e])t.beginPath(),t.moveTo(o+h,a),t.lineTo(o+h+l,a+(n()-.5)*3),t.stroke()}},!1);return s.wrapS=Ai,s},Vd=null,nh=()=>Vd||(Vd=Ob()),yl=class{constructor(t){this.scene=t,this.items=[],this.pool=[],this.mat=new Ae(Object.assign({},vl,{side:ge,uniforms:{uC:{value:new Lt},uA:{value:1},uG:{value:1},uE:{value:0},uDark:{value:0},uS:{value:0},map:{value:nh()}},vertexShader:"attribute vec2 uv2; varying vec2 vU; void main(){ vU = uv2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uC; uniform float uA, uG, uE, uDark, uS; uniform sampler2D map; varying vec2 vU;
        void main(){ float x = clamp(vU.x, 0.0, 1.0), y = clamp(vU.y, 0.0, 1.0); float b = texture2D(map, vec2(x * .55 + uS, y)).r, al = pow(x, 1.25);
          float edge = 1.0 - smoothstep(.94, 1.0, y), core = exp(-pow((y - .9) / .055, 2.0)) * smoothstep(0.0, .45, x), body = smoothstep(.3, .92, y) * edge;
          float br = smoothstep(.18 + (1.0 - x) * .5 + uE, .55 + (1.0 - x) * .4 + uE, b + y * .28 + x * .18);
          float w = body * br * al * (1.0 - uE), k = core * al * (1.0 - uE * uE);
          vec3 lit = uC * w * .26 * uG + mix(uC, vec3(1.0), .7) * k * 1.4 * uG; float ink = uDark * clamp(w * 1.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(lit, vec3(.012, .008, .02) * ink + uC * (k * 1.5 + w * (1.0 - br) * .3) * uG, uDark) * uA, clamp(mix(w * .2 + k * .5, ink * .74, uDark), 0.0, 1.0) * uA); }`}))}add(t,e,i,n={}){let r=i.length+2,a=new ve;a.setAttribute("position",new Jt(new Float32Array(r*6),3).setUsage(na)),a.setAttribute("uv2",new Jt(new Float32Array(r*4),2).setUsage(na));let o=[];for(let u=0;u<r-1;u++){let f=u*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}a.setIndex(o),a.setDrawRange(0,0);let l=this.pool.pop()||this.fresh(),c=l.uniforms;c.uC.value.set(n.color===void 0?16777215:n.color),c.uA.value=n.a||1,c.uG.value=n.glow||1,c.uDark.value=n.dark?1:0,c.uE.value=0,c.uS.value=Math.random();let h=new Tt(a,l);h.frustumCulled=!1,h.renderOrder=5,this.scene.add(h),this.items.push({f:t,clip:e,pts:i,mesh:h,stop:n.stop,tail:n.tail||.15,tau:i[0].t,e:0,wo:new R,wi:new R,cool:this.next=!this.next})}fresh(){let t=this.mat.clone();return t.uniforms.map.value=nh(),t}update(t){for(let e=this.items.length-1;e>=0;e--){let i=this.items[e],n=i.f,r=i.pts;i.tau=n.curName===i.clip&&n.cur?n.cur.time:i.tau+t;let a=Math.min(i.tau,i.stop,r[r.length-1].t);(i.tau>a+1e-4||n.curName===i.clip&&n.cur&&n.cur.paused)&&(i.e+=t/.2),i.mesh.material.uniforms.uE.value=Math.min(1,i.e);let o=Math.max(r[0].t,i.tau-i.tail,i.tau>a?a-i.tail+(i.tau-a)*1.2:-1);if(o>=a-1e-4||i.e>=1){i.tau>r[0].t+.01?(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),this.pool.push(i.mesh.material),this.items.splice(e,1)):i.mesh.geometry.setDrawRange(0,0);continue}let l=d=>{let x=0;for(;x<r.length-2&&r[x+1].t<d;)x++;let g=r[x],m=r[x+1],v=Math.max(0,Math.min(1,(d-g.t)/(m.t-g.t||1)));return[g.o.clone().lerp(m.o,v),g.i.clone().lerp(m.i,v)]},c=[l(o)];for(let d of r)d.t>o&&d.t<a&&c.push([d.o,d.i]);c.push(l(a));let h=n.root.matrixWorld,u=i.mesh.geometry.attributes.position.array,f=i.mesh.geometry.attributes.uv2.array,p=c.length;for(let d=0;d<p;d++){i.wo.copy(c[d][0]).applyMatrix4(h),i.wi.copy(c[d][1]).applyMatrix4(h),u.set([i.wi.x,i.wi.y,i.wi.z,i.wo.x,i.wo.y,i.wo.z],d*6);let x=d/(p-1);f.set([x,0,x,1],d*4)}i.mesh.geometry.attributes.position.needsUpdate=!0,i.mesh.geometry.attributes.uv2.needsUpdate=!0,i.mesh.geometry.setDrawRange(0,(p-1)*6)}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.items.length=0,this.pool.forEach(t=>t.dispose()),this.pool.length=0}warm(){let t=this.pool.pop()||this.fresh();return this.pool.push(t),[t]}},Bb=()=>Ki(256,256,(s,t,e)=>{s.translate(t/2,e/2);for(let i=0;i<26;i++){let n=96+i*.9,r=.05+i*.012;s.strokeStyle="rgba(255,255,255,"+r+")",s.lineWidth=26-i,s.lineCap="round",s.beginPath(),s.arc(-18+i*.5,0,n,-1.15,1.15),s.stroke()}}),ih=s=>Ki(256,256,(t,e,i)=>{let n=rs(s);t.fillStyle="#0b0908",t.translate(e/2,i/2);for(let r=0;r<26;r++){let a=n()*6.283,o=n()*n()*80,l=26*(1-o/110)*(.4+n());t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,l*1.5,l*(.5+n()*.4),a,0,6.283),t.fill()}for(let r=0;r<46;r++){let a=n()*6.283,o=50+n()*72;t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,2+n()*8,1+n()*3,a,0,6.283),t.fill()}}),Wd=s=>Ki(512,512,(t,e)=>{let i=rs(s);t.translate(e/2,e/2);for(let r=0;r<22;r++){let a=r/22*6.283+(i()-.5)*.25,o=r%5===0?236:70+i()*120,l=r%5===0?.034:.02+i()*.03,c=t.createLinearGradient(0,0,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.6,"rgba(255,255,255,.7)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(Math.cos(a-1.57)*o*l,Math.sin(a-1.57)*o*l),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.lineTo(Math.cos(a+1.57)*o*l,Math.sin(a+1.57)*o*l),t.fill()}let n=t.createRadialGradient(0,0,0,0,0,62);n.addColorStop(0,"#fff"),n.addColorStop(.4,"rgba(255,255,255,.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-90,-90,180,180)}),zb=()=>Ki(128,128,(s,t,e)=>{let i=s.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"#fff"),i.addColorStop(.2,"rgba(255,255,255,.55)"),i.addColorStop(.5,"rgba(255,255,255,.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}),Hb=()=>Ki(512,64,(s,t,e)=>{for(let i=0;i<3;i++){let n=[12,5,2][i],r=s.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,255,255,"+[.25,.7,1][i]+")"),r.addColorStop(.72,"rgba(255,255,255,"+[.25,.8,1][i]+")"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.beginPath(),s.moveTo(0,e/2),s.quadraticCurveTo(t*.6,e/2-n*2,t,e/2),s.quadraticCurveTo(t*.6,e/2+n*2,0,e/2),s.fill()}}),Gb=()=>Ki(512,512,(s,t,e)=>{let i=rs(3);s.translate(t/2,e/2);for(let n=0;n<130;n++){let r=196+i()*46,a=i()*6.283,o=.3+i()*1.5;s.strokeStyle="rgba(255,255,255,"+(.06+i()*.26)+")",s.lineWidth=.8+i()*5,s.beginPath(),s.arc(0,0,r,a,a+o),s.stroke()}}),qd=s=>Ki(512,512,(t,e,i)=>{let n=rs(s);t.translate(e/2,i/2);let r=(o,l,c,h,u,f)=>{let p=o,d=l;t.lineCap="round";for(let x=0;x<f;x++){c+=(n()-.5)*.8;let g=h/f,m=p+Math.cos(c)*g,v=d+Math.sin(c)*g;t.lineWidth=Math.max(.6,u*(1-x/f)),t.beginPath(),t.moveTo(p,d),t.lineTo(m,v),t.stroke(),u>2&&n()<.42&&r(m,v,c+(n()<.5?-1:1)*(.5+n()*.6),h*.38,u*.55,4),p=m,d=v}},a=9;for(let[o,l]of[["rgba(255,255,255,.2)",3],["rgba(10,7,6,.92)",0]]){let c=n;t.save(),t.translate(l*.6,l),t.strokeStyle=o;let h=rs(s+5);for(let u=0;u<a;u++)r(Math.cos(u/a*6.283)*8,Math.sin(u/a*6.283)*8,u/a*6.283+(h()-.5)*.4,130+h()*110,9,9);t.restore()}t.fillStyle="rgba(10,7,6,.85)",t.beginPath();for(let o=0;o<11;o++){let l=o/11*6.283,c=16+n()*18;t.lineTo(Math.cos(l)*c,Math.sin(l)*c)}t.fill()}),Vb={ring:1,crack:1},Xd={splat:1,crack:1,gash:1},Ml=class{constructor(t){this.scene=t,this.items=[],this.pool={},this.tex={crescent:Bb(),ring:Gb(),flare:zb(),cut:Hb(),star:[Wd(5),Wd(23)],splat:[ih(7),ih(31),ih(113)],crack:[qd(3),qd(57)]},this.tex.gash=this.tex.cut,this.plane=new Ce(1,1),this.tex.blob=Ki(128,128,(e,i,n)=>{let r=e.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(0,0,0,.6)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(0,0,i,n)})}add(t,e,i={}){let n=this.mat(t,!!i.front),r=this.tex[t];n.map=Array.isArray(r)?r[Math.random()*r.length|0]:r,n.color.set(i.color===void 0?16777215:i.color).multiplyScalar(Xd[t]?1:i.glow||1.8),n.opacity=0;let a=new Tt(this.plane,n),o=!!Vb[t];a.position.copy(e),a.renderOrder=t==="splat"?3:t==="crack"?-8:6,o&&(a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.283),a.scale.setScalar(.001),this.scene.add(a);let l=i.follow;this.items.push({mesh:a,kind:t,follow:l,fx0:l?l.x+l.kx:0,px:e.x,t:-(i.delay||0),ttl:i.ttl||.3,s0:i.s0===void 0?.3:i.s0,s1:i.s1||1.2,sx:i.sx||1,thin:i.thin||0,roll:i.roll===void 0?Math.random()*6.283:i.roll,a:i.a===void 0?1:i.a,hold:i.hold||0,flat:o})}mat(t,e){let i=t+(e?"F":""),n=this.pool[i]||(this.pool[i]=[]),r=this.tex[t],a=n.pop()||new De({map:Array.isArray(r)?r[0]:r,transparent:!0,depthWrite:!1,depthTest:t!=="splat"&&!e,blending:Xd[t]?Cn:Ii,side:ge});return a.userData.key=i,a}give(t){(this.pool[t.userData.key]||(this.pool[t.userData.key]=[])).push(t)}warm(){let t=[];for(let e of["crescent","ring","splat","star","flare","cut","crack","gash"])for(let i of[!1,!0]){let n=this.mat(e,i);this.give(n),t.push(n)}return t}update(t,e){for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];if(n.t+=t,n.t<0)continue;let r=n.t/n.ttl;if(r>=1){this.scene.remove(n.mesh),this.give(n.mesh.material),this.items.splice(i,1);continue}let a=1-Math.pow(1-r,4),o=n.s0+(n.s1-n.s0)*a;n.mesh.scale.set(o*n.sx,o*(n.kind==="cut"||n.kind==="gash"?.125:1)*(n.thin?Math.max(.02,1-r*n.thin):1),1);let l=n.hold?Math.min(1,(1-r)/(1-n.hold)):n.kind==="splat"?Math.min(1,(1-r)*2.2):1-r*r;n.mesh.material.opacity=n.a*l,n.follow&&(n.mesh.position.x=n.px+(n.follow.x+n.follow.kx-n.fx0)),n.flat||(n.mesh.quaternion.copy(e.quaternion),n.mesh.rotateZ(n.roll))}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.material.dispose();this.items.length=0;for(let t in this.pool)this.pool[t].forEach(e=>e.dispose());this.pool={},new Set(Object.values(this.tex).flat()).forEach(t=>t.dispose())}},wl=class{constructor(t){this.scene=t,this.items=[],this.t={value:0}}mk(t,e,i={}){return new Ae(Object.assign({},vl,{side:ge,uniforms:Object.assign({uT:this.t,map:{value:nh()},uK:{value:0},uC:{value:new Lt(16777215)},uC2:{value:new Lt(16777215)}},e),vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT, uK; uniform vec3 uC, uC2; uniform sampler2D map; ${Gd} ${t}`},i))}push(t,e,i){t.frustumCulled=!1,t.renderOrder=6,this.scene.add(t);let n={mesh:t,t:0,ttl:e,fn:i};return this.items.push(n),i(0,0,n),n}wind(t,e,i,n,r={}){let o=r.n||4,l=Math.sign(e-t)||1,c=Math.abs(e-t);for(let h=0;h<o;h++){let u=new ve,f=new Float32Array(264),p=new Float32Array(176),d=[],x=h/o*6.283+(r.ph||0),g=(r.r||.42)*(.75+h%3*.22),m=(r.w||.13)*(1.3-h%2*.5),v=r.turns||1.35;for(let b=0;b<44;b++){let M=b/43,S=x+M*6.283*v,_=g*(.35+.65*Math.sin(Math.min(1,M*1.35)*Math.PI*.72));for(let w of[0,1]){let C=_+(w-.5)*m*Math.sin(M*Math.PI);f.set([t+l*c*(M+(w-.5)*.03),i+Math.sin(S)*C,Math.cos(S)*C],(b*2+w)*3),p.set([M,w],(b*2+w)*2)}if(b){let w=b*2;d.push(w-2,w-1,w,w-1,w+1,w)}}u.setAttribute("position",new Jt(f,3)),u.setAttribute("uv",new Jt(p,2)),u.setIndex(d);let y=this.mk("void main(){ float hd = uK * 1.75, x = vU.x; float a = smoothstep(hd, hd - .06, x) * smoothstep(hd - .85, hd - .1, x); float b = texture2D(map, vec2(x * 1.1 - uT * .9, vU.y)).r; float e = sin(vU.y * 3.1416); a *= e * smoothstep(.12, .5, b + e * .22) * (1.0 - smoothstep(.75, 1.0, uK)) * smoothstep(.7, 1.9, vD); gl_FragColor = vec4(mix(uC * .75, vec3(.92, .98, 1.0), b * b * .5) * a * .85, a * .3); }");y.uniforms.uC.value.set(n),this.push(new Tt(u,y),(r.ttl||.7)+h*.05,b=>{y.uniforms.uK.value=b})}}lance(t,e,i,n={}){let r=this.mk("void main(){ float x = vU.x, y = abs(vU.y - .5) * 2.0; float hd = min(1.0, uK * 5.0), fo = 1.0 - smoothstep(.35, 1.0, uK); float n = nn(vec2(x * 7.0 - uT * 16.0, vU.y * 5.0)), taper = smoothstep(0.0, .16, x) * (1.0 - smoothstep(.86, 1.0, x)); float w = (.5 + n * .3) * taper * fo; float core = 1.0 - smoothstep(w * .22, w * .4 + .001, y), body = 1.0 - smoothstep(w * .35, w + .001, y); float a = smoothstep(hd, hd - .04, x); float s = smoothstep(.45, .8, texture2D(map, vec2(x * 1.4 - uT * 3.0, vU.y)).r + .2) * (1.0 - y) * fo; gl_FragColor = vec4((vec3(1.0, .96, .86) * core * 1.9 + uC * body * 1.3 + uC * s * .6) * a, (core * .5 + body * .2) * a); }");r.uniforms.uC.value.set(i);let a=e.clone().sub(t),o=a.length(),l=new Ce(o,n.w||.75,1,1),c=new Tt(l,r);c.position.copy(t).lerp(e,.5),c.quaternion.setFromUnitVectors(new R(1,0,0),a.normalize());let h=new Tt(l,r);h.rotation.x=Math.PI/2,h.frustumCulled=!1,h.renderOrder=6,c.add(h),this.push(c,n.ttl||.55,u=>{r.uniforms.uK.value=u})}pillar(t,e,i={}){let n=i.h||2.2,r=(Math.random()*90).toFixed(2),a=this.mk("void main(){ float y = vU.y; float n0 = nn(vec2(y * 2.6 - uT * 3.2 + "+r+", 1.0)) - .5; float x = abs((vU.x - .5) * 2.0 + n0 * (.25 + y * .7)); float n = nn(vec2(vU.x * 6.0 + "+r+", y * 3.0 - uT * 5.5)) * .6 + nn(vec2(vU.x * 14.0, y * 8.0 - uT * 9.0)) * .4; float up = smoothstep(0.0, .2, uK), fo = 1.0 - smoothstep(.35, 1.0, uK); float w = (.62 * pow(1.0 - y, .7) + .12) * (.45 + n * .95) * mix(.35, 1.0, fo); float b = 1.0 - smoothstep(w * .35, w + .001, x); float t = 1.0 - smoothstep(up * 1.05 - .3, up * 1.05, y + (n - .5) * .35); float a = b * t * smoothstep(0.0, .03, y) * smoothstep(.02, .3, fo); float c = (1.0 - smoothstep(0.0, w * .42 + .001, x)) * t * (1.0 - y); vec3 k = mix(vec3(.10, .0, .01), uC * 1.35, smoothstep(.3, .75, n + c * .35)); gl_FragColor = vec4(k * a + vec3(1.5, .7, .3) * c * c * n * fo, a * .8); }");a.uniforms.uC.value.set(e);let o=new Ce(i.w||.8,n);o.translate(0,n/2,0);let l=new Tt(o,a);l.position.copy(t),this.push(l,i.ttl||.7,(c,h,u)=>{a.uniforms.uK.value=c,this.cam&&(l.rotation.y=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z))})}aura(t,e,i){let n=this.mk("void main(){ vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); float n = nn(vec2(p.x * 3.2, p.y * 3.0 - uT * 2.3)) * .6 + nn(vec2(p.x * 7.5 + 3.0, p.y * 6.5 - uT * 4.1)) * .4; float w = .46 * sqrt(max(0.0, 1.0 - p.y)) * (.72 + .28 * smoothstep(0.0, .15, p.y)) + (n - .5) * .5 * p.y; float d = abs(p.x) - w; float edge = exp(-abs(d) * 9.0) * smoothstep(.98, .5, p.y + (1.0 - n) * .4), in_ = smoothstep(0.0, -.35, d) * smoothstep(1.0, .3, p.y); float a = (edge * n * n * .8 + in_ * n * .4) * smoothstep(0.0, .06, p.y) * uK; gl_FragColor = vec4(mix(uC2, uC, smoothstep(.25, .8, n)) * a * 1.5, a * .3); }");n.uniforms.uC.value.set(e),n.uniforms.uC2.value.set(i||e);let r=new Ce(1.05,1.75);r.translate(0,.84,0);let a=new Tt(r,n),o={k:0,want:0};return this.push(a,1e9,(l,c)=>{if(o.k+=(o.want-o.k)*(1-Math.exp(-5*c)),n.uniforms.uK.value=o.k*.5,a.visible=o.k>.01,t.shU&&(t.shU.uK.value=o.k,t.shU.uT.value=this.t.value,t.shell.visible=o.k>.02),!this.cam)return;let h=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z),u=t.conf.scale;a.scale.setScalar(u*1.12),a.rotation.y=h,a.position.set(t.x+t.kx-Math.sin(h)*.7,0,t.z-Math.cos(h)*.7)}),this.items[this.items.length-1].mesh.renderOrder=1,o}dome(t,e,i={}){let n=new Ae(Object.assign({},vl,{side:ge,uniforms:{uT:this.t,uK:{value:0},uC:{value:new Lt(e)}},vertexShader:"varying vec3 vN, vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN, vV, vP; uniform float uT, uK; uniform vec3 uC; ${Gd} void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 4.0); float n = nn(vP.xy * 6.0 + uT); float a = f * (1.0 - uK) * (.6 + n * .7); gl_FragColor = vec4(uC * a * 1.2, a * .15); }`})),r=new Tt(new ai(1,28,16,0,6.2832,0,1.7),n);r.position.copy(t),this.push(r,i.ttl||.45,a=>{n.uniforms.uK.value=a,r.scale.setScalar((i.s0||.2)+((i.s1||1.6)-(i.s0||.2))*(1-Math.pow(1-a,3)))})}update(t,e){this.t.value+=t,this.cam=e;for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];n.t+=t,n.t>=n.ttl?(this.kill(n),this.items.splice(i,1)):n.fn(n.t/n.ttl,t,n)}}drop(){for(let t=this.items.length-1;t>=0;t--)this.items[t].ttl<1e8&&(this.kill(this.items[t]),this.items.splice(t,1))}kill(t){t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose()}warm(t){let e=this.items.length,i=new R(0,-9,0),n=new R(1,-9,0);return this.wind(0,1,-9,0,{n:1}),this.lance(i,n,0),this.pillar(i,0),this.dome(i,0),()=>{this.items.splice(e).forEach(r=>this.kill(r))}}clear(){this.items.forEach(t=>this.kill(t)),this.items.length=0}};var sh=.15,Sl=16,jd=.755,rh=.849,Kd=.74,Wb=(s,t=1)=>new Lt(s).multiplyScalar(t),fn={peak:{yh:.42,floor:"peak",tint:[1,.96,.9],far:6.2,sun:[2,1.5,-2.6],sunC:16763274,sunI:1.9,sky:16771535,gnd:9071184,amb:1.35,rim:[1.5,.82,.38],shadow:[.16,.09,.07],shA:.5,fx:"leaf",sh:[.95,.95,1.06],hi:[1.05,1,.94],sat:1.06,con:1.05,refl:0},bamboo:{yh:.55,floor:"bamboo",tint:[.8,.92,1.08],far:5,sun:[1.3,3,-2.2],sunC:11128063,sunI:1.6,sky:9417436,gnd:2768714,amb:1.15,rim:[.55,.95,1.6],shadow:[0,.02,.05],shA:.62,fx:"fly",sh:[.9,1,1.12],hi:[.97,1,1.06],sat:1.05,con:1.04,refl:0},arena:{yh:.46,floor:"arena",tint:[1,.98,.97],far:7,sun:[-2.4,3.2,1.9],sunC:16773336,sunI:1.65,sky:15397631,gnd:12034188,amb:1.3,rim:[1.1,.98,.86],shadow:[.18,.13,.16],shA:.44,fx:"petal",sh:[.94,.95,1.06],hi:[1.04,1,.96],sat:1.14,con:1.1,refl:.04},pavilion:{yh:.45,floor:"pavilion",tint:[.95,1,1.12],far:4.6,sun:[2.3,2.6,-2.4],sunC:12374271,sunI:1.7,sky:10466012,gnd:2828860,amb:1.1,rim:[.75,1,1.7],shadow:[0,0,.02],shA:.66,fx:"none",sh:[.92,.97,1.12],hi:[.98,1,1.05],sat:1,con:1.05,refl:.5},valley:{yh:.55,floor:"hall",tint:[1,1,1.02],far:5.4,sun:[-1.8,3,1.2],sunC:16774378,sunI:1.25,sky:15791359,gnd:11120832,amb:1.5,rim:[1,1.02,1.1],shadow:[.2,.22,.33],shA:.4,fx:"snow",sh:[.96,.98,1.05],hi:[1,1,1.01],sat:1.05,con:1.04,refl:.03},hall:{yh:.56,floor:"hall",tint:[.95,.96,1],far:7.6,sun:[-2,2.9,1.4],sunC:15922687,sunI:1.35,sky:15133946,gnd:10134198,amb:1.4,rim:[.95,1,1.15],shadow:[.17,.19,.3],shA:.46,fx:"snow",sh:[.95,.97,1.06],hi:[1,1,1.02],sat:1.04,con:1.07,refl:.05}},ah="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",Yi=s=>()=>(s=(s*9301+49297)%233280)/233280;function as(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new _i(i);return n.colorSpace=Me,n.anisotropy=4,n}var El=class{constructor(t,e,i,n,r,a={}){this.scene=t,this.A=fn[e]||fn.arena,this.key=fn[e]?e:"arena",this.group=new Oe,t.add(this.group),this.wind={value:0},this.time={value:0},this.gust=0,this.cut=[],this.flames=[],this.opt=a,this.backdrop(i,r),this.ground(n,i),this.mist();let o=this["p_"+this.key];o&&!a.bare&&o.call(this)}backdrop(t,e){let i=this.A,n=p=>{p.wrapS=p.wrapT=Ss,p.colorSpace=Me,p.generateMipmaps=!0,p.minFilter=Di,p.anisotropy=4,p.needsUpdate=!0};n(t),e&&e!==t&&n(e);let r=5,a=Math.PI/r,o=Math.tan(a)*Sl,l=.7,c=.2,h=[],u=Math.tan(a)/jd;for(let p=0;p<r;p++){let d=p<=r/2?p:p-r,x=Kd+(i.yh+l)*rh*Sl,g=Kd-(1-i.yh+c)*rh*Sl,m=new Ce(o*2,x-g),v=d*a*2,y=m.attributes.uv,b=new Float32Array(y.count*3);for(let M=0;M<y.count;M++){let S=y.getX(M),_=.5+(S-.5)*u;b.set([d?1:0,Math.abs(d)===1?d>0?S:1-S:1,1-_],M*3),y.setXY(M,d?(sh+(Math.abs(d)===2?1-S:S)*u)/(u+2*sh):_,y.getY(M)>.5?1+l:-c)}m.setAttribute("aE",new Jt(b,3)),m.translate(0,(g+x)/2,-Sl),m.rotateY(-v),h.push(m)}this.bgU={map:{value:t},side:{value:e||t},uBias:{value:0},uMul:{value:new R(1,1,1)}};let f=new Ae({uniforms:this.bgU,depthWrite:!1,side:ge,vertexShader:"attribute vec3 aE; varying vec3 vE; varying vec2 vU; void main(){ vU = uv; vE = aE; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; varying vec3 vE; uniform sampler2D map, side; uniform float uBias; uniform vec3 uMul;
        vec3 px(sampler2D t, float u, float lod){ float q = max(0.0, vU.y - 1.0); vec3 c = q < .15 ? textureLod(t, vec2(u, 1.0 - abs(1.0 - vU.y)), max(0.0, lod + min(4.0, q * 34.0))).rgb : vec3(0.0); if (q > 0.0) c = mix(c, textureLod(t, vec2(u, .88), 6.2).rgb, smoothstep(.0, .15, q)); return c; }
        void main(){ const float L = ${sh.toFixed(3)}, K = ${u.toFixed(5)}, T = K + 2.0 * L, E = (1.0 - K) * .5; vec3 c;
          vec2 sz = vec2(textureSize(map, 0)), gx = dFdx(vU) * sz, gy = dFdy(vU) * sz; float lod = .5 * log2(max(dot(gx, gx), dot(gy, gy)) + 1e-9) + uBias;   // \uB2E8\uACC4\uB294 \uD654\uBA74 \uD06C\uAE30\uB85C \uD55C \uBC88\uB9CC \uAD6C\uD55C\uB2E4(textureGrad \uB97C \uAC08\uB798\uB9C8\uB2E4 \uBD80\uB974\uBA74 \uB290\uB9AC\uB2E4)
          if (vE.x > .5) c = px(side, vU.x, lod + log2(T)); else if (vU.x > 1.0 - E - L) c = px(side, (vU.x - (1.0 - E - L)) / T, lod); else if (vU.x < E + L) c = px(side, (L + K + vU.x - E) / T, lod); else c = px(map, vU.x, lod);
        gl_FragColor = vec4(c * uMul, 1.0); }`});this.bg=new Tt(is(h),f),this.bg.renderOrder=-20,this.bg.frustumCulled=!1,this.group.add(this.bg)}ground(t,e){let i=this.A;t.wrapS=t.wrapT=Ai,t.colorSpace=Me,t.anisotropy=8,this.gU={map:{value:t},plate:{value:e},uTint:{value:new R(...i.tint)},uFar:{value:i.far},uRefl:{value:i.refl},uYh:{value:i.yh},uGlow:{value:new le(0,0,0,0)},uGlowC:{value:new R}};let n=new Ae({uniforms:this.gU,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D map, plate; uniform vec3 uTint, uGlowC; uniform vec4 uGlow; uniform float uFar, uRefl, uYh; ${ah}
        void main(){ vec2 p = vW.xz; float r = length(p), n = nn(p * 1.3) * .6 + nn(p * 3.7) * .4; vec3 c = texture2D(map, vec2(p.x, -p.y) / 7.0 + .5).rgb * uTint;
          c *= .93 + .16 * nn(p * .55 + 4.0);
          if (uRefl > 0.0) { vec3 v = normalize(vW - cameraPosition); vec3 q = vec3(v.x, -v.y, v.z); float k = max(.12, -q.z); vec2 uv = vec2(.5 + q.x / k / (2.0 * ${jd}), 1.0 - uYh + q.y / k / ${rh}); float f = pow(1.0 - abs(v.y), 3.0); c += texture2D(plate, uv + (n - .5) * .03, 3.2).rgb * uRefl * f; }
          float g = uGlow.w * exp(-dot(vW - uGlow.xyz, vW - uGlow.xyz) * 1.6); c += uGlowC * g * (c + .12);
          float a = 1.0 - smoothstep(uFar * .52, uFar, r + (n - .5) * 1.9); gl_FragColor = vec4(c, a); }`}),r=new En(i.far*1.25,48);r.rotateX(-Math.PI/2),this.floor=new Tt(r,n),this.floor.renderOrder=-10,this.group.add(this.floor);let a=new Br({color:new Lt(...i.shadow),opacity:i.shA,depthWrite:!1}),o=new Ce(11,9);o.rotateX(-Math.PI/2),this.sh=new Tt(o,a),this.sh.position.y=.002,this.sh.receiveShadow=!0,this.sh.renderOrder=-9,this.group.add(this.sh)}mist(){let t={peak:[1,.9,.8,.34],bamboo:[.42,.6,.8,.34],arena:[1,.97,.95,.1],pavilion:[.45,.55,.8,.22],valley:[.95,.97,1,.32],hall:[.9,.93,1,.3]}[this.key],e=new Ae({transparent:!0,depthWrite:!1,side:ge,uniforms:{uT:this.time,uC:{value:new le(...t)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS, vD; void main(){ vU = uv; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vS, vD; uniform float uT; uniform vec4 uC; ${ah} void main(){ vec2 p = vec2(vU.x * 5.0 + uT * (.05 + .03 * vS) + vS * 9.0, vU.y * 1.6 - uT * .02); float n = nn(p) * .55 + nn(p * 2.3 + 3.0) * .3 + nn(p * 5.1) * .15; float a = smoothstep(.3, .8, n) * smoothstep(0.0, .22, vU.y) * smoothstep(1.0, .35, vU.y) * smoothstep(0.0, .2, vU.x) * smoothstep(1.0, .8, vU.x) * smoothstep(.8, 2.4, vD); gl_FragColor = vec4(uC.rgb, uC.a * a); }`}),i=[[0,-2.6,11,1.5,0],[0,-4.4,15,2.3,0],[-3.6,-1.2,7,1.1,.9],[3.6,-1.2,7,1.1,-.9]].map(([n,r,a,o,l],c)=>{let h=new Ce(a,o);return h.translate(0,o*.36,0),h.rotateY(l),h.translate(n,0,r),h.setAttribute("aS",new Jt(new Float32Array(4).fill(c),1)),h});this.fog=new Tt(is(i),e),this.fog.renderOrder=1,this.group.add(this.fog)}toon(t,e=16777215,i={}){return new oi(Object.assign({map:t,color:e},i))}solid(t,e,i=!0){let n=new Tt(is(t),e);return n.castShadow=i,this.group.add(n),n}bark(t,e,i){return as(128,256,(n,r,a)=>{let o=Yi(11);n.fillStyle=t,n.fillRect(0,0,r,a);for(let l=0;l<260;l++){let c=o()*r,h=o()*a,u=14+o()*70;n.strokeStyle=o()<.55?e:i,n.globalAlpha=.1+o()*.28,n.lineWidth=1+o()*3,n.beginPath(),n.moveTo(c,h),n.quadraticCurveTo(c+(o()-.5)*10,h+u/2,c+(o()-.5)*8,h+u),n.stroke()}})}cyl(t,e,i,n,r,a=0,o=10){let l=new di(n,i,r,o,1);return l.translate(t,a+r/2,e),l}box(t,e,i,n,r,a,o=0){let l=new Gi(n,r,a);return l.rotateY(o),l.translate(t,e,i),l}cloth(t,e,i=1){let n=t.map(([l,c,h,u,f,p],d)=>{let x=new Ce(u,f,6,18);x.translate(0,-f/2,0);let g=x.attributes.position.count,m=new Float32Array(g),v=new Float32Array(g).fill(d*1.7);for(let y=0;y<g;y++)m[y]=-x.attributes.position.getY(y);return x.setAttribute("aH",new Jt(m,1)),x.setAttribute("aP",new Jt(v,1)),x.rotateY(p||0),x.translate(l,c,h),x}),r=this.time,a=this.wind;e.side=ge,e.onBeforeCompile=l=>{l.uniforms.uT=r,l.uniforms.uW=a,l.vertexShader=`attribute float aH, aP; uniform float uT, uW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q = aH * ${i.toFixed(2)}, ph = uT * 1.7 + aP; transformed.z += sin(ph - aH * 2.6) * .07 * q + sin(ph * 1.9 - aH * 5.0 + position.x * 3.0) * .025 * q; transformed.x += (sin(ph * .8 - aH * 1.4) * .05 + uW * .34) * q * min(1.0, q * .8); transformed.y += abs(uW) * .1 * q * q;`)};let o=new Tt(is(n),e);return o.renderOrder=e.transparent?2:0,this.group.add(o),o}flame(t,e,i,n=.3){this.flameM||(this.flameM=new Ae({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{uT:this.time},vertexShader:"varying vec2 vU; varying float vP; void main(){ vU = uv; vec4 o = modelMatrix * vec4(0, 0, 0, 1); vP = o.x * 3.0 + o.z; float s = length(modelMatrix[0].xyz); vec4 mv = viewMatrix * o; mv.xy += position.xy * s * vec2(1.0, 1.5); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vP; uniform float uT; ${ah} void main(){ vec2 p = vU * vec2(2.0, 1.0) - vec2(1.0, 0.0); float n = nn(vec2(p.x * 2.4 + vP, p.y * 2.6 - uT * 2.8 + vP)) * .7 + nn(vec2(p.x * 5.0, p.y * 5.0 - uT * 4.6)) * .3; float b = 1.0 - smoothstep(.0, .62 * (1.0 - p.y * .82), abs(p.x + (n - .5) * .5 * p.y)); float a = b * smoothstep(0.0, .1, p.y) * smoothstep(1.0, .3, p.y + (1.0 - n) * .55); vec3 c = mix(vec3(1.6, .28, .05), vec3(2.6, 1.7, .6), smoothstep(.35, .95, a)); gl_FragColor = vec4(c * a, 1.0); }`}));let r=new Tt(this.fG||(this.fG=new Ce(1,1).translate(0,.3,0)),this.flameM);return r.position.set(t,e,i),r.scale.setScalar(n),r.renderOrder=3,r.frustumCulled=!1,this.group.add(r),r}rocks(t,e,i){let n=Yi(5),r=t.map(([o,l,c,h])=>{let u=new Ur(1,7);u.deleteAttribute("normal"),u.deleteAttribute("uv"),u=Ld(u,.001);let f=u.attributes.position,p=[n()*9,n()*9,n()*9];for(let x=0;x<f.count;x++){let g=f.getX(x),m=f.getY(x),v=f.getZ(x),y=1+.22*Math.sin(g*3.1+p[0])*Math.sin(m*2.7+p[1])+.14*Math.sin(v*5.3+p[2]+g*2)+.045*Math.sin(g*11+p[1]*3)*Math.sin(m*13+p[0])+.03*Math.sin(v*19+m*9+p[2])-.1*Math.abs(Math.sin(g*4.2+v*3.1+p[0])),b=i?Math.max(0,m-.25)*.16*c:0;f.setXYZ(x,o+g*c*y*1.2,m*c*(h||.7)*y+b,l+v*c*y)}u.computeVertexNormals();let d=new Jt(new Float32Array(f.count*2),2);u.setAttribute("uv",d);for(let x=0;x<f.count;x++)d.setXY(x,f.getX(x)*.22+f.getZ(x)*.1,f.getY(x)*.3+f.getZ(x)*.2);return u}),a=this.toon(e);return i&&(a.onBeforeCompile=o=>{o.vertexShader=`varying float vUp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vUp = normal.y;`),o.fragmentShader=`varying float vUp;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .85, .95) * (.86 + .14 * smoothstep(.4, .95, vUp)), smoothstep(.18, .46, vUp + (texture2D(map, vMapUv * 2.7).r - .4) * .5));`)}),this.solid(r,a)}tufts(t,e,i,n=.3){let r=as(128,128,(u,f,p)=>{let d=Yi(17);for(let x=0;x<34;x++){let g=42+d()*44,m=(d()-.5)*1.9,v=50+d()*66,y=d()<.5?e:i,b=.9+d()*1.5,M=u.createLinearGradient(0,p,0,p-v);M.addColorStop(0,"#0b120e"),M.addColorStop(.35,y),M.addColorStop(1,y),u.fillStyle=M,u.beginPath(),u.moveTo(g-b,p),u.quadraticCurveTo(g-b+m*12,p-v*.6,g+m*46,p-v),u.quadraticCurveTo(g+b*1.4+m*12,p-v*.55,g+b,p),u.fill()}}),a=t.flatMap(([u,f,p])=>[0,1.1].map(d=>{let x=new Ce(n*1.2*p,n*p);return x.translate(0,n*p/2,0),x.rotateY(d),x.translate(u,0,f),x.setAttribute("normal",new Jt(new Float32Array(12).map((g,m)=>m%3===1?1:0),3)),x})),o=new oi({map:r,transparent:!0,alphaTest:.35,side:ge}),l=this.time,c=this.wind;o.onBeforeCompile=u=>{u.uniforms.uT=l,u.uniforms.uW=c,u.vertexShader=`uniform float uT, uW;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += (sin(uT * 2.0 + position.x * 4.0) * .02 + uW * .12) * uv.y;`)};let h=new Tt(is(a),o);return this.group.add(h),h}shafts(t,e){let i=new Ae({transparent:!0,depthWrite:!1,side:ge,blending:Ii,uniforms:{uT:this.time,uC:{value:new R(...e)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS; void main(){ vU = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; varying float vS; uniform float uT; uniform vec3 uC; void main(){ float a = pow(sin(vU.x * 3.1416), 2.0) * smoothstep(0.0, .35, vU.y) * smoothstep(1.0, .7, vU.y) * (.7 + .3 * sin(uT * .6 + vS * 2.4)); gl_FragColor = vec4(uC * a, 1.0); }"}),n=t.map(([a,o,l,c,h],u)=>{let f=new Ce(l,c);return f.translate(0,c/2-.1,0),f.rotateZ(h),f.translate(a,0,o),f.setAttribute("aS",new Jt(new Float32Array(4).fill(u),1)),f}),r=new Tt(is(n),i);r.renderOrder=2,this.group.add(r)}rail(t,e,i,n,r,a){let o=[];for(let l=e;l<=i+.01;l+=n)o.push(this.box(l,a.h/2,t,a.post,a.h,a.post)),a.cap&&o.push(this.box(l,a.h+a.post*.3,t,a.post*1.35,a.post*.6,a.post*1.35));for(let[l,c]of a.bars)o.push(this.box((e+i)/2,l,t,i-e,c,c*(a.flat||1)));return o}p_peak(){let t=this.gU.map.value;this.rocks([[-3.4,-2.5,.55],[-4.6,-1.4,.8,.6],[3.9,-3,.5],[4.9,-1.7,.75,.55],[-2.1,-3.9,.42],[1.6,-4.2,.5,.5],[5.4,.8,.5],[-5.2,1.2,.55]],t),this.tufts([[-2.9,-2.1,1.1],[-3.6,-1.7,.9],[3.3,-2.5,1.2],[4,-2.2,.9],[2.6,-3.4,1],[-1.6,-3.2,.9],[.6,-3.6,.8],[-4.1,.4,1],[4.4,.3,1.1]],"#b8773a","#6d4526",.34),this.shafts([[1.4,-5,1.6,6,.42],[3.4,-5.6,1.1,6.4,.42],[-.6,-5.4,.8,6,.42]],[.3,.18,.08])}p_bamboo(){let t=as(64,512,(d,x,g)=>{let m=Yi(3),v=d.createLinearGradient(0,0,x,0);v.addColorStop(0,"#0f2420"),v.addColorStop(.35,"#3f6a55"),v.addColorStop(.6,"#2b4c40"),v.addColorStop(1,"#0c1c1a"),d.fillStyle=v,d.fillRect(0,0,x,g);for(let y=0;y<90;y++){d.globalAlpha=.12,d.strokeStyle=m()<.5?"#7fae8c":"#0a1614";let b=m()*x;d.beginPath(),d.moveTo(b,m()*g),d.lineTo(b,m()*g),d.stroke()}d.globalAlpha=1;for(let y=0;y<4;y++){let b=(y+.5)*g/4;d.fillStyle="#081412",d.fillRect(0,b,x,5),d.fillStyle="#7ea78a",d.fillRect(0,b-5,x,4)}});t.wrapT=Ai;let e=Yi(29),i=[];for(let d=0;d<46;d++){let x=d<30,g=x?(e()-.5)*11:(e()<.5?-1:1)*(3.1+e()*2.8),m=x?-1.9-e()*4.2:-1.6+e()*3.2;i.push([g,m,.034+e()*.03,(e()-.5)*.14,(e()-.5)*.14])}let n=5.2,r=(d,x)=>{let g=new di(.92,1,d,8,1,!1);g.translate(0,d/2,0);let m=g.attributes.uv;for(let v=0;v<m.count;v++)m.setY(v,(m.getY(v)*d+x)/1.9);return g},a=this.toon(t,12903148);a.emissive.set(2771528),a.emissiveMap=t;let o=new Wn(r(n,0),a,i.length),l=new Dt,c=new ce,h=new Qe;o.castShadow=!0,o.frustumCulled=!1,i.forEach((d,x)=>{c.setFromEuler(h.set(d[3],e()*6,d[4])),o.setMatrixAt(x,l.compose(new R(d[0],0,d[1]),c,new R(d[2],1,d[2])))}),this.group.add(o),this.stalks={im:o,pos:i,mk:r,mat:a};let u=as(128,128,(d,x,g)=>{let m=Yi(8);for(let v=0;v<13;v++){let y=-2.5+v*.33+m()*.3,b=34+m()*26;d.save(),d.translate(64,40),d.rotate(y+1.57),d.fillStyle=["#254a3c","#3a6b52","#16332b","#5b8f6e"][v%4],d.beginPath(),d.moveTo(0,0),d.quadraticCurveTo(6,b*.4,0,b),d.quadraticCurveTo(-6,b*.4,0,0),d.fill(),d.restore()}}),f=220,p=new Wn(new Ce(1,1),new oi({map:u,alphaTest:.4,side:ge,color:11983080}),f);p.frustumCulled=!1;for(let d=0;d<f;d++){let x=i[d%i.length],g=1.5+e()*2.6,m=.35+e()*.45;c.setFromEuler(h.set((e()-.5)*1.2,e()*6.28,(e()-.5)*.8)),p.setMatrixAt(d,l.compose(new R(x[0]+(e()-.5)*.6,g,x[1]+(e()-.5)*.6),c,new R(m,m,m)))}this.group.add(p);{let d=Yi(61);this.tufts([...Array(34)].map((x,g)=>{let m=g<24;return[m?(d()-.5)*9:(d()<.5?-1:1)*(3.4+d()*1.8),m?-1.75-d()*2.2:-1+d()*2.2,.55+d()*.75]}),"#39685a","#1d3f38",.34)}this.shafts([[.6,-3.2,.9,6,-.32],[2.1,-4.2,1.3,6,-.32],[-1.8,-4.6,.8,6,-.32]],[.07,.12,.2])}cutBamboo(t,e=.75,i=3){let n=this.stalks;if(!n)return[];let r=n.pos.map((l,c)=>[Math.hypot(l[0]-t,l[1]+2.2),c]).filter(l=>!n.pos[l[1]].cut&&n.pos[l[1]][1]<-1.5).sort((l,c)=>l[0]-c[0]).slice(0,i),a=[],o=new Dt;return r.forEach(([,l],c)=>{let h=n.pos[l],u=e+c*.06;h.cut=!0;let f=new Qe(h[3],0,h[4]),p=new ce().setFromEuler(f);n.im.setMatrixAt(l,o.compose(new R(h[0],-9,h[1]),p,new R(.001,.001,.001)));let d=new Tt(n.mk(u,0),n.mat);d.scale.set(h[2],1,h[2]),d.quaternion.copy(p),d.position.set(h[0],0,h[1]),d.castShadow=!0,this.group.add(d);let x=new Tt(n.mk(5.2-u,u),n.mat);x.scale.set(h[2],1,h[2]),x.quaternion.copy(p),x.position.set(0,u,0).applyQuaternion(p),x.position.x+=h[0],x.position.z+=h[1],x.castShadow=!0,this.group.add(x);let g=new Tt(new En(h[2]*1.02,10),new De({color:13624e3}));g.rotation.x=-Math.PI/2+.35,g.position.set(h[0],u+.012,h[1]),this.group.add(g),this.cut.push({m:x,t:-.12-c*.09,d:c%2?1:-1,y:x.position.y,x:x.position.x}),a.push(new R(h[0],u,h[1]))}),n.im.instanceMatrix.needsUpdate=!0,a}banners(t,e,i,n){let r=as(128,384,(o,l,c)=>{let h=Yi(4);o.fillStyle=e,o.fillRect(0,0,l,c);for(let u=0;u<90;u++)o.globalAlpha=.022,o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*l,0,.6+h()*1.4,c),o.fillRect(0,h()*c,l,.6+h()*1.2);o.globalAlpha=1,o.strokeStyle=i,o.lineWidth=6,o.strokeRect(5,5,l-10,c-10),o.lineWidth=2,o.strokeRect(15,15,l-30,c-30);for(let[u,f,p,d]of[[15,15,1,1],[l-15,15,-1,1],[15,c-15,1,-1],[l-15,c-15,-1,-1]])o.beginPath(),o.moveTo(u,f+d*26),o.quadraticCurveTo(u+p*4,f+d*4,u+p*26,f),o.moveTo(u,f+d*40),o.quadraticCurveTo(u+p*14,f+d*14,u+p*40,f),o.stroke();o.beginPath(),o.moveTo(15,c-64),o.quadraticCurveTo(l/2,c-18,l-15,c-64),o.stroke(),n&&(o.fillStyle=n[1],o.font='900 78px "Noto Serif KR",serif',o.textAlign="center",[...n[0]].forEach((u,f)=>o.fillText(u,l/2,130+f*96)))}),a=this.bark("#6b4634","#2f1c14","#a87a58");this.solid(t.flatMap(([o,l,c])=>[this.cyl(o,l,.045,.035,c),this.box(o,c*.95,l+.3,.72,.035,.035),this.box(o,c*.95,l+.15,.04,.04,.3),this.cyl(o,l,.15,.11,.16)]),this.toon(a)),this.cloth(t.map(([o,l,c])=>[o,c*.94,l+.3,.54,c*.66,0]),new oi({map:r}),.8)}brazier(t,e){let i=this.bark("#6a6660","#2a2724","#a39d92");this.solid(t.flatMap(([n,r])=>[this.cyl(n,r,.2,.15,.12),this.cyl(n,r,.09,.08,.5,.1),this.cyl(n,r,.1,.24,.16,.58,12)]),this.toon(i)),t.forEach(([n,r])=>this.flame(n,.7,r,.42))}p_arena(){this.banners([[-3.7,-2.7,3.1],[3.7,-2.7,3.1],[-5.6,-4.6,3],[5.6,-4.6,3]],"#f1ede3","#b98f45"),this.brazier([[-2.4,-3.9],[2.4,-3.9]]);let t=this.bark("#b9aea0","#7a6f64","#e4dccf");this.solid([...this.rail(-4.7,-7,7,.78,null,{h:.52,post:.12,cap:!0,bars:[[.42,.07],[.14,.07]]})],this.toon(t))}p_pavilion(){let t=this.bark("#2c2320","#0c0908","#57463c"),e=this.toon(t),i=[[.44,.05],[.26,.035],[.1,.035]];this.railM=e,this.railSeg=[...Array(8)].map((o,l)=>({x:-5+1.25*(l+.5),m:this.solid(i.map(([c,h])=>this.box(-5+1.25*(l+.5),c,-2.5,1.25,h,h)),e)})),this.solid([...this.rail(-2.5,-5,5,1.25,null,{h:.5,post:.09,cap:!0,bars:[]}),this.cyl(-2.5,-2.5,.11,.1,3.4),this.cyl(2.5,-2.5,.11,.1,3.4),this.cyl(-5,-2.5,.11,.1,3.4),this.cyl(5,-2.5,.11,.1,3.4),this.box(0,2.75,-2.5,11,.16,.14),this.box(0,2.5,-2.5,11,.05,.06)],e);let n=as(128,256,(o,l,c)=>{let h=Yi(21);o.fillStyle="rgba(205,216,240,.3)",o.fillRect(0,0,l,c);for(let u=0;u<46;u++)o.fillStyle=h()<.6?"rgba(235,242,255,.14)":"rgba(60,70,100,.12)",o.fillRect(h()*l,0,1+h()*7,c)});this.cloth([[-2.05,2.68,-2.42,.9,2.35,0],[2.95,2.68,-2.42,.95,2.35,0],[-4.4,2.68,-2.42,.9,2.3,0]],new oi({map:n,transparent:!0,depthWrite:!1,emissive:1712960}),1.25);let r=[[-1.25,2.2,-2.35],[1.25,2.2,-2.35]];this.solid(r.flatMap(([o,l,c])=>[this.box(o,l+.17,c,.2,.03,.2),this.box(o,l-.17,c,.2,.03,.2),this.cyl(o,c,.008,.008,.4,l+.18,4)]),e,!1);let a=new De({color:Wb(16755018,1.7)});this.solid(r.map(([o,l,c])=>this.box(o,l,c,.15,.3,.15)),a,!1)}breakRail(t){let e=(this.railSeg||[]).filter(n=>n.m.visible).sort((n,r)=>Math.abs(n.x-t)-Math.abs(r.x-t))[0];if(!e)return[];e.m.visible=!1;let i=[];for(let[n,r]of[[.44,.05],[.26,.035],[.1,.035]]){for(let a of[-1,1]){let o=this.box(0,0,0,.2+Math.random()*.12,r,r),l=new Tt(o,this.railM);l.position.set(e.x+a*.5,n,-2.5),l.rotation.set(0,a*.16,a*(.1+Math.random()*.25)),this.group.add(l)}for(let a=0;a<3;a++){let o=new Tt(this.box(0,0,0,.1+Math.random()*.2,r*(.6+Math.random()*.4),r*.8),this.railM);o.position.set(e.x+(a-1)*.24,n,-2.5),o.castShadow=!0,i.push(o)}}return i}p_valley(){let t=this.bark("#4a3a30","#1c1410","#8b7566"),e=this.toon(t),i=Yi(77),n=[],r=[],a=(d,x,g,m,v)=>{let y=d.clone().addScaledVector(x,m),b=new di(g*.7,g,m,v>2?14:8,3);{let S=b.attributes.position;for(let _=0;_<S.count;_++){let w=S.getY(_)/m+.5,C=Math.atan2(S.getZ(_),S.getX(_)),T=1+(v>2?.13:.06)*Math.sin(C*3+w*5+g*90)+(v>4?.55*Math.pow(Math.max(0,1-w*2.6),2):0),I=Math.sin(w*Math.PI)*g*.5;S.setX(_,S.getX(_)*T+I*Math.sin(g*700)),S.setZ(_,S.getZ(_)*T+I*Math.cos(g*500))}b.computeVertexNormals()}if(b.translate(0,m/2,0),b.applyQuaternion(new ce().setFromUnitVectors(new R(0,1,0),x)),b.translate(d.x,d.y,d.z),n.push(b),v){let S=new ai(g*.74,10,7);S.translate(y.x,y.y,y.z),n.push(S)}if(v<3)for(let S=0;S<3;S++)r.push(d.clone().lerp(y,i()));if(!v){r.push(y);return}let M=v>3?2:2+(i()<.5?1:0);for(let S=0;S<M;S++){let _=x.clone().add(new R((i()-.5)*1.5,(i()-.28)*.9,(i()-.5)*1.1)).normalize();a(y,_,g*.68,m*(.72+i()*.2),v-1)}};a(new R(-3.7,-.05,-2.5),new R(.18,1,.05).normalize(),.14,.66,5),a(new R(3.9,-.05,-3.3),new R(-.25,1,0).normalize(),.11,.55,5),this.solid(n,e);let o=as(64,64,d=>{d.translate(32,32);for(let x=0;x<5;x++){d.rotate(1.2566);let g=d.createRadialGradient(0,-14,2,0,-14,16);g.addColorStop(0,"#ffd9e0"),g.addColorStop(1,"#d64a68"),d.fillStyle=g,d.beginPath(),d.ellipse(0,-15,11,13,0,0,7),d.fill()}d.fillStyle="#f7d77a",d.beginPath(),d.arc(0,0,5,0,7),d.fill()}),l=r.length*2,c=new Wn(new Ce(1,1),new oi({map:o,alphaTest:.4,side:ge,emissive:4198424}),l),h=new Dt,u=new ce,f=new Qe;c.frustumCulled=!1;for(let d=0;d<l;d++){let x=r[d>>1],g=.05+i()*.05;u.setFromEuler(f.set(i()*3,i()*6,i()*6)),c.setMatrixAt(d,h.compose(new R(x.x+(i()-.5)*.12,x.y+(i()-.5)*.12,x.z+(i()-.5)*.12),u,new R(g,g,g)))}this.group.add(c);let p=this.rail(-2.9,-.9,3.3,.7,null,{h:.62,post:.07,bars:[[.48,.045],[.24,.045]]});this.solid(p,e),this.solid([...Array(7)].map((d,x)=>{let g=new ai(.07,8,5,0,7,0,1.6);return g.scale(1,.7,1),g.translate(-.9+x*.7,.62,-2.9),g}),this.toon(null,15659771),!1),this.rocks([[-4.3,-1.6,.55,.6],[4.7,-1.5,.6,.5],[-1.9,-3.6,.4],[5,1,.5,.5],[-5,1.1,.5,.5]],this.bark("#5a5c66","#26272e","#8d909c"),!0)}p_hall(){this.banners([[-3.9,-3,3.4],[3.9,-3,3.4],[-6.1,-5,3.3],[6.1,-5,3.3]],"#eceae4","#b08a45"),this.brazier([[-2.5,-3.9],[2.5,-3.9],[-5,-3.6],[5,-3.6]])}light(t,e,i){let n=this.gU;n.uGlow.value.set(t.x,t.y*.35,t.z,i),e&&n.uGlowC.value.set(...e)}update(t,e){this.time.value+=e*.35+t*.65,this.gust*=Math.exp(-1.4*e),this.wind.value=Math.sin(this.time.value*.5)*.16+Math.sin(this.time.value*1.3)*.08+this.gust,this.gU.uGlow.value.w*=Math.exp(-9*e);for(let i of this.cut){if(i.t>2.6){i.m.visible=!1;continue}if(i.t+=t,i.t<0)continue;let n=Math.min(1,i.t/.45);i.m.position.y=i.y-n*n*.3,i.m.position.x=i.x+i.d*n*.07;let r=Math.max(0,i.t-.3);i.m.rotation.z=-i.d*r*r*.42,i.m.position.y-=r*r*.25}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.isCanvasTexture&&e.map.dispose(),e.dispose()}})}};var qb="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xb=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.0) * 0.28 + vn(p * 4.3 + 19.0) * 0.17; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }`,jb=`
varying vec2 vUv; uniform sampler2D tS, tB; uniform float uT, uAsp, uBloom, uRad, uCA, uVig, uHush, uLines, uDark, uInk, uImp, uSat, uCon, uFade, uShockA; uniform vec2 uC, uInkC, uPx; uniform vec3 uShock, uSh, uHi, uFadeC;
${Xb}
vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main(){
  vec2 uv = vUv, asp = vec2(uAsp, 1.0);
  if (uShockA > 0.0) { vec2 d = (uv - uShock.xy) * asp; float r = length(d) + 1e-4; float w = (r - uShock.z) / 0.055; uv -= d / r / asp * exp(-w * w) * uShockA; }
  vec3 c; vec2 dc = uv - uC;
  if (uRad > 0.002) { c = vec3(0.0); float j = hash(vUv * 917.0 + uT); for (int i = 0; i < 8; i++) c += texture2D(tS, uv - dc * uRad * (float(i) + j) / 8.0).rgb; c *= 0.125; }
  else { c = texture2D(tS, uv).rgb;
  if (uCA > 0.0002) { vec2 o = dc * uCA; c.r = mix(c.r, texture2D(tS, uv + o).r, 0.85); c.b = mix(c.b, texture2D(tS, uv - o).b, 0.85); } }   // \uBC88\uC9C8 \uB54C\uB294 \uC0C9\uC744 \uBC8C\uB9AC\uC9C0 \uC54A\uB294\uB2E4(\uBC88\uC9C4 \uCD08\uB85D\uACFC \uB610\uB837\uD55C \uBE68\uAC15\xB7\uD30C\uB791\uC774 \uACB9\uCCD0 \uBB34\uC9C0\uAC1C\uAC00 \uC130\uB2E4)
  c += texture2D(tB, uv).rgb * uBloom;
  float r0 = length(dc * asp);
  // \uC9D1\uC911\uC120: \uB9DE\uC740 \uC790\uB9AC\uB97C \uD5A5\uD574 \uBAA8\uC774\uB294 \uBD93 \uC790\uAD6D(\uCD08\uB2F9 14\uBC88 \uB2E4\uC2DC \uADF8\uB9B0\uB2E4)
  if (uLines > 0.0) { float a = atan(dc.y * 1.0, dc.x * uAsp), k = floor(uT * 14.0); float n = vn(vec2(a * 26.0 + k * 7.1, k)), n2 = vn(vec2(a * 71.0 - k * 3.7, k + 9.0)); float q = smoothstep(0.62, 0.9, n * 0.62 + n2 * 0.42) * smoothstep(0.24 + n2 * 0.22, 0.62 + n * 0.3, r0); c = mix(c, uDark > 0.5 ? c * 0.12 : c + vec3(0.9), q * uLines); }
  // \uC228\uC744 \uACE0\uB974\uB294 \uC21C\uAC04: \uAC00\uC7A5\uC790\uB9AC\uAC00 \uAC00\uB77C\uC549\uACE0 \uC0C9\uC774 \uBE60\uC9C4\uB2E4
  float hu = uHush * smoothstep(0.12, 0.85, r0); c = mix(c, vec3(lum(c)) * vec3(0.72, 0.8, 0.95), uHush * 0.45) * (1.0 - hu * 0.72);
  // \uC0C9 \uBCF4\uC815: \uC5B4\uB450\uC6B4 \uACF3\xB7\uBC1D\uC740 \uACF3\uC758 \uBB3C\uB4E4\uC784, \uCC44\uB3C4, \uB300\uBE44
  float L = lum(c); c = mix(vec3(L), c, uSat); c = c * mix(uSh, uHi, smoothstep(0.02, 0.6, L)); c = max(vec3(0.0), (c - 0.18) * uCon + 0.18);
  c = mix(c, 0.82 + 0.18 * (1.0 - exp(-(c - 0.82) / 0.18)), step(0.82, c));
  c = enc(c);
  // \uC218\uBB35: \uD654\uBA74\uC774 \uD55C\uC9C0\uB85C \uBC14\uB00C\uACE0 \uBA39\uC758 \uC9D9\uACE0 \uC605\uC74C\uB9CC \uB0A8\uB294\uB2E4. \uBD89\uC740\uC0C9\uB9CC \uC0B4\uB9B0\uB2E4
  if (uInk > 0.0) {
    vec2 p = vUv * asp; float edge = length((vUv - uInkC) * asp) + (fbm(p * 5.0) - 0.5) * 0.35, m = smoothstep(0.0, 0.09, uInk * 1.9 - edge);
    vec2 e = uPx * 1.3; float l1 = lum(enc(texture2D(tS, uv + vec2(e.x, 0)).rgb)), l2 = lum(enc(texture2D(tS, uv - vec2(e.x, 0)).rgb)), l3 = lum(enc(texture2D(tS, uv + vec2(0, e.y)).rgb)), l4 = lum(enc(texture2D(tS, uv - vec2(0, e.y)).rgb));
    float ed = smoothstep(0.05, 0.32, length(vec2(l1 - l2, l3 - l4))); float gr = fbm(p * vec2(9.0, 7.0)), l = lum(c) + (gr - 0.5) * 0.12;
    vec3 paper = vec3(0.945, 0.925, 0.875) * (0.955 + 0.06 * fbm(p * 60.0)); float wash = smoothstep(0.04, 0.58, l); wash = mix(wash, floor(wash * 4.0 + 0.5) / 4.0, 0.45);
    vec3 k = mix(vec3(0.045, 0.043, 0.06), paper, wash); k *= 1.0 - ed * 0.7; k = mix(k, vec3(0.66, 0.07, 0.05), smoothstep(0.16, 0.36, c.r - max(c.g, c.b)) * 0.9); c = mix(c, k, m);
    c = mix(c, vec3(0.03), smoothstep(0.075, 0.0, abs(uInk * 1.9 - edge)) * step(uInk, 0.97) * 0.85);   // \uBC88\uC838 \uB098\uAC00\uB294 \uBA39\uC758 \uAC00\uC7A5\uC790\uB9AC
  }
  // \uCDA9\uACA9 \uCEF7: \uD55C\uB450 \uC7A5\uB9CC \uD751\uBC31\uC73C\uB85C \uB4A4\uC9D1\uD78C\uB2E4(1: \uD770 \uBC14\uD0D5\uC5D0 \uAC80\uC740 \uC0AC\uB78C, 2: \uBC18\uB300)
  if (uImp > 0.5) { float l = lum(enc(texture2D(tS, uv).rgb)), a = atan(dc.y, dc.x * uAsp), n = vn(vec2(a * 40.0, uImp)); float q = smoothstep(0.42, 0.5, l + (n - 0.5) * smoothstep(0.1, 0.6, r0) * 0.9); q = uImp > 1.5 ? 1.0 - q : q; c = mix(vec3(0.05, 0.04, 0.05), vec3(0.97, 0.95, 0.9), q); }
  float v = smoothstep(1.25, 0.35, length((vUv - 0.5) * vec2(min(uAsp, 1.35), 1.0)) * 1.55); c *= mix(1.0, v, uVig * (1.0 - 0.6 * uInk));
  c += (hash(vUv * 731.0 + fract(uT) * 13.0) - 0.5) * 0.022;
  c = mix(c, uFadeC, uFade);
  gl_FragColor = vec4(c, 1.0);
}`,Tl=class{constructor(t){this.R=t,this.cam=new Yn(-1,1,1,-1,0,1),this.scene=new Vn,this.samples=4,this.on=!0;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float");this.type=e?mi:ei,this.quad=new Tt(new Ce(2,2),null),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=(o,l)=>new Ae({vertexShader:qb,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 p; void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) { vec3 q = min(texture2D(t, vUv + p * vec2(x, y)).rgb, vec3(4.0)); float l = max(q.r, max(q.g, q.b)); c += q * smoothstep(1.05, 2.0, l); } gl_FragColor = vec4(c * 0.25, 1.0); }",{t:{value:null},p:{value:new nt}}),this.blur=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * 0.316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }",{t:{value:null},d:{value:new nt}}),this.add=i("varying vec2 vUv; uniform sampler2D a, b, c; void main(){ gl_FragColor = vec4(texture2D(a, vUv).rgb * 0.7 + texture2D(b, vUv).rgb * 0.75 + texture2D(c, vUv).rgb * 0.8, 1.0); }",{a:{value:null},b:{value:null},c:{value:null}});let n=(o,l)=>({value:new nt(o,l)}),r=(o,l,c)=>({value:new R(o,l,c)}),a=o=>({value:o});this.final=i(jb,{tS:a(null),tB:a(null),uT:a(0),uAsp:a(1),uBloom:a(.62),uRad:a(0),uCA:a(0),uVig:a(.4),uHush:a(0),uLines:a(0),uDark:a(0),uInk:a(0),uImp:a(0),uSat:a(1),uCon:a(1),uFade:a(0),uShockA:a(0),uC:n(.5,.5),uInkC:n(.5,.5),uPx:n(0,0),uShock:r(.5,.5,0),uSh:r(1,1,1),uHi:r(1,1,1),uFadeC:r(0,0,0)}),this.u=this.final.uniforms,this.black=new Hi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),this.w===t&&this.h===e&&this.samples===i)return;this.free(),this.w=t,this.h=e,this.samples=i;let n={type:this.type,depthBuffer:!1,minFilter:Ue,magFilter:Ue,generateMipmaps:!1},r=(a,o)=>new si(Math.max(1,Math.round(t/a)),Math.max(1,Math.round(e/a)),Object.assign({},n,o));this.rt=r(1,{depthBuffer:!0,samples:i}),this.b=[4,8,16].map(a=>[r(a),r(a)]),this.sum=r(4)}free(){this.rt&&([this.rt,this.sum,...this.b.flat()].forEach(t=>t.dispose()),this.rt=null)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,i=!0){let n=this.R,r=this.u;if(n.setRenderTarget(this.rt),n.clear(),n.render(t,e),i){let a=this.rt.texture;this.bright.uniforms.t.value=a,this.bright.uniforms.p.value.set(1.2/this.w,1.2/this.h),this.pass(this.bright,this.b[0][0]),this.b.forEach(([l,c],h)=>{let u=this.blur.uniforms;h&&(u.t.value=this.b[h-1][0].texture,u.d.value.set(.6/this.b[h-1][0].width,0),this.pass(this.blur,l)),u.t.value=l.texture,u.d.value.set(1/l.width,0),this.pass(this.blur,c),u.t.value=c.texture,u.d.value.set(0,1/l.height),this.pass(this.blur,l)});let o=this.add.uniforms;o.a.value=this.b[0][0].texture,o.b.value=this.b[1][0].texture,o.c.value=this.b[2][0].texture,this.pass(this.add,this.sum)}r.tS.value=this.rt.texture,r.tB.value=i?this.sum.texture:this.black,r.uAsp.value=this.w/this.h,r.uPx.value.set(1/this.w,1/this.h),this.pass(this.final,null)}};var Se=(s,t,e=0)=>new R(s,t,e),$t=s=>s.x+s.kx,Fi=Math.random,Yd=16761946,Al=16730666,Qd=10477823,oh=16758472,lh=(s,t,e,i={})=>{let n=$t(t)-t.face*.3,r=$t(e||t)+t.face*(i.far||1.6),a=s.arena.fx==="petal"?qt.petal:s.arena.fx==="fly"?qt.bamboo:qt.maple,o={[qt.petal]:[1,.76,.84,1],[qt.bamboo]:[.42,.66,.46,1],[qt.maple]:[.95,.48,.16,1]}[a];s.flows.wind(n,r,i.y||.68,Qd,{n:5,r:.46,w:.13,ttl:.85}),s.stage.gust+=t.face*1.6,s.petals(Se((n+r)/2,.4),34,{tile:a,color:o,r:.9,v:1.1,dx:t.face*2.6,size:.062,ttl:1.9,grav:.7,drag:1.1})},la=(s,t,e,i=!1)=>{let n=i?-.45:0,r=Se($t(t)+t.face*.3,.68,n*.5),a=Se($t(t)+t.face*3.6,.62,n);s.flows.lance(r,a,Yd,{w:i?.3:.36,ttl:i?.3:.36}),s.sfx("qi"),s.shock(r,.022),s.stage.light(r,[1,.72,.3],2.6),s.pl.position.set($t(e),.8,.4),s.pl.color.set(Yd),s.pl.intensity=i?1.6:2.4;for(let o=0;o<26;o++)s.parts.spawn([r.x+(a.x-r.x)*Fi(),.66+(Fi()-.5)*.2,n+(Fi()-.5)*.3],[t.face*(2+Fi()*3),(Fi()-.5)*.8,0],[1,.8,.42,1],.02,.5,0,1.6,0,{tile:qt.spark,stretch:.09,add:1,glow:4})},Zs=(s,t,e=4,i)=>{let n=t.tip.x,r=i||t.face;s.crack(n,0,2),s.shake(.08),s.sfx("thud"),e>2&&s.sfx("qi"),s.bursts.add("ring",Se(n,.012),{s0:.4,s1:4.2,ttl:.6,color:Al,a:.85,glow:1.4});for(let a=0;a<e;a++)s.after(a*.055,()=>{if(s.dead)return;let o=n+r*a*.46,l=s.fighters.find(h=>h!==t),c=Se(o,0,l&&Math.abs(o-$t(l))<.5?-.6:a%2?.22:-.18);s.flows.pillar(c,Al,{h:1.7+Fi()*.8,w:.62+a*.08,ttl:.62}),a%2&&s.crack(c.x,c.z,1.1),s.parts.burst(c,9,{speed:1.6,color:[1,.36,.16,1],size:.026,ttl:.8,grav:-.6,drag:1.2,up:2.2,tile:qt.spark,stretch:.06,add:1,glow:4}),s.shake(.04)})},tf=(s,t)=>new R().setFromMatrixPosition(s.bone.Neck.matrixWorld).add(Se(-t.face*.085*s.conf.scale,0,.03)),Kb=(s,t,e)=>{t.meet={at:()=>tf(e,t),a:.12,b:.2,tip:!0,hold:!0,lim:1.25}},Ji=(s,t,e=1)=>{s.sfx("gather"),t.au&&(t.au.want=e);for(let i=0;i<16;i++)s.aura(t,t.conf.aura?[1,.3,.15,.9]:[1,.82,.42,.9],1)},Jd=async(s,t,e,i={})=>{s.P.hushT=1,s.petals(Se($t(t),.7),26,{v:.5,ttl:3,size:.05,color:[1,.8,.86,1]}),t.play("focus",.18),t.express(2,(i.wait||.42)+.1),s.frame("wide",{k:7,zoom:.92}),await s.real(i.wait||.42);let n=t.x,r=e.x+e.kx+t.face*1.02,a=t.z;t.play("lunge",.05,1.5,.9),t.rmK=0,t.trailT=.5,s.sfx("whoosh"),s.speed(!0,!0),s.zoomBlur(.03),t.z=a,t.dash=t.swing=!0,await s.tween(.2,l=>{t.x=n+(r-n)*l,t.z=.34*Math.sin(l*Math.PI)}),t.dash=t.swing=!1,s.speed(!1),t.kv=t.face*1.2,s.slow(.12,9),e.cur.paused=!0,await s.real(i.hold||.6),s.scale=1,s.slowT=0,s.P.hushT=0,e.cur.paused=!1;let o=Se($t(e),.72,.06);s.cuts(o,i.n||6,{color:oh,follow:e,gap:.045}),await s.real(.24),s.sfx("qi"),i.big!==!1&&s.impactCut(2),s.impact(o,{big:!0,tint:oh,dir:t.face,follow:e}),e.express(1,2),s.petals(o,70,{v:2.4,ttl:2.8,r:.2,size:.07,grav:.45}),s.flows.dome(o,oh,{s0:.2,s1:1.6,ttl:.5}),s.sfx("hit"),s.sfx("thud"),s.shake(.07),s.hitstop(.16),s.punch(22),e.flash.value.w=.4};var Zd=(s,t,e,i,n=0,r=.22)=>{let a=t.y+n+r*i;return{i:s.parts.spawn([t.x,a,t.z],[0,-r,0],e.col,e.size,i+4,0,0,0,{tile:e.tile,spin:1.5,flip:1}),at:()=>Se(t.x,t.y+n,t.z)}},Zi={col:[.95,.46,.16,1],tile:qt.maple,size:.12},$d={col:[1,1,1,1],tile:qt.snow,size:.085},ca={async train(s,t){t.idleName="focus",t.x=-1.7,s.frame("crane",{cut:!0,w:3.2,hgt:2.9}),s.cine(!0),s.frame("soloB",{k:.8,cut:!1}),s.after(.4,()=>s.caption("\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.",3)),await s.run(t,-.1,1.5),t.play("stand",.35),await s.real(.35),s.puff(t,8),s.face(t,{k:1}),await s.real(.75),t.play("focus",.4);let e=async(i,n,r,a,o={})=>{s.frame(a,Object.assign({k:2.5,cut:!0},o.fr));let l=s.strikePoint(t,i),c=[].concat(t.actions[i].getClip().meta.hit)[0]/n;await s.wait(.25);let h=Zd(s,l,Zi,c+(o.pre||.1),r);await s.wait(o.pre||.1),await s.attack(t,null,Object.assign({clip:i,res:"air",speed:n,tail:.55,onHit:()=>{s.parts.kill(h.i);let u=h.at();o.on(u)}},o.at))};t.express(0,1.6,.8),await e("chop",1.5,.26,"solo",{on:i=>{s.parts.spawn([i.x,i.y,i.z],[1.5,.9,-.3],Zi.col,Zi.size,2.6,.8,.9,0,{tile:Zi.tile,spin:7,flip:5}),s.stage.gust+=.9,s.dust(t,6)}}),s.caption("\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.",1.9),t.face=1,await s.move(t,-.25,.5),await e("cross",1.05,-.34,"soloB",{on:i=>{s.parts.spawn([i.x,i.y,i.z],[.06,-.24,0],Zi.col,Zi.size,1.6,0,0,0,{tile:Zi.tile,spin:1.5,flip:1}),s.puff(t,14)}}),s.caption("\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.",1.9),await s.move(t,-.3,.45),s.face(t,{k:1.2}),await s.breath({dur:1.7,stand:!1}),s.P.hushT=.9,s.scale=1,await e("lunge",1.15,0,"hero",{pre:.15,fr:{w:2.05,dx:.5,hgt:1.24,ty:.55,yaw:.3,clear:!1},at:{tail:.9},on:i=>{t.meet={at:()=>Se($t(t)+1.05,.6,.2),a:.16,b:.3,tip:!0,hold:!0,lim:.5},s.slow(.18,1.5),s.hitstop(.1),s.cuts(i,1,{s:.7,roll:.5,ttl:.4});for(let n of[-1,1])s.parts.spawn([i.x,i.y,i.z],[.16*n,.16,.1*n],Zi.col,Zi.size*.8,3.4,.32,.7,0,{tile:Zi.tile,spin:2*n,flip:1.6});s.after(.9,()=>{s.P.hushT=0}),s.after(1.2,()=>lh(s,t,null,{far:2.6}))}}),t.meet=null,t.play("stand",.5),s.frame("solo",{k:1.4,zoom:1.1}),s.title("\u6DF8\u98A8\u62C2\u5875","\uCCAD\uD48D\uBD88\uC9C4"),await s.wait(.5),t.express(1,1.1,.6),await s.wait(1),s.cine(!1)},async awaken(s,t){t.idleName="stand",t.x=0,s.frame("crane",{cut:!0,w:3,hgt:2.7}),s.cine(!0),s.frame("soloB",{k:.7,cut:!1,yaw:-.5}),t.play("stand",0),await s.real(1),s.caption("\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.",1.9),t.express(0,1.3,.7),await s.attack(t,null,{clip:"guard",res:"air",speed:1,tail:.5,hits:[.55],keep:!0,onHit:()=>{s.shake(.02),s.dust(t,12)}}),s.caption("\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.",1.9),s.frame("hero",{cut:!0,k:2,yaw:.5}),t.express(0,1.4,1),await s.attack(t,null,{clip:"cleave",res:"air",speed:1.2,tail:.7,onHit:()=>{s.stage.gust+=1,s.dust(t,14),s.shake(.03)}}),s.face(t,{k:1}),await s.breath({dur:2,stand:!1,text:"\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4."}),s.P.hushT=.55;let e=a=>{t.trailT=.5,s.petals(Se($t(t),.65),a,{v:.8,ttl:3,r:.35,size:.055,grav:.3}),s.sfx("whoosh")};s.frame("soloB",{cut:!0,k:1.6,yaw:-.75,zoom:1.12});for(let[a,o,l]of[["weave",.85,.85],["side",.85,.85],["duck",.95,.85]])t.play(a,.3,l),t.rmK=.7,e(14),await s.wait(o),Math.abs(t.x)>.7&&s.move(t,t.x*.4,.8).catch(()=>{});t.play("stand",.35),s.frame("hero",{cut:!0,k:1.4,yaw:.95,w:1.3}),t.express(2,1.3),await s.wait(.45),s.P.hushT=1;let i=s.strikePoint(t,"spin"),n=1.05,r=Zd(s,i,$d,1.32/n+.05,0,.16);s.slow(.6,2),await s.attack(t,null,{clip:"spin",res:"air",speed:n,tail:.7,keep:!0,onHit:()=>{s.parts.kill(r.i),s.slow(.16,1.7),s.cuts(i,1,{s:.55,roll:.3,ttl:.4});for(let a of[-1,1])s.parts.spawn([i.x,i.y,i.z],[.1*a,.1,.05*a],$d.col,.06,3.4,.2,.8,0,{tile:qt.snow,spin:a})}}),s.frame("solo",{k:1.2,zoom:1.12}),s.petals(Se($t(t)+.2,.5),70,{v:1.5,ttl:3.4,r:.5,size:.065,grav:.32}),s.sfx("qi"),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),t.play("stand",.7),s.after(.7,()=>{s.P.hushT=0}),await s.wait(1.7),s.cine(!1)},async bamboo(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uD751\uC758\uC778",{l:"ang"}),s.cine(!0);let i=(r=3,a=.8)=>{let o=s.stage.cutBamboo($t(e),a,r);o.forEach((l,c)=>s.after(c*.05,()=>{s.cuts(l,1,{s:1.1,roll:.3,ttl:.35,color:13625087}),s.petals(l,8,{tile:qt.bamboo,color:[.4,.62,.44,1],v:1.2,size:.07,ttl:2.4})})),o.length&&s.sfx("bamboo")};s.caption("\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.",2.4),t.express(1,1.3,.8),s.frame("faceA",{cut:!0,k:1}),await s.real(1.1),s.apart(e,t,2.7),s.frame("low",{cut:!0}),await s.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",camO:{cut:!0},speed:1.1,onHit:()=>i(3,.9)}],[e,t,{clip:"sweep",res:"dodge",dodge:"duck",cam:"wide",speed:1.25,onHit:()=>i(2,.62)}],[e,t,{clip:"cleave",res:"block",cam:"wideR",speed:1.2,tail:.3}]]),s.detail(t,"tip"),await s.breath({dur:1.5,stand:!1,text:"\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4."}),await s.flow([[t,e,{clip:"chop",res:"block",cam:"low",speed:1.25}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",speed:1.25,tail:.18}]]),await s.cutin(t,"ser",.6),await s.attack(t,e,{clip:"lunge",res:"hit",speed:1.3,cam:s.portrait?"wideR":"wide",name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",tail:.45,keep:!0,onHit:()=>lh(s,t,e)}),await s.reset(.3),await s.flow([[e,t,{clip:"double",res:["block","dodge"],dodge:"side",cam:"wide",speed:1.35,tail:.2}],[t,e,{clip:"whirl",res:"block",cam:"low",speed:1.3}]]),await s.attack(t,e,{clip:"rising",res:"hit",heavy:!0,finish:!0,cam:"wideR",speed:1.3,onHit:()=>i(2,1.1)}),s.caption("\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.",1.9),s.frame("wide",{k:2.4}),await s.wait(.35),s.smoke(Se($t(e),.35)),s.sfx("whoosh"),e.trailT=1,e.face=1,s.shotSpec=null;let n=s.token($t(e)+.1,.75,.2);await s.run(e,4.2,3.6),e.root.visible=!1,s.shot({yaw:.2,pitch:.62,tx:n.position.x,ty:.02,tz:n.position.z,dist:.95,fov:30,cut:!0,roll:0},1),s.camT.dist=.75,await s.real(1.5),s.cine(!1)},async spar(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{r:"s"}),s.cine(!0),s.caption("\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.",2.2),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.4),s.frame("wide",{cut:!0}),await s.flow([[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.2}],[t,e,{clip:"chop",res:"block",speed:1.25}],[e,t,{clip:"cleave",res:"dodge",dodge:"side",cam:"wideR",speed:1.25,tail:.2}],[t,e,{clip:"whirl",res:"dodge",dodge:"hop",cam:"low",speed:1.3,tail:.2}],[e,t,{clip:"chop",res:"block",cam:"wide",speed:1.3,tail:.3}]]),s.caption("\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.",3),await s.reset(.35),s.detail(t,"feet"),s.petals(Se($t(t)-.5,.25),16,{v:.5,dx:1.4,r:.5,h:.3,ttl:2,size:.05}),await s.breath({dur:1.2,stand:!1}),s.apart(t,e,2.5),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.15}],[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.3,tail:.2}],[t,e,{clip:"twin",res:["block","block"],cam:"wide",speed:1.4,tail:.2}]]),await s.cutin(e,"s",.55),Ji(s,e,.8),await s.attack(e,t,{clip:"lunge",res:"dodge",dodge:"side",cam:"wideR",name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.3,tail:.25,keep:!0,onHit:()=>{la(s,e,t,!0),s.petals(Se($t(t),.5),40,{dx:e.face*2.4,v:1.2})}}),e.au&&(e.au.want=0),await s.reset(.25),s.face(t,{k:3}),await s.breath({dur:.9}),await s.attack(e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.3,tail:.2,keep:!0}),s.slow(.6,.5),e.play("hit",.3,.55),t.meet=null,await s.attack(t,e,{clip:"spin",res:"stop",cam:"wide",camO:{k:6,zoom:.72,ty:.7},name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",hold:.35,keep:!0,speed:1.5,onHit:()=>{let i=t.x,n=$t(e)-t.face*.87;s.rtween(.14,r=>{t.x=i+(n-i)*r}).catch(()=>{}),Kb(s,t,e),lh(s,t,e,{far:2.4,y:.8})}}),await s.real(.7),s.frame("neck",{cut:!0,k:1,w:1.75,hgt:.92,ty:.76,tx:($t(t)+$t(e))/2+.06*t.face,yaw:-.3}),s.camSpin=.05,await s.real(1.7),s.cine(!1)},async betray(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{l:"cry",r:"smk"}),s.cine(!0),s.caption('"\uBC31\uB9AC\uD604\u2014!!"',1.6),await s.cutin(t,"cry",.7),s.apart(t,e,2.8),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.2}],[t,e,{clip:"combo",skip:1,res:["block","dodge"],dodge:"side",cam:"wideR",speed:1.45,tail:.15}]]),await s.attack(t,e,{clip:"chop",speed:1.4,res:"block",heavy:!0,repel:!0,cam:"wide"}),s.caption("\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.",2.6),t.express(1,1.4),await s.wait(.3),await s.reset(),Ji(s,e),s.warp(t,t.x-1.2),e.play("charge",.2,1.1),s.frame("heroB",{cut:!0,k:1}),await s.real(1),s.toIdle(e,.3),s.face(t,{k:3}),await s.breath({dur:1.2,text:"\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C."}),await s.cutin(e,"smk",.65),s.apart(e,t,2.8),await s.flow([[e,t,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.2,onHit:()=>{la(s,e,t),s.crack($t(t),0,1.9),s.caption("\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.",2.4)}}],[e,t,{clip:"sweep",res:"hit",cam:"wideR",speed:1.3,tail:.2}],[e,t,{clip:"cleave",res:"hit",heavy:!0,noslow:!0,finish:!0,cam:"wide",speed:1.25,tail:.5,onHit:()=>{s.breakSword(t,.48),s.sfx("snap"),s.slow(.16,1.6),t.express(1,3)}}]]),s.caption("\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.",2.6),s.P.hushT=.8,s.frame("faceA",{k:1.5,cut:!0,w:.6,hgt:.5}),await s.wait(1),s.P.hushT=0,await s.reset(.15),s.stage.gust+=1,Ji(s,e,1.2),await s.attack(e,t,{clip:"lunge",res:"hit",heavy:!0,down:!0,noslow:!0,cam:"wide",camO:{yaw:.3,k:5},keep:!0,tail:.05,speed:1.35,onHit:()=>la(s,e,t)}),t.kv=0;let i=t.x+t.kx,n=Math.max(-3.4,i-.75),r=t.z;t.kx=0,t.dash=!0,t.play("heavy",.06,.8,.12),t.trailT=0,s.slow(.55,1.4),s.after(.24,()=>{s.flows.drop(),s.speed(!1),s.shotSpec=null,s.shot({yaw:-.62,pitch:.04,tx:n+(s.portrait?.16:.1),ty:.56,tz:-2.1,dist:s.portrait?4.1:2.7,fov:34,cut:!0,roll:.03},2),s.camSpin=0}),s.tween(.62,a=>{t.x=i+(n-i)*a,t.z=r+(-2.62-r)*a,t.y=.3*Math.sin(Math.PI*Math.min(1,a*1.05))+.16*a,t.tilt=.62*a,t.tiltV=0},a=>a).catch(()=>{}),await s.wait(.56),s.breakRail(n),s.hitstop(.1),await s.tween(.34,a=>{t.z=-2.62-.75*a,t.x=n-.1*a,t.y=.16-1.5*a*a,t.tilt=.62+.9*a,t.tiltV=0},a=>a),t.root.visible=!1,t.dash=!1,e.au&&(e.au.want=0),e.play("stand",0,1,.6),e.express(0,0),s.warp(e,n+.55),e.z=-1.35,e.aim=0,e.nod=.3,s.scale=1,s.slowT=0,s.P.hushT=.45,e.kx=e.kv=0,e.update(0),s.frame("faceB",{cut:!0,k:1,w:.6,hgt:.52}),await s.real(1.1),e.aim=-1.2,e.nod=.5,e.update(0),s.shotSpec=null,s.shot({yaw:-.3,pitch:-.02,tx:n+(s.portrait?.42:.3),ty:.72,tz:-1.5,dist:s.portrait?4:3.1,fov:34,cut:!0,roll:0},1),s.camSpin=-.05,s.camT.dist=s.portrait?3.5:2.7,await s.real(1.8),s.P.hushT=0,s.cine(!1)},async hyun(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604"),s.cine(!0),s.caption("\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.",2.2),Ji(s,e),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.3),await s.flow([[e,t,{clip:"cross",res:"block",cam:"wide",speed:1.3}],[e,t,{clip:"double",res:["block","block"],cam:"wideR",speed:1.4}],[e,t,{clip:"cleave",res:"hit",heavy:!0,cam:"low",speed:1.3,tail:.5,onHit:()=>s.crack($t(t),0,1.4)}]]),s.caption("\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.",2.8),await s.wait(.3),await s.reset(),s.detail(t,"mist"),s.petals(Se($t(t)+.5*t.face,1.25),14,{v:.25,r:.5,h:.3,up:-.2,ttl:4,size:.045,grav:.22}),t.express(2,1.3),await s.breath({dur:1.8,stand:!1,text:"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4."});let i=()=>{t.trailT=.4,s.petals(Se($t(t),.6),12,{v:.7,ttl:1.8,size:.05})};Ji(s,e),await s.cutin(e,"ang",.55),s.apart(e,t,2.7),await s.attack(e,t,{clip:"leap",res:"dodge",dodge:"roll",fly:!0,cam:"low",camO:{cut:!0},speed:1.2,name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",keep:!0,tail:.55,onHit:()=>{la(s,e,t,!0),i()}}),s.toIdle(e,.3),s.toIdle(t,.3),s.frame("wide",{cut:!0}),await s.swap(.36),await s.flow([[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.35,tail:.18,onHit:i}],[t,e,{clip:"cross",res:"hit",cam:"low",speed:1.35,tail:.3}]]),s.caption("\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.",2.2),await s.reset(.3),Ji(s,e),await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["duck","side"],cam:"wide",speed:1.4,tail:.18,onHit:i}],[t,e,{clip:"rising",res:"hit",cam:"low",speed:1.35,tail:.3}]]),s.caption("\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.",2.2),await s.reset(.3),Ji(s,e),s.frame("faceB",{cut:!0,k:1.5}),await s.real(.8),await s.attack(e,t,{clip:"lunge",speed:1.45,res:"dodge",dodge:"side",cam:"wideR",keep:!0,tail:.2,onHit:()=>{la(s,e,t,!0),i()}}),await s.reset(.2),await s.cutin(t,"ser",.7),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Jd(s,t,e),e.au&&(e.au.want=0),e.play("stagger",.1,.8),e.kv+=t.face*1.5,t.rmK=0,t.play("stand",.5);let n=$t(e)+t.face*.1,r=s.disarm(e,$t(e)-t.face*.62,.34,{t:.95,h:.75,n:2}).catch(()=>{});s.slow(.4,1.6),s.frame("wideR",{k:5,cut:!0}),await s.wait(.42),s.shotSpec=null,s.shot({yaw:.25,pitch:.1,tx:n-t.face*.72,ty:.24,tz:.3,dist:1.7,fov:30,cut:!0,roll:0},1),s.camSpin=.06,await r,e.kneel(1,.55),s.scale=1,s.slowT=0,await s.real(.85),t.warped=!0,t.x=$t(e)+t.face*.6,t.kx=0,t.face=-t.face,t.aim=0,t.play("spin",0,1,1.12),t.z=0,e.face=-e.face,e.kx=e.kv=0,e.play("hit",0,.5,.45),e.meet={at:()=>Se($t(e)-e.face*.1,.04,.3),a:.01,b:.2,tip:!0,hold:!0},s.frame("wide",{cut:!0,k:1.4,zoom:.95}),await s.wait(.2),t.cur.paused=!0,t.meet={at:()=>tf(e,t),a:.25,b:.2,tip:!0,hold:!0,lim:1.1},e.nod=-.12,e.express(1,9,.8),s.dustSnow($t(e)),await s.real(1.3),s.frame("neck",{cut:!0,k:1,w:1.3,hgt:1,ty:.68,yaw:-.1*t.face}),await s.real(1.5),t.express(1,2,.6),s.frame("closeA",{cut:!0,k:1,w:.8,hgt:.62}),await s.real(1.3),s.cine(!1)},async final(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uB0A8\uAD81\uD601"),s.cine(!0),Ji(s,e,.8);let i=s.fighters&&Yb(s,e);s.caption("\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.",2.8),s.frame("heroB",{k:1.2,cut:!0}),await s.real(1),await s.cutin(e,"smk",.55),s.apart(e,t,2.6),await s.flow([[e,t,{clip:"broad",res:"dodge",dodge:"hop",fly:!0,cam:"low",camO:{cut:!0},name:"\u8987\u5929\u7F61\u6C23",sub:"\uD328\uCC9C\uAC15\uAE30",speed:1.05,tail:.3,onHit:()=>Zs(s,e,5)}],[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.35}],[t,e,{clip:"chop",res:"block",speed:1.4}],[e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.2,tail:.2,onHit:()=>Zs(s,e,2)}]]),await s.attack(t,e,{clip:"cleave",res:"block",repel:!0,heavy:!0,cam:"wide",keep:!0,tail:.3,speed:1.35}),s.flows.dome(Se($t(e),.1),Al,{s0:.6,s1:1.5,ttl:.9}),s.caption("\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.",2.4),s.toIdle(e,.3),Ji(s,e,1),await s.wait(.2),await s.flow([[e,t,{clip:"chop",res:"block",heavy:!0,cam:"wideR",speed:1.2,onHit:()=>Zs(s,e,3)}],[e,t,{clip:"cleave",res:"hit",heavy:!0,finish:!0,cam:"low",speed:1.2,tail:.5,onHit:()=>Zs(s,e,5)}]]),s.caption("\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.",2.6),await s.wait(.35),await s.reset(),s.face(t,{k:3}),await s.breath({dur:1.5,text:"\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B."});let n=()=>{t.trailT=.4};await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["weave","duck"],cam:"wide",speed:1.3,tail:.2,onHit:()=>{Zs(s,e,2),n()}}],[t,e,{clip:"whirl",res:"hit",cam:"low",speed:1.4,tail:.2}],[e,t,{clip:"sweep",res:"dodge",dodge:"side",cam:"wideR",speed:1.3,tail:.18,onHit:()=>{Zs(s,e,3),n()}}]]),await s.reset(.15),await s.cutin(t,"ang",.55),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Jd(s,t,e,{wait:.3,hold:.45,n:5}),e.play("heavy",.08,1),e.kv+=t.face*2,e.au&&(e.au.want=.3),s.frame("wideR",{k:5,cut:!0}),s.caption('"\uC774, \uC774\uB188\uC774\u2026!"',1.8),await s.wait(.9),t.face=-t.face,e.face=-e.face,t.aim=e.aim=0,await s.reset(.5),Ji(s,e,1.25),s.frame("faceB",{k:1.2,cut:!0,w:.6,hgt:.56}),s.caption("\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.",2.6),e.play("charge",.2,.9),e.gather=!0,s.stage.gust+=1.5,await s.real(1.1),s.frame("wide",{k:2,cut:!0,zoom:1.12,pitch:-.06});for(let u=0;u<6;u++)s.after(u*.16,()=>{if(s.dead)return;let f=u%2?1:-1;s.flows.pillar(Se($t(e)+f*(.35+u*.13),0,-.3-Fi()*.5),Al,{h:2.6,w:.8,ttl:1}),s.crack($t(e)+f*.3*u,-.1,1.3),s.shake(.03+u*.008),s.sfx("thud")});await s.real(1.5);let r=e.x;s.warp(e,r+e.face*-1.5),s.frame("hero",{k:2.5,cut:!0,yaw:.35*t.face}),t.play("focus",.3),await s.breath({dur:2,text:"\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4."}),e.gather=!1,i.off=!0,await s.cutin(t,"ser",.75),s.warp(e,r),s.frame("wide",{cut:!0,zoom:1.05}),s.slow(.015,99),s.ink(!0,Se($t(t),.7)),s.title("\u96EA\u88CF\u7121\u540D","\uC124\uB9AC\uBB34\uBA85"),s.sfx("wind"),await s.real(1.35);let a=t.face,o=$t(e)+a*1.02,l=t.x;s.scale=1,s.slowT=0,t.rmK=0,t.play("chop",.05,1.6,.2),t.trailT=.3,s.sfx("slash"),t.dash=!0,await s.tween(.24,u=>{t.x=l+(o-l)*u,t.z=.36*Math.sin(u*Math.PI)}),t.dash=!1;let c=Se($t(e),.72,.3);s.slow(.02,99),s.cuts(c,1,{ink:!0,color:328965,s:7,roll:-.22,ttl:.09}),await s.real(1.25),s.ink(!1),s.scale=1,s.slowT=0,s.impactCut(2),s.breakSword(e,.4,{stick:[$t(e)-a*.85,.42]}),s.sfx("snap"),s.sfx("qi"),e.au&&(e.au.want=0),e.au=null,e.play("stagger",.1,.7),t.play("stand",.4),s.impact(c,{big:!0,ring:!0,tint:Qd,dir:a}),s.flows.dome(c,16777215,{s0:.3,s1:3.4,ttl:.8}),s.shake(.09),s.sfx("hit"),s.sfx("thud"),s.frame("wideR",{cut:!0,k:3}),s.slow(.3,1.4),s.petals(Se($t(e),.1),90,{tile:qt.snow,color:[1,1,1,.95],v:2.6,r:1.1,size:.045,ttl:3,up:1.3,grav:1.1}),e.express(1,2.4),await s.wait(.62);let h=$t(e);e.kneel(1,.5),await s.wait(.5),s.scale=1,s.slowT=0,e.meet={at:()=>Se($t(e)+e.face*.34,.02,.2),a:.4,b:.3,tip:!0,hold:!0,lim:.9},s.dustSnow(h,46),s.sfx("thud"),s.shake(.05),s.punch(8),await s.real(.75),s.shotSpec=null,s.shot({yaw:.3,pitch:.1,tx:h-a*.85,ty:.15,tz:.4,dist:1.25,fov:30,cut:!0,roll:0},1),s.camSpin=.06,await s.real(.8),s.face(t,{k:1,w:.5,hgt:.44}),t.express(2,.5),s.puff(t,12),await s.real(1.15),e.nod=.12,s.frame("wide",{cut:!0,k:1,zoom:1}),s.frame("wide",{k:.8,cut:!1,zoom:.84}),await s.real(2.3),s.cine(!1)}};function Yb(s,t){let e={off:!1},i=()=>{s.dead||e.off||t.down||(s.parts.spawn([$t(t)+(Fi()-.5)*.5,.06,(Fi()-.5)*.3],[(Fi()-.5)*.1,.35+Fi()*.3,0],[1,.94,.92,.22],.16,1.4,0,.6,0,{tile:qt.smoke,grow:2}),s.after(.12,i))};return i(),e}var ef={en:{'"\uBC31\uB9AC\uD604\u2014!!"':'"Baekri Hyeon\u2014!!"','"\uC774, \uC774\uB188\uC774\u2026!"':'"You... you little...!"',"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4.":"...Empty yourself. Remember Master's plum branch.","\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B.":"...Count your breaths. One. Two. Three.",\uAC74\uB108\uB6F0\uAE30:"Skip","\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.":"Snow melts to steam with every step. A hundred and twenty years of inner energy.","\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.":"From wrist to shoulder, my arm turns to ice.","\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.":"The blade never reaches me.","\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.":"The sword broke. My father's sword.",\uB099\uB9E4\uBB34\uC131:"Falling Plum, No Sound",\uB0A8\uAD81\uD601:"Namgung Hyeok","\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4.":"In the snow there are no names. Breathe all the way out.","\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.":"Two sets of footprints in the snow. No one else's.","\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.":"Too late. I ran out of air.","\uB458.":"Two.","\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.":"Meeting it is force, too.","\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.":"The Alliance Leader draws up all hundred and twenty years of it.",\uBB34\uB9BC\uB9F9\uC8FC:"Lord of the Martial Alliance","\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790":"Pupil of a Nameless Mountain","\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.":"Holding back is force. Meeting it is force. Force cannot win this.","\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.":"Holding it back is force.","\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.":"It was not a weight anyone could hold back.","\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4.":"Don't hold it back. Don't meet it. Just let go.",\uBC31\uB9AC\uD604:"Baekri Hyeon",\uBC31\uD64D\uAD00\uC77C:"White Rainbow Pierces the Sun","\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.":"It won't cut. His qi stands like a wall.","\uBCF5\uBA74\uC758 \uC790\uAC1D":"The Masked Assassin","\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.":"The mask slips away beyond the bamboo.","\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.":"My brother's sword has no openings. Except between one breath and the next.",\uC124\uB9AC\uBB34\uBA85:"Nameless in the Snow","\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.":"Hundreds of eyes turn to the stage.",\uC228:"breath","\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C.":"Take it with breath, the way Master taught.","\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026":"Steadying the breath\u2026","\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.":"Cut when your breath is all the way out. Exactly then.","\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.":"All his inner energy, cutting only air.",\uC5F0\uBB34\uC9C4:"Yeon Mujin","\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.":"Too early. I tensed up.","\uC774\uB984 \uC5C6\uB294 \uAC80":"The Sword Without a Name","\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615":"First Disciple of Cheongun",\uCCAD\uD48D\uBD88\uC9C4:"Clear Wind Sweeps the Dust","\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.":"The same mask as that night eight years ago. My hands shake.",\uD328\uCC9C\uAC15\uAE30:"Heaven-Conquering Qi","\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4.":"One, two, three. A long breath out.","\uD558\uB098.":"One.",\uD751\uC758\uC778:"Man in Black","\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.":"Force alone cannot overcome a hundred and twenty years."}};var Rl=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq1Zkdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:59Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var b=m.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var M=0,y=0;y<m.length;++y)v[M++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function l(m,v,y,b,M,S,_){var w=m.exports.sbrk,C=b+3&-4,T=w(C*M),I=w(S.length),D=new Uint8Array(m.exports.memory.buffer);D.set(S,I);var B=v(T,b,M,I,S.length);if(B==0&&_&&_(T,C,M),y.set(D.subarray(T,T+b*M)),w(T-w(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function d(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),M=u.length;M<m;++M)u[M]=p(b);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(b)}function x(m,v,y,b,M){for(var S=u[0],_=1;_<u.length;++_)u[_].pending<S.pending&&(S=u[_]);return new Promise(function(w,C){var T=new Uint8Array(y),I=++f;S.pending+=m,S.requests[I]={resolve:w,reject:C},S.object.postMessage({id:I,count:m,size:v,source:T,mode:b,filter:M},[T.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var b=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,v,y,b,M){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,y,b,r.exports[c[M]])},decodeIndexBuffer:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,y,b)},decodeIndexSequence:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexSequence,m,v,y,b)},decodeGltfBuffer:function(m,v,y,b,M,S){l(r,r.exports[h[M]],m,v,y,b,r.exports[c[S]])},decodeGltfBufferAsync:function(m,v,y,b,M){return u.length>0?x(m,v,y,h[b],c[M]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[h[b]],S,m,v,y,r.exports[c[M]]),S})}}})();var xi={};xi.supported=!0;xi.ready=Promise.resolve();function gi(s){if(!s)throw new Error("Assertion failed")}function Cl(s){return s>>>1^-(s&1)}xi.decodeVertexBuffer=(s,t,e,i,n)=>{gi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),l=r===0?e:e+e/4,c=i.length-l,h=i.slice(c,c+e),u=r===0?null:i.slice(c+e,c+l),f=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let g=Math.min(t-x,a),m=(g+15&-16)>>>4,v=(m+3&-4)>>>2,y=f;f+=r===0?0:e/4,o.fill(0);for(let b=0;b<e;b++){let M=b*g,S=r===0?0:i[y+(b>>>2)]>>>((b&3)<<1)&3;if(S===2)continue;if(S===3){o.set(i.subarray(f,f+g),M),f+=g;continue}let _=f;f+=v;for(let w=0;w<m;w++){let C=i[_+(w>>>2)]>>>((w&3)<<1)&3,T=p[r===0?0:S+1][C],I=M+(w<<4);if(T!==0)if(T===1){let D=f;f+=2;for(let B=0;B<16;B++){let L=B&7,z=i[D+(B>>>3)]>>>L&1;z===1&&(z=i[f++]),o[I+B]=z}}else if(T===2){let D=f;f+=4;for(let B=0;B<16;B++){let L=6-((B&3)<<1),z=i[D+(B>>>2)]>>>L&3;z===3&&(z=i[f++]),o[I+B]=z}}else if(T===4){let D=f;f+=8;for(let B=0;B<16;B++){let L=4-((B&1)<<2),z=i[D+(B>>>1)]>>>L&15;z===15&&(z=i[f++]),o[I+B]=z}}else o.set(i.subarray(f,f+16),I),f+=16}}for(let b=0;b<g;b++){let M=x+b;for(let S=0;S<e;S+=4){let _=r===0?0:u[S>>>2]&3;if(gi(_!==3),_===0)for(let w=S;w<S+4;w++){let C=Cl(o[w*g+b]),T=h[w]+C&255,I=M*e+w;s[I]=h[w]=T}else if(_===1)for(let w=S;w<S+4;w+=2){let C=Cl(o[w*g+b]+(o[(w+1)*g+b]<<8)),T=h[w]+(h[w+1]<<8);T=T+C&65535;let I=M*e+w;s[I]=h[w]=T&255,s[I+1]=h[w+1]=T>>>8}else if(_===2){let w=S,C=o[w*g+b]+(o[(w+1)*g+b]<<8)+(o[(w+2)*g+b]<<16)+(o[(w+3)*g+b]<<24),T=h[w]+(h[w+1]<<8)+(h[w+2]<<16)+(h[w+3]<<24),I=u[S>>>2]>>>4;T=T^(C>>>I|C<<32-I);let D=M*e+w;s[D]=h[w]=T&255,s[D+1]=h[w+1]=T>>>8&255,s[D+2]=h[w+2]=T>>>16&255,s[D+3]=h[w+3]=T>>>24}}}}let d=Math.max(l,r===0?32:24);if(gi(f==i.length-d),n==="OCTAHEDRAL"){gi(e===4||e===8);let x=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4),g=e===4?127:32767;for(let m=0;m<t*4;m+=4){let v=x[m+0],y=x[m+1],b=x[m+2];v/=b,y/=b;let M=1-Math.abs(v)-Math.abs(y),S=Math.max(-M,0);v-=v>=0?S:-S,y-=y>=0?S:-S;let _=g/Math.sqrt(v*v+y*y+M*M);x[m+0]=Math.round(v*_),x[m+1]=Math.round(y*_),x[m+2]=Math.round(M*_)}}else if(n==="QUATERNION"){gi(e===8);let x=new Int16Array(s.buffer,s.byteOffset,t*4);for(let g=0;g<t*4;g+=4){let m=x[g+3],v=m&3,y=Math.SQRT1_2/(m|3),b=x[g+0]*y,M=x[g+1]*y,S=x[g+2]*y,_=Math.sqrt(Math.max(0,1-b*b-M*M-S*S));x[g+(v+1)%4]=Math.round(b*32767),x[g+(v+2)%4]=Math.round(M*32767),x[g+(v+3)%4]=Math.round(S*32767),x[g+(v+0)%4]=Math.round(_*32767)}}else if(n==="EXPONENTIAL"){gi((e&3)===0);let x=new Uint32Array(1),g=new Float32Array(x.buffer),m=new Int32Array(s.buffer,s.byteOffset,t*(e/4)),v=new Float32Array(s.buffer,s.byteOffset,t*(e/4));for(let y=0;y<t*(e/4);y++){let b=m[y],M=b>>24,S=b<<8>>8;x[0]=M+127<<23,v[y]=g[0]*S}}else if(n==="COLOR"){gi(e===4||e===8);let x=(1<<e*2)-1,g=new(e===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,t*4),m=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4);for(let v=0;v<t*4;v+=4){let y=g[v+0],b=m[v+1],M=m[v+2],S=g[v+3],w=(1<<31-Math.clz32(S)+1)-1,C=y+b-M,T=y+M,I=y-b-M,D=S&w>>1;D=D<<1|D&1;let B=x/w;g[v+0]=Math.round(C*B),g[v+1]=Math.round(T*B),g[v+2]=Math.round(I*B),g[v+3]=Math.round(D*B)}}};function os(s,t){return s[s.offset-1-t&s.length-1]}function ke(s,t){let e=s.offset;s[e]=t,s.offset=e+1&s.length-1}xi.decodeIndexBuffer=(s,t,e,i)=>{gi(i[0]===225),gi(t%3===0),gi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=t/3,a=1,o=a+r,l=i.length-16;function c(){let g=0;for(let m=0;;m+=7){let v=i[o++];if(g|=(v&127)<<m,v<128)return g}}let h=0,u=0,f=new Uint32Array(32),p=new Uint32Array(16);f.offset=0,p.offset=0;function d(g){return u+=Cl(g)}let x=0;for(let g=0;g<r;g++){let m=i[a++],v=m>>>4,y=m&15;if(v<15){let b=os(f,(v<<1)+0),M=os(f,(v<<1)+1),S=-1;if(y===0)S=h++,ke(p,S);else if(y<13)S=os(p,y);else if(y===13)S=--u,ke(p,S);else if(y===14)S=++u,ke(p,S);else if(y===15){let _=c();S=d(_),ke(p,S)}ke(f,M),ke(f,S),ke(f,S),ke(f,b),n[x++]=b,n[x++]=M,n[x++]=S}else{let b=-1,M=-1,S=-1;if(y<14){let _=i[l+y],w=_>>>4,C=_&15;b=h++,w===0?M=h++:M=os(p,w-1),C===0?S=h++:S=os(p,C-1),ke(p,b),w===0&&ke(p,M),C===0&&ke(p,S)}else{let _=i[o++];_===0&&(h=0);let w=_>>>4,C=_&15;y===14?b=h++:b=d(c()),w===0?M=h++:w===15?M=d(c()):M=os(p,w-1),C===0?S=h++:C===15?S=d(c()):S=os(p,C-1),ke(p,b),(w===0||w===15)&&ke(p,M),(C===0||C===15)&&ke(p,S)}ke(f,b),ke(f,M),ke(f,M),ke(f,S),ke(f,S),ke(f,b),n[x++]=b,n[x++]=M,n[x++]=S}}};xi.decodeIndexSequence=(s,t,e,i)=>{gi(i[0]===209),gi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<t;l++){let c=a(),h=c&1,u=Cl(c>>>1);n[l]=o[h]+=u}};xi.decodeGltfBuffer=(s,t,e,i,n,r)=>{let a={ATTRIBUTES:xi.decodeVertexBuffer,TRIANGLES:xi.decodeIndexBuffer,INDICES:xi.decodeIndexSequence};gi(a[n]!==void 0),a[n](s,t,e,i,r)};xi.decodeGltfBufferAsync=(s,t,e,i,n)=>{let r=new Uint8Array(s*t);return xi.decodeGltfBuffer(r,s,t,e,i,n),Promise.resolve(r)};function nf(s){let t={p:{}},e=(u,f)=>t.p[u]||(t.p[u]=f().catch(p=>{throw delete t.p[u],p}));async function i(u){let f=await fetch(u);if(!f.ok)throw new Error(u+" "+f.status);return f.json()}async function n(u){let f=await fetch(u);if(!f.ok)throw new Error(u+" "+f.status);return new Uint8Array(await f.arrayBuffer())}let r=u=>u.data?Promise.resolve(Uint8Array.from(atob(u.data),f=>f.charCodeAt(0))):n(s+u.file),a=()=>e("dec",()=>(Rl.supported?Rl.ready.then(()=>Rl):Promise.reject(new Error("no wasm"))).catch(()=>xi)),o=u=>e("m:"+u,async()=>{let f=await i(s+u+".json");if(!f.bin)return f;let[p,d]=await Promise.all([r(f.bin),a()]),x=T=>p.subarray(f.bin.at[T][0],f.bin.at[T][0]+f.bin.at[T][1]),g=f.n,m=new Uint8Array(g*24),v=new Uint8Array(f.bin.icount*f.bin.isz);d.decodeVertexBuffer(m,g,24,x("v")),d.decodeIndexBuffer(v,f.bin.icount,f.bin.isz,x("i"));let y=new Uint8Array(g*6),b=new Uint8Array(g*4),M=new Uint8Array(g*4),S=new Uint8Array(g*4),_=new Uint8Array(g*3),w=f.lod?new Uint8Array(g*3):null,C=f.lod&&f.lod.map((T,I)=>{let D=new Uint8Array(T*f.bin.isz);return d.decodeIndexBuffer(D,T,f.bin.isz,x("ls"[I])),D});for(let T=0,I=0;T<g;T++,I+=24){for(let D=0;D<6;D++)y[T*6+D]=m[I+D];for(let D=0;D<4;D++)b[T*4+D]=m[I+6+D],M[T*4+D]=m[I+10+D],S[T*4+D]=m[I+14+D];for(let D=0;D<3;D++)_[T*3+D]=m[I+18+D],w&&(w[T*3+D]=m[I+21+D])}return Object.assign(f,{pos:y,uv:b,jo:M,we:S,nor:_,idx:v},w?{cloth:w,lodL:C[0],lodS:C[1]}:{})});return{face:u=>e("f:"+u,()=>new Rn().loadAsync(s+"face_"+u+".webp").catch(()=>null)),model:o,texture:u=>e("t:"+u,()=>new Rn().loadAsync(s+u+".webp")),clips:()=>e("clips",async()=>{let[u,f]=await Promise.all([i(s+"clips.json"),o("mj")]),p=u;if(u.bin){let[d,x]=await Promise.all([r(u.bin),a()]);p={};let g=(m,v,y)=>{let b=new Uint8Array(v*y),M=u.bin.at[m];return x.decodeVertexBuffer(b,v,y,d.subarray(M[0],M[0]+M[1])),b};for(let[m,v]of Object.entries(u.clips)){let y=Object.assign({},v,{rot:{},tr:{}});for(let[b,M]of Object.entries(v.rot))y.rot[b]=g(m+"/r/"+b,M,8);for(let[b,M]of Object.entries(v.tr||{}))y.tr[b]=g(m+"/t/"+b,M,12);p[m]=y}}return Hd(p,f.rest[0])})}}var uh="b3d/",Ui={mj:{model:"mj",scale:1,idle:"idleG",hem:.33,trail:10475775,sword:{kind:"jian",len:.44,blade:14213868,guard:6181440,grip:3806482,tassel:2903930}},bh:{model:"bh",scale:1.05,gold:!0,idle:"idleH",trail:16767370,sword:{kind:"jian",len:.5,blade:15920350,guard:13214812,grip:15524556,tassel:15787728}},ng:{model:"ng",scale:1.12,idle:"idleC",dark:!0,trail:16726556,sword:{kind:"dao",len:.56,w:.036,blade:13222586,guard:9313812,grip:2233360,tassel:null},aura:16726556},mask:{model:"mask",scale:1,idle:"idleC",trail:10120191,dark:!0,sword:{kind:"jian",len:.48,blade:5985896,guard:2760752,grip:1709088,tassel:8000544}}},Jb=.44+.097;Ui.mjs=Object.assign({},Ui.mj,{sword:{kind:"branch",len:.46,bare:!0,bark:5914672}});Ui.mjb=Object.assign({},Ui.mj,{trail:16762580,sword:{kind:"branch",len:.5}});Ui.mjh=Object.assign({},Ui.mj,{sword:Object.assign({},Ui.mj.sword,{len:.27}),reachK:(.27+.097)/Jb});var sf={mj:"\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790",mjh:"\uC774\uB984 \uC5C6\uB294 \uAC80",bh:"\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615",mask:"\uBCF5\uBA74\uC758 \uC790\uAC1D",ng:"\uBB34\uB9BC\uB9F9\uC8FC"},yi={out:s=>1-Math.pow(1-s,3),io:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,lin:s=>s},Pe=(s,t,e)=>Math.max(t,Math.min(e,s)),Zb=(s,t)=>s.spin!==void 0?s.spin:{wide:.05,wideR:-.05,low:.07,otsA:.05,otsB:-.05,chaseA:.06,chaseB:-.06}[t]||0,He=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},$b=`
.b3{position:absolute;inset:0;overflow:hidden;font-family:"Gowun Batang","Noto Serif KR",serif;color:#f4ecdc;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.b3 canvas{position:absolute;inset:0;width:100%;height:100%}
.b3 .bar{position:absolute;left:0;right:0;height:7.5%;background:#070605;z-index:3;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.b3 .bar.t{top:0;transform:translateY(-100%)}.b3 .bar.b{bottom:0;transform:translateY(100%)}
.b3.cine .bar{transform:none}
.b3 .cap{position:absolute;left:50%;bottom:calc(10% + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(860px,94%);text-wrap:balance;word-break:keep-all;box-sizing:border-box;padding:.45em 2.6em .5em;text-align:center;font-size:clamp(18px,3.1vh,27px);line-height:1.55;background:linear-gradient(90deg,transparent,rgba(8,7,6,.62) 18%,rgba(8,7,6,.62) 82%,transparent);text-shadow:0 2px 5px #000,0 0 12px #000;z-index:5;opacity:0;transition:opacity .35s;pointer-events:none}
.b3 .cap.on{opacity:1}
.b3 .name{position:absolute;right:7%;top:12%;z-index:5;display:flex;flex-direction:column;font-family:"Noto Serif KR",serif;font-weight:900;font-size:clamp(44px,9.5vh,96px);line-height:1.1;color:#f8f0e0;text-shadow:0 0 22px rgba(0,0,0,.95),3px 3px 0 rgba(0,0,0,.7);filter:url(#rough);pointer-events:none;opacity:0}
.b3 .name i{display:block;width:1.1em;height:1.1em;text-align:center;font-style:normal;opacity:0;transform:scale(2);filter:blur(12px)}
.b3 .name.on{opacity:1}.b3 .name.on i{animation:b3stamp .34s cubic-bezier(.15,.9,.25,1) forwards}
.b3 .name small{position:absolute;right:calc(100% + 10px);top:6px;writing-mode:vertical-rl;font-family:"Nanum Brush Script","Gowun Batang",cursive;font-weight:400;font-size:clamp(20px,3.6vh,34px);letter-spacing:.04em;color:#e8d9bb;white-space:nowrap;opacity:0;transition:opacity .4s .5s}
.b3 .name.on small{opacity:1}
.b3 .name.left{right:auto;left:7%}.b3 .name.left small{right:auto;left:calc(100% + 10px)}
.b3 .name.red{color:#ffd9c8;text-shadow:0 0 22px rgba(120,10,0,.95),3px 3px 0 rgba(60,0,0,.8)}
@keyframes b3stamp{60%{opacity:1;filter:blur(0)}100%{opacity:1;transform:none;filter:blur(0)}}
.b3 .vs{position:absolute;inset:0;z-index:7;opacity:0;pointer-events:none;overflow:hidden;--c:#8fc7ff;--d:#ffd98a}
.b3 .vs.on{opacity:1}
.b3 .vs .half{position:absolute;inset:0;overflow:hidden;transition:transform .55s cubic-bezier(.7,0,.25,1)}
.b3 .vs .l{clip-path:polygon(0 0,57.2% 0,42.8% 100%,0 100%);background:radial-gradient(ellipse at 24% 46%,color-mix(in srgb,var(--c) 34%,#0d1016),#07080b 72%);transform:translateX(-104%)}
.b3 .vs .r{clip-path:polygon(57.6% 0,100% 0,100% 100%,43.2% 100%);background:radial-gradient(ellipse at 76% 46%,color-mix(in srgb,var(--d) 34%,#120d0a),#090706 72%);transform:translateX(104%)}
.b3 .vs.on .half{transform:none}
.b3 .vs.off .l{transform:translate(-26%,0);opacity:0}.b3 .vs.off .r{transform:translate(26%,0);opacity:0}.b3 .vs.off .half{transition:transform .5s cubic-bezier(.6,0,.9,.4),opacity .42s .06s}
.b3 .vs .half::before{content:"";position:absolute;inset:-20%;background:repeating-linear-gradient(97deg,transparent 0 26px,rgba(255,255,255,.05) 27px 29px,transparent 31px 74px,rgba(0,0,0,.28) 75px 80px);animation:b3run 1.1s linear infinite}
.b3 .vs .r::before{animation-direction:reverse}
@keyframes b3run{to{transform:translateX(74px)}}
.b3 .vs img{position:absolute;bottom:-58%;height:158%;width:auto;max-width:none;filter:drop-shadow(0 0 22px rgba(0,0,0,.9)) drop-shadow(0 0 2px rgba(255,255,255,.35));transition:transform 2.4s cubic-bezier(.1,.7,.2,1)}
.b3 .vs .l img{left:25%;transform:translateX(-64%)}.b3 .vs.on .l img{transform:translateX(-46%)}
.b3 .vs .r img{left:75%;transform:translateX(-36%)}.b3 .vs.on .r img{transform:translateX(-54%)}
.b3 .vs .r img.flip{transform:translateX(-36%) scaleX(-1)}.b3 .vs.on .r img.flip{transform:translateX(-54%) scaleX(-1)}
.b3 .vs .veil{position:absolute;inset:0;background:linear-gradient(0deg,rgba(4,4,6,.94),rgba(4,4,6,.66) 24%,rgba(4,4,6,.28) 38%,transparent 54%)}
.b3 .vs b{position:absolute;bottom:11%;font-family:"Nanum Brush Script",cursive;font-weight:400;font-size:clamp(52px,15vh,132px);line-height:1;color:#f8f0e0;text-shadow:0 0 26px #000,3px 4px 0 rgba(0,0,0,.65);opacity:0;white-space:nowrap}
.b3 .vs .l b{left:6%}.b3 .vs .r b{right:6%}
.b3 .vs i{position:absolute;bottom:calc(11% + clamp(56px,15.4vh,138px));font-style:normal;font-family:"Noto Serif KR",serif;font-size:clamp(12px,2.2vh,17px);letter-spacing:.22em;font-weight:600;color:#ecd9ac;text-shadow:0 0 8px #000,0 1px 3px #000;opacity:0;white-space:nowrap}
.b3 .vs .l i{left:6.4%}.b3 .vs .r i{right:6.4%}
.b3 .vs.on b,.b3 .vs.on i{animation:b3in .5s .32s cubic-bezier(.2,.9,.3,1) forwards}
.b3 .vs .slash{position:absolute;left:50%;top:-10%;width:clamp(5px,.9vh,10px);height:120%;background:linear-gradient(180deg,transparent,#fff 18%,#fff 82%,transparent);box-shadow:0 0 26px 7px rgba(255,240,214,.7);transform:translateX(-50%) rotate(var(--sl,14.4deg)) scaleY(0);transform-origin:50% 50%}
.b3 .vs.on .slash{animation:b3sl .26s .3s cubic-bezier(.3,0,.1,1) forwards}
@keyframes b3sl{to{transform:translateX(-50%) rotate(var(--sl,14.4deg)) scaleY(1)}}
.b3 .vs em{position:absolute;left:50%;top:50%;font-style:normal;font-family:"Noto Serif KR",serif;font-weight:900;font-size:clamp(30px,7.4vh,64px);line-height:1;color:#f7efe0;background:#a4231a;padding:.2em .26em;border-radius:3px;box-shadow:0 0 0 2px rgba(247,239,224,.75) inset,0 6px 26px rgba(0,0,0,.7);opacity:0;transform:translate(-50%,-50%) scale(2.6) rotate(-7deg)}
.b3 .vs.on em{animation:b3seal .3s .56s cubic-bezier(.2,.9,.3,1) forwards}
.b3 .vs.off em,.b3 .vs.off .slash{animation:none!important;opacity:0;transition:opacity .2s}
@keyframes b3seal{to{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(-7deg)}}
.b3 .band{position:absolute;left:-4%;right:-4%;top:50%;height:clamp(150px,34vh,340px);z-index:6;pointer-events:none;overflow:hidden;transform:translateY(-50%) skewY(-5deg) scaleY(0);transition:transform .16s cubic-bezier(.2,.9,.3,1);--c:#8fc7ff;background:linear-gradient(90deg,#050507,color-mix(in srgb,var(--c) 26%,#0a0a0e) 40%,color-mix(in srgb,var(--c) 40%,#0a0a0e) 60%,#050507);border-top:3px solid color-mix(in srgb,var(--c) 70%,#fff);border-bottom:3px solid color-mix(in srgb,var(--c) 70%,#fff);box-shadow:0 0 40px rgba(0,0,0,.8)}
.b3 .band.on{transform:translateY(-50%) skewY(-5deg) scaleY(1)}
.b3 .band::before{content:"";position:absolute;inset:0 -30%;background:repeating-linear-gradient(90deg,transparent 0 70px,rgba(255,255,255,.16) 100px 108px,transparent 130px 210px,rgba(0,0,0,.4) 230px 250px,transparent 260px 330px);animation:b3dash .24s linear infinite}
.b3 .band.rev::before{animation-direction:reverse}
@keyframes b3dash{to{transform:translateX(-330px)}}
.b3 .band .in{position:absolute;inset:0;transform:skewY(5deg)}
.b3 .band img{position:absolute;max-width:none;filter:contrast(1.06) drop-shadow(0 0 14px rgba(0,0,0,.8));transform:translateX(var(--from,90px));transition:transform .9s cubic-bezier(.05,.75,.15,1)}
.b3 .band.on img{transform:translateX(0)}
.b3 .band::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,5,7,.85),transparent 22%,transparent 78%,rgba(5,5,7,.85))}
@media (max-aspect-ratio:4/5){.b3 .vs .l{clip-path:polygon(0 0,100% 0,100% 43%,0 57%)}.b3 .vs .r{clip-path:polygon(0 57.6%,100% 43.6%,100% 100%,0 100%)}.b3 .vs .slash{--sl:90deg;display:none}.b3 .vs img{height:86%}.b3 .vs .l img{bottom:16%;left:62%}.b3 .vs .r img{bottom:-32%;left:36%}.b3 .vs .l b{bottom:57%;top:auto}.b3 .vs .l i{bottom:calc(57% + 66px)}.b3 .vs b{font-size:clamp(48px,9vh,84px)}.b3 .vs i{bottom:calc(11% + 78px)}.b3 .band{height:26vh}}
@keyframes b3in{from{opacity:0;transform:translateY(24px) scale(1.2);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
.b3 .skip{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:9;font:inherit;font-size:13px;color:#e8d9bb;background:rgba(10,9,8,.55);border:1px solid rgba(201,164,92,.55);border-radius:2px;padding:7px 12px;cursor:pointer}
.b3 .load{position:absolute;inset:0;z-index:10;display:grid;place-items:center;background:#0a0908;font-family:"Nanum Brush Script",cursive;font-size:34px;color:#cbbfa6;transition:opacity .4s}
@media (max-aspect-ratio:4/5){.b3 .name,.b3 .name.left{flex-direction:row;left:0;right:0;justify-content:center;font-size:clamp(44px,min(16vw,8vh),84px);top:10.5%}.b3 .name small,.b3 .name.left small{writing-mode:horizontal-tb;top:calc(100% + 2px);left:0;right:0;text-align:center}.b3 .cap{padding:.45em 1.4em .5em}.b3 .bar{height:7%}}
`,ha={tier:void 0,dpr:void 0},ri=null,$s=null,ch={},ua=s=>ch[s]||(ch[s]=new Rn().loadAsync(s).catch(()=>{delete ch[s];let t=document.createElement("canvas");t.width=t.height=4;let e=t.getContext("2d");return e.fillStyle="#777",e.fillRect(0,0,4,4),new _i(t)})),rf=s=>uh+"floor_"+(fn[s]||fn.arena).floor+".webp",af=s=>uh+"side_"+(fn[s]?s:"arena")+".webp",{model:of,texture:lf,clips:cf,face:hf}=nf(uh),Qs={clips:null};function uf(s={}){let t=[s.a||"mj",s.b].filter(Boolean);return Promise.all([cf(),ua(rf(s.arena)),ua(af(s.arena)),...t.flatMap(e=>[of(Ui[e].model),lf(Ui[e].model),hf(Ui[e].model)])]).catch(()=>{})}async function Qb(s){let t=Ui[s],e=t.model,[i,n,r,a]=await Promise.all([of(e),lf(e),cf(),hf(e)]);Qs.clips=r;let o=new bl(i,n,{sword:t.sword||{len:.01},ghost:t.trail,face:a,faceKey:e});return o.setClips(r),o.id=s,o.conf=t,o.root.scale.setScalar(t.scale),t.sword||(o.sword.visible=!1),o}var hh=class{constructor(t,e){this.dprCap=ha.dpr,this.id=t,this.ctx=e,this.lang=e.lang||"ko",this.dead=!1,this.paused=!1,this.t=0,this.scale=1,this.freeze=0,this.waits=[],this.tweens=[],this.result={flags:[]},this.events=[],this.rt=0,this.capEnd=0,this.nameEnd=0,this.shakeAmp=0,this.camS={yaw:0,pitch:.08,dist:3,tx:0,ty:.52,tz:0,fov:34},this.camT=Object.assign({},this.camS),this.camK=4,this.punchF=0,this.punchV=0,this.camSpin=0,this.shotSpec=null,this.camS.roll=this.camT.roll=0,this.rollK=0,this.fp=new R(0,.6,0),this.P={rad:0,ca:0,lines:0,linesT:0,dark:0,sA:0,sT:9,imp:[],ink:0,inkT:0,hush:0,hushT:0,fade:0,fadeD:1,dim:1,dimT:1}}build(){let t=this.ctx.root;if(t.textContent="",!document.getElementById("b3css")){let o=He("style");o.id="b3css",o.textContent=$b,document.head.appendChild(o)}let e=this.el=He("div","b3");t.appendChild(e),ri||(ri=new ul({antialias:!1,alpha:!1,powerPreference:"high-performance"}),ri.setClearColor(0,1),ri.shadowMap.enabled=!0,ri.shadowMap.type=Jn,$s=new Tl(ri)),e.appendChild(ri.domElement),this.cap=He("div","cap"),this.name=He("div","name"),this.vs=He("div","vs"),this.band=He("div","band"),this.loadEl=He("div","load",this.tx("\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026"));let i=this.skipBtn=He("button","skip",this.tx("\uAC74\uB108\uB6F0\uAE30"));i.type="button",i.onclick=o=>{o.stopPropagation(),this.finish(!0)},[He("div","bar t"),He("div","bar b"),this.cap,this.band,this.name,this.vs,i,this.loadEl].forEach(o=>e.appendChild(o)),this.scene=new Vn,this.cam=new Ze(34,1,.05,60);let n=this.arena=fn[this.ctx.cfg.arena]||fn.arena;this.scene.add(new Gr(n.sky,n.gnd,n.amb));let r=this.sun=new Hs(n.sunC,n.sunI);this.sunD=new R(...n.sun).normalize(),this.scene.add(r,r.target),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2.7,right:2.7,top:2.4,bottom:-2.2,near:.5,far:12}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=2.2,this.fill=new Hs(n.sky,this.sunD.z<0?1.15:.35),this.scene.add(this.fill,this.fill.target),this.pl=new qr(16777215,0,4,1.6),this.scene.add(this.pl),dn.rim.value.set(...n.rim);let a=$s.u;a.uSh.value.set(...n.sh),a.uHi.value.set(...n.hi),a.uSat.value=n.sat,a.uCon.value=n.con;for(let o of["uInk","uImp","uRad","uCA","uLines","uShockA","uHush","uFade"])a[o].value=0;this.parts=new _l(this.scene),this.bursts=new Ml(this.scene),this.arcs=new yl(this.scene),this.flows=new wl(this.scene),this.debris=[],this.fighters=[],this.onResize=()=>this.resize(),addEventListener("resize",this.onResize),this.resize()}resize(){let t=this.el.clientWidth||2,e=this.el.clientHeight||2,i=Math.min(window.devicePixelRatio||1,t*e>12e5?1.5:2,this.dprCap||9);ri.setPixelRatio(i),ri.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.portrait=t/e<.8;let n=this.tier=this.tier===void 0?window.__bTier!==void 0?window.__bTier:ha.tier!==void 0?ha.tier:2:this.tier;$s.size(t*i,e*i,n>1?4:0),dn.px.value.set(1/t,1/e),dn.line.value=Math.max(.75,Math.min(t,e)/720*1.05),this.sun&&this.sun.shadow.mapSize.x!==(n>0?1024:512)&&(this.sun.shadow.mapSize.set(n>0?1024:512,n>0?1024:512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}async addFighter(t,e,i){let n=await Qb(t);n.x=n.home=e,n.face=i,n.play(n.conf.idle,0),n.idleName=n.conf.idle;let r=new Tt(this.bursts.plane,new De({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.scale.set(.5,.34,1),r.position.y=.004,r.renderOrder=-7,r.material.opacity=.5,this.scene.add(r),n.fsh=[0,1].map(()=>{let a=new Tt(this.bursts.plane,r.material.clone());return a.rotation.x=-Math.PI/2,a.scale.set(.24,.15,1),a.renderOrder=-6,this.scene.add(a),a}),n.shadow=r,n.conf.aura?(n.shroud(16722448,16747072,.5),n.au=this.flows.aura(n,n.conf.aura,2753030),n.au.want=.42):n.conf.gold&&(n.shroud(16747034,16765040,.3),n.au=this.flows.aura(n,16761946,8010248)),this.scene.add(n.root),this.fighters.push(n),n.update(0),n.hipY=n.bone.Hips.matrixWorld.elements[13]/n.conf.scale,n}wait(t){return new Promise((e,i)=>this.waits.push({at:this.t+t,res:e,rej:i}))}real(t){return new Promise((e,i)=>{let n={real:t,res:e,rej:i};this.waits.push(n)})}tween(t,e,i=yi.out){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r}))}rtween(t,e,i=yi.lin){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r,real:!0}))}after(t,e){this.real(t).then(e,()=>{})}hitstop(t){this.ctx.reduce||(this.freeze=Math.max(this.freeze,t))}slow(t,e){this.scale=t,this.slowT=e}shake(t){this.ctx.reduce||(this.shakeAmp=Math.max(this.shakeAmp,t))}sfx(t){try{this.ctx.sfx(t)}catch{}}shot(t,e){Object.assign(this.camT,t),e&&(this.camK=e),t.cut&&Object.assign(this.camS,this.camT)}face(t,e={}){t.frozen&&(t.frozen=!1),t.play("stand",0,1,.6),t.aim=0,t.meet=null,t.update(0),this.frame(t===this.fighters[1]?"faceB":"faceA",Object.assign({cut:!0},e))}frame(t,e={}){let i=this.fighters[0],n=this.fighters[1],r=n?(i.x+n.x)/2:i.x,a=n?Math.abs(n.x-i.x):0,o=this.portrait,l={wide:{yaw:o?.96:.12,pitch:.07,tx:r,ty:.52,w:a+(o?.85:.8),hgt:1.38},wideR:{yaw:o?-.96:-.3,pitch:.1,tx:r,ty:.52,w:a+(o?.85:.8),hgt:1.38},low:{yaw:o?.92:.35,pitch:-.1,tx:r,ty:.44,w:a+(o?.8:.6),hgt:1.22},top:{yaw:.5,pitch:.75,tx:r,ty:.3,w:a+1.2,hgt:2},otsA:{yaw:-1.15,pitch:.1,tx:r+.1,ty:.6,w:a*.55+.9,hgt:1.25},otsB:{yaw:1.15,pitch:.1,tx:r-.1,ty:.6,w:a*.55+.9,hgt:1.25},closeA:{yaw:.55,pitch:.02,tx:i.x+.06,ty:.8*i.conf.scale,w:.62,hgt:.62},faceA:{yaw:.95*i.face,pitch:-.16,tx:i.x+i.kx+.05,ty:.88*i.conf.scale,w:.42,hgt:.38},faceB:{yaw:.95*(n?n.face:-1),pitch:-.16,tx:n?n.x+n.kx-.05:r,ty:.88*(n?n.conf.scale:1),w:.42,hgt:.38},closeB:{yaw:-.55,pitch:.02,tx:n?n.x-.06:r,ty:.8*(n?n.conf.scale:1),w:.62,hgt:.62},solo:{yaw:o?.5:.35,pitch:.08,tx:i.x,ty:.52,w:1.5,hgt:1.45},chaseA:{yaw:-.95,pitch:.02,tx:r+.05,ty:.52,w:a*.6+.8,hgt:1.2},chaseB:{yaw:.95,pitch:.02,tx:r-.05,ty:.52,w:a*.6+.8,hgt:1.2},soloB:{yaw:-.9,pitch:.22,tx:i.x,ty:.5,w:1.5,hgt:1.5},hero:{yaw:.25,pitch:-.13,tx:i.x,ty:.56,w:1.1,hgt:1.22},heroB:{yaw:-.25,pitch:-.13,tx:n?n.x:i.x,ty:.6,w:1.1,hgt:1.3},neck:{yaw:-.5*i.face,pitch:.04,tx:(n?n.x+n.kx:r)-.2*i.face,ty:.84*(n?n.conf.scale:1),w:.74,hgt:.46},crane:{yaw:0,pitch:.42,tx:r,ty:.35,w:a+2.2,hgt:2.6}}[t]||{};if(this.shotSpec=[t,Object.assign({},e)],this.camSpin=Zb(e,t),/^(face|close)/.test(t)){let g=/B$/.test(t)?n:i;if(g){let m=this.faceView(g);l.yaw=m[0],l.pitch=m[1],e.cut===void 0&&Math.abs(m[0]-this.camS.yaw)>.75&&(l.cut=!0)}}let c=Object.assign({},l,e),h=c.fov||34,u=h*Math.PI/360,f=Math.atan(Math.tan(u)*this.cam.aspect),p=(c.w||2)*(.35+.65*Math.abs(Math.cos(c.yaw))),d=Math.max(p/(2*Math.tan(f)),(c.hgt||1.4)/(2*Math.tan(u)));if(/^(face|close|hero)/.test(t)&&e.clear!==!1){let g=/B$/.test(t)?n:i;if(g){let m=this.clearYaw(g,c.yaw,c.pitch,d);c.yaw+=m,this.shotSpec[1].dy=m}}let x=c.cut!==void 0?c.cut:Math.abs(c.yaw-this.camS.yaw)>.75;this.shot({yaw:c.yaw,pitch:c.pitch,tx:c.tx,ty:c.ty,tz:c.tz||0,dist:d*(o?Math.max(.9,c.zoom||1):c.zoom||1),fov:h,cut:x,roll:c.roll||0},c.k||4)}faceView(t){let e=t.bone.Head.matrixWorld.elements,i=Math.hypot(e[8],e[9],e[10])||1,n=Math.atan2(e[8],e[10]),r=[n-.55,n+.55].map(o=>Math.atan2(Math.sin(o),Math.cos(o))),a=Math.abs(r[0])<Math.abs(r[1])?r[0]:r[1];return[Pe(a,-1.25,1.25),Pe(Math.asin(Pe(e[9]/i,-1,1))*.75,-.42,.12)]}clearYaw(t,e,i,n){let r=R,a=(u,f)=>new r().setFromMatrixPosition(u.bone[f].matrixWorld),o=a(t,"Head").add(new r(0,.05*t.conf.scale,0)),l=[];for(let u of this.fighters){u.conf.sword&&u.sword.visible&&l.push([u.sword.getWorldPosition(new r),u.tip,.035]);for(let f of["Left","Right"])l.push([a(u,f+"Arm"),a(u,f+"ForeArm"),.05],[a(u,f+"ForeArm"),a(u,f+"Hand"),.06]);u!==t&&l.push([a(u,"Hips"),a(u,"Head").add(new r(0,.08,0)),.17])}let c=0,h=1e9;for(let u of[0,.25,-.25,.5,-.5,.8,-.8]){let f=e+u,p=new r(Math.sin(f)*Math.cos(i),Math.sin(i),Math.cos(f)*Math.cos(i)),d=o.clone().addScaledVector(p,n),x=Math.abs(u)*.06+Math.max(0,Math.abs(f)-1.35)*.5;for(let[g,m,v]of l)for(let y=0;y<=8;y++){let b=g.clone().lerp(m,y/8).sub(d),M=-b.dot(p);if(M<.05||M>n-.06)continue;let S=Math.sqrt(Math.max(0,b.lengthSq()-M*M))*n/M;x+=Math.max(0,.13*t.conf.scale+v*n/M-S)*.5}x<h-1e-4&&(h=x,c=u)}return c}follow(){let t=this.shotSpec;if(!t||!this.fighters.length)return;let[e,i]=t,n=/^ots|^chase/.test(e),r={wide:.8,wideR:.8,low:.6}[e];if(/^(face|close)/.test(e)){let _=/B$/.test(e)?this.fighters[1]:this.fighters[0];if(!_)return;let w=_.bone.Head.matrixWorld.elements,C=e[0]==="c",T=this.faceView(_);i.yaw===void 0&&(this.camT.yaw=T[0]+(i.dy||0)),i.pitch===void 0&&(this.camT.pitch=T[1]),i.tx===void 0&&(this.camT.tx=w[12]+_.face*(C?.05:.035)),i.ty===void 0&&(this.camT.ty=w[13]+(C?-.06:.01)*_.conf.scale),this.camT.tz=_.z,this.camFast=8;return}if(!n&&!r){this.fighters.length===1&&(this.camT.tx=this.fighters[0].x+(i.dx||0));return}let a=this.fighters[0],o=this.fighters[1],l=_=>_.x+_.kx,c=o?(l(a)+l(o))/2:l(a),h=o?Math.min(3.4,Math.abs(l(o)-l(a))):0,u=this.portrait,f=this.camT,p=0,d=0;this.fighters.forEach(_=>{p=Math.max(p,_.bone.Hips.matrixWorld.elements[13]/_.conf.scale);let w=_.bone.Head.matrixWorld.elements[13]+.2*_.conf.scale;d=Math.max(d,w,_.sword.visible?Math.min(_.tip.y,w+.16):0)});let x=Math.max(0,p-.55);f.tx=c+(n?/A$/.test(e)?.07:-.07:0),f.ty=(i.ty||(n?.52:e==="low"?.44:.5))+x*.75,this.camFast=x>.02?9:0;let g=n?h*.6+.8:h+(u?.85:r),m=(n?1.36:e==="low"?1.4:1.5)+x*1.5,v=u?Math.max(.9,i.zoom||1):i.zoom||1,y=d+m*.12-(f.ty+m*v/2),b=m+(v>.8?Math.max(0,y)*1.1:0),M=f.fov*Math.PI/360,S=Math.atan(Math.tan(M)*this.cam.aspect);v>.8&&y>0&&(f.ty+=y*.45),f.dist=Math.max(g*(.35+.65*Math.abs(Math.cos(f.yaw)))/(2*Math.tan(S)),b/(2*Math.tan(M)))*(u?Math.max(.9,i.zoom||1):i.zoom||1)}punch(t){this.ctx.reduce||(this.punchV-=t)}drive(t){let e=t.cur,i=e&&e.getClip().meta;if(!i||!i.rm){t.rmA=null;return}let n=l=>{let c=Pe(l*i.fps,0,i.rm.length-1),h=Math.floor(c),u=Math.min(i.rm.length-1,h+1);return i.rm[h]+(i.rm[u]-i.rm[h])*(c-h)},r=n(e.time);t.rmA!==e&&(t.rmA=e,t.rmV=n(t.at0||0));let a=r-t.rmV;i.loop===1&&a<-.5&&(a+=i.rm[i.rm.length-1]),t.rmV=r,a*=t.conf.scale*(t.rmK===void 0?1:t.rmK);let o=this.fighters.find(l=>l!==t);if(o&&t.rmGap&&a>0){let l=(o.x+o.kx-t.x-t.kx)*t.face;l>0&&(a=Math.min(a,Math.max(0,l-t.rmGap)))}t.x+=t.face*a}tx(t){return t&&this.lang!=="ko"&&(ef[this.lang]||{})[t]||t}caption(t,e=2.2){t=this.tx(t),this.cap.textContent=t||"",this.cap.classList.toggle("on",!!t),this.capEnd=t&&e?this.rt+e:0}title(t,e,i=""){this.name.className="name "+i,this.name.innerHTML=[...t].map((n,r)=>'<i style="animation-delay:'+(r*.11).toFixed(2)+'s">'+n+"</i>").join("")+(e?"<small></small>":""),e&&(this.name.querySelector("small").textContent=this.tx(e)),this.name.offsetWidth,this.name.classList.add("on"),this.sfx("brush"),this.nameEnd=this.rt+2.3}flashNow(t=.8,e=.25,i="#fff"){let n=this.P;n.fade=Math.min(.3,t*(this.ctx.reduce?.12:.34)),n.fadeD=e,$s.u.uFadeC.value.set(...new Lt(i).convertLinearToSRGB().toArray())}speed(t,e){this.ctx.reduce||(this.P.linesT=t?e?.85:.6:0,t&&(this.P.dark=e?1:0))}focus(t){this.fp.copy(t)}zoomBlur(t){this.ctx.reduce||(this.P.rad=Math.max(this.P.rad,t))}shock(t,e=.02){this.ctx.reduce||(this.focus(t),this.P.sA=e,this.P.sT=0)}impactCut(t=2){!this.ctx.reduce&&!this.ctx.quick&&(this.P.imp=t>1?[[1,.05],[2,.05]]:[[1,.055]])}ink(t,e){this.P.inkT=t?1:0,e&&this.focus(e),t&&(this.P.ink=Math.max(this.P.ink,.001)),this.P.inkP=this.fp.clone()}cine(t){this.el.classList.toggle("cine",!!t)}impact(t,e={}){let i=new Lt(e.tint||16769712),n=i.clone().convertLinearToSRGB().toArray(),r=this.bursts,a=this.parts,o=!!e.big,l=e.dir||0,c=this.arena.fx==="snow";if(this.focus(t),r.add("star",t,{s0:o?.4:.2,s1:o?1.35:.62,ttl:o?.18:.12,color:e.guard?16766088:i,glow:o?1.7:1.35,front:!0,follow:e.follow}),r.add("flare",t,{s0:o?.6:.32,s1:o?1.2:.55,ttl:o?.24:.16,color:i,glow:.8,a:.55,front:!0}),e.guard?(r.add("cut",t,{s0:.5,s1:o?2.2:1.35,ttl:.15,color:16773324,glow:1.9,roll:(e.roll||0)+(Math.random()-.5)*.5,front:!0,thin:.6}),a.burst(t,o?54:32,{speed:o?3.6:2.7,color:[1,.72,.34,1],size:.02,ttl:.42,grav:7,drag:1.2,up:.9,tile:qt.spark,stretch:.05,add:1,glow:5,dir:[l*.9,.5,0]}),a.burst(t,10,{speed:1.1,color:[1,.5,.18,1],size:.022,ttl:.9,grav:2.4,drag:1.6,tile:qt.dot,add:1,glow:4})):(a.burst(t,o?46:24,{speed:o?4.2:2.8,color:[n[0]*.5+.5,n[1]*.5+.5,n[2]*.5+.5,1],size:.022,ttl:.3,grav:3,drag:2.6,up:.8,tile:qt.spark,stretch:.07,add:1,glow:3.4,dir:[l*1.8,.4,0]}),e.ink!==!1&&(a.burst(t,o?26:13,{speed:o?2.6:1.7,color:[.05,.03,.04,.96],size:.045,ttl:.75,grav:6.5,drag:.8,tile:qt.drop,stretch:.035,dir:[l*1.3,.5,0]}),r.add("splat",t,{s0:.12,s1:o?.78:.42,ttl:o?.5:.34,a:.72,follow:e.follow}))),this.pl.position.copy(t).add(new R(0,.1,.35)),this.pl.color.set(e.guard?16761466:i),this.pl.intensity=o?1.7:1,this.stage.light(t,n,o?2.4:1.2),o){let h=new R(t.x,.012,t.z);this.shock(t,.022),this.zoomBlur(.03),this.P.ca=Math.max(this.P.ca,.012),this.stage.gust+=l*.9,e.dome&&this.flows.dome(new R(t.x,.02,t.z),i,{s1:1.4,ttl:.36}),e.ring!==!1&&r.add("ring",h,{s0:.3,s1:3.4,ttl:.55,color:i,glow:1.3,a:.8}),a.burst(h,20,{speed:1.7,color:c?[1,1,1,.5]:[.66,.6,.54,.34],size:.34,ttl:.9,grav:-.15,drag:2.6,up:.25,tile:qt.smoke,grow:1.6}),a.burst(h,c?26:12,{speed:2.1,color:c?[1,1,1,.95]:[.42,.36,.32,1],size:.04,ttl:.8,grav:6,drag:.6,up:1.5,tile:c?qt.snow:qt.shard,spin:9})}else this.P.ca=Math.max(this.P.ca,.005)}cuts(t,e,i={}){let n=Math.random()*3;for(let r=0;r<e;r++)this.after(r*(i.gap||.05),()=>{if(this.dead)return;let a=t.clone().add(new R((Math.random()-.5)*.16,(Math.random()-.5)*(i.h||.42),.05));this.bursts.add(i.ink?"gash":"cut",a,{s0:.3,s1:(i.s||1.7)*(.75+Math.random()*.5),ttl:i.ttl||.3,color:i.color===void 0?16777215:i.color,glow:i.glow||2.4,roll:i.roll===void 0?n+r*2.1:i.roll,thin:.75,front:!0,follow:i.follow}),r%2===0&&this.sfx("slash")})}petals(t,e,i={}){let n=i.tile===void 0?qt.petal:i.tile,r=i.color||[1,.72,.8,1],a=Math.random;for(let o=0;o<e;o++){let l=a()*6.283,c=(i.r||.5)*Math.sqrt(a()),h=(i.v||1)*(.4+a());this.parts.spawn([t.x+Math.cos(l)*c,t.y+(a()-.3)*(i.h||.8),t.z+Math.sin(l)*c*.8],[Math.cos(l)*h+(i.dx||0),(a()*.9+.1)*h*(i.up===void 0?.8:i.up),Math.sin(l)*h*.6],[r[0],r[1]+(a()-.5)*.14,r[2],r[3]],(i.size||.055)*(.7+a()*.7),(i.ttl||2)*(.7+a()*.6),i.grav===void 0?.5:i.grav,i.drag===void 0?1.5:i.drag,.4,{tile:n,spin:(a()-.5)*8,flip:2+a()*4,glow:i.glow||1})}}smoke(t,e=26,i=[.05,.04,.07,.85]){this.parts.burst(t,e,{speed:1.1,color:i,size:.42,ttl:1.3,grav:-.12,drag:2,up:.5,tile:qt.smoke,grow:1.5,jit:.3})}crack(t,e=0,i=1.6){this.bursts.add("crack",new R(t,.006,e),{s0:i*.55,s1:i,ttl:14,hold:.85,a:this.arena.fx==="snow"?.55:.8}),this.parts.burst(new R(t,.04,e),16,{speed:2.2,color:[.36,.32,.3,1],size:.055,ttl:.9,grav:7,drag:.4,up:1.7,tile:qt.shard,spin:10,jit:i*.4})}dust(t,e=10){let i=this.arena.fx==="snow",n=new R(t.x+(t.kx||0),.04,t.z);this.parts.burst(n,e,{speed:.8,color:i?[1,1,1,.55]:[.62,.56,.5,.3],size:.2,ttl:.75,grav:-.1,drag:2.4,up:.35,tile:qt.smoke,grow:1.8}),i&&this.parts.burst(n,e,{speed:1.1,color:[1,1,1,.95],size:.028,ttl:.6,grav:5,drag:.6,up:1.4,tile:qt.snow})}dustSnow(t,e=30,i=0){let n=new R(t,.03,i),r=this.arena.fx==="snow";this.parts.burst(n,e,{speed:1.5,color:r?[1,1,1,.95]:[.6,.55,.5,1],size:.034,ttl:.9,grav:4.5,drag:.8,up:1.5,jit:.16,tile:r?qt.snow:qt.shard,spin:6}),this.parts.burst(n,10,{speed:.8,color:[1,1,1,.5],size:.3,ttl:1.1,grav:-.1,drag:2,up:.3,jit:.2,tile:qt.smoke,grow:1.7})}aura(t,e=[1,.3,.15,.9],i=4){for(let n=0;n<i;n++)this.parts.spawn([t.x+t.kx+(Math.random()-.5)*.5,Math.random()*.5,t.z+(Math.random()-.5)*.4],[(Math.random()-.5)*.2,.7+Math.random()*1.2,0],e,.02+Math.random()*.03,.9,-.3,.4,0,{tile:qt.spark,stretch:.06,add:1,glow:3.2})}puff(t,e=8){let i=new R().setFromMatrixPosition(t.bone.Head.matrixWorld);for(let n=0;n<e;n++)this.after(n*.05,()=>this.dead||this.parts.spawn([i.x+t.face*.09,i.y+.035,i.z+.02],[t.face*(.35+Math.random()*.25),.05+Math.random()*.06,(Math.random()-.5)*.08],this.arena.breath||[1,1,1,.13],.05,.8,-.05,1.6,0,{tile:qt.smoke,grow:4}))}mid(t,e,i=.62){return new R((t.x+t.kx+e.x+e.kx)/2,i,.02)}toIdle(t,e=.3){t.down||t.play(t.idleName,e)}move(t,e,i=.4,n=yi.io){let r=t.x;return this.tween(i,a=>{t.x=r+(e-r)*a},n)}async run(t,e,i=3.2){let n=Math.abs(e-t.x)/i;t.play("dash",.14,i/3.4),t.rmK=0,t.trailT=n*.6,await this.move(t,e,n,yi.lin),this.dust(t,6),this.toIdle(t,.18)}async attack(t,e,i={}){let n=Qs.clips[i.clip||"slash"],r=i.skip||0,a=(i.hits||n.meta.hit).length?i.hits||n.meta.hit.slice(r):[.5],o=i.speed||1.15,l=Array.isArray(i.res)?i.res:a.map(()=>i.res||"hit"),c=(n.meta.pos||[]).slice(r),h=t.conf.scale,u=!!t.conf.sword,f=M=>{let S=c[Math.min(M,c.length-1)],_=l[M]||"hit";if(!S)return{d:.6*h,a:0};let w=t.conf.reachK||1,C=(u?S[3]+(S[0]-S[3])*w:S[3])*h,T=(u?S[5]+(S[2]-S[5])*w:S[5])*h;return{d:u?Math.max(.56*h,Math.hypot(C,T)+(_==="hit"?-.1:_==="block"?.14:_==="stop"?.12:-.04)):Math.max(.82*h,Math.hypot(C,T)+.5),a:Math.atan2(T,C)}},p=n.meta,d=M=>p.rm?p.rm[Pe(Math.round(M*p.fps),0,p.rm.length-1)]*h:0,x=(M,S)=>{if(!e)return;let _=f(M),w=i.still?t.x:e.x-t.face*_.d,C=t.aim,T=(w-t.x)*t.face,I=d(a[M])-d(M?a[M-1]:0),D=I>.12?Pe(T/I,.55,1.6):0,B=T-I*D,L=0;t.rmK=D,t.rmGap=0,this.tween(Math.max(.05,S),z=>{t.x+=t.face*B*(z-L),L=z,t.aim=C+(_.a-C)*z},yi.io).catch(()=>{})},g=e&&!i.still?(e.x-t.face*f(0).d-t.x)*t.face:0,m=Math.max(0,g-d(a[0])*1.3-.25),v=e&&!i.still?Math.max(0,.3-a[0]/o,m>.15?Pe(m/3.2,.16,.55):0):0;if(i.cam&&this.frame(i.cam,i.camO),m>.15){t.play("dash",.1,1.15),t.rmK=0,t.trailT=v+.05,this.sfx("whoosh");let M=t.x;this.dust(t,6),await this.tween(v,S=>{t.x=M+t.face*m*S},yi.lin)}else v&&await this.wait(v);let y=this.t;t.swing=!0,t.play(i.clip||"slash",m>.15?.2:.22,o),t.busy=!0,i.heavy||i.fly||i.name||i.finish?t.express(0,a[a.length-1]/o+.5):e&&t.express(0,a[0]/o+.2,.55),e?x(0,a[0]/o*.96):(t.rmK=1,t.rmGap=0),i.fly&&(t.trailT=a[0]/o,this.sfx("whoosh"),this.dust(t,12),this.zoomBlur(.02)),this.events.push([this.rt,"attack",i.clip||"slash",this.fighters.indexOf(t)]);let b=async M=>{let S=y+M/o-this.t;S>0&&await this.wait(S)};i.name&&this.title(i.name,i.sub,t===this.fighters[0]?"":"left red");for(let M=0;M<a.length;M++){let S=l[M]||"hit",_=M===a.length-1,w=_&&i.heavy,C=a[M]-(M?a[M-1]:0)-.04;if(e&&S==="block"){this.nPar=(this.nPar||0)+1;let T=(c[Math.min(M,c.length-1)]||[0,.9])[1],I=T>.8||w&&T>.6?"guard":"parry",D=1.15;await b(a[M]-Math.min(C,Qs.clips[I].meta.hit[0]/D*o)),e.play(I,.2,D),e.rmK=1,u&&e.conf.sword&&(e.meet={at:()=>[t.base,t.tip],a:Math.max(.06,a[M]/o-(this.t-y)),b:.3,lim:.75})}else if(e&&S==="dodge"){let T=Array.isArray(i.dodge)?i.dodge[M%i.dodge.length]:i.dodge||["duck","side","weave"][this.nDg=((this.nDg||0)+1)%3],I=i.dspeed||1.2;await b(a[M]-Math.min(C,Qs.clips[T].meta.hit[0]/I*o)),e.play(T,.17,I),e.rmK=T==="hop"?.8:1,e.rmGap=T==="roll"?0:.5,this.sfx("whoosh"),this.dust(e,5),(T==="roll"||T==="hop")&&(e.trailT=.45),T!=="hop"&&this.tween(.3,D=>{e.z=(T==="roll"?.42:.26)*D},yi.io).catch(()=>{})}if(u&&(await b(a[M]-.26),this.arc(t,i.clip||"slash",a[M],S)),await b(a[M]-.16),this.sfx("slash"),await b(a[M]),t.curName===(i.clip||"slash")&&(t.cur.time=Math.min(a[M],n.duration),t.update(0)),t.rmK=_?.55:t.rmK,t.rmGap=e?.62:0,i.fly&&(this.dust(t,16),this.crack(t.x+t.kx+t.face*.25,t.z,1.25),this.bursts.add("ring",new R(t.x+t.kx,.012,0),{s0:.3,s1:2.6,ttl:.45,color:t.conf.trail,glow:1.2,a:.7}),this.shake(.05),this.sfx("thud")),this.events.push([this.rt,e?S:"air",i.clip||"slash",this.fighters.indexOf(t)]),!e||S==="air")this.shake(.012);else if(S==="hit"){let T=this.contact(t,e,"hit");e.play(w?i.down?"fall":"heavy":(this.nHit=(this.nHit||0)+1)%2?"reel":"hit",.08,w?1:1.25),e.rmK=1,this.punch(w?26:13),w&&i.down&&(e.down=!0),e.kv+=t.face*(w?4.6:2.5),e.tiltV+=w?3.8:2.2,this.impact(T,{big:w,dome:!!i.finish,tint:t.conf.trail,dir:t.face,follow:e}),e.flash.value.w=w?.4:.25,e.express(1,w?1.5:.9),e.flash.value.set(1,1,1,e.flash.value.w),i.finish&&this.impactCut(2),this.fxCheck(t,T,"hit"),this.hitstop(i.finish?.2:w?.13:.07),w&&!i.noslow&&this.after(.12,()=>{this.scale===1&&this.slow(.38,.32)}),this.shake(w?.07:.03),this.rollK+=t.face*(w?.05:.02),this.sfx("hit"),w&&(this.sfx("thud"),this.speed(!0),this.after(.26,()=>this.speed(!1)))}else if(S==="block"){e.update(0);let T=this.contact(t,e,"block");if(e.kv+=t.face*(i.heavy?2.2:1.6),t.kv-=t.face*.9,e.tiltV+=1.3,i.heavy&&e.express(0,.9),i.fly&&!i.repel&&t.curName===i.clip){let I=t.cur;I.setEffectiveTimeScale(o*.05),this.wait(.2).then(()=>{t.cur!==I||I.paused||(_?(t.swing=!1,t.play(t.idleName,.42)):I.setEffectiveTimeScale(o))},()=>{})}else if(!i.repel&&t.curName===(i.clip||"slash")){let I=t.cur,D=i.heavy?.16:.09,B=i.heavy?.2:.15,L=()=>t.cur===I&&!I.paused;I.setEffectiveTimeScale(o*.05),this.wait(D).then(()=>{L()&&(I.setEffectiveTimeScale(-o*(i.heavy?.95:.8)),t.kv-=t.face*(i.heavy?1.1:.7))},()=>{}),this.wait(D+B).then(()=>{if(!L())return;if(_){t.swing=!1,t.play(t.idleName,.34);return}let z=a[M]+(D+B)*o+.16,X=y+a[M+1]/o-this.t;X>.2&&z<a[M+1]-.15?t.play(i.clip,.2,(a[M+1]-z)/X,z):I.setEffectiveTimeScale(o)},()=>{})}this.impact(T,{guard:!0,dir:t.face,big:i.heavy,tint:16763024}),this.fxCheck(t,T,"block"),this.hitstop(i.heavy?.09:.05),this.punch(i.heavy?18:9),this.shake(i.heavy?.055:.026),this.rollK-=t.face*(i.heavy?.035:.015),this.sfx(M%2?"clash2":"clash"),i.repel&&(t.play("heavy",.06,1),t.kv-=t.face*3.2,this.flows.dome(new R(e.x,.3,0),e.conf.trail,{s0:.5,s1:1.6,ttl:.5}),this.bursts.add("ring",new R(e.x,.012,0),{s0:.4,s1:3.6,ttl:.6,color:e.conf.trail,a:.8}),this.shock(T,.03),this.sfx("thud"))}else if(S==="dodge"){this.shake(.01);let T=e.z;this.tween(.5,I=>{e.z=T*(1-I)},yi.io).catch(()=>{})}else if(S==="stop"){this.hitstop(.12),this.sfx("clash2"),this.stage.gust+=t.face*1.1;let T=t.tip.clone();this.shock(T,.014),this.bursts.add("flare",T,{s0:.5,s1:.9,ttl:.5,color:t.conf.trail,glow:1.6,front:!0}),this.bursts.add("cut",T,{s0:.2,s1:1.1,ttl:.3,glow:2,roll:1.2,thin:.7,front:!0}),t.cur.paused=!0,t.frozen=!0,e.express(1,9)}_&&S!=="stop"&&S!=="block"&&(t.swing=!1),i.onHit&&i.onHit(M,S),!_&&S!=="stop"&&x(M+1,(a[M+1]-a[M])/o*.7)}i.hold?await this.wait(i.hold):await b(Math.min(n.duration-.25,a[a.length-1]+Math.max(/^(leap|broad)$/.test(i.clip)?.5:0,i.tail===void 0?.55:i.tail))),t.busy=!1,t.frozen||(t.swing=!1),i.keep||(t.frozen||(this.toIdle(t,.36),this.unaim(t,.4)),e&&!e.down&&this.toIdle(e,.36))}arc(t,e,i,n){let r=t.cur;if(!r||t.curName!==e||!t.conf.sword)return;let a=r.getClip().duration,o=r.time,l=1/240,c=[],h=new Dt,u=R;t.root.updateMatrixWorld(!0),h.copy(t.root.matrixWorld).invert(),t.sampling=!0;let f=t.tip.clone();for(let d=Math.max(0,i-.26);d<=Math.min(a,i+.12)+1e-6;d+=l){r.time=d,t.sampleIt=t.it.t+(d-o)/(r.getEffectiveTimeScale()||1),t.update(0);let x=new u(0,0,t.swordLen/2).applyMatrix4(t.blade.matrixWorld);c.push({t:d,o:t.tip.clone().lerp(x,-.12).applyMatrix4(h),i:x.lerp(t.tip,.3).applyMatrix4(h)})}if(r.time=o,t.sampling=!1,t.sampleIt=void 0,t.update(0),this.events.push([this.rt,"slash",+f.distanceTo(t.tip).toFixed(3),this.fighters.indexOf(t),e]),c.length<3)return;let p=n==="block"||n==="stop"?i:n==="hit"?i+.05:i+.1;this.arcs.add(t,e,c,{stop:p,color:t.conf.trail,tail:.17,a:1,glow:t.conf.glow||1,dark:t.conf.dark})}contact(t,e,i){let n=R,r=e.conf.scale,a=!!t.conf.sword,o=a?t.base.clone():t.bone.RightHand.getWorldPosition(new n),l=a?t.tip.clone():o.clone(),c=e.x+e.kx,h=i==="block"&&e.conf.sword&&e.sword.visible,u=e.base,f=e.tip,p=h?f.clone().sub(u):null,d=null,x=1e9;for(let b=0;b<=16;b++){let M=o.clone().lerp(l,b/16),S=h?u.clone().addScaledVector(p,Pe(M.clone().sub(u).dot(p)/(p.lengthSq()||1),0,1)):new n(c,Pe(M.y,.3*r,1.45*r),e.z),_=h?M.distanceTo(S):Math.hypot(M.x-S.x,M.z-S.z)+Math.abs(M.y-S.y)*2;_<x&&(x=_,d=[M,S])}let[g,m]=d;if(i==="block"){let b=m.clone().sub(g).multiplyScalar(h?.25:0).clampLength(0,.12);return g.clone().add(b)}{let b=e.bone.Hips.getWorldPosition(new n),M=e.bone.Head.getWorldPosition(new n),S=M.clone().sub(b),_=null,w=null,C=1e9;for(let T=0;T<=24;T++){let I=o.clone().lerp(l,T/24),D=b.clone().addScaledVector(S,Pe(I.clone().sub(b).dot(S)/S.lengthSq(),0,1)),B=I.distanceTo(D);B<C&&(C=B,_=I,w=D)}if(_){let T=_.clone().sub(w).clampLength(0,Math.max(.12*r,C-.12));return T.z=Math.max(T.z,-.05*r),w.clone().add(T)}}let v=c-t.face*.1*r,y=t.face>0?Math.max(Math.min(g.x,c),v):Math.min(Math.max(g.x,c),v);return new n(y,m.y,e.z+Pe(g.z-e.z,-.12,.12))}fxCheck(t,e,i){let n=t.conf.sword?t.base:t.bone.RightHand.getWorldPosition(new R),a=(t.conf.sword?t.tip:n).clone().sub(n),o=Pe(e.clone().sub(n).dot(a)/(a.lengthSq()||1),0,1);this.events.push([this.rt,"fx",+e.distanceTo(n.clone().addScaledVector(a,o)).toFixed(3),i])}breakSword(t,e=.48,i){let n=t.breakSword(e);if(!n)return;let r=new Tt(n.geo,n.mat);n.matrix.decompose(r.position,r.quaternion,r.scale),r.castShadow=!0;let a=new Tt(n.geo,new De({color:1183243,side:we}));if(a.scale.setScalar(1.06),r.add(a),this.scene.add(r),i&&i.stick){this.stick(r,i.stick[0],i.stick[1],{len:.16,h:.7,t:1,n:3}).catch(()=>{}),this.events.push([this.rt,"break",t.id]);return}this.debris.push({m:r,v:new R(-t.face*(.9+Math.random()*.4),2.9+Math.random()*.5,.35+Math.random()*.3),w:new R(9+Math.random()*6,(Math.random()-.5)*6,7+Math.random()*5)}),this.parts.burst(r.position,40,{speed:3.4,color:[1,.9,.7,1],size:.02,ttl:.7,grav:6,drag:.8,tile:qt.spark,stretch:.05,add:1,glow:4}),this.parts.burst(r.position,14,{speed:2.2,color:[.85,.9,1,1],size:.035,ttl:1.3,grav:6,drag:.3,tile:qt.shard,spin:14,glow:1.6}),this.events.push([this.rt,"break",t.id])}stick(t,e,i,n={}){t.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),this.debris.push({m:t,rest:!0});let r=t.position.clone(),a=t.quaternion.clone(),o=n.len||.3,l=new R(n.lean===void 0?.28:n.lean,-1,.12).normalize(),c=new ce().setFromUnitVectors(new R(0,0,-1),l),h=new R(e,0,i).addScaledVector(l,-o*.72),u=new ce,f=new R(0,0,1),p=Math.sign(e-r.x)||1;return this.tween(n.t||.8,d=>{t.position.lerpVectors(r,h,d),t.position.y+=4*(n.h||.55)*d*(1-d),t.quaternion.copy(a).slerp(c,d).premultiply(u.setFromAxisAngle(f,-p*(n.n||2)*6.2832*(1-d)))},yi.lin).then(()=>{let d=new R(e,.02,i),x=this.arena.fx==="snow";this.mound(e,i,x),this.sfx("clash2"),this.sfx("thud"),this.shake(.02),this.parts.burst(d,26,{speed:1.5,color:x?[1,1,1,.95]:[.5,.44,.38,1],size:.032,ttl:.8,grav:5,drag:.6,up:1.8,tile:x?qt.snow:qt.shard,spin:8}),this.parts.burst(d,6,{speed:.6,color:x?[1,1,1,.5]:[.6,.55,.5,.3],size:.2,ttl:.9,grav:-.1,drag:2,up:.3,tile:qt.smoke,grow:1.6});let g=t.position.clone();this.tween(.9,m=>{let v=Math.sin(m*60)*.07*(1-m)*(1-m);t.quaternion.copy(c).premultiply(u.setFromAxisAngle(f,v)),t.position.copy(g)},yi.lin).catch(()=>{})})}mound(t,e,i){let n=new ai(1,18,9,0,6.2832,0,1.5708),r=n.attributes.position;for(let l=0;l<r.count;l++){let c=Math.atan2(r.getZ(l),r.getX(l)),h=1+.16*Math.sin(c*3+1)+.1*Math.sin(c*7);r.setXYZ(l,r.getX(l)*h,r.getY(l)*(1-.35*Math.pow(Math.max(0,r.getY(l)),6)),r.getZ(l)*h)}n.computeVertexNormals();let a=new Tt(n,new oi({color:i?15857147:7167829,emissive:i?2765120:0}));a.position.set(t,-.004,e),a.scale.set(.085,.032,.06),a.receiveShadow=!0,a.castShadow=!0,this.scene.add(a),this.debris.push({m:a,rest:!0});let o=new Tt(this.bursts.plane,new De({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1,opacity:.5}));o.rotation.x=-Math.PI/2,o.scale.set(.34,.2,1),o.position.set(t+.03,.004,e),o.renderOrder=-6,this.scene.add(o),this.debris.push({m:o,rest:!0})}apart(t,e,i=2.7){let n=Math.sign(t.x-e.x)||-1,r=(t.x+e.x)/2*.4;for(let[a,o]of[[t,r+n*i/2],[e,r-n*i/2]])this.warp(a,o),a.z=0,a.aim=0}swap(t=.34){return Promise.all(this.fighters.map(e=>{e.face=-e.face,e.trn=0;let i=e.face>0?1:-1;return e.aim=i*Math.PI,this.tween(t,n=>{e.aim=i*Math.PI*(1-n)},yi.io)}))}detail(t,e,i={}){t.frozen&&(t.frozen=!1),t.meet=null,t.aim=0,this.shotSpec=null;let n=t.conf.scale,r=t.face,a=this.portrait,o;if(e==="feet")t.play("stand",0,1,.6),t.update(0),o={yaw:.5*r,pitch:.02,tx:t.x+t.kx+r*.1,ty:.15,tz:t.z,dist:a?1.7:1.35,fov:32},this.after(.25,()=>{this.dead||(t.play(t.idleName,.5),this.dust(t,5))});else if(e==="tip"){t.play(t.idleName,0,1,.3),t.update(0);let l=t.tip,c=t.bone.Head.matrixWorld.elements,h=l.x-c[12],u=l.z-c[14],f=Math.hypot(h,u)||1;o={yaw:Math.atan2(h,u)-.62*r,pitch:.02,tx:(l.x+c[12])/2,ty:(l.y+c[13])/2+.03,tz:(l.z+c[14])/2,dist:f*.5+(a?1:.6),fov:a?44:40},t.trem=1,this.after(1.1,()=>{t.trem=.25}),this.after(1.8,()=>{t.trem=0})}else{t.play("stand",0,1,.6),t.nod=0,t.update(0);let l=t.bone.Head.matrixWorld.elements;o={yaw:.5*r,pitch:-.06,tx:l[12]+r*(a?.06:.2),ty:l[13]+.01*n,tz:t.z,dist:a?1.3:1,fov:30},t.nod=-.16,this.after(1.6,()=>{t.nod=0})}this.shot(Object.assign(o,{cut:!0,roll:0},i),1.2),this.camT.dist*=.9,this.camSpin=.035*r}disarm(t,e,i,n){t.root.updateMatrixWorld(!0);let r=t.sword.clone();return t.sword.matrixWorld.decompose(r.position,r.quaternion,r.scale),this.scene.add(r),t.sword.visible=!1,this.events.push([this.rt,"disarm",t.id]),this.stick(r,e,i,Object.assign({len:t.swordLen+.05},n))}token(t,e,i){let n=document.createElement("canvas");n.width=128,n.height=176;let r=n.getContext("2d");r.fillStyle="#241c1a",r.fillRect(0,0,128,176);for(let h=0;h<40;h++){r.strokeStyle=h%2?"rgba(90,70,58,.35)":"rgba(0,0,0,.4)",r.beginPath();let u=Math.random()*176;r.moveTo(0,u),r.lineTo(128,u+(Math.random()-.5)*14),r.stroke()}r.strokeStyle="#8f7a4e",r.lineWidth=5,r.strokeRect(9,9,110,158),r.fillStyle="#e4d9b4",r.beginPath(),r.arc(64,88,34,0,7),r.fill(),r.fillStyle="#241c1a",r.beginPath(),r.arc(49,82,31,0,7),r.fill();let a=new _i(n);a.colorSpace=Me;let o=new oi({color:2760732}),l=new oi({map:a,emissive:1380878}),c=new Tt(new Gi(.075,.012,.104),[o,o,l,l,o,o]);return c.castShadow=!0,c.position.set(t,e,i),this.scene.add(c),this.debris.push({m:c,flat:!0,v:new R(-.25,.7,.55),w:new R(7,3,9)}),c}breakRail(t){let e=Math.random;this.stage.breakRail(t).forEach(n=>{this.scene.add(n),this.debris.push({m:n,fall:!0,v:new R((e()-.5)*1.6-.4,1+e()*1.6,-1.6-e()*1.6),w:new R((e()-.5)*14,(e()-.5)*8,(e()-.5)*14)})});let i=new R(t,.3,-2.5);this.parts.burst(i,34,{speed:2.2,color:[.36,.27,.22,1],size:.05,ttl:1,grav:6,drag:.5,up:1.2,tile:qt.shard,spin:12,jit:.5}),this.parts.burst(i,14,{speed:.9,color:[.5,.5,.6,.4],size:.3,ttl:1,grav:-.1,drag:2,tile:qt.smoke,grow:1.6,jit:.4}),this.sfx("snap"),this.sfx("thud"),this.shake(.09)}strikePoint(t,e,i=0){let n=(Qs.clips[e].meta.pos||[])[i]||[.6,.8,0],r=t.conf.scale,a=Qs.clips[e].meta,o=a.rm?a.rm[Math.round((a.hit[i]||0)*a.fps)]*r:0;return new R(t.x+t.face*(n[0]*r+o),n[1]*r,t.z+t.face*n[2]*r)}warp(t,e){t.x=e,t.kx=0,t.kv=0,t.warped=!0}unaim(t,e=.3){let i=t.aim;i&&this.tween(e,n=>{t.aim=i*(1-n)}).catch(()=>{})}async reset(t=.4){let e=this.fighters.filter(n=>!n.down),i=[];if(this.fighters.forEach(n=>{if(n.frozen&&(n.frozen=!1),n.swing=!1,this.unaim(n,t),Math.abs(n.z)>.01){let r=n.z;i.push(this.tween(t,a=>{n.z=r*(1-a)},yi.io))}}),e.forEach(n=>this.toIdle(n,.3)),e.length===2){let[n,r]=e,a=Math.sign(r.x-n.x)||1,o=Math.abs(r.x+r.kx-n.x-n.kx),l=Pe(o,1.3,2.3),c=(n.x+r.x)/2*.6;for(let[h,u]of[[n,c-a*l/2],[r,c+a*l/2]])Math.abs(u-h.x)>.05&&i.push(this.move(h,u,Pe(Math.abs(u-h.x)/1.4,.25,t+.15)))}else e.length===1&&Math.abs(e[0].x-e[0].home)>.05&&i.push(this.move(e[0],e[0].home,t));await Promise.all(i)}async breath(t={}){if(this.ctx.quick)return;let e=(t.dur||1)*.72;t.text&&this.caption(t.text,e+1.2),this.P.hushT=1,this.sfx("breath"),this.scale=.22,this.slowT=99;let i=this.fighters[0];i&&(t.stand!==!1&&this.fighters.length>1&&i.curName!=="stand"&&(i.play("stand",.45),this.unaim(i,.5)),this.focus(new R(i.x+i.kx,.85,0)),this.puff(i,10),i.express(2,e*.9));try{await this.real(e)}finally{this.P.hushT=0,this.scale=1,this.slowT=0}}async flow(t){for(let[e,i,n]of t)await this.attack(e,i,Object.assign({keep:!0,tail:.2},n))}async intro(t,e,i={}){let n=this.vs,r=this.fighters,a=this.ctx.art||(()=>null),o=c=>"#"+new Lt(c).getHexString();n.innerHTML="";let l=(c,h,u,f)=>{let p=He("div","half "+c),d=u&&a(u.conf.art||u.conf.model,f);if(d){let x=He("img");x.alt="",x.src=d.url,d.flip&&(x.className="flip"),p.appendChild(x)}p.appendChild(He("div","veil")),sf[u&&u.id]&&p.appendChild(He("i","",this.tx(sf[u.id]))),p.appendChild(He("b","",this.tx(h))),n.appendChild(p)};n.style.setProperty("--c","#5b8fc4"),n.style.setProperty("--d",r[1]?o(r[1].conf.vs||r[1].conf.trail):"#c9a45c"),l("l",t,r[0],i.l||"ser"),l("r",e,r[1],i.r||"ang"),n.appendChild(He("div","slash")),n.style.setProperty("--sl",(Math.atan(.144*this.el.clientWidth/this.el.clientHeight)*57.2958).toFixed(2)+"deg"),n.appendChild(He("em","","\u5C0D")),await Promise.all([...n.querySelectorAll("img")].map(c=>c.decode?Promise.race([c.decode().catch(()=>{}),this.real(1.2)]):0)),n.offsetWidth,n.classList.add("on"),this.sfx("whoosh"),this.after(.3,()=>this.sfx("slash")),this.after(.56,()=>this.sfx("clash2")),await this.real(this.ctx.reduce?1.2:1.9),this.frame("crane",{cut:!0}),this.frame("wide",{k:2.6,cut:!1}),n.classList.add("off"),this.sfx("draw"),await this.real(.5),n.classList.remove("on","off"),n.innerHTML=""}async cutin(t,e,i=.62){if(this.ctx.quick)return;let n=this.ctx.art&&this.ctx.art(t.conf.art||t.conf.model,e),r=this.band;if(!n||!n.meta||!n.meta.eye)return;let[a,o,l,c]=n.meta.eye,h=He("img"),u=He("div","in"),f=this.el.clientWidth*1.08,p=t.face<0;h.alt="",h.src=n.url,r.innerHTML="",u.appendChild(h),r.appendChild(u),r.style.setProperty("--c","#"+new Lt(t.conf.vs||t.conf.trail).getHexString()),r.classList.toggle("rev",p),h.style.setProperty("--from",(p?"-":"")+"14%"),await(h.decode?Promise.race([h.decode().catch(()=>{}),this.real(.5)]):0);let d=r.offsetHeight,x=Math.max(d*3.4,Math.min(f*1.2,d*5.6)),g=x*h.naturalHeight/(h.naturalWidth||1);h.style.width=x+"px",h.style.left=f*(p?.56:.44)-(a+l/2)*x+"px",h.style.top=d*.47-(o+c*.56)*g+"px",r.offsetWidth;let m=this.scale;this.scale=.06,this.slowT=99,r.classList.add("on"),this.sfx("whoosh");try{await this.real(this.ctx.reduce?i*.8:i)}finally{r.classList.remove("on"),this.scale=m===.06?1:m,this.slowT=0}}loop(t){if(this.dead||(this.raf=requestAnimationFrame(r=>this.loop(r)),window.__bManual))return;if(!this.ready){this.last=t;return}let e=window.__bFast||0,i=(t-(this.last||t))/1e3,n=Math.min(e?.5:.05,i)*(e||1);if(this.last=t,!(this.paused||this.ctx.away&&this.ctx.away())&&(this.tick(n),this.wall=(this.wall||0)+Math.min(i,1),!e&&this.wall>.9)){let r=this.pf||(this.pf={t:0,n:0});if(r.t+=Math.min(i,.25),r.n++,r.t>(r.t/r.n>.05?.7:1.5)){let a=ri.getPixelRatio();r.t/r.n>.024&&this.tier>0?(this.tier=r.t/r.n>.05?0:this.tier-1,this.resize(),this.events.push([this.rt,"tier",this.tier])):r.t/r.n>(a>1.01?.024:.04)&&a>.76&&(this.dprCap=r.t/r.n>.05?a>1.01?1:.75:a>1.5?1.5:a>1.25?1.25:a>1.01?1:.75,this.resize(),this.events.push([this.rt,"dpr",this.dprCap])),ha.tier=this.tier,ha.dpr=this.dprCap,this.pf={t:0,n:0}}}}tick(t,e=!0){if(this.dead)return;this.rt+=t,this.capEnd&&this.rt>=this.capEnd&&(this.capEnd=0,this.cap.classList.remove("on")),this.nameEnd&&this.rt>=this.nameEnd&&(this.nameEnd=0,this.name.classList.remove("on"));for(let d=this.waits.length-1;d>=0;d--){let x=this.waits[d];x.real!==void 0&&(x.real-=t,x.real<=0&&(this.waits.splice(d,1),x.res()))}this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.scale=1));let i=t*this.scale;this.freeze>0&&(this.freeze-=t,i=0),this.t+=i;for(let d=this.waits.length-1;d>=0;d--){let x=this.waits[d];x.at!==void 0&&this.t>=x.at&&(this.waits.splice(d,1),x.res())}for(let d=this.tweens.length-1;d>=0;d--){let x=this.tweens[d];x.t+=x.real?t:i;let g=Math.min(1,x.t/x.d);x.fn(x.e(g)),g>=1&&(this.tweens.splice(d,1),x.res())}this.fighters.forEach((d,x)=>{d.foe=this.fighters[1-x]||null});for(let d of this.fighters)if(i>0&&this.drive(d),d.update(i),d.trailT>0&&i>0&&(d.trailT-=i,d.gT=(d.gT||0)-i,d.gT<=0&&!this.ctx.reduce&&(d.gT=.045,d.ghost(this.scene))),d.shadow.position.set(d.x+d.kx,.004,d.z),d.shadow.visible=d.y>-.05&&d.z>-2.4,d.fsh.forEach((x,g)=>{let m=d.bone[g?"RightFoot":"LeftFoot"].matrixWorld.elements,v=m[13]-.06*d.conf.scale;x.position.set(m[12]+d.face*.035,.005,m[14]),x.material.opacity=.62*Pe(1-v/.16,0,1),x.visible=d.shadow.visible&&d.root.visible&&x.material.opacity>.02}),d.windX=this.stage.wind.value,d.conf.aura&&!d.down&&Math.random()<.5&&i>0&&this.aura(d,[1,.32,.16,.8],1),d.au&&d.down&&(d.au.want=0),d.flash.value.w>0&&(d.flash.value.w*=Math.exp(-17*t),d.flash.value.w<.02&&(d.flash.value.w=0)),d.gather&&i>0)for(let x=0;x<2;x++)this.aura(d,[1,.25,.1,.95],1);this.ambient(i),this.stage.update(i,t),this.parts.update(i,.12+this.stage.wind.value*1.6),this.bursts.update(i||t*.25,this.cam),this.arcs.update(i),this.flows.update(i||t*.15,this.cam),this.pl.intensity*=Math.exp(-11*t);for(let d of this.debris)d.rest||!i||(d.v.y-=9.8*i,d.m.position.addScaledVector(d.v,i),d.m.rotation.x+=d.w.x*i,d.m.rotation.y+=d.w.y*i,d.m.rotation.z+=d.w.z*i,d.m.position.y<.02&&d.v.y<0&&!d.fall&&(d.bounce?(d.rest=!0,d.m.position.y=.012,d.m.rotation.set(0,d.flat?.35:d.m.rotation.y,0),d.flat||(d.m.rotateZ(Math.PI/2),d.m.rotateX(Math.PI/2)),this.dust({x:d.m.position.x,z:d.m.position.z},5)):(d.bounce=!0,d.v.multiplyScalar(.35),d.v.y=Math.abs(d.v.y)*.4+.6,d.w.multiplyScalar(.5),this.sfx("clash"))));this.follow(),this.camT.yaw+=this.camSpin*t;let n=this.camS,r=this.camT,a=1-Math.exp(-Math.max(this.camK,this.camFast||0)*t);for(let d of["yaw","pitch","dist","tx","ty","tz","fov","roll"])n[d]+=(r[d]-n[d])*a;this.shakeAmp*=Math.exp(-13*t),this.punchV+=(-260*this.punchF-26*this.punchV)*t,this.punchF+=this.punchV*t;let o=this.ctx.reduce?0:.006,l=this.rt,c=(Math.sin(l*1.1)+Math.sin(l*2.3+1))*o,h=(Math.sin(l*1.4+2)+Math.sin(l*2.9))*o*.6,u=(Math.random()-.5)*this.shakeAmp+c,f=(Math.random()-.5)*this.shakeAmp+h;this.cam.position.set(n.tx+Math.sin(n.yaw)*Math.cos(n.pitch)*n.dist+u,n.ty+Math.sin(n.pitch)*n.dist+f,n.tz+Math.cos(n.yaw)*Math.cos(n.pitch)*n.dist),this.cam.lookAt(n.tx+u,n.ty+f,n.tz),this.rollK*=Math.exp(-7*t),this.cam.rotateZ(n.roll+(this.ctx.reduce?0:this.rollK+(Math.random()-.5)*this.shakeAmp*.35));let p=n.fov+Pe(this.punchF,-5,3);Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld(),this.post(t,n),e&&this.draw()}draw(){let t=this.fighters,e=t.length?t.reduce((n,r)=>n+r.x+r.kx,0)/t.length:0;this.sun.target.position.set(e,.5,0),this.sun.position.copy(this.sunD).multiplyScalar(6).add(this.sun.target.position);{let n=this.shotSpec&&/^(face|neck)/.test(this.shotSpec[0])?1:0;this.faceK=(this.faceK||0)+(n-(this.faceK||0))*.25,this.fill.intensity=(this.sunD.z<0?1.15:.35)+(this.arena.faceL||.35)*this.faceK}this.fill.position.copy(this.cam.position),this.fill.target.position.set(this.camS.tx,.7,0);let i=dn.rimDir.value.copy(this.sunD);i.y*=.6,i.transformDirection(this.cam.matrixWorldInverse),i.z=-.55,Math.abs(i.x)<.35&&(i.x=i.x<0?-.35:.35),i.normalize(),$s.render(this.scene,this.cam,this.tier>0)}post(t,e){let i=this.P,n=$s.u,r=(f,p)=>i[f]*=Math.exp(-p*t),a=this._pv||(this._pv=new R),o=(f,p,d)=>{i[f]+=(p-i[f])*(1-Math.exp(-d*t))};a.copy(this.fp).project(this.cam);let l=Pe(a.x*.5+.5,.1,.9),c=Pe(a.y*.5+.5,.1,.9);n.uC.value.set(l,c),r("rad",9),r("ca",10),o("lines",i.linesT,16),o("hush",i.hushT,7),i.sT+=t,i.fade=Math.max(0,i.fade-t/i.fadeD*.3),o("dim",i.dimT,5),i.imp.length&&(i.imp[0][1]-=t,i.imp[0][1]<=0&&i.imp.shift()),n.uImp.value=i.imp.length?i.imp[0][0]:0,i.ink+=Pe(i.inkT-i.ink,-t/.7,t/.55),i.inkP&&(a.copy(i.inkP).project(this.cam),n.uInkC.value.set(Pe(a.x*.5+.5,0,1),Pe(a.y*.5+.5,0,1)));let h=i.sT<.55?i.sA*(1-i.sT/.55):0;n.uShockA.value=h,n.uShock.value.set(l,c,i.sT*1.9),n.uRad.value=i.rad,n.uCA.value=i.ca,n.uLines.value=i.lines<.01?0:i.lines,n.uDark.value=i.dark,n.uHush.value=i.hush,n.uInk.value=i.ink,n.uFade.value=i.fade,n.uT.value=this.rt%97;let u=this.stage.bgU;u.uBias.value=Pe((2.6-e.dist)*1.7,0,3.4),u.uMul.value.setScalar(i.dim),this.stage.gU.uTint.value.set(...this.arena.tint).multiplyScalar(i.dim)}ambient(t){let e=this.arena.fx;if(e==="none"||!t)return;this.ambT=(this.ambT||0)+t;let i=(e==="snow"?.022:e==="fly"?.13:.075)*(this.tier>0?1:2),n=Math.random,r=this.stage.wind.value;for(;this.ambT>i;){this.ambT-=i;let a=this.camS.tx+(n()-.5)*6.4-r*3,o=-3.4+n()*5.2;e==="snow"?this.parts.spawn([a,2.6,o],[r*.8,-.36-n()*.26,0],[1,1,1,.95],.02+n()*n()*.05,8,0,0,1,{tile:qt.snow}):e==="petal"?this.parts.spawn([a,2.4,o],[.24+r,-.3-n()*.12,0],[1,.74+n()*.12,.8,1],.045+n()*.025,8,0,0,1,{tile:qt.petal,spin:(n()-.5)*5,flip:2+n()*3}):e==="leaf"?this.parts.spawn([a,2.4,o],[.4+r,-.34-n()*.14,0],[.86+n()*.1,.34+n()*.26,.12,1],.06+n()*.04,8,0,0,1,{tile:qt.maple,spin:(n()-.5)*4,flip:1.5+n()*3}):e==="fly"&&(this.parts.spawn([a,.2+n()*1.5,o],[(n()-.5)*.16,(n()-.5)*.08,0],[.75,1,.42,1],.03,4,0,0,1,{add:1,glow:3.4}),n()<.4&&this.parts.spawn([a,2.4,o],[.12,-.3,0],[.36,.55,.42,.95],.07,8,0,0,1,{tile:qt.bamboo,spin:(n()-.5)*3,flip:2+n()*2}))}}async start(){this.build(),this.raf=requestAnimationFrame(c=>this.loop(c));let t=this.ctx.cfg,[,e,i,n]=await Promise.all([uf(t),ua(this.ctx.bg),ua(rf(t.arena)),ua(af(t.arena))]);if(this.dead)return this.result;this.stage=new El(this.scene,t.arena,e,i,n),this.stage.group.updateMatrixWorld(!0);let r=await this.addFighter(t.a||"mj",t.b?-1.05:0,1),a=t.b?await this.addFighter(t.b,1.05,-1):null;if(this.dead)return this.result;let o=this.flows.warm(),l=[...this.arcs.warm(),...this.bursts.warm()].map(c=>{let h=new Tt(this.bursts.plane,c);return h.frustumCulled=!1,h.position.set(0,-5,0),this.scene.add(h),h});try{ri.compileAsync?await ri.compileAsync(this.scene,this.cam):ri.compile(this.scene,this.cam)}catch{ri.compile(this.scene,this.cam)}if(this.cam.updateMatrixWorld(),this.draw(),l.forEach(c=>this.scene.remove(c)),o(),this.dead)return this.result;this.ready=!0,this.loadEl.style.opacity=0,setTimeout(()=>this.loadEl.remove(),420),this.frame(a?"wide":"solo",{cut:!0});try{await ca[this.id](this,r,a),await this.real(.2)}catch(c){c!=="stop"&&console.error("battle script",c)}return this.result}finish(t){this.done||(this.done=!0,t&&ca[this.id].flags&&(this.result.flags=ca[this.id].flags(this)),this.kill(),this.onEnd&&this.onEnd())}kill(){this.dead||(this.dead=!0,cancelAnimationFrame(this.raf),this.waits.splice(0).forEach(t=>t.rej("stop")),this.tweens.splice(0).forEach(t=>t.rej("stop")),removeEventListener("resize",this.onResize),this.fighters.forEach(t=>{t.mixer.stopAllAction(),t.shell&&t.shell.material.dispose(),t.lining&&t.lining.material.dispose(),t.mesh.geometry.dispose(),t.subs.forEach(e=>e.dispose()),t.mat.dispose(),t.outline.material.dispose()}),this.parts.dispose(),this.bursts.clear(),this.arcs.clear(),this.flows.clear(),this.stage&&this.stage.dispose(),this.sun&&this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.debris.forEach(t=>{this.scene.remove(t.m),t.m.geometry&&t.m.geometry.dispose()}),this.debris.length=0)}},Ni=null;window.VNBattle={play(s,t){Ni&&Ni.kill();let e=Ni=new hh(s,t);return ca[s]?new Promise(i=>{let n=!1,r=()=>{n||(n=!0,Ni===e&&(Ni=null),e.kill(),i(e.result))};e.onEnd=()=>{t.wipe&&!e.ctx.quick?t.wipe(r):r()},e.start().then(()=>{e.done||(e.done=!0,e.onEnd())}).catch(a=>{console.error(a),r()})}):Promise.resolve({flags:[]})},prefetch:uf,stop(){Ni&&(Ni.kill(),Ni=null)},pause(s){Ni&&(Ni.paused=!!s)},get current(){return Ni},get renderer(){return ri}};})();
/*! meshoptimizer reference decoder — MIT License. Copyright (C) 2016-2026, by Arseny Kapoulkine (arseny.kapoulkine@gmail.com). https://github.com/zeux/meshoptimizer */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
