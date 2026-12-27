(()=>{var lu=0,pc=1,cu=2;var $n=1,hu=2,Vs=3,Vi=0,Se=1,xe=2,Qn=0,Cn=1,Li=2,mc=3,gc=4,xo=5;var ts=100,uu=101,du=102,fu=103,pu=104,mu=200,Kr=201,gu=202,xu=203,xc=204,Ws=205,bu=206,vu=207,_u=208,yu=209,Mu=210,wu=211,Su=212,Eu=213,Tu=214,za=0,Ha=1,Ga=2,ws=3,Va=4,Wa=5,qa=6,Xa=7,jr=0,Au=1,Ru=2,Wi=0,bc=1,vc=2,_c=3,yc=4,Mc=5,wc=6,Sc=7,rc="attached",Cu="detached",Ec=300,es=301,qs=302,bo=303,vo=304,Ri=1e3,Oi=1001,Ss=1002,qe=1003,Pu=1004;var Yr=1005;var Ue=1006,_o=1007;var Di=1008;var ei=1009,Tc=1010,Ac=1011,Xs=1012,yo=1013,Fi=1014,pi=1015,mi=1016,Mo=1017,wo=1018,is=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,hi=1023,an=1026,hn=1027,So=1028,Eo=1029,Pn=1030,To=1031;var Ao=1033,Jr=33776,Zr=33777,$r=33778,Qr=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Lo=36196,Do=37492,Fo=37496,No=37488,Uo=37489,ta=37490,ko=37491,Oo=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,qo=37815,Xo=37816,Ko=37817,jo=37818,Yo=37819,Jo=37820,Zo=37821,$o=36492,Qo=36494,tl=36495,el=36283,il=36284,ea=36285,nl=36286,sl=2200,rl=2201,al=2202,dr=2300,Ka=2301,ka=2302,ac=2303,Gn=2400,Vn=2401,fr=2402,ol=2500,Iu=2501;var Lu=3200;var Ks=0,Du=1,un="",we="srgb",pr="srgb-linear",mr="linear",fe="srgb";var Oa=7680;var Fu=519,Nu=512,Uu=513,ku=514,Lc=515,Ou=516,Bu=517,Dc=518,Fc=519,zu=35044,ia=35048;var Nc="300 es",vi=2e3,Es=2001;function bf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hu(){let s=Ts("canvas");return s.style.display="block",s}var Sh={},As=null;function Uc(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function Gu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Gu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Gu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function cr(...s){let t=s.join(" ");t in Sh||(Sh[t]=!0,zt(...s))}function Vu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wu={[za]:za,[Ga]:qa,[Va]:Va,[ws]:Wa,[Ha]:Ha,[qa]:Ga,[Xa]:Xa,[Wa]:ws},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,ja=180/Math.PI;function In(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function _f(s,t){return(s%t+t)%t}function Dl(s,t,e){return(1-e)*s+e*t}function qu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mf(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==f){let g=l*d+c*p+h*f+u*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+d*o,c=c*m+p*o,h=h*m+f*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+f*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new C,Eh=new le,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=n[0],g=n[3],m=n[6],v=n[1],y=n[4],b=n[7],S=n[2],w=n[5],_=n[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*y+l*w,r[6]=a*m+o*b+l*_,r[1]=c*x+h*v+u*S,r[4]=c*g+h*y+u*w,r[7]=c*m+h*b+u*_,r[2]=d*x+p*v+f*S,r[5]=d*g+p*y+f*w,r[8]=d*m+p*b+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ht,Th=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let s={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[pr]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),s}var oe=wf();function rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ls,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Ts("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=rn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sf=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ul(n[a].image)):r.push(Ul(n[a]))}else r=Ul(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ya.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Ef=0,kl=new C,$e=class s extends Ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Oi,n=Oi,r=Ue,a=Di,o=hi,l=ei,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=In(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Ec;$e.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(p+1)/2,S=(m+1)/2,w=(h+d)/4,_=(u+x)/4,M=(f+g)/4;return y>b&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=w/i,r=_/i):b>S?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=M/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=_/r,n=M/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,g)}set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),gn.crossVectors(i,ui),gn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),gn.crossVectors(i,ui)),gn.normalize(),pa.crossVectors(ui,gn),n[0]=gn.x,n[4]=pa.x,n[8]=ui.x,n[1]=gn.y,n[5]=pa.y,n[9]=ui.y,n[2]=gn.z,n[6]=pa.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],b=i[11],S=i[15],w=n[0],_=n[4],M=n[8],R=n[12],A=n[1],P=n[5],L=n[9],U=n[13],D=n[2],z=n[6],V=n[10],G=n[14],Q=n[3],N=n[7],B=n[11],H=n[15];return r[0]=a*w+o*A+l*D+c*Q,r[4]=a*_+o*P+l*z+c*N,r[8]=a*M+o*L+l*V+c*B,r[12]=a*R+o*U+l*G+c*H,r[1]=h*w+u*A+d*D+p*Q,r[5]=h*_+u*P+d*z+p*N,r[9]=h*M+u*L+d*V+p*B,r[13]=h*R+u*U+d*G+p*H,r[2]=f*w+x*A+g*D+m*Q,r[6]=f*_+x*P+g*z+m*N,r[10]=f*M+x*L+g*V+m*B,r[14]=f*R+x*U+g*G+m*H,r[3]=v*w+y*A+b*D+S*Q,r[7]=v*_+y*P+b*z+S*N,r[11]=v*M+y*L+b*V+S*B,r[15]=v*R+y*U+b*G+S*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],v=l*p-c*d,y=o*p-c*u,b=o*d-l*u,S=a*p-c*h,w=a*d-l*h,_=a*u-o*h;return e*(x*v-g*y+m*b)-i*(f*v-g*S+m*w)+n*(f*y-x*S+m*_)-r*(f*b-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,y=e*l-n*a,b=e*c-r*a,S=i*l-n*o,w=i*c-r*o,_=n*c-r*l,M=h*x-u*f,R=h*g-d*f,A=h*m-p*f,P=u*g-d*x,L=u*m-p*x,U=d*m-p*g,D=v*U-y*L+b*P+S*A-w*R+_*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(o*U-l*L+c*P)*z,t[1]=(n*L-i*U-r*P)*z,t[2]=(x*_-g*w+m*S)*z,t[3]=(d*w-u*_-p*S)*z,t[4]=(l*A-a*U-c*R)*z,t[5]=(e*U-n*A+r*R)*z,t[6]=(g*b-f*_-m*y)*z,t[7]=(h*_-d*b+p*y)*z,t[8]=(a*L-o*A+c*M)*z,t[9]=(i*A-e*L-r*M)*z,t[10]=(f*w-x*b+m*v)*z,t[11]=(u*b-h*w-p*v)*z,t[12]=(o*R-a*P-l*M)*z,t[13]=(e*P-i*R+n*M)*z,t[14]=(x*y-f*S-g*v)*z,t[15]=(h*S-u*y+d*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,g=a*u,m=o*u,v=l*c,y=l*h,b=l*u,S=i.x,w=i.y,_=i.z;return n[0]=(1-(x+m))*S,n[1]=(p+b)*S,n[2]=(f-y)*S,n[3]=0,n[4]=(p-b)*w,n[5]=(1-(d+m))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(f+y)*_,n[9]=(g-v)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=cs.set(n[0],n[1],n[2]).length(),o=cs.set(n[4],n[5],n[6]).length(),l=cs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===vi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Es)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===vi)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Es)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new C,Si=new Dt,Tf=new C(0,0,0),Af=new C(1,1,1),gn=new C,pa=new C,ui=new C,Rh=new Dt,Ch=new le,Qe=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rf=0,Ph=new C,hs=new le,Qi=new Dt,ma=new C,tr=new C,Cf=new C,Pf=new le,Ih=new C(1,0,0),Lh=new C(0,1,0),Dh=new C(0,0,1),Fh={type:"added"},If={type:"removed"},us={type:"childadded",child:null},Ol={type:"childremoved",child:null},Le=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Qe,i=new le,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(tr,ma,this.up):Qi.lookAt(ma,tr,this.up),this.quaternion.setFromRotationMatrix(Qi),n&&(Qi.extractRotation(n.matrixWorld),hs.setFromRotationMatrix(Qi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),us.child=t,this.dispatchEvent(us),us.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new C(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Bl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=_f(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=we){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let i=Xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return oe.workingToColorSpace(Je.copy(this),t),Math.round(ie(Je.r*255,0,255))*65536+Math.round(ie(Je.g*255,0,255))*256+Math.round(ie(Je.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let i=Je.r,n=Je.g,r=Je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=we){oe.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,n=Je.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(ga);let i=Dl(xn.h,ga.h,e),n=Dl(xn.s,ga.s,e),r=Dl(xn.l,ga.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Pt;Pt.NAMES=Xu;var qn=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new C,tn=new C,zl=new C,en=new C,ds=new C,fs=new C,Nh=new C,Hl=new C,Gl=new C,Vl=new C,Wl=new ce,ql=new ce,Xl=new ce,Mn=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ei.subVectors(t,e),n.cross(Ei);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ei.subVectors(n,e),tn.subVectors(i,e),zl.subVectors(t,e);let a=Ei.dot(Ei),o=Ei.dot(tn),l=Ei.dot(zl),c=tn.dot(tn),h=tn.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,en.x),l.addScaledVector(a,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(t,e,i,n){return Ei.subVectors(i,e),tn.subVectors(t,e),Ei.cross(tn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Ei.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ds.subVectors(n,i),fs.subVectors(r,i),Hl.subVectors(t,i);let l=ds.dot(Hl),c=fs.dot(Hl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,n);let h=ds.dot(Gl),u=fs.dot(Gl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ds,a);Vl.subVectors(t,r);let p=ds.dot(Vl),f=fs.dot(Vl);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(fs,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return Nh.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(Nh,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ba.subVectors(this.max,er),ps.subVectors(t.a,er),ms.subVectors(t.b,er),gs.subVectors(t.c,er),bn.subVectors(ms,ps),vn.subVectors(gs,ms),On.subVectors(ps,gs);let e=[0,-bn.z,bn.y,0,-vn.z,vn.y,0,-On.z,On.y,bn.z,0,-bn.x,vn.z,0,-vn.x,On.z,0,-On.x,-bn.y,bn.x,0,-vn.y,vn.x,0,-On.y,On.x,0];return!Kl(e,ps,ms,gs,ba)||(e=[1,0,0,0,1,0,0,0,1],!Kl(e,ps,ms,gs,ba))?!1:(va.crossVectors(bn,vn),e=[va.x,va.y,va.z],Kl(e,ps,ms,gs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nn=[new C,new C,new C,new C,new C,new C,new C,new C],Ti=new C,xa=new Pi,ps=new C,ms=new C,gs=new C,bn=new C,vn=new C,On=new C,er=new C,ba=new C,va=new C,Bn=new C;function Kl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Bn.fromArray(s,r);let o=n.x*Math.abs(Bn.x)+n.y*Math.abs(Bn.y)+n.z*Math.abs(Bn.z),l=t.dot(Bn),c=e.dot(Bn),h=i.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ne=new C,_a=new nt,Df=0,$t=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mf(t,this.array)}};var br=class extends $t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends $t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends $t{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ff=new Pi,ir=new C,jl=new C,Bi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ff.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ir,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(jl)),this.expandByPoint(ir.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nf=0,bi=new Dt,Yl=new Le,xs=new C,di=new Pi,nr=new Pi,We=new C,_e=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?vr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(di.min,nr.min),di.expandByPoint(We),We.addVectors(di.max,nr.max),di.expandByPoint(We)):(di.expandByPoint(nr.min),di.expandByPoint(nr.max))}di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)We.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),We.add(xs)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new C,l[R]=new C;let h=new C,u=new C,d=new C,p=new nt,f=new nt,x=new nt,g=new C,m=new C;function v(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(L),o[R].add(g),o[A].add(g),o[P].add(g),l[R].add(m),l[A].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let P=y[R],L=P.start,U=P.count;for(let D=L,z=L+U;D<z;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new C,S=new C,w=new C,_=new C;function M(R){w.fromBufferAttribute(n,R),_.copy(w);let A=o[R];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(_,A);let L=S.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,L)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new $t(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new C,Uf=new C,kf=new Ht,Ai=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jl.subVectors(i,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kf.getNormalMatrix(t),n=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Of=0,Ii=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Cn,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=Ws,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new C,Zl=new C,ya=new C,Ma=new C,_r=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Zl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Zl).addScaledVector(ya,d),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),n=sn.dot(sn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),_,M,R,A,P,L,U,D,z,V,G,Q;if(b>=S&&b>=w?(R=l,L=u,z=f,Q=m,l>=0?(_=c,M=h,A=d,P=p,U=x,D=g,V=v,G=y):(_=h,M=c,A=p,P=d,U=g,D=x,V=y,G=v)):S>=w?(R=c,L=d,z=x,Q=v,c>=0?(_=h,M=l,A=p,P=u,U=g,D=f,V=y,G=m):(_=l,M=h,A=u,P=p,U=f,D=g,V=m,G=y)):(R=h,L=p,z=g,Q=y,h>=0?(_=l,M=c,A=u,P=d,U=f,D=x,V=m,G=v):(_=c,M=l,A=d,P=u,U=x,D=f,V=v,G=m)),R===0)return null;let N=_/R,B=M/R,H=1/R,it=A-N*L,at=P-B*L,j=U-N*z,ot=D-B*z,wt=V-N*Q,It=G-B*Q,gt=wt*ot-It*j,Ft=it*It-at*wt,me=j*at-ot*it;if(n){if(gt<0||Ft<0||me<0)return null}else if((gt<0||Ft<0||me<0)&&(gt>0||Ft>0||me>0))return null;let kt=gt+Ft+me;if(kt===0)return null;let Kt=H*(gt*L+Ft*z+me*Q);return(kt>0?Kt<0:Kt>0)?null:this.at(Kt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=jr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new Dt,zn=new _r,wa=new Bi,kh=new C,Sa=new C,Ea=new C,Ta=new C,$l=new C,Aa=new C,Oh=new C,Ra=new C,Tt=class extends Le{constructor(t=new _e,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($l.fromBufferAttribute(u,t),a?Aa.addScaledVector($l,h):Aa.addScaledVector($l.sub(e),h))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(wa.containsPoint(zn.origin)===!1&&(zn.intersectSphere(wa,kh)===null||zn.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),zn.copy(t.ray).applyMatrix4(Uh),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let w=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);n=Ca(this,m,t,i,c,h,u,w,_,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);n=Ca(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let w=b,_=b+1,M=b+2;n=Ca(this,m,t,i,c,h,u,w,_,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let v=g,y=g+1,b=g+2;n=Ca(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Bf(s,t,e,i,n,r,a,o){let l;if(t.side===Se?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Vi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:s}}function Ca(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Sa),s.getVertexPosition(l,Ea),s.getVertexPosition(c,Ta);let h=Bf(s,t,e,i,Sa,Ea,Ta,Oh);if(h){let u=new C;Mn.getBarycoord(Oh,Sa,Ea,Ta,u),n&&(h.uv=Mn.getInterpolatedAttribute(n,o,l,c,u,new nt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,l,c,u,new nt)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Mn.getNormal(Sa,Ea,Ta,d.normal),h.face=d,h.barycoord=u}return h}var sr=new ce,Bh=new ce,zh=new ce,zf=new ce,Hh=new Dt,Pa=new C,Ql=new Bi,Gh=new Dt,tc=new _r,zi=class extends Tt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(n),t.ray.intersectsSphere(Ql)!==!1&&(Gh.copy(n).invert(),tc.copy(t.ray).applyMatrix4(Gh),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,tc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cu?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Bh.fromBufferAttribute(n.attributes.skinIndex,t),zh.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(sr.copy(e),e.set(0,0,0,0)):(sr.set(e.x,e.y,e.z,1),e.set(0,0,0)),sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zh.getComponent(r);if(a!==0){let o=Bh.getComponent(r);Hh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(zf.copy(sr).applyMatrix4(Hh),a)}}return e.isVector4&&(e.w=sr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ps=class extends Le{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends $e{constructor(t=null,e=1,i=1,n,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vh=new Dt,Hf=new Dt,Is=class s{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Dt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hf;Vh.multiplyMatrices(o,e[r]),Vh.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Hi(e,t,t,hi,pi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(zt("Skeleton: No bone found with UUID:",r),a=new Ps),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},wn=class extends $t{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Dt,Wh=new Dt,Ia=[],qh=new Pi,Gf=new Dt,rr=new Tt,ar=new Bi,Xn=class extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Gf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),qh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),ar.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,bs),Wh.multiplyMatrices(i,bs),rr.matrixWorld=Wh,rr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(n*this.count),n,this.count,So,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hn=new Bi,Vf=new nt(.5,.5),La=new C,Sn=class{constructor(t=new Ai,e=new Ai,i=new Ai,n=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],b=r[14],S=r[15];if(n[0].setComponents(c-a,p-h,m-f,S-v).normalize(),n[1].setComponents(c+a,p+h,m+f,S+v).normalize(),n[2].setComponents(c+o,p+u,m+x,S+y).normalize(),n[3].setComponents(c-o,p-u,m-x,S-y).normalize(),i)n[4].setComponents(l,d,g,b).normalize(),n[5].setComponents(c-l,p-d,m-g,S-b).normalize();else if(n[4].setComponents(c-l,p-d,m-g,S-b).normalize(),e===vi)n[5].setComponents(c+l,p+d,m+g,S+b).normalize();else if(e===Es)n[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);let e=Vf.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Dt,$a=class s{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Sn),i[n].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Sn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var yr=class extends $e{constructor(t=[],e=es,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends $e{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends $e{constructor(t,e,i=Fi,n,r,a,o=qe,l=qe,c,h=an,u=1){if(h!==an&&h!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends on{constructor(t,e=Fi,i=es,n,r,a=qe,o=qe,l,c=an){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class s extends _e{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function f(x,g,m,v,y,b,S,w,_,M,R){let A=b/_,P=S/M,L=b/2,U=S/2,D=w/2,z=_+1,V=M+1,G=0,Q=0,N=new C;for(let B=0;B<V;B++){let H=B*P-U;for(let it=0;it<z;it++){let at=it*A-L;N[x]=at*v,N[g]=H*y,N[m]=D,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[m]=w>0?1:-1,h.push(N.x,N.y,N.z),u.push(it/_),u.push(1-B/M),G+=1}}for(let B=0;B<M;B++)for(let H=0;H<_;H++){let it=d+H+z*B,at=d+H+z*(B+1),j=d+(H+1)+z*(B+1),ot=d+(H+1)+z*B;l.push(it,at,ot),l.push(at,j,ot),Q+=6}o.addGroup(p,Q,R),p+=Q,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class s extends _e{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ai=class s extends _e{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function v(){let b=new C,S=new C,w=0,_=(e-t)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,P=A*(e-t)+t;for(let L=0;L<=n;L++){let U=L/n,D=U*l+o,z=Math.sin(D),V=Math.cos(D);S.x=P*z,S.y=-A*i+g,S.z=P*V,u.push(S.x,S.y,S.z),b.set(z,_,V).normalize(),d.push(b.x,b.y,b.z),p.push(U,1-A),R.push(f++)}x.push(R)}for(let M=0;M<n;M++)for(let R=0;R<r;R++){let A=x[R][M],P=x[R+1][M],L=x[R+1][M+1],U=x[R][M+1];(t>0||R!==0)&&(h.push(A,P,U),w+=3),(e>0||R!==r-1)&&(h.push(P,L,U),w+=3)}c.addGroup(m,w,0),m+=w}function y(b){let S=f,w=new nt,_=new C,M=0,R=b===!0?t:e,A=b===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,g*A,0),d.push(0,A,0),p.push(.5,.5),f++;let P=f;for(let L=0;L<=n;L++){let D=L/n*l+o,z=Math.cos(D),V=Math.sin(D);_.x=R*V,_.y=g*A,_.z=R*z,u.push(_.x,_.y,_.z),d.push(0,A,0),w.x=z*.5+.5,w.y=V*.5*A+.5,p.push(w.x,w.y),f++}for(let L=0;L<n;L++){let U=S+L,D=P+L;b===!0?h.push(D,D+1,U):h.push(D+1,D,U),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class s extends ai{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class s extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new C,b=new C,S=new C;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],b),p(e[w+2],S),l(y,b,S,v)}function l(v,y,b,S){let w=S+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let R=v.clone().lerp(b,M/w),A=y.clone().lerp(b,M/w),P=w-M;for(let L=0;L<=P;L++)L===0&&M===w?_[M][L]=R:_[M][L]=R.clone().lerp(A,L/P)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){let A=Math.floor(R/2);R%2===0?(d(_[M][A+1]),d(_[M+1][A]),d(_[M][A])):(d(_[M][A+1]),d(_[M+1][A+1]),d(_[M+1][A]))}}function c(v){let y=new C;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=g(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(b,1-S)}f(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],S=a[v+4],w=Math.max(y,b,S),_=Math.min(y,b,S);w>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function f(){let v=new C,y=new C,b=new C,S=new C,w=new nt,_=new nt,M=new nt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),S.copy(v).add(y).add(b).divideScalar(3);let P=g(S);x(w,A+0,v,P),x(_,A+2,y,P),x(M,A+4,b,P)}}function x(v,y,b,S){S<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new nt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Dt;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ie(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends fi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends Ls{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Kh=new C,jh=new C,ec=new Oc,ic=new Oc,nc=new Oc,Kn=class extends fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(jh.subVectors(n[0],n[1]).add(n[0]),c=jh);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Kh.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,g),ic.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,g),nc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ic.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ec.calc(l),ic.calc(l),nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yh(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Wf(s,t){let e=1-s;return e*e*t}function qf(s,t){return 2*(1-s)*s*t}function Xf(s,t){return s*s*t}function hr(s,t,e,i){return Wf(s,t)+qf(s,e)+Xf(s,i)}function Kf(s,t){let e=1-s;return e*e*e*t}function jf(s,t){let e=1-s;return 3*e*e*s*t}function Yf(s,t){return 3*(1-s)*s*s*t}function Jf(s,t){return s*s*s*t}function ur(s,t,e,i,n){return Kf(s,t)+jf(s,e)+Yf(s,i)+Jf(s,n)}var Er=class extends fi{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(t,n.x,r.x,a.x,o.x),ur(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends fi{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(t,n.x,r.x,a.x,o.x),ur(t,n.y,r.y,a.y,o.y),ur(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends fi{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends fi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends fi{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,n.x,r.x,a.x),hr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends fi{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,n.x,r.x,a.x),hr(t,n.y,r.y,a.y),hr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Yh(o,l.x,c.x,h.x,u.x),Yh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new nt().fromArray(n))}return this}},no=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:Kn,CubicBezierCurve:Er,CubicBezierCurve3:eo,EllipseCurve:Ls,LineCurve:Tr,LineCurve3:io,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:Rr,SplineCurve:Cr}),so=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new no[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Pr=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Tr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ar(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Er(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Cr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ls(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ds=class extends Pr{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Pr().fromJSON(n))}return this}};function Zf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Ku(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ip(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ir(r,a,e,o,l,c,0),a}function Ku(s,t,e,i,n){let r;if(n===fp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Jh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Jh(a/i|0,s[a],s[a+1],r);return r&&Fs(r,r.next)&&(Dr(r),r=r.next),r}function jn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Fs(e,e.next)||Te(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(s,t,e,i,n,r,a){if(!s)return;!a&&r&&op(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Qf(s,i,n,r):$f(s)){t.push(l.i,s.i,c.i),Dr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=tp(jn(s),t),Ir(s,t,e,i,n,r,2)):a===2&&ep(s,t,e,i,n,r):Ir(jn(s),t,e,i,n,r,1);break}}}function $f(s){let t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),p=Math.max(o,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&or(n,o,r,l,a,c,f.x,f.y)&&Te(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Qf(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,l,c),f=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=oc(p,f,t,e,i),v=oc(x,g,t,e,i),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=g&&y!==n&&y!==a&&or(o,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=f&&b.y<=g&&b!==n&&b!==a&&or(o,h,l,u,c,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=g&&y!==n&&y!==a&&or(o,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=f&&b.y<=g&&b!==n&&b!==a&&or(o,h,l,u,c,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Fs(i,n)&&Yu(i,e,e.next,n)&&Lr(i,n)&&Lr(n,i)&&(t.push(i.i,e.i,n.i),Dr(e),Dr(e.next),e=s=n),e=e.next}while(e!==s);return jn(e)}function ep(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hp(a,o)){let l=Ju(a,o);a=jn(a,a.next),l=jn(l,l.next),Ir(a,t,e,i,n,r,0),Ir(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function ip(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Ku(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(cp(c))}n.sort(np);for(let r=0;r<n.length;r++)e=sp(n[r],e);return e}function np(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function sp(s,t){let e=rp(s,t);if(!e)return t;let i=Ju(e,s);return jn(i,i.next),jn(e,e.next)}function rp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Fs(s,e))return e;do{if(Fs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ju(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Lr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ap(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ap(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function op(s,t,e,i){let n=s;do n.z===0&&(n.z=oc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,lp(n)}function lp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function oc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ju(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function or(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&ju(s,t,e,i,n,r,a,o)}function hp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!up(s,t)&&(Lr(s,t)&&Lr(t,s)&&dp(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Fs(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function Yu(s,t,e,i){let n=Fa(Te(s,t,e)),r=Fa(Te(s,t,i)),a=Fa(Te(e,i,s)),o=Fa(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&Da(s,e,t)||r===0&&Da(s,i,t)||a===0&&Da(e,s,i)||o===0&&Da(e,t,i))}function Da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fa(s){return s>0?1:s<0?-1:0}function up(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function dp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Ju(s,t){let e=lc(s.i,s.x,s.y),i=lc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jh(s,t,e,i){let n=lc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var cc=class{static triangulate(t,e,i=2){return Zf(t,e,i)}},Wn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Zh(t),$h(i,t);let a=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,$h(i,e[l]);let o=cc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function $h(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Fr=class s extends _e{constructor(t=new Ds([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(n,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:pp,y,b=!1,S,w,_,M;if(m){y=m.getSpacedPoints(h),b=!0,d=!1;let et=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,et),w=new C,_=new C,M=new C}d||(g=0,p=0,f=0,x=0);let R=o.extractPoints(c),A=R.shape,P=R.holes;if(!Wn.isClockWise(A)){A=A.reverse();for(let et=0,dt=P.length;et<dt;et++){let ct=P[et];Wn.isClockWise(ct)&&(P[et]=ct.reverse())}}function U(et){let ct=10000000000000001e-36,Et=et[0];for(let _t=1;_t<=et.length;_t++){let jt=_t%et.length,Nt=et[jt],ne=Nt.x-Et.x,se=Nt.y-Et.y,ue=ne*ne+se*se,O=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),De=ct*O*O;if(ue<=De){et.splice(jt,1),_t--;continue}Et=Nt}}U(A),P.forEach(U);let D=P.length,z=A;for(let et=0;et<D;et++){let dt=P[et];A=A.concat(dt)}function V(et,dt,ct){return dt||Gt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ct)}let G=A.length;function Q(et,dt,ct){let Et,_t,jt,Nt=et.x-dt.x,ne=et.y-dt.y,se=ct.x-et.x,ue=ct.y-et.y,O=Nt*Nt+ne*ne,De=Nt*ue-ne*se;if(Math.abs(De)>Number.EPSILON){let ee=Math.sqrt(O),be=Math.sqrt(se*se+ue*ue),xt=dt.x-ne/ee,Ce=dt.y+Nt/ee,Bt=ct.x-ue/be,Vt=ct.y+se/be,I=((Bt-xt)*ue-(Vt-Ce)*se)/(Nt*ue-ne*se);Et=xt+Nt*I-et.x,_t=Ce+ne*I-et.y;let E=Et*Et+_t*_t;if(E<=2)return new nt(Et,_t);jt=Math.sqrt(E/2)}else{let ee=!1;Nt>Number.EPSILON?se>Number.EPSILON&&(ee=!0):Nt<-Number.EPSILON?se<-Number.EPSILON&&(ee=!0):Math.sign(ne)===Math.sign(ue)&&(ee=!0),ee?(Et=-ne,_t=Nt,jt=Math.sqrt(O)):(Et=Nt,_t=ne,jt=Math.sqrt(O/2))}return new nt(Et/jt,_t/jt)}let N=[];for(let et=0,dt=z.length,ct=dt-1,Et=et+1;et<dt;et++,ct++,Et++)ct===dt&&(ct=0),Et===dt&&(Et=0),N[et]=Q(z[et],z[ct],z[Et]);let B=[],H,it=N.concat();for(let et=0,dt=D;et<dt;et++){let ct=P[et];H=[];for(let Et=0,_t=ct.length,jt=_t-1,Nt=Et+1;Et<_t;Et++,jt++,Nt++)jt===_t&&(jt=0),Nt===_t&&(Nt=0),H[Et]=Q(ct[Et],ct[jt],ct[Nt]);B.push(H),it=it.concat(H)}let at;if(g===0)at=Wn.triangulateShape(z,P);else{let et=[],dt=[];for(let ct=0;ct<g;ct++){let Et=ct/g,_t=p*Math.cos(Et*Math.PI/2),jt=f*Math.sin(Et*Math.PI/2)+x;for(let Nt=0,ne=z.length;Nt<ne;Nt++){let se=V(z[Nt],N[Nt],jt);Ft(se.x,se.y,-_t),Et===0&&et.push(se)}for(let Nt=0,ne=D;Nt<ne;Nt++){let se=P[Nt];H=B[Nt];let ue=[];for(let O=0,De=se.length;O<De;O++){let ee=V(se[O],H[O],jt);Ft(ee.x,ee.y,-_t),Et===0&&ue.push(ee)}Et===0&&dt.push(ue)}}at=Wn.triangulateShape(et,dt)}let j=at.length,ot=f+x;for(let et=0;et<G;et++){let dt=d?V(A[et],it[et],ot):A[et];b?(_.copy(S.normals[0]).multiplyScalar(dt.x),w.copy(S.binormals[0]).multiplyScalar(dt.y),M.copy(y[0]).add(_).add(w),Ft(M.x,M.y,M.z)):Ft(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<G;dt++){let ct=d?V(A[dt],it[dt],ot):A[dt];b?(_.copy(S.normals[et]).multiplyScalar(ct.x),w.copy(S.binormals[et]).multiplyScalar(ct.y),M.copy(y[et]).add(_).add(w),Ft(M.x,M.y,M.z)):Ft(ct.x,ct.y,u/h*et)}for(let et=g-1;et>=0;et--){let dt=et/g,ct=p*Math.cos(dt*Math.PI/2),Et=f*Math.sin(dt*Math.PI/2)+x;for(let _t=0,jt=z.length;_t<jt;_t++){let Nt=V(z[_t],N[_t],Et);Ft(Nt.x,Nt.y,u+ct)}for(let _t=0,jt=P.length;_t<jt;_t++){let Nt=P[_t];H=B[_t];for(let ne=0,se=Nt.length;ne<se;ne++){let ue=V(Nt[ne],H[ne],Et);b?Ft(ue.x,ue.y+y[h-1].y,y[h-1].x+ct):Ft(ue.x,ue.y,u+ct)}}}wt(),It();function wt(){let et=n.length/3;if(d){let dt=0,ct=G*dt;for(let Et=0;Et<j;Et++){let _t=at[Et];me(_t[2]+ct,_t[1]+ct,_t[0]+ct)}dt=h+g*2,ct=G*dt;for(let Et=0;Et<j;Et++){let _t=at[Et];me(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let dt=0;dt<j;dt++){let ct=at[dt];me(ct[2],ct[1],ct[0])}for(let dt=0;dt<j;dt++){let ct=at[dt];me(ct[0]+G*h,ct[1]+G*h,ct[2]+G*h)}}i.addGroup(et,n.length/3-et,0)}function It(){let et=n.length/3,dt=0;gt(z,dt),dt+=z.length;for(let ct=0,Et=P.length;ct<Et;ct++){let _t=P[ct];gt(_t,dt),dt+=_t.length}i.addGroup(et,n.length/3-et,1)}function gt(et,dt){let ct=et.length;for(;--ct>=0;){let Et=ct,_t=ct-1;_t<0&&(_t=et.length-1);for(let jt=0,Nt=h+g*2;jt<Nt;jt++){let ne=G*jt,se=G*(jt+1),ue=dt+Et+ne,O=dt+_t+ne,De=dt+_t+se,ee=dt+Et+se;kt(ue,O,De,ee)}}}function Ft(et,dt,ct){l.push(et),l.push(dt),l.push(ct)}function me(et,dt,ct){Kt(et),Kt(dt),Kt(ct);let Et=n.length/3,_t=v.generateTopUV(i,n,Et-3,Et-2,Et-1);Yt(_t[0]),Yt(_t[1]),Yt(_t[2])}function kt(et,dt,ct,Et){Kt(et),Kt(dt),Kt(Et),Kt(dt),Kt(ct),Kt(Et);let _t=n.length/3,jt=v.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);Yt(jt[0]),Yt(jt[1]),Yt(jt[3]),Yt(jt[1]),Yt(jt[2]),Yt(jt[3])}function Kt(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new no[n.type]().fromJSON(n)),new s(i,t.options)}},pp={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],p=t[n*3+1],f=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(d,1-f),new nt(x,1-m)]:[new nt(o,1-l),new nt(h,1-u),new nt(p,1-f),new nt(g,1-m)]}};function mp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class s extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ur=class s extends _e{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ie(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,d=new nt,p=new C,f=new C,x=new C,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=e;v++){let y=i+v*h*n,b=Math.sin(y),S=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*S,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let _=l[3*w+0]*b,M=l[3*w+1],R=l[3*w+0]*S;c.push(_,M,R)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,S=b,w=b+t.length,_=b+t.length+1,M=b+1;r.push(S,w,M),r.push(_,M,w)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ae=class s extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let y=0;y<c;y++){let b=y*u-r;f.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,b=v+c*(m+1),S=v+1+c*(m+1),w=v+1+c*m;p.push(y,b,w),p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var oi=class s extends _e{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,b=a+y*o,S=t*Math.cos(b),w=Math.sqrt(t*t-S*S),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=n+R*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(R+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],b=h[m][v],S=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(y,b,w),(m!==i-1||l<Math.PI)&&p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class s extends _e{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new C,p=new C,f=new C;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,y=(n+1)*(x-1)+g,b=(n+1)*x+g;l.push(m,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var kr=class s extends _e{constructor(t=new Rr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new nt,h=new C,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){h=t.getPointAt(y/e,h);let b=a.normals[y],S=a.binormals[y];for(let w=0;w<=n;w++){let _=w/n*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*b.x+M*S.x,l.y=R*b.y+M*S.y,l.z=R*b.z+M*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){let S=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),_=(n+1)*y+b,M=(n+1)*(y-1)+b;f.push(S,w,M),f.push(w,_,M)}}function v(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)c.x=y/e,c.y=b/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Or=class extends Ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Pt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ns(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Qh(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Qh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ii(s){let t={};for(let e=0;e<s.length;e++){let i=ns(s[e]);for(let n in i)t[n]=i[n]}return t}function Qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Zu={clone:ns,merge:ii},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ti=class extends Ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Us=class extends Ii{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var li=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ks=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function lr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function vp(s){function t(n,r){return s[n]-s[r]}let e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function tu(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)n[a++]=s[o+l]}return n}function _p(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}var Tn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gn,endingEnd:Gn}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vn:r=t,o=2*e-i;break;case fr:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vn:a=t,l=2*i-e;break;case fr:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,y=(-1-p)*g+(1.5+p)*x+.5*f,b=p*g-p*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[c+S]+y*a[l+S]+b*a[u+S];return r}},Br=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},lo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends Tn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[c+f],g=a[l+f],m=p*d+f*2,v=u[m],y=u[m+1],b=t*d+f*2,S=h[b],w=h[b+1],_=Mp(i,e,v,S,n);r[f]=$u(_,x,y,w,g)}return r}};function $u(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function yp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Mp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=$u(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=yp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yn(e,this.TimeBufferType),this.values=yn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yn(t.times,Array),values:yn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),lr(t.settings)&&(i.settings={inTangents:yn(t.settings.inTangents,Array),outTangents:yn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;lr(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;lr(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&vf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,lr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function iu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ka;var ln=class extends ci{constructor(t,e,i){super(t,e,i)}};ln.prototype.ValueTypeName="bool";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=dr;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};zr.prototype.ValueTypeName="color";var Os=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Os.prototype.ValueTypeName="number";var ho=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)le.slerpFlat(r,0,a,c-o,a,c,l);return r}},An=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};An.prototype.ValueTypeName="quaternion";An.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends ci{constructor(t,e,i){super(t,e,i)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=dr;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};Yn.prototype.ValueTypeName="vector";var Jn=class{constructor(t="",e=-1,i=[],n=ol){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Sp(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(ci.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vp(l);l=tu(l,1,h),c=tu(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Os(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,n=t.length;i!==n;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function wp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return Yn;case"color":return zr;case"quaternion":return An;case"bool":case"boolean":return ln;case"string":return cn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=wp(s.type);if(s.times===void 0){let i=[],n=[];_p(s.keys,i,n,"value"),s.times=i,s.values=n}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),lr(s.settings)&&(e.settings={inTangents:yn(s.settings.inTangents,Float32Array),outTangents:yn(s.settings.outTangents,Float32Array)}),e}var Ba={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(nu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!nu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function nu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var uo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new uo,Bs=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,fo=class extends Bs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=vs.get(a);u===void 0&&(u=[],vs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Ts("img");function l(){h(),e&&e(this);let u=vs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),Ba.remove(`image:${t}`);let d=vs.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ba.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Rn=class extends Bs{constructor(t){super(t)}load(t,e,i,n){let r=new $e,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},zs=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends zs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sc=new Dt,su=new C,ru=new C,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sn,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new C,Ua=new le,ki=new C,Vr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Na,Ua,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_n=new C,au=new nt,ou=new nt,Ze=class extends Vr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ll*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hc=class extends Gr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends zs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Zn=class extends Vr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uc=class extends Gr{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qr=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _s=-90,ys=1,Gs=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(_s,ys,t,e);n.layers=this.layers,this.add(n);let r=new Ze(_s,ys,t,e);r.layers=this.layers,this.add(r);let a=new Ze(_s,ys,t,e);a.layers=this.layers,this.add(a);let o=new Ze(_s,ys,t,e);o.layers=this.layers,this.add(o);let l=new Ze(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new Ze(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},po=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mo=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,r,a;switch(e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){le.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;le.multiplyQuaternionsFlat(t,a,t,e,t,i),le.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},zc="\\[\\]\\.:\\/",Ep=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",Tp="[^"+zc.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Rp=/(WCOD+)?/.source.replace("WCOD",Tp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Ip=new RegExp("^"+Ap+Rp+Cp+Pp+"$"),Lp=["material","materials","bones","map"],dc=class{constructor(t,e,i){let n=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Ip.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Lp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=dc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var go=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Gn,endingEnd:Gn};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=rl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Iu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ol:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===al;if(t===0)return r===-1?n:a&&(r&1)===1?e-n:n;if(i===sl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings;i?(n.endingStart=Vn,n.endingEnd=Vn):(t?n.endingStart=this.zeroSlopeAtStart?Vn:Gn:n.endingStart=fr,e?n.endingEnd=this.zeroSlopeAtEnd?Vn:Gn:n.endingEnd=fr)}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},Dp=new Float32Array(1),Xr=class extends Ci{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=n[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;f=new mo(Me.create(i,p,x),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip[n];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n[e];a===void 0&&(a={},n[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new Br(new Float32Array(2),new Float32Array(2),1,Dp),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?Jn.findByName(n,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=ol),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new go(this,a,e,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?Jn.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let n=this._bindingsByRootAndName,r=n[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Gc(s,t,e,i){let n=Fp(i);switch(e){case Pc:return s*t;case So:return s*t/n.components*n.byteLength;case Eo:return s*t/n.components*n.byteLength;case Pn:return s*t*2/n.components*n.byteLength;case To:return s*t*2/n.components*n.byteLength;case Ic:return s*t*3/n.components*n.byteLength;case hi:return s*t*4/n.components*n.byteLength;case Ao:return s*t*4/n.components*n.byteLength;case Jr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Io:return Math.max(s,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(t,8)/2;case Lo:case Do:case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case ta:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $o:case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case el:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ea:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(s){switch(s){case ei:case Tc:return{byteLength:1,components:1};case Xs:case Ac:case mi:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case Fi:case yo:case pi:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Gp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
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
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Vp,alphahash_pars_fragment:Wp,alphamap_fragment:qp,alphamap_pars_fragment:Xp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Yp,aomap_pars_fragment:Jp,batching_pars_vertex:Zp,batching_vertex:$p,begin_vertex:Qp,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:im,bumpmap_pars_fragment:nm,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:bm,colorspace_pars_fragment:vm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Sm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:km,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Hm,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Ym,map_pars_fragment:Jm,map_particle_fragment:Zm,map_particle_pars_fragment:$m,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:i0,morphnormal_vertex:n0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:x0,premultiplied_alpha_fragment:b0,project_vertex:v0,dithering_fragment:_0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:F0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:k0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:H0,background_vert:G0,background_frag:V0,backgroundCube_vert:W0,backgroundCube_frag:q0,cube_vert:X0,cube_frag:K0,depth_vert:j0,depth_frag:Y0,distance_vert:J0,distance_frag:Z0,equirect_vert:$0,equirect_frag:Q0,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ig,meshbasic_frag:ng,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:bg,shadow_frag:vg,sprite_vert:_g,sprite_frag:yg},Mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Xi={basic:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ii([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ii([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ii([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ii([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ii([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ii([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ii([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ii([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:ii([Mt.common,Mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:ii([Mt.lights,Mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Xi.physical={uniforms:ii([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ll={r:0,b:0,g:0},Mg=new Dt,Md=new Ht;Md.set(-1,0,0,0,1,0,0,0,1);function wg(s,t,e,i,n,r){let a=new Pt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=t.get(y,b)}return y}function f(v){let y=!1,b=p(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,y){let b=p(y);b&&b.isCubeTexture?(c===void 0&&(c=new Tt(new Gi(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ns(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Tt(new Ae(2,2),new Re({name:"BackgroundMaterial",uniforms:ns(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(ll,Bc(s)),e.buffers.color.setClear(ll.r,ll.g,ll.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:f,addToRenderList:x,dispose:m}}function Sg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,L,U,D,z){let V=!1,G=u(P,D,U,L);r!==G&&(r=G,c(r.object)),V=p(P,D,U,z),V&&f(P,D,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(P,L,U,D),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,L,U,D){let z=D.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let G=P.isInstancedMesh===!0?P.id:0,Q=V[G];Q===void 0&&(Q={},V[G]=Q);let N=Q[U.id];N===void 0&&(N={},Q[U.id]=N);let B=N[z];return B===void 0&&(B=d(l()),N[z]=B),B}function d(P){let L=[],U=[],D=[];for(let z=0;z<e;z++)L[z]=0,U[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,L,U,D){let z=r.attributes,V=L.attributes,G=0,Q=U.getAttributes();for(let N in Q)if(Q[N].location>=0){let H=z[N],it=V[N];if(it===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),H===void 0||H.attribute!==it||it&&H.data!==it.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function f(P,L,U,D){let z={},V=L.attributes,G=0,Q=U.getAttributes();for(let N in Q)if(Q[N].location>=0){let H=V[N];H===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(H=P.instanceColor));let it={};it.attribute=H,H&&H.data&&(it.data=H.data),z[N]=it,G++}r.attributes=z,r.attributesNum=G,r.index=D}function x(){let P=r.newAttributes;for(let L=0,U=P.length;L<U;L++)P[L]=0}function g(P){m(P,0)}function m(P,L){let U=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;U[P]=1,D[P]===0&&(s.enableVertexAttribArray(P),D[P]=1),z[P]!==L&&(s.vertexAttribDivisor(P,L),z[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let U=0,D=L.length;U<D;U++)L[U]!==P[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function y(P,L,U,D,z,V,G){G===!0?s.vertexAttribIPointer(P,L,U,z,V):s.vertexAttribPointer(P,L,U,D,z,V)}function b(P,L,U,D){x();let z=D.attributes,V=U.getAttributes(),G=L.defaultAttributeValues;for(let Q in V){let N=V[Q];if(N.location>=0){let B=z[Q];if(B===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){let H=B.normalized,it=B.itemSize,at=t.get(B);if(at===void 0)continue;let j=at.buffer,ot=at.type,wt=at.bytesPerElement,It=ot===s.INT||ot===s.UNSIGNED_INT||B.gpuType===yo;if(B.isInterleavedBufferAttribute){let gt=B.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,me=B.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let kt=0;kt<N.locationSize;kt++)m(N.location+kt,gt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let kt=0;kt<N.locationSize;kt++)g(N.location+kt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let kt=0;kt<N.locationSize;kt++)y(N.location+kt,it/N.locationSize,ot,H,Ft*wt,(me+it/N.locationSize*kt)*wt,It)}else{if(B.isInstancedBufferAttribute){for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt,B.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let gt=0;gt<N.locationSize;gt++)g(N.location+gt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let gt=0;gt<N.locationSize;gt++)y(N.location+gt,it/N.locationSize,ot,H,it*wt,it/N.locationSize*gt*wt,It)}}else if(G!==void 0){let H=G[Q];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(N.location,H);break;case 3:s.vertexAttrib3fv(N.location,H);break;case 4:s.vertexAttrib4fv(N.location,H);break;default:s.vertexAttrib1fv(N.location,H)}}}}v()}function S(){R();for(let P in i){let L=i[P];for(let U in L){let D=L[U];for(let z in D){let V=D[z];for(let G in V)h(V[G].object),delete V[G];delete D[z]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let U in L){let D=L[U];for(let z in D){let V=D[z];for(let G in V)h(V[G].object),delete V[G];delete D[z]}}delete i[P.id]}function _(P){for(let L in i){let U=i[L];for(let D in U){let z=U[D];if(z[P.id]===void 0)continue;let V=z[P.id];for(let G in V)h(V[G].object),delete V[G];delete z[P.id]}}}function M(P){for(let L in i){let U=i[L],D=P.isInstancedMesh===!0?P.id:0,z=U[D];if(z!==void 0){for(let V in z){let G=z[V];for(let Q in G)h(G[Q].object),delete G[Q];delete z[V]}delete U[D],Object.keys(U).length===0&&delete i[L]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Eg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==hi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ei&&_!==pi&&!M&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:w}}function Ag(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ai,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||f===null||f.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,y=v*4,b=m.clippingState||null;l.value=b,b=h(f,d,y,p);for(let S=0;S!==y;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,f!==!0||g===null){let m=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ra=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gi(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Se,blending:Qn});r.uniforms.tEquirect.value=e;let a=new Tt(n,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ue),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},td=256,Rg=3,Cg=20,wd=256,Sd=16,Pg=3,Ig=new C,Lg=new Pt,hl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Tt(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ig}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Lg));let g=new Gs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(td,qu(t))}_fromTexture(t,e){t.mapping===es||t.mapping===qs?this._setSize(t.image.length===0?td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ed(t,!1,!1),i=Math.log2(t)-Rg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ed(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dg(),this._integrationMaterial=Fg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Pg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ng());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function ed(s,t,e){return new ra(s,{minFilter:Di,generateMipmaps:t,type:mi,colorSpace:pr,depthBuffer:e})}function aa(s,t,e){return new Re({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Se,blending:Qn,depthTest:!1,depthWrite:!1})}function Dg(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function Fg(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function Ng(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function id(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nd(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===bo||p===vo)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new ra(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===bo||p===vo,x=p===es||p===qs;if(f||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new hl(s)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return f&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new hl(s)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===bo?d.mapping=es:p===vo&&(d.mapping=qs),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function kg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&cr("WebGLRenderer: "+i+" extension not supported."),n}}}function Og(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?vr:br,b=new y(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let _=x.array;m=x.version;for(let M=0,R=0;M<v;M+=3){let A=_[M+0],P=_[M+1],L=_[M+2];S[R++]=A,S[R++]=P,S[R++]=P,S[R++]=L,S[R++]=L,S[R++]=A}}else{m=g.version;for(let _=0,M=0;_<v;_+=3){let R=_+0,A=_+1,P=_+2;S[M++]=R,S[M++]=A,S[M++]=A,S[M++]=P,S[M++]=P,S[M++]=R}}b.version=m;let w=r.get(f);w&&t.remove(w),r.set(f,b)}function d(f){let x=r.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let x=n[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Bg(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hg(s,t,e){let i=new WeakMap,n=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*S*4*u),_=new gr(w,b,S,u);_.type=pi,_.needsUpdate=!0;let M=y*4;for(let A=0;A<u;A++){let P=g[A],L=m[A],U=v[A],D=b*S*4*A;for(let z=0;z<P.count;z++){let V=z*M;p===!0&&(n.fromBufferAttribute(P,z),w[D+V+0]=n.x,w[D+V+1]=n.y,w[D+V+2]=n.z,w[D+V+3]=0),f===!0&&(n.fromBufferAttribute(L,z),w[D+V+4]=n.x,w[D+V+5]=n.y,w[D+V+6]=n.z,w[D+V+7]=0),x===!0&&(n.fromBufferAttribute(U,z),w[D+V+8]=n.x,w[D+V+9]=n.y,w[D+V+10]=n.z,w[D+V+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new nt(b,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Gg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Vg={[bc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function Wg(s,t,e,i,n,r){let a=new si(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Tt(h,u),p=new Zn(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,v=null,y=[],b=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let _=0;_<y.length;_++){let M=y[_];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let w=a.width,_=a.height;y.length>0&&o===null&&(o=new si(w,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new si(w,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new on(w,_),r===!0&&(c.format=hn,c.type=is)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(w,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===Wi&&y.length===0)return!1;if(v=w,w!==null){let _=w.width,M=w.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Wi,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=m,g=!0;let _=a,M=o;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(S,M,_,w),A.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},oe.getTransfer(f)===fe&&(u.defines.SRGB_TRANSFER="");let R=Vg[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ed=new $e,Td=new on(1,1),Ad=new Mr(1),Rd=new gr,Cd=new Za,Pd=new yr,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function Ys(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=sd[n];if(r===void 0&&(r=new Float32Array(n),sd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function dl(s,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Yg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;ld.set(i),s.uniformMatrix2fv(this.addr,!1,ld),ze(e,i)}}function Jg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;od.set(i),s.uniformMatrix3fv(this.addr,!1,od),ze(e,i)}}function Zg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;ad.set(i),s.uniformMatrix4fv(this.addr,!1,ad),ze(e,i)}}function $g(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function ix(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function fl(s){return s.version===0&&(s.compareFunction=Fc,s.needsUpdate=!0),s}function ax(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=fl(Td):r=Ed,e.setTexture2D(t||r,n)}function ox(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Cd,n)}function lx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fl(Ad):r=Pd,e.setTextureCube(t||r,n)}function cx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Rd,n)}function hx(s){switch(s){case 5126:return qg;case 35664:return Xg;case 35665:return Kg;case 35666:return jg;case 35674:return Yg;case 35675:return Jg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Qg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return ix;case 36294:return nx;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(s,t){s.uniform1fv(this.addr,t)}function dx(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function fx(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function px(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function mx(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gx(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xx(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bx(s,t){s.uniform1iv(this.addr,t)}function vx(s,t){s.uniform2iv(this.addr,t)}function _x(s,t){s.uniform3iv(this.addr,t)}function yx(s,t){s.uniform4iv(this.addr,t)}function Mx(s,t){s.uniform1uiv(this.addr,t)}function wx(s,t){s.uniform2uiv(this.addr,t)}function Sx(s,t){s.uniform3uiv(this.addr,t)}function Ex(s,t){s.uniform4uiv(this.addr,t)}function Tx(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=fl(Td):a=Ed;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Ax(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Cd,r[a])}function Rx(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=fl(Ad):a=Pd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Cx(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function Px(s){switch(s){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return bx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return wx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function cd(s,t){s.seq.push(t),s.map[t.id]=t}function Ix(s,t,e){let i=s.name,n=i.length;for(Vc.lastIndex=0;;){let r=Vc.exec(i),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){cd(e,c===void 0?new qc(o,s,t):new Xc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Kc(o),cd(e,u)),e=u}}}var js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ix(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function hd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Lx=37297,Dx=0;function Fx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ud=new Ht;function Nx(s){oe._getMatrix(ud,oe.workingColorSpace,s);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case mr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fx(s.getShaderSource(t),o)}else return r}function Ux(s,t){let e=Nx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kx={[bc]:"Linear",[vc]:"Reinhard",[_c]:"Cineon",[yc]:"ACESFilmic",[wc]:"AgX",[Sc]:"Neutral",[Mc]:"Custom"};function Ox(s,t){let e=kx[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new C;function Bx(){oe.getLuminanceCoefficients(cl);let s=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function Hx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function sa(s){return s!==""}function fd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(s){return s.replace(Vx,Wx)}function Wx(s,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(s){return s.replace(qx,Xx)}function Xx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function gd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Kx={[$n]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function jx(s){return Kx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yx={[qs]:"ENVMAP_MODE_REFRACTION"};function Jx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[jr]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function $x(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Zx[s.combine]||"ENVMAP_BLENDING_NONE"}function Qx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jx(e),u=$x(e),d=zx(e),p=Hx(r),f=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sa).join(`
`),g.length>0&&(g+=`
`)):(x=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),g=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=jc(a),a=fd(a,e),a=pd(a,e),o=jc(o),o=fd(o,e),o=pd(o,e),a=md(a),o=md(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,b=hd(n,n.VERTEX_SHADER,v),S=hd(n,n.FRAGMENT_SHADER,y);n.attachShader(f,b),n.attachShader(f,S),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(A){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(f)||"",L=n.getShaderInfoLog(b)||"",U=n.getShaderInfoLog(S)||"",D=P.trim(),z=L.trim(),V=U.trim(),G=!0,Q=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,b,S);else{let N=dd(n,b,"vertex"),B=dd(n,S,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+N+`
`+B)}else D!==""?zt("WebGLProgram: Program Info Log:",D):(z===""||V==="")&&(Q=!1);Q&&(A.diagnostics={runnable:G,programLog:D,vertexShader:{log:z,prefix:x},fragmentShader:{log:V,prefix:g}})}n.deleteShader(b),n.deleteShader(S),_=new js(n,f),M=Gx(n,f)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(f,Lx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=S,this}var tb=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jc(t),e.set(t,i)),i}},Jc=class{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}};function eb(s){return s===Pn||s===ta||s===ea}function ib(s,t,e,i,n,r){let a=new xr,o=new Yc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,M,R,A,P,L){let U=A.fog,D=P.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||z,V),Q=d[_.type],N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=B!==void 0?B.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let at,j,ot,wt;if(Q){let yt=Xi[Q];at=yt.vertexShader,j=yt.fragmentShader}else{at=_.vertexShader,j=_.fragmentShader;let yt=o.getVertexShaderStage(_),ge=o.getFragmentShaderStage(_);o.update(_,yt,ge),ot=yt.id,wt=ge.id}let It=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ft=P.isInstancedMesh===!0,me=P.isBatchedMesh===!0,kt=!!_.map,Kt=!!_.matcap,Yt=!!G,et=Yt&&G.isPMREMTexture===!0,dt=!!_.aoMap,ct=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,jt=!!_.displacementMap,Nt=!!_.emissiveMap,ne=!!_.metalnessMap,se=!!_.roughnessMap,ue=_.anisotropy>0,O=_.clearcoat>0,De=_.diffuseRoughness>0,ee=_.dispersion>0,be=_.retroreflectivity>0,xt=_.iridescence>0,Ce=_.sheen>0,Bt=_.transmission>0,Vt=ue&&!!_.anisotropyMap,I=O&&!!_.clearcoatMap,E=O&&!!_.clearcoatNormalMap,q=O&&!!_.clearcoatRoughnessMap,st=De&&!!_.diffuseRoughnessMap,tt=xt&&!!_.iridescenceMap,ht=xt&&!!_.iridescenceThicknessMap,bt=Ce&&!!_.sheenColorMap,J=Ce&&!!_.sheenRoughnessMap,Z=!!_.specularMap,ft=!!_.specularColorMap,F=!!_.specularIntensityMap,$=Bt&&!!_.transmissionMap,Y=Bt&&!!_.thicknessMap,pt=!!_.gradientMap,lt=!!_.alphaMap,ut=_.alphaTest>0,Ut=!!_.alphaHash,Zt=!!_.extensions,rt=Wi;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Ot=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Jt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:j,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:me,batchingColor:me&&P._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&P.instanceColor!==null,instancingMorph:Ft&&P.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Kt,envMap:Yt,envMapMode:Yt&&G.mapping,envMapPMREM:et,envMapMaxLod:et?Ot.length-1:null,envMapSize:et?Ot[0].width:null,aoMap:dt,lightMap:ct,bumpMap:Et,normalMap:_t,displacementMap:jt,emissiveMap:Nt,normalMapObjectSpace:_t&&_.normalMapType===Du,normalMapTangentSpace:_t&&_.normalMapType===Ks,packedNormalMap:_t&&_.normalMapType===Ks&&eb(_.normalMap.format),metalnessMap:ne,roughnessMap:se,anisotropy:ue,anisotropyMap:Vt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:De,diffuseRoughnessMap:st,dispersion:ee,retroreflection:be,iridescence:xt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:Ce,sheenColorMap:bt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ft,specularIntensityMap:F,transmission:Bt,transmissionMap:$,thicknessMap:Y,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Cn&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:Ut,combine:_.combine,mapUv:kt&&p(_.map.channel),aoMapUv:dt&&p(_.aoMap.channel),lightMapUv:ct&&p(_.lightMap.channel),bumpMapUv:Et&&p(_.bumpMap.channel),normalMapUv:_t&&p(_.normalMap.channel),displacementMapUv:jt&&p(_.displacementMap.channel),emissiveMapUv:Nt&&p(_.emissiveMap.channel),metalnessMapUv:ne&&p(_.metalnessMap.channel),roughnessMapUv:se&&p(_.roughnessMap.channel),anisotropyMapUv:Vt&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:ft&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:$&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_t||ue),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(kt||lt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xe,flipSided:_.side===Se,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(M,_),m(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=d[_.type],R;if(M){let A=Xi[M];R=Zu.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Qx(s,M,_,n),c.push(R),h.set(M,R)),R}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function nb(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function sb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,g,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function l(d,p,f,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(d,p,f,x,g,m);f.transmission>0?i.push(y):f.transparent===!0?n.push(y):e.push(y)}function c(d,p,f,x,g,m){let v=o(d,p,f,x,g,m);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||sb),i.length>1&&i.sort(p||xd),n.length>1&&n.sort(p||xd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function rb(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new bd,s.set(i,[a])):n>=r.length?(a=new bd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ab(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Pt};break;case"SpotLight":e={position:new C,direction:new C,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function ob(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var lb=0;function cb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function hb(s){let t=new ab,e=ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new Dt,a=new Dt;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,v=0,y=0,b=0,S=0,w=0,_=0,M=0,R=0,A=0;c.sort(cb);for(let L=0,U=c.length;L<U;L++){let D=c[L],z=D.color,V=D.intensity,G=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Pn?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],V);A++}else if(D.isSunLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,H=e.get(D);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[f]=H,i.sunShadowMap[f]=Q;let it=B.getViewportCount();for(let at=0;at<it;at++)i.sunShadowMatrix[x+at]=B.getMatrix(at),i.sunShadowCascade[x+at]=B._cascadeData[at];x+=it,f++}i.sun[p]=N,p++}else if(D.isDirectionalLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,H=e.get(D);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=D.shadow.matrix,S++}i.directional[g]=N,g++}else if(D.isSpotLight){let N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(z).multiplyScalar(V),N.distance=G,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[v]=N;let B=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,B.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=B.matrix,D.castShadow){let H=e.get(D);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Q,_++}v++}else if(D.isRectAreaLight){let N=t.get(D);N.color.copy(z).multiplyScalar(V),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=N,y++}else if(D.isPointLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let B=D.shadow,H=e.get(D);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=N,m++}else if(D.isHemisphereLight){let N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(V),N.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[b]=N,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==y||P.hemiLength!==b||P.numSunShadows!==f||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=v,P.rectAreaLength=y,P.hemiLength=b,P.numSunShadows=f,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=A,i.version=lb++)}function l(c,h){let u=0,d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(b.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function vd(s){let t=new hb(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ub(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new vd(s),t.set(n,[o])):r>=a.length?(o=new vd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`,pb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],mb=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],_d=new Dt,na=new C,Wc=new C;function gb(s,t,e){let i=new Sn,n=new nt,r=new nt,a=new ce,o=new ks,l=new ao,c={},h=e.maxTextureSize,u={[Vi]:Se,[Se]:Vi,[xe]:xe},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:db,fragmentShader:fb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new _e;f.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$n;let m=this.type;this.render=function(w,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===hu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$n);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=w.length;D<z;D++){let V=w[D],G=V.shadow;if(G===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Q=G.getFrameExtents();n.multiply(Q),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,G.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=N,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Vs){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new si(n.x,n.y,{format:Pn,type:mi,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new on(n.x,n.y,pi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=an,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe}else V.isPointLight?(G.map=new ra(n.x),G.map.depthTexture=new Mr(n.x,Fi)):(G.map=new si(n.x,n.y),G.map.depthTexture=new on(n.x,n.y,Fi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=an,this.type===$n?(G.map.depthTexture.compareFunction=N?Dc:Lc,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let B=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,M);let H=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let it=0;it<B;it++){let at=G.getCamera(it);if(V.isPointLight){let j=G.camera,ot=G.matrix,wt=V.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),na.setFromMatrixPosition(V.matrixWorld),j.position.copy(na),Wc.copy(j.position),Wc.add(pb[it]),j.up.copy(mb[it]),j.lookAt(Wc),j.updateMatrixWorld(),ot.makeTranslation(-na.x,-na.y,-na.z),_d.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_d,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,it),s.clear();else{it===0&&(s.setRenderTarget(G.map),s.clear());let j=G.getViewport(it);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(a)}i=G.getFrustum(it),b(_,M,at,V,H,this.type)}G.isPointLightShadow!==!0&&this.type===Vs&&v(G,M),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,P)};function v(w,_){let M=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new si(n.x,n.y,{format:Pn,type:mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,M,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,M,p,x,null)}function y(w,_,M,R){let A=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=A.uuid,U=_.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let z=D[U];z===void 0&&(z=A.clone(),D[U]=z,_.addEventListener("dispose",S)),A=z}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Vs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=M}return A}function b(w,_,M,R,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Vs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=t.update(w),z=w.material;if(Array.isArray(z)){let V=D.groups;for(let G=0,Q=V.length;G<Q;G++){let N=V[G],B=z[N.materialIndex];if(B&&B.visible){let H=y(w,B,R,P);w.onBeforeShadow(s,w,_,M,D,H,N),s.renderBufferDirect(M,null,D,H,w,N),w.onAfterShadow(s,w,_,M,D,H,N)}}}else if(z.visible){let V=y(w,z,R,P);w.onBeforeShadow(s,w,_,M,D,V,null),s.renderBufferDirect(M,null,D,V,w,null),w.onAfterShadow(s,w,_,M,D,V,null)}}let U=w.children;for(let D=0,z=U.length;D<z;D++)b(U[D],_,M,R,A,P)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let R=c[M],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function xb(s,t){function e(){let F=!1,$=new ce,Y=null,pt=new ce(0,0,0,0);return{setMask:function(lt){Y!==lt&&!F&&(s.colorMask(lt,lt,lt,lt),Y=lt)},setLocked:function(lt){F=lt},setClear:function(lt,ut,Ut,Zt,rt){rt===!0&&(lt*=Zt,ut*=Zt,Ut*=Zt),$.set(lt,ut,Ut,Zt),pt.equals($)===!1&&(s.clearColor(lt,ut,Ut,Zt),pt.copy($))},reset:function(){F=!1,Y=null,pt.set(-1,0,0,0)}}}function i(){let F=!1,$=!1,Y=null,pt=null,lt=null;return{setReversed:function(ut){if($!==ut){let Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=ut;let Zt=lt;lt=null,this.setClear(Zt)}},getReversed:function(){return $},setTest:function(ut){ut?gt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!F&&(s.depthMask(ut),Y=ut)},setFunc:function(ut){if($&&(ut=Wu[ut]),pt!==ut){switch(ut){case za:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){F=ut},setClear:function(ut){lt!==ut&&(lt=ut,$&&(ut=1-ut),s.clearDepth(ut))},reset:function(){F=!1,Y=null,pt=null,lt=null,$=!1}}}function n(){let F=!1,$=null,Y=null,pt=null,lt=null,ut=null,Ut=null,Zt=null,rt=null;return{setTest:function(Ot){F||(Ot?gt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Ot){$!==Ot&&!F&&(s.stencilMask(Ot),$=Ot)},setFunc:function(Ot,Jt,yt){(Y!==Ot||pt!==Jt||lt!==yt)&&(s.stencilFunc(Ot,Jt,yt),Y=Ot,pt=Jt,lt=yt)},setOp:function(Ot,Jt,yt){(ut!==Ot||Ut!==Jt||Zt!==yt)&&(s.stencilOp(Ot,Jt,yt),ut=Ot,Ut=Jt,Zt=yt)},setLocked:function(Ot){F=Ot},setClear:function(Ot){rt!==Ot&&(s.clearStencil(Ot),rt=Ot)},reset:function(){F=!1,$=null,Y=null,pt=null,lt=null,ut=null,Ut=null,Zt=null,rt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,y=null,b=null,S=null,w=null,_=null,M=new Pt(0,0,0),R=0,A=!1,P=null,L=null,U=null,D=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=Q>=2);let B=null,H={},it=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),j=new ce().fromArray(it),ot=new ce().fromArray(at);function wt(F,$,Y,pt){let lt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(F,ut),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<Y;Ut++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D($+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ut}let It={};It[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(ws),Et(!1),_t(pc),gt(s.CULL_FACE),dt(Qn);function gt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Ft(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function me(F,$){return d[F]!==$?(s.bindFramebuffer(F,$),d[F]=$,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=$),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=$),!0):!1}function kt(F,$){let Y=f,pt=!1;if(F){Y=p.get($),Y===void 0&&(Y=[],p.set($,Y));let lt=F.textures;if(Y.length!==lt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ut=lt.length;ut<Ut;ut++)Y[ut]=s.COLOR_ATTACHMENT0+ut;Y.length=lt.length,pt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,pt=!0);pt&&s.drawBuffers(Y)}function Kt(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let Yt={[ts]:s.FUNC_ADD,[uu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};Yt[fu]=s.MIN,Yt[pu]=s.MAX;let et={[mu]:s.ZERO,[Kr]:s.ONE,[gu]:s.SRC_COLOR,[xc]:s.SRC_ALPHA,[Mu]:s.SRC_ALPHA_SATURATE,[_u]:s.DST_COLOR,[bu]:s.DST_ALPHA,[xu]:s.ONE_MINUS_SRC_COLOR,[Ws]:s.ONE_MINUS_SRC_ALPHA,[yu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[wu]:s.CONSTANT_COLOR,[Su]:s.ONE_MINUS_CONSTANT_COLOR,[Eu]:s.CONSTANT_ALPHA,[Tu]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(F,$,Y,pt,lt,ut,Ut,Zt,rt,Ot){if(F===Qn){g===!0&&(Ft(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),F!==xo){if(F!==m||Ot!==A){if((v!==ts||S!==ts)&&(s.blendEquation(s.FUNC_ADD),v=ts,S=ts),Ot)switch(F){case Cn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Li:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}y=null,b=null,w=null,_=null,M.set(0,0,0),R=0,m=F,A=Ot}return}lt=lt||$,ut=ut||Y,Ut=Ut||pt,($!==v||lt!==S)&&(s.blendEquationSeparate(Yt[$],Yt[lt]),v=$,S=lt),(Y!==y||pt!==b||ut!==w||Ut!==_)&&(s.blendFuncSeparate(et[Y],et[pt],et[ut],et[Ut]),y=Y,b=pt,w=ut,_=Ut),(Zt.equals(M)===!1||rt!==R)&&(s.blendColor(Zt.r,Zt.g,Zt.b,rt),M.copy(Zt),R=rt),m=F,A=!1}function ct(F,$){F.side===xe?Ft(s.CULL_FACE):gt(s.CULL_FACE);let Y=F.side===Se;$&&(Y=!Y),Et(Y),F.blending===Cn&&F.transparent===!1?dt(Qn):dt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pt=F.stencilWrite;o.setTest(pt),pt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(F){P!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),P=F)}function _t(F){F!==lu?(gt(s.CULL_FACE),F!==L&&(F===pc?s.cullFace(s.BACK):F===cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),L=F}function jt(F){F!==U&&(G&&s.lineWidth(F),U=F)}function Nt(F,$,Y){F?(gt(s.POLYGON_OFFSET_FILL),(D!==$||z!==Y)&&(D=$,z=Y,a.getReversed()&&($=-$,Y=-Y),s.polygonOffset($,Y))):Ft(s.POLYGON_OFFSET_FILL)}function ne(F){F?gt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function se(F){F===void 0&&(F=s.TEXTURE0+V-1),B!==F&&(s.activeTexture(F),B=F)}function ue(F,$,Y){Y===void 0&&(B===null?Y=s.TEXTURE0+V-1:Y=B);let pt=H[Y];pt===void 0&&(pt={type:void 0,texture:void 0},H[Y]=pt),(pt.type!==F||pt.texture!==$)&&(B!==Y&&(s.activeTexture(Y),B=Y),s.bindTexture(F,$||It[F]),pt.type=F,pt.texture=$)}function O(){let F=H[B];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function be(){try{s.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function xt(){try{s.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ce(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Vt(){try{s.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function I(){try{s.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function q(){try{s.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function st(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function tt(F,$){u[F]!==$&&(s.pixelStorei(F,$),u[F]=$)}function ht(F){j.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function bt(F){ot.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ot.copy(F))}function J(F,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let pt=Y.get(F);pt===void 0&&(pt=s.getUniformBlockIndex($,F.name),s.uniformBlockBinding($,pt,pt),Y.set(F,pt))}function Z(F,$,Y){let lt=c.get($).get(F);l[lt]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,lt,Y),l[lt]=Y)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,H={},d={},l={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,y=null,b=null,S=null,w=null,_=null,M=new Pt(0,0,0),R=0,A=!1,P=null,L=null,U=null,D=null,z=null,j.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ft,bindFramebuffer:me,drawBuffers:kt,useProgram:Kt,setBlending:dt,setMaterial:ct,setFlipSided:Et,setCullFace:_t,setLineWidth:jt,setPolygonOffset:Nt,setScissorTest:ne,activeTexture:se,bindTexture:ue,unbindTexture:O,compressedTexImage2D:De,compressedTexImage3D:ee,texImage2D:E,texImage3D:q,pixelStorei:tt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Vt,texStorage3D:I,texSubImage2D:be,texSubImage3D:xt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Bt,scissor:ht,viewport:bt,reset:ft}}function bb(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(I=>f.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return g?new OffscreenCanvas(I,E):Ts("canvas")}function v(I,E,q){let st=1,tt=Vt(I);if((tt.width>q||tt.height>q)&&(st=q/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(st*tt.width),bt=Math.floor(st*tt.height);d===void 0&&(d=m(ht,bt));let J=E?m(ht,bt):d;return J.width=ht,J.height=bt,J.getContext("2d").drawImage(I,0,0,ht,bt),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+bt+")."),J}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function y(I){return I.generateMipmaps}function b(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,E,q,st,tt,ht=!1){if(I!==null){if(s[I]!==void 0)return s[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let bt;st&&(bt=t.get("EXT_texture_norm16"),bt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===s.RED&&(q===s.FLOAT&&(J=s.R32F),q===s.HALF_FLOAT&&(J=s.R16F),q===s.UNSIGNED_BYTE&&(J=s.R8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.R16_EXT),q===s.SHORT&&bt&&(J=bt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.R8UI),q===s.UNSIGNED_SHORT&&(J=s.R16UI),q===s.UNSIGNED_INT&&(J=s.R32UI),q===s.BYTE&&(J=s.R8I),q===s.SHORT&&(J=s.R16I),q===s.INT&&(J=s.R32I)),E===s.RG&&(q===s.FLOAT&&(J=s.RG32F),q===s.HALF_FLOAT&&(J=s.RG16F),q===s.UNSIGNED_BYTE&&(J=s.RG8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.RG16_EXT),q===s.SHORT&&bt&&(J=bt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RG8UI),q===s.UNSIGNED_SHORT&&(J=s.RG16UI),q===s.UNSIGNED_INT&&(J=s.RG32UI),q===s.BYTE&&(J=s.RG8I),q===s.SHORT&&(J=s.RG16I),q===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGB8UI),q===s.UNSIGNED_SHORT&&(J=s.RGB16UI),q===s.UNSIGNED_INT&&(J=s.RGB32UI),q===s.BYTE&&(J=s.RGB8I),q===s.SHORT&&(J=s.RGB16I),q===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),q===s.UNSIGNED_INT&&(J=s.RGBA32UI),q===s.BYTE&&(J=s.RGBA8I),q===s.SHORT&&(J=s.RGBA16I),q===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(q===s.UNSIGNED_SHORT&&bt&&(J=bt.RGB16_EXT),q===s.SHORT&&bt&&(J=bt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let Z=ht?mr:oe.getTransfer(tt);q===s.FLOAT&&(J=s.RGBA32F),q===s.HALF_FLOAT&&(J=s.RGBA16F),q===s.UNSIGNED_BYTE&&(J=Z===fe?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&bt&&(J=bt.RGBA16_EXT),q===s.SHORT&&bt&&(J=bt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(I,E){let q;return I?E===null||E===Fi||E===is?q=s.DEPTH24_STENCIL8:E===pi?q=s.DEPTH32F_STENCIL8:E===Xs&&(q=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===is?q=s.DEPTH_COMPONENT24:E===pi?q=s.DEPTH_COMPONENT32F:E===Xs&&(q=s.DEPTH_COMPONENT16),q}function M(I,E){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==qe&&I.minFilter!==Ue?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);i.get(I).__ref=E,f.add(E),x.register(I,E,E)}function A(I){let E=i.get(I).__ref;E!==void 0&&(f.delete(E),x.unregister(E))}function P(I){U(I.target)}function L(I){D(I.target)}function U(I){I.removeEventListener("dispose",P),A(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",L),A(I),Q(I)}function z(){for(let I of f){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):U(E))}f.clear(),u.clear()}function V(I){let E=i.get(I);if(E.__webglInit===void 0)return;let q=I.source,st=p.get(q);if(st){let tt=st[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(I),Object.keys(st).length===0&&p.delete(q)}i.remove(I)}function G(I){let E=i.get(I);s.deleteTexture(E.__webglTexture);let q=I.source,st=p.get(q);delete st[E.__cacheKey],a.memory.textures--}function Q(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&U(q),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ht=0;ht<E.__webglFramebuffer[tt].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[tt][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=I.textures;for(let tt=0,ht=st.length;tt<ht;tt++){let bt=i.get(st[tt]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(I)}let N=0;function B(){N=0}function H(){return N}function it(I){N=I}function at(){let I=N;return I>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),N+=1,I}function j(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ot(I,E){let q=i.get(I);if(I.isVideoTexture&&Ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let st=I.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(q,I,E);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function wt(I,E){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ct(q,I,E);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function It(I,E){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ct(q,I,E);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function gt(I,E){let q=i.get(I);if(I.version>0&&q.__version!==I.version){Et(q,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}let Ft={[Ri]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Ss]:s.MIRRORED_REPEAT},me={[qe]:s.NEAREST,[Pu]:s.NEAREST_MIPMAP_NEAREST,[Yr]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[_o]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},kt={[Nu]:s.NEVER,[Fc]:s.ALWAYS,[Uu]:s.LESS,[Lc]:s.LEQUAL,[ku]:s.EQUAL,[Dc]:s.GEQUAL,[Ou]:s.GREATER,[Bu]:s.NOTEQUAL};function Kt(I,E){if(E.type===pi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ue||E.magFilter===_o||E.magFilter===Yr||E.magFilter===Di||E.minFilter===Ue||E.minFilter===_o||E.minFilter===Yr||E.minFilter===Di)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ft[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ft[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ft[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,me[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,me[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Yr&&E.minFilter!==Di||E.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Yt(I,E){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),R(E));let st=E.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ht=j(E);if(ht!==I.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),tt[ht].usedTimes++;let bt=tt[I.__cacheKey];bt!==void 0&&(tt[I.__cacheKey].usedTimes--,bt.usedTimes===0&&G(E)),I.__cacheKey=ht,I.__webglTexture=tt[ht].texture}return q}function et(I,E,q){return Math.floor(Math.floor(I/q)/E)}function dt(I,E,q,st){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,q,st,E.data);else{ht.sort((F,$)=>F.start-$.start);let bt=0;for(let F=1;F<ht.length;F++){let $=ht[bt],Y=ht[F],pt=$.start+$.count,lt=et(Y.start,E.width,4),ut=et($.start,E.width,4);Y.start<=pt+1&&lt===ut&&et(Y.start+Y.count-1,E.width,4)===lt?$.count=Math.max($.count,Y.start+Y.count-$.start):(++bt,ht[bt]=Y)}ht.length=bt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,$=ht.length;F<$;F++){let Y=ht[F],pt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),ut=pt%E.width,Ut=Math.floor(pt/E.width),Zt=lt,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,ut,Ut,Zt,rt,q,st,E.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ct(I,E,q){let st=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=s.TEXTURE_3D);let tt=Yt(I,E),ht=E.source;e.bindTexture(st,I.__webglTexture,s.TEXTURE0+q);let bt=i.get(ht);if(ht.version!==bt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),Ot=E.colorSpace===un?null:oe.getPrimaries(E.colorSpace),Jt=E.colorSpace===un||rt===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=v(E.image,!1,n.maxTextureSize);Z=Bt(E,Z);let ft=r.convert(E.format,E.colorSpace),F=r.convert(E.type),$=w(E.internalFormat,ft,F,E.normalized,E.colorSpace,E.isVideoTexture);Kt(st,E);let Y,pt=E.mipmaps,lt=E.isVideoTexture!==!0,ut=bt.__version===void 0||tt===!0,Ut=ht.dataReady,Zt=M(E,Z);if(E.isDepthTexture)$=_(E.format===hn,E.type),ut&&(lt?e.texStorage2D(s.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,ft,F,null));else if(E.isDataTexture)if(pt.length>0){lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,$,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],lt?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,F,Y.data):e.texImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,ft,F,Y.data);E.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(s.TEXTURE_2D,Zt,$,Z.width,Z.height),Ut&&dt(E,Z,ft,F)):e.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,ft,F,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,pt[0].width,pt[0].height,Z.depth);for(let rt=0,Ot=pt.length;rt<Ot;rt++)if(Y=pt[rt],E.format!==hi)if(ft!==null)if(lt){if(Ut)if(E.layerUpdates.size>0){let Jt=Gc(Y.width,Y.height,E.format,E.type);for(let yt of E.layerUpdates){let ge=Y.data.subarray(yt*Jt/Y.data.BYTES_PER_ELEMENT,(yt+1)*Jt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,yt,Y.width,Y.height,1,ft,ge)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Z.depth,ft,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,$,Y.width,Y.height,Z.depth,0,Y.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Z.depth,ft,F,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,$,Y.width,Y.height,Z.depth,0,ft,F,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Zt,$,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],E.format!==hi?ft!==null?lt?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,Y.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,F,Y.data):e.texImage2D(s.TEXTURE_2D,rt,$,Y.width,Y.height,0,ft,F,Y.data)}else if(E.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,Z.width,Z.height,Z.depth),Ut)if(E.layerUpdates.size>0){let rt=Gc(Z.width,Z.height,E.format,E.type);for(let Ot of E.layerUpdates){let Jt=Z.data.subarray(Ot*rt/Z.data.BYTES_PER_ELEMENT,(Ot+1)*rt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ot,Z.width,Z.height,1,ft,F,Jt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ft,F,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,ft,F,Z.data);else if(E.isData3DTexture)lt?(ut&&e.texStorage3D(s.TEXTURE_3D,Zt,$,Z.width,Z.height,Z.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ft,F,Z.data)):e.texImage3D(s.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,ft,F,Z.data);else if(E.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(s.TEXTURE_2D,Zt,$,Z.width,Z.height);else{let rt=Z.width,Ot=Z.height;for(let Jt=0;Jt<Zt;Jt++)e.texImage2D(s.TEXTURE_2D,Jt,$,rt,Ot,0,ft,F,null),rt>>=1,Ot>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Z.parentNode!==rt){rt.appendChild(Z),u.add(E),rt.onpaint=Ot=>{let Jt=Ot.changedElements;for(let yt of u)Jt.includes(yt.image)&&(yt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Jt=s.RGBA,yt=s.RGBA,ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Jt,yt,ge,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ut){let rt=Vt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,$,rt.width,rt.height)}for(let rt=0,Ot=pt.length;rt<Ot;rt++)Y=pt[rt],lt?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ft,F,Y):e.texImage2D(s.TEXTURE_2D,rt,$,ft,F,Y);E.generateMipmaps=!1}else if(lt){if(ut){let rt=Vt(Z);e.texStorage2D(s.TEXTURE_2D,Zt,$,rt.width,rt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,F,Z)}else e.texImage2D(s.TEXTURE_2D,0,$,ft,F,Z);y(E)&&E.mipmapsAutoUpdate===!0&&b(st),bt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Et(I,E,q){if(E.image.length!==6)return;let st=Yt(I,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+q);let ht=i.get(tt);if(tt.version!==ht.__version||st===!0){e.activeTexture(s.TEXTURE0+q);let bt=oe.getPrimaries(oe.workingColorSpace),J=E.colorSpace===un?null:oe.getPrimaries(E.colorSpace),Z=E.colorSpace===un||bt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,$=[];for(let yt=0;yt<6;yt++)!ft&&!F?$[yt]=v(E.image[yt],!0,n.maxCubemapSize):$[yt]=F?E.image[yt].image:E.image[yt],$[yt]=Bt(E,$[yt]);let Y=$[0],pt=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),ut=w(E.internalFormat,pt,lt,E.normalized,E.colorSpace),Ut=E.isVideoTexture!==!0,Zt=ht.__version===void 0||st===!0,rt=tt.dataReady,Ot=M(E,Y);Kt(s.TEXTURE_CUBE_MAP,E);let Jt;if(E.isDepthTexture){if(ut=_(E.format===hn,E.type),Zt)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,Y.width,Y.height,0,pt,lt,null)}else if(ft){Ut&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ut,Y.width,Y.height);for(let yt=0;yt<6;yt++){Jt=$[yt].mipmaps;for(let ge=0;ge<Jt.length;ge++){let Ge=Jt[ge];E.format!==hi?pt!==null?Ut?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge,0,0,Ge.width,Ge.height,pt,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge,ut,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge,0,0,Ge.width,Ge.height,pt,lt,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge,ut,Ge.width,Ge.height,0,pt,lt,Ge.data)}}}else{if(Jt=E.mipmaps,Ut&&Zt){Jt.length>0&&Ot++;let yt=Vt($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ut,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(F){Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$[yt].width,$[yt].height,pt,lt,$[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,$[yt].width,$[yt].height,0,pt,lt,$[yt].data);for(let ge=0;ge<Jt.length;ge++){let pn=Jt[ge].image[yt].image;Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge+1,0,0,pn.width,pn.height,pt,lt,pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge+1,ut,pn.width,pn.height,0,pt,lt,pn.data)}}else{Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,pt,lt,$[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,pt,lt,$[yt]);for(let ge=0;ge<Jt.length;ge++){let Ge=Jt[ge];Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge+1,0,0,pt,lt,Ge.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ge+1,ut,pt,lt,Ge.image[yt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ht.__version=tt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function _t(I,E,q,st,tt,ht){let bt=r.convert(q.format,q.colorSpace),J=r.convert(q.type),Z=w(q.internalFormat,bt,J,q.normalized,q.colorSpace),ft=i.get(E),F=i.get(q);if(F.__renderTarget=E,!ft.__hasExternalTextures){let $=Math.max(1,E.width>>ht),Y=Math.max(1,E.height>>ht);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,Z,$,Y,E.depth,0,bt,J,null):e.texImage2D(tt,ht,Z,$,Y,0,bt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,tt,F.__webglTexture,0,be(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,tt,F.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(I,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let st=E.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ht=_(E.stencilBuffer,tt),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(E),ht,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(E),ht,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ht,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,I)}else{let st=E.textures;for(let tt=0;tt<st.length;tt++){let ht=st[tt],bt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),Z=w(ht.internalFormat,bt,J,ht.normalized,ht.colorSpace);xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(E),Z,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(E),Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(I,E,q){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ht=st?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),st?gt(E.depthTexture,0):ot(E.depthTexture,0);let bt=tt.__webglTexture,J=be(E),Z=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,ft=E.depthTexture.format===hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===an)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,Z,bt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ft,Z,bt,0);else if(E.depthTexture.format===hn)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,Z,bt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ft,Z,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){let E=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=st}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let st=0;st<6;st++)Nt(E.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],I,0):Nt(E.__webglFramebuffer,I,0);else if(q){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=s.createRenderbuffer(),jt(E.__webglDepthbuffer[st],I,!1);else{let tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),jt(E.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(I,E,q){let st=i.get(I);E!==void 0&&_t(st.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ne(I)}function ue(I){let E=I.texture,q=i.get(I),st=i.get(E);I.addEventListener("dispose",L),R(I);let tt=I.textures,ht=I.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=E.version,a.memory.textures++),ht){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let Z=0;Z<E.mipmaps.length;Z++)q.__webglFramebuffer[J][Z]=s.createFramebuffer()}else q.__webglFramebuffer[J]=s.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)q.__webglFramebuffer[J]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(bt)for(let J=0,Z=tt.length;J<Z;J++){let ft=i.get(tt[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&xt(I)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Z=tt[J];q.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let ft=r.convert(Z.format,Z.colorSpace),F=r.convert(Z.type),$=w(Z.internalFormat,ft,F,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),Y=be(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,$,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,q.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),jt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)_t(q.__webglFramebuffer[J][Z],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else _t(q.__webglFramebuffer[J],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let J=0,Z=tt.length;J<Z;J++){let ft=tt[J],F=i.get(ft),$=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,F.__webglTexture),Kt($,ft),_t(q.__webglFramebuffer,I,ft,s.COLOR_ATTACHMENT0+J,$,0),y(ft)&&b($)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Kt(J,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)_t(q.__webglFramebuffer[Z],I,E,s.COLOR_ATTACHMENT0,J,Z);else _t(q.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,J,0);y(E)?b(J):E.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ne(I)}function O(I){let E=I.textures;for(let q=0,st=E.length;q<st;q++){let tt=E[q];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let ht=S(I),bt=i.get(tt).__webglTexture;e.bindTexture(ht,bt),b(ht),e.unbindTexture()}}}let De=[];function ee(I){if(I.samples>0){if(xt(I)===!1){let E=I.textures,q=I.width,st=I.height,tt=s.COLOR_BUFFER_BIT,ht=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(I),J=E.length>1;if(J)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);let F=i.get(E[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,q,st,0,0,q,st,tt,s.NEAREST),l===!0&&(De.length=0,De.push(s.COLOR_ATTACHMENT0+ft),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&De.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);let F=i.get(E[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function be(I){return Math.min(n.maxSamples,I.samples)}function xt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Bt(I,E){let q=I.colorSpace,st=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==pr&&q!==un&&(oe.getTransfer(q)===fe?(st!==hi||tt!==ei)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",q)),E}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=B,this.getTextureUnits=H,this.setTextureUnits=it,this.setTexture2D=ot,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=gt,this.rebindTextures=se,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt,this.dispose=z}function vb(s,t){function e(i,n=un){let r,a=oe.getTransfer(n);if(i===ei)return s.UNSIGNED_BYTE;if(i===Mo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Cc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return s.BYTE;if(i===Ac)return s.SHORT;if(i===Xs)return s.UNSIGNED_SHORT;if(i===yo)return s.INT;if(i===Fi)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===mi)return s.HALF_FLOAT;if(i===Pc)return s.ALPHA;if(i===Ic)return s.RGB;if(i===hi)return s.RGBA;if(i===an)return s.DEPTH_COMPONENT;if(i===hn)return s.DEPTH_STENCIL;if(i===So)return s.RED;if(i===Eo)return s.RED_INTEGER;if(i===Pn)return s.RG;if(i===To)return s.RG_INTEGER;if(i===Ao)return s.RGBA_INTEGER;if(i===Jr||i===Zr||i===$r||i===Qr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Do||i===Fo||i===No||i===Uo||i===ta||i===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lo||i===Do)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===No)return r.COMPRESSED_R11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===Ko||i===jo||i===Yo||i===Jo||i===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Qo||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===il||i===ea||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:_b,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Ae(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Ci{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new Zc,m={},v=e.getContextAttributes(),y=null,b=null,S=[],w=[],_=new nt,M=null,R=null,A=new Ze;A.viewport=new ce;let P=new Ze;P.viewport=new ce;let L=[A,P],U=new po,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=S[j];return ot===void 0&&(ot=new Cs,S[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=S[j];return ot===void 0&&(ot=new Cs,S[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=S[j];return ot===void 0&&(ot=new Cs,S[j]=ot),ot.getHandSpace()};function V(j){let ot=w.indexOf(j.inputSource);if(ot===-1)return;let wt=S[ot];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||a),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Q);for(let j=0;j<S.length;j++){let ot=w[j];ot!==null&&(w[j]=null,S[j].disconnect(ot))}D=null,z=null,g.reset();for(let j in m)delete m[j];if(t.setRenderTarget(y),p=null,d=null,u=null,n=null,b=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?hn:an,It=v.stencil?is:Fi);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new si(d.textureWidth,d.textureHeight,{format:hi,type:ei,depthTexture:new on(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new si(p.framebufferWidth,p.framebufferHeight,{format:hi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),at.setContext(n),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(j){for(let ot=0;ot<j.removed.length;ot++){let wt=j.removed[ot],It=w.indexOf(wt);It>=0&&(w[It]=null,S[It].disconnect(wt))}for(let ot=0;ot<j.added.length;ot++){let wt=j.added[ot],It=w.indexOf(wt);if(It===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=w.length){w.push(wt),It=Ft;break}else if(w[Ft]===null){w[Ft]=wt,It=Ft;break}if(It===-1)break}let gt=S[It];gt&&gt.connect(wt)}}function N(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let ot=j.near,wt=j.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),U.near=P.near=A.near=ot,U.far=P.far=A.far=wt,(D!==U.near||z!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,z=U.far),U.layers.mask=j.layers.mask|6,A.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let It=j.parent,gt=U.cameras;N(U,It);for(let Ft=0;Ft<gt.length;Ft++)N(gt[Ft],It);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),B(j,U,It)};function B(j,ot,wt){wt===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ja*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(j){return m[j]};let H=null;function it(j,ot){if(h=ot.getViewerPose(c||a),f=ot,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let It=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,It=!0);for(let kt=0;kt<wt.length;kt++){let Kt=wt[kt],Yt=null;if(p!==null)Yt=p.getViewport(Kt);else{let dt=u.getViewSubImage(d,Kt);Yt=dt.viewport,kt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(b))}let et=L[kt];et===void 0&&(et=new Ze,et.layers.enable(kt),et.viewport=new ce,L[kt]=et),et.matrix.fromArray(Kt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Kt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),kt===0&&(U.matrix.copy(et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),It===!0&&U.cameras.push(et)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let kt=u.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,n.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<wt.length;kt++){let Kt=wt[kt].camera;if(Kt){let Yt=m[Kt];Yt||(Yt=new wr,m[Kt]=Yt);let et=u.getCameraImage(Kt);Yt.sourceTexture=et}}}}for(let wt=0;wt<S.length;wt++){let It=w[wt],gt=S[wt];It!==null&&gt!==void 0&&gt.update(It,ot,c||a)}H&&H(j,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),f=null}let at=new yd;at.setAnimationLoop(it),this.setAnimationLoop=function(j){H=j},this.dispose=function(){}}},Mb=new Dt,Id=new Ht;Id.set(-1,0,0,0,1,0,0,0,1);function wb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Se&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Se&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Se&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Sb(s,t,e,i){let n={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,n[v.id])}function o(v,y){let b=n[v.id];b===void 0&&(f(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let y=s.createBuffer(),b=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=n[v.id],b=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,_=b.length;w<_;w++){let M=b[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],w,R,S);else h(M,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,S){if(d(v,y,b,S)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],P=x(A,!0);u(A,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,S){let w=v.value,_=y+"_"+b;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let M=S[_],R=!1;for(let A=0;A<w.length;A++)p(w[A],M,A)===!0&&(R=!0);return R}return p(w,S,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let S=y[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function f(v){let y=v.uniforms,b=0,S=16;for(let _=0,M=y.length;_<M;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,P=R.length;A<P;A++){let L=R[A],U=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(y[_])||Array.isArray(L.value),z=b;for(let G=0,Q=U.length;G<Q;G++){let N=U[G],B=x(N,D),H=b%S,it=H%B.boundary,at=H+it;b+=it,at!==0&&S-at<B.storage&&(b+=S-at),G===0&&(z=b),b+=B.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((b-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let w=b%S;return w>0&&(b+=S-w),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let y=v.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Tb(){return qi===null&&(qi=new Hi(Eb,16,16,Pn,mi),qi.name="DFG_LUT",qi.minFilter=Ue,qi.magFilter=Ue,qi.wrapS=Oi,qi.wrapT=Oi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ul=class{constructor(t={}){let{canvas:e=Hu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=p,g=new Set([Ao,To,Eo]),m=new Set([ei,Fi,Xs,is,Mo,wo]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,U=null,D=null,z=null;this._outputColorSpace=we;let V=0,G=0,Q=null,N=-1,B=null,H=new ce,it=new ce,at=null,j=new Pt(0),ot=0,wt=e.width,It=e.height,gt=1,Ft=null,me=null,kt=new ce(0,0,wt,It),Kt=new ce(0,0,wt,It),Yt=!1,et=new Sn,dt=new $a,ct=!1,Et=!1,_t=new Dt,jt=new C,Nt=new ce,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return Q===null?gt:1}let O=i;function De(T,k){return e.getContext(T,k)}let ee,be,xt,Ce,Bt,Vt,I,E,q,st,tt,ht,bt,J,Z,ft,F,$,Y,pt,lt,ut,Ut;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let k="webgl2";if(O=De(k,T),O===null)throw De(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+T.message),T}function Zt(){ee=new kg(O),ee.init(),lt=new vb(O,ee),be=new Tg(O,ee,t,lt),xt=new xb(O,ee),be.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),D=O.createFramebuffer(),z=O.createFramebuffer(),Ce=new zg(O),Bt=new nb,Vt=new bb(O,ee,xt,Bt,be,lt,Ce),I=new Ug(A),E=new Gp(O),ut=new Sg(O,E),q=new Og(O,E,Ce,ut),st=new Gg(O,q,E,ut,Ce),$=new Hg(O,be,Vt),Z=new Ag(Bt),tt=new ib(A,I,ee,be,ut,Z),ht=new wb(A,Bt),bt=new rb,J=new ub(ee),F=new wg(A,I,xt,st,f,l),ft=new gb(A,st,be),Ut=new Sb(O,Ce,be,xt),Y=new Eg(O,ee,Ce),pt=new Bg(O,ee,Ce),Ce.programs=tt.programs,A.capabilities=be,A.extensions=ee,A.properties=Bt,A.renderLists=bt,A.shadowMap=ft,A.state=xt,A.info=Ce}x!==ei&&(R=new Wg(x,e.width,e.height,o,n,r));let rt=new $c(A,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(wt,It,!1))},this.getSize=function(T){return T.set(wt,It)},this.setSize=function(T,k,K=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,It=k,e.width=Math.floor(T*gt),e.height=Math.floor(k*gt),K===!0&&(e.style.width=T+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(wt*gt,It*gt).floor()},this.setDrawingBufferSize=function(T,k,K){wt=T,It=k,gt=K,e.width=Math.floor(T*K),e.height=Math.floor(k*K),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===ei){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(H)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,k,K,W){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,k,K,W),xt.viewport(H.copy(kt).multiplyScalar(ue()).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,k,K,W){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,k,K,W),xt.scissor(it.copy(Kt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){xt.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,K=!0){let W=0;if(T){let X=!1;if(Q!==null){let vt=Q.texture.format;X=g.has(vt)}if(X){let vt=Q.texture.type,At=m.has(vt),mt=F.getClearColor(),St=F.getClearAlpha(),Lt=mt.r,Xt=mt.g,re=mt.b;At?(v[0]=Lt,v[1]=Xt,v[2]=re,v[3]=St,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Lt,y[1]=Xt,y[2]=re,y[3]=St,O.clearBufferiv(O.COLOR,0,y))}else W|=O.COLOR_BUFFER_BIT}k&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),F.dispose(),bt.dispose(),J.dispose(),Vt.dispose(),Bt.dispose(),I.dispose(),st.dispose(),q.dispose(),ut.dispose(),Ut.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ph),rt.removeEventListener("sessionend",mh),Nn.stop()};function Ot(T){T.preventDefault(),Uc("WebGLRenderer: Context Lost."),P=!0}function Jt(){Uc("WebGLRenderer: Context Restored."),P=!1;let T=Ce.autoReset,k=ft.enabled,K=ft.autoUpdate,W=ft.needsUpdate,X=ft.type;Zt(),Ce.autoReset=T,ft.enabled=k,ft.autoUpdate=K,ft.needsUpdate=W,ft.type=X}function yt(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let k=T.target;k.removeEventListener("dispose",ge),Ge(k)}function Ge(T){pn(T),Bt.remove(T)}function pn(T){let k=Bt.get(T).programs;k!==void 0&&(k.forEach(function(K){tt.releaseProgram(K)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,K,W,X,vt){k===null&&(k=ne);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=mf(T,k,K,W,X);xt.setMaterial(W,At);let St=K.index,Lt=1;if(W.wireframe===!0){if(St=q.getWireframeAttribute(K),St===void 0)return;Lt=2}let Xt=K.drawRange,re=K.attributes.position,Rt=Xt.start*Lt,ae=(Xt.start+Xt.count)*Lt;vt!==null&&(Rt=Math.max(Rt,vt.start*Lt),ae=Math.min(ae,(vt.start+vt.count)*Lt)),St!==null?(Rt=Math.max(Rt,0),ae=Math.min(ae,St.count)):re!=null&&(Rt=Math.max(Rt,0),ae=Math.min(ae,re.count));let Fe=ae-Rt;if(Fe<0||Fe===1/0)return;ut.setup(X,W,mt,K,St);let ye,ve=Y;if(St!==null&&(ye=E.get(St),ve=pt,ve.setIndex(ye)),X.isMesh)W.wireframe===!0?(xt.setLineWidth(W.wireframeLinewidth*ue()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(X.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),xt.setLineWidth(Ke*ue()),X.isLineSegments?ve.setMode(O.LINES):X.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else X.isPoints?ve.setMode(O.POINTS):X.isSprite&&ve.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,Ct=X._multiDrawCounts,ni=X._multiDrawCount,de=St?E.get(St).bytesPerElement:1,Un=Bt.get(W).currentProgram.getUniforms();for(let je=0;je<ni;je++)Un.setValue(O,"_gl_DrawID",je),ve.render(Ke[je]/de,Ct[je])}else if(X.isInstancedMesh)ve.renderInstances(Rt,Fe,X.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Ke);ve.renderInstances(Rt,Fe,Ct)}else ve.render(Rt,Fe)};function fh(T,k,K,W){L!==null&&T.isNodeMaterial&&L.setObject(W,T),ct===!0&&Z.setState(T,K,!1),T.transparent===!0&&T.side===xe&&T.forceSinglePass===!1?(T.side=Se,T.needsUpdate=!0,Qs(T,k,W),T.side=Vi,T.needsUpdate=!0,Qs(T,k,W),T.side=xe):Qs(T,k,W)}this.compile=function(T,k,K=null){K===null&&(K=T),L!==null&&L.renderStart(T,k,K),w=J.get(K),w.init(k),M.push(w),K.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==K&&T.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,ct=Z.init(this.clippingPlanes,Et),ct===!0&&Z.setGlobalState(this.clippingPlanes,k),L!==null&&ft.render(w.state.shadowsArray,K,k);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let mt=vt[At];fh(mt,K,k,X),W.add(mt)}else fh(vt,K,k,X),W.add(vt)}),w=M.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(T,k,K=null){let W=this.compile(T,k,K);return new Promise(X=>{function vt(){if(W.forEach(function(At){let St=Bt.get(At).currentProgram;(St===void 0||St.isReady())&&W.delete(At)}),W.size===0){X(T);return}setTimeout(vt,10)}ee.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Pl=null;function ff(T){Pl&&Pl(T)}function ph(){Nn.stop()}function mh(){Nn.start()}let Nn=new yd;Nn.setAnimationLoop(ff),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){Pl=T,rt.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},rt.addEventListener("sessionstart",ph),rt.addEventListener("sessionend",mh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(T,k);let K=rt.enabled===!0&&rt.isPresenting===!0,W=R!==null&&(Q===null||K)&&R.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,Q),w=J.get(T,M.length),w.init(k),w.state.textureUnits=Vt.getTextureUnits(),M.push(w),_t.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?dt.setFromArrayCamera(k):et.setFromProjectionMatrix(_t,vi,k.reversedDepth),Et=this.localClippingEnabled,ct=Z.init(this.clippingPlanes,Et),S=bt.get(T,_.length),S.init(),_.push(S),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&Il(At,k,-1/0,A.sortObjects)}Il(T,k,0,A.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Ft,me),se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,se&&F.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Z.beginShadows();let X=w.state.shadowsArray;if(ft.render(X,T,k),ct===!0&&Z.endShadows(),(W&&R.hasRenderPass())===!1){let At=S.opaque,mt=S.transmissive;if(w.setupLights(),k.isArrayCamera){let St=k.cameras;if(mt.length>0)for(let Lt=0,Xt=St.length;Lt<Xt;Lt++){let re=St[Lt];xh(At,mt,T,re)}se&&F.render(T);for(let Lt=0,Xt=St.length;Lt<Xt;Lt++){let re=St[Lt];gh(S,T,re,re.viewport)}}else mt.length>0&&xh(At,mt,T,k),se&&F.render(T),gh(S,T,k)}Q!==null&&G===0&&(Vt.updateMultisampleRenderTarget(Q),Vt.updateRenderTargetMipmap(Q)),W&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),ut.resetDefaultState(),N=-1,B=null,M.pop(),M.length>0?(w=M[M.length-1],Vt.setTextureUnits(w.state.textureUnits),ct===!0&&Z.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function Il(T,k,K,W){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let At=k.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(At)){W&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let mt=st.update(T),St=T.material;St.visible&&S.push(T,mt,St,K,Nt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let At=k.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(At)){let mt=st.update(T),St=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(St)){let Lt=mt.groups;for(let Xt=0,re=Lt.length;Xt<re;Xt++){let Rt=Lt[Xt],ae=St[Rt.materialIndex];ae&&ae.visible&&S.push(T,mt,ae,K,Nt.z,Rt,k)}}else St.visible&&S.push(T,mt,St,K,Nt.z,null,k)}}}let vt=T.children;for(let At=0,mt=vt.length;At<mt;At++)Il(vt[At],k,K,W)}function gh(T,k,K,W){let{opaque:X,transmissive:vt,transparent:At}=T;w.setupLightsView(K),ct===!0&&Z.setGlobalState(A.clippingPlanes,K),W&&xt.viewport(H.copy(W)),X.length>0&&da(X,k,K),vt.length>0&&da(vt,k,K),At.length>0&&da(At,k,K),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function xh(T,k,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Rt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new si(1,1,{generateMipmaps:!0,type:Rt?mi:ei,minFilter:Di,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let vt=w.state.transmissionRenderTarget[W.id],At=W.viewport||H;vt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),St=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(j),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),se&&F.render(K);let Xt=A.toneMapping;A.toneMapping=Wi;let re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ct===!0&&Z.setGlobalState(A.clippingPlanes,W),da(T,K,W),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ae=0,Fe=k.length;ae<Fe;ae++){let ye=k[ae],{object:ve,geometry:Ke,material:Ct,group:ni}=ye;if(Ct.side===xe&&ve.layers.test(W.layers)){let de=Ct.side;Ct.side=Se,Ct.needsUpdate=!0,bh(ve,K,W,Ke,Ct,ni),Ct.side=de,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}A.setRenderTarget(mt,St,Lt),A.setClearColor(j,ot),re!==void 0&&(W.viewport=re),A.toneMapping=Xt}function da(T,k,K){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,vt=T.length;X<vt;X++){let At=T[X],{object:mt,geometry:St,group:Lt}=At,Xt=At.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),mt.layers.test(K.layers)&&bh(mt,k,K,St,Xt,Lt)}}function bh(T,k,K,W,X,vt){L!==null&&X.isNodeMaterial&&L.setObject(T,X),T.onBeforeRender(A,k,K,W,X,vt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,k,K,W,T,vt),X.transparent===!0&&X.side===xe&&X.forceSinglePass===!1?(X.side=Se,X.needsUpdate=!0,A.renderBufferDirect(K,k,W,X,T,vt),X.side=Vi,X.needsUpdate=!0,A.renderBufferDirect(K,k,W,X,T,vt),X.side=xe):A.renderBufferDirect(K,k,W,X,T,vt),T.onAfterRender(A,k,K,W,X,vt)}function vh(T){let k=0;for(let K of T)K.texture!==null&&k++;return k}function Qs(T,k,K){k.isScene!==!0&&(k=ne);let W=Bt.get(T),X=w.state.lights,vt=w.state.shadowsArray,At=X.state.version,mt=tt.getParameters(T,X.state,vt,k,K,w.state.lightProbeGridArray),St=tt.getProgramCacheKey(mt),Lt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=I.get(T.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",ge),Lt=new Map,W.programs=Lt,W.programVariants=new Map);let re=Lt.get(St);if(re!==void 0){if(W.currentProgram===re&&W.lightsStateVersion===At)return yh(T,mt),re}else mt.uniforms=tt.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,K,mt),T.onBeforeCompile(mt,A),re=tt.acquireProgram(mt,St),Lt.set(St,re),W.uniforms=mt.uniforms;let Rt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=Z.uniform),yh(T,mt),W.needsLights=xf(T),W.lightsStateVersion=At,W.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=vh(w.state.lightProbeGridArray),W.currentProgram=re,W.uniformsList=null,re}function pf(T,k,K,W,X){let vt=Bt.get(T),At=vt.currentProgram.id+","+W+","+X,mt=vt.programVariants.get(At);return mt===void 0?(mt=Qs(T,k,K),vt.programVariants.set(At,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=X),mt}function _h(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=js.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function yh(T,k){let K=Bt.get(T);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function mf(T,k,K,W,X){k.isScene!==!0&&(k=ne),Vt.resetTextureUnits();let vt=k.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,mt=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Lt=I.get(W.envMap||At,St),Xt=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,re=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color,ye=Wi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ye=A.toneMapping);let ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=ve!==void 0?ve.length:0,Ct=Bt.get(W),ni=w.state.lights;if(ct===!0&&(Et===!0||T!==B)){let Ee=T===B&&W.id===N;Z.setState(W,T,Ee)}let de=!1,Un=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ni.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Lt||W.fog===!0&&Ct.fog!==vt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==re||Ct.morphTargets!==Rt||Ct.morphNormals!==ae||Ct.morphColors!==Fe||Ct.morphTargetsCount!==Ke||Ct.numLightProbeGrids!==vh(w.state.lightProbeGridArray)?de=!0:(Ct.outputColorSpace!==mt||Ct.toneMapping!==ye)&&(Un=!0):(de=!0,Ct.__version=W.version);let je=Ct.currentProgram;(de===!0||Un===!0)&&(je=Un===!0?pf(W,k,X,mt,ye):Qs(W,k,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,je,Ct));let fa=!1,mn=!1,kn=!1,he=je.getUniforms(),Xe=Ct.uniforms;if(xt.useProgram(je.program)&&(fa=!0,mn=!0,kn=!0),W.id!==N&&(N=W.id,mn=!0),fa||B!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(O,"projectionMatrix",T.projectionMatrix),he.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,jt.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,mn=!0,kn=!0)}if(Ct.needsLights&&(ni.state.sunShadowMap.length>0&&he.setValue(O,"sunShadowMap",ni.state.sunShadowMap,Vt),ni.state.directionalShadowMap.length>0&&he.setValue(O,"directionalShadowMap",ni.state.directionalShadowMap,Vt),ni.state.spotShadowMap.length>0&&he.setValue(O,"spotShadowMap",ni.state.spotShadowMap,Vt),ni.state.pointShadowMap.length>0&&he.setValue(O,"pointShadowMap",ni.state.pointShadowMap,Vt)),X.isSkinnedMesh){he.setOptional(O,X,"bindMatrix"),he.setOptional(O,X,"bindMatrixInverse");let Ee=X.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),he.setValue(O,"boneTexture",Ee.boneTexture,Vt))}X.isBatchedMesh&&(he.setOptional(O,X,"batchingTexture"),he.setValue(O,"batchingTexture",X._matricesTexture,Vt),he.setOptional(O,X,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",X._indirectTexture,Vt),he.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",X._colorsTexture,Vt));let wi=K.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&$.update(X,K,je),(mn||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,he.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Xe.envMapIntensity.value=k.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Tb()),mn){if(he.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&gf(Xe,kn),vt&&W.fog===!0&&ht.refreshFogUniforms(Xe,vt),ht.refreshMaterialUniforms(Xe,W,gt,It,w.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ee=b,Ve=0;for(let $i of w.state.lightProbeGridArray)$i.texture!==null&&(Ee.textures[Ve]=$i.texture,Ee.min[Ve]=$i.boundingBox.min,Ee.max[Ve]=$i.boundingBox.max,Ee.resolution[Ve]=$i.resolution,Ve++);for(let $i in Ee)Ee[$i].length=Ve;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution}js.upload(O,_h(Ct),Xe,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(js.upload(O,_h(Ct),Xe,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(O,"center",X.center),he.setValue(O,"modelViewMatrix",X.modelViewMatrix),he.setValue(O,"normalMatrix",X.normalMatrix),he.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ee=W.uniformsGroups;for(let Ve=0,$i=Ee.length;Ve<$i;Ve++){let wh=Ee[Ve];Ut.update(wh,je),Ut.bind(wh,je)}}return je}function gf(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function xf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,k,K){let W=Bt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=k,Bt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let K=Bt.get(T);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,K=0){Q=T,V=k,G=K;let W=null,X=!1,vt=!1;if(T){let mt=Bt.get(T);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),H.copy(T.viewport),it.copy(T.scissor),at=T.scissorTest,xt.viewport(H),xt.scissor(it),xt.setScissorTest(at),N=-1;return}else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Vt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Bt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(vt=!0);let Lt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[k])?W=Lt[k][K]:W=Lt[k],X=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?W=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?W=Lt[K]:W=Lt,H.copy(T.viewport),it.copy(T.scissor),at=T.scissorTest}else H.copy(kt).multiplyScalar(gt).floor(),it.copy(Kt).multiplyScalar(gt).floor(),at=Yt;if(K!==0&&(W=U),xt.bindFramebuffer(O.FRAMEBUFFER,W)&&xt.drawBuffers(T,W),xt.viewport(H),xt.scissor(it),xt.setScissorTest(at),X){let mt=Bt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,mt.__webglTexture,K)}else if(vt){let mt=k;for(let St=0;St<T.textures.length;St++){let Lt=Bt.get(T.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Lt.__webglTexture,K,mt)}}else if(T!==null&&K!==0){let mt=Bt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,K)}N=-1};function Mh(T){let k=Bt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=be.textureFormatReadable(T.format),k.__typeReadable=be.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,K,W,X,vt,At,mt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){xt.bindFramebuffer(O.FRAMEBUFFER,St);try{let Lt=T.textures[mt],Xt=Lt.format,re=Lt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Rt=Mh(Lt);if(Rt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-W&&K>=0&&K<=T.height-X&&O.readPixels(k,K,W,X,lt.convert(Xt),lt.convert(re),vt)}finally{let Lt=Q!==null?Bt.get(Q).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,k,K,W,X,vt,At,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(k>=0&&k<=T.width-W&&K>=0&&K<=T.height-X){xt.bindFramebuffer(O.FRAMEBUFFER,St);let Lt=T.textures[mt],Xt=Lt.format,re=Lt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Rt=Mh(Lt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(k,K,W,X,lt.convert(Xt),lt.convert(re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Fe=Q!==null?Bt.get(Q).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Fe);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Vu(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(ye),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,K=0){let W=Math.pow(2,-K),X=Math.floor(T.image.width*W),vt=Math.floor(T.image.height*W),At=k!==null?k.x:0,mt=k!==null?k.y:0;Vt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,At,mt,X,vt),xt.unbindTexture()},this.copyTextureToTexture=function(T,k,K=null,W=null,X=0,vt=0){let At,mt,St,Lt,Xt,re,Rt,ae,Fe,ye=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(K!==null)At=K.max.x-K.min.x,mt=K.max.y-K.min.y,St=K.isBox3?K.max.z-K.min.z:1,Lt=K.min.x,Xt=K.min.y,re=K.isBox3?K.min.z:0;else{let he=Math.pow(2,-X);At=Math.floor(ye.width*he),mt=Math.floor(ye.height*he),T.isDataArrayTexture?St=ye.depth:T.isData3DTexture?St=Math.floor(ye.depth*he):St=1,Lt=0,Xt=0,re=0}W!==null?(Rt=W.x,ae=W.y,Fe=W.z):(Rt=0,ae=0,Fe=0);let ve=lt.convert(k.format),Ke=lt.convert(k.type),Ct;k.isData3DTexture?(Vt.setTexture3D(k,0),Ct=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Ct=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Ct=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let ni=xt.getParameter(O.UNPACK_ROW_LENGTH),de=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),Un=xt.getParameter(O.UNPACK_SKIP_PIXELS),je=xt.getParameter(O.UNPACK_SKIP_ROWS),fa=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let mn=T.isDataArrayTexture||T.isData3DTexture,kn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let he=Bt.get(T),Xe=Bt.get(k),wi=Bt.get(he.__renderTarget),Ee=Bt.get(Xe.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,wi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ve=0;Ve<St;Ve++)mn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,X,re+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(k).__webglTexture,vt,Fe+Ve)),O.blitFramebuffer(Lt,Xt,Lt+At,Xt+mt,Rt,ae,Rt+At,ae+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Bt.has(T)){let he=Bt.get(T),Xe=Bt.get(k);xt.bindFramebuffer(O.READ_FRAMEBUFFER,D),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let wi=0;wi<St;wi++)mn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,X,re+wi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,X),kn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,vt,Fe+wi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,vt),X!==0?O.blitFramebuffer(Lt,Xt,Lt+At,Xt+mt,Rt,ae,Rt+At,ae+mt,O.COLOR_BUFFER_BIT,O.NEAREST):kn?O.copyTexSubImage3D(Ct,vt,Rt,ae,Fe+wi,Lt,Xt,At,mt):O.copyTexSubImage2D(Ct,vt,Rt,ae,Lt,Xt,At,mt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else kn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ct,vt,Rt,ae,Fe,At,mt,St,ve,Ke,ye.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,vt,Rt,ae,Fe,At,mt,St,ve,ye.data):O.texSubImage3D(Ct,vt,Rt,ae,Fe,At,mt,St,ve,Ke,ye):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Rt,ae,At,mt,ve,Ke,ye.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Rt,ae,ye.width,ye.height,ve,ye.data):O.texSubImage2D(O.TEXTURE_2D,vt,Rt,ae,At,mt,ve,Ke,ye);xt.pixelStorei(O.UNPACK_ROW_LENGTH,ni),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Un),xt.pixelStorei(O.UNPACK_SKIP_ROWS,je),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,fa),vt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),xt.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){V=0,G=0,Q=null,xt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Dn(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ld(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let f=Ld(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Ld(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $t(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<e;f++){let x=h.getComponent(d,f);o.setComponent(d+u,f,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}function Fd(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,a=0,o=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=t*.5,p=Math.log10(1/t),f=Math.pow(10,p),x=d*f;for(let m=0;m<r;m++){let v=i?i.getX(m):m,y="";for(let b=0,S=o.length;b<S;b++){let w=o[b],_=s.getAttribute(w),M=_.itemSize;for(let R=0;R<M;R++)y+=`${Math.trunc(_[u[R]](v)*f+x)},`}y in e?h.push(e[y]):(l.push(v),e[y]=a,h.push(a),a++)}let g=s.clone();for(let m in s.attributes)g.setAttribute(m,Dd(s.attributes[m],l,c));for(let m in s.morphAttributes)g.morphAttributes[m]=s.morphAttributes[m].map(v=>Dd(v,l,c));return g.setIndex(h),g}function Nd(s,t=Math.PI/3){let e=s.index?s.toNonIndexed():s,i=e.attributes.position,n=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(n*3);for(let b=0;b<n;b++)r[3*b+0]=i.getX(b),r[3*b+1]=i.getY(b),r[3*b+2]=i.getZ(b)}let a=Math.cos(t),o=(1+1e-10)*100,l=n/3,c=new Float64Array(l*3);for(let b=0;b<l;b++){let S=9*b,w=r[S+0],_=r[S+1],M=r[S+2],R=r[S+3],A=r[S+4],P=r[S+5],L=r[S+6],U=r[S+7],D=r[S+8],z=L-R,V=U-A,G=D-P,Q=w-R,N=_-A,B=M-P,H=V*B-G*N,it=G*Q-z*B,at=z*N-V*Q,j=1/(Math.sqrt(H*H+it*it+at*at)||1);c[3*b+0]=H*j,c[3*b+1]=it*j,c[3*b+2]=at*j}let h=new Int32Array(n),u=new Float64Array(n*3),d=1;for(;d<n*2;)d<<=1;let p=d-1,f=new Int32Array(d),x=0;for(let b=0;b<n;b++){let S=3*b,w=Math.trunc(r[S+0]*o),_=Math.trunc(r[S+1]*o),M=Math.trunc(r[S+2]*o),R=(Math.imul(w,73856093)^Math.imul(_,19349663)^Math.imul(M,83492791))&p;for(;;){let A=f[R];if(A===0){let L=3*x;u[L+0]=w,u[L+1]=_,u[L+2]=M,f[R]=x+1,h[b]=x++;break}let P=3*(A-1);if(u[P+0]===w&&u[P+1]===_&&u[P+2]===M){h[b]=A-1;break}R=R+1&p}}let g=new Int32Array(x+1);for(let b=0;b<n;b++)g[h[b]+1]++;for(let b=0;b<x;b++)g[b+1]+=g[b];let m=new Int32Array(n),v=g.slice(0,x);for(let b=0;b<l;b++){let S=3*b;m[v[h[S+0]]++]=b,m[v[h[S+1]]++]=b,m[v[h[S+2]]++]=b}let y=new Float32Array(n*3);for(let b=0;b<l;b++){let S=3*b,w=c[S+0],_=c[S+1],M=c[S+2];for(let R=0;R<3;R++){let A=S+R,P=h[A],L=0,U=0,D=0;for(let V=g[P],G=g[P+1];V<G;V++){let Q=3*m[V],N=c[Q+0],B=c[Q+1],H=c[Q+2];w*N+_*B+M*H>a&&(L+=N,U+=B,D+=H)}let z=1/(Math.sqrt(L*L+U*U+D*D)||1);y[3*A+0]=L*z,y[3*A+1]=U*z,y[3*A+2]=D*z}}return e.setAttribute("normal",new $t(y,3,!1)),e}function Dd(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,a=i?e.get(n):void 0;if(a===void 0){let l=new n.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[t[c]*r+h];a=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(n.usage),i&&e.set(n,a)}let o=i?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,i||(o.gpuType=s.gpuType),o}var gl=s=>new Pt(s),ss=(s,t,e)=>gl(s).lerp(gl(t),e);function pl(s,t=.0016,e=1183243){let i=new Pe({color:e,side:Se});return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * `+t.toFixed(4)+";")},new Tt(s,i)}function Ud(s,t,e,i,n=22){let r=[],a=[];for(let o=0;o<=n;o++){let l=o/n,c=t/2-l*t;if(s==="dao"){let u=e*(1+.28*Math.min(1,l/.82)),d=i*(1-.45*l),p=-.05*t*l*l,f=l<.82?0:Math.pow((l-.82)/(1-.82),1.35),x=-u*.5+p,g=u*.5+p-f*u*.96,m=x+(g-x)*.62,v=d*(1-f*.85);r.push([[0,g,c],[v*.5,m,c],[v*.5,x,c],[-v*.5,x,c],[-v*.5,m,c]]),a.push([1,.35,.1,.1,.35])}else{let u=l<.9?0:(l-.9)/.09999999999999998,d=e*(1-.2*Math.min(l,.9))*(1-u),p=i*(1-.35*l)*(1-u*.9);r.push([[0,d*.5,c],[p*.5,0,c],[0,-d*.5,c],[-p*.5,0,c]]),a.push([1,0,1,0])}}return{R:r,Cc:a,N:n}}function Qc(s,t,e,i,n=1){let r=[],a=[],o=[],l=s[0].length,c=s.length;s.forEach((u,d)=>u.forEach((p,f)=>{r.push(...p),a.push(t[d][f])}));for(let u=0;u<c-1;u++)for(let d=0;d<l;d++){let p=u*l+d,f=u*l+(d+1)%l,x=p+l,g=f+l;o.push(p,f,x,f,g,x)}if(i){let u=r.length/3;r.push(...i),a.push(n);for(let d=0;d<l;d++)o.push((c-1)*l+d,(c-1)*l+(d+1)%l,u)}if(e){let u=r.length/3;r.push(...e),a.push(n);for(let d=0;d<l;d++)o.push((d+1)%l,d,u)}let h=new _e;return h.setAttribute("position",new te(r,3)),h.setAttribute("edge",new te(a,1)),h.setIndex(o),h.computeVertexNormals(),h}var ml=s=>{let t=0,e=0,i=0;return s.forEach(n=>{t+=n[0],e+=n[1],i+=n[2]}),[t/s.length,e/s.length,i/s.length]};function Ab(s,t,e,i){let{R:n,Cc:r,N:a}=Ud(s,t,e,i),o=ml(n[a]);return Qc(n,r,null,[o[0],o[1],-t/2-.004])}function Rb(s,t,e,i,n){let{R:r,Cc:a,N:o}=Ud(s,t,e,i),l=Math.max(2,Math.min(o-3,Math.round(n*o))),c=[.011,-.004,.007,-.009,.004],h=r[l].map((S,w)=>[S[0],S[1],S[2]-c[w%c.length]]),u=r[l].map((S,w)=>[S[0],S[1],S[2]-c[w%c.length]+.0015]),d=r.slice(0,l).concat([h]),p=a.slice(0,l+1),f=Qc(d,p,null,ml(h).map((S,w)=>w===2?S+.003:S),.5),x=t/2-r[l][0][2];f.translate(0,0,x/2-t/2);let g=[u].concat(r.slice(l+1)),m=a.slice(l),v=ml(r[o]),y=Qc(g,m,ml(u).map((S,w)=>w===2?S-.003:S),[v[0],v[1],-t/2-.004],.5),b=(r[l][0][2]+-t/2)/2;return y.translate(0,0,-b),{keep:f,Lk:x,frag:y,fragZ:b}}function Cb(s,t){let e=new Ds;e.moveTo(-s,-.01),e.quadraticCurveTo(-s*.55,.004,0,.012),e.quadraticCurveTo(s*.55,.004,s,-.01),e.quadraticCurveTo(s*.98,-.019,s*.82,-.014),e.quadraticCurveTo(s*.4,-.004,0,-.012),e.quadraticCurveTo(-s*.4,-.004,-s*.82,-.014),e.quadraticCurveTo(-s*.98,-.019,-s,-.01);let i=new Fr(e,{depth:t,bevelEnabled:!0,bevelThickness:.002,bevelSize:.0015,bevelSegments:3,curveSegments:26});return i.applyMatrix4(new Dt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),i.translate(-t/2,0,0),Nd(i,.7)}function Pb(s,t){let e=document.createElement("canvas");e.width=64,e.height=128;let i=e.getContext("2d");i.fillStyle="#"+gl(s).getHexString(),i.fillRect(0,0,64,128),i.strokeStyle="#"+gl(t).getHexString(),i.lineWidth=9;for(let r=-128;r<256;r+=22)i.beginPath(),i.moveTo(0,r),i.lineTo(64,r+40),i.stroke(),i.beginPath(),i.moveTo(64,r),i.lineTo(0,r+40),i.stroke();i.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<128;r+=22)i.fillRect(0,r+9,64,2);let n=new _i(e);return n.colorSpace=we,n.wrapS=n.wrapT=Ri,n.repeat.set(2,2.2),n}function kd(s={}){if(s.kind==="branch")return Ib(s);let t=s.kind||"jian",e=s.len||.46,i=s.w||(t==="dao"?.036:.026),n=e+.045,r=new Oe,a=s.blade||14673646,o=s.guard||9071150,l=s.grip||3806482,c=Ab(t,n,i,t==="dao"?.0085:.0065),h=ss(a,2764856,s.ink?.2:.55),u=ss(a,16777215,s.ink?.25:.6),d=new ti({color:16777215,flatShading:!0,shininess:95,specular:s.ink?8417440:15266047,emissive:ss(a,0,.82)});d.onBeforeCompile=M=>{M.uniforms.uDark={value:h},M.uniforms.uLight={value:u},M.vertexShader=`attribute float edge; varying float vEdge; varying vec3 vBl;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEdge = edge; vBl = position;`),M.fragmentShader=`uniform vec3 uDark; uniform vec3 uLight; varying float vEdge; varying vec3 vBl;
      float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
      `+M.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );",`float hz = vBl.z * 1000.0, wv = sin(hz * .085) * .05 + sin(hz * .19 + 1.3) * .03 + (bn(vec2(hz * .12, 3.0)) - .5) * .12;
      vec3 bc = mix(uDark, uLight, .16 + .3 * vEdge); bc *= .9 + .2 * bn(vec2(hz * .05 + vEdge * 2.0, vEdge * 26.0 + bn(vec2(hz * .03, 7.0)) * 6.0));
      bc = mix(bc, uLight, smoothstep(.62, .72, vEdge + wv) * .62); bc += uLight * .22 * smoothstep(.05, .0, abs(vEdge + wv - .66)); bc = mix(bc, vec3(1.0), smoothstep(.95, 1.0, vEdge) * .55);
      bc *= 1.0 - .5 * smoothstep(.05, .02, abs(vEdge - .16)) * smoothstep(${(-n*.28).toFixed(4)}, ${(-n*.2).toFixed(4)}, vBl.z); vec4 diffuseColor = vec4( bc, opacity );`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight / max(1.0, max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)) / 1.02);
#include <opaque_fragment>`)};let p=new Tt(c,d);p.position.z=-(.052+n/2);let f=pl(c,.0014);f.position.copy(p.position),r.add(p,f);let x;if(t==="dao"){let M=new ai(.03,.03,.008,28);M.rotateX(Math.PI/2),M.scale(.78,1,1),x=new Tt(M,new ti({color:o,shininess:60,specular:8939093}));let R=new Tt(new Ns(.03,.0025,6,28),new ti({color:ss(o,14200928,.6),shininess:80}));R.scale.set(.78,1,1),x.add(R),r.add(pl(M,.0012).translateZ(-.05))}else{let M=Cb(Math.max(.034,i*1.6),.016);x=new Tt(M,new ti({color:o,shininess:70,specular:16769184})),r.add(pl(M,.0012).translateZ(-.05))}x.position.z=-.05,r.add(x);let g=.105,m=new ai(.0098,.0108,g,14,1);m.rotateX(Math.PI/2),m.scale(.82,1,1);let v=new Tt(m,new ti({map:Pb(l,ss(l,0,.45)),shininess:12}));r.add(v);let y=new ti({color:ss(o,14200928,.4),shininess:80,specular:16771248});for(let M of[-.043,.048]){let R=new Tt(new ai(.0118,.0118,.008,14),y);R.rotation.x=Math.PI/2,R.scale.set(.82,1,1),R.position.z=M,r.add(R)}let b;if(t==="dao")b=new Tt(new Ns(.014,.0035,8,20),y),b.rotation.y=Math.PI/2,b.position.z=.068;else{let M=[[0,0],[.011,.001],[.0135,.007],[.012,.013],[.006,.018],[0,.019]].map(A=>new nt(A[0],A[1])),R=new Ur(M,16);R.rotateX(Math.PI/2),R.scale(.85,1,1),b=new Tt(R,y),b.position.z=.052}r.add(b);let S=new Le;S.position.z=t==="dao"?.082:.072,r.add(S);let w=t==="dao"?.0085:.0065;return{group:r,blade:p,len:e,L:n,anchor:S,snap:M=>{let R=Rb(t,n,i,w,M);p.geometry.dispose(),p.geometry=R.keep,f.geometry=R.keep;let A=p.position.z;return p.position.z=f.position.z=-(.052+R.Lk/2),{frag:R.frag,fragZ:R.fragZ,oldZ:A,Lk:R.Lk,mat:d}},tassel:s.tassel===void 0?t==="jian"?11019804:null:s.tassel}}function Ib(s){let t=s.len||.5,e=t+.045,i=new Oe,n=new ti({color:s.bark||3877410,shininess:6,flatShading:!0}),r=[];for(let m=0;m<=8;m++){let v=m/8;r.push(new C(Math.sin(v*5.1)*.012*v,Math.sin(v*3.3+1)*.016*v,.07-v*(e+.12)))}let a=new Kn(r),o=(m,v,y,b=28)=>{let S=new kr(m,b,1,6,!1),w=S.attributes.position,_=new C;for(let M=0;M<w.count;M++){let R=Math.floor(M/7)/b,A=m.getPointAt(Math.min(1,R));_.fromBufferAttribute(w,M).sub(A).multiplyScalar(v+(y-v)*R).add(A),w.setXYZ(M,_.x,_.y,_.z)}return S.computeVertexNormals(),S},l=o(a,.013,.0035);i.add(new Tt(l,n),pl(l,.0012));let c=new ti({color:s.petal||16239060,shininess:4,side:xe,emissive:3806752}),h=new ti({color:16774133,shininess:4,side:xe,emissive:2759196}),u=new Pe({color:15911244}),d=new En(.0125,12);d.scale(1,.85,1),d.translate(0,.0125,0);let p=(m,v,y,b)=>{let S=new Oe;for(let _=0;_<5;_++){let M=new Tt(d,y);M.rotation.z=_*Math.PI*.4,S.add(M)}let w=new Tt(new oi(.0045,6,4),u);w.position.z=.002,S.add(w),S.position.copy(m),S.scale.setScalar(v),S.lookAt(m.clone().add(b)),i.add(S)},f=(m,v)=>{let y=new Tt(new oi(.0075,8,6),v);y.scale.set(1,1,1.3),y.position.copy(m),i.add(y)};for(let[m,v,y,b]of[[.42,1,.6,.11],[.68,-.8,.9,.09]]){let S=a.getPointAt(m),w=new Kn([S,S.clone().add(new C(v*b*.4,y*b*.5,-b*.5)),S.clone().add(new C(v*b*.7,y*b,-b))]),_=o(w,.005,.0016,10);i.add(new Tt(_,n)),!s.bare&&(p(w.getPointAt(1),1.05,c,new C(v,y,.2)),f(w.getPointAt(.55),c))}if(!s.bare)for(let[m,v,y,b]of[[.24,1,[.9,-.3],h],[.38,.85,[-.6,-.7],c],[.55,1.05,[-.7,.6],c],[.66,.8,[.8,-.5],h],[.8,.95,[.6,.8],h],[.93,.8,[-.4,.9],c]]){let S=a.getPointAt(m);p(S.clone().add(new C(y[0]*.011,y[1]*.011,0)),v,b,new C(y[0],y[1],.3))}s.bare||f(a.getPointAt(.18).add(new C(.006,.004,0)),c),s.bare||f(a.getPointAt(.99),c);let x=new Le;x.position.z=-(.052+e/2),i.add(x);let g=new Le;return g.position.z=.072,i.add(g),{group:i,blade:x,len:t,L:e,anchor:g,tassel:null,snap:null}}var xl=class{constructor(t,e,i,n=1){this.root=t,this.anchor=e,this.n=4,this.seg=.026*n,this.p=[],this.q=[],this.init=!1,this.g=new Oe,t.add(this.g);let r=new ti({color:ss(i,0,.25),shininess:20});this.links=[];let a=new ai(.0022,.0022,1,5);for(let h=0;h<this.n;h++){let u=new Tt(a,r);this.g.add(u),this.links.push(u)}let o=new Tt(new oi(.0055,8,6),new ti({color:14200928,shininess:70})),l=new Sr(.011,.05,10,1,!0);l.translate(0,-.025,0);let c=new Tt(l,new ti({color:i,side:xe,shininess:10}));this.end=new Oe,this.end.add(o,c),this.g.add(this.end),this.tmp=new C,this.up=new C(0,1,0),this.inv=new Dt}update(t,e){if(this.g.visible=e,!e){this.init=!1;return}let i=this.anchor.getWorldPosition(this.tmp).clone();if(!this.init){for(let o=0;o<=this.n;o++)this.p[o]=i.clone().add(new C(0,-this.seg*o,0)),this.q[o]=this.p[o].clone();this.init=!0}if(this.p[0].copy(i),this.q[0].copy(i),t>0){let o=Math.min(t,.03333333333333333);for(let l=1;l<=this.n;l++){let c=this.p[l],h=c.clone().sub(this.q[l]).multiplyScalar(.9);this.q[l].copy(c),c.add(h),c.y-=9.8*o*o}}for(let o=0;o<3;o++)for(let l=1;l<=this.n;l++){let c=this.p[l-1],h=this.p[l],u=h.clone().sub(c),d=u.length()||1e-6;h.copy(c).addScaledVector(u,this.seg/d)}this.root.updateMatrixWorld(),this.inv.copy(this.root.matrixWorld).invert();let n=this.p.map(o=>o.clone().applyMatrix4(this.inv));for(let o=0;o<this.n;o++){let l=n[o],c=n[o+1],h=this.links[o],u=c.clone().sub(l),d=u.length();h.position.copy(l).add(c).multiplyScalar(.5),h.scale.set(1,d,1),h.quaternion.setFromUnitVectors(this.up,u.normalize())}let r=n[this.n],a=r.clone().sub(n[this.n-1]).normalize();this.end.position.copy(r),this.end.quaternion.setFromUnitVectors(this.up.clone().negate(),a)}};var rs=s=>typeof s=="string"?Uint8Array.from(atob(s),t=>t.charCodeAt(0)):s,Ki=(s,t)=>{let e=rs(t);return new s(e.buffer,e.byteOffset,e.byteLength/s.BYTES_PER_ELEMENT)},Js=4;function Od(s,t,e,i,n,r,a){let o=h=>{if(i===1)h=(h%(t-1)+(t-1))%(t-1);else for(;h<0||h>=t;)h=h<0?-h:2*(t-1)-h;return h},l=new Float32Array(s.length),c=new Float32Array(t);for(let h=0;h<t;h++){let u=o(h-1)*e,d=o(h+1)*e,p=0;for(let f=0;f<e;f++)p+=(s[d+f]-s[u+f])**2;c[h]=Math.sqrt(p)/2}for(let h=0;h<t;h++){let u=Math.min(1,c[h]/n),d=a+(r-a)*u,p=Math.ceil(d*2.5),f=0;for(let x=0;x<e;x++)l[h*e+x]=0;for(let x=-p;x<=p;x++){let g=Math.exp(-.5*(x/d)**2),m=o(h+x)*e;f+=g;for(let v=0;v<e;v++)l[h*e+v]+=s[m+v]*g}for(let x=0;x<e;x++)l[h*e+x]/=f}if(i===1)for(let h=0;h<e;h++)l[(t-1)*e+h]=l[h];return l}function Bd(s,t,e,i){let n=(t-1)*Js+1,r=new Float32Array(n*e),a=o=>i===1?(o%(t-1)+(t-1))%(t-1):Math.max(0,Math.min(t-1,o));for(let o=0;o<t-1;o++)for(let l=0;l<Js;l++){let c=l/Js,h=c*c,u=h*c,d=a(o-1)*e,p=o*e,f=a(o+1)*e,x=a(o+2)*e,g=(o*Js+l)*e;for(let m=0;m<e;m++)r[g+m]=.5*(2*s[p+m]+(-s[d+m]+s[f+m])*c+(2*s[d+m]-5*s[p+m]+4*s[f+m]-s[x+m])*h+(-s[d+m]+3*s[p+m]-3*s[f+m]+s[x+m])*u)}for(let o=0;o<e;o++)r[(n-1)*e+o]=s[(t-1)*e+o];return r}function zd(s){for(let t=0;t<s.length;t+=4){let e=Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1;s[t]/=e,s[t+1]/=e,s[t+2]/=e,s[t+3]/=e}return s}function Vd(s,t){let e={},i=typeof window<"u"&&window.__rawClips;for(let n in s){let r=s[n],a=[],o=r.frames,l=r.loop||0,c=i?o:(o-1)*Js+1,h=new Float32Array(c);for(let u=0;u<c;u++)h[u]=u/(i?r.fps:r.fps*Js);for(let u in r.rot){let d=Ki(Int16Array,r.rot[u]),p=new Float32Array(d.length);for(let f=0;f<d.length;f++)p[f]=d[f]/32767;for(let f=4;f<p.length;f+=4)if(p[f]*p[f-4]+p[f+1]*p[f-3]+p[f+2]*p[f-2]+p[f+3]*p[f-1]<0)for(let x=0;x<4;x++)p[f+x]=-p[f+x];i||(p=zd(Bd(zd(Od(p,o,4,l,.035,.55,1.6)),o,4,l))),a.push(new An(u+".quaternion",h,p))}if(r.tr&&r.tr.Root){let u=Ki(Float32Array,r.tr.Root),d=new Float32Array(u.length);for(let p=0;p<u.length;p+=3)d[p]=u[p]-t[0],d[p+1]=u[p+1]-t[1],d[p+2]=u[p+2]-t[2];i||(d=Bd(Od(d,o,3,l,.02,.6,1.4),o,3,l)),a.push(new Yn("RootDelta.position",h,d))}e[n]=new Jn(n,(o-1)/r.fps,a),e[n].meta={loop:l,hit:r.hit||[],reach:r.reach||0,pos:r.pos||[],rm:r.rm||null,fps:r.fps}}return e}function Hd(s,t,e,i,n=1){let r=s.names.indexOf(i);if(r<0||!s.ibm)return null;let a=new Dt().fromArray(s.ibm,r*16),o=a.clone().invert(),l=rs(s.jo),c=rs(s.we),h=new Ht().setFromMatrix4(a),u=new C,d=[],p=[],f=new C;for(let H=0;H<s.n;H++){let it=0;for(let at=0;at<4;at++)l[H*4+at]===r&&(it+=c[H*4+at]);it<128||(u.set(t[H*3],t[H*3+1],t[H*3+2]).applyMatrix4(a),d.push(H),p.push(u.clone()),f.add(u))}if(d.length<30)return null;let x=f.clone().divideScalar(d.length).normalize(),g=new C(0,1,0).applyMatrix3(h),m=g.addScaledVector(x,-g.dot(x)).normalize(),v=new C(0,0,1).applyMatrix3(h),y=new C().crossVectors(x,m).normalize();y.dot(v)<0&&y.negate();let b=0,S=p.map(H=>{let it=H.dot(x);return it>b&&(b=it),it}),w=.47*b,_=.68*b,M=.85*b,R=.012*b/.12,A=p.filter((H,it)=>S[it]<w).map(H=>H.dot(m)).sort((H,it)=>H-it),P=A.length?A[A.length>>1]:0,L=H=>(H=Math.max(0,Math.min(1,H)),H*H*(3-2*H)),U=p.filter((H,it)=>S[it]>w*.7&&S[it]<w*1.02).map(H=>H.dot(y)).sort((H,it)=>H-it),D=H=>U.length?U[Math.min(U.length-1,Math.floor(U.length*H))]:0,z=(D(.04)+D(.96))/2,V=Math.max(.02,(D(.96)-D(.04))/2),G=new Ht().setFromMatrix4(o),Q=new C,N=(H,it,at,j)=>{let ot=H.dot(x),wt=L((ot-(at-R))/(2*R));if(wt<=0)return;let It=j*wt,gt=Math.cos(It),Ft=Math.sin(It),me=ot-at,kt=H.dot(m)-P;H.addScaledVector(x,me*gt+kt*Ft-me).addScaledVector(m,-me*Ft+kt*gt-kt);let Kt=it.dot(x),Yt=it.dot(m);it.addScaledVector(x,Kt*gt+Yt*Ft-Kt).addScaledVector(m,-Kt*Ft+Yt*gt-Yt)};d.forEach((H,it)=>{let at=p[it];Q.set(e[H*3],e[H*3+1],e[H*3+2]).applyMatrix3(h).normalize();{let j=at.dot(x),ot=L((j-w*.82)/(w*.5)),wt=at.dot(y)-z;ot>0&&Math.abs(wt)>V&&at.addScaledVector(y,-Math.sign(wt)*(Math.abs(wt)-V)*.82*ot)}N(at,Q,M,1*n),N(at,Q,_,1.35*n),N(at,Q,w,1.3*n),at.applyMatrix4(o),t[H*3]=at.x,t[H*3+1]=at.y,t[H*3+2]=at.z,Q.applyMatrix3(G).normalize(),e[H*3]=Q.x,e[H*3+1]=Q.y,e[H*3+2]=Q.z});let B=(.73*b-w)*.5;return{c:x.clone().multiplyScalar(w+B*.25).addScaledVector(m,P-B*.95),f:x,d:m,t:y,L:b}}var th=(()=>{let t=new Uint8Array(256),e=(n,r,a)=>{let o=Math.max(0,Math.min(1,(a-n)/(r-n)));return o*o*(3-2*o)};for(let n=0;n<64;n++){let r=n/63,a=255*(.16+.5*e(.46,.56,r)+.34*e(.7,.82,r));t.set([a,a,a,255],n*4)}let i=new Hi(t,64,1,hi);return i.minFilter=i.magFilter=Ue,i.needsUpdate=!0,i})(),dn={rim:{value:new C(.8,.8,.85)},rimDir:{value:new C(-.5,.5,-.6)},px:{value:new nt(1/960,1/540)},line:{value:1.5}};function Lb(s,t,e){let i=new Map,n=new Uint32Array(e),r=[];for(let o=0;o<e;o++){let l=s[o*3]*4294967296+s[o*3+1]*65536+s[o*3+2],c=i.get(l);c===void 0&&(c=r.length/3,i.set(l,c),r.push(0,0,0)),n[o]=c;for(let h=0;h<3;h++)r[c*3+h]+=t[o*3+h]}let a=new Float32Array(e*3);for(let o=0;o<e;o++){let l=n[o]*3,c=Math.hypot(r[l],r[l+1],r[l+2])||1;for(let h=0;h<3;h++)a[o*3+h]=r[l+h]/c}return a}function Db(s,t,e,i,n,r){let a=new Map,o=new Uint32Array(n),l=0;for(let d=0;d<n;d++){let p=s[d*3]*4294967296+s[d*3+1]*65536+s[d*3+2],f=a.get(p);f===void 0&&a.set(p,f=l++),o[d]=f}let c=new Float32Array(l*3);for(let d=0;d<n;d++)for(let p=0;p<3;p++)c[o[d]*3+p]=t[d*3+p];let h=new Float32Array(l*3);for(let d=0;d<14;d++){let p=new Float32Array(c.length);for(let f=0;f<i.length;f+=3){let x=o[i[f]]*3,g=o[i[f+1]]*3,m=o[i[f+2]]*3;for(let v=0;v<3;v++){let y=c[x+v]+c[g+v]+c[m+v];p[x+v]+=y,p[g+v]+=y,p[m+v]+=y}}for(let f=0;f<p.length;f+=3){let x=Math.hypot(p[f],p[f+1],p[f+2])||1;p[f]/=x,p[f+1]/=x,p[f+2]/=x}c=p,d===4&&h.set(c)}let u=new Float32Array(n*3);for(let d=0;d<n;d++){let p=o[d]*3,f=r[d],x=[0,0,0];for(let m=0;m<3;m++)x[m]=e[d*3+m]*(.3*(1-f)+.06*f)+h[p+m]*.7*(1-f)+c[p+m]*.94*f;let g=Math.hypot(x[0],x[1],x[2])||1;for(let m=0;m<3;m++)u[d*3+m]=x[m]/g}return u}var eh=.036,Gd={mj:-.018,bh:-.0115,ng:.019,mask:.006};function Fb(s,t,e,i,n){let r=new Float32Array(e*3),a=i.x-eh,o=i.y+Gd[n],l=40,c=new Float32Array(l*l).fill(-9);if(Gd[n]===void 0)return r;let h=u=>[(s[u*3]-a)/(2*eh),(s[u*3+1]-o)/(2*eh)];for(let u=0;u<e;u++){let[d,p]=h(u);if(r[u*3]=d,r[u*3+1]=p,d<0||p<0||d>=1||p>=1||s[u*3+2]<i.z)continue;let f=(p*l|0)*l+(d*l|0);s[u*3+2]>c[f]&&(c[f]=s[u*3+2])}for(let u=0;u<e;u++){let d=r[u*3],p=r[u*3+1];if(d<0||p<0||d>=1||p>=1||s[u*3+2]<i.z||t[u*3+2]<.05)continue;let f=c[(p*l|0)*l+(d*l|0)],x=f-s[u*3+2];r[u*3+2]=Math.max(0,Math.min(1,(.009-x)/.005))*Math.min(1,t[u*3+2]*4)}return r}var Nb=new le().setFromAxisAngle(new C(1,0,0),-.16),Ub=new le().setFromAxisAngle(new C(1,0,0),-.12),bl=class{constructor(t,e,i={}){let n=t,r=new _e,a=Ki(Uint16Array,n.pos),o=new Float32Array(n.n*3);for(let N=0;N<n.n;N++)for(let B=0;B<3;B++)o[N*3+B]=n.min[B]+a[N*3+B]/65535*(n.max[B]-n.min[B]);let l=Ki(Int8Array,n.nor),c=new Float32Array(n.n*3);for(let N=0;N<c.length;N++)c[N]=l[N]/127;let h=i.sword&&(i.sword.len||.46)>.05,u=h&&i.fist!==!1?Hd(n,o,c,"RightHand"):null;u&&Hd(n,o,c,"LeftHand",.42),r.setAttribute("position",new $t(o,3)),r.setAttribute("normal",new $t(c,3)),r.setAttribute("uv",new $t(Ki(Uint16Array,n.uv),2,!0)),r.setAttribute("skinIndex",new $t(new Uint16Array(rs(n.jo)),4)),r.setAttribute("skinWeight",new $t(Ki(Uint8Array,n.we),4,!0)),r.setIndex(new $t(n.idx32?Ki(Uint32Array,n.idx):Ki(Uint16Array,n.idx),1));let d=n.names.map(N=>{let B=new Ps;return B.name=N,B});n.names.forEach((N,B)=>{let H=n.rest[B],it=d[B];it.position.set(H[0],H[1],H[2]),it.quaternion.set(H[3],H[4],H[5],H[6]),it.scale.set(H[7],H[8],H[9]),n.parent[B]>=0&&d[n.parent[B]].add(it)});let p=n.ibm?n.names.map((N,B)=>new Dt().fromArray(n.ibm,B*16)):void 0;this.skeleton=new Is(d,p),this.root=new Oe,this.lean=new Oe,this.root.add(this.lean),this.rootDelta=new Oe,this.rootDelta.name="RootDelta",this.lean.add(this.rootDelta),d.filter((N,B)=>n.parent[B]<0).forEach(N=>this.rootDelta.add(N));let x=i.ink;this.mat=new Us(x?{color:1512207,gradientMap:th}:{map:e,gradientMap:th,side:Vi}),!x&&e&&(e.colorSpace=we,e.flipY=!1);let g=this.drag={value:new C},m=i.hem===void 0?.12:i.hem,v=this.hangU={a:{value:new C},l:{value:new C},r:{value:new C}},y=new Float32Array(n.n*3);if(n.cloth){let N=rs(n.cloth);for(let B=0;B<n.n;B++)y[B*3]=N[B*3]/255,y[B*3+1]=N[B*3+1]/510,y[B*3+2]=N[B*3+2]/510}else for(let N=0;N<n.n;N++){let B=o[N*3],H=o[N*3+1],it=o[N*3+2],at=(j,ot,wt)=>{let It=Math.max(0,Math.min(1,(wt-j)/(ot-j)));return It*It*(3-2*It)};y[N*3]=at(.52,m+.02,H)*at(m-.05,m+.01,H)*at(.05,.13,Math.hypot(B,it))}let b=Lb(a,c,n.n),S=r.index.array,w=new Float32Array(n.n),_=new Float32Array(n.n);{let N=n.names.indexOf("Head"),B=rs(n.jo),H=rs(n.we),it=new C;n.ibm&&it.setFromMatrixPosition(new Dt().fromArray(n.ibm,N*16).invert());for(let at=0;at<n.n;at++){let j=0;for(let ot=0;ot<4;ot++)B[at*4+ot]===N&&(j+=H[at*4+ot]);_[at]=j/255,w[at]=j>128&&c[at*3+2]>.1&&o[at*3+2]>it.z?1:0}r.setAttribute("aFace",new $t(i.face?Fb(o,c,n.n,it,i.faceKey):new Float32Array(n.n*3),3))}r.setAttribute("aHd",new $t(_,1)),r.setAttribute("aCloth",new $t(y,3)),r.setAttribute("aSN",new $t(b,3)),c.set(Db(a,b,c,S,n.n,w)),this.ex={value:new ce(0,0,0,.3)},this.exT={n:-1,w:0,t:0},this.blink=1+Math.random()*3,i.face&&(i.face.colorSpace=we,i.face.flipY=!0,i.face.anisotropy=4,i.face.needsUpdate=!0),this.clothBones=n.clothBones||[null,null],this.flash={value:new ce(1,1,1,0)};let M=(N,B=0)=>{N.uniforms.uDrag=g,N.uniforms.uHa=v.a,N.uniforms.uSL=v.l,N.uniforms.uSR=v.r,N.vertexShader=`attribute vec3 aCloth;
uniform vec3 uDrag, uHa, uSL, uSR;
`+N.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed += uDrag * aCloth.x + uHa * aCloth.y + (position.x > 0.0 ? uSL : uSR) * aCloth.z;`).replace("#include <project_vertex>",`#include <project_vertex>
 { float hk = min(1.0, aCloth.x * 3.0); vec4 fz = projectionMatrix * (mvPosition + vec4(0.0, 0.0, .045 * hk`+[""," - .016 - .045 * hk"," - .021 - .045 * hk"][B]+", 0.0)); gl_Position.z = fz.z / fz.w * gl_Position.w; }")},R=this.flash,A=N=>B=>{M(B,N),Object.assign(B.uniforms,{uRim:dn.rim,uRimD:dn.rimDir,uFl:R,uEx:this.ex,uFace:{value:i.face||null}});let H=!!i.face&&!N;H&&(B.vertexShader=`attribute vec3 aFace; varying vec3 vFace;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFace = aFace;`)),H&&(B.fragmentShader=`varying vec3 vFace; uniform sampler2D uFace; uniform vec4 uEx;
`+B.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 fq = clamp(vFace.xy, .004, .996); fq.x /= 3.0; float fz = vFace.z * step(.001, vFace.x) * step(vFace.x, .999) * step(.001, vFace.y) * step(vFace.y, .999); vec2 fdx = dFdx(vFace.xy) * vec2(.3333, 1.0), fdy = dFdy(vFace.xy) * vec2(.3333, 1.0);
 if (fz > 0.0) for (int k = 0; k < 3; k++) { float w = (k == 0 ? uEx.x : k == 1 ? uEx.y : uEx.z) * fz; if (w > .003) { vec4 e = textureGrad(uFace, fq + vec2(float(k) / 3.0, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, e.rgb, w * e.a); } }`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * uEx.w * vFace.z;
#include <opaque_fragment>`)),B.fragmentShader=`uniform vec3 uRim, uRimD; uniform vec4 uFl;
`+B.fragmentShader.replace("#include <opaque_fragment>",`float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); float rs = clamp(dot(normal, uRimD) * .8 + .35, 0.0, 1.0); float rl = dot(diffuseColor.rgb, vec3(.3, .59, .11)); outgoingLight += uRim * diffuseColor.rgb * (.25 + .85 * smoothstep(.02, .3, rl)) * smoothstep(.46, .82, fr * rs + fr * fr * .1); outgoingLight += uFl.rgb * uFl.w * (diffuseColor.rgb * 1.5 + .06 + fr * fr * .9);
#include <opaque_fragment>`)};this.mat.onBeforeCompile=A(0),this.mat.customProgramCacheKey=()=>"body"+(i.face?1:0)+(x?1:0),this.mesh=new zi(r,this.mat),this.mesh.bind(this.skeleton,new Dt),this.mesh.frustumCulled=!1,this.root.add(this.mesh);let P=N=>{if(!N)return r;let B=new _e;return Object.keys(r.attributes).forEach(H=>B.setAttribute(H,r.attributes[H])),B.setIndex(new $t(n.idx32?Ki(Uint32Array,N):Ki(Uint16Array,N),1)),B},L=new Pe(x?{color:8002580,side:Se}:{map:e,color:2760476,side:Se});if(L.onBeforeCompile=N=>{M(N,2),N.uniforms.uPx=dn.px,N.uniforms.uLn=dn.line,N.vertexShader=`attribute vec3 aSN; attribute float aHd; uniform vec2 uPx; uniform float uLn;
`+N.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        vec3 vn = normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz); vec2 on = normalize((projectionMatrix * vec4(vn, 0.0)).xy / uPx + 1e-5); float wd = uLn * clamp(1.9 / max(.5, -mvPosition.z) + .28, .55, 1.5) * (1.0 - .5 * aHd);
        gl_Position.xy += on * uPx * 2.0 * wd * gl_Position.w;`)},this.outline=new zi(P(n.lod&&n.lodL),L),this.outline.bind(this.skeleton,new Dt),this.outline.frustumCulled=!1,this.root.add(this.outline),!x){let N=new Us({map:e,gradientMap:th,side:Se,color:14472922});N.onBeforeCompile=A(1),N.customProgramCacheKey=()=>"lining";let B=this.lining=new zi(this.outline.geometry,N);B.bind(this.skeleton,new Dt),B.frustumCulled=!1,this.root.add(B)}let U=new zi(P(n.lod&&n.lodS),new Pe({colorWrite:!1,depthWrite:!1}));U.bind(this.skeleton,new Dt),U.frustumCulled=!1,U.castShadow=!0;let D=new ks({side:xe});D.onBeforeCompile=N=>M(N),U.customDepthMaterial=D,this.caster=U,this.root.add(U),this.subs=[this.outline.geometry,U.geometry].filter(N=>N!==r),this.ghosts=[],this.ghostCol=i.ghost||10475775,this.ghostGeo=r,this.ghostInv=this.skeleton.boneInverses,this.mixer=new Xr(this.lean),this.actions={},this.cur=null,this.bone=Object.fromEntries(d.map(N=>[N.name,N])),this.height=n.max[1]-n.min[1];let z=kd(i.sword||{}),V=z.group,G=z.blade,Q=z.len;if(u){let N=i.tilt===void 0?1:i.tilt,B=u.t.clone().multiplyScalar(Math.cos(N)).addScaledVector(u.f,Math.sin(N)).normalize(),H=B.clone().negate(),it=u.f.clone().addScaledVector(B,-u.f.dot(B)).normalize(),at=new C().crossVectors(it,H);V.quaternion.setFromRotationMatrix(new Dt().makeBasis(at,it,H)),V.position.copy(u.c)}else V.position.set(-.035,-.012,0);this.sword=V,this.blade=G,this.swordLen=Q+.045,this.grip=u,this.bone.RightHand&&this.bone.RightHand.add(V),this.tassel=h&&z.tassel?new xl(this.root,z.anchor,z.tassel):null,this.S=z,this.tip=new C,this.base=new C,this.lf=[],this.trn=0,this.swing=!1,this.gz=0,this.nk=0,this.foe=null,this.neck0=this.bone.Neck?this.bone.Neck.position.clone():null,this.hipY=.5,this.aim=0,this.y=0,this.kn=0,this.knT=0,this.knD=.5,this.nod=0,this.meet=null,this.brT=Math.random()*6,this.brW=0,this.x=0,this.z=0,this.face=1,this.kx=0,this.kv=0,this.kz=0,this.kzv=0,this.tilt=0,this.tiltV=0}ghost(t,e=.3,i=.2){let n=this.ghosts.find(o=>o.t>=o.ttl);if(!n){if(this.ghosts.length>=7)return;let o=new Pe({color:this.ghostCol,transparent:!0,opacity:0,depthWrite:!1,blending:Li});o.onBeforeCompile=h=>{h.vertexShader=`varying vec3 vGN, vGV;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vGN = normalize(normalMatrix * objectNormal); vGV = -mvPosition.xyz;`),h.fragmentShader=`varying vec3 vGN, vGV;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a *= .25 + 2.4 * pow(1.0 - abs(dot(normalize(vGN), normalize(vGV))), 1.6);`)};let l=new Is(this.skeleton.bones,this.ghostInv);l.update=()=>{},l.computeBoneTexture();let c=new zi(this.outline.geometry,o);c.bind(l,new Dt),c.bindMode="detached",c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=-1,n={me:c,sk:l,t:1,ttl:0},this.ghosts.push(n),t.add(c)}let r=n.sk.boneMatrices,a=new Dt;this.skeleton.bones.forEach((o,l)=>{a.multiplyMatrices(o.matrixWorld,this.ghostInv[l]),a.toArray(r,l*16)}),n.sk.boneTexture.needsUpdate=!0,n.t=0,n.ttl=e,n.op=i,n.me.visible=!0}shroud(t,e,i=.6){let n=this.shU={uAmp:{value:i},uK:{value:0},uT:{value:0},uHot:{value:new Pt(e)}},r=new Pe({color:t,side:Se,transparent:!0,depthWrite:!1,blending:Li});r.onBeforeCompile=o=>{Object.assign(o.uniforms,n);let l=`float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }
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
#include <opaque_fragment>`)};let a=this.shell=new zi(this.outline.geometry,r);return a.bind(this.skeleton,new Dt),a.frustumCulled=!1,a.renderOrder=2,a.visible=!1,this.root.add(a),n}setClips(t){let e=new Set;for(let i in t){let n=this.mixer.clipAction(t[i]);n.clampWhenFinished=!0,n.setLoop(t[i].meta.loop===2?al:t[i].meta.loop?rl:sl,1/0),this.actions[i]=n,t[i].tracks.forEach(r=>e.add(r.name.split(".")[0]))}this.chan=[...e].map(i=>{let n=i==="RootDelta"?this.rootDelta:this.bone[i];if(!n)return null;let r=i!=="RootDelta";return{o:n,isQ:r,br:i==="Spine1"?1:i==="Spine2"?.7:i==="Head"?-1.1:0,nod:i==="Neck"?.5:i==="Head"?.6:0,lift:i==="Neck"?Nb:i==="Head"?Ub:null,lim:i==="Head"?.9:i==="Neck"?.62:0,clip:r?n.quaternion.clone():n.position.clone(),out:r?n.quaternion.clone():n.position.clone(),pre:r?n.quaternion.clone():n.position.clone(),prev:r?n.quaternion.clone():n.position.clone(),ax:new C,c:null}}).filter(Boolean),this.it={t:0,T:0},this.lastDt=1/60}play(t,e=.15,i=1,n=0){let r=this.actions[t];if(!r)return null;let a=this.bone.Hips?this.bone.Hips.matrixWorld.elements[13]/(this.root.scale.x||1)-this.y:.5,o=Math.max(0,Math.min(1,(this.hipY-.09-a)/.16)),l=this.cur,c=e>0&&l&&this.chan?Math.max(Math.min(.42,Math.max(.1,e*1.6)),e>=.12?o*.52:0):0;return l&&l!==r&&l.stop(),r.reset(),r.time=n,r.setEffectiveTimeScale(i),r.setEffectiveWeight(1),r.play(),this.cur=r,this.curName=t,this.rmA=null,this.at0=n,c&&!this.sampling?this.inertialize(r,n,i,c):this.it&&(this.it.T=0,this.velOK=!1,this.velN=0),r}inertialize(t,e,i,n){let r=.016666666666666666,a=this.chan,o=[],l=[],c=y=>a.forEach((b,S)=>{y[S]=b.isQ?b.o.quaternion.clone():b.o.position.clone()});t.time=e,this.mixer.update(0),c(o),t.time=e+r*i,this.mixer.update(0),c(l),t.time=e,this.mixer.update(0);let h=new le,u=new C,d=new C,p=Math.max(1/240,this.lastDt),f=(y,b,S,w)=>{h.copy(y).multiply(b.clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w)),M=2*Math.acos(Math.min(1,h.w));return _<1e-6?w.set(0,0,0):w.set(h.x/_,h.y/_,h.z/_).multiplyScalar(M/S)};a.forEach((y,b)=>{let S,w;if(y.isQ){h.copy(y.pre).multiply(o[b].clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w));if(S=2*Math.acos(Math.min(1,h.w)),_<1e-6||S<1e-5){y.c=null;return}y.ax.set(h.x/_,h.y/_,h.z/_),f(y.pre,y.prev,p,u),f(l[b],o[b],r,d),w=u.sub(d).dot(y.ax)}else{let _=y.pre.clone().sub(o[b]);if(S=_.length(),S<1e-6){y.c=null;return}y.ax.copy(_).divideScalar(S),w=y.pre.clone().sub(y.prev).divideScalar(p).sub(l[b].clone().sub(o[b]).divideScalar(r)).dot(y.ax)}y.c={x0:S,v0:w}});let x=0,g=0;a.forEach(y=>{y.c&&y.isQ&&(x+=y.c.x0,g+=y.c.v0)});let m=this.velOK&&x>1e-6?Math.min(0,Math.max(-5/n,g/x)):0,v=Math.max(0,(-8*m*n-20)/(n*n));a.forEach(y=>{if(!y.c)return;let b=y.c.x0,S=m*b,w=v*b;y.c={x0:b,v0:S,a0:w,T:n,A:-(w*n*n+6*S*n+12*b)/(2*n**5),B:(3*w*n*n+16*S*n+30*b)/(2*n**4),C:-(3*w*n*n+12*S*n+20*b)/(2*n**3)}}),this.it.t=0,this.it.T=n}pose(t){this.it.T>0&&!this.sampling&&(this.it.t+=t,this.it.t>=this.it.T&&(this.it.T=0));let e=this.it,i=this.sampling&&this.sampleIt!==void 0,n=e.T>0&&(!this.sampling||i),r=i?Math.max(0,this.sampleIt):e.t,a=this._qo||(this._qo=new le);{let h=this.cur,u=h&&(h.paused||h.getClip().meta.loop===0&&h.time>=h.getClip().duration-.02);this.brW+=((u?1:0)-this.brW)*Math.min(1,t*3),this.brT+=t*2.3}let o=Math.sin(this.brT)*.026*this.brW,l=this._x1||(this._x1=new C(1,0,0)),c=this._qb||(this._qb=new le);for(let h of this.chan){let u=h.o,d=h.isQ?u.quaternion:u.position;d.equals(h.out)||h.clip.copy(d),h.prev.copy(h.pre);let p=0;if(n&&h.c){let f=h.c;r<f.T&&(p=((((f.A*r+f.B)*r+f.C)*r+f.a0/2)*r+f.v0)*r+f.x0)}if(h.isQ){if(p?(a.setFromAxisAngle(h.ax,p),h.pre.copy(a).multiply(h.clip)):h.pre.copy(h.clip),d.copy(h.pre),h.lift&&d.multiply(h.lift),(h.br&&o||h.nod&&this.nod)&&d.multiply(c.setFromAxisAngle(l,(h.br||0)*o+(h.nod||0)*this.nod)),h.lim){let f=Math.min(1,Math.abs(d.w)),x=2*Math.acos(f);if(x>h.lim){let g=h.lim+(x-h.lim)*.25,m=Math.sin(g/2)/(Math.sin(x/2)||1),v=d.w<0?-1:1;d.set(d.x*m*v,d.y*m*v,d.z*m*v,Math.cos(g/2))}}}else h.pre.copy(h.clip),p&&h.pre.addScaledVector(h.ax,p),d.copy(h.pre);h.out.copy(d)}t>0&&(this.lastDt=t,this.velN=(this.velN||0)+1,this.velOK=this.velN>=2)}breakSword(t=.48){if(!this.S||!this.S.snap)return null;this.root.updateMatrixWorld(!0);let e=this.blade.matrixWorld.clone(),i=this.S.snap(t);return this.swordLen=i.Lk,this.root.updateMatrixWorld(!0),{geo:i.frag,mat:i.mat,matrix:e.multiply(new Dt().makeTranslation(0,0,i.fragZ))}}kick(t){this.kv+=t}tip_(t){this.tiltV+=t}express(t,e=.8,i=1){this.exT.n=t,this.exT.t=e,this.exT.w=i}update(t){this.lean.position.y=this.lean.position.z=0,this.kn!==this.knT&&(this.kn+=Math.max(-t/this.knD,Math.min(t/this.knD,this.knT-this.kn)));{let n=this.ex.value,r=this.exT,a=r.t>0;r.t-=t,this.blink-=t,this.blink<-.13&&(this.blink=1.6+Math.random()*3.4);let o=this.blink<0&&!(a&&r.n!==0)?1:0,l=(c,h,u)=>c+(h-c)*(1-Math.exp(-t*u));n.x=l(n.x,a&&r.n===0?r.w:0,a?22:7),n.y=l(n.y,a&&r.n===1?r.w:0,a?26:6),n.z=l(n.z,Math.max(o,a&&r.n===2?r.w:0),o||a?34:24)}this.mixer.update(t),this.chan&&this.pose(t);let e=5.5;this.kv+=(-e*e*this.kx-2*e*this.kv)*t,this.kx+=this.kv*t;let i=8;if(this.tiltV+=(-i*i*this.tilt-2*i*this.tiltV)*t,this.tilt+=this.tiltV*t,this.root.position.set(this.x+this.kx,this.y,this.z),this.root.rotation.y=(this.face>0?Math.PI/2:-Math.PI/2)+this.aim+this.trn,this.lean.rotation.x=-this.tilt,this.root.updateMatrixWorld(!0),!this.sampling&&this.chan&&(this.foe&&this.open(t),this.posture(t),this.ready(t),this.gaze(t),this.neckLim(),this.fling&&this.flung(),this.trem>.001&&this.tremble(t),this.feet(t),this.kn>.001&&this.kneeling(),this.meet&&this.arm(t)),!this.sampling&&t>0){let n=this.bone.Hips,r=this._hw||(this._hw=new C);r.setFromMatrixPosition(n.matrixWorld),(!this._hl||this._hl.distanceTo(r)>.7)&&(this._hl=r.clone(),this._hv=new C);let a=95,o=11,l=Math.max(1,Math.ceil(t/.012)),c=t/l;for(let u=0;u<l;u++)this._hv.addScaledVector(r.clone().sub(this._hl),a*c).multiplyScalar(Math.max(0,1-o*c)),this._hl.addScaledVector(this._hv,c);let h=this._hl.clone().sub(r).clampLength(0,.11);h.y*=.5,this.drag.value.copy(h.applyQuaternion(this.root.getWorldQuaternion(new le).invert()).divideScalar(this.root.scale.x||1)),this.hang(t);for(let u of this.ghosts)if(u.t<u.ttl){u.t+=t;let d=Math.min(1,u.t/u.ttl);u.me.material.opacity=u.op*(1-d)*(1-d),u.me.visible=d<1}}this.tassel&&!this.sampling&&this.tassel.update(t,this.sword.visible&&this.root.visible),this.tip.set(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld),this.base.set(0,0,-this.swordLen*.02).applyMatrix4(this.blade.matrixWorld)}open(t){let e=this.bone.Spine2.matrixWorld.elements,i=Math.hypot(e[8],e[10]);if(t<=0)return;this.dash&&(this.trn*=Math.exp(-t*20));let n=0;if(!this.swing&&!this.dash&&!this.down&&this.curName!=="roll"&&this.curName!=="hop"&&i>.35){let a=Math.atan2(e[8],e[10])-this.trn-(this.face>0?Math.PI/2:-Math.PI/2),o=(this.face>0?-1:1)*Math.atan2(Math.sin(a),Math.cos(a)),l=-.42,c=1.15,h=o<l?l-o:o>c?c-o:0;n=(this.face>0?-1:1)*Math.max(-1.9,Math.min(1.9,h))}let r=1-Math.exp(-t*(this.swing?13:9));this.trn+=(n-this.trn)*r,Math.abs(this.trn)<1e-4&&(this.trn=0)}posture(t){let e=this.bone,i=this.root.scale.x||1,n=C,r=d=>new n().setFromMatrixPosition(e[d].matrixWorld),a=this.swing&&!(this.curName==="broad"&&this.cur.time>.82)||this.down||this.kn>.001||this.nod>.2||["fall","roll","heavy","duck"].includes(this.curName);if(this.pw=(this.pw||0)+((a?0:1)-(this.pw||0))*(1-Math.exp(-t*(a?16:11))),this.pw<.01)return;let o=r("Hips"),l=Math.max(0,this.hipY*.74-(o.y-this.y)/i)*this.pw;if(l>.004){let d=["Left","Right"].map(f=>r(f+"Foot")),p=["Left","Right"].map(f=>r(f+"Leg"));this.lean.position.y+=l,this.lean.updateMatrixWorld(!0),["Left","Right"].forEach((f,x)=>{let g=r(f+"UpLeg");d[x].y>this.y+.14*i||this.leg(e[f+"UpLeg"],e[f+"Leg"],e[f+"Foot"],d[x],p[x].sub(g).add(new n(this.face*.2*i,0,0)))}),this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}let c=r("Neck").sub(r("Hips")).normalize(),h=Math.acos(Math.max(-1,Math.min(1,c.y))),u=.42;if(h>u){let d=new n(0,1,0).lerp(c,.5).normalize(),p=this.curName==="broad"||this.curName==="leap",f=new n(c.x,0,c.z).normalize(),x=u+(h-u)*(p?.1:.3);p&&f.multiplyScalar(.35).add(new n(this.face*.65,0,.1)).normalize(),d.set(f.x*Math.sin(x),Math.cos(x),f.z*Math.sin(x));let g=r("RightHand"),m=r("RightForeArm").sub(r("RightArm"));if(this.turn(e.Spine,c,d,this.pw),e.RightHand&&this.sword.visible){let v=r("RightHand");this.leg(e.RightArm,e.RightForeArm,e.RightHand,g.lerp(v,.3),m)}this.keep(/^(Spine|RightArm|RightForeArm|RightHand)$/)}}ready(t){let e=this.swing||this.down||this.kn>.001||this.dash||["fall","roll","hop","heavy","reel","hit","stagger"].includes(this.curName);if(this.rd=(this.rd||0)+((this.rdT&&!e?1:0)-(this.rd||0))*(1-Math.exp(-t*(e?14:7))),this.rd<.01)return;let i=this.bone,n=C,r=this.root.scale.x||1,a=f=>new n().setFromMatrixPosition(i[f].matrixWorld),o=/^idle|^stand$|^focus$/.test(this.curName),l=["Left","Right"].map(f=>a(f+"Foot")),c=["Left","Right"].map(f=>a(f+"Leg"));this.lean.position.y-=(o?.05:.025)*this.rd,this.lean.position.z=-(o?.05:.02)*this.rd,this.lean.updateMatrixWorld(!0),["Left","Right"].forEach((f,x)=>{if(l[x].y>this.y+.14*r)return;let g=a(f+"UpLeg");this.leg(i[f+"UpLeg"],i[f+"Leg"],i[f+"Foot"],l[x],c[x].sub(g).add(new n(this.face*.2*r,0,0)))}),this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/);let h=this.foe;if(!o||!h||this.meet||!this.sword.visible||!h.sword.visible)return;let u=a("RightArm"),d=new n(0,0,-this.swordLen*.3).applyMatrix4(this.blade.matrixWorld),p=h.tip.clone();p.x=u.x+this.face*Math.max(.25,(p.x-u.x)*this.face),p.y=Math.max(u.y-.3,Math.min(u.y+.28,p.y)),this.turn(i.RightArm,d.sub(u),p.sub(u),.5*this.rd,.75),this.keep(/^RightArm$/)}flung(){let{d:t,k:e}=this.fling;if(e<.01)return;let i=this.bone,n=C,r=l=>new n().setFromMatrixPosition(i[l].matrixWorld),a=r("LeftArm").sub(r("RightArm")).normalize(),o=(l,c,h)=>t.clone().multiplyScalar(l).add(new n(0,c,0)).addScaledVector(a,h);for(let[l,c]of[["Left",1],["Right",-1]]){let h=(u,d,p)=>this.turn(i[u],r(d).sub(r(u)),p,e);h(l+"Arm",l+"ForeArm",o(.75,.5-.16*c,.55*c)),h(l+"ForeArm",l+"Hand",o(.9,.75,.12*c)),h(l+"UpLeg",l+"Leg",o(1,.12+.2*c,.2*c)),h(l+"Leg",l+"Foot",o(.75,-.5+.3*c,.06*c))}this.keep(/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/)}neckLim(){let t=!1;for(let[e,i]of[["Neck",.95],["Head",1.12]]){let n=this.bone[e].quaternion,r=2*Math.acos(Math.min(1,Math.abs(n.w)));r>i&&(n.slerp(this._q1||(this._q1=new le),1-i/r),t=!0)}t&&(this.bone.Neck.updateMatrixWorld(!0),this.keep(/^(Neck|Head)$/))}tremble(){let t=this.brT*9,e=this.bone.RightForeArm,i=this._qt||(this._qt=new le),n=this._et||(this._et=new Qe);n.set(Math.sin(t*2.3)*.03*this.trem,Math.sin(t*3.1+1)*.035*this.trem,Math.sin(t*2.7+2)*.03*this.trem),e.quaternion.multiply(i.setFromEuler(n)),e.updateMatrixWorld(!0),this.keep(/^RightForeArm$/)}gaze(t){let e=this.bone.Neck,i=this.bone.Head,n=this.foe,r=C;if(!e||!i)return;let a=["hit","reel","heavy","fall","stagger","roll"].includes(this.curName),o=this.nod>.2||this.kn>.3||this.noGaze?0:a?.15:1;this.gz+=(o-this.gz)*(1-Math.exp(-t*(a?20:7)));let l=i.matrixWorld.elements,c=(this.bone.LeftArm.matrixWorld.elements[13]+this.bone.RightArm.matrixWorld.elements[13])/2,h=this.root.scale.x||1,u=Math.max(0,Math.min(1,(.075-(l[13]-c)/h)/.045));if(this.nk+=(u-this.nk)*(1-Math.exp(-t*10)),e.position.copy(this.neck0).multiplyScalar(1+.3*this.nk),e.updateMatrixWorld(!0),this.gz<.01)return;let d=new r().setFromMatrixPosition(i.matrixWorld),p=new r;if(n&&n.root.visible&&!this.away?(p.setFromMatrixPosition(n.bone.Head.matrixWorld).sub(d),p.x*this.face<.05&&p.set(this.face,0,0)):p.set(this.face,0,0),p.lengthSq()<1e-4)return;p.normalize(),p.z+=.16,p.y=Math.max(-.32,Math.min(.3,p.y))+.02,p.normalize();let f=()=>new r().setFromMatrixColumn(i.matrixWorld,2).normalize(),x=f().angleTo(p);if(x>2.3)return;let g=this.gz*(1-Math.max(0,(x-1.5)/.8)),m=1.05;this.turn(e,f(),p.clone(),g*.45,m*.5),this.turn(i,f(),p.clone(),g*.9,m*.75);let v=f(),y=new r().setFromMatrixColumn(i.matrixWorld,1),b=new r(0,1,0).addScaledVector(v,-v.y),S=y.addScaledVector(v,-y.dot(v));b.lengthSq()>.05&&S.lengthSq()>.05&&this.turn(i,S,b,g*.6,.6),this.keep(/^(Neck|Head)$/)}hang(t){let[e,i]=this.clothBones,n=C;if(!e&&!i)return;let r=this._hj||(this._hj=[[e,"a",.1,.78],[i&&"Left"+i,"l",.13,.82],[i&&"Right"+i,"r",.13,.82]].filter(u=>u[0]&&this.bone[u[0]]).map(([u,d,p,f])=>({b:this.bone[u],u:d,L:p,k:f,d:new n(0,-1,0),v:new n,p:null,pv:new n,q0:this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone[u])]}))),a=this.root.getWorldQuaternion(this._rq||(this._rq=new le)).invert(),o=this._w1||(this._w1=new n),l=this._w2||(this._w2=new n),c=this._w3||(this._w3=new n),h=this._m1||(this._m1=new Dt);for(let u of r){o.setFromMatrixPosition(u.b.matrixWorld),(!u.p||u.p.distanceTo(o)>.6)&&(u.p=o.clone(),u.pv.set(0,0,0)),l.copy(o).sub(u.p).divideScalar(Math.max(t,1/240)).clampLength(0,9),u.p.copy(o),u.pv.lerp(l,.6),c.set(0,-1,0).addScaledVector(u.pv,u.u==="a"?-.24:-.42),c.x+=(this.windX||0)*.5;{let g=Math.hypot(c.x,c.z),m=u.u==="a"?1.5:3;g>m&&(c.x*=m/g,c.z*=m/g),c.y>-.2&&(c.y=-.2)}c.normalize();let d=130,p=11,f=Math.max(1,Math.ceil(t/.01)),x=t/f;for(let g=0;g<f;g++)u.v.addScaledVector(l.copy(c).sub(u.d),d*x).multiplyScalar(Math.max(0,1-p*x)),u.d.addScaledVector(u.v,x),u.d.lengthSq()>1e-6&&u.d.normalize();l.set(0,-1,0).transformDirection(h.multiplyMatrices(u.b.matrixWorld,u.q0)),c.copy(u.d).sub(l).multiplyScalar(u.k*(u.u==="a"?1:1-.85*this.kn)),this.hangU[u.u].value.copy(c.applyQuaternion(a))}}leg(t,e,i,n,r){let a=C,o=le,l=new a().setFromMatrixPosition(t.matrixWorld),c=new a().setFromMatrixPosition(e.matrixWorld),h=new a().setFromMatrixPosition(i.matrixWorld),u=i.getWorldQuaternion(new o),d=l.distanceTo(c),p=c.distanceTo(h),f=n.clone().sub(l),x=Math.min(f.length(),(d+p)*.998);f.normalize(),n=l.clone().addScaledVector(f,x);let g=r.clone().addScaledVector(f,-r.dot(f)).normalize(),m=Math.max(-1,Math.min(1,(d*d+x*x-p*p)/(2*d*x||1))),v=l.clone().addScaledVector(f,d*m).addScaledVector(g,d*Math.sqrt(1-m*m));this.turn(t,c.sub(l),v.sub(l)),c.setFromMatrixPosition(e.matrixWorld),h.setFromMatrixPosition(i.matrixWorld),this.turn(e,h.sub(c),n.sub(c)),i.quaternion.copy(e.getWorldQuaternion(new o).invert().multiply(u)),i.updateMatrixWorld(!0)}turn(t,e,i,n=1,r=9){let a=le,o=new a().setFromUnitVectors(e.normalize(),i.normalize()),l=2*Math.acos(Math.min(1,Math.abs(o.w)));n*=Math.min(1,r/(l||1)),n<1&&o.slerp(new a,1-n);let c=t.parent.getWorldQuaternion(new a);t.quaternion.premultiply(c).premultiply(o).premultiply(c.invert()),t.updateMatrixWorld(!0)}keep(t){for(let e of this.chan)e.isQ&&t.test(e.o.name)&&e.out.copy(e.o.quaternion)}kneel(t=1,e=.5){this.knT=t,this.knD=e}kneeling(){let t=C,e=this.root.scale.x,i=this.kn*this.kn*(3-2*this.kn),n=this.bone,r=g=>new t().setFromMatrixPosition(n[g].matrixWorld),a=this.root.rotation.y,o=new t(Math.sin(a),0,Math.cos(a)),l=new t(0,1,0),c=g=>r(g+"Foot").sub(r("Hips")).dot(o),h=this.knF||(this.knF=c("Left")>c("Right")?"Left":"Right"),u=h==="Left"?"Right":"Left",d=r("LeftUpLeg").distanceTo(r("LeftLeg")),p=r("LeftLeg").distanceTo(r("LeftFoot")),f={};for(let g of["Left","Right"])f[g]=r(g+"Foot");let x=Math.min(r("LeftUpLeg").y,r("RightUpLeg").y);this.lean.position.y=Math.min(0,(d*.99+.035*e+this.y-x)*i)/e,this.lean.updateMatrixWorld(!0);for(let g of[h,u]){let m=n[g+"UpLeg"],v=n[g+"Leg"],y=n[g+"Foot"],b=r(g+"UpLeg"),S=r(g+"Leg").sub(b).normalize(),w=g===h?b.clone().addScaledVector(o,d*.86).setY(this.y+.05*e):b.clone().addScaledVector(o,-p*.82).setY(this.y+.045*e),_=S.lerp(g===h?o.clone().addScaledVector(l,.5):o.clone().addScaledVector(l,-.9),i);this.leg(m,v,y,f[g].lerp(w,i),_),g===u&&this.turn(y,o.clone(),o.clone().multiplyScalar(.25).addScaledVector(l,-1),i*.9)}this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}arm(t){let e=this.meet,i=C;e.t=(e.t||0)+t;let n=e.t<e.a?e.t/e.a:e.hold?1:1-(e.t-e.a)/e.b;if(n<=0){this.meet=null;return}let r=n*n*(3-2*n),a=this.bone.RightArm,o=this.bone.RightForeArm;if(!a||!this.sword.visible)return;let l=()=>[new i(0,0,this.swordLen*.3).applyMatrix4(this.blade.matrixWorld),new i(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld)],c=e.at();if(c){for(let h=0;h<3;h++){let[u,d]=l(),p,f;if(c.isVector3)p=c.clone(),f=e.tip?d:u.clone().lerp(d,.6);else{let m=9;for(let v=0;v<=12;v++){let y=c[0].clone().lerp(c[1],v/12),b=d.clone().sub(u),S=u.clone().addScaledVector(b,Math.max(0,Math.min(1,y.clone().sub(u).dot(b)/(b.lengthSq()||1)))),w=y.distanceTo(S)+Math.abs(v/12-.55)*.05;w<m&&(m=w,p=y,f=S)}}let x=h===1?o:a,g=new i().setFromMatrixPosition(x.matrixWorld);this.turn(x,f.clone().sub(g),p.clone().sub(g),r,e.lim||.5)}this.keep(/^Right(Arm|ForeArm)$/)}}feet(t){let e=C,i=le,n=this.root.scale.x||1,r=this._ft||(this._ft=[0,1].map(()=>({on:!1,L:new e,o:new e,t:1}))),a=this.down||this.fling||this.kn>0||["fall","roll","leap","stagger","broad"].includes(this.curName),o=this.root.position.x;this._rx!==void 0&&Math.abs(o-this._rx)>.4&&r.forEach(h=>{h.on=!1,h.t=1}),this._rx=o;let l=this._fv||(this._fv=Array.from({length:8},()=>new e)),c=this._fq||(this._fq=Array.from({length:4},()=>new i));["Left","Right"].forEach((h,u)=>{let d=this.bone[h+"UpLeg"],p=this.bone[h+"Leg"],f=this.bone[h+"Foot"],x=r[u];if(!d||!p||!f)return;let[g,m,v,y,b,S,w,_]=l;g.setFromMatrixPosition(d.matrixWorld),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(f.matrixWorld),(x.h===void 0||v.y<x.h)&&(x.h=Math.max(.02*n,v.y));let M=v.y<x.h+.045*n,R=Math.hypot(v.x-x.L.x,v.z-x.L.z);if(a){x.on=!1,x.t=1;return}if(x.on&&(v.y>x.h+.075*n||R>.15*n)&&(x.on=!1,x.t=0,x.o.set(x.L.x-v.x,0,x.L.z-v.z),x.lift=v.y>x.h+.05*n?0:Math.min(.06,R*.35)*n),!x.on&&x.t<1&&(x.t=Math.min(1,x.t+t/.17)),!x.on&&x.t>=1&&M&&(x.on=!0,x.L.copy(v)),x.on)y.set(x.L.x,v.y,x.L.z);else if(x.t<1){let B=x.t,H=1-B*B*B*(10-15*B+6*B*B);y.copy(v).addScaledVector(x.o,H),y.y+=Math.sin(Math.PI*B)*(x.lift||0)}else return;if(y.distanceToSquared(v)<1e-7)return;let A=g.distanceTo(m),P=m.distanceTo(v);b.copy(y).sub(g);let L=b.length(),U=(A+P)*.998;if(b.divideScalar(L||1),L>U&&(L=U,y.copy(g).addScaledVector(b,L)),S.copy(m).sub(g),S.addScaledVector(b,-S.dot(b)),S.lengthSq()<1e-8)return;S.normalize();let D=Math.max(-1,Math.min(1,(A*A+L*L-P*P)/(2*A*L||1)));w.copy(g).addScaledVector(b,A*D).addScaledVector(S,A*Math.sqrt(1-D*D));let[z,V,G,Q]=c;f.getWorldQuaternion(G);let N=(B,H,it)=>{z.setFromUnitVectors(H.normalize(),it.normalize()),B.parent.getWorldQuaternion(V),B.quaternion.premultiply(V).premultiply(z).premultiply(V.invert()),B.updateMatrixWorld(!0)};N(d,_.copy(m).sub(g),b.copy(w).sub(g)),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(f.matrixWorld),N(p,_.copy(v).sub(m),b.copy(y).sub(m)),p.getWorldQuaternion(Q),f.quaternion.copy(Q.invert().multiply(G)),f.updateMatrixWorld(!0),this._lc||(this._lc=this.chan.filter(B=>/^(Left|Right)(UpLeg|Leg|Foot)$/.test(B.o.name)));for(let B of this._lc)B.out.copy(B.o.quaternion)})}dispose(){(this.subs||[]).forEach(t=>t.dispose()),this.shell&&this.shell.material.dispose(),this.lining&&this.lining.material.dispose(),this.ghosts.forEach(t=>{t.me.removeFromParent(),t.me.material.dispose(),t.sk.dispose()}),this.mesh.geometry.dispose(),this.mat.dispose(),this.mat.map&&this.mat.map.dispose()}};var Wd="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",vl={transparent:!0,depthWrite:!1,blending:xo,blendSrc:Kr,blendDst:Ws,blendSrcAlpha:Kr,blendDstAlpha:Ws};function ji(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let r=new _i(n);return i&&(r.colorSpace=we),r}var as=s=>()=>(s=(s*9301+49297)%233280)/233280,qt={dot:0,spark:1,petal:2,maple:3,bamboo:4,snow:5,smoke:6,drop:7,shard:8,blossom:9},kb=()=>ji(512,512,s=>{let t=(n,r)=>{s.save(),s.beginPath(),s.rect(n%4*128,(n>>2)*128,128,128),s.clip(),s.translate(n%4*128+64,(n>>2)*128+64),r(),s.restore()},e=(n,r)=>{let a=s.createRadialGradient(0,0,0,0,0,n);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},i=as(9);t(0,()=>{s.fillStyle=e(60,[[0,"#fff"],[.35,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128)}),t(1,()=>{s.scale(1,.2),s.fillStyle=e(60,[[0,"#fff"],[.5,"rgba(255,255,255,.9)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-320,128,640)}),t(2,()=>{let n=s.createLinearGradient(0,-50,0,50);n.addColorStop(0,"#fff"),n.addColorStop(1,"#d9a9b6"),s.fillStyle=n,s.beginPath(),s.moveTo(0,50),s.bezierCurveTo(-52,14,-34,-52,-6,-44),s.lineTo(0,-34),s.lineTo(8,-45),s.bezierCurveTo(36,-50,50,14,0,50),s.fill()}),t(3,()=>{s.fillStyle="#fff",s.beginPath();for(let n=0;n<7;n++){let r=-Math.PI/2+(n-3)*.62,a=[26,40,48,56,48,40,26][n];s.lineTo(Math.cos(r-.2)*20,Math.sin(r-.2)*20+8),s.lineTo(Math.cos(r-.07)*a*.8,Math.sin(r-.07)*a*.8+8),s.lineTo(Math.cos(r)*a,Math.sin(r)*a+8),s.lineTo(Math.cos(r+.1)*a*.72,Math.sin(r+.1)*a*.72+8)}s.lineTo(3,14),s.lineTo(4,54),s.lineTo(-3,54),s.lineTo(-3,14),s.fill(),s.strokeStyle="rgba(70,30,10,.4)",s.lineWidth=2;for(let n=1;n<6;n++){let r=-Math.PI/2+(n-3)*.62;s.beginPath(),s.moveTo(0,14),s.lineTo(Math.cos(r)*40,Math.sin(r)*40+8),s.stroke()}}),t(4,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-58,0),s.quadraticCurveTo(-10,-17,58,0),s.quadraticCurveTo(-10,15,-58,0),s.fill(),s.strokeStyle="rgba(20,50,40,.5)",s.beginPath(),s.moveTo(-56,0),s.lineTo(54,0),s.stroke()}),t(5,()=>{for(let n=0;n<6;n++){let r=(i()-.5)*26,a=(i()-.5)*26;s.save(),s.translate(r,a),s.fillStyle=e(34,[[0,"rgba(255,255,255,.85)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(6,()=>{for(let n=0;n<22;n++){s.save(),s.translate((i()-.5)*58,(i()-.5)*58);let r=14+i()*18;s.fillStyle=e(r,[[0,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(7,()=>{s.fillStyle="#fff",s.beginPath(),s.ellipse(8,0,26,18,0,0,7),s.fill(),s.beginPath(),s.moveTo(8,-17),s.quadraticCurveTo(-34,-5,-56,0),s.quadraticCurveTo(-34,5,8,17),s.fill()}),t(8,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-40,8),s.lineTo(-6,-26),s.lineTo(42,-8),s.lineTo(18,24),s.fill(),s.fillStyle="rgba(0,0,0,.35)",s.beginPath(),s.moveTo(-40,8),s.lineTo(18,24),s.lineTo(-2,0),s.fill()}),t(9,()=>{for(let n=0;n<5;n++){s.rotate(1.2566);let r=s.createRadialGradient(0,-30,4,0,-30,34);r.addColorStop(0,"#fff"),r.addColorStop(1,"#e8a0b0"),s.fillStyle=r,s.beginPath(),s.ellipse(0,-31,23,27,0,0,7),s.fill()}s.fillStyle="#ffe28a",s.beginPath(),s.arc(0,0,9,0,7),s.fill()})}),_l=class{constructor(t,e=900){this.max=e;let i=a=>new Float32Array(e*a);this.pos=i(3),this.vel=i(3),this.col=i(4),this.par=i(4),this.mix=i(3),this.life=i(1).fill(-1),this.ttl=i(1),this.grav=i(1),this.drag=i(1),this.amb=new Uint8Array(e),this.base=i(1),this.spin=i(1),this.grow=i(1),this.s0=i(1),this.flip=i(1);let n=new qr;n.setAttribute("position",new $t(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=(a,o,l)=>{let c=new wn(o,l);return c.setUsage(ia),n.setAttribute(a,c),c};this.dirty=[r("iPos",this.pos,3),r("iVel",this.vel,3),r("iCol",this.col,4),r("iPar",this.par,4),r("iMix",this.mix,3)],n.instanceCount=0,this.g=n,this.mat=new Re(Object.assign({},vl,{uniforms:{map:{value:kb()}},vertexShader:`attribute vec3 iPos, iVel, iMix; attribute vec4 iCol, iPar; varying vec2 vU; varying vec4 vC; varying float vA;
        void main(){ vec4 mv = viewMatrix * vec4(iPos, 1.0); float z = -mv.z, s = min(iPar.x, z * .16); vec2 q = position.xy;
          if (iPar.w > 0.0) { vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz; float sp = length(v.xy); vec2 d = sp > 1e-3 ? v.xy / sp : vec2(1.0, 0.0); mv.xy += d * q.x * (s + min(sp * iPar.w, 1.1)) + vec2(-d.y, d.x) * q.y * s; }
          else { q.x *= iMix.z; float c = cos(iPar.y), n = sin(iPar.y); mv.xy += mat2(c, n, -n, c) * q * s; }
          float t = iPar.z; vec2 cell = vec2(mod(t, 4.0), 3.0 - floor(t / 4.0)); vU = (cell + position.xy * .96 + .5) / 4.0; vC = vec4(pow(iCol.rgb, vec3(2.2)) * iMix.y, iCol.a * smoothstep(.4, 1.0, z)); vA = iMix.x; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vU; varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); float a = t.a * vC.a; if (a < .003) discard; gl_FragColor = vec4(t.rgb * vC.rgb * a, a * (1.0 - vA)); }"})),this.points=new Tt(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.cursor=0}spawn(t,e,i,n,r,a=0,o=0,l=0,c={}){let h=this.cursor;for(let u=0;u<this.max&&!(this.life[h]<0);u++)h=(h+1)%this.max;return this.cursor=(h+1)%this.max,this.pos.set(t,h*3),this.vel.set(e,h*3),this.col.set(i,h*4),this.life[h]=0,this.ttl[h]=r,this.grav[h]=a,this.drag[h]=o,this.amb[h]=l,this.base[h]=i[3],this.s0[h]=n*.62,this.grow[h]=c.grow||0,this.spin[h]=c.spin||0,this.flip[h]=c.flip||0,this.par.set([n*.62,c.rot===void 0?Math.random()*6.283:c.rot,c.tile||0,c.stretch||0],h*4),this.mix.set([c.add===void 0?0:c.add,c.glow||1,1],h*3),h}kill(t){this.life[t]=-1,this.col[t*4+3]=0}burst(t,e,i){for(let n=0;n<e;n++){let r=Math.random()*6.283,a=Math.acos(2*Math.random()-1),o=i.speed*(.25+Math.random()*1),l=i.dir||[0,0,0],c=i.jit||0;this.spawn([t.x+(Math.random()-.5)*c,t.y+(Math.random()-.5)*c,t.z+(Math.random()-.5)*c],[Math.sin(a)*Math.cos(r)*o+l[0]*(.5+Math.random()),Math.abs(Math.cos(a))*o*(i.up===void 0?1:i.up)+l[1]*(.5+Math.random()),Math.sin(a)*Math.sin(r)*o+l[2]],i.color,i.size*(.6+Math.random()*.8),i.ttl*(.5+Math.random()*.8),i.grav||0,i.drag||0,0,i)}}update(t,e=0){let i=this.pos,n=this.vel,r=this.col,a=0;for(let o=0;o<this.max;o++){if(this.life[o]<0)continue;this.life[o]+=t;let l=this.life[o]/this.ttl[o],c=o*3;if(l>=1){this.life[o]=-1,r[o*4+3]=0,i[c+1]=-99;continue}n[c+1]-=this.grav[o]*t;let h=Math.exp(-this.drag[o]*t);n[c]*=h,n[c+1]*=h,n[c+2]*=h;let u=this.amb[o],d=u?e+Math.sin(this.life[o]*2+o)*.1:0;i[c]+=(n[c]+d)*t,i[c+1]+=n[c+1]*t,i[c+2]+=(n[c+2]+(u?Math.cos(this.life[o]*1.7+o*2)*.06:0))*t,i[c+1]<.012&&n[c+1]<0&&this.par[o*4+2]>1&&(i[c+1]=.012,n[c]*=.82,n[c+2]*=.82,n[c+1]=0,this.spin[o]*=.8,this.flip[o]*=.9),this.par[o*4+1]+=this.spin[o]*t,this.par[o*4]=this.s0[o]*(1+this.grow[o]*this.life[o]),this.mix[c+2]=this.flip[o]?Math.cos(this.life[o]*this.flip[o]+o)*.85+.15:1,r[o*4+3]=this.base[o]*(u?Math.min(1,l*6)*Math.min(1,(1-l)*6):1-l*l),a=o+1}this.g.instanceCount=a,this.dirty.forEach(o=>{o.needsUpdate=!0})}clear(){this.life.fill(-1),this.g.instanceCount=0}dispose(){this.g.dispose(),this.mat.uniforms.map.value.dispose(),this.mat.dispose(),this.points.removeFromParent()}},Ob=()=>{let s=ji(512,128,(t,e,i)=>{let n=as(41);t.fillStyle="#000",t.fillRect(0,0,e,i);for(let r=0;r<420;r++){let a=n()*i,o=n()*e,l=60+n()*380,c=.05+n()*.22;t.strokeStyle="rgba(255,255,255,"+c+")",t.lineWidth=.6+n()*3.2;for(let h of[0,-e])t.beginPath(),t.moveTo(o+h,a),t.lineTo(o+h+l,a+(n()-.5)*3),t.stroke()}},!1);return s.wrapS=Ri,s},qd=null,nh=()=>qd||(qd=Ob()),yl=class{constructor(t){this.scene=t,this.items=[],this.pool=[],this.mat=new Re(Object.assign({},vl,{side:xe,uniforms:{uC:{value:new Pt},uA:{value:1},uG:{value:1},uE:{value:0},uDark:{value:0},uS:{value:0},map:{value:nh()}},vertexShader:"attribute vec2 uv2; varying vec2 vU; void main(){ vU = uv2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uC; uniform float uA, uG, uE, uDark, uS; uniform sampler2D map; varying vec2 vU;
        void main(){ float x = clamp(vU.x, 0.0, 1.0), y = clamp(vU.y, 0.0, 1.0); float b = texture2D(map, vec2(x * .55 + uS, y)).r, al = pow(x, 1.25);
          float edge = 1.0 - smoothstep(.94, 1.0, y), core = exp(-pow((y - .9) / .055, 2.0)) * smoothstep(0.0, .45, x), body = smoothstep(.3, .92, y) * edge;
          float br = smoothstep(.18 + (1.0 - x) * .5 + uE, .55 + (1.0 - x) * .4 + uE, b + y * .28 + x * .18);
          float w = body * br * al * (1.0 - uE), k = core * al * (1.0 - uE * uE);
          vec3 lit = uC * w * .26 * uG + mix(uC, vec3(1.0), .7) * k * 1.4 * uG; float ink = uDark * clamp(w * 1.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(lit, vec3(.012, .008, .02) * ink + uC * (k * 1.5 + w * (1.0 - br) * .3) * uG, uDark) * uA, clamp(mix(w * .2 + k * .5, ink * .74, uDark), 0.0, 1.0) * uA); }`}))}add(t,e,i,n={}){let r=i.length+2,a=new _e;a.setAttribute("position",new $t(new Float32Array(r*6),3).setUsage(ia)),a.setAttribute("uv2",new $t(new Float32Array(r*4),2).setUsage(ia));let o=[];for(let u=0;u<r-1;u++){let d=u*2;o.push(d,d+1,d+2,d+1,d+3,d+2)}a.setIndex(o),a.setDrawRange(0,0);let l=this.pool.pop()||this.fresh(),c=l.uniforms;c.uC.value.set(n.color===void 0?16777215:n.color),c.uA.value=n.a||1,c.uG.value=n.glow||1,c.uDark.value=n.dark?1:0,c.uE.value=0,c.uS.value=Math.random();let h=new Tt(a,l);h.frustumCulled=!1,h.renderOrder=5,this.scene.add(h),this.items.push({f:t,clip:e,pts:i,mesh:h,stop:n.stop,tail:n.tail||.15,tau:i[0].t,e:0,wo:new C,wi:new C,cool:this.next=!this.next})}fresh(){let t=this.mat.clone();return t.uniforms.map.value=nh(),t}update(t,e=t){for(let i=this.items.length-1;i>=0;i--){let n=this.items[i],r=n.f,a=n.pts;n.tau=r.curName===n.clip&&r.cur?r.cur.time:n.tau+t;let o=Math.min(n.tau,n.stop,a[a.length-1].t);(n.tau>o+1e-4||r.curName===n.clip&&r.cur&&r.cur.paused)&&(n.e+=Math.max(t,e*.55)/.2),n.mesh.material.uniforms.uE.value=Math.min(1,n.e);let l=Math.max(a[0].t,n.tau-n.tail,n.tau>o?o-n.tail+(n.tau-o)*1.2:-1);if(l>=o-1e-4||n.e>=1){n.tau>a[0].t+.01?(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),this.pool.push(n.mesh.material),this.items.splice(i,1)):n.mesh.geometry.setDrawRange(0,0);continue}let c=x=>{let g=0;for(;g<a.length-2&&a[g+1].t<x;)g++;let m=a[g],v=a[g+1],y=Math.max(0,Math.min(1,(x-m.t)/(v.t-m.t||1)));return[m.o.clone().lerp(v.o,y),m.i.clone().lerp(v.i,y)]},h=[c(l)];for(let x of a)x.t>l&&x.t<o&&h.push([x.o,x.i]);h.push(c(o));let u=r.root.matrixWorld,d=n.mesh.geometry.attributes.position.array,p=n.mesh.geometry.attributes.uv2.array,f=h.length;for(let x=0;x<f;x++){n.wo.copy(h[x][0]).applyMatrix4(u),n.wi.copy(h[x][1]).applyMatrix4(u),d.set([n.wi.x,n.wi.y,n.wi.z,n.wo.x,n.wo.y,n.wo.z],x*6);let g=x/(f-1);p.set([g,0,g,1],x*4)}n.mesh.geometry.attributes.position.needsUpdate=!0,n.mesh.geometry.attributes.uv2.needsUpdate=!0,n.mesh.geometry.setDrawRange(0,(f-1)*6)}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.items.length=0,this.pool.forEach(t=>t.dispose()),this.pool.length=0}warm(){let t=this.pool.pop()||this.fresh();return this.pool.push(t),[t]}},Bb=()=>ji(256,256,(s,t,e)=>{s.translate(t/2,e/2);for(let i=0;i<26;i++){let n=96+i*.9,r=.05+i*.012;s.strokeStyle="rgba(255,255,255,"+r+")",s.lineWidth=26-i,s.lineCap="round",s.beginPath(),s.arc(-18+i*.5,0,n,-1.15,1.15),s.stroke()}}),ih=s=>ji(256,256,(t,e,i)=>{let n=as(s);t.fillStyle="#0b0908",t.translate(e/2,i/2);for(let r=0;r<26;r++){let a=n()*6.283,o=n()*n()*80,l=26*(1-o/110)*(.4+n());t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,l*1.5,l*(.5+n()*.4),a,0,6.283),t.fill()}for(let r=0;r<46;r++){let a=n()*6.283,o=50+n()*72;t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,2+n()*8,1+n()*3,a,0,6.283),t.fill()}}),Xd=s=>ji(512,512,(t,e)=>{let i=as(s);t.translate(e/2,e/2);for(let r=0;r<22;r++){let a=r/22*6.283+(i()-.5)*.25,o=r%5===0?236:70+i()*120,l=r%5===0?.034:.02+i()*.03,c=t.createLinearGradient(0,0,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.6,"rgba(255,255,255,.7)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(Math.cos(a-1.57)*o*l,Math.sin(a-1.57)*o*l),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.lineTo(Math.cos(a+1.57)*o*l,Math.sin(a+1.57)*o*l),t.fill()}let n=t.createRadialGradient(0,0,0,0,0,62);n.addColorStop(0,"#fff"),n.addColorStop(.4,"rgba(255,255,255,.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-90,-90,180,180)}),zb=()=>ji(128,128,(s,t,e)=>{let i=s.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"#fff"),i.addColorStop(.2,"rgba(255,255,255,.55)"),i.addColorStop(.5,"rgba(255,255,255,.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}),Hb=()=>ji(512,64,(s,t,e)=>{for(let i=0;i<3;i++){let n=[12,5,2][i],r=s.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,255,255,"+[.25,.7,1][i]+")"),r.addColorStop(.72,"rgba(255,255,255,"+[.25,.8,1][i]+")"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.beginPath(),s.moveTo(0,e/2),s.quadraticCurveTo(t*.6,e/2-n*2,t,e/2),s.quadraticCurveTo(t*.6,e/2+n*2,0,e/2),s.fill()}}),Gb=()=>ji(512,512,(s,t,e)=>{let i=as(3);s.translate(t/2,e/2);for(let n=0;n<130;n++){let r=196+i()*46,a=i()*6.283,o=.3+i()*1.5;s.strokeStyle="rgba(255,255,255,"+(.06+i()*.26)+")",s.lineWidth=.8+i()*5,s.beginPath(),s.arc(0,0,r,a,a+o),s.stroke()}}),Kd=s=>ji(512,512,(t,e,i)=>{let n=as(s);t.translate(e/2,i/2);let r=(o,l,c,h,u,d)=>{let p=o,f=l;t.lineCap="round";for(let x=0;x<d;x++){c+=(n()-.5)*.8;let g=h/d,m=p+Math.cos(c)*g,v=f+Math.sin(c)*g;t.lineWidth=Math.max(.6,u*(1-x/d)),t.beginPath(),t.moveTo(p,f),t.lineTo(m,v),t.stroke(),u>2&&n()<.42&&r(m,v,c+(n()<.5?-1:1)*(.5+n()*.6),h*.38,u*.55,4),p=m,f=v}},a=9;for(let[o,l]of[["rgba(255,255,255,.2)",3],["rgba(10,7,6,.92)",0]]){let c=n;t.save(),t.translate(l*.6,l),t.strokeStyle=o;let h=as(s+5);for(let u=0;u<a;u++)r(Math.cos(u/a*6.283)*8,Math.sin(u/a*6.283)*8,u/a*6.283+(h()-.5)*.4,130+h()*110,9,9);t.restore()}t.fillStyle="rgba(10,7,6,.85)",t.beginPath();for(let o=0;o<11;o++){let l=o/11*6.283,c=16+n()*18;t.lineTo(Math.cos(l)*c,Math.sin(l)*c)}t.fill()}),Vb={ring:1,crack:1},jd={splat:1,crack:1,gash:1},Ml=class{constructor(t){this.scene=t,this.items=[],this.pool={},this.tex={crescent:Bb(),ring:Gb(),flare:zb(),cut:Hb(),star:[Xd(5),Xd(23)],splat:[ih(7),ih(31),ih(113)],crack:[Kd(3),Kd(57)]},this.tex.gash=this.tex.cut,this.plane=new Ae(1,1),this.tex.blob=ji(128,128,(e,i,n)=>{let r=e.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(0,0,0,.6)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(0,0,i,n)})}add(t,e,i={}){let n=this.mat(t,!!i.front),r=this.tex[t];n.map=Array.isArray(r)?r[Math.random()*r.length|0]:r,n.color.set(i.color===void 0?16777215:i.color).multiplyScalar(jd[t]?1:i.glow||1.8),n.opacity=0;let a=new Tt(this.plane,n),o=!!Vb[t];a.position.copy(e),a.renderOrder=t==="splat"?3:t==="crack"?-8:6,o&&(a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.283),a.scale.setScalar(.001),this.scene.add(a);let l=i.follow;this.items.push({mesh:a,kind:t,follow:l,fx0:l?l.x+l.kx:0,px:e.x,t:-(i.delay||0),ttl:i.ttl||.3,s0:i.s0===void 0?.3:i.s0,s1:i.s1||1.2,sx:i.sx||1,thin:i.thin||0,roll:i.roll===void 0?Math.random()*6.283:i.roll,a:i.a===void 0?1:i.a,hold:i.hold||0,flat:o})}mat(t,e){let i=t+(e?"F":""),n=this.pool[i]||(this.pool[i]=[]),r=this.tex[t],a=n.pop()||new Pe({map:Array.isArray(r)?r[0]:r,transparent:!0,depthWrite:!1,depthTest:t!=="splat"&&!e,blending:jd[t]?Cn:Li,side:xe});return a.userData.key=i,a}give(t){(this.pool[t.userData.key]||(this.pool[t.userData.key]=[])).push(t)}warm(){let t=[];for(let e of["crescent","ring","splat","star","flare","cut","crack","gash"])for(let i of[!1,!0]){let n=this.mat(e,i);this.give(n),t.push(n)}return t}update(t,e){for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];if(n.t+=t,n.t<0)continue;let r=n.t/n.ttl;if(r>=1){this.scene.remove(n.mesh),this.give(n.mesh.material),this.items.splice(i,1);continue}let a=1-Math.pow(1-r,4),o=n.s0+(n.s1-n.s0)*a;n.mesh.scale.set(o*n.sx,o*(n.kind==="cut"||n.kind==="gash"?.125:1)*(n.thin?Math.max(.02,1-r*n.thin):1),1);let l=n.hold?Math.min(1,(1-r)/(1-n.hold)):n.kind==="splat"?Math.min(1,(1-r)*2.2):1-r*r;n.mesh.material.opacity=n.a*l,n.follow&&(n.mesh.position.x=n.px+(n.follow.x+n.follow.kx-n.fx0)),n.flat||(n.mesh.quaternion.copy(e.quaternion),n.mesh.rotateZ(n.roll))}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.material.dispose();this.items.length=0;for(let t in this.pool)this.pool[t].forEach(e=>e.dispose());this.pool={},new Set(Object.values(this.tex).flat()).forEach(t=>t.dispose())}},wl=class{constructor(t){this.scene=t,this.items=[],this.t={value:0}}mk(t,e,i={}){return new Re(Object.assign({},vl,{side:xe,uniforms:Object.assign({uT:this.t,map:{value:nh()},uK:{value:0},uC:{value:new Pt(16777215)},uC2:{value:new Pt(16777215)}},e),vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT, uK; uniform vec3 uC, uC2; uniform sampler2D map; ${Wd} ${t}`},i))}push(t,e,i){t.frustumCulled=!1,t.renderOrder=6,this.scene.add(t);let n={mesh:t,t:0,ttl:e,fn:i};return this.items.push(n),i(0,0,n),n}wind(t,e,i,n,r={}){let o=r.n||4,l=Math.sign(e-t)||1,c=Math.abs(e-t);for(let h=0;h<o;h++){let u=new _e,d=new Float32Array(264),p=new Float32Array(176),f=[],x=h/o*6.283+(r.ph||0),g=(r.r||.42)*(.75+h%3*.22),m=(r.w||.13)*(1.3-h%2*.5),v=r.turns||1.35;for(let b=0;b<44;b++){let S=b/43,w=x+S*6.283*v,_=g*(.35+.65*Math.sin(Math.min(1,S*1.35)*Math.PI*.72));for(let M of[0,1]){let R=_+(M-.5)*m*Math.sin(S*Math.PI);d.set([t+l*c*(S+(M-.5)*.03),i+Math.sin(w)*R,Math.cos(w)*R],(b*2+M)*3),p.set([S,M],(b*2+M)*2)}if(b){let M=b*2;f.push(M-2,M-1,M,M-1,M+1,M)}}u.setAttribute("position",new $t(d,3)),u.setAttribute("uv",new $t(p,2)),u.setIndex(f);let y=this.mk("void main(){ float hd = uK * 1.75, x = vU.x; float a = smoothstep(hd, hd - .06, x) * smoothstep(hd - .85, hd - .1, x); float b = texture2D(map, vec2(x * 1.1 - uT * .9, vU.y)).r; float e = sin(vU.y * 3.1416); a *= e * smoothstep(.12, .5, b + e * .22) * (1.0 - smoothstep(.75, 1.0, uK)) * smoothstep(.7, 1.9, vD); gl_FragColor = vec4(mix(uC * .75, vec3(.92, .98, 1.0), b * b * .5) * a * .85, a * .3); }");y.uniforms.uC.value.set(n),this.push(new Tt(u,y),(r.ttl||.7)+h*.05,b=>{y.uniforms.uK.value=b})}}lance(t,e,i,n={}){let r=this.mk("void main(){ float x = vU.x, y = abs(vU.y - .5) * 2.0; float hd = min(1.0, uK * 5.0), fo = 1.0 - smoothstep(.35, 1.0, uK); float n = nn(vec2(x * 7.0 - uT * 16.0, vU.y * 5.0)), taper = smoothstep(0.0, .16, x) * (1.0 - smoothstep(.86, 1.0, x)); float w = (.5 + n * .3) * taper * fo; float core = 1.0 - smoothstep(w * .22, w * .4 + .001, y), body = 1.0 - smoothstep(w * .35, w + .001, y); float a = smoothstep(hd, hd - .04, x); float s = smoothstep(.45, .8, texture2D(map, vec2(x * 1.4 - uT * 3.0, vU.y)).r + .2) * (1.0 - y) * fo; gl_FragColor = vec4((vec3(1.0, .96, .86) * core * 1.9 + uC * body * 1.3 + uC * s * .6) * a, (core * .5 + body * .2) * a); }");r.uniforms.uC.value.set(i);let a=e.clone().sub(t),o=a.length(),l=new Ae(o,n.w||.75,1,1),c=new Tt(l,r);c.position.copy(t).lerp(e,.5),c.quaternion.setFromUnitVectors(new C(1,0,0),a.normalize());let h=new Tt(l,r);h.rotation.x=Math.PI/2,h.frustumCulled=!1,h.renderOrder=6,c.add(h),this.push(c,n.ttl||.55,u=>{r.uniforms.uK.value=u})}pillar(t,e,i={}){let n=i.h||1.8,r=(Math.random()*90).toFixed(2),a=this.mk("void main(){ float y = vU.y, X = (vU.x - .5) * 2.0, up = smoothstep(0.0, .16, uK), fo = smoothstep(.4, 1.0, uK); X += (nn(vec2(y * 2.2 - uT * 3.0, "+r+")) - .5) * (.15 + y * .9) + (nn(vec2(y * 6.0 - uT * 6.5, "+r+" + 7.0)) - .5) * .32 * y; float w = (.66 * pow(max(0.0, 1.0 - y), .62) + .16 * exp(-y * 14.0)) * (1.0 - fo * .45); float d = 1.0 - abs(X) / (w + .001); float n = nn(vec2(X * 3.4 + "+r+", y * 4.2 - uT * 6.0)) * .62 + nn(vec2(X * 8.0, y * 10.0 - uT * 11.0 + "+r+")) * .38; float f = d * .95 + (n - .5) * 1.5 - fo * 1.15 - smoothstep(up * 1.1 - .22, up * 1.1, y) * 2.0; f -= smoothstep(.05, 0.0, y - (.5 - abs(X) * .5) * .06 + (n - .5) * .05) * 1.2; float a = smoothstep(.05, .13, f), b = smoothstep(.36, .44, f), c = smoothstep(.72, .84, f + (1.0 - y) * .1); vec3 k = mix(vec3(.2, .008, .012), uC * 1.15, b); k = mix(k, vec3(2.1, 1.15, .5), c); gl_FragColor = vec4(k * a, a * mix(.72, .9, b)); }");a.uniforms.uC.value.set(e);let o=new Ae(i.w||.8,n);o.translate(0,n/2,0);let l=new Tt(o,a);l.position.copy(t),this.push(l,i.ttl||.7,(c,h,u)=>{a.uniforms.uK.value=c,this.cam&&(l.rotation.y=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z))})}aura(t,e,i){let n=this.mk("void main(){ vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); float n = nn(vec2(p.x * 3.2, p.y * 3.0 - uT * 2.3)) * .6 + nn(vec2(p.x * 7.5 + 3.0, p.y * 6.5 - uT * 4.1)) * .4; float w = .46 * sqrt(max(0.0, 1.0 - p.y)) * (.72 + .28 * smoothstep(0.0, .15, p.y)) + (n - .5) * .5 * p.y; float d = abs(p.x) - w; float edge = exp(-abs(d) * 9.0) * smoothstep(.98, .5, p.y + (1.0 - n) * .4), in_ = smoothstep(0.0, -.35, d) * smoothstep(1.0, .3, p.y); float a = (edge * n * n * .8 + in_ * n * .4) * smoothstep(0.0, .06, p.y) * uK; gl_FragColor = vec4(mix(uC2, uC, smoothstep(.25, .8, n)) * a * 1.5, a * .3); }");n.uniforms.uC.value.set(e),n.uniforms.uC2.value.set(i||e);let r=new Ae(1.05,1.75);r.translate(0,.84,0);let a=new Tt(r,n),o={k:0,want:0};return this.push(a,1e9,(l,c)=>{if(o.k+=(o.want-o.k)*(1-Math.exp(-5*c)),n.uniforms.uK.value=o.k*.5,a.visible=o.k>.01,t.shU&&(t.shU.uK.value=o.k,t.shU.uT.value=this.t.value,t.shell.visible=o.k>.02),!this.cam)return;let h=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z),u=t.conf.scale;a.scale.setScalar(u*1.12),a.rotation.y=h,a.position.set(t.x+t.kx-Math.sin(h)*.7,0,t.z-Math.cos(h)*.7)}),this.items[this.items.length-1].mesh.renderOrder=1,o}dome(t,e,i={}){let n=new Re(Object.assign({},vl,{side:xe,uniforms:{uT:this.t,uK:{value:0},uC:{value:new Pt(e)}},vertexShader:"varying vec3 vN, vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN, vV, vP; uniform float uT, uK; uniform vec3 uC; ${Wd} void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 4.0); float n = nn(vP.xy * 6.0 + uT); float a = f * (1.0 - uK) * (.6 + n * .7); gl_FragColor = vec4(uC * a * 1.2, a * .15); }`})),r=new Tt(new oi(1,28,16,0,6.2832,0,1.7),n);r.position.copy(t),this.push(r,i.ttl||.45,a=>{n.uniforms.uK.value=a,r.scale.setScalar((i.s0||.2)+((i.s1||1.6)-(i.s0||.2))*(1-Math.pow(1-a,3)))})}update(t,e){this.t.value+=t,this.cam=e;for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];n.t+=t,n.t>=n.ttl?(this.kill(n),this.items.splice(i,1)):n.fn(n.t/n.ttl,t,n)}}drop(){for(let t=this.items.length-1;t>=0;t--)this.items[t].ttl<1e8&&(this.kill(this.items[t]),this.items.splice(t,1))}kill(t){t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose()}warm(t){let e=this.items.length,i=new C(0,-9,0),n=new C(1,-9,0);return this.wind(0,1,-9,0,{n:1}),this.lance(i,n,0),this.pillar(i,0),this.dome(i,0),()=>{this.items.splice(e).forEach(r=>this.kill(r))}}clear(){this.items.forEach(t=>this.kill(t)),this.items.length=0}};var sh=.15,Sl=16,Yd=.755,rh=.849,Jd=.74,Wb=(s,t=1)=>new Pt(s).multiplyScalar(t),fn={peak:{yh:.42,floor:"peak",tint:[1,.96,.9],far:6.2,sun:[2,1.5,-2.6],sunC:16763274,sunI:1.9,sky:16771535,gnd:9071184,amb:1.35,rim:[1.5,.82,.38],shadow:[.16,.09,.07],shA:.5,fx:"leaf",sh:[.95,.95,1.06],hi:[1.05,1,.94],sat:1.06,con:1.05,refl:0},bamboo:{yh:.55,floor:"bamboo",tint:[.8,.92,1.08],far:5,sun:[1.3,3,-2.2],sunC:11128063,sunI:1.6,sky:9417436,gnd:2768714,amb:1.15,rim:[.55,.95,1.6],shadow:[0,.02,.05],shA:.62,fx:"fly",night:1,sh:[.9,1,1.12],hi:[.97,1,1.06],sat:1.05,con:1.04,refl:0},arena:{yh:.46,floor:"arena",tint:[1,.98,.97],far:7,sun:[-2.4,3.2,1.9],sunC:16773336,sunI:1.65,sky:15397631,gnd:12034188,amb:1.3,rim:[1.1,.98,.86],shadow:[.18,.13,.16],shA:.44,fx:"petal",sh:[.94,.95,1.06],hi:[1.04,1,.96],sat:1.14,con:1.1,refl:.04},pavilion:{yh:.45,floor:"pavilion",tint:[.95,1,1.12],far:4.6,sun:[2.3,2.6,-2.4],sunC:12374271,sunI:1.7,sky:10466012,gnd:2828860,amb:1.1,rim:[.75,1,1.7],shadow:[0,0,.02],shA:.66,fx:"none",night:1,sh:[.92,.97,1.12],hi:[.98,1,1.05],sat:1,con:1.05,refl:.5},valley:{yh:.55,floor:"hall",tint:[1,1,1.02],far:5.4,sun:[-1.8,3,1.2],sunC:16774378,sunI:1.25,sky:15791359,gnd:11120832,amb:1.5,rim:[1,1.02,1.1],shadow:[.2,.22,.33],shA:.4,fx:"snow",sh:[.96,.98,1.05],hi:[1,1,1.01],sat:1.05,con:1.04,refl:.03},hall:{yh:.56,floor:"hall",tint:[.95,.96,1],far:7.6,sun:[-2,2.9,1.4],sunC:15922687,sunI:1.35,sky:15133946,gnd:10134198,amb:1.4,rim:[.95,1,1.15],shadow:[.17,.19,.3],shA:.46,fx:"snow",sh:[.95,.97,1.06],hi:[1,1,1.02],sat:1.04,con:1.07,refl:.05}},ah="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",Yi=s=>()=>(s=(s*9301+49297)%233280)/233280;function Fn(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new _i(i);return n.colorSpace=we,n.anisotropy=4,n}var El=class{constructor(t,e,i,n,r,a={}){this.scene=t,this.A=fn[e]||fn.arena,this.key=fn[e]?e:"arena",this.group=new Oe,t.add(this.group),this.wind={value:0},this.time={value:0},this.gust=0,this.cut=[],this.flames=[],this.opt=a,this.backdrop(i,r),this.ground(n,i),this.mist();let o=this["p_"+this.key];o&&!a.bare&&o.call(this)}backdrop(t,e){let i=this.A,n=p=>{p.wrapS=p.wrapT=Ss,p.colorSpace=we,p.generateMipmaps=!0,p.minFilter=Di,p.anisotropy=4,p.needsUpdate=!0};n(t),e&&e!==t&&n(e);let r=5,a=Math.PI/r,o=Math.tan(a)*Sl,l=.7,c=.2,h=[],u=Math.tan(a)/Yd;for(let p=0;p<r;p++){let f=p<=r/2?p:p-r,x=Jd+(i.yh+l)*rh*Sl,g=Jd-(1-i.yh+c)*rh*Sl,m=new Ae(o*2,x-g),v=f*a*2,y=m.attributes.uv,b=new Float32Array(y.count*3);for(let S=0;S<y.count;S++){let w=y.getX(S),_=.5+(w-.5)*u;b.set([f?1:0,Math.abs(f)===1?f>0?w:1-w:1,1-_],S*3),y.setXY(S,f?(sh+(Math.abs(f)===2?1-w:w)*u)/(u+2*sh):_,y.getY(S)>.5?1+l:-c)}m.setAttribute("aE",new $t(b,3)),m.translate(0,(g+x)/2,-Sl),m.rotateY(-v),h.push(m)}this.bgU={map:{value:t},side:{value:e||t},uBias:{value:0},uMul:{value:new C(1,1,1)}};let d=new Re({uniforms:this.bgU,depthWrite:!1,side:xe,vertexShader:"attribute vec3 aE; varying vec3 vE; varying vec2 vU; void main(){ vU = uv; vE = aE; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; varying vec3 vE; uniform sampler2D map, side; uniform float uBias; uniform vec3 uMul;
        vec3 px(sampler2D t, float u, float lod){ float q = max(0.0, vU.y - 1.0); vec3 c = q < .15 ? textureLod(t, vec2(u, 1.0 - abs(1.0 - vU.y)), max(0.0, lod + min(4.0, q * 34.0))).rgb : vec3(0.0); if (q > 0.0) c = mix(c, textureLod(t, vec2(u, .88), 6.2).rgb, smoothstep(.0, .15, q)); return c; }
        void main(){ const float L = ${sh.toFixed(3)}, K = ${u.toFixed(5)}, T = K + 2.0 * L, E = (1.0 - K) * .5; vec3 c;
          vec2 sz = vec2(textureSize(map, 0)), gx = dFdx(vU) * sz, gy = dFdy(vU) * sz; float lod = .5 * log2(max(dot(gx, gx), dot(gy, gy)) + 1e-9) + uBias;   // \uB2E8\uACC4\uB294 \uD654\uBA74 \uD06C\uAE30\uB85C \uD55C \uBC88\uB9CC \uAD6C\uD55C\uB2E4(textureGrad \uB97C \uAC08\uB798\uB9C8\uB2E4 \uBD80\uB974\uBA74 \uB290\uB9AC\uB2E4)
          if (vE.x > .5) c = px(side, vU.x, lod + log2(T)); else if (vU.x > 1.0 - E - L) c = px(side, (vU.x - (1.0 - E - L)) / T, lod); else if (vU.x < E + L) c = px(side, (L + K + vU.x - E) / T, lod); else c = px(map, vU.x, lod);
        gl_FragColor = vec4(c * uMul, 1.0); }`});this.bg=new Tt(Dn(h),d),this.bg.renderOrder=-20,this.bg.frustumCulled=!1,this.group.add(this.bg)}ground(t,e){let i=this.A;t.wrapS=t.wrapT=Ri,t.colorSpace=we,t.anisotropy=8,this.gU={map:{value:t},plate:{value:e},uTint:{value:new C(...i.tint)},uFar:{value:i.far},uRefl:{value:i.refl},uYh:{value:i.yh},uGlow:{value:new ce(0,0,0,0)},uGlowC:{value:new C}};let n=new Re({uniforms:this.gU,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D map, plate; uniform vec3 uTint, uGlowC; uniform vec4 uGlow; uniform float uFar, uRefl, uYh; ${ah}
        void main(){ vec2 p = vW.xz; float r = length(p), n = nn(p * 1.3) * .6 + nn(p * 3.7) * .4; vec3 c = texture2D(map, vec2(p.x, -p.y) / 7.0 + .5).rgb * uTint;
          c *= .93 + .16 * nn(p * .55 + 4.0);
          if (uRefl > 0.0) { vec3 v = normalize(vW - cameraPosition); vec3 q = vec3(v.x, -v.y, v.z); float k = max(.12, -q.z); vec2 uv = vec2(.5 + q.x / k / (2.0 * ${Yd}), 1.0 - uYh + q.y / k / ${rh}); float f = pow(1.0 - abs(v.y), 3.0); c += texture2D(plate, uv + (n - .5) * .03, 3.2).rgb * uRefl * f; }
          float g = uGlow.w * exp(-dot(vW - uGlow.xyz, vW - uGlow.xyz) * 1.6); c += uGlowC * g * (c + .12);
          float a = 1.0 - smoothstep(uFar * .52, uFar, r + (n - .5) * 1.9); gl_FragColor = vec4(c, a); }`}),r=new En(i.far*1.25,48);r.rotateX(-Math.PI/2),this.floor=new Tt(r,n),this.floor.renderOrder=-10,this.group.add(this.floor);let a=new Or({color:new Pt(...i.shadow),opacity:i.shA,depthWrite:!1}),o=new Ae(11,9);o.rotateX(-Math.PI/2),this.sh=new Tt(o,a),this.sh.position.y=.002,this.sh.receiveShadow=!0,this.sh.renderOrder=-9,this.group.add(this.sh)}mist(){let t={peak:[1,.9,.8,.34],bamboo:[.42,.6,.8,.34],arena:[1,.97,.95,.1],pavilion:[.45,.55,.8,.22],valley:[.95,.97,1,.32],hall:[.9,.93,1,.3]}[this.key],e=new Re({transparent:!0,depthWrite:!1,side:xe,uniforms:{uT:this.time,uC:{value:new ce(...t)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS, vD; void main(){ vU = uv; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vS, vD; uniform float uT; uniform vec4 uC; ${ah} void main(){ vec2 p = vec2(vU.x * 5.0 + uT * (.05 + .03 * vS) + vS * 9.0, vU.y * 1.6 - uT * .02); float n = nn(p) * .55 + nn(p * 2.3 + 3.0) * .3 + nn(p * 5.1) * .15; float a = smoothstep(.3, .8, n) * smoothstep(0.0, .22, vU.y) * smoothstep(1.0, .35, vU.y) * smoothstep(0.0, .2, vU.x) * smoothstep(1.0, .8, vU.x) * smoothstep(.8, 2.4, vD); gl_FragColor = vec4(uC.rgb, uC.a * a); }`}),i=[[0,-2.6,11,1.5,0],[0,-4.4,15,2.3,0],[-3.6,-1.2,7,1.1,.9],[3.6,-1.2,7,1.1,-.9]].map(([n,r,a,o,l],c)=>{let h=new Ae(a,o);return h.translate(0,o*.36,0),h.rotateY(l),h.translate(n,0,r),h.setAttribute("aS",new $t(new Float32Array(4).fill(c),1)),h});this.fog=new Tt(Dn(i),e),this.fog.renderOrder=1,this.group.add(this.fog)}toon(t,e=16777215,i={}){return new li(Object.assign({map:t,color:e},i))}solid(t,e,i=!0){let n=new Tt(Dn(t),e);return n.castShadow=i,this.group.add(n),n}bark(t,e,i){return Fn(128,256,(n,r,a)=>{let o=Yi(11);n.fillStyle=t,n.fillRect(0,0,r,a);for(let l=0;l<260;l++){let c=o()*r,h=o()*a,u=14+o()*70;n.strokeStyle=o()<.55?e:i,n.globalAlpha=.1+o()*.28,n.lineWidth=1+o()*3,n.beginPath(),n.moveTo(c,h),n.quadraticCurveTo(c+(o()-.5)*10,h+u/2,c+(o()-.5)*8,h+u),n.stroke()}})}cyl(t,e,i,n,r,a=0,o=10){let l=new ai(n,i,r,o,1);return l.translate(t,a+r/2,e),l}box(t,e,i,n,r,a,o=0){let l=new Gi(n,r,a);return l.rotateY(o),l.translate(t,e,i),l}cloth(t,e,i=1){let n=t.map(([l,c,h,u,d,p],f)=>{let x=new Ae(u,d,6,18);x.translate(0,-d/2,0);let g=x.attributes.position.count,m=new Float32Array(g),v=new Float32Array(g).fill(f*1.7);for(let y=0;y<g;y++)m[y]=-x.attributes.position.getY(y);return x.setAttribute("aH",new $t(m,1)),x.setAttribute("aP",new $t(v,1)),x.rotateY(p||0),x.translate(l,c,h),x}),r=this.time,a=this.wind;e.side=xe,e.onBeforeCompile=l=>{l.uniforms.uT=r,l.uniforms.uW=a,l.vertexShader=`attribute float aH, aP; uniform float uT, uW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q = aH * ${i.toFixed(2)}, ph = uT * 1.7 + aP; transformed.z += sin(ph - aH * 2.6) * .07 * q + sin(ph * 1.9 - aH * 5.0 + position.x * 3.0) * .025 * q; transformed.x += (sin(ph * .8 - aH * 1.4) * .05 + uW * .34) * q * min(1.0, q * .8); transformed.y += abs(uW) * .1 * q * q;`)};let o=new Tt(Dn(n),e);return o.renderOrder=e.transparent?2:0,this.group.add(o),o}flame(t,e,i,n=.3){this.flameM||(this.flameM=new Re({transparent:!0,depthWrite:!1,blending:Li,uniforms:{uT:this.time},vertexShader:"varying vec2 vU; varying float vP; void main(){ vU = uv; vec4 o = modelMatrix * vec4(0, 0, 0, 1); vP = o.x * 3.0 + o.z; float s = length(modelMatrix[0].xyz); vec4 mv = viewMatrix * o; mv.xy += position.xy * s * vec2(1.0, 1.5); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vP; uniform float uT; ${ah} void main(){ vec2 p = vU * vec2(2.0, 1.0) - vec2(1.0, 0.0); float n = nn(vec2(p.x * 2.4 + vP, p.y * 2.6 - uT * 2.8 + vP)) * .7 + nn(vec2(p.x * 5.0, p.y * 5.0 - uT * 4.6)) * .3; float b = 1.0 - smoothstep(.0, .62 * (1.0 - p.y * .82), abs(p.x + (n - .5) * .5 * p.y)); float a = b * smoothstep(0.0, .1, p.y) * smoothstep(1.0, .3, p.y + (1.0 - n) * .55); vec3 c = mix(vec3(1.6, .28, .05), vec3(2.6, 1.7, .6), smoothstep(.35, .95, a)); gl_FragColor = vec4(c * a, 1.0); }`}));let r=new Tt(this.fG||(this.fG=new Ae(1,1).translate(0,.3,0)),this.flameM);return r.position.set(t,e,i),r.scale.setScalar(n),r.renderOrder=3,r.frustumCulled=!1,this.group.add(r),r}rocks(t,e,i){let n=Yi(5),r=t.map(([o,l,c,h])=>{let u=new Nr(1,7);u.deleteAttribute("normal"),u.deleteAttribute("uv"),u=Fd(u,.001);let d=u.attributes.position,p=[n()*9,n()*9,n()*9];for(let x=0;x<d.count;x++){let g=d.getX(x),m=d.getY(x),v=d.getZ(x),y=1+.22*Math.sin(g*3.1+p[0])*Math.sin(m*2.7+p[1])+.14*Math.sin(v*5.3+p[2]+g*2)+.045*Math.sin(g*11+p[1]*3)*Math.sin(m*13+p[0])+.03*Math.sin(v*19+m*9+p[2])-.1*Math.abs(Math.sin(g*4.2+v*3.1+p[0])),b=i?Math.max(0,m-.25)*.16*c:0;d.setXYZ(x,o+g*c*y*1.2,m*c*(h||.7)*y+b,l+v*c*y)}u.computeVertexNormals();let f=new $t(new Float32Array(d.count*2),2);u.setAttribute("uv",f);for(let x=0;x<d.count;x++)f.setXY(x,d.getX(x)*.22+d.getZ(x)*.1,d.getY(x)*.3+d.getZ(x)*.2);return u}),a=this.toon(e);return i&&(a.onBeforeCompile=o=>{o.vertexShader=`varying float vUp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vUp = normal.y;`),o.fragmentShader=`varying float vUp;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .85, .95) * (.86 + .14 * smoothstep(.4, .95, vUp)), smoothstep(.18, .46, vUp + (texture2D(map, vMapUv * 2.7).r - .4) * .5));`)}),this.solid(r,a)}tufts(t,e,i,n=.3){let r=Fn(256,256,(u,d,p)=>{let f=Yi(17);for(let x=0;x<62;x++){let g=128+(f()+f()-1)*46,m=(g-128)/46*.9+(f()-.5)*.9,v=70+f()*f()*170,y=f(),b=y<.14?"#8c8a5a":y<.55?e:i,S=1.1+f()*1.7,w=u.createLinearGradient(0,p,0,p-v);w.addColorStop(0,"#0a100c"),w.addColorStop(.3,i),w.addColorStop(.75,b),w.addColorStop(1,y>.7?"#a9cbb0":b),u.fillStyle=w;let _=g+m*v*.42,M=p-v*(1-Math.abs(m)*.22),R=g+m*v*.08,A=p-v*.62;u.beginPath(),u.moveTo(g-S,p),u.quadraticCurveTo(R-S,A,_,M),u.quadraticCurveTo(R+S,A,g+S,p),u.fill()}}),a=t.flatMap(([u,d,p])=>[0,1.1].map(f=>{let x=new Ae(n*1.2*p,n*p);return x.translate(0,n*p/2,0),x.rotateY(f),x.translate(u,0,d),x.setAttribute("normal",new $t(new Float32Array(12).map((g,m)=>m%3===1?1:0),3)),x})),o=new li({map:r,transparent:!0,alphaTest:.35,side:xe}),l=this.time,c=this.wind;o.onBeforeCompile=u=>{u.uniforms.uT=l,u.uniforms.uW=c,u.vertexShader=`uniform float uT, uW;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += (sin(uT * 2.0 + position.x * 4.0) * .02 + uW * .12) * uv.y;`)};let h=new Tt(Dn(a),o);return this.group.add(h),h}shafts(t,e){let i=new Re({transparent:!0,depthWrite:!1,side:xe,blending:Li,uniforms:{uT:this.time,uC:{value:new C(...e)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS; void main(){ vU = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; varying float vS; uniform float uT; uniform vec3 uC; void main(){ float a = pow(sin(vU.x * 3.1416), 2.0) * smoothstep(0.0, .35, vU.y) * smoothstep(1.0, .7, vU.y) * (.7 + .3 * sin(uT * .6 + vS * 2.4)); gl_FragColor = vec4(uC * a, 1.0); }"}),n=t.map(([a,o,l,c,h],u)=>{let d=new Ae(l,c);return d.translate(0,c/2-.1,0),d.rotateZ(h),d.translate(a,0,o),d.setAttribute("aS",new $t(new Float32Array(4).fill(u),1)),d}),r=new Tt(Dn(n),i);r.renderOrder=2,this.group.add(r)}rail(t,e,i,n,r,a){let o=[];for(let l=e;l<=i+.01;l+=n)o.push(this.box(l,a.h/2,t,a.post,a.h,a.post)),a.cap&&o.push(this.box(l,a.h+a.post*.3,t,a.post*1.35,a.post*.6,a.post*1.35));for(let[l,c]of a.bars)o.push(this.box((e+i)/2,l,t,i-e,c,c*(a.flat||1)));return o}p_peak(){let t=this.gU.map.value;this.rocks([[-3.4,-2.5,.55],[-4.6,-1.4,.8,.6],[3.9,-3,.5],[4.9,-1.7,.75,.55],[-2.1,-3.9,.42],[1.6,-4.2,.5,.5],[5.4,.8,.5],[-5.2,1.2,.55]],t),this.tufts([[-2.9,-2.1,1.1],[-3.6,-1.7,.9],[3.3,-2.5,1.2],[4,-2.2,.9],[2.6,-3.4,1],[-1.6,-3.2,.9],[.6,-3.6,.8],[-4.1,.4,1],[4.4,.3,1.1]],"#b8773a","#6d4526",.34),this.shafts([[1.4,-5,1.6,6,.42],[3.4,-5.6,1.1,6.4,.42],[-.6,-5.4,.8,6,.42]],[.3,.18,.08])}p_bamboo(){let t=Fn(64,512,(f,x,g)=>{let m=Yi(3),v=f.createLinearGradient(0,0,x,0);v.addColorStop(0,"#0f2420"),v.addColorStop(.35,"#3f6a55"),v.addColorStop(.6,"#2b4c40"),v.addColorStop(1,"#0c1c1a"),f.fillStyle=v,f.fillRect(0,0,x,g);for(let y=0;y<90;y++){f.globalAlpha=.12,f.strokeStyle=m()<.5?"#7fae8c":"#0a1614";let b=m()*x;f.beginPath(),f.moveTo(b,m()*g),f.lineTo(b,m()*g),f.stroke()}f.globalAlpha=1;for(let y=0;y<4;y++){let b=(y+.5)*g/4;f.fillStyle="#081412",f.fillRect(0,b,x,5),f.fillStyle="#7ea78a",f.fillRect(0,b-5,x,4)}});t.wrapT=Ri;let e=Yi(29),i=[];for(let f=0;f<46;f++){let x=f<30,g=x?(e()-.5)*11:(e()<.5?-1:1)*(3.1+e()*2.8),m=x?-1.9-e()*4.2:-1.6+e()*3.2;i.push([g,m,.034+e()*.03,(e()-.5)*.14,(e()-.5)*.14])}let n=5.2,r=(f,x)=>{let g=new ai(.92,1,f,8,1,!1);g.translate(0,f/2,0);let m=g.attributes.uv;for(let v=0;v<m.count;v++)m.setY(v,(m.getY(v)*f+x)/1.9);return g},a=this.toon(t,12903148);a.emissive.set(4483167),a.emissiveMap=t;let o=new Xn(r(n,0),a,i.length),l=new Dt,c=new le,h=new Qe;o.castShadow=!0,o.frustumCulled=!1,i.forEach((f,x)=>{c.setFromEuler(h.set(f[3],e()*6,f[4])),o.setMatrixAt(x,l.compose(new C(f[0],0,f[1]),c,new C(f[2],1,f[2])))}),this.group.add(o),this.stalks={im:o,pos:i,mk:r,mat:a};let u=Fn(128,128,(f,x,g)=>{let m=Yi(8);for(let v=0;v<13;v++){let y=-2.5+v*.33+m()*.3,b=34+m()*26;f.save(),f.translate(64,40),f.rotate(y+1.57),f.fillStyle=["#254a3c","#3a6b52","#16332b","#5b8f6e"][v%4],f.beginPath(),f.moveTo(0,0),f.quadraticCurveTo(6,b*.4,0,b),f.quadraticCurveTo(-6,b*.4,0,0),f.fill(),f.restore()}}),d=220,p=new Xn(new Ae(1,1),new li({map:u,alphaTest:.4,side:xe,color:11983080}),d);p.frustumCulled=!1;for(let f=0;f<d;f++){let x=i[f%i.length],g=1.5+e()*2.6,m=.35+e()*.45;c.setFromEuler(h.set((e()-.5)*1.2,e()*6.28,(e()-.5)*.8)),p.setMatrixAt(f,l.compose(new C(x[0]+(e()-.5)*.6,g,x[1]+(e()-.5)*.6),c,new C(m,m,m)))}this.group.add(p);{let f=Yi(61);this.tufts([...Array(34)].map((x,g)=>{let m=g<24;return[m?(f()-.5)*9:(f()<.5?-1:1)*(3.4+f()*1.8),m?-1.75-f()*2.2:-1+f()*2.2,.55+f()*.75]}),"#39685a","#1d3f38",.34)}this.shafts([[.6,-3.2,.9,6,-.32],[2.1,-4.2,1.3,6,-.32],[-1.8,-4.6,.8,6,-.32]],[.07,.12,.2])}cutBamboo(t,e=.75,i=3){let n=this.stalks;if(!n)return[];let r=n.pos.map((l,c)=>[Math.hypot(l[0]-t,l[1]+2.2),c]).filter(l=>!n.pos[l[1]].cut&&n.pos[l[1]][1]<-1.5).sort((l,c)=>l[0]-c[0]).slice(0,i),a=[],o=new Dt;return r.forEach(([,l],c)=>{let h=n.pos[l],u=e+c*.06;h.cut=!0;let d=new Qe(h[3],0,h[4]),p=new le().setFromEuler(d);n.im.setMatrixAt(l,o.compose(new C(h[0],-9,h[1]),p,new C(.001,.001,.001)));let f=new Tt(n.mk(u,0),n.mat);f.scale.set(h[2],1,h[2]),f.quaternion.copy(p),f.position.set(h[0],0,h[1]),f.castShadow=!0,this.group.add(f);let x=new Tt(n.mk(5.2-u,u),n.mat);x.scale.set(h[2],1,h[2]),x.quaternion.copy(p),x.position.set(0,u,0).applyQuaternion(p),x.position.x+=h[0],x.position.z+=h[1],x.castShadow=!0,this.group.add(x);let g=new Tt(new En(h[2]*1.02,10),new Pe({color:13624e3}));g.rotation.x=-Math.PI/2+.35,g.position.set(h[0],u+.012,h[1]),this.group.add(g),this.cut.push({m:x,t:-.12-c*.09,d:c%2?1:-1,y:x.position.y,x:x.position.x}),a.push(new C(h[0],u,h[1]))}),n.im.instanceMatrix.needsUpdate=!0,a}banners(t,e,i,n){let r=Fn(128,384,(o,l,c)=>{let h=Yi(4);o.fillStyle=e,o.fillRect(0,0,l,c);for(let u=0;u<90;u++)o.globalAlpha=.022,o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*l,0,.6+h()*1.4,c),o.fillRect(0,h()*c,l,.6+h()*1.2);o.globalAlpha=1,o.strokeStyle=i,o.lineWidth=6,o.strokeRect(5,5,l-10,c-10),o.lineWidth=2,o.strokeRect(15,15,l-30,c-30);for(let[u,d,p,f]of[[15,15,1,1],[l-15,15,-1,1],[15,c-15,1,-1],[l-15,c-15,-1,-1]])o.beginPath(),o.moveTo(u,d+f*26),o.quadraticCurveTo(u+p*4,d+f*4,u+p*26,d),o.moveTo(u,d+f*40),o.quadraticCurveTo(u+p*14,d+f*14,u+p*40,d),o.stroke();o.beginPath(),o.moveTo(15,c-64),o.quadraticCurveTo(l/2,c-18,l-15,c-64),o.stroke(),n&&(o.fillStyle=n[1],o.font='900 78px "Noto Serif KR",serif',o.textAlign="center",[...n[0]].forEach((u,d)=>o.fillText(u,l/2,130+d*96)))}),a=this.bark("#6b4634","#2f1c14","#a87a58");this.solid(t.flatMap(([o,l,c])=>[this.cyl(o,l,.045,.035,c),this.box(o,c*.95,l+.3,.72,.035,.035),this.box(o,c*.95,l+.15,.04,.04,.3),this.cyl(o,l,.15,.11,.16)]),this.toon(a)),this.cloth(t.map(([o,l,c])=>[o,c*.94,l+.3,.54,c*.66,0]),new li({map:r}),.8)}brazier(t,e){let i=this.bark("#6a6660","#2a2724","#a39d92");this.solid(t.flatMap(([n,r])=>[this.cyl(n,r,.2,.15,.12),this.cyl(n,r,.09,.08,.5,.1),this.cyl(n,r,.1,.24,.16,.58,12)]),this.toon(i)),t.forEach(([n,r])=>this.flame(n,.7,r,.42))}p_arena(){this.banners([[-3.7,-2.7,3.1],[3.7,-2.7,3.1],[-5.6,-4.6,3],[5.6,-4.6,3]],"#f1ede3","#b98f45"),this.brazier([[-2.4,-3.9],[2.4,-3.9]]);let t=this.bark("#b9aea0","#7a6f64","#e4dccf");this.solid([...this.rail(-4.7,-7,7,.78,null,{h:.52,post:.12,cap:!0,bars:[[.42,.07],[.14,.07]]})],this.toon(t))}p_pavilion(){let t=this.bark("#4d3d38","#1b1413","#8f7a6c"),e=this.toon(t);e.emissive.set(4870768),e.emissiveMap=t;let i=[[.44,.05],[.26,.035],[.1,.035]];this.railM=e,this.railSeg=[...Array(8)].map((o,l)=>({x:-5+1.25*(l+.5),m:this.solid(i.map(([c,h])=>this.box(-5+1.25*(l+.5),c,-2.5,1.25,h,h)),e)})),this.solid([...this.rail(-2.5,-5,5,1.25,null,{h:.5,post:.09,cap:!0,bars:[]}),this.cyl(-2.5,-2.5,.11,.1,3.4),this.cyl(2.5,-2.5,.11,.1,3.4),this.cyl(-5,-2.5,.11,.1,3.4),this.cyl(5,-2.5,.11,.1,3.4),this.box(0,2.75,-2.5,11,.16,.14),this.box(0,2.5,-2.5,11,.05,.06)],e);let n=Fn(128,256,(o,l,c)=>{let h=Yi(21);o.fillStyle="rgba(205,216,240,.3)",o.fillRect(0,0,l,c);for(let u=0;u<46;u++)o.fillStyle=h()<.6?"rgba(235,242,255,.14)":"rgba(60,70,100,.12)",o.fillRect(h()*l,0,1+h()*7,c)});this.cloth([[-2.05,2.68,-2.42,.9,2.35,0],[2.95,2.68,-2.42,.95,2.35,0],[-4.4,2.68,-2.42,.9,2.3,0]],new li({map:n,transparent:!0,depthWrite:!1,emissive:1712960}),1.25);let r=[[-1.25,2.2,-2.35],[1.25,2.2,-2.35]];this.solid(r.flatMap(([o,l,c])=>[this.box(o,l+.17,c,.2,.03,.2),this.box(o,l-.17,c,.2,.03,.2),this.cyl(o,c,.008,.008,.4,l+.18,4)]),e,!1);let a=new Pe({color:Wb(16755018,1.7)});this.solid(r.map(([o,l,c])=>this.box(o,l,c,.15,.3,.15)),a,!1)}prints(t,e,i){let n=this.printT||(this.printT=Fn(64,64,c=>{for(let[h,u,d,p,f]of[[32,24,12,19,.85],[32,50,9,10,.8]]){let x=c.createRadialGradient(h,u,2,h,u,p);x.addColorStop(0,`rgba(66,78,112,${f})`),x.addColorStop(.72,`rgba(92,104,140,${f*.85})`),x.addColorStop(1,"rgba(150,160,190,0)"),c.fillStyle=x,c.beginPath(),c.ellipse(h,u,d,p,0,0,7),c.fill()}})),r=Math.sign(e-t),a=Math.floor(Math.abs(e-t)/.27),o=[];for(let c=0;c<a;c++){let h=c%2?1:-1,u=new Ae(.13,.25);u.rotateX(-Math.PI/2),u.rotateY(-r*Math.PI/2+h*.12),u.translate(t+r*(c+.5)*.27,.007,i+h*.075+Math.sin(c*7.3)*.012),o.push(u)}if(!o.length)return;let l=new Tt(Dn(o),new Pe({map:n,transparent:!0,depthWrite:!1}));l.renderOrder=-9,this.group.add(l)}bay(t){return(this.railSeg||[]).filter(e=>e.m.visible&&Math.abs(Math.abs(e.x)-2.5)>.7).sort((e,i)=>Math.abs(e.x-t)-Math.abs(i.x-t)).map(e=>e.x)[0]}breakRail(t){let e=(this.railSeg||[]).filter(n=>n.m.visible).sort((n,r)=>Math.abs(n.x-t)-Math.abs(r.x-t))[0];if(!e)return[];e.m.visible=!1;let i=[];for(let[n,r]of[[.44,.05],[.26,.035],[.1,.035]]){for(let a of[-1,1]){let o=this.box(0,0,0,.2+Math.random()*.12,r,r),l=new Tt(o,this.railM);l.position.set(e.x+a*.5,n,-2.5),l.rotation.set(0,a*.16,a*(.1+Math.random()*.25)),this.group.add(l)}for(let a=0;a<3;a++){let o=new Tt(this.box(0,0,0,.1+Math.random()*.2,r*(.6+Math.random()*.4),r*.8),this.railM);o.position.set(e.x+(a-1)*.24,n,-2.5),o.castShadow=!0,i.push(o)}}return i}p_valley(){let t=this.bark("#4a3a30","#1c1410","#8b7566"),e=this.toon(t),i=Yi(77),n=[],r=[],a=(g,m,v,y,b)=>{let S=g.clone().addScaledVector(m,y),w=new ai(v*.7,v,y,b>2?14:8,3);{let M=w.attributes.position;for(let R=0;R<M.count;R++){let A=M.getY(R)/y+.5,P=Math.atan2(M.getZ(R),M.getX(R)),L=1+(b>2?.13:.06)*Math.sin(P*3+A*5+v*90)+(b>4?.55*Math.pow(Math.max(0,1-A*2.6),2):0),U=Math.sin(A*Math.PI)*v*.5;M.setX(R,M.getX(R)*L+U*Math.sin(v*700)),M.setZ(R,M.getZ(R)*L+U*Math.cos(v*500))}w.computeVertexNormals()}if(w.translate(0,y/2,0),w.applyQuaternion(new le().setFromUnitVectors(new C(0,1,0),m)),w.translate(g.x,g.y,g.z),n.push(w),b){let M=new oi(v*.74,10,7);M.translate(S.x,S.y,S.z),n.push(M)}if(b<3)for(let M=0;M<3;M++)r.push(g.clone().lerp(S,i()));if(!b){r.push(S);for(let M=0;M<2;M++){let R=m.clone().add(new C((i()-.5)*1.6,(i()-.2)*.9,(i()-.5)*1.4)).normalize(),A=y*(.7+i()*.7),P=S.clone().addScaledVector(R,A),L=new ai(v*.22,v*.5,A,5,1);L.translate(0,A/2,0),L.applyQuaternion(new le().setFromUnitVectors(new C(0,1,0),R)),L.translate(S.x,S.y,S.z),n.push(L),r.push(P,S.clone().lerp(P,.55))}return}let _=b>3?2:2+(i()<.5?1:0);for(let M=0;M<_;M++){let R=m.clone().add(new C((i()-.5)*1.5,(i()-.28)*.9,(i()-.5)*1.1)).normalize();a(S,R,v*.68,y*(.72+i()*.2),b-1)}};a(new C(-3.7,-.05,-2.5),new C(.18,1,.05).normalize(),.14,.66,5),a(new C(3.9,-.05,-3.3),new C(-.25,1,0).normalize(),.11,.55,5),this.solid(n,e);let o=Fn(64,64,g=>{g.translate(32,32);for(let m=0;m<5;m++){g.rotate(1.2566);let v=g.createRadialGradient(0,-14,2,0,-14,16);v.addColorStop(0,"#ffd9e0"),v.addColorStop(1,"#d64a68"),g.fillStyle=v,g.beginPath(),g.ellipse(0,-15,11,13,0,0,7),g.fill()}g.fillStyle="#f7d77a",g.beginPath(),g.arc(0,0,5,0,7),g.fill()}),l=[16777215,16768998,15311796],c=new Pt,h=r.length*3,u=new Xn(new Ae(1,1),new li({map:o,alphaTest:.4,side:xe,emissive:4198424}),h),d=new Dt,p=new le,f=new Qe;u.frustumCulled=!1;for(let g=0;g<h;g++){let m=r[g/3|0],v=.034+i()*i()*.05;u.setColorAt(g,c.setHex(l[i()*3|0])),p.setFromEuler(f.set(i()*3,i()*6,i()*6)),u.setMatrixAt(g,d.compose(new C(m.x+(i()-.5)*.12,m.y+(i()-.5)*.12,m.z+(i()-.5)*.12),p,new C(v,v,v)))}this.group.add(u);let x=this.rail(-2.9,-.9,3.3,.7,null,{h:.62,post:.07,bars:[[.48,.045],[.24,.045]]});this.solid(x,e),this.solid([...Array(7)].map((g,m)=>{let v=new oi(.07,8,5,0,7,0,1.6);return v.scale(1,.7,1),v.translate(-.9+m*.7,.62,-2.9),v}),this.toon(null,15659771),!1),this.rocks([[-4.3,-1.6,.55,.6],[4.7,-1.5,.6,.5],[-1.9,-3.6,.4],[5,1,.5,.5],[-5,1.1,.5,.5]],this.bark("#5a5c66","#26272e","#8d909c"),!0)}p_hall(){this.banners([[-3.9,-3,3.4],[3.9,-3,3.4],[-6.1,-5,3.3],[6.1,-5,3.3]],"#eceae4","#b08a45"),this.brazier([[-2.5,-3.9],[2.5,-3.9],[-5,-3.6],[5,-3.6]])}light(t,e,i){let n=this.gU;n.uGlow.value.set(t.x,t.y*.35,t.z,i),e&&n.uGlowC.value.set(...e)}update(t,e){this.time.value+=e*.35+t*.65,this.gust*=Math.exp(-1.4*e),this.wind.value=Math.sin(this.time.value*.5)*.16+Math.sin(this.time.value*1.3)*.08+this.gust,this.gU.uGlow.value.w*=Math.exp(-9*e);for(let i of this.cut){if(i.t>2.6){i.m.visible=!1;continue}if(i.t+=t,i.t<0)continue;let n=Math.min(1,i.t/.45);i.m.position.y=i.y-n*n*.3,i.m.position.x=i.x+i.d*n*.07;let r=Math.max(0,i.t-.3);i.m.rotation.z=-i.d*r*r*.42,i.m.position.y-=r*r*.25}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.isCanvasTexture&&e.map.dispose(),e.dispose()}})}};var qb="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xb=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.0) * 0.28 + vn(p * 4.3 + 19.0) * 0.17; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }`,Kb=`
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
}`,Tl=class{constructor(t){this.R=t,this.cam=new Zn(-1,1,1,-1,0,1),this.scene=new qn,this.samples=4,this.on=!0;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float");this.type=e?mi:ei,this.quad=new Tt(new Ae(2,2),null),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=(o,l)=>new Re({vertexShader:qb,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 p; void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) { vec3 q = min(texture2D(t, vUv + p * vec2(x, y)).rgb, vec3(4.0)); float l = max(q.r, max(q.g, q.b)); c += q * smoothstep(1.05, 2.0, l); } gl_FragColor = vec4(c * 0.25, 1.0); }",{t:{value:null},p:{value:new nt}}),this.blur=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * 0.316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }",{t:{value:null},d:{value:new nt}}),this.add=i("varying vec2 vUv; uniform sampler2D a, b, c; void main(){ gl_FragColor = vec4(texture2D(a, vUv).rgb * 0.7 + texture2D(b, vUv).rgb * 0.75 + texture2D(c, vUv).rgb * 0.8, 1.0); }",{a:{value:null},b:{value:null},c:{value:null}});let n=(o,l)=>({value:new nt(o,l)}),r=(o,l,c)=>({value:new C(o,l,c)}),a=o=>({value:o});this.final=i(Kb,{tS:a(null),tB:a(null),uT:a(0),uAsp:a(1),uBloom:a(.62),uRad:a(0),uCA:a(0),uVig:a(.4),uHush:a(0),uLines:a(0),uDark:a(0),uInk:a(0),uImp:a(0),uSat:a(1),uCon:a(1),uFade:a(0),uShockA:a(0),uC:n(.5,.5),uInkC:n(.5,.5),uPx:n(0,0),uShock:r(.5,.5,0),uSh:r(1,1,1),uHi:r(1,1,1),uFadeC:r(0,0,0)}),this.u=this.final.uniforms,this.black=new Hi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),this.w===t&&this.h===e&&this.samples===i)return;this.free(),this.w=t,this.h=e,this.samples=i;let n={type:this.type,depthBuffer:!1,minFilter:Ue,magFilter:Ue,generateMipmaps:!1},r=(a,o)=>new si(Math.max(1,Math.round(t/a)),Math.max(1,Math.round(e/a)),Object.assign({},n,o));this.rt=r(1,{depthBuffer:!0,samples:i}),this.b=[4,8,16].map(a=>[r(a),r(a)]),this.sum=r(4)}free(){this.rt&&([this.rt,this.sum,...this.b.flat()].forEach(t=>t.dispose()),this.rt=null)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,i=!0){let n=this.R,r=this.u;if(n.setRenderTarget(this.rt),n.clear(),n.render(t,e),i){let a=this.rt.texture;this.bright.uniforms.t.value=a,this.bright.uniforms.p.value.set(1.2/this.w,1.2/this.h),this.pass(this.bright,this.b[0][0]),this.b.forEach(([l,c],h)=>{let u=this.blur.uniforms;h&&(u.t.value=this.b[h-1][0].texture,u.d.value.set(.6/this.b[h-1][0].width,0),this.pass(this.blur,l)),u.t.value=l.texture,u.d.value.set(1/l.width,0),this.pass(this.blur,c),u.t.value=c.texture,u.d.value.set(0,1/l.height),this.pass(this.blur,l)});let o=this.add.uniforms;o.a.value=this.b[0][0].texture,o.b.value=this.b[1][0].texture,o.c.value=this.b[2][0].texture,this.pass(this.add,this.sum)}r.tS.value=this.rt.texture,r.tB.value=i?this.sum.texture:this.black,r.uAsp.value=this.w/this.h,r.uPx.value.set(1/this.w,1/this.h),this.pass(this.final,null)}};var pe=(s,t,e=0)=>new C(s,t,e),Wt=s=>s.x+s.kx,yi=Math.random,oh=16761946,Al=16730666,tf=10477823,lh=16758472,ch=(s,t,e,i={})=>{let n=Wt(t)-t.face*.3,r=Wt(e||t)+t.face*(i.far||1.6),a=s.arena.fx==="petal"?qt.petal:s.arena.fx==="fly"?qt.bamboo:qt.maple,o={[qt.petal]:[1,.76,.84,1],[qt.bamboo]:[.42,.66,.46,1],[qt.maple]:[.95,.48,.16,1]}[a];s.flows.wind(n,r,i.y||.68,tf,{n:5,r:.46,w:.13,ttl:.85}),s.stage.gust+=t.face*1.6,s.petals(pe((n+r)/2,.4),34,{tile:a,color:o,r:.9,v:1.1,dx:t.face*2.6,size:.062,ttl:1.9,grav:.7,drag:1.1})},oa=(s,t,e,i=!1)=>{let n=t.face,r=Math.max(.42,Math.min(.86,t.tip.y)),a=pe(Wt(t)+n*.3,r,0),o=i==="side"||i==="over",l=pe(Wt(t)+n*3.6,r-.04,0);i==="side"?l=pe(Wt(e)+n*1.5,.02,-.75):i==="over"?(a.y=Math.max(a.y,.74),l=pe(Wt(t)+n*3.8,.98,-.25)):i==="up"&&(l=pe(Wt(e)-n*.12,r+.06,.06)),s.flows.lance(a,l,oh,{w:o?.28:.34,ttl:o?.3:.36}),i==="up"&&(s.flows.lance(l.clone(),pe(Wt(e)+n*.95,r+2.1,-.35),oh,{w:.3,ttl:.42}),s.parts.burst(l,18,{speed:2.6,color:[1,.8,.42,1],size:.022,ttl:.5,grav:1.4,drag:1.4,up:1.6,tile:qt.spark,stretch:.09,add:1,glow:4})),i==="side"&&(s.crack(l.x,l.z,1.2),s.dust({x:l.x,kx:0,z:l.z},10)),s.sfx("qi"),s.shock(a,.022),s.stage.light(a,[1,.72,.3],2.6),s.pl.position.set(Wt(e),.8,.4),s.pl.color.set(oh),s.pl.intensity=o?1.6:2.4;let c=l.clone().sub(a),h=c.length()||1;for(let u=0;u<26;u++){let d=yi(),p=a.clone().addScaledVector(c,d);s.parts.spawn([p.x,p.y+(yi()-.5)*.18,p.z+(yi()-.5)*.26],[c.x/h*(2+yi()*3),c.y/h*3+(yi()-.5)*.8,0],[1,.8,.42,1],.02,.5,0,1.6,0,{tile:qt.spark,stretch:.09,add:1,glow:4})}},Zs=(s,t,e=4,i)=>{let n=t.tip.x,r=i||t.face;s.crack(n,0,2),s.shake(.08),s.sfx("thud"),e>2&&s.sfx("qi"),s.bursts.add("ring",pe(n,.012),{s0:.4,s1:4.2,ttl:.6,color:Al,a:.85,glow:1.4});for(let a=0;a<e;a++)s.after(a*.055,()=>{if(s.dead)return;let o=n+r*a*.46,l=s.fighters.find(h=>h!==t),c=pe(o,0,l&&Math.abs(o-Wt(l))<.5?-.6:a%2?.22:-.18);s.flows.pillar(c,Al,{h:1.15+yi()*.5,w:.7+a*.06,ttl:.62}),a%2&&s.crack(c.x,c.z,1.1),s.parts.burst(c,9,{speed:1.6,color:[1,.36,.16,1],size:.026,ttl:.8,grav:-.6,drag:1.2,up:2.2,tile:qt.spark,stretch:.06,add:1,glow:4}),s.shake(.04)})},ef=(s,t)=>new C().setFromMatrixPosition(s.bone.Neck.matrixWorld).add(pe(-t.face*.085*s.conf.scale,0,.03)),jb=(s,t,e)=>{t.meet={at:()=>ef(e,t),a:.12,b:.2,tip:!0,hold:!0,lim:1.25}},Ji=(s,t,e=1)=>{s.sfx("gather"),t.au&&(t.au.want=e);for(let i=0;i<16;i++)s.aura(t,t.conf.aura?[1,.3,.15,.9]:[1,.82,.42,.9],1)},Zd=async(s,t,e,i={})=>{s.P.hushT=1,s.petals(pe(Wt(t),.7),26,{v:.5,ttl:3,size:.05,color:[1,.8,.86,1]}),t.play("focus",.18),t.express(2,(i.wait||.42)+.1),s.frame("wide",{k:7,zoom:.92}),await s.real(i.wait||.42);let n=t.x,r=e.x+e.kx+t.face*1.02,a=t.z;t.play("lunge",.05,1.5,.9),t.rmK=0,t.trailT=.5,s.sfx("whoosh"),s.speed(!0,!0),s.zoomBlur(.03),t.z=a,t.dash=t.swing=!0,await s.tween(.2,l=>{t.x=n+(r-n)*l,t.z=.34*Math.sin(l*Math.PI)}),t.dash=t.swing=!1,s.speed(!1),t.kv=t.face*1.2,s.slow(.12,9),e.cur.paused=!0,await s.real(i.hold||.6),s.scale=1,s.slowT=0,s.P.hushT=0,e.cur.paused=!1;let o=pe(Wt(e),.72,.06);s.cuts(o,i.n||6,{color:lh,follow:e,gap:.045}),await s.real(.24),s.sfx("qi"),i.big!==!1&&s.impactCut(2),s.impact(o,{big:!0,tint:lh,dir:t.face,follow:e}),e.express(1,2),s.petals(o,70,{v:2.4,ttl:2.8,r:.2,size:.07,grav:.45}),s.flows.dome(o,lh,{s0:.2,s1:1.6,ttl:.5}),s.sfx("hit"),s.sfx("thud"),s.shake(.07),s.hitstop(.16),s.punch(22),e.flash.value.w=.4};var $d=(s,t,e,i,n=0,r=.22)=>{let a=t.y+n+r*i;return{i:s.parts.spawn([t.x,a,t.z],[0,-r,0],e.col,e.size,i+4,0,0,0,{tile:e.tile,spin:1.5,flip:1}),at:()=>pe(t.x,t.y+n,t.z)}},Zi={col:[.95,.46,.16,1],tile:qt.maple,size:.12},Qd={col:[1,1,1,1],tile:qt.snow,size:.085},la={async train(s,t){t.idleName="focus",t.x=-1.7,s.frame("crane",{cut:!0,w:3.2,hgt:2.9}),s.cine(!0),s.frame("soloB",{k:.8,cut:!1}),s.after(.4,()=>s.caption("\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.",3)),await s.run(t,-.1,1.5),t.play("stand",.35),await s.real(.35),s.puff(t,8),s.face(t,{k:1}),await s.real(.75),t.play("focus",.4);let e=async(i,n,r,a,o={})=>{s.frame(a,Object.assign({k:2.5,cut:!0},o.fr));let l=s.strikePoint(t,i),c=[].concat(t.actions[i].getClip().meta.hit)[0]/n;await s.wait(.25);let h=$d(s,l,Zi,c+(o.pre||.1),r);await s.wait(o.pre||.1),await s.attack(t,null,Object.assign({clip:i,res:"air",speed:n,tail:.55,onHit:()=>{s.parts.kill(h.i);let u=h.at();o.on(u)}},o.at))};t.express(0,1.6,.8),await e("chop",1.5,.26,"solo",{on:i=>{s.parts.spawn([i.x,i.y,i.z],[1.5,.9,-.3],Zi.col,Zi.size,2.6,.8,.9,0,{tile:Zi.tile,spin:7,flip:5}),s.stage.gust+=.9,s.dust(t,6)}}),s.caption("\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.",1.9),t.face=1,await s.move(t,-.25,.5),await e("cross",1.05,-.34,"soloB",{on:i=>{s.parts.spawn([i.x,i.y,i.z],[.06,-.24,0],Zi.col,Zi.size,1.6,0,0,0,{tile:Zi.tile,spin:1.5,flip:1}),s.puff(t,14)}}),s.caption("\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.",1.9),await s.move(t,-.3,.45),s.face(t,{k:1.2}),await s.breath({dur:1.7,stand:!1}),s.P.hushT=.9,s.scale=1,await e("lunge",1.15,0,"hero",{pre:.15,fr:{w:2.05,dx:.5,hgt:1.24,ty:.55,yaw:.3,clear:!1},at:{tail:.9},on:i=>{t.meet={at:()=>pe(Wt(t)+1.05,.6,.2),a:.16,b:.3,tip:!0,hold:!0,lim:.5},s.slow(.18,1.5),s.hitstop(.1),s.cuts(i,1,{s:.7,roll:.5,ttl:.4});for(let n of[-1,1])s.parts.spawn([i.x,i.y,i.z],[.16*n,.16,.1*n],Zi.col,Zi.size*.8,3.4,.32,.7,0,{tile:Zi.tile,spin:2*n,flip:1.6});s.after(.9,()=>{s.P.hushT=0}),s.after(1.2,()=>ch(s,t,null,{far:2.6}))}}),t.meet=null,t.play("stand",.5),s.frame("solo",{k:1.4,zoom:1.1}),s.title("\u6DF8\u98A8\u62C2\u5875","\uCCAD\uD48D\uBD88\uC9C4"),await s.wait(.5),t.express(1,1.1,.6),await s.wait(1),s.cine(!1)},async awaken(s,t){t.idleName="stand",t.x=0,s.frame("crane",{cut:!0,w:3,hgt:2.7}),s.cine(!0),s.frame("soloB",{k:.7,cut:!1,yaw:-.5}),t.play("stand",0),await s.real(1),s.caption("\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.",1.9),t.express(0,1.3,.7),await s.attack(t,null,{clip:"guard",res:"air",speed:1,tail:.5,hits:[.55],keep:!0,onHit:()=>{s.shake(.02),s.dust(t,12)}}),s.caption("\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.",1.9),s.frame("hero",{cut:!0,k:2,yaw:.5}),t.express(0,1.4,1),await s.attack(t,null,{clip:"cleave",res:"air",speed:1.2,tail:.7,onHit:()=>{s.stage.gust+=1,s.dust(t,14),s.shake(.03)}}),s.face(t,{k:1}),await s.breath({dur:2,stand:!1,text:"\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4."}),s.P.hushT=.55;let e=(a,o)=>{for(let l=0;l<o;l++)s.after(l*a/o,()=>{if(s.dead)return;let c=t.tip;s.petals(pe(c.x,c.y,c.z),3,{v:.22,ttl:3.2,r:.05,h:.05,size:.055,grav:.26,up:.1})});s.sfx("whoosh")};s.frame("solo",{cut:!0,k:1.6,yaw:.55,pitch:.14,zoom:1.2}),t.swing=!0;for(let[a,o,l,c,h]of[["whirl",1.05,.8,.1,.2],["sweep",1.05,.78,.25,.2],["cross",1,.7,.1,.3]])t.play(a,.38,l,c),t.rmK=h,e(o*.8,9),await s.wait(o);t.swing=!1,Math.abs(t.x)>.3&&s.move(t,t.x*.3,.8).catch(()=>{}),t.play("stand",.35),s.frame("hero",{cut:!0,k:1.4,yaw:.95,w:1.3}),t.express(2,1.3),await s.wait(.45),s.P.hushT=1;let i=s.strikePoint(t,"spin"),n=1.05,r=$d(s,i,Qd,1.32/n+.05,0,.16);s.slow(.6,2),await s.attack(t,null,{clip:"spin",res:"air",speed:n,tail:.7,keep:!0,onHit:()=>{s.parts.kill(r.i),s.slow(.16,1.7),s.cuts(i,1,{s:.55,roll:.3,ttl:.4});for(let a of[-1,1])s.parts.spawn([i.x,i.y,i.z],[.1*a,.1,.05*a],Qd.col,.06,3.4,.2,.8,0,{tile:qt.snow,spin:a})}}),s.frame("solo",{k:1.2,zoom:1.12}),s.petals(pe(Wt(t)+.2,.5),70,{v:1.5,ttl:3.4,r:.5,size:.065,grav:.32}),s.sfx("qi"),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),t.play("stand",.7),s.after(.7,()=>{s.P.hushT=0}),await s.wait(1.7),s.cine(!1)},async bamboo(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uD751\uC758\uC778",{l:"ang"}),s.cine(!0);let i=(r=3,a=.8)=>{let o=s.stage.cutBamboo(Wt(e),a,r);o.forEach((l,c)=>s.after(c*.05,()=>{s.cuts(l,1,{s:1.1,roll:.3,ttl:.35,color:13625087}),s.petals(l,8,{tile:qt.bamboo,color:[.4,.62,.44,1],v:1.2,size:.07,ttl:2.4})})),o.length&&s.sfx("bamboo")};s.caption("\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.",2.4),t.express(1,1.3,.8),s.frame("faceA",{cut:!0,k:1}),await s.real(1.1),s.apart(e,t,2.7),s.frame("low",{cut:!0}),await s.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",camO:{cut:!0},speed:1.1,onHit:()=>i(3,.9)}],[e,t,{clip:"sweep",res:"dodge",dodge:"duck",cam:"wide",speed:1.25,onHit:()=>i(2,.62)}],[e,t,{clip:"cleave",res:"block",cam:"wideR",speed:1.2,tail:.3}]]),s.detail(t,"tip"),await s.breath({dur:1.5,stand:!1,text:"\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4."}),await s.flow([[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.25}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",cam:"wideR",camO:{cut:!0},speed:1.25,tail:.18}]]),await s.cutin(t,"ser",.6),await s.attack(t,e,{clip:"lunge",res:"hit",speed:1.3,cam:s.portrait?"wideR":"wide",name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",tail:.45,keep:!0,onHit:()=>ch(s,t,e)}),await s.reset(.3),await s.flow([[e,t,{clip:"double",res:["block","dodge"],dodge:"side",cam:"wide",speed:1.35,tail:.2}],[t,e,{clip:"whirl",res:"block",cam:"low",speed:1.3}]]),await s.attack(t,e,{clip:"rising",res:"hit",heavy:!0,finish:!0,cam:"wideR",speed:1.3,onHit:()=>i(2,1.1)}),s.caption("\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.",1.9),s.frame("wide",{k:2.4}),await s.wait(.35),s.smoke(pe(Wt(e),.35)),s.sfx("whoosh"),e.trailT=1,e.face=1,s.shotSpec=null;let n=s.token(Wt(e)+.1,.75,.2);await s.run(e,4.2,3.6),e.root.visible=!1,s.shot({yaw:.2,pitch:.62,tx:n.position.x,ty:.02,tz:n.position.z,dist:.95,fov:30,cut:!0,roll:0},1),s.camT.dist=.75,await s.real(1.5),s.cine(!1)},async spar(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{r:"s"}),s.cine(!0),s.caption("\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.",2.2),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.4),s.frame("wide",{cut:!0}),await s.flow([[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.2}],[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.25}],[e,t,{clip:"cleave",res:"dodge",dodge:"side",cam:"wideR",speed:1.25,tail:.2}],[t,e,{clip:"whirl",res:"dodge",dodge:"hop",cam:"low",speed:1.3,tail:.2}],[e,t,{clip:"chop",res:"block",cam:"wide",speed:1.3,tail:.3}]]),s.caption("\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.",3),await s.reset(.35),s.detail(t,"feet"),s.petals(pe(Wt(t)-.5,.25),16,{v:.5,dx:1.4,r:.5,h:.3,ttl:2,size:.05}),await s.breath({dur:1.2,stand:!1}),s.apart(t,e,2.5),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.15}],[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.3,tail:.2}],[t,e,{clip:"twin",res:["block","block"],cam:"otsB",camO:{cut:!0},speed:1.4,tail:.2}]]),await s.cutin(e,"s",.55),Ji(s,e,.8),await s.attack(e,t,{clip:"lunge",res:"dodge",dodge:"side",cam:"wideR",name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.3,tail:.25,keep:!0,onHit:()=>{oa(s,e,t,"side"),s.petals(pe(Wt(t),.5),40,{dx:e.face*2.4,v:1.2})}}),e.au&&(e.au.want=0),await s.reset(.25),s.face(t,{k:3}),await s.breath({dur:.9}),await s.attack(e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.3,tail:.2,keep:!0}),s.slow(.6,.5),e.play("hit",.3,.55),t.meet=null,await s.attack(t,e,{clip:"spin",res:"stop",cam:"wide",camO:{k:6,zoom:.86,ty:.62},name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",hold:.35,keep:!0,speed:1.5,onHit:()=>{let i=t.x,n=Wt(e)-t.face*.87;s.rtween(.14,r=>{t.x=i+(n-i)*r}).catch(()=>{}),jb(s,t,e),ch(s,t,e,{far:2.4,y:.8})}}),await s.real(.7),s.frame("neck",{cut:!0,k:1,w:1.75,hgt:.92,ty:.76,tx:(Wt(t)+Wt(e))/2+.06*t.face,yaw:-.3}),s.camSpin=.05,await s.real(1.7),s.cine(!1)},async betray(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{l:"cry",r:"smk"}),s.cine(!0),s.caption('"\uBC31\uB9AC\uD604\u2014!!"',1.6),await s.cutin(t,"cry",.7),s.apart(t,e,2.8),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.2}],[t,e,{clip:"combo",skip:1,res:["block","dodge"],dodge:"side",cam:"chaseB",camO:{cut:!0},speed:1.45,tail:.15}]]),await s.attack(t,e,{clip:"chop",speed:1.4,res:"block",heavy:!0,repel:!0,cam:"wide"}),s.caption("\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.",2.6),t.express(1,1.4),await s.wait(.3),await s.reset(),Ji(s,e),s.warp(t,t.x-1.2),e.play("charge",.2,1.1),s.frame("heroB",{cut:!0,k:1}),await s.real(1),s.toIdle(e,.3),s.face(t,{k:3}),await s.breath({dur:1.2,text:"\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C."}),await s.cutin(e,"smk",.65),s.apart(e,t,2.8),await s.flow([[e,t,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.2,onHit:()=>{oa(s,e,t,"up"),s.crack(Wt(t),0,1.9),s.caption("\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.",2.4)}}],[e,t,{clip:"sweep",res:"hit",hurt:"stagger",cam:"wideR",speed:1.3,tail:.2}],[e,t,{clip:"cleave",res:"hit",heavy:!0,noslow:!0,finish:!0,cam:"wide",speed:1.25,tail:.5,onHit:()=>{s.breakSword(t,.48),s.sfx("snap"),s.slow(.16,1.6),t.express(1,3)}}]]),s.caption("\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.",1.7),s.P.hushT=.8,s.frame("faceA",{k:1.5,cut:!0,w:.6,hgt:.5}),e.root.visible=!1,await s.wait(1),s.P.hushT=0,await s.reset(.15),e.root.visible=!0;let i=-.625,n=i+.62-(t.x+t.kx);s.warp(t,t.x+n),s.warp(e,e.x+n),s.stage.gust+=1,Ji(s,e,1.2),await s.attack(e,t,{clip:"lunge",res:"hit",heavy:!0,down:!0,noslow:!0,cam:"wide",camO:{yaw:.3,k:5,cut:!0},keep:!0,tail:.05,speed:1.35,onHit:()=>oa(s,e,t)});let r=s.portrait,a=t.x+t.kx,o=s.stage.bay(a-.62),l=t.z,c=t.aim;t.kv=t.kx=0,t.dash=!0,t.play("heavy",.08,.7,.1),t.trailT=0,t.fling={d:pe(.25,0,1).normalize(),k:0},s.slow(.5,1.6),s.after(.2,()=>{s.flows.drop(),s.speed(!1),s.shotSpec=null,s.shot({yaw:r?.06:-.5,pitch:.06,tx:o+(r?.16:.12),ty:.7,tz:-2.1,dist:r?4.9:3.3,fov:34,cut:!0,roll:.03},2),s.camSpin=0}),s.tween(.62,h=>{t.x=a+(o-a)*h,t.z=l+(-2.5-l)*h,t.y=.34*Math.sin(Math.PI*Math.min(1,h*1.02))+.2*h,t.aim=c-1.1*Math.min(1,h*1.8),t.fling.k=.8*Math.min(1,h*2.4),t.tilt=.85*h,t.tiltV=0},h=>h).catch(()=>{}),await s.wait(.58),s.breakRail(o),s.hitstop(.1),await s.tween(.42,h=>{t.z=-2.5-.8*h,t.x=o-.06*h,t.y=.2-1.7*h*h,t.tilt=.85+.8*h,t.tiltV=0},h=>h),t.root.visible=!1,t.dash=!1,t.fling=null,e.au&&(e.au.want=e.au.k=0),e.play("stand",0,1,.6),e.express(0,0),s.warp(e,o+.55),e.z=-1.35,e.aim=0,e.nod=.3,s.scale=1,s.slowT=0,s.P.hushT=.45,e.kx=e.kv=0,e.update(0),s.frame("faceB",{cut:!0,k:1,w:.7,hgt:.56,yaw:-.72,pitch:-.12,clear:!1}),await s.real(1.1),e.aim=-1.2,e.nod=.5,e.update(0),s.shotSpec=null,s.shot({yaw:-.3,pitch:-.02,tx:o+(r?.42:.3),ty:.72,tz:-1.5,dist:r?4:3.1,fov:34,cut:!0,roll:0},1),s.camSpin=-.05,s.camT.dist=r?3.5:2.7,await s.real(1.8),s.P.hushT=0,s.cine(!1)},async hyun(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604"),s.cine(!0);let i=t.x,n=e.x,r=.54;s.warp(t,i-r),s.warp(e,n+r),s.stage.prints(-6.2,t.x-.06,t.z),s.stage.prints(6.2,e.x+.06,e.z),s.move(t,i,1.5).catch(()=>{}),s.move(e,n,1.5).catch(()=>{});for(let[c,h]of[[.85,0],[1.4,.5]])s.after(c,()=>{s.stage.prints(i-r*(1-h)-.06,i-r*(.5-h)-.04,t.z),s.stage.prints(n+r*(1-h)+.06,n+r*(.5-h)+.04,e.z)});s.caption("\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.",2.4),s.shotSpec=null,s.shot({yaw:s.portrait?1.12:.3,pitch:s.portrait?.42:.62,tx:(i+n)/2,ty:.3,tz:0,dist:s.portrait?8:4.6,fov:34,cut:!0,roll:0},.8),s.camT.pitch=.34,s.camT.dist*=.86,await s.real(1.5),Ji(s,e),e.play("charge",.2,1.15),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.2),s.toIdle(e,.25),await s.flow([[e,t,{clip:"cross",res:"block",cam:"wide",speed:1.3}],[e,t,{clip:"double",res:["block","block"],cam:"wideR",speed:1.4}],[e,t,{clip:"cleave",res:"hit",heavy:!0,cam:"low",speed:1.3,tail:.5,onHit:()=>s.crack(Wt(t),0,1.4)}]]),s.caption("\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.",2.8),await s.wait(.3),await s.reset(),s.detail(t,"mist"),s.petals(pe(Wt(t)+.5*t.face,1.25),14,{v:.25,r:.5,h:.3,up:-.2,ttl:4,size:.045,grav:.22}),t.express(2,1.3),await s.breath({dur:1.8,stand:!1,text:"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4."});let a=()=>{t.trailT=.4,s.petals(pe(Wt(t),.6),12,{v:.7,ttl:1.8,size:.05})};Ji(s,e),await s.cutin(e,"ang",.55),s.apart(e,t,2.7),await s.attack(e,t,{clip:"leap",res:"dodge",dodge:"roll",fly:!0,cam:"low",camO:{cut:!0},speed:1.2,name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",keep:!0,tail:.55,onHit:()=>{oa(s,e,t,"over"),a()}}),s.toIdle(e,.3),s.toIdle(t,.3),s.frame("wide",{cut:!0}),await s.swap(.36),await s.flow([[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.35,tail:.18,onHit:a}],[t,e,{clip:"cross",res:"hit",cam:"chaseB",camO:{cut:!0},speed:1.35,tail:.3}]]),s.frame("wide",{cut:!0,k:4}),s.caption("\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.",2.2),await s.reset(.3),Ji(s,e),await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["duck","side"],cam:"wide",speed:1.4,tail:.18,onHit:a}],[t,e,{clip:"rising",res:"hit",cam:"low",speed:1.35,tail:.3}]]),s.caption("\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.",2.2),await s.reset(.3),Ji(s,e),s.frame("faceB",{cut:!0,k:1.5}),await s.real(.8),await s.attack(e,t,{clip:"lunge",speed:1.45,res:"dodge",dodge:"side",cam:"otsA",camO:{cut:!0},keep:!0,tail:.2,onHit:()=>{oa(s,e,t,"side"),a()}}),await s.reset(.2),await s.cutin(t,"ser",.7),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Zd(s,t,e),e.au&&(e.au.want=0),e.play("stagger",.1,.8),e.kv+=t.face*1.5,t.rmK=0,t.play("stand",.5);let o=Wt(e)+t.face*.1,l=s.disarm(e,Wt(e)-t.face*.62,.34,{t:.95,h:.75,n:2}).catch(()=>{});s.slow(.4,1.6),s.frame("wideR",{k:5,cut:!0}),await s.wait(.42),s.shotSpec=null,s.shot({yaw:.25,pitch:.1,tx:o-t.face*.72,ty:.24,tz:.3,dist:1.7,fov:30,cut:!0,roll:0},1),s.camSpin=.06,await l,e.kneel(1,.55),s.scale=1,s.slowT=0,await s.real(.85),t.warped=!0,t.x=Wt(e)+t.face*.6,t.kx=0,t.face=-t.face,t.aim=0,t.play("spin",0,1,1.12),t.z=.2,e.face=-e.face,e.kx=e.kv=0,e.play("hit",0,.5,.45),e.meet={at:()=>pe(Wt(e)-e.face*.1,.04,.3),a:.01,b:.2,tip:!0,hold:!0},s.frame("wide",{cut:!0,k:1.4,zoom:.95}),await s.wait(.2),t.cur.paused=!0,t.meet={at:()=>ef(e,t).add(pe(t.face*.06,.025,.075)),a:.25,b:.2,tip:!0,hold:!0,lim:1.1},e.nod=-.2,e.express(1,9,1),s.dustSnow(Wt(e)),await s.real(1.2),s.frame("neck",{cut:!0,k:1,w:1.3,hgt:1,ty:.68,yaw:-.1*t.face}),await s.real(1.2),s.frame("faceB",s.portrait?{cut:!0,k:1,w:.56,hgt:.5}:{cut:!0,k:1,w:.46,hgt:.4}),await s.real(1.1),t.express(1,2,.6),s.frame("closeA",{cut:!0,k:1,w:1.05,hgt:.7,yaw:.16*t.face,pitch:0,tx:Wt(t)+t.face*.26,clear:!1}),await s.real(1.5),s.cine(!1)},async final(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uB0A8\uAD81\uD601"),s.cine(!0),Ji(s,e,.8);let i=s.fighters&&Yb(s,e);s.caption("\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.",2.8),s.frame("heroB",{k:1.2,cut:!0}),await s.real(1),await s.cutin(e,"smk",.55),s.apart(e,t,2.6),await s.flow([[e,t,{clip:"broad",res:"dodge",dodge:"hop",fly:!0,cam:"top",camO:{cut:!0,tx:(Wt(t)+Wt(e))/2-.42,zoom:1.22},name:"\u8987\u5929\u7F61\u6C23",sub:"\uD328\uCC9C\uAC15\uAE30",speed:1.05,tail:.3,onHit:()=>{s.frame("low",{cut:!0,k:3}),Zs(s,e,5)}}],[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.35}],[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.4}],[e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.2,tail:.2,onHit:()=>Zs(s,e,2)}]]),await s.attack(t,e,{clip:"cleave",res:"block",repel:!0,heavy:!0,cam:"wide",keep:!0,tail:.3,speed:1.35}),s.flows.dome(pe(Wt(e),.1),Al,{s0:.6,s1:1.5,ttl:.9}),s.caption("\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.",2.4),s.toIdle(e,.3),Ji(s,e,1),await s.wait(.2),await s.flow([[e,t,{clip:"chop",res:"block",heavy:!0,cam:"wideR",speed:1.2,onHit:()=>Zs(s,e,3)}],[e,t,{clip:"cleave",res:"hit",heavy:!0,finish:!0,cam:"low",speed:1.2,tail:.5,onHit:()=>Zs(s,e,5)}]]),s.caption("\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.",2.6),await s.wait(.35),await s.reset(),s.face(t,{k:3}),await s.breath({dur:1.5,text:"\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B."});let n=()=>{t.trailT=.4};await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["weave","duck"],cam:"wide",speed:1.3,tail:.2,onHit:()=>{Zs(s,e,2),n()}}],[t,e,{clip:"whirl",res:"hit",cam:"low",speed:1.4,tail:.2}],[e,t,{clip:"sweep",res:"dodge",dodge:"side",cam:"wideR",speed:1.3,tail:.18,onHit:()=>{Zs(s,e,3),n()}}]]),await s.reset(.15),await s.cutin(t,"ang",.55),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Zd(s,t,e,{wait:.3,hold:.45,n:5}),e.play("heavy",.08,1),e.kv+=t.face*2,e.au&&(e.au.want=.3),s.frame("wideR",{k:5,cut:!0}),s.caption('"\uC774, \uC774\uB188\uC774\u2026!"',1.8),await s.wait(.9),t.face=-t.face,e.face=-e.face,t.aim=e.aim=0,await s.reset(.5),Ji(s,e,1.25),s.frame("faceB",{k:1.2,cut:!0,w:.6,hgt:.56}),s.caption("\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.",2.6),e.play("charge",.2,.9),e.gather=!0,e.express(0,3,.9),s.stage.gust+=1.5,await s.real(1.1),s.frame("wide",{k:2,cut:!0,zoom:1.12,pitch:-.06});for(let u=0;u<6;u++)s.after(u*.16,()=>{if(s.dead)return;let d=u%2?1:-1;s.flows.pillar(pe(Wt(e)+d*(.35+u*.13),0,-.3-yi()*.5),Al,{h:1.5+yi()*.4,w:.85,ttl:1}),s.crack(Wt(e)+d*.3*u,-.1,1.3),s.shake(.03+u*.008),s.sfx("thud")});await s.real(1.5),s.flows.drop();let r=e.x;s.warp(e,r+e.face*-1.5),s.frame("hero",{k:2.5,cut:!0,yaw:.35*t.face}),t.play("focus",.3),await s.breath({dur:2,text:"\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4."}),e.gather=!1,i.off=!0,await s.cutin(t,"ser",.75),s.warp(e,r),s.frame("wide",{cut:!0,zoom:1.05}),s.slow(.015,99),s.ink(!0,pe(Wt(t),.7)),s.title("\u96EA\u88CF\u7121\u540D","\uC124\uB9AC\uBB34\uBA85"),s.sfx("wind"),await s.real(1.35);let a=t.face,o=Wt(e)+a*1.02,l=t.x;s.scale=1,s.slowT=0,t.rmK=0,t.play("chop",.05,1.6,.2),t.trailT=.3,s.sfx("slash"),t.dash=!0,await s.tween(.24,u=>{t.x=l+(o-l)*u,t.z=.36*Math.sin(u*Math.PI)}),t.dash=!1;let c=pe(Wt(e),.72,.3);s.slow(.02,99),s.cuts(c,1,{ink:!0,color:328965,s:7,roll:-.22,ttl:.09}),await s.real(1.25),s.ink(!1),s.scale=1,s.slowT=0,s.impactCut(2),s.breakSword(e,.4,{stick:[Wt(e)-a*.85,.42]}),s.sfx("snap"),s.sfx("qi"),e.au&&(e.au.want=0),e.au=null,e.play("stagger",.1,.7),t.play("stand",.4),s.impact(c,{big:!0,ring:!0,tint:tf,dir:a}),s.flows.dome(c,16777215,{s0:.3,s1:3.4,ttl:.8}),s.shake(.09),s.sfx("hit"),s.sfx("thud"),s.frame("wideR",{cut:!0,k:3}),s.slow(.3,1.4),s.petals(pe(Wt(e),.1),90,{tile:qt.snow,color:[1,1,1,.95],v:2.6,r:1.1,size:.045,ttl:3,up:1.3,grav:1.1}),e.express(1,2.4),await s.wait(.62);let h=Wt(e);e.kneel(1,.5),await s.wait(.5),s.scale=1,s.slowT=0,e.meet={at:()=>pe(Wt(e)+e.face*.34,.02,.2),a:.4,b:.3,tip:!0,hold:!0,lim:.9},s.dustSnow(h,46),s.sfx("thud"),s.shake(.05),s.punch(8),await s.real(.75),s.shotSpec=null,s.shot({yaw:.3,pitch:.1,tx:h-a*.85,ty:.15,tz:.4,dist:1.25,fov:30,cut:!0,roll:0},1),s.camSpin=.06,await s.real(.8),s.face(t,{k:1,w:.5,hgt:.44}),t.express(2,.5),s.puff(t,12),await s.real(1.15),e.nod=.12,s.frame("wide",{cut:!0,k:1,zoom:1}),s.frame("wide",{k:.8,cut:!1,zoom:.84}),await s.real(2.3),s.cine(!1)}};function Yb(s,t){let e={off:!1},i=()=>{s.dead||e.off||t.down||(s.parts.spawn([Wt(t)+(yi()-.5)*.5,.06,(yi()-.5)*.3],[(yi()-.5)*.1,.35+yi()*.3,0],[1,.94,.92,.22],.16,1.4,0,.6,0,{tile:qt.smoke,grow:2}),s.after(.12,i))};return i(),e}var nf={en:{'"\uBC31\uB9AC\uD604\u2014!!"':'"Baekri Hyeon\u2014!!"','"\uC774, \uC774\uB188\uC774\u2026!"':'"You... you little...!"',"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4.":"...Empty yourself. Remember Master's plum branch.","\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B.":"...Count your breaths. One. Two. Three.",\uAC74\uB108\uB6F0\uAE30:"Skip","\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.":"Snow melts to steam with every step. A hundred and twenty years of inner energy.","\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.":"From wrist to shoulder, my arm turns to ice.","\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.":"The blade never reaches me.","\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.":"The sword broke. My father's sword.",\uB099\uB9E4\uBB34\uC131:"Falling Plum, No Sound",\uB0A8\uAD81\uD601:"Namgung Hyeok","\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4.":"In the snow there are no names. Breathe all the way out.","\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.":"Two sets of footprints in the snow. No one else's.","\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.":"Too late. I ran out of air.","\uB458.":"Two.","\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.":"Meeting it is force, too.","\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.":"The Alliance Leader draws up all hundred and twenty years of it.",\uBB34\uB9BC\uB9F9\uC8FC:"Lord of the Martial Alliance","\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790":"Pupil of a Nameless Mountain","\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.":"Holding back is force. Meeting it is force. Force cannot win this.","\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.":"Holding it back is force.","\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.":"It was not a weight anyone could hold back.","\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4.":"Don't hold it back. Don't meet it. Just let go.",\uBC31\uB9AC\uD604:"Baekri Hyeon",\uBC31\uD64D\uAD00\uC77C:"White Rainbow Pierces the Sun","\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.":"It won't cut. His qi stands like a wall.","\uBCF5\uBA74\uC758 \uC790\uAC1D":"The Masked Assassin","\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.":"The mask slips away beyond the bamboo.","\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.":"My brother's sword has no openings. Except between one breath and the next.",\uC124\uB9AC\uBB34\uBA85:"Nameless in the Snow","\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.":"Hundreds of eyes turn to the stage.",\uC228:"breath","\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C.":"Take it with breath, the way Master taught.","\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026":"Steadying the breath\u2026","\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.":"Cut when your breath is all the way out. Exactly then.","\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.":"All his inner energy, cutting only air.",\uC5F0\uBB34\uC9C4:"Yeon Mujin","\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.":"Too early. I tensed up.","\uC774\uB984 \uC5C6\uB294 \uAC80":"The Sword Without a Name","\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615":"First Disciple of Cheongun",\uCCAD\uD48D\uBD88\uC9C4:"Clear Wind Sweeps the Dust","\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.":"The same mask as that night eight years ago. My hands shake.",\uD328\uCC9C\uAC15\uAE30:"Heaven-Conquering Qi","\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4.":"One, two, three. A long breath out.","\uD558\uB098.":"One.",\uD751\uC758\uC778:"Man in Black","\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.":"Force alone cannot overcome a hundred and twenty years."}};var Rl=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq1Zkdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:59Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var b=m.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var S=0,y=0;y<m.length;++y)v[S++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,S)}function l(m,v,y,b,S,w,_){var M=m.exports.sbrk,R=b+3&-4,A=M(R*S),P=M(w.length),L=new Uint8Array(m.exports.memory.buffer);L.set(w,P);var U=v(A,b,S,P,w.length);if(U==0&&_&&_(A,R,S),y.set(L.subarray(A,A+b*S)),M(A-M(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function f(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),S=u.length;S<m;++S)u[S]=p(b);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(b)}function x(m,v,y,b,S){for(var w=u[0],_=1;_<u.length;++_)u[_].pending<w.pending&&(w=u[_]);return new Promise(function(M,R){var A=new Uint8Array(y),P=++d;w.pending+=m,w.requests[P]={resolve:M,reject:R},w.object.postMessage({id:P,count:m,size:v,source:A,mode:b,filter:S},[A.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var b=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){f(m)},decodeVertexBuffer:function(m,v,y,b,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,y,b,r.exports[c[S]])},decodeIndexBuffer:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,y,b)},decodeIndexSequence:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexSequence,m,v,y,b)},decodeGltfBuffer:function(m,v,y,b,S,w){l(r,r.exports[h[S]],m,v,y,b,r.exports[c[w]])},decodeGltfBufferAsync:function(m,v,y,b,S){return u.length>0?x(m,v,y,h[b],c[S]):a.then(function(){var w=new Uint8Array(m*v);return l(r,r.exports[h[b]],w,m,v,y,r.exports[c[S]]),w})}}})();var xi={};xi.supported=!0;xi.ready=Promise.resolve();function gi(s){if(!s)throw new Error("Assertion failed")}function Cl(s){return s>>>1^-(s&1)}xi.decodeVertexBuffer=(s,t,e,i,n)=>{gi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),l=r===0?e:e+e/4,c=i.length-l,h=i.slice(c,c+e),u=r===0?null:i.slice(c+e,c+l),d=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let g=Math.min(t-x,a),m=(g+15&-16)>>>4,v=(m+3&-4)>>>2,y=d;d+=r===0?0:e/4,o.fill(0);for(let b=0;b<e;b++){let S=b*g,w=r===0?0:i[y+(b>>>2)]>>>((b&3)<<1)&3;if(w===2)continue;if(w===3){o.set(i.subarray(d,d+g),S),d+=g;continue}let _=d;d+=v;for(let M=0;M<m;M++){let R=i[_+(M>>>2)]>>>((M&3)<<1)&3,A=p[r===0?0:w+1][R],P=S+(M<<4);if(A!==0)if(A===1){let L=d;d+=2;for(let U=0;U<16;U++){let D=U&7,z=i[L+(U>>>3)]>>>D&1;z===1&&(z=i[d++]),o[P+U]=z}}else if(A===2){let L=d;d+=4;for(let U=0;U<16;U++){let D=6-((U&3)<<1),z=i[L+(U>>>2)]>>>D&3;z===3&&(z=i[d++]),o[P+U]=z}}else if(A===4){let L=d;d+=8;for(let U=0;U<16;U++){let D=4-((U&1)<<2),z=i[L+(U>>>1)]>>>D&15;z===15&&(z=i[d++]),o[P+U]=z}}else o.set(i.subarray(d,d+16),P),d+=16}}for(let b=0;b<g;b++){let S=x+b;for(let w=0;w<e;w+=4){let _=r===0?0:u[w>>>2]&3;if(gi(_!==3),_===0)for(let M=w;M<w+4;M++){let R=Cl(o[M*g+b]),A=h[M]+R&255,P=S*e+M;s[P]=h[M]=A}else if(_===1)for(let M=w;M<w+4;M+=2){let R=Cl(o[M*g+b]+(o[(M+1)*g+b]<<8)),A=h[M]+(h[M+1]<<8);A=A+R&65535;let P=S*e+M;s[P]=h[M]=A&255,s[P+1]=h[M+1]=A>>>8}else if(_===2){let M=w,R=o[M*g+b]+(o[(M+1)*g+b]<<8)+(o[(M+2)*g+b]<<16)+(o[(M+3)*g+b]<<24),A=h[M]+(h[M+1]<<8)+(h[M+2]<<16)+(h[M+3]<<24),P=u[w>>>2]>>>4;A=A^(R>>>P|R<<32-P);let L=S*e+M;s[L]=h[M]=A&255,s[L+1]=h[M+1]=A>>>8&255,s[L+2]=h[M+2]=A>>>16&255,s[L+3]=h[M+3]=A>>>24}}}}let f=Math.max(l,r===0?32:24);if(gi(d==i.length-f),n==="OCTAHEDRAL"){gi(e===4||e===8);let x=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4),g=e===4?127:32767;for(let m=0;m<t*4;m+=4){let v=x[m+0],y=x[m+1],b=x[m+2];v/=b,y/=b;let S=1-Math.abs(v)-Math.abs(y),w=Math.max(-S,0);v-=v>=0?w:-w,y-=y>=0?w:-w;let _=g/Math.sqrt(v*v+y*y+S*S);x[m+0]=Math.round(v*_),x[m+1]=Math.round(y*_),x[m+2]=Math.round(S*_)}}else if(n==="QUATERNION"){gi(e===8);let x=new Int16Array(s.buffer,s.byteOffset,t*4);for(let g=0;g<t*4;g+=4){let m=x[g+3],v=m&3,y=Math.SQRT1_2/(m|3),b=x[g+0]*y,S=x[g+1]*y,w=x[g+2]*y,_=Math.sqrt(Math.max(0,1-b*b-S*S-w*w));x[g+(v+1)%4]=Math.round(b*32767),x[g+(v+2)%4]=Math.round(S*32767),x[g+(v+3)%4]=Math.round(w*32767),x[g+(v+0)%4]=Math.round(_*32767)}}else if(n==="EXPONENTIAL"){gi((e&3)===0);let x=new Uint32Array(1),g=new Float32Array(x.buffer),m=new Int32Array(s.buffer,s.byteOffset,t*(e/4)),v=new Float32Array(s.buffer,s.byteOffset,t*(e/4));for(let y=0;y<t*(e/4);y++){let b=m[y],S=b>>24,w=b<<8>>8;x[0]=S+127<<23,v[y]=g[0]*w}}else if(n==="COLOR"){gi(e===4||e===8);let x=(1<<e*2)-1,g=new(e===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,t*4),m=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4);for(let v=0;v<t*4;v+=4){let y=g[v+0],b=m[v+1],S=m[v+2],w=g[v+3],M=(1<<31-Math.clz32(w)+1)-1,R=y+b-S,A=y+S,P=y-b-S,L=w&M>>1;L=L<<1|L&1;let U=x/M;g[v+0]=Math.round(R*U),g[v+1]=Math.round(A*U),g[v+2]=Math.round(P*U),g[v+3]=Math.round(L*U)}}};function os(s,t){return s[s.offset-1-t&s.length-1]}function ke(s,t){let e=s.offset;s[e]=t,s.offset=e+1&s.length-1}xi.decodeIndexBuffer=(s,t,e,i)=>{gi(i[0]===225),gi(t%3===0),gi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=t/3,a=1,o=a+r,l=i.length-16;function c(){let g=0;for(let m=0;;m+=7){let v=i[o++];if(g|=(v&127)<<m,v<128)return g}}let h=0,u=0,d=new Uint32Array(32),p=new Uint32Array(16);d.offset=0,p.offset=0;function f(g){return u+=Cl(g)}let x=0;for(let g=0;g<r;g++){let m=i[a++],v=m>>>4,y=m&15;if(v<15){let b=os(d,(v<<1)+0),S=os(d,(v<<1)+1),w=-1;if(y===0)w=h++,ke(p,w);else if(y<13)w=os(p,y);else if(y===13)w=--u,ke(p,w);else if(y===14)w=++u,ke(p,w);else if(y===15){let _=c();w=f(_),ke(p,w)}ke(d,S),ke(d,w),ke(d,w),ke(d,b),n[x++]=b,n[x++]=S,n[x++]=w}else{let b=-1,S=-1,w=-1;if(y<14){let _=i[l+y],M=_>>>4,R=_&15;b=h++,M===0?S=h++:S=os(p,M-1),R===0?w=h++:w=os(p,R-1),ke(p,b),M===0&&ke(p,S),R===0&&ke(p,w)}else{let _=i[o++];_===0&&(h=0);let M=_>>>4,R=_&15;y===14?b=h++:b=f(c()),M===0?S=h++:M===15?S=f(c()):S=os(p,M-1),R===0?w=h++:R===15?w=f(c()):w=os(p,R-1),ke(p,b),(M===0||M===15)&&ke(p,S),(R===0||R===15)&&ke(p,w)}ke(d,b),ke(d,S),ke(d,S),ke(d,w),ke(d,w),ke(d,b),n[x++]=b,n[x++]=S,n[x++]=w}}};xi.decodeIndexSequence=(s,t,e,i)=>{gi(i[0]===209),gi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<t;l++){let c=a(),h=c&1,u=Cl(c>>>1);n[l]=o[h]+=u}};xi.decodeGltfBuffer=(s,t,e,i,n,r)=>{let a={ATTRIBUTES:xi.decodeVertexBuffer,TRIANGLES:xi.decodeIndexBuffer,INDICES:xi.decodeIndexSequence};gi(a[n]!==void 0),a[n](s,t,e,i,r)};xi.decodeGltfBufferAsync=(s,t,e,i,n)=>{let r=new Uint8Array(s*t);return xi.decodeGltfBuffer(r,s,t,e,i,n),Promise.resolve(r)};function sf(s){let t={p:{}},e=(u,d)=>t.p[u]||(t.p[u]=d().catch(p=>{throw delete t.p[u],p}));async function i(u){let d=await fetch(u);if(!d.ok)throw new Error(u+" "+d.status);return d.json()}async function n(u){let d=await fetch(u);if(!d.ok)throw new Error(u+" "+d.status);return new Uint8Array(await d.arrayBuffer())}let r=u=>u.data?Promise.resolve(Uint8Array.from(atob(u.data),d=>d.charCodeAt(0))):n(s+u.file),a=()=>e("dec",()=>(Rl.supported?Rl.ready.then(()=>Rl):Promise.reject(new Error("no wasm"))).catch(()=>xi)),o=u=>e("m:"+u,async()=>{let d=await i(s+u+".json");if(!d.bin)return d;let[p,f]=await Promise.all([r(d.bin),a()]),x=A=>p.subarray(d.bin.at[A][0],d.bin.at[A][0]+d.bin.at[A][1]),g=d.n,m=new Uint8Array(g*24),v=new Uint8Array(d.bin.icount*d.bin.isz);f.decodeVertexBuffer(m,g,24,x("v")),f.decodeIndexBuffer(v,d.bin.icount,d.bin.isz,x("i"));let y=new Uint8Array(g*6),b=new Uint8Array(g*4),S=new Uint8Array(g*4),w=new Uint8Array(g*4),_=new Uint8Array(g*3),M=d.lod?new Uint8Array(g*3):null,R=d.lod&&d.lod.map((A,P)=>{let L=new Uint8Array(A*d.bin.isz);return f.decodeIndexBuffer(L,A,d.bin.isz,x("ls"[P])),L});for(let A=0,P=0;A<g;A++,P+=24){for(let L=0;L<6;L++)y[A*6+L]=m[P+L];for(let L=0;L<4;L++)b[A*4+L]=m[P+6+L],S[A*4+L]=m[P+10+L],w[A*4+L]=m[P+14+L];for(let L=0;L<3;L++)_[A*3+L]=m[P+18+L],M&&(M[A*3+L]=m[P+21+L])}return Object.assign(d,{pos:y,uv:b,jo:S,we:w,nor:_,idx:v},M?{cloth:M,lodL:R[0],lodS:R[1]}:{})});return{face:u=>e("f:"+u,()=>new Rn().loadAsync(s+"face_"+u+".webp").catch(()=>null)),model:o,texture:u=>e("t:"+u,()=>new Rn().loadAsync(s+u+".webp")),clips:()=>e("clips",async()=>{let[u,d]=await Promise.all([i(s+"clips.json"),o("mj")]),p=u;if(u.bin){let[f,x]=await Promise.all([r(u.bin),a()]);p={};let g=(m,v,y)=>{let b=new Uint8Array(v*y),S=u.bin.at[m];return x.decodeVertexBuffer(b,v,y,f.subarray(S[0],S[0]+S[1])),b};for(let[m,v]of Object.entries(u.clips)){let y=Object.assign({},v,{rot:{},tr:{}});for(let[b,S]of Object.entries(v.rot))y.rot[b]=g(m+"/r/"+b,S,8);for(let[b,S]of Object.entries(v.tr||{}))y.tr[b]=g(m+"/t/"+b,S,12);p[m]=y}}return Vd(p,d.rest[0])})}}var dh="b3d/",Ui={mj:{model:"mj",scale:1,idle:"idleG",hem:.33,trail:10475775,sword:{kind:"jian",len:.44,blade:14213868,guard:6181440,grip:3806482,tassel:2903930}},bh:{model:"bh",scale:1.05,gold:!0,idle:"idleH",trail:16767370,sword:{kind:"jian",len:.5,blade:15920350,guard:13214812,grip:15524556,tassel:15787728}},ng:{model:"ng",scale:1.12,idle:"idleC",dark:!0,trail:16726556,sword:{kind:"dao",len:.56,w:.036,blade:13222586,guard:9313812,grip:2233360,tassel:null},aura:16726556},mask:{model:"mask",scale:1,idle:"idleC",trail:10120191,dark:!0,sword:{kind:"jian",len:.48,blade:5985896,guard:2760752,grip:1709088,tassel:8000544}}},Jb=.44+.097;Ui.mjs=Object.assign({},Ui.mj,{sword:{kind:"branch",len:.46,bare:!0,bark:5914672}});Ui.mjb=Object.assign({},Ui.mj,{trail:16762580,sword:{kind:"branch",len:.5}});Ui.mjh=Object.assign({},Ui.mj,{sword:Object.assign({},Ui.mj.sword,{len:.27}),reachK:(.27+.097)/Jb});var rf={mj:"\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790",mjh:"\uC774\uB984 \uC5C6\uB294 \uAC80",bh:"\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615",mask:"\uBCF5\uBA74\uC758 \uC790\uAC1D",ng:"\uBB34\uB9BC\uB9F9\uC8FC"},Mi={out:s=>1-Math.pow(1-s,3),io:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,lin:s=>s},Ie=(s,t,e)=>Math.max(t,Math.min(e,s)),Zb=(s,t)=>s.spin!==void 0?s.spin:{wide:.05,wideR:-.05,low:.07,otsA:.05,otsB:-.05,chaseA:.06,chaseB:-.06}[t]||0,He=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},$b=`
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
.b3 .band{position:absolute;left:-4%;right:-4%;top:50%;height:clamp(150px,34vh,340px);z-index:6;pointer-events:none;overflow:hidden;transform:translateY(-50%) skewY(-5deg) scaleY(0);opacity:0;transition:transform .2s cubic-bezier(.5,0,.8,.5),opacity .1s;--c:#8fc7ff;background:linear-gradient(90deg,#050507,color-mix(in srgb,var(--c) 26%,#0a0a0e) 40%,color-mix(in srgb,var(--c) 40%,#0a0a0e) 60%,#050507);border-top:3px solid color-mix(in srgb,var(--c) 70%,#fff);border-bottom:3px solid color-mix(in srgb,var(--c) 70%,#fff);box-shadow:0 0 40px rgba(0,0,0,.8)}
.b3 .band.on{transform:translateY(-50%) skewY(-5deg) scaleY(1);opacity:1;transition:transform .16s cubic-bezier(.2,.9,.3,1),opacity .04s}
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
`,ca={tier:void 0,dpr:void 0},ri=null,$s=null,hh={},ua=s=>hh[s]||(hh[s]=new Rn().loadAsync(s).catch(()=>{delete hh[s];let t=document.createElement("canvas");t.width=t.height=4;let e=t.getContext("2d");return e.fillStyle="#777",e.fillRect(0,0,4,4),new _i(t)})),af=s=>dh+"floor_"+(fn[s]||fn.arena).floor+".webp",of=s=>dh+"side_"+(fn[s]?s:"arena")+".webp",{model:lf,texture:cf,clips:hf,face:uf}=sf(dh),ha={clips:null};function df(s={}){let t=[s.a||"mj",s.b].filter(Boolean);return Promise.all([hf(),ua(af(s.arena)),ua(of(s.arena)),...t.flatMap(e=>[lf(Ui[e].model),cf(Ui[e].model),uf(Ui[e].model)])]).catch(()=>{})}async function Qb(s){let t=Ui[s],e=t.model,[i,n,r,a]=await Promise.all([lf(e),cf(e),hf(),uf(e)]);ha.clips=r;let o=new bl(i,n,{sword:t.sword||{len:.01},ghost:t.trail,face:a,faceKey:e});return o.setClips(r),o.id=s,o.conf=t,o.root.scale.setScalar(t.scale),t.sword||(o.sword.visible=!1),o}var uh=class{constructor(t,e){this.dprCap=ca.dpr,this.id=t,this.ctx=e,this.lang=e.lang||"ko",this.dead=!1,this.paused=!1,this.t=0,this.scale=1,this.freeze=0,this.waits=[],this.tweens=[],this.result={flags:[]},this.events=[],this.rt=0,this.capEnd=0,this.nameEnd=0,this.shakeAmp=0,this.camS={yaw:0,pitch:.08,dist:3,tx:0,ty:.52,tz:0,fov:34},this.camT=Object.assign({},this.camS),this.camK=4,this.punchF=0,this.punchV=0,this.camSpin=0,this.shotSpec=null,this.camS.roll=this.camT.roll=0,this.rollK=0,this.fp=new C(0,.6,0),this.P={rad:0,ca:0,lines:0,linesT:0,dark:0,sA:0,sT:9,imp:[],ink:0,inkT:0,hush:0,hushT:0,fade:0,fadeD:1,dim:1,dimT:1}}build(){let t=this.ctx.root;if(t.textContent="",!document.getElementById("b3css")){let o=He("style");o.id="b3css",o.textContent=$b,document.head.appendChild(o)}let e=this.el=He("div","b3");t.appendChild(e),ri||(ri=new ul({antialias:!1,alpha:!1,powerPreference:"high-performance"}),ri.setClearColor(0,1),ri.shadowMap.enabled=!0,ri.shadowMap.type=$n,$s=new Tl(ri)),e.appendChild(ri.domElement),this.cap=He("div","cap"),this.name=He("div","name"),this.vs=He("div","vs"),this.band=He("div","band"),this.loadEl=He("div","load",this.tx("\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026"));let i=this.skipBtn=He("button","skip",this.tx("\uAC74\uB108\uB6F0\uAE30"));i.type="button",i.onclick=o=>{o.stopPropagation(),this.finish(!0)},[He("div","bar t"),He("div","bar b"),this.cap,this.band,this.name,this.vs,i,this.loadEl].forEach(o=>e.appendChild(o)),this.scene=new qn,this.cam=new Ze(34,1,.05,60);let n=this.arena=fn[this.ctx.cfg.arena]||fn.arena;this.scene.add(new Hr(n.sky,n.gnd,n.amb));let r=this.sun=new Hs(n.sunC,n.sunI);this.sunD=new C(...n.sun).normalize(),this.scene.add(r,r.target),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2.7,right:2.7,top:2.4,bottom:-2.2,near:.5,far:12}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=2.2,this.fill=new Hs(n.sky,this.sunD.z<0?1.15:.35),this.scene.add(this.fill,this.fill.target),this.pl=new Wr(16777215,0,4,1.6),this.scene.add(this.pl),dn.rim.value.set(...n.rim);let a=$s.u;a.uSh.value.set(...n.sh),a.uHi.value.set(...n.hi),a.uSat.value=n.sat,a.uCon.value=n.con;for(let o of["uInk","uImp","uRad","uCA","uLines","uShockA","uHush","uFade"])a[o].value=0;this.parts=new _l(this.scene),this.bursts=new Ml(this.scene),this.arcs=new yl(this.scene),this.flows=new wl(this.scene),this.debris=[],this.fighters=[],this.onResize=()=>this.resize(),addEventListener("resize",this.onResize),this.resize()}resize(){let t=this.el.clientWidth||2,e=this.el.clientHeight||2,i=Math.min(window.devicePixelRatio||1,t*e>12e5?1.5:2,this.dprCap||9);ri.setPixelRatio(i),ri.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.portrait=t/e<.8;let n=this.tier=this.tier===void 0?window.__bTier!==void 0?window.__bTier:ca.tier!==void 0?ca.tier:2:this.tier;$s.size(t*i,e*i,n>1?4:0),dn.px.value.set(1/t,1/e),dn.line.value=Math.max(.75,Math.min(t,e)/720*1.05),this.sun&&this.sun.shadow.mapSize.x!==(n>0?1024:512)&&(this.sun.shadow.mapSize.set(n>0?1024:512,n>0?1024:512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}async addFighter(t,e,i){let n=await Qb(t);n.x=n.home=e,n.face=i,n.play(n.conf.idle,0),n.idleName=n.conf.idle;let r=new Tt(this.bursts.plane,new Pe({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.scale.set(.5,.34,1),r.position.y=.004,r.renderOrder=-7,r.material.opacity=.5,this.scene.add(r),n.fsh=[0,1].map(()=>{let a=new Tt(this.bursts.plane,r.material.clone());return a.rotation.x=-Math.PI/2,a.scale.set(.24,.15,1),a.renderOrder=-6,this.scene.add(a),a}),n.shadow=r,n.conf.aura?(n.shroud(16722448,16747072,.5),n.au=this.flows.aura(n,n.conf.aura,2753030),n.au.want=.42):n.conf.gold&&(n.shroud(16747034,16765040,.3),n.au=this.flows.aura(n,16761946,8010248)),this.scene.add(n.root),this.fighters.push(n),n.update(0),n.hipY=n.bone.Hips.matrixWorld.elements[13]/n.conf.scale,n}wait(t){return new Promise((e,i)=>this.waits.push({at:this.t+t,res:e,rej:i}))}real(t){return new Promise((e,i)=>{let n={real:t,res:e,rej:i};this.waits.push(n)})}tween(t,e,i=Mi.out){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r}))}rtween(t,e,i=Mi.lin){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r,real:!0}))}after(t,e){this.real(t).then(e,()=>{})}hitstop(t){this.ctx.reduce||(this.freeze=Math.max(this.freeze,t))}slow(t,e){this.scale=t,this.slowT=e}shake(t){this.ctx.reduce||(this.shakeAmp=Math.max(this.shakeAmp,t))}sfx(t){try{this.ctx.sfx(t)}catch{}}shot(t,e){Object.assign(this.camT,t),e&&(this.camK=e),t.cut&&(this.cutAt=this.rt,Object.assign(this.camS,this.camT))}face(t,e={}){t.frozen&&(t.frozen=!1),t.play("stand",0,1,.6),t.aim=0,t.meet=null,t.update(0),this.frame(t===this.fighters[1]?"faceB":"faceA",Object.assign({cut:!0},e))}frame(t,e={}){let i=this.fighters[0],n=this.fighters[1],r=n?(i.x+n.x)/2:i.x,a=n?Math.abs(n.x-i.x):0,o=this.portrait;o&&(t={otsA:"wideR",chaseA:"wideR",otsB:"wide",chaseB:"wide"}[t]||t);let l={wide:{yaw:o?.96:.12,pitch:.07,tx:r,ty:.52,w:a+(o?.85:.8),hgt:1.38},wideR:{yaw:o?-.96:-.3,pitch:.1,tx:r,ty:.52,w:a+(o?.85:.8),hgt:1.38},low:{yaw:o?.92:.35,pitch:-.1,tx:r,ty:.44,w:a+(o?.8:.6),hgt:1.22},top:{yaw:.5,pitch:.75,tx:r,ty:.3,w:a+1.2,hgt:2},otsA:{yaw:-1.15,pitch:.1,tx:r+.1,ty:.6,w:a*.55+.9,hgt:1.25},otsB:{yaw:1.15,pitch:.1,tx:r-.1,ty:.6,w:a*.55+.9,hgt:1.25},closeA:{yaw:.55,pitch:.02,tx:i.x+.06,ty:.8*i.conf.scale,w:.62,hgt:.62},faceA:{yaw:.95*i.face,pitch:-.16,tx:i.x+i.kx+.05,ty:.88*i.conf.scale,w:.42,hgt:.38},faceB:{yaw:.95*(n?n.face:-1),pitch:-.16,tx:n?n.x+n.kx-.05:r,ty:.88*(n?n.conf.scale:1),w:.42,hgt:.38},closeB:{yaw:-.55,pitch:.02,tx:n?n.x-.06:r,ty:.8*(n?n.conf.scale:1),w:.62,hgt:.62},solo:{yaw:o?.5:.35,pitch:.08,tx:i.x,ty:.52,w:1.5,hgt:1.45},chaseA:{yaw:-.95,pitch:.02,tx:r+.05,ty:.52,w:a*.6+.8,hgt:1.2},chaseB:{yaw:.95,pitch:.02,tx:r-.05,ty:.52,w:a*.6+.8,hgt:1.2},soloB:{yaw:-.9,pitch:.22,tx:i.x,ty:.5,w:1.5,hgt:1.5},hero:{yaw:.25,pitch:-.13,tx:i.x,ty:.56,w:1.1,hgt:1.22},heroB:{yaw:-.25,pitch:-.13,tx:n?n.x:i.x,ty:.6,w:1.1,hgt:1.3},neck:{yaw:-.5*i.face,pitch:.04,tx:(n?n.x+n.kx:r)-.2*i.face,ty:.84*(n?n.conf.scale:1),w:.74,hgt:.46},crane:{yaw:0,pitch:.42,tx:r,ty:.35,w:a+2.2,hgt:2.6}}[t]||{};if(this.shotSpec=[t,Object.assign({},e)],this.camSpin=Zb(e,t),/^(face|close)/.test(t)){let g=/B$/.test(t)?n:i;if(g){let m=this.faceView(g);l.yaw=m[0],l.pitch=m[1],e.cut===void 0&&Math.abs(m[0]-this.camS.yaw)>.75&&(l.cut=!0)}}let c=Object.assign({},l,e),h=c.fov||34,u=h*Math.PI/360,d=Math.atan(Math.tan(u)*this.cam.aspect),p=(c.w||2)*(.35+.65*Math.abs(Math.cos(c.yaw))),f=Math.max(p/(2*Math.tan(d)),(c.hgt||1.4)/(2*Math.tan(u)));if(/^(face|close|hero)/.test(t)&&e.clear!==!1){let g=/B$/.test(t)?n:i;if(g){let m=this.clearYaw(g,c.yaw,c.pitch,f);c.yaw+=m,this.shotSpec[1].dy=m}}let x=c.cut!==void 0?c.cut:Math.abs(c.yaw-this.camS.yaw)>.75;this.shot({yaw:c.yaw,pitch:c.pitch,tx:c.tx,ty:c.ty,tz:c.tz!==void 0?c.tz:/^(face|close)/.test(t)?(/B$/.test(t)&&n||i).z:0,dist:f*(o?Math.max(.9,c.zoom||1):c.zoom||1),fov:h,cut:x,roll:c.roll||0},c.k||4)}faceView(t){let e=t.bone.Head.matrixWorld.elements,i=Math.hypot(e[8],e[9],e[10])||1,n=Math.atan2(e[8],e[10]),r=[n-.55,n+.55].map(o=>Math.atan2(Math.sin(o),Math.cos(o))),a=Math.abs(r[0])<Math.abs(r[1])?r[0]:r[1];return[Ie(a,-1.25,1.25),Ie(Math.asin(Ie(e[9]/i,-1,1))*.75,-.42,.12)]}clearYaw(t,e,i,n){let r=C,a=(u,d)=>new r().setFromMatrixPosition(u.bone[d].matrixWorld),o=a(t,"Head").add(new r(0,.05*t.conf.scale,0)),l=[];for(let u of this.fighters){u.conf.sword&&u.sword.visible&&l.push([u.sword.getWorldPosition(new r),u.tip,.035]);for(let d of["Left","Right"])l.push([a(u,d+"Arm"),a(u,d+"ForeArm"),.05],[a(u,d+"ForeArm"),a(u,d+"Hand"),.06]);u!==t&&l.push([a(u,"Hips"),a(u,"Head").add(new r(0,.08,0)),.17])}let c=0,h=1e9;for(let u of[0,.25,-.25,.5,-.5,.8,-.8]){let d=e+u,p=new r(Math.sin(d)*Math.cos(i),Math.sin(i),Math.cos(d)*Math.cos(i)),f=o.clone().addScaledVector(p,n),x=Math.abs(u)*.06+Math.max(0,Math.abs(d)-1.35)*.5;for(let[g,m,v]of l)for(let y=0;y<=8;y++){let b=g.clone().lerp(m,y/8).sub(f),S=-b.dot(p);if(S<.05||S>n-.06)continue;let w=Math.sqrt(Math.max(0,b.lengthSq()-S*S))*n/S;x+=Math.max(0,.13*t.conf.scale+v*n/S-w)*.5}x<h-1e-4&&(h=x,c=u)}return c}follow(t=0){this.nameEnd&&this.shotSpec&&/^face/.test(this.shotSpec[0])&&(this.nameEnd=Math.min(this.nameEnd,this.rt)),this.nmK=(this.nmK||0)+((this.nameEnd&&!this.portrait&&!(this.shotSpec&&this.shotSpec[1].zoom<1)?1:0)-(this.nmK||0))*(1-Math.exp(-7*t));let e=this.shotSpec;if(!e||!this.fighters.length)return;let[i,n]=e,r=/^ots|^chase/.test(i),a={wide:.8,wideR:.8,low:.6}[i];if(/^(face|close)/.test(i)){let M=/B$/.test(i)?this.fighters[1]:this.fighters[0];if(!M)return;let R=M.bone.Head.matrixWorld.elements,A=i[0]==="c",P=this.faceView(M);n.yaw===void 0&&(this.camT.yaw=P[0]+(n.dy||0)),n.pitch===void 0&&(this.camT.pitch=P[1]),n.tx===void 0&&(this.camT.tx=R[12]+M.face*(A?.05:.035)),n.ty===void 0&&(this.camT.ty=R[13]+(A?-.06:.01)*M.conf.scale),this.camT.tz=M.z,this.camFast=8;return}if(!r&&!a){this.fighters.length===1&&(this.camT.tx=this.fighters[0].x+(n.dx||0));return}let o=this.fighters[0],l=this.fighters[1],c=M=>M.x+M.kx,h=l?(c(o)+c(l))/2:c(o),u=l?Math.min(3.4,Math.abs(c(l)-c(o))):0,d=this.portrait,p=this.camT,f=0,x=0;this.fighters.forEach(M=>{f=Math.max(f,M.bone.Hips.matrixWorld.elements[13]/M.conf.scale);let R=M.bone.Head.matrixWorld.elements[13]+.2*M.conf.scale;x=Math.max(x,R,M.sword.visible?Math.min(M.tip.y,R+.16):0)});let g=Math.max(0,f-.55);p.tx=h+(r?/A$/.test(i)?.07:-.07:0)+(this.nameS||0)*.34*this.nmK,p.ty=(n.ty||(r?.52:i==="low"?.44:.5))+g*.75,this.camFast=g>.02?9:0;let m=(r?u*.6+.8:u+(d?.85:a))+.5*this.nmK,v=(r?1.36:i==="low"?1.4:1.5)+g*1.5,y=d?Math.max(.9,n.zoom||1):n.zoom||1,b=x+v*.12-(p.ty+v*y/2),S=v+(y>.8?Math.max(0,b)*1.1:0),w=p.fov*Math.PI/360,_=Math.atan(Math.tan(w)*this.cam.aspect);y>.8&&b>0&&(p.ty+=b*.45),p.dist=Math.max(m*(.35+.65*Math.abs(Math.cos(p.yaw)))/(2*Math.tan(_)),S/(2*Math.tan(w)))*(d?Math.max(.9,n.zoom||1):n.zoom||1)}punch(t){this.ctx.reduce||(this.punchV-=t)}drive(t){let e=t.cur,i=e&&e.getClip().meta;if(!i||!i.rm){t.rmA=null;return}let n=l=>{let c=Ie(l*i.fps,0,i.rm.length-1),h=Math.floor(c),u=Math.min(i.rm.length-1,h+1);return i.rm[h]+(i.rm[u]-i.rm[h])*(c-h)},r=n(e.time);t.rmA!==e&&(t.rmA=e,t.rmV=n(t.at0||0));let a=r-t.rmV;i.loop===1&&a<-.5&&(a+=i.rm[i.rm.length-1]),t.rmV=r,a*=t.conf.scale*(t.rmK===void 0?1:t.rmK);let o=this.fighters.find(l=>l!==t);if(o&&t.rmGap&&a>0){let l=(o.x+o.kx-t.x-t.kx)*t.face;l>0&&(a=Math.min(a,Math.max(0,l-t.rmGap)))}t.x+=t.face*a}tx(t){return t&&this.lang!=="ko"&&(nf[this.lang]||{})[t]||t}caption(t,e=2.2){t=this.tx(t),this.cap.textContent=t||"",this.cap.classList.toggle("on",!!t),this.capEnd=t&&e?this.rt+e:0}title(t,e,i=""){this.caption(""),this.nameS=/left/.test(i)?-1:1,this.name.className="name "+i,this.name.innerHTML=[...t].map((n,r)=>'<i style="animation-delay:'+(r*.11).toFixed(2)+'s">'+n+"</i>").join("")+(e?"<small></small>":""),e&&(this.name.querySelector("small").textContent=this.tx(e)),this.name.offsetWidth,this.name.classList.add("on"),this.sfx("brush"),this.nameEnd=this.rt+2.3,this.rt-(this.cutAt||-9)<.05&&this.shotSpec&&!this.portrait&&(this.nmK=1,this.follow(0),Object.assign(this.camS,this.camT))}flashNow(t=.8,e=.25,i="#fff"){let n=this.P;n.fade=Math.min(.3,t*(this.ctx.reduce?.12:.34)),n.fadeD=e,$s.u.uFadeC.value.set(...new Pt(i).convertLinearToSRGB().toArray())}speed(t,e){this.ctx.reduce||(this.P.linesT=t?e?.85:.6:0,t&&(this.P.dark=e?1:0))}focus(t){this.fp.copy(t)}zoomBlur(t){this.ctx.reduce||(this.P.rad=Math.max(this.P.rad,t))}shock(t,e=.02){this.ctx.reduce||(this.focus(t),this.P.sA=e,this.P.sT=0)}impactCut(t=2){!this.ctx.reduce&&!this.ctx.quick&&(this.P.imp=t>1?[[1,.05],[2,.05]]:[[1,.055]])}ink(t,e){this.P.inkT=t?1:0,e&&this.focus(e),t&&(this.P.ink=Math.max(this.P.ink,.001)),this.P.inkP=this.fp.clone()}cine(t){this.el.classList.toggle("cine",!!t)}impact(t,e={}){let i=new Pt(e.tint||16769712),n=i.clone().convertLinearToSRGB().toArray(),r=this.bursts,a=this.parts,o=!!e.big,l=e.dir||0,c=this.arena.fx==="snow";this.focus(t);let h=t.clone();if(h.x-=l*(e.guard?0:.15),r.add("star",h,{s0:o?.34:.2,s1:o?.76:.52,ttl:.12,color:e.guard?16766088:i,glow:o?1.3:1.2,front:!0,follow:e.follow}),r.add("flare",h,{s0:o?.4:.3,s1:o?.72:.5,ttl:.14,color:i,glow:.7,a:.42,front:!0}),e.guard?(r.add("cut",t,{s0:.5,s1:o?1.25:.85,ttl:.13,color:16773324,glow:1.7,roll:(e.roll||0)+(Math.random()-.5)*.5,front:!0,thin:.6}),a.burst(t,o?54:32,{speed:o?3.6:2.7,color:[1,.72,.34,1],size:.02,ttl:.42,grav:7,drag:1.2,up:.9,tile:qt.spark,stretch:.05,add:1,glow:5,dir:[l*.9,.5,0]}),a.burst(t,10,{speed:1.1,color:[1,.5,.18,1],size:.022,ttl:.9,grav:2.4,drag:1.6,tile:qt.dot,add:1,glow:4})):(a.burst(t,o?46:24,{speed:o?4.2:2.8,color:[n[0]*.5+.5,n[1]*.5+.5,n[2]*.5+.5,1],size:.022,ttl:.3,grav:3,drag:2.6,up:.8,tile:qt.spark,stretch:.07,add:1,glow:3.4,dir:[l*1.8,.4,0]}),e.ink!==!1&&(a.burst(t,o?26:13,{speed:o?2.6:1.7,color:[.05,.03,.04,.96],size:.045,ttl:.75,grav:6.5,drag:.8,tile:qt.drop,stretch:.035,dir:[l*1.3,.5,0]}),r.add("splat",t,{s0:.12,s1:o?.78:.42,ttl:o?.5:.34,a:.72,follow:e.follow}))),this.pl.position.copy(t).add(new C(0,.1,.35)),this.pl.color.set(e.guard?16761466:i),this.pl.intensity=o?1.7:1,this.stage.light(t,n,o?2.4:1.2),o){let u=new C(t.x,.012,t.z);this.shock(t,.022),this.zoomBlur(.03),this.P.ca=Math.max(this.P.ca,.012),this.stage.gust+=l*.9,e.dome&&this.flows.dome(new C(t.x,.02,t.z),i,{s1:1.4,ttl:.36}),e.ring!==!1&&r.add("ring",u,{s0:.3,s1:3.4,ttl:.55,color:i,glow:1.3,a:.8}),a.burst(u,20,{speed:1.7,color:this.dustC(.5,.26),size:.2,ttl:.85,grav:-.15,drag:2.6,up:.25,tile:qt.smoke,grow:1.9}),a.burst(u,c?26:12,{speed:2.1,color:c?[1,1,1,.95]:[.42,.36,.32,1],size:.04,ttl:.8,grav:6,drag:.6,up:1.5,tile:c?qt.snow:qt.shard,spin:9})}else this.P.ca=Math.max(this.P.ca,.005)}cuts(t,e,i={}){let n=Math.random()*3;for(let r=0;r<e;r++)this.after(r*(i.gap||.05),()=>{if(this.dead)return;let a=t.clone().add(new C((Math.random()-.5)*.16,(Math.random()-.5)*(i.h||.42),.05));this.bursts.add(i.ink?"gash":"cut",a,{s0:.3,s1:(i.s||1.7)*(.75+Math.random()*.5),ttl:i.ttl||.3,color:i.color===void 0?16777215:i.color,glow:i.glow||2.4,roll:i.roll===void 0?n+r*2.1:i.roll,thin:.75,front:!0,follow:i.follow}),r%2===0&&this.sfx("slash")})}petals(t,e,i={}){let n=i.tile===void 0?qt.petal:i.tile,r=i.color||[1,.72,.8,1],a=Math.random;for(let o=0;o<e;o++){let l=a()*6.283,c=(i.r||.5)*Math.sqrt(a()),h=(i.v||1)*(.4+a());this.parts.spawn([t.x+Math.cos(l)*c,t.y+(a()-.3)*(i.h||.8),t.z+Math.sin(l)*c*.8],[Math.cos(l)*h+(i.dx||0),(a()*.9+.1)*h*(i.up===void 0?.8:i.up),Math.sin(l)*h*.6],[r[0],r[1]+(a()-.5)*.14,r[2],r[3]],(i.size||.055)*(.7+a()*.7),(i.ttl||2)*(.7+a()*.6),i.grav===void 0?.5:i.grav,i.drag===void 0?1.5:i.drag,.4,{tile:n,spin:(a()-.5)*8,flip:2+a()*4,glow:i.glow||1})}}smoke(t,e=26,i=[.05,.04,.07,.85]){this.parts.burst(t,e,{speed:1.1,color:i,size:.42,ttl:1.3,grav:-.12,drag:2,up:.5,tile:qt.smoke,grow:1.5,jit:.3})}crack(t,e=0,i=1.6){this.bursts.add("crack",new C(t,.006,e),{s0:i*.55,s1:i,ttl:14,hold:.85,a:this.arena.fx==="snow"?.55:.8}),this.parts.burst(new C(t,.04,e),16,{speed:2.2,color:[.36,.32,.3,1],size:.055,ttl:.9,grav:7,drag:.4,up:1.7,tile:qt.shard,spin:10,jit:i*.4})}dustC(t,e){return this.arena.fx==="snow"?[1,1,1,t]:this.arena.night?[.36,.42,.54,e*.8]:[.62,.56,.5,e]}dust(t,e=10){let i=this.arena.fx==="snow",n=new C(t.x+(t.kx||0),.04,t.z);this.parts.burst(n,e,{speed:.8,color:this.dustC(.55,.24),size:.14,ttl:.75,grav:-.1,drag:2.4,up:.35,tile:qt.smoke,grow:1.8}),i&&this.parts.burst(n,e,{speed:1.1,color:[1,1,1,.95],size:.028,ttl:.6,grav:5,drag:.6,up:1.4,tile:qt.snow})}dustSnow(t,e=30,i=0){let n=new C(t,.03,i),r=this.arena.fx==="snow";this.parts.burst(n,e,{speed:1.5,color:r?[1,1,1,.95]:[.6,.55,.5,1],size:.034,ttl:.9,grav:4.5,drag:.8,up:1.5,jit:.16,tile:r?qt.snow:qt.shard,spin:6}),this.parts.burst(n,10,{speed:.8,color:[1,1,1,.5],size:.3,ttl:1.1,grav:-.1,drag:2,up:.3,jit:.2,tile:qt.smoke,grow:1.7})}aura(t,e=[1,.3,.15,.9],i=4){for(let n=0;n<i;n++)this.parts.spawn([t.x+t.kx+(Math.random()-.5)*.5,Math.random()*.5,t.z+(Math.random()-.5)*.4],[(Math.random()-.5)*.2,.7+Math.random()*1.2,0],e,.02+Math.random()*.03,.9,-.3,.4,0,{tile:qt.spark,stretch:.06,add:1,glow:3.2})}puff(t,e=8){let i=new C().setFromMatrixPosition(t.bone.Head.matrixWorld);for(let n=0;n<e;n++)this.after(n*.05,()=>this.dead||this.parts.spawn([i.x+t.face*.09,i.y+.035,i.z+.02],[t.face*(.35+Math.random()*.25),.05+Math.random()*.06,(Math.random()-.5)*.08],this.arena.breath||[1,1,1,.13],.05,.8,-.05,1.6,0,{tile:qt.smoke,grow:4}))}mid(t,e,i=.62){return new C((t.x+t.kx+e.x+e.kx)/2,i,.02)}toIdle(t,e=.3){t.down||t.play(t.idleName,e)}move(t,e,i=.4,n=Mi.io){let r=t.x;return this.tween(i,a=>{t.x=r+(e-r)*a},n)}async run(t,e,i=3.2){let n=Math.abs(e-t.x)/i;t.play("dash",.14,i/3.4),t.rmK=0,t.trailT=n*.6,await this.move(t,e,n,Mi.lin),this.dust(t,6),this.toIdle(t,.18)}async attack(t,e,i={}){let n=ha.clips[i.clip||"slash"],r=i.skip||0,a=(i.hits||n.meta.hit).length?i.hits||n.meta.hit.slice(r):[.5],o=i.speed||1.15,l=Array.isArray(i.res)?i.res:a.map(()=>i.res||"hit"),c=(n.meta.pos||[]).slice(r),h=t.conf.scale,u=!!t.conf.sword,d=w=>{let _=c[Math.min(w,c.length-1)],M=l[w]||"hit";if(!_)return{d:.6*h,a:0};let R=t.conf.reachK||1,A=(u?_[3]+(_[0]-_[3])*R:_[3])*h,P=(u?_[5]+(_[2]-_[5])*R:_[5])*h;return{d:u?Math.max(.56*h,Math.hypot(A,P)+(M==="hit"?-.1:M==="block"?.14:M==="stop"?.12:-.04)):Math.max(.82*h,Math.hypot(A,P)+.5),a:Math.atan2(P,A)}},p=n.meta,f=w=>p.rm?p.rm[Ie(Math.round(w*p.fps),0,p.rm.length-1)]*h:0,x=(w,_)=>{if(!e)return;let M=d(w),R=i.still?t.x:e.x-t.face*M.d,A=t.aim,P=(R-t.x)*t.face,L=f(a[w])-f(w?a[w-1]:0),U=L>.12?Ie(P/L,.55,1.6):0,D=P-L*U,z=0;t.rmK=U,t.rmGap=0,this.tween(Math.max(.05,_),V=>{t.x+=t.face*D*(V-z),z=V,t.aim=A+(M.a-A)*V},Mi.io).catch(()=>{})},g=e&&!i.still?(e.x-t.face*d(0).d-t.x)*t.face:0,m=Math.max(0,g-f(a[0])*1.3-.25),v=e&&!i.still?Math.max(0,.3-a[0]/o,m>.15?Ie(m/3.2,.16,.55):0):0;if(i.cam&&this.frame(i.cam,i.camO),m>.15){t.play("dash",.1,1.15),t.rmK=0,t.trailT=v+.05,this.sfx("whoosh");let w=t.x;this.dust(t,6),await this.tween(v,_=>{t.x=w+t.face*m*_},Mi.lin)}else v&&await this.wait(v);let y=this.t;t.swing=!0,t.play(i.clip||"slash",m>.15?.2:.22,o),t.busy=!0,i.heavy||i.fly||i.name||i.finish?t.express(0,a[a.length-1]/o+.5):e&&t.express(0,a[0]/o+.2,.55),e?x(0,a[0]/o*.96):(t.rmK=1,t.rmGap=0),i.fly&&(t.trailT=a[0]/o,this.sfx("whoosh"),this.dust(t,12),this.zoomBlur(.02)),this.events.push([this.rt,"attack",i.clip||"slash",this.fighters.indexOf(t)]),e&&!e.down&&!e.frozen&&e.conf.sword&&(e.rdT=1);let b=async(w,_,M,R,A,P)=>{let L=ha.clips[_].meta.hit[0],U=L/M,D=y+a[w]/o,z=Math.min(Math.max(0,Math.min(R/o,D-this.t)),U+.4),V=L*.42,G=z-(L-V)/M,Q=z>U+.04&&G>.03;D-z>this.t&&await this.wait(D-z-this.t);let N=e.play(_,Q?.3:A,Q?V/G:M);if(!Q){P();return}this.wait(G).then(()=>{e.cur===N&&!N.paused&&(N.setEffectiveTimeScale(M),P())},()=>{})},S=async w=>{let _=y+w/o-this.t;_>0&&await this.wait(_)};i.name&&this.title(i.name,i.sub,t===this.fighters[0]?"":"left red");for(let w=0;w<a.length;w++){let _=l[w]||"hit",M=w===a.length-1,R=M&&i.heavy,A=a[w]-(w?a[w-1]:0)-.04;if(e&&_==="block"){this.nPar=(this.nPar||0)+1;let P=(c[Math.min(w,c.length-1)]||[0,.9])[1],L=P>.8||R&&P>.6?"guard":"parry";await b(w,L,1.15,A,.2,()=>{}),e.rmK=1,u&&e.conf.sword&&(e.meet={at:()=>[t.base,t.tip],a:Math.max(.06,a[w]/o-(this.t-y)),b:.3,lim:.75})}else if(e&&_==="dodge"){let P=Array.isArray(i.dodge)?i.dodge[w%i.dodge.length]:i.dodge||["duck","side","weave"][this.nDg=((this.nDg||0)+1)%3],L=i.dspeed||1.2;e.rmK=P==="hop"?.8:1,e.rmGap=P==="roll"?0:.5,await b(w,P,L,A,.17,()=>{this.sfx("whoosh"),this.dust(e,5),(P==="roll"||P==="hop")&&(e.trailT=.45),P!=="hop"&&this.tween(.3,U=>{e.z=(P==="roll"?.42:.26)*U},Mi.io).catch(()=>{})})}if(u&&(await S(a[w]-.26),this.arc(t,i.clip||"slash",a[w],_)),await S(a[w]-.16),this.sfx("slash"),await S(a[w]),t.curName===(i.clip||"slash")&&(t.cur.time=Math.min(a[w],n.duration),t.update(0)),t.rmK=M?.55:t.rmK,t.rmGap=e?.62:0,i.fly&&(this.dust(t,16),this.crack(t.x+t.kx+t.face*.25,t.z,1.25),this.bursts.add("ring",new C(t.x+t.kx,.012,0),{s0:.3,s1:2.6,ttl:.45,color:t.conf.trail,glow:1.2,a:.7}),this.shake(.05),this.sfx("thud")),e&&(e.rdT=0),this.events.push([this.rt,e?_:"air",i.clip||"slash",this.fighters.indexOf(t)]),!e||_==="air")this.shake(.012);else if(_==="hit"){let P=this.contact(t,e,"hit");e.play(i.hurt||(R?i.down?"fall":"heavy":(this.nHit=(this.nHit||0)+1)%2?"reel":"hit"),.08,R?1:1.25),e.rmK=1,this.punch(R?26:13),R&&i.down&&(e.down=!0),e.kv+=t.face*(R?4.6:i.hurt?3.2:2.5),e.tiltV+=R?3.8:2.2,this.impact(P,{big:R,dome:!!i.finish,tint:t.conf.trail,dir:t.face,follow:e}),e.flash.value.w=R?.4:.25,e.express(1,R?1.5:.9),e.flash.value.set(1,1,1,e.flash.value.w),i.finish&&this.impactCut(2),this.fxCheck(t,P,"hit"),this.hitstop(i.finish?.2:R?.13:.07),R&&!i.noslow&&this.after(.12,()=>{this.scale===1&&this.slow(.38,.32)}),this.shake(R?.07:.03),this.rollK+=t.face*(R?.05:.02),this.sfx("hit"),R&&(this.sfx("thud"),this.speed(!0),this.after(.26,()=>this.speed(!1)))}else if(_==="block"){e.update(0);let P=this.contact(t,e,"block");if(e.kv+=t.face*(i.heavy?2.2:1.6),t.kv-=t.face*.9,e.tiltV+=1.3,i.heavy&&e.express(0,.9),i.fly&&!i.repel&&t.curName===i.clip){let L=t.cur;L.setEffectiveTimeScale(o*.05),this.wait(.2).then(()=>{t.cur!==L||L.paused||(M?(t.swing=!1,t.play(t.idleName,.42)):L.setEffectiveTimeScale(o))},()=>{})}else if(!i.repel&&t.curName===(i.clip||"slash")){let L=t.cur,U=i.heavy?.16:.09,D=i.heavy?.2:.15,z=()=>t.cur===L&&!L.paused;L.setEffectiveTimeScale(o*.05),this.wait(U).then(()=>{z()&&(L.setEffectiveTimeScale(-o*(i.heavy?.95:.8)),t.kv-=t.face*(i.heavy?1.1:.7))},()=>{}),this.wait(U+D).then(()=>{if(!z())return;if(M){t.swing=!1,t.play(t.idleName,.34);return}let V=a[w]+(U+D)*o+.16,G=y+a[w+1]/o-this.t;G>.2&&V<a[w+1]-.15?t.play(i.clip,.2,(a[w+1]-V)/G,V):L.setEffectiveTimeScale(o)},()=>{})}this.impact(P,{guard:!0,dir:t.face,big:i.heavy,tint:16763024}),this.fxCheck(t,P,"block"),this.hitstop(i.heavy?.09:.05),this.punch(i.heavy?18:9),this.shake(i.heavy?.055:.026),this.rollK-=t.face*(i.heavy?.035:.015),this.sfx(w%2?"clash2":"clash"),i.repel&&(t.play("heavy",.06,1),t.kv-=t.face*3.2,this.flows.dome(new C(e.x,.3,0),e.conf.trail,{s0:.5,s1:1.6,ttl:.5}),this.bursts.add("ring",new C(e.x,.012,0),{s0:.4,s1:3.6,ttl:.6,color:e.conf.trail,a:.8}),this.shock(P,.03),this.sfx("thud"))}else if(_==="dodge"){this.shake(.01);let P=e.z;this.tween(.5,L=>{e.z=P*(1-L)},Mi.io).catch(()=>{})}else if(_==="stop"){this.hitstop(.12),this.sfx("clash2"),this.stage.gust+=t.face*1.1;let P=t.tip.clone();this.shock(P,.014),this.bursts.add("flare",P,{s0:.1,s1:.26,ttl:.4,color:t.conf.trail,glow:1.5,front:!0}),this.bursts.add("ring",new C(P.x,.012,P.z),{s0:.3,s1:2.6,ttl:.6,color:t.conf.trail,a:.5}),t.cur.paused=!0,t.frozen=!0,e.express(1,9)}M&&_!=="stop"&&_!=="block"&&(t.swing=!1),i.onHit&&i.onHit(w,_),!M&&_!=="stop"&&x(w+1,(a[w+1]-a[w])/o*.7)}i.hold?await this.wait(i.hold):await S(Math.min(n.duration-.25,a[a.length-1]+Math.max(i.clip==="broad"?.42:i.clip==="leap"?.5:0,i.tail===void 0?.55:i.tail))),t.busy=!1,t.frozen||(t.swing=!1),i.keep||(t.frozen||(this.toIdle(t,.36),this.unaim(t,.4)),e&&!e.down&&this.toIdle(e,.36))}arc(t,e,i,n){let r=t.cur;if(!r||t.curName!==e||!t.conf.sword)return;let a=r.getClip().duration,o=r.time,l=1/240,c=[],h=new Dt,u=C;t.root.updateMatrixWorld(!0),h.copy(t.root.matrixWorld).invert(),t.sampling=!0;let d=t.tip.clone();for(let f=Math.max(0,i-.26);f<=Math.min(a,i+.12)+1e-6;f+=l){r.time=f,t.sampleIt=t.it.t+(f-o)/(r.getEffectiveTimeScale()||1),t.update(0);let x=new u(0,0,t.swordLen/2).applyMatrix4(t.blade.matrixWorld);c.push({t:f,o:t.tip.clone().lerp(x,-.12).applyMatrix4(h),i:x.lerp(t.tip,.3).applyMatrix4(h)})}if(r.time=o,t.sampling=!1,t.sampleIt=void 0,t.update(0),this.events.push([this.rt,"slash",+d.distanceTo(t.tip).toFixed(3),this.fighters.indexOf(t),e]),c.length<3)return;let p=n==="block"||n==="stop"?i:n==="hit"?i+.05:i+.1;this.arcs.add(t,e,c,{stop:p,color:t.conf.trail,tail:.17,a:1,glow:t.conf.glow||1,dark:t.conf.dark})}contact(t,e,i){let n=C,r=e.conf.scale,a=!!t.conf.sword,o=a?t.base.clone():t.bone.RightHand.getWorldPosition(new n),l=a?t.tip.clone():o.clone(),c=e.x+e.kx,h=i==="block"&&e.conf.sword&&e.sword.visible,u=e.base,d=e.tip,p=h?d.clone().sub(u):null,f=null,x=1e9;for(let b=0;b<=16;b++){let S=o.clone().lerp(l,b/16),w=h?u.clone().addScaledVector(p,Ie(S.clone().sub(u).dot(p)/(p.lengthSq()||1),0,1)):new n(c,Ie(S.y,.3*r,1.45*r),e.z),_=h?S.distanceTo(w):Math.hypot(S.x-w.x,S.z-w.z)+Math.abs(S.y-w.y)*2;_<x&&(x=_,f=[S,w])}let[g,m]=f;if(i==="block"){let b=m.clone().sub(g).multiplyScalar(h?.25:0).clampLength(0,.12);return g.clone().add(b)}{let b=e.bone.Hips.getWorldPosition(new n),S=e.bone.Head.getWorldPosition(new n),w=S.clone().sub(b),_=null,M=null,R=1e9;for(let A=0;A<=24;A++){let P=o.clone().lerp(l,A/24),L=b.clone().addScaledVector(w,Ie(P.clone().sub(b).dot(w)/w.lengthSq(),0,1)),U=P.distanceTo(L);U<R&&(R=U,_=P,M=L)}if(_){let A=_.clone().sub(M).clampLength(0,Math.max(.12*r,R-.12));return A.z=Math.max(A.z,-.05*r),M.clone().add(A)}}let v=c-t.face*.1*r,y=t.face>0?Math.max(Math.min(g.x,c),v):Math.min(Math.max(g.x,c),v);return new n(y,m.y,e.z+Ie(g.z-e.z,-.12,.12))}fxCheck(t,e,i){let n=t.conf.sword?t.base:t.bone.RightHand.getWorldPosition(new C),a=(t.conf.sword?t.tip:n).clone().sub(n),o=Ie(e.clone().sub(n).dot(a)/(a.lengthSq()||1),0,1);this.events.push([this.rt,"fx",+e.distanceTo(n.clone().addScaledVector(a,o)).toFixed(3),i])}breakSword(t,e=.48,i){let n=t.breakSword(e);if(!n)return;let r=new Tt(n.geo,n.mat);n.matrix.decompose(r.position,r.quaternion,r.scale),r.castShadow=!0;let a=new Tt(n.geo,new Pe({color:1183243,side:Se}));if(a.scale.setScalar(1.06),r.add(a),this.scene.add(r),i&&i.stick){this.stick(r,i.stick[0],i.stick[1],{len:.16,h:.7,t:1,n:3}).catch(()=>{}),this.events.push([this.rt,"break",t.id]);return}this.debris.push({m:r,v:new C(-t.face*(.9+Math.random()*.4),2.9+Math.random()*.5,.35+Math.random()*.3),w:new C(9+Math.random()*6,(Math.random()-.5)*6,7+Math.random()*5)}),this.parts.burst(r.position,40,{speed:3.4,color:[1,.9,.7,1],size:.02,ttl:.7,grav:6,drag:.8,tile:qt.spark,stretch:.05,add:1,glow:4}),this.parts.burst(r.position,14,{speed:2.2,color:[.85,.9,1,1],size:.035,ttl:1.3,grav:6,drag:.3,tile:qt.shard,spin:14,glow:1.6}),this.events.push([this.rt,"break",t.id])}stick(t,e,i,n={}){t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),this.debris.push({m:t,rest:!0});let r=t.position.clone(),a=t.quaternion.clone(),o=n.len||.3,l=new C(n.lean===void 0?.28:n.lean,-1,.12).normalize(),c=new le().setFromUnitVectors(new C(0,0,-1),l),h=new C(e,0,i).addScaledVector(l,-o*.72),u=new le,d=new C(0,0,1),p=Math.sign(e-r.x)||1;return this.tween(n.t||.8,f=>{t.position.lerpVectors(r,h,f),t.position.y+=4*(n.h||.55)*f*(1-f),t.quaternion.copy(a).slerp(c,f).premultiply(u.setFromAxisAngle(d,-p*(n.n||2)*6.2832*(1-f)))},Mi.lin).then(()=>{let f=new C(e,.02,i),x=this.arena.fx==="snow";this.mound(e,i,x),this.sfx("clash2"),this.sfx("thud"),this.shake(.02),this.parts.burst(f,26,{speed:1.5,color:x?[1,1,1,.95]:[.5,.44,.38,1],size:.032,ttl:.8,grav:5,drag:.6,up:1.8,tile:x?qt.snow:qt.shard,spin:8}),this.parts.burst(f,6,{speed:.6,color:x?[1,1,1,.5]:[.6,.55,.5,.3],size:.2,ttl:.9,grav:-.1,drag:2,up:.3,tile:qt.smoke,grow:1.6});let g=t.position.clone();this.tween(.9,m=>{let v=Math.sin(m*60)*.07*(1-m)*(1-m);t.quaternion.copy(c).premultiply(u.setFromAxisAngle(d,v)),t.position.copy(g)},Mi.lin).catch(()=>{})})}mound(t,e,i){let n=new oi(1,18,9,0,6.2832,0,1.5708),r=n.attributes.position;for(let l=0;l<r.count;l++){let c=Math.atan2(r.getZ(l),r.getX(l)),h=1+.16*Math.sin(c*3+1)+.1*Math.sin(c*7);r.setXYZ(l,r.getX(l)*h,r.getY(l)*(1-.35*Math.pow(Math.max(0,r.getY(l)),6)),r.getZ(l)*h)}n.computeVertexNormals();let a=new Tt(n,new li({color:i?15857147:7167829,emissive:i?2765120:0}));a.position.set(t,-.004,e),a.scale.set(.085,.032,.06),a.receiveShadow=!0,a.castShadow=!0,this.scene.add(a),this.debris.push({m:a,rest:!0});let o=new Tt(this.bursts.plane,new Pe({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1,opacity:.5}));o.rotation.x=-Math.PI/2,o.scale.set(.34,.2,1),o.position.set(t+.03,.004,e),o.renderOrder=-6,this.scene.add(o),this.debris.push({m:o,rest:!0})}apart(t,e,i=2.7){let n=Math.sign(t.x-e.x)||-1,r=(t.x+e.x)/2*.4;for(let[a,o]of[[t,r+n*i/2],[e,r-n*i/2]])this.warp(a,o),a.z=0,a.aim=0}swap(t=.34){return Promise.all(this.fighters.map(e=>{e.face=-e.face,e.trn=0;let i=e.face>0?1:-1;return e.aim=i*Math.PI,this.tween(t,n=>{e.aim=i*Math.PI*(1-n)},Mi.io)}))}detail(t,e,i={}){t.frozen&&(t.frozen=!1),t.meet=null,t.aim=0,this.shotSpec=null;let n=t.conf.scale,r=t.face,a=this.portrait,o;if(e==="feet")t.play("stand",0,1,.6),t.update(0),o={yaw:.5*r,pitch:.02,tx:t.x+t.kx+r*.1,ty:.15,tz:t.z,dist:a?1.7:1.35,fov:32},this.after(.25,()=>{this.dead||(t.play(t.idleName,.5),this.dust(t,5))});else if(e==="tip"){t.play(t.idleName,0,1,.3),t.update(0);let l=t.tip,c=t.bone.Head.matrixWorld.elements,h=l.x-c[12],u=l.z-c[14],d=Math.hypot(h,u)||1;o={yaw:Math.atan2(h,u)-.62*r,pitch:.02,tx:(l.x+c[12])/2,ty:(l.y+c[13])/2+.03,tz:(l.z+c[14])/2,dist:d*.5+(a?1:.6),fov:a?44:40},t.trem=1,this.after(1.1,()=>{t.trem=.25}),this.after(1.8,()=>{t.trem=0})}else{t.play("stand",0,1,.6),t.nod=0,t.update(0);let l=t.bone.Head.matrixWorld.elements;o={yaw:.5*r,pitch:-.06,tx:l[12]+r*(a?.06:.2),ty:l[13]+.01*n,tz:t.z,dist:a?1.3:1,fov:30},t.nod=-.16,this.after(1.6,()=>{t.nod=0})}this.shot(Object.assign(o,{cut:!0,roll:0},i),1.2),this.camT.dist*=.9,this.camSpin=.035*r}disarm(t,e,i,n){t.root.updateMatrixWorld(!0);let r=t.sword.clone();return t.sword.matrixWorld.decompose(r.position,r.quaternion,r.scale),this.scene.add(r),t.sword.visible=!1,this.events.push([this.rt,"disarm",t.id]),this.stick(r,e,i,Object.assign({len:t.swordLen+.05},n))}token(t,e,i){let n=document.createElement("canvas");n.width=128,n.height=176;let r=n.getContext("2d");r.fillStyle="#241c1a",r.fillRect(0,0,128,176);for(let h=0;h<40;h++){r.strokeStyle=h%2?"rgba(90,70,58,.35)":"rgba(0,0,0,.4)",r.beginPath();let u=Math.random()*176;r.moveTo(0,u),r.lineTo(128,u+(Math.random()-.5)*14),r.stroke()}r.strokeStyle="#8f7a4e",r.lineWidth=5,r.strokeRect(9,9,110,158),r.fillStyle="#e4d9b4",r.beginPath(),r.arc(64,88,34,0,7),r.fill(),r.fillStyle="#241c1a",r.beginPath(),r.arc(49,82,31,0,7),r.fill();let a=new _i(n);a.colorSpace=we;let o=new li({color:2760732}),l=new li({map:a,emissive:1380878}),c=new Tt(new Gi(.075,.012,.104),[o,o,l,l,o,o]);return c.castShadow=!0,c.position.set(t,e,i),this.scene.add(c),this.debris.push({m:c,flat:!0,v:new C(-.25,.7,.55),w:new C(7,3,9)}),c}breakRail(t){let e=Math.random;this.stage.breakRail(t).forEach(n=>{this.scene.add(n),this.debris.push({m:n,fall:!0,v:new C((e()-.5)*1.6-.4,1+e()*1.6,-1.6-e()*1.6),w:new C((e()-.5)*14,(e()-.5)*8,(e()-.5)*14)})});let i=new C(t,.3,-2.5);this.parts.burst(i,34,{speed:2.2,color:[.36,.27,.22,1],size:.05,ttl:1,grav:6,drag:.5,up:1.2,tile:qt.shard,spin:12,jit:.5}),this.parts.burst(i,14,{speed:.9,color:[.5,.5,.6,.4],size:.3,ttl:1,grav:-.1,drag:2,tile:qt.smoke,grow:1.6,jit:.4}),this.sfx("snap"),this.sfx("thud"),this.shake(.09)}strikePoint(t,e,i=0){let n=(ha.clips[e].meta.pos||[])[i]||[.6,.8,0],r=t.conf.scale,a=ha.clips[e].meta,o=a.rm?a.rm[Math.round((a.hit[i]||0)*a.fps)]*r:0;return new C(t.x+t.face*(n[0]*r+o),n[1]*r,t.z+t.face*n[2]*r)}warp(t,e){t.x=e,t.kx=0,t.kv=0,t.warped=!0}unaim(t,e=.3){let i=t.aim;i&&this.tween(e,n=>{t.aim=i*(1-n)}).catch(()=>{})}async reset(t=.4){let e=this.fighters.filter(n=>!n.down),i=[];if(this.fighters.forEach(n=>{if(n.frozen&&(n.frozen=!1),n.swing=!1,this.unaim(n,t),Math.abs(n.z)>.01){let r=n.z;i.push(this.tween(t,a=>{n.z=r*(1-a)},Mi.io))}}),e.forEach(n=>this.toIdle(n,.3)),e.length===2){let[n,r]=e,a=Math.sign(r.x-n.x)||1,o=Math.abs(r.x+r.kx-n.x-n.kx),l=Ie(o,1.3,2.3),c=(n.x+r.x)/2*.6;for(let[h,u]of[[n,c-a*l/2],[r,c+a*l/2]])Math.abs(u-h.x)>.05&&i.push(this.move(h,u,Ie(Math.abs(u-h.x)/1.4,.25,t+.15)))}else e.length===1&&Math.abs(e[0].x-e[0].home)>.05&&i.push(this.move(e[0],e[0].home,t));await Promise.all(i)}async breath(t={}){if(this.ctx.quick)return;let e=Math.max((t.dur||1)*.72,t.text?1.55:0);t.text&&this.caption(t.text,e+.3),this.P.hushT=1,this.sfx("breath"),this.scale=.22,this.slowT=99;let i=this.fighters[0];i&&(t.stand!==!1&&this.fighters.length>1&&i.curName!=="stand"&&(i.play("stand",.45),this.unaim(i,.5)),this.focus(new C(i.x+i.kx,.85,0)),this.puff(i,10),i.express(2,e*.9));try{await this.real(e)}finally{this.P.hushT=0,this.scale=1,this.slowT=0}}async flow(t){for(let[e,i,n]of t)await this.attack(e,i,Object.assign({keep:!0,tail:.2},n))}async intro(t,e,i={}){let n=this.vs,r=this.fighters,a=this.ctx.art||(()=>null),o=c=>"#"+new Pt(c).getHexString();n.innerHTML="";let l=(c,h,u,d)=>{let p=He("div","half "+c),f=u&&a(u.conf.art||u.conf.model,d);if(f){let x=He("img");x.alt="",x.src=f.url,f.flip&&(x.className="flip"),p.appendChild(x)}p.appendChild(He("div","veil")),rf[u&&u.id]&&p.appendChild(He("i","",this.tx(rf[u.id]))),p.appendChild(He("b","",this.tx(h))),n.appendChild(p)};n.style.setProperty("--c","#5b8fc4"),n.style.setProperty("--d",r[1]?o(r[1].conf.vs||r[1].conf.trail):"#c9a45c"),l("l",t,r[0],i.l||"ser"),l("r",e,r[1],i.r||"ang"),n.appendChild(He("div","slash")),n.style.setProperty("--sl",(Math.atan(.144*this.el.clientWidth/this.el.clientHeight)*57.2958).toFixed(2)+"deg"),n.appendChild(He("em","","\u5C0D")),await Promise.all([...n.querySelectorAll("img")].map(c=>c.decode?Promise.race([c.decode().catch(()=>{}),this.real(1.2)]):0)),n.offsetWidth,n.classList.add("on"),this.sfx("whoosh"),this.after(.3,()=>this.sfx("slash")),this.after(.56,()=>this.sfx("clash2")),await this.real(this.ctx.reduce?1.2:1.9),this.frame("crane",{cut:!0}),this.frame("wide",{k:2.6,cut:!1}),n.classList.add("off"),this.sfx("draw"),await this.real(.5),n.classList.remove("on","off"),n.innerHTML=""}async cutin(t,e,i=.62){if(this.ctx.quick)return;let n=this.ctx.art&&this.ctx.art(t.conf.art||t.conf.model,e),r=this.band;if(!n||!n.meta||!n.meta.eye)return;let[a,o,l,c]=n.meta.eye,h=He("img"),u=He("div","in"),d=this.el.clientWidth*1.08,p=t.face<0;h.alt="",h.src=n.url,r.innerHTML="",u.appendChild(h),r.appendChild(u),r.style.setProperty("--c","#"+new Pt(t.conf.vs||t.conf.trail).getHexString()),r.classList.toggle("rev",p),h.style.setProperty("--from",(p?"-":"")+"14%"),await(h.decode?Promise.race([h.decode().catch(()=>{}),this.real(.5)]):0);let f=r.offsetHeight,x=Math.max(f*3.4,Math.min(d*1.2,f*5.6)),g=x*h.naturalHeight/(h.naturalWidth||1);h.style.width=x+"px",h.style.left=d*(p?.56:.44)-(a+l/2)*x+"px",h.style.top=f*.47-(o+c*.56)*g+"px",r.offsetWidth,this.caption("");let m=this.scale;this.scale=.06,this.slowT=99,r.classList.add("on"),this.sfx("whoosh");try{await this.real(this.ctx.reduce?i*.8:i)}finally{r.classList.remove("on"),this.scale=m===.06?1:m,this.slowT=0}}loop(t){if(this.dead||(this.raf=requestAnimationFrame(r=>this.loop(r)),window.__bManual))return;if(!this.ready){this.last=t;return}let e=window.__bFast||0,i=(t-(this.last||t))/1e3,n=Math.min(e?.5:.05,i)*(e||1);if(this.last=t,!(this.paused||this.ctx.away&&this.ctx.away())&&(this.tick(n),this.wall=(this.wall||0)+Math.min(i,1),!e&&this.wall>.9)){let r=this.pf||(this.pf={t:0,n:0});if(r.t+=Math.min(i,.25),r.n++,r.t>(r.t/r.n>.05?.7:1.5)){let a=ri.getPixelRatio();r.t/r.n>.024&&this.tier>0?(this.tier=r.t/r.n>.05?0:this.tier-1,this.resize(),this.events.push([this.rt,"tier",this.tier])):r.t/r.n>(a>1.01?.024:.04)&&a>.76&&(this.dprCap=r.t/r.n>.05?a>1.01?1:.75:a>1.5?1.5:a>1.25?1.25:a>1.01?1:.75,this.resize(),this.events.push([this.rt,"dpr",this.dprCap])),ca.tier=this.tier,ca.dpr=this.dprCap,this.pf={t:0,n:0}}}}tick(t,e=!0){if(this.dead)return;this.rt+=t,this.capEnd&&this.rt>=this.capEnd&&(this.capEnd=0,this.cap.classList.remove("on")),this.nameEnd&&this.rt>=this.nameEnd&&(this.nameEnd=0,this.name.classList.remove("on"));for(let f=this.waits.length-1;f>=0;f--){let x=this.waits[f];x.real!==void 0&&(x.real-=t,x.real<=0&&(this.waits.splice(f,1),x.res()))}this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.scale=1));let i=t*this.scale;this.freeze>0&&(this.freeze-=t,i=0),this.t+=i;for(let f=this.waits.length-1;f>=0;f--){let x=this.waits[f];x.at!==void 0&&this.t>=x.at&&(this.waits.splice(f,1),x.res())}for(let f=this.tweens.length-1;f>=0;f--){let x=this.tweens[f];x.t+=x.real?t:i;let g=Math.min(1,x.t/x.d);x.fn(x.e(g)),g>=1&&(this.tweens.splice(f,1),x.res())}this.fighters.forEach((f,x)=>{f.foe=this.fighters[1-x]||null});for(let f of this.fighters){if(i>0&&this.drive(f),f.update(i),f.trailT>0&&i>0&&(f.trailT-=i,f.gT=(f.gT||0)-i,f.gT<=0&&!this.ctx.reduce)){let x=f.bone.Hips.matrixWorld.elements,g=f.gp||(f.gp=[9e9,0,0]);Math.hypot(x[12]-g[0],x[13]-g[1],x[14]-g[2])>.15&&(g[0]=x[12],g[1]=x[13],g[2]=x[14],f.gT=.045,f.ghost(this.scene))}if(f.shadow.position.set(f.x+f.kx,.004,f.z),f.shadow.visible=f.y>-.05&&f.z>-2.4,f.fsh.forEach((x,g)=>{let m=f.bone[g?"RightFoot":"LeftFoot"].matrixWorld.elements,v=m[13]-.06*f.conf.scale;x.position.set(m[12]+f.face*.035,.005,m[14]),x.material.opacity=.62*Ie(1-v/.16,0,1),x.visible=f.shadow.visible&&f.root.visible&&x.material.opacity>.02}),f.windX=this.stage.wind.value,f.conf.aura&&!f.down&&Math.random()<.5&&i>0&&this.aura(f,[1,.32,.16,.8],1),f.au&&f.down&&(f.au.want=0),f.flash.value.w>0&&(f.flash.value.w*=Math.exp(-17*t),f.flash.value.w<.02&&(f.flash.value.w=0)),f.gather&&i>0)for(let x=0;x<2;x++)this.aura(f,[1,.25,.1,.95],1)}this.ambient(i),this.stage.update(i,t),this.parts.update(i,.12+this.stage.wind.value*1.6),this.bursts.update(i||t*.6,this.cam),this.arcs.update(i,t),this.flows.update(i||t*.15,this.cam),this.pl.intensity*=Math.exp(-11*t);for(let f of this.debris)f.rest||!i||(f.v.y-=9.8*i,f.m.position.addScaledVector(f.v,i),f.m.rotation.x+=f.w.x*i,f.m.rotation.y+=f.w.y*i,f.m.rotation.z+=f.w.z*i,f.m.position.y<.02&&f.v.y<0&&!f.fall&&(f.bounce?(f.rest=!0,f.m.position.y=.012,f.m.rotation.set(0,f.flat?.35:f.m.rotation.y,0),f.flat||(f.m.rotateZ(Math.PI/2),f.m.rotateX(Math.PI/2)),this.dust({x:f.m.position.x,z:f.m.position.z},5)):(f.bounce=!0,f.v.multiplyScalar(.35),f.v.y=Math.abs(f.v.y)*.4+.6,f.w.multiplyScalar(.5),this.sfx("clash"))));this.follow(t),this.camT.yaw+=this.camSpin*t;let n=this.camS,r=this.camT,a=1-Math.exp(-Math.max(this.camK,this.camFast||0)*t);for(let f of["yaw","pitch","dist","tx","ty","tz","fov","roll"])n[f]+=(r[f]-n[f])*a;this.shakeAmp*=Math.exp(-13*t),this.punchV+=(-260*this.punchF-26*this.punchV)*t,this.punchF+=this.punchV*t;let o=this.ctx.reduce?0:.006,l=this.rt,c=(Math.sin(l*1.1)+Math.sin(l*2.3+1))*o,h=(Math.sin(l*1.4+2)+Math.sin(l*2.9))*o*.6,u=(Math.random()-.5)*this.shakeAmp+c,d=(Math.random()-.5)*this.shakeAmp+h;this.cam.position.set(n.tx+Math.sin(n.yaw)*Math.cos(n.pitch)*n.dist+u,n.ty+Math.sin(n.pitch)*n.dist+d,n.tz+Math.cos(n.yaw)*Math.cos(n.pitch)*n.dist),this.cam.lookAt(n.tx+u,n.ty+d,n.tz),this.rollK*=Math.exp(-7*t),this.cam.rotateZ(n.roll+(this.ctx.reduce?0:this.rollK+(Math.random()-.5)*this.shakeAmp*.35));let p=n.fov+Ie(this.punchF,-5,3);Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld(),this.post(t,n),e&&this.draw()}draw(){let t=this.fighters,e=t.length?t.reduce((n,r)=>n+r.x+r.kx,0)/t.length:0;this.sun.target.position.set(e,.5,0),this.sun.position.copy(this.sunD).multiplyScalar(6).add(this.sun.target.position);{let n=this.shotSpec&&/^(face|neck)/.test(this.shotSpec[0])?1:0;this.faceK=(this.faceK||0)+(n-(this.faceK||0))*.25,this.fill.intensity=(this.sunD.z<0?1.15:.35)+(this.arena.faceL||.35)*this.faceK}this.fill.position.copy(this.cam.position),this.fill.target.position.set(this.camS.tx,.7,0);let i=dn.rimDir.value.copy(this.sunD);i.y*=.6,i.transformDirection(this.cam.matrixWorldInverse),i.z=-.55,Math.abs(i.x)<.35&&(i.x=i.x<0?-.35:.35),i.normalize(),$s.render(this.scene,this.cam,this.tier>0)}post(t,e){let i=this.P,n=$s.u,r=(d,p)=>i[d]*=Math.exp(-p*t),a=this._pv||(this._pv=new C),o=(d,p,f)=>{i[d]+=(p-i[d])*(1-Math.exp(-f*t))};a.copy(this.fp).project(this.cam);let l=Ie(a.x*.5+.5,.1,.9),c=Ie(a.y*.5+.5,.1,.9);n.uC.value.set(l,c),r("rad",9),r("ca",10),o("lines",i.linesT,16),o("hush",i.hushT,7),i.sT+=t,i.fade=Math.max(0,i.fade-t/i.fadeD*.3),o("dim",i.dimT,5),i.imp.length&&(i.imp[0][1]-=t,i.imp[0][1]<=0&&i.imp.shift()),n.uImp.value=i.imp.length?i.imp[0][0]:0,i.ink+=Ie(i.inkT-i.ink,-t/.7,t/.55),i.inkP&&(a.copy(i.inkP).project(this.cam),n.uInkC.value.set(Ie(a.x*.5+.5,0,1),Ie(a.y*.5+.5,0,1)));let h=i.sT<.55?i.sA*(1-i.sT/.55):0;n.uShockA.value=h,n.uShock.value.set(l,c,i.sT*1.9),n.uRad.value=i.rad,n.uCA.value=i.ca,n.uLines.value=i.lines<.01?0:i.lines,n.uDark.value=i.dark,n.uHush.value=i.hush,n.uInk.value=i.ink,n.uFade.value=i.fade,n.uT.value=this.rt%97;let u=this.stage.bgU;u.uBias.value=Ie((2.6-e.dist)*1.7,0,3.4),u.uMul.value.setScalar(i.dim),this.stage.gU.uTint.value.set(...this.arena.tint).multiplyScalar(i.dim)}ambient(t){let e=this.arena.fx;if(e==="none"||!t)return;this.ambT=(this.ambT||0)+t;let i=(e==="snow"?.022:e==="fly"?.13:.075)*(this.tier>0?1:2),n=Math.random,r=this.stage.wind.value;for(;this.ambT>i;){this.ambT-=i;let a=this.camS.tx+(n()-.5)*6.4-r*3,o=-3.4+n()*5.2;e==="snow"?this.parts.spawn([a,2.6,o],[r*.8,-.36-n()*.26,0],[1,1,1,.95],.02+n()*n()*.05,8,0,0,1,{tile:qt.snow}):e==="petal"?this.parts.spawn([a,2.4,o],[.24+r,-.3-n()*.12,0],[1,.74+n()*.12,.8,1],.045+n()*.025,8,0,0,1,{tile:qt.petal,spin:(n()-.5)*5,flip:2+n()*3}):e==="leaf"?this.parts.spawn([a,2.4,o],[.4+r,-.34-n()*.14,0],[.86+n()*.1,.34+n()*.26,.12,1],.06+n()*.04,8,0,0,1,{tile:qt.maple,spin:(n()-.5)*4,flip:1.5+n()*3}):e==="fly"&&(this.parts.spawn([a,.2+n()*1.5,o],[(n()-.5)*.16,(n()-.5)*.08,0],[.75,1,.42,1],.03,4,0,0,1,{add:1,glow:3.4}),n()<.4&&this.parts.spawn([a,2.4,o],[.12,-.3,0],[.36,.55,.42,.95],.07,8,0,0,1,{tile:qt.bamboo,spin:(n()-.5)*3,flip:2+n()*2}))}}async start(){this.build(),this.raf=requestAnimationFrame(c=>this.loop(c));let t=this.ctx.cfg,[,e,i,n]=await Promise.all([df(t),ua(this.ctx.bg),ua(af(t.arena)),ua(of(t.arena))]);if(this.dead)return this.result;this.stage=new El(this.scene,t.arena,e,i,n),this.stage.group.updateMatrixWorld(!0);let r=await this.addFighter(t.a||"mj",t.b?-1.05:0,1),a=t.b?await this.addFighter(t.b,1.05,-1):null;if(this.dead)return this.result;let o=this.flows.warm(),l=[...this.arcs.warm(),...this.bursts.warm()].map(c=>{let h=new Tt(this.bursts.plane,c);return h.frustumCulled=!1,h.position.set(0,-5,0),this.scene.add(h),h});try{ri.compileAsync?await ri.compileAsync(this.scene,this.cam):ri.compile(this.scene,this.cam)}catch{ri.compile(this.scene,this.cam)}if(this.cam.updateMatrixWorld(),this.draw(),l.forEach(c=>this.scene.remove(c)),o(),this.dead)return this.result;this.ready=!0,this.loadEl.style.opacity=0,setTimeout(()=>this.loadEl.remove(),420),this.frame(a?"wide":"solo",{cut:!0});try{await la[this.id](this,r,a),await this.real(.2)}catch(c){c!=="stop"&&console.error("battle script",c)}return this.result}finish(t){this.done||(this.done=!0,t&&la[this.id].flags&&(this.result.flags=la[this.id].flags(this)),this.kill(),this.onEnd&&this.onEnd())}kill(){this.dead||(this.dead=!0,cancelAnimationFrame(this.raf),this.waits.splice(0).forEach(t=>t.rej("stop")),this.tweens.splice(0).forEach(t=>t.rej("stop")),removeEventListener("resize",this.onResize),this.fighters.forEach(t=>{t.mixer.stopAllAction(),t.shell&&t.shell.material.dispose(),t.lining&&t.lining.material.dispose(),t.mesh.geometry.dispose(),t.subs.forEach(e=>e.dispose()),t.mat.dispose(),t.outline.material.dispose()}),this.parts.dispose(),this.bursts.clear(),this.arcs.clear(),this.flows.clear(),this.stage&&this.stage.dispose(),this.sun&&this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.debris.forEach(t=>{this.scene.remove(t.m),t.m.geometry&&t.m.geometry.dispose()}),this.debris.length=0)}},Ni=null;window.VNBattle={play(s,t){Ni&&Ni.kill();let e=Ni=new uh(s,t);return la[s]?new Promise(i=>{let n=!1,r=()=>{n||(n=!0,Ni===e&&(Ni=null),e.kill(),i(e.result))};e.onEnd=()=>{t.wipe&&!e.ctx.quick?t.wipe(r):r()},e.start().then(()=>{e.done||(e.done=!0,e.onEnd())}).catch(a=>{console.error(a),r()})}):Promise.resolve({flags:[]})},prefetch:df,stop(){Ni&&(Ni.kill(),Ni=null)},pause(s){Ni&&(Ni.paused=!!s)},get current(){return Ni},get renderer(){return ri}};})();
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
