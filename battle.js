(()=>{var hu=0,gc=1,uu=2;var Qn=1,du=2,Gs=3,Xi=0,Ce=1,ue=2,ts=0,In=1,xi=2,xc=3,bc=4,xo=5;var es=100,fu=101,pu=102,mu=103,gu=104,xu=200,Xr=201,bu=202,vu=203,vc=204,Vs=205,yu=206,_u=207,Mu=208,wu=209,Su=210,Eu=211,Tu=212,Au=213,Ru=214,za=0,Ha=1,Ga=2,ws=3,Va=4,Wa=5,qa=6,Xa=7,Kr=0,Cu=1,Pu=2,Ki=0,yc=1,_c=2,Mc=3,wc=4,Sc=5,Ec=6,Tc=7,oc="attached",Iu="detached",Ac=300,is=301,Ws=302,bo=303,vo=304,Si=1e3,Hi=1001,Ss=1002,Ke=1003,Lu=1004;var jr=1005;var Be=1006,yo=1007;var Ni=1008;var si=1009,Rc=1010,Cc=1011,qs=1012,_o=1013,Fi=1014,bi=1015,vi=1016,Mo=1017,wo=1018,ns=1020,Pc=35902,Ic=35899,Lc=1021,Dc=1022,di=1023,on=1026,dn=1027,So=1028,Eo=1029,Ln=1030,To=1031;var Ao=1033,Yr=33776,Jr=33777,Zr=33778,$r=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Lo=36196,Do=37492,No=37496,Fo=37488,Uo=37489,Qr=37490,ko=37491,Oo=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,qo=37815,Xo=37816,Ko=37817,jo=37818,Yo=37819,Jo=37820,Zo=37821,$o=36492,Qo=36494,tl=36495,el=36283,il=36284,ta=36285,nl=36286,sl=2200,rl=2201,al=2202,dr=2300,Ka=2301,ka=2302,lc=2303,Vn=2400,Wn=2401,fr=2402,ol=2500,Du=2501;var Nu=3200;var Xs=0,Fu=1,fn="",_e="srgb",pr="srgb-linear",mr="linear",xe="srgb";var Oa=7680;var Uu=519,ku=512,Ou=513,Bu=514,Nc=515,zu=516,Hu=517,Fc=518,Uc=519,Gu=35044,ea=35048;var kc="300 es",wi=2e3,Es=2001;function yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _f(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vu(){let n=Ts("canvas");return n.style.display="block",n}var Th={},As=null;function Oc(...n){let t="THREE."+n.shift();As?As("log",t,...n):console.log(t,...n)}function Wu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Wu(n);let t="THREE."+n.shift();if(As)As("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=Wu(n);let t="THREE."+n.shift();if(As)As("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cr(...n){let t=n.join(" ");t in Th||(Th[t]=!0,Vt(...n))}function qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xu={[za]:za,[Ga]:qa,[Va]:Va,[ws]:Wa,[Ha]:Ha,[qa]:Ga,[Xa]:Xa,[Wa]:ws},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,ja=180/Math.PI;function Dn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Mf(n,t){return(n%t+t)%t}function Fl(n,t,e){return(1-e)*n+e*t}function Ku(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(n,t){if(t.constructor===Float32Array)return n;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sf(n,t){if(t.constructor===Float32Array)return n;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],x=r[a+2],p=r[a+3];if(u!==p||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*p;m<0&&(d=-d,f=-f,x=-x,p=-p,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+p*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+p*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new P,Ah=new ce,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],p=s[0],m=s[3],g=s[6],b=s[1],y=s[4],v=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*p+o*b+l*w,r[3]=a*m+o*y+l*S,r[6]=a*g+o*v+l*_,r[1]=c*p+h*b+u*w,r[4]=c*m+h*y+u*S,r[7]=c*g+h*v+u*_,r[2]=d*p+f*b+x*w,r[5]=d*m+f*y+x*S,r[8]=d*g+f*v+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(s*c-h*i)*p,t[2]=(o*i-s*a)*p,t[3]=d*p,t[4]=(h*e-s*l)*p,t[5]=(s*r-o*e)*p,t[6]=f*p,t[7]=(i*l-c*e)*p,t[8]=(a*e-i*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kl=new qt,Rh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=an(s.r),s.g=an(s.g),s.b=an(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),n}var le=Ef();function an(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ls,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Ts("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=an(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tf=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ol(s[a].image)):r.push(Ol(s[a]))}else r=Ol(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Af=0,Bl=new P,ei=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hi,s=Hi,r=Be,a=Ni,o=di,l=si,c=n.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Dn(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Ac;ei.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,w=(g+1)/2,S=(h+d)/4,_=(u+p)/4,M=(x+m)/4;return y>v&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=_/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=M/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-p)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,x,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,x,p,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,x,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d+p*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Cf)}lookAt(t,e,i){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),bn.crossVectors(i,pi),bn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),bn.crossVectors(i,pi)),bn.normalize(),pa.crossVectors(pi,bn),s[0]=bn.x,s[4]=pa.x,s[8]=pi.x,s[1]=bn.y,s[5]=pa.y,s[9]=pi.y,s[2]=bn.z,s[6]=pa.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],p=i[6],m=i[10],g=i[14],b=i[3],y=i[7],v=i[11],w=i[15],S=s[0],_=s[4],M=s[8],R=s[12],A=s[1],D=s[5],I=s[9],L=s[13],C=s[2],F=s[6],G=s[10],B=s[14],W=s[3],U=s[7],k=s[11],V=s[15];return r[0]=a*S+o*A+l*C+c*W,r[4]=a*_+o*D+l*F+c*U,r[8]=a*M+o*I+l*G+c*k,r[12]=a*R+o*L+l*B+c*V,r[1]=h*S+u*A+d*C+f*W,r[5]=h*_+u*D+d*F+f*U,r[9]=h*M+u*I+d*G+f*k,r[13]=h*R+u*L+d*B+f*V,r[2]=x*S+p*A+m*C+g*W,r[6]=x*_+p*D+m*F+g*U,r[10]=x*M+p*I+m*G+g*k,r[14]=x*R+p*L+m*B+g*V,r[3]=b*S+y*A+v*C+w*W,r[7]=b*_+y*D+v*F+w*U,r[11]=b*M+y*I+v*G+w*k,r[15]=b*R+y*L+v*B+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],p=t[7],m=t[11],g=t[15],b=l*f-c*d,y=o*f-c*u,v=o*d-l*u,w=a*f-c*h,S=a*d-l*h,_=a*u-o*h;return e*(p*b-m*y+g*v)-i*(x*b-m*w+g*S)+s*(x*y-p*w+g*_)-r*(x*v-p*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],p=t[13],m=t[14],g=t[15],b=e*o-i*a,y=e*l-s*a,v=e*c-r*a,w=i*l-s*o,S=i*c-r*o,_=s*c-r*l,M=h*p-u*x,R=h*m-d*x,A=h*g-f*x,D=u*m-d*p,I=u*g-f*p,L=d*g-f*m,C=b*L-y*I+v*D+w*A-S*R+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return t[0]=(o*L-l*I+c*D)*F,t[1]=(s*I-i*L-r*D)*F,t[2]=(p*_-m*S+g*w)*F,t[3]=(d*S-u*_-f*w)*F,t[4]=(l*A-a*L-c*R)*F,t[5]=(e*L-s*A+r*R)*F,t[6]=(m*v-x*_-g*y)*F,t[7]=(h*_-d*v+f*y)*F,t[8]=(a*I-o*A+c*M)*F,t[9]=(i*A-e*I-r*M)*F,t[10]=(x*S-p*v+g*b)*F,t[11]=(u*v-h*S-f*b)*F,t[12]=(o*R-a*D-l*M)*F,t[13]=(e*D-i*R+s*M)*F,t[14]=(p*y-x*w-m*b)*F,t[15]=(h*w-u*y+d*b)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,p=a*h,m=a*u,g=o*u,b=l*c,y=l*h,v=l*u,w=i.x,S=i.y,_=i.z;return s[0]=(1-(p+g))*w,s[1]=(f+v)*w,s[2]=(x-y)*w,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+g))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(x+y)*_,s[9]=(m-b)*_,s[10]=(1-(d+p))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),x,p;if(l)x=r/(a-r),p=a*r/(a-r);else if(o===wi)x=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Es)x=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),x,p;if(l)x=1/(a-r),p=a/(a-r);else if(o===wi)x=-2/(a-r),p=-(a+r)/(a-r);else if(o===Es)x=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new P,Ai=new Lt,Rf=new P(0,0,0),Cf=new P(1,1,1),bn=new P,pa=new P,pi=new P,Ph=new Lt,Ih=new ce,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,Lh=new P,hs=new ce,tn=new Lt,ma=new P,tr=new P,If=new P,Lf=new ce,Dh=new P(1,0,0),Nh=new P(0,1,0),Fh=new P(0,0,1),Uh={type:"added"},Df={type:"removed"},us={type:"childadded",child:null},zl={type:"childremoved",child:null},Ne=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new ii,i=new ce,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new qt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(tr,ma,this.up):tn.lookAt(ma,tr,this.up),this.quaternion.setFromRotationMatrix(tn),s&&(tn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(tn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),us.child=t,this.dispatchEvent(us),us.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,If),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ne.DEFAULT_UP=new P(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,i),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Mf(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=_e){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return le.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=_e){le.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(ga);let i=Fl(vn.h,ga.h,e),s=Fl(vn.s,ga.s,e),r=Fl(vn.l,ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ft;Ft.NAMES=ju;var Xn=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new P,en=new P,Gl=new P,nn=new P,ds=new P,fs=new P,kh=new P,Vl=new P,Wl=new P,ql=new P,Xl=new he,Kl=new he,jl=new he,Sn=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ri.subVectors(s,e),en.subVectors(i,e),Gl.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(en),l=Ri.dot(Gl),c=en.dot(en),h=en.dot(Gl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Xl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(Kl,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),en.subVectors(t,e),Ri.cross(en).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Ri.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,i),fs.subVectors(r,i),Vl.subVectors(t,i);let l=ds.dot(Vl),c=fs.dot(Vl);if(l<=0&&c<=0)return e.copy(i);Wl.subVectors(t,s);let h=ds.dot(Wl),u=fs.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ds,a);ql.subVectors(t,r);let f=ds.dot(ql),x=fs.dot(ql);if(x>=0&&f<=x)return e.copy(r);let p=f*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(fs,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return kh.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(kh,o);let g=1/(m+p+d);return a=p*g,o=d*g,e.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ba.subVectors(this.max,er),ps.subVectors(t.a,er),ms.subVectors(t.b,er),gs.subVectors(t.c,er),yn.subVectors(ms,ps),_n.subVectors(gs,ms),Bn.subVectors(ps,gs);let e=[0,-yn.z,yn.y,0,-_n.z,_n.y,0,-Bn.z,Bn.y,yn.z,0,-yn.x,_n.z,0,-_n.x,Bn.z,0,-Bn.x,-yn.y,yn.x,0,-_n.y,_n.x,0,-Bn.y,Bn.x,0];return!Yl(e,ps,ms,gs,ba)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,ps,ms,gs,ba))?!1:(va.crossVectors(yn,_n),e=[va.x,va.y,va.z],Yl(e,ps,ms,gs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sn=[new P,new P,new P,new P,new P,new P,new P,new P],Ci=new P,xa=new Li,ps=new P,ms=new P,gs=new P,yn=new P,_n=new P,Bn=new P,er=new P,ba=new P,va=new P,zn=new P;function Yl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zn.fromArray(n,r);let o=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=i.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new P,ya=new ot,Ff=0,Yt=class extends Ii{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var br=class extends Yt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends Yt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Yt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Uf=new Li,ir=new P,Jl=new P,Gi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Uf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Jl)),this.expandByPoint(ir.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kf=0,Mi=new Lt,Zl=new Ne,xs=new P,mi=new Li,nr=new Li,Xe=new P,ve=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?vr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(mi.min,nr.min),mi.expandByPoint(Xe),Xe.addVectors(mi.max,nr.max),mi.expandByPoint(Xe)):(mi.expandByPoint(nr.min),mi.expandByPoint(nr.max))}mi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Xe.add(xs)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,d=new P,f=new ot,x=new ot,p=new ot,m=new P,g=new P;function b(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,D),u.sub(h),d.sub(h),x.sub(f),p.sub(f);let I=1/(x.x*p.y-p.x*x.y);isFinite(I)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(I),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(I),o[R].add(m),o[A].add(m),o[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let D=y[R],I=D.start,L=D.count;for(let C=I,F=I+L;C<F;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new P,w=new P,S=new P,_=new P;function M(R){S.fromBufferAttribute(s,R),_.copy(S);let A=o[R];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(_,A);let I=w.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),p=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Yt(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new P,Of=new P,Bf=new qt,Pi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$l.subVectors(i,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bf.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zf=0,Di=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=In,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=Vs,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rn=new P,Ql=new P,_a=new P,Ma=new P,yr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ql.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=Ma.dot(this.direction),l=-Ma.dot(_a),c=Ma.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(_a,d),f}intersectSphere(t,e){if(t.radius<0)return null;rn.subVectors(t.center,this.origin);let i=rn.dot(this.direction),s=rn.dot(rn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,p=e.y-a.y,m=e.z-a.z,g=i.x-a.x,b=i.y-a.y,y=i.z-a.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,M,R,A,D,I,L,C,F,G,B,W;if(v>=w&&v>=S?(R=l,I=u,F=x,W=g,l>=0?(_=c,M=h,A=d,D=f,L=p,C=m,G=b,B=y):(_=h,M=c,A=f,D=d,L=m,C=p,G=y,B=b)):w>=S?(R=c,I=d,F=p,W=b,c>=0?(_=h,M=l,A=f,D=u,L=m,C=x,G=y,B=g):(_=l,M=h,A=u,D=f,L=x,C=m,G=g,B=y)):(R=h,I=f,F=m,W=y,h>=0?(_=l,M=c,A=u,D=d,L=x,C=p,G=g,B=b):(_=c,M=l,A=d,D=u,L=p,C=x,G=b,B=g)),R===0)return null;let U=_/R,k=M/R,V=1/R,nt=A-U*I,at=D-k*I,j=L-U*F,rt=C-k*F,At=G-U*W,it=B-k*W,st=At*rt-it*j,St=nt*it-at*At,pe=j*at-rt*nt;if(s){if(st<0||St<0||pe<0)return null}else if((st<0||St<0||pe<0)&&(st>0||St>0||pe>0))return null;let Ut=st+St+pe;if(Ut===0)return null;let Bt=V*(st*I+St*F+pe*W);return(Ut>0?Bt<0:Bt>0)?null:this.at(Bt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oh=new Lt,Hn=new yr,wa=new Gi,Bh=new P,Sa=new P,Ea=new P,Ta=new P,tc=new P,Aa=new P,zh=new P,Ra=new P,Mt=class extends Ne{constructor(t=new ve,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(tc.fromBufferAttribute(u,t),a?Aa.addScaledVector(tc,h):Aa.addScaledVector(tc.sub(e),h))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(wa.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(wa,Bh)===null||Hn.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&Hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=y;v<w;v+=3){let S=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=Ca(this,g,t,i,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let b=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=Ca(this,a,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=y;v<w;v+=3){let S=v,_=v+1,M=v+2;s=Ca(this,g,t,i,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let b=m,y=m+1,v=m+2;s=Ca(this,a,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hf(n,t,e,i,s,r,a,o){let l;if(t.side===Ce?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:n}}function Ca(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Sa),n.getVertexPosition(l,Ea),n.getVertexPosition(c,Ta);let h=Hf(n,t,e,i,Sa,Ea,Ta,zh);if(h){let u=new P;Sn.getBarycoord(zh,Sa,Ea,Ta,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Sn.getNormal(Sa,Ea,Ta,d.normal),h.face=d,h.barycoord=u}return h}var sr=new he,Hh=new he,Gh=new he,Gf=new he,Vh=new Lt,Pa=new P,ec=new Gi,Wh=new Lt,ic=new yr,Vi=class extends Mt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oc,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(s),t.ray.intersectsSphere(ec)!==!1&&(Wh.copy(s).invert(),ic.copy(t.ray).applyMatrix4(Wh),!(this.boundingBox!==null&&ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ic)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Iu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Hh.fromBufferAttribute(s.attributes.skinIndex,t),Gh.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(sr.copy(e),e.set(0,0,0,0)):(sr.set(e.x,e.y,e.z,1),e.set(0,0,0)),sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Gh.getComponent(r);if(a!==0){let o=Hh.getComponent(r);Vh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Gf.copy(sr).applyMatrix4(Vh),a)}}return e.isVector4&&(e.w=sr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ps=class extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends ei{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qh=new Lt,Vf=new Lt,Is=class n{constructor(t=[],e=[]){this.uuid=Dn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Lt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Vf;qh.multiplyMatrices(o,e[r]),qh.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Wi(e,t,t,di,bi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Ps),this.bones.push(a),this.boneInverses.push(new Lt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},En=class extends Yt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Lt,Xh=new Lt,Ia=[],Kh=new Li,Wf=new Lt,rr=new Mt,ar=new Gi,Kn=class extends Mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Kh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),ar.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Xh.multiplyMatrices(i,bs),rr.matrixWorld=Xh,rr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,So,bi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gn=new Gi,qf=new ot(.5,.5),La=new P,Tn=class{constructor(t=new Pi,e=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],p=r[9],m=r[10],g=r[11],b=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-x,w-b).normalize(),s[1].setComponents(c+a,f+h,g+x,w+b).normalize(),s[2].setComponents(c+o,f+u,g+p,w+y).normalize(),s[3].setComponents(c-o,f-u,g-p,w-y).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,w-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-v).normalize(),e===wi)s[5].setComponents(c+l,f+d,g+m,w+v).normalize();else if(e===Es)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){Gn.center.set(0,0,0);let e=qf.distanceTo(t.center);return Gn.radius=.7071067811865476+e,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new Lt,$a=class n{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Tn),i[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _r=class extends ei{constructor(t=[],e=is,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ye=class extends ei{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ln=class extends ei{constructor(t,e,i=Fi,s,r,a,o=Ke,l=Ke,c,h=on,u=1){if(h!==on&&h!==dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends ln{constructor(t,e=Fi,i=is,s,r,a=Ke,o=Ke,l,c=on){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(p,m,g,b,y,v,w,S,_,M,R){let A=v/_,D=w/M,I=v/2,L=w/2,C=S/2,F=_+1,G=M+1,B=0,W=0,U=new P;for(let k=0;k<G;k++){let V=k*D-L;for(let nt=0;nt<F;nt++){let at=nt*A-I;U[p]=at*b,U[m]=V*y,U[g]=C,c.push(U.x,U.y,U.z),U[p]=0,U[m]=0,U[g]=S>0?1:-1,h.push(U.x,U.y,U.z),u.push(nt/_),u.push(1-k/M),B+=1}}for(let k=0;k<M;k++)for(let V=0;V<_;V++){let nt=d+V+F*k,at=d+V+F*(k+1),j=d+(V+1)+F*(k+1),rt=d+(V+1)+F*k;l.push(nt,at,rt),l.push(at,j,rt),W+=6}o.addGroup(f,W,R),f+=W,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var An=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,p=[],m=i/2,g=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function b(){let v=new P,w=new P,S=0,_=(e-t)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,D=A*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,C=L*l+o,F=Math.sin(C),G=Math.cos(C);w.x=D*F,w.y=-A*i+m,w.z=D*G,u.push(w.x,w.y,w.z),v.set(F,_,G).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-A),R.push(x++)}p.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=p[R][M],D=p[R+1][M],I=p[R+1][M+1],L=p[R][M+1];(t>0||R!==0)&&(h.push(A,D,L),S+=3),(e>0||R!==r-1)&&(h.push(D,I,L),S+=3)}c.addGroup(g,S,0),g+=S}function y(v){let w=x,S=new ot,_=new P,M=0,R=v===!0?t:e,A=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),x++;let D=x;for(let I=0;I<=s;I++){let C=I/s*l+o,F=Math.cos(C),G=Math.sin(C);_.x=R*G,_.y=m*A,_.z=R*F,u.push(_.x,_.y,_.z),d.push(0,A,0),S.x=F*.5+.5,S.y=G*.5*A+.5,f.push(S.x,S.y),x++}for(let I=0;I<s;I++){let L=w+I,C=D+I;v===!0?h.push(C,C+1,L):h.push(C+1,C,L),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qa=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new P,v=new P,w=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],w),l(y,v,w,b)}function l(b,y,v,w){let S=w+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let R=b.clone().lerp(v,M/S),A=y.clone().lerp(v,M/S),D=S-M;for(let I=0;I<=D;I++)I===0&&M===S?_[M][I]=R:_[M][I]=R.clone().lerp(A,I/D)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let A=Math.floor(R/2);R%2===0?(d(_[M][A+1]),d(_[M+1][A]),d(_[M][A])):(d(_[M][A+1]),d(_[M+1][A+1]),d(_[M+1][A]))}}function c(b){let y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let b=new P;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=m(b)/2/Math.PI+.5,w=g(b)/Math.PI+.5;a.push(v,1-w)}x(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],v=a[b+2],w=a[b+4],S=Math.max(y,v,w),_=Math.min(y,v,w);S>.9&&_<.1&&(y<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let v=b*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function x(){let b=new P,y=new P,v=new P,w=new P,S=new ot,_=new ot,M=new ot;for(let R=0,A=0;R<r.length;R+=9,A+=6){b.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),S.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),w.copy(b).add(y).add(v).divideScalar(3);let D=m(w);p(S,A+0,b,D),p(_,A+2,y,D),p(M,A+4,v,D)}}function p(b,y,v,w){w<0&&b.x===1&&(a[y]=b.x-1),v.x===0&&v.z===0&&(a[y]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Lt;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends gi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends Ls{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Yh=new P,Jh=new P,nc=new zc,sc=new zc,rc=new zc,jn=class extends gi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);p<1e-4&&(p=1),x<1e-4&&(x=p),m<1e-4&&(m=p),nc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,p,m),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,p,m),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,p,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(nc.calc(l),sc.calc(l),rc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Xf(n,t){let e=1-n;return e*e*t}function Kf(n,t){return 2*(1-n)*n*t}function jf(n,t){return n*n*t}function hr(n,t,e,i){return Xf(n,t)+Kf(n,e)+jf(n,i)}function Yf(n,t){let e=1-n;return e*e*e*t}function Jf(n,t){let e=1-n;return 3*e*e*n*t}function Zf(n,t){return 3*(1-n)*n*n*t}function $f(n,t){return n*n*n*t}function ur(n,t,e,i,s){return Yf(n,t)+Jf(n,e)+Zf(n,i)+$f(n,s)}var Sr=class extends gi{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends gi{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y),ur(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends gi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends gi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends gi{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends gi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y),hr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Zh(o,l.x,c.x,h.x,u.x),Zh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:jn,CubicBezierCurve:Sr,CubicBezierCurve3:eo,EllipseCurve:Ls,LineCurve:Er,LineCurve3:io,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Ar,SplineCurve:Rr}),so=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cr=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Er(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Tr(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Sr(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ls(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ds=class extends Cr{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}};function Qf(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=sp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],x=n[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Pr(r,a,e,o,l,c,0),a}function Yu(n,t,e,i,s){let r;if(s===mp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=$h(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=$h(a/i|0,n[a],n[a+1],r);return r&&Ns(r,r.next)&&(Lr(r),r=r.next),r}function Yn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&cp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?ep(n,i,s,r):tp(n)){t.push(l.i,n.i,c.i),Lr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ip(Yn(n),t),Pr(n,t,e,i,s,r,2)):a===2&&np(n,t,e,i,s,r):Pr(Yn(n),t,e,i,s,r,1);break}}}function tp(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&or(s,o,r,l,a,c,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ep(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),p=Math.max(o,l,c),m=Math.max(h,u,d),g=cc(f,x,t,e,i),b=cc(p,m,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=g&&v&&v.z<=b;){if(y.x>=f&&y.x<=p&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&or(o,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=p&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&or(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=p&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&or(o,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=p&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&or(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ip(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ns(i,s)&&Zu(i,e,e.next,s)&&Ir(i,s)&&Ir(s,i)&&(t.push(i.i,e.i,s.i),Lr(e),Lr(e.next),e=n=s),e=e.next}while(e!==n);return Yn(e)}function np(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dp(a,o)){let l=$u(a,o);a=Yn(a,a.next),l=Yn(l,l.next),Pr(a,t,e,i,s,r,0),Pr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function sp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Yu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(rp);for(let r=0;r<s.length;r++)e=ap(s[r],e);return e}function rp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ap(n,t){let e=op(n,t);if(!e)return t;let i=$u(e,n);return Yn(i,i.next),Yn(e,e.next)}function op(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ns(n,e))return e;do{if(Ns(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ju(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ir(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&lp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function lp(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function cp(n,t,e,i){let s=n;do s.z===0&&(s.z=cc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function cc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function up(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ju(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function or(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Ju(n,t,e,i,s,r,a,o)}function dp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!fp(n,t)&&(Ir(n,t)&&Ir(t,n)&&pp(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Ns(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ns(n,t){return n.x===t.x&&n.y===t.y}function Zu(n,t,e,i){let s=Na(Ie(n,t,e)),r=Na(Ie(n,t,i)),a=Na(Ie(e,i,n)),o=Na(Ie(e,i,t));return!!(s!==r&&a!==o||s===0&&Da(n,e,t)||r===0&&Da(n,i,t)||a===0&&Da(e,n,i)||o===0&&Da(e,t,i))}function Da(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Na(n){return n>0?1:n<0?-1:0}function fp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ir(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function pp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $u(n,t){let e=hc(n.i,n.x,n.y),i=hc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $h(n,t,e,i){let s=hc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var uc=class{static triangulate(t,e,i=2){return Qf(t,e,i)}},qn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qh(t),tu(i,t);let a=t.length;e.forEach(Qh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,tu(i,e[l]);let o=uc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dr=class n extends ve{constructor(t=new Ds([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:gp,y,v=!1,w,S,_,M;if(g){y=g.getSpacedPoints(h),v=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Q),S=new P,_=new P,M=new P}d||(m=0,f=0,x=0,p=0);let R=o.extractPoints(c),A=R.shape,D=R.holes;if(!qn.isClockWise(A)){A=A.reverse();for(let Q=0,ut=D.length;Q<ut;Q++){let ct=D[Q];qn.isClockWise(ct)&&(D[Q]=ct.reverse())}}function L(Q){let ct=10000000000000001e-36,wt=Q[0];for(let dt=1;dt<=Q.length;dt++){let Wt=dt%Q.length,Nt=Q[Wt],te=Nt.x-wt.x,re=Nt.y-wt.y,me=te*te+re*re,H=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(wt.x),Math.abs(wt.y)),Ue=ct*H*H;if(me<=Ue){Q.splice(Wt,1),dt--;continue}wt=Nt}}L(A),D.forEach(L);let C=D.length,F=A;for(let Q=0;Q<C;Q++){let ut=D[Q];A=A.concat(ut)}function G(Q,ut,ct){return ut||Xt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,ct)}let B=A.length;function W(Q,ut,ct){let wt,dt,Wt,Nt=Q.x-ut.x,te=Q.y-ut.y,re=ct.x-Q.x,me=ct.y-Q.y,H=Nt*Nt+te*te,Ue=Nt*me-te*re;if(Math.abs(Ue)>Number.EPSILON){let ne=Math.sqrt(H),we=Math.sqrt(re*re+me*me),vt=ut.x-te/ne,De=ut.y+Nt/ne,Gt=ct.x-me/we,Kt=ct.y+re/we,N=((Gt-vt)*me-(Kt-De)*re)/(Nt*me-te*re);wt=vt+Nt*N-Q.x,dt=De+te*N-Q.y;let E=wt*wt+dt*dt;if(E<=2)return new ot(wt,dt);Wt=Math.sqrt(E/2)}else{let ne=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(ne=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(ne=!0):Math.sign(te)===Math.sign(me)&&(ne=!0),ne?(wt=-te,dt=Nt,Wt=Math.sqrt(H)):(wt=Nt,dt=te,Wt=Math.sqrt(H/2))}return new ot(wt/Wt,dt/Wt)}let U=[];for(let Q=0,ut=F.length,ct=ut-1,wt=Q+1;Q<ut;Q++,ct++,wt++)ct===ut&&(ct=0),wt===ut&&(wt=0),U[Q]=W(F[Q],F[ct],F[wt]);let k=[],V,nt=U.concat();for(let Q=0,ut=C;Q<ut;Q++){let ct=D[Q];V=[];for(let wt=0,dt=ct.length,Wt=dt-1,Nt=wt+1;wt<dt;wt++,Wt++,Nt++)Wt===dt&&(Wt=0),Nt===dt&&(Nt=0),V[wt]=W(ct[wt],ct[Wt],ct[Nt]);k.push(V),nt=nt.concat(V)}let at;if(m===0)at=qn.triangulateShape(F,D);else{let Q=[],ut=[];for(let ct=0;ct<m;ct++){let wt=ct/m,dt=f*Math.cos(wt*Math.PI/2),Wt=x*Math.sin(wt*Math.PI/2)+p;for(let Nt=0,te=F.length;Nt<te;Nt++){let re=G(F[Nt],U[Nt],Wt);St(re.x,re.y,-dt),wt===0&&Q.push(re)}for(let Nt=0,te=C;Nt<te;Nt++){let re=D[Nt];V=k[Nt];let me=[];for(let H=0,Ue=re.length;H<Ue;H++){let ne=G(re[H],V[H],Wt);St(ne.x,ne.y,-dt),wt===0&&me.push(ne)}wt===0&&ut.push(me)}}at=qn.triangulateShape(Q,ut)}let j=at.length,rt=x+p;for(let Q=0;Q<B;Q++){let ut=d?G(A[Q],nt[Q],rt):A[Q];v?(_.copy(w.normals[0]).multiplyScalar(ut.x),S.copy(w.binormals[0]).multiplyScalar(ut.y),M.copy(y[0]).add(_).add(S),St(M.x,M.y,M.z)):St(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<B;ut++){let ct=d?G(A[ut],nt[ut],rt):A[ut];v?(_.copy(w.normals[Q]).multiplyScalar(ct.x),S.copy(w.binormals[Q]).multiplyScalar(ct.y),M.copy(y[Q]).add(_).add(S),St(M.x,M.y,M.z)):St(ct.x,ct.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let ut=Q/m,ct=f*Math.cos(ut*Math.PI/2),wt=x*Math.sin(ut*Math.PI/2)+p;for(let dt=0,Wt=F.length;dt<Wt;dt++){let Nt=G(F[dt],U[dt],wt);St(Nt.x,Nt.y,u+ct)}for(let dt=0,Wt=D.length;dt<Wt;dt++){let Nt=D[dt];V=k[dt];for(let te=0,re=Nt.length;te<re;te++){let me=G(Nt[te],V[te],wt);v?St(me.x,me.y+y[h-1].y,y[h-1].x+ct):St(me.x,me.y,u+ct)}}}At(),it();function At(){let Q=s.length/3;if(d){let ut=0,ct=B*ut;for(let wt=0;wt<j;wt++){let dt=at[wt];pe(dt[2]+ct,dt[1]+ct,dt[0]+ct)}ut=h+m*2,ct=B*ut;for(let wt=0;wt<j;wt++){let dt=at[wt];pe(dt[0]+ct,dt[1]+ct,dt[2]+ct)}}else{for(let ut=0;ut<j;ut++){let ct=at[ut];pe(ct[2],ct[1],ct[0])}for(let ut=0;ut<j;ut++){let ct=at[ut];pe(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}i.addGroup(Q,s.length/3-Q,0)}function it(){let Q=s.length/3,ut=0;st(F,ut),ut+=F.length;for(let ct=0,wt=D.length;ct<wt;ct++){let dt=D[ct];st(dt,ut),ut+=dt.length}i.addGroup(Q,s.length/3-Q,1)}function st(Q,ut){let ct=Q.length;for(;--ct>=0;){let wt=ct,dt=ct-1;dt<0&&(dt=Q.length-1);for(let Wt=0,Nt=h+m*2;Wt<Nt;Wt++){let te=B*Wt,re=B*(Wt+1),me=ut+wt+te,H=ut+dt+te,Ue=ut+dt+re,ne=ut+wt+re;Ut(me,H,Ue,ne)}}}function St(Q,ut,ct){l.push(Q),l.push(ut),l.push(ct)}function pe(Q,ut,ct){Bt(Q),Bt(ut),Bt(ct);let wt=s.length/3,dt=b.generateTopUV(i,s,wt-3,wt-2,wt-1);Zt(dt[0]),Zt(dt[1]),Zt(dt[2])}function Ut(Q,ut,ct,wt){Bt(Q),Bt(ut),Bt(wt),Bt(ut),Bt(ct),Bt(wt);let dt=s.length/3,Wt=b.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Zt(Wt[0]),Zt(Wt[1]),Zt(Wt[3]),Zt(Wt[1]),Zt(Wt[2]),Zt(Wt[3])}function Bt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Zt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new no[s.type]().fromJSON(s)),new n(i,t.options)}},gp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],p=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(d,1-x),new ot(p,1-g)]:[new ot(o,1-l),new ot(h,1-u),new ot(f,1-x),new ot(m,1-g)]}};function xp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fr=class n extends ve{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new ot,f=new P,x=new P,p=new P,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(x)}for(let b=0;b<=e;b++){let y=i+b*h*s,v=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),d.x=b/e,d.y=S/(t.length-1),o.push(d.x,d.y);let _=l[3*S+0]*v,M=l[3*S+1],R=l[3*S+0]*w;c.push(_,M,R)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let v=y+b*t.length,w=v,S=v+t.length,_=v+t.length+1,M=v+1;r.push(w,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ye=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],p=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let y=0;y<c;y++){let v=y*u-r;x.push(v,-b,0),p.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let y=b+c*g,v=b+c*(g+1),w=b+1+c*(g+1),S=b+1+c*g;f.push(y,v,S),f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ci=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],x=[],p=[],m=[];for(let g=0;g<=i;g++){let b=[],y=g/i,v=a+y*o,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=s+R*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),x.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),m.push(R+_,1-y),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let y=h[g][b+1],v=h[g][b],w=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&f.push(y,v,S),(g!==i-1||l<Math.PI)&&f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,x=new P;for(let p=0;p<=i;p++){let m=a+p/i*o;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(p/i)}}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let g=(s+1)*p+m-1,b=(s+1)*(p-1)+m-1,y=(s+1)*(p-1)+m,v=(s+1)*p+m;l.push(g,b,v),l.push(b,y,v)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ur=class n extends ve{constructor(t=new Ar(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ot,h=new P,u=[],d=[],f=[],x=[];p(),this.setIndex(x),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function p(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),g()}function m(y){h=t.getPointAt(y/e,h);let v=a.normals[y],w=a.binormals[y];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*v.x+M*w.x,l.y=R*v.y+M*w.y,l.z=R*v.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let w=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),_=(s+1)*y+v,M=(s+1)*(y-1)+v;x.push(w,S,M),x.push(S,_,M)}}function b(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var kr=class extends Di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(eu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ri(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function eu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Qu={clone:ss,merge:ri},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new he().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fe=class extends Di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fs=class extends Di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hi=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Us=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wn(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function _p(n){function t(s,r){return n[s]-n[r]}let e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function iu(n,t,e){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=n[o+l]}return s}function Mp(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}var Rn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Rn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vn,endingEnd:Vn}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wn:r=t,o=2*e-i;break;case fr:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wn:a=t,l=2*i-e;break;case fr:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),p=x*x,m=p*x,g=-d*m+2*d*p-d*x,b=(1+d)*m+(-1.5-2*d)*p+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*p+.5*x,v=f*m-f*p;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+b*a[c+w]+y*a[l+w]+v*a[u+w];return r}},Or=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},lo=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends Rn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-e)/(s-e),p=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let p=a[c+x],m=a[l+x],g=f*d+x*2,b=u[g],y=u[g+1],v=t*d+x*2,w=h[v],S=h[v+1],_=Sp(i,e,b,w,s);r[x]=td(_,p,y,S,m)}return r}};function td(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function wp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Sp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=wp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wn(e,this.TimeBufferType),this.values=wn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wn(t.times,Array),values:wn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),lr(t.settings)&&(i.settings={inTangents:wn(t.settings.inTangents,Array),outTangents:wn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;lr(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;lr(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let p=e[u+x];if(p!==e[d+x]||p!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function su(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ka;var hn=class extends ui{constructor(t,e,i){super(t,e,i)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=dr;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Br.prototype.ValueTypeName="color";var ks=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};ks.prototype.ValueTypeName="number";var ho=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cn=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};Cn.prototype.ValueTypeName="quaternion";Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var un=class extends ui{constructor(t,e,i){super(t,e,i)}};un.prototype.ValueTypeName="string";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=dr;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Jn.prototype.ValueTypeName="vector";var Zn=class{constructor(t="",e=-1,i=[],s=ol){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Tp(i[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(ui.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=_p(l);l=iu(l,1,h),c=iu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ks(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,s=t.length;i!==s;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ep(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ks;case"vector":case"vector2":case"vector3":case"vector4":return Jn;case"color":return Br;case"quaternion":return Cn;case"bool":case"boolean":return hn;case"string":return un}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Tp(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ep(n.type);if(n.times===void 0){let i=[],s=[];Mp(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),lr(n.settings)&&(e.settings={inTangents:wn(n.settings.inTangents,Float32Array),outTangents:wn(n.settings.outTangents,Float32Array)}),e}var Ba={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(ru(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!ru(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ru(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var uo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new uo,Os=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,fo=class extends Os{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=vs.get(a);u===void 0&&(u=[],vs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Ts("img");function l(){h(),e&&e(this);let u=vs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ba.remove(`image:${t}`);let d=vs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ba.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pn=class extends Os{constructor(t){super(t)}load(t,e,i,s){let r=new ei,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Bs=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zr=class extends Bs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ac=new Lt,au=new P,ou=new P,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tn,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new P,Ua=new ce,zi=new P,Gr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Ua,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fa,Ua,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ua,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mn=new P,lu=new ot,cu=new ot,ti=class extends Gr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dc=class extends Hr{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Bs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$n=class extends Gr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fc=class extends Hr{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ys=-90,_s=1,Hs=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(ys,_s,t,e);s.layers=this.layers,this.add(s);let r=new ti(ys,_s,t,e);r.layers=this.layers,this.add(r);let a=new ti(ys,_s,t,e);a.layers=this.layers,this.add(a);let o=new ti(ys,_s,t,e);o.layers=this.layers,this.add(o);let l=new ti(ys,_s,t,e);l.layers=this.layers,this.add(l);let c=new ti(ys,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=p,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},po=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mo=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,s=i*this._origIndex;t.getValue(e,s);for(let r=i,a=s;r!==a;++r)e[r]=e[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,s){ce.slerpFlat(t,e,t,e,t,i,s)}_slerpAdditive(t,e,i,s,r){let a=this._workIndex*r;ce.multiplyQuaternionsFlat(t,a,t,e,t,i),ce.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*s}}_lerpAdditive(t,e,i,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*s}}},Gc="\\[\\]\\.:\\/",Ap=new RegExp("["+Gc+"]","g"),Vc="[^"+Gc+"]",Rp="[^"+Gc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Dp=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Np=["material","materials","bones","map"],pc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=pc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var go=class{constructor(t,e,i=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Vn,endingEnd:Vn};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=rl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Du:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ol:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,s=this.time+t,r=this._loopCount,a=i===al;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(i===sl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,i){let s=this._interpolantSettings;i?(s.endingStart=Wn,s.endingEnd=Wn):(t?s.endingStart=this.zeroSlopeAtStart?Wn:Vn:s.endingStart=fr,e?s.endingEnd=this.zeroSlopeAtEnd?Wn:Vn:s.endingEnd=fr)}_scheduleFading(t,e,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},Fp=new Float32Array(1),qr=class extends Ii{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,x=h[f];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,f));continue}let p=e&&e._propertyBindings[u].binding.parsedPath;x=new mo(Te.create(i,f,p),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,f),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,i)}let e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let s=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],s=t._cacheIndex;i._cacheIndex=s,e[s]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[e];a===void 0&&(a={},s[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new Or(new Float32Array(2),new Float32Array(2),1,Fp),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let s=e||this._root,r=s.uuid,a=typeof t=="string"?Zn.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=ol),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new go(this,a,e,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let i=e||this._root,s=i.uuid,r=typeof t=="string"?Zn.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var mc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Wc(n,t,e,i){let s=Up(i);switch(e){case Lc:return n*t;case So:return n*t/s.components*s.byteLength;case Eo:return n*t/s.components*s.byteLength;case Ln:return n*t*2/s.components*s.byteLength;case To:return n*t*2/s.components*s.byteLength;case Dc:return n*t*3/s.components*s.byteLength;case di:return n*t*4/s.components*s.byteLength;case Ao:return n*t*4/s.components*s.byteLength;case Yr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Co:case Io:return Math.max(n,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(n,8)*Math.max(t,8)/2;case Lo:case Do:case Fo:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case No:case Qr:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $o:case Qo:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case el:case il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ta:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(n){switch(n){case si:case Rc:return{byteLength:1,components:1};case qs:case Cc:case vi:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case Fi:case _o:case bi:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],p=u[f];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let p=u[f];n.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ENVMAP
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Vm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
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
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,xg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:qp,alphahash_pars_fragment:Xp,alphamap_fragment:Kp,alphamap_pars_fragment:jp,alphatest_fragment:Yp,alphatest_pars_fragment:Jp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:Qp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:im,bsdfs:nm,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:dm,color_vertex:fm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:bm,emissivemap_pars_fragment:vm,colorspace_fragment:ym,colorspace_pars_fragment:_m,envmap_fragment:Mm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Sm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Um,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Fm,lights_toon_fragment:km,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Vm,lights_fragment_maps:Wm,lights_fragment_end:qm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Jm,map_fragment:Zm,map_pars_fragment:$m,map_particle_fragment:Qm,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:i0,morphinstance_vertex:n0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:a0,morphtarget_vertex:o0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:x0,opaque_fragment:b0,packing:v0,premultiplied_alpha_fragment:y0,project_vertex:_0,dithering_fragment:M0,dithering_pars_fragment:w0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:N0,specularmap_pars_fragment:F0,tonemapping_fragment:U0,tonemapping_pars_fragment:k0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:H0,uv_vertex:G0,worldpos_vertex:V0,background_vert:W0,background_frag:q0,backgroundCube_vert:X0,backgroundCube_frag:K0,cube_vert:j0,cube_frag:Y0,depth_vert:J0,depth_frag:Z0,distance_vert:$0,distance_frag:Q0,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ig,linedashed_frag:ng,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:dg,meshphong_frag:fg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:xg,points_vert:bg,points_frag:vg,shadow_vert:yg,shadow_frag:_g,sprite_vert:Mg,sprite_frag:wg},Tt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Yi={basic:{uniforms:ri([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ri([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ri([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ri([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ri([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ri([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ri([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ri([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ri([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ri([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ri([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:ri([Tt.common,Tt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:ri([Tt.lights,Tt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Yi.physical={uniforms:ri([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ll={r:0,b:0,g:0},Sg=new Lt,Sd=new qt;Sd.set(-1,0,0,0,1,0,0,0,1);function Eg(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let v=b.backgroundBlurriness>0;y=t.get(y,v)}return y}function x(b){let y=!1,v=f(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,y){let v=f(y);v&&v.isCubeTexture?(c===void 0&&(c=new Mt(new qi(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ss(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Mt(new ye(2,2),new Re({name:"BackgroundMaterial",uniforms:ss(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(ll,Hc(n)),e.buffers.color.setClear(ll.r,ll.g,ll.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:x,addToRenderList:p,dispose:g}}function Tg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,I,L,C,F){let G=!1,B=u(D,C,L,I);r!==B&&(r=B,c(r.object)),G=f(D,C,L,F),G&&x(D,C,L,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(D,I,L,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,I,L,C){let F=C.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let B=D.isInstancedMesh===!0?D.id:0,W=G[B];W===void 0&&(W={},G[B]=W);let U=W[L.id];U===void 0&&(U={},W[L.id]=U);let k=U[F];return k===void 0&&(k=d(l()),U[F]=k),k}function d(D){let I=[],L=[],C=[];for(let F=0;F<e;F++)I[F]=0,L[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,I,L,C){let F=r.attributes,G=I.attributes,B=0,W=L.getAttributes();for(let U in W)if(W[U].location>=0){let V=F[U],nt=G[U];if(nt===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),V===void 0||V.attribute!==nt||nt&&V.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function x(D,I,L,C){let F={},G=I.attributes,B=0,W=L.getAttributes();for(let U in W)if(W[U].location>=0){let V=G[U];V===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));let nt={};nt.attribute=V,V&&V.data&&(nt.data=V.data),F[U]=nt,B++}r.attributes=F,r.attributesNum=B,r.index=C}function p(){let D=r.newAttributes;for(let I=0,L=D.length;I<L;I++)D[I]=0}function m(D){g(D,0)}function g(D,I){let L=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;L[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),F[D]!==I&&(n.vertexAttribDivisor(D,I),F[D]=I)}function b(){let D=r.newAttributes,I=r.enabledAttributes;for(let L=0,C=I.length;L<C;L++)I[L]!==D[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function y(D,I,L,C,F,G,B){B===!0?n.vertexAttribIPointer(D,I,L,F,G):n.vertexAttribPointer(D,I,L,C,F,G)}function v(D,I,L,C){p();let F=C.attributes,G=L.getAttributes(),B=I.defaultAttributeValues;for(let W in G){let U=G[W];if(U.location>=0){let k=F[W];if(k===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let V=k.normalized,nt=k.itemSize,at=t.get(k);if(at===void 0)continue;let j=at.buffer,rt=at.type,At=at.bytesPerElement,it=rt===n.INT||rt===n.UNSIGNED_INT||k.gpuType===_o;if(k.isInterleavedBufferAttribute){let st=k.data,St=st.isInterleavedBuffer===!0?st.stride:st.itemSize,pe=k.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Ut=0;Ut<U.locationSize;Ut++)g(U.location+Ut,st.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<U.locationSize;Ut++)m(U.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ut=0;Ut<U.locationSize;Ut++)y(U.location+Ut,nt/U.locationSize,rt,V,St*At,(pe+nt/U.locationSize*Ut)*At,it)}else{if(k.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)g(U.location+st,k.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let st=0;st<U.locationSize;st++)m(U.location+st);n.bindBuffer(n.ARRAY_BUFFER,j);for(let st=0;st<U.locationSize;st++)y(U.location+st,nt/U.locationSize,rt,V,nt*At,nt/U.locationSize*st*At,it)}}else if(B!==void 0){let V=B[W];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}b()}function w(){R();for(let D in i){let I=i[D];for(let L in I){let C=I[L];for(let F in C){let G=C[F];for(let B in G)h(G[B].object),delete G[B];delete C[F]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let I=i[D.id];for(let L in I){let C=I[L];for(let F in C){let G=C[F];for(let B in G)h(G[B].object),delete G[B];delete C[F]}}delete i[D.id]}function _(D){for(let I in i){let L=i[I];for(let C in L){let F=L[C];if(F[D.id]===void 0)continue;let G=F[D.id];for(let B in G)h(G[B].object),delete G[B];delete F[D.id]}}}function M(D){for(let I in i){let L=i[I],C=D.isInstancedMesh===!0?D.id:0,F=L[C];if(F!==void 0){for(let G in F){let B=F[G];for(let W in B)h(B[W].object),delete B[W];delete F[G]}delete L[C],Object.keys(L).length===0&&delete i[I]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:m,disableUnusedAttributes:b}}function Ag(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==di&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==si&&_!==bi&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:S}}function Cg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Pi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,y=b*4,v=g.clippingState||null;l.value=v,v=h(x,d,y,f);for(let w=0;w!==y;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let g=f+p*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=f;y!==p;++y,v+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var sa=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ce,blending:ts});r.uniforms.tEquirect.value=e;let a=new Mt(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Be),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},id=256,Pg=3,Ig=20,Ed=256,Td=16,Lg=3,Dg=new P,Ng=new Ft,hl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Mt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(Ng));let m=new Hs(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(id,Ku(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Ws?this._setSize(t.image.length===0?id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),i=Math.log2(t)-Pg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fg(),this._integrationMaterial=Ug());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Td);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Lg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function nd(n,t,e){return new sa(n,{minFilter:Ni,generateMipmaps:t,type:vi,colorSpace:pr,depthBuffer:e})}function ra(n,t,e){return new Re({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ce,blending:ts,depthTest:!1,depthWrite:!1})}function Fg(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function Ug(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function kg(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function sd(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rd(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Og(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===bo||f===vo)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let p=new sa(x.height);return p.fromEquirectangularTexture(n,d),t.set(d,p),d.addEventListener("dispose",c),o(p.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===bo||f===vo,p=f===is||f===Ws;if(x||p){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new hl(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||p&&b&&l(b)?(i===null&&(i=new hl(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===bo?d.mapping=is:f===vo&&(d.mapping=Ws),d}function l(d){let f=0,x=6;for(let p=0;p<x;p++)d[p]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Bg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("WebGLRenderer: "+i+" extension not supported."),s}}}function zg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let p=r.get(x);p&&(t.remove(p),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,p){return s[p.id]!==void 0||(p.addEventListener("dispose",o),s[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(x){let p=x.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER)}function u(x){let p=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let b=p!==null?p.array.length:m.array.length/3-1,y=m.count>=65535?vr:br,v=new y(Math.ceil(b/3)*6,1),w=v.array;if(p!==null){let _=p.array;g=p.version;for(let M=0,R=0;M<b;M+=3){let A=_[M+0],D=_[M+1],I=_[M+2];w[R++]=A,w[R++]=D,w[R++]=D,w[R++]=I,w[R++]=I,w[R++]=A}}else{g=m.version;for(let _=0,M=0;_<b;_+=3){let R=_+0,A=_+1,D=_+2;w[M++]=R,w[M++]=A,w[M++]=A,w[M++]=D,w[M++]=D,w[M++]=R}}v.version=g;let S=r.get(x);S&&t.remove(S),r.set(x,v)}function d(x){let p=r.get(x);if(p){let m=x.index;m!==null&&p.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let p=s[x].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Hg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];e.update(p,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Vg(n,t,e){let i=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),p===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*w*4*u),_=new gr(S,v,w,u);_.type=bi,_.needsUpdate=!0;let M=y*4;for(let A=0;A<u;A++){let D=m[A],I=g[A],L=b[A],C=v*w*4*A;for(let F=0;F<D.count;F++){let G=F*M;f===!0&&(s.fromBufferAttribute(D,F),S[C+G+0]=s.x,S[C+G+1]=s.y,S[C+G+2]=s.z,S[C+G+3]=0),x===!0&&(s.fromBufferAttribute(I,F),S[C+G+4]=s.x,S[C+G+5]=s.y,S[C+G+6]=s.z,S[C+G+7]=0),p===!0&&(s.fromBufferAttribute(L,F),S[C+G+8]=s.x,S[C+G+9]=s.y,S[C+G+10]=s.z,S[C+G+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ot(v,w)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var qg={[yc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[wc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Xg(n,t,e,i,s,r){let a=new li(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new $n(-1,1,1,-1,0,1),x=null,p=null,m=!1,g,b=null,y=[],v=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let _=0;_<y.length;_++){let M=y[_];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;let S=a.width,_=a.height;y.length>0&&o===null&&(o=new li(S,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new li(S,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ln(S,_),r===!0&&(c.format=dn,c.type=ns)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(S,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===Ki&&y.length===0)return!1;if(b=S,S!==null){let _=S.width,M=S.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ki,!0},this.hasRenderPass=function(){return v},this.end=function(w,S){w.toneMapping=g,m=!0;let _=a,M=o;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(w,M,_,S),A.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(x!==w.outputColorSpace||p!==w.toneMapping){x=w.outputColorSpace,p=w.toneMapping,u.defines={},le.getTransfer(x)===xe&&(u.defines.SRGB_TRANSFER="");let R=qg[p];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(b),w.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ad=new ei,Rd=new ln(1,1),Cd=new Mr(1),Pd=new gr,Id=new Za,Ld=new _r,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dl(n,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function Zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;hd.set(i),n.uniformMatrix2fv(this.addr,!1,hd),Ge(e,i)}}function $g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;cd.set(i),n.uniformMatrix3fv(this.addr,!1,cd),Ge(e,i)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;ld.set(i),n.uniformMatrix4fv(this.addr,!1,ld),Ge(e,i)}}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function fl(n){return n.version===0&&(n.compareFunction=Uc,n.needsUpdate=!0),n}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fl(Rd):r=Ad,e.setTexture2D(t||r,s)}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Id,s)}function hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fl(Cd):r=Ld,e.setTextureCube(t||r,s)}function ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pd,s)}function dx(n){switch(n){case 5126:return Kg;case 35664:return jg;case 35665:return Yg;case 35666:return Jg;case 35674:return Zg;case 35675:return $g;case 35676:return Qg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return ix;case 35669:case 35673:return nx;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(n,t){n.uniform1fv(this.addr,t)}function px(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function mx(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function gx(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function xx(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bx(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vx(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yx(n,t){n.uniform1iv(this.addr,t)}function _x(n,t){n.uniform2iv(this.addr,t)}function Mx(n,t){n.uniform3iv(this.addr,t)}function wx(n,t){n.uniform4iv(this.addr,t)}function Sx(n,t){n.uniform1uiv(this.addr,t)}function Ex(n,t){n.uniform2uiv(this.addr,t)}function Tx(n,t){n.uniform3uiv(this.addr,t)}function Ax(n,t){n.uniform4uiv(this.addr,t)}function Rx(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fl(Rd):a=Ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cx(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function Px(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fl(Cd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ix(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function Lx(n){switch(n){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return bx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return _x;case 35668:case 35672:return Mx;case 35669:case 35673:return wx;case 5125:return Sx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}var Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dx(e.type)}},jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function ud(n,t){n.seq.push(t),n.map[t.id]=t}function Dx(n,t,e){let i=n.name,s=i.length;for(qc.lastIndex=0;;){let r=qc.exec(i),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new Kc(o,n,t):new jc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Yc(o),ud(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function dd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Nx=37297,Fx=0;function Ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var fd=new qt;function kx(n){le._getMatrix(fd,le.workingColorSpace,n);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case mr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ux(n.getShaderSource(t),o)}else return r}function Ox(n,t){let e=kx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bx={[yc]:"Linear",[_c]:"Reinhard",[Mc]:"Cineon",[wc]:"ACESFilmic",[Ec]:"AgX",[Tc]:"Neutral",[Sc]:"Custom"};function zx(n,t){let e=Bx[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new P;function Hx(){le.getLuminanceCoefficients(cl);let n=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Vx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function na(n){return n!==""}function md(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(qx,Xx)}function Xx(n,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jc(e)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(n){return n.replace(Kx,jx)}function jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Yx={[Qn]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Jx(n){return Yx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[Ws]:"ENVMAP_MODE_REFRACTION"};function $x(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qx={[Kr]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[n.combine]||"ENVMAP_BLENDING_NONE"}function eb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(e),u=tb(e),d=Gx(e),f=Vx(r),x=s.createProgram(),p,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(na).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(na).join(`
`),m.length>0&&(m+=`
`)):(p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),m=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ox("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=Jc(a),a=md(a,e),a=gd(a,e),o=Jc(o),o=md(o,e),o=gd(o,e),a=xd(a),o=xd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+p+a,y=g+m+o,v=dd(s,s.VERTEX_SHADER,b),w=dd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,v),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",C=D.trim(),F=I.trim(),G=L.trim(),B=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,v,w);else{let U=pd(s,v,"vertex"),k=pd(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+U+`
`+k)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(F===""||G==="")&&(W=!1);W&&(A.diagnostics={runnable:B,programLog:C,vertexShader:{log:F,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(v),s.deleteShader(w),_=new Ks(s,x),M=Wx(s,x)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Nx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=w,this}var ib=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $c(t),e.set(t,i)),i}},$c=class{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}};function nb(n){return n===Ln||n===Qr||n===ta}function sb(n,t,e,i,s,r){let a=new xr,o=new Zc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,M,R,A,D,I){let L=A.fog,C=D.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||F,G),W=d[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let k=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=k!==void 0?k.length:0,nt=0;C.morphAttributes.position!==void 0&&(nt=1),C.morphAttributes.normal!==void 0&&(nt=2),C.morphAttributes.color!==void 0&&(nt=3);let at,j,rt,At;if(W){let Et=Yi[W];at=Et.vertexShader,j=Et.fragmentShader}else{at=_.vertexShader,j=_.fragmentShader;let Et=o.getVertexShaderStage(_),be=o.getFragmentShaderStage(_);o.update(_,Et,be),rt=Et.id,At=be.id}let it=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),St=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Ut=!!_.map,Bt=!!_.matcap,Zt=!!B,Q=Zt&&B.isPMREMTexture===!0,ut=!!_.aoMap,ct=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Wt=!!_.displacementMap,Nt=!!_.emissiveMap,te=!!_.metalnessMap,re=!!_.roughnessMap,me=_.anisotropy>0,H=_.clearcoat>0,Ue=_.diffuseRoughness>0,ne=_.dispersion>0,we=_.retroreflectivity>0,vt=_.iridescence>0,De=_.sheen>0,Gt=_.transmission>0,Kt=me&&!!_.anisotropyMap,N=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,X=H&&!!_.clearcoatRoughnessMap,lt=Ue&&!!_.diffuseRoughnessMap,et=vt&&!!_.iridescenceMap,pt=vt&&!!_.iridescenceThicknessMap,yt=De&&!!_.sheenColorMap,Z=De&&!!_.sheenRoughnessMap,$=!!_.specularMap,gt=!!_.specularColorMap,O=!!_.specularIntensityMap,tt=Gt&&!!_.transmissionMap,J=Gt&&!!_.thicknessMap,xt=!!_.gradientMap,ft=!!_.alphaMap,mt=_.alphaTest>0,Ot=!!_.alphaHash,ie=!!_.extensions,ht=Ki;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ht=n.toneMapping);let zt=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ee={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:j,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:St,instancingColor:St&&D.instanceColor!==null,instancingMorph:St&&D.morphTexture!==null,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:Bt,envMap:Zt,envMapMode:Zt&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?zt.length-1:null,envMapSize:Q?zt[0].width:null,aoMap:ut,lightMap:ct,bumpMap:wt,normalMap:dt,displacementMap:Wt,emissiveMap:Nt,normalMapObjectSpace:dt&&_.normalMapType===Fu,normalMapTangentSpace:dt&&_.normalMapType===Xs,packedNormalMap:dt&&_.normalMapType===Xs&&nb(_.normalMap.format),metalnessMap:te,roughnessMap:re,anisotropy:me,anisotropyMap:Kt,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:Ue,diffuseRoughnessMap:lt,dispersion:ne,retroreflection:we,iridescence:vt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:De,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:$,specularColorMap:gt,specularIntensityMap:O,transmission:Gt,transmissionMap:tt,thicknessMap:J,gradientMap:xt,opaque:_.transparent===!1&&_.blending===In&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:Ot,combine:_.combine,mapUv:Ut&&f(_.map.channel),aoMapUv:ut&&f(_.aoMap.channel),lightMapUv:ct&&f(_.lightMap.channel),bumpMapUv:wt&&f(_.bumpMap.channel),normalMapUv:dt&&f(_.normalMap.channel),displacementMapUv:Wt&&f(_.displacementMap.channel),emissiveMapUv:Nt&&f(_.emissiveMap.channel),metalnessMapUv:te&&f(_.metalnessMap.channel),roughnessMapUv:re&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ft&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(dt||me),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ut||ft),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:nt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ue,flipSided:_.side===Ce,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=d[_.type],R;if(M){let A=Yi[M];R=Qu.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new eb(n,M,_,s),c.push(R),h.set(M,R)),R}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function rb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ab(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,p,m,g){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:p,renderOrder:d.renderOrder,z:m,group:g},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=a(d),b.groupOrder=p,b.renderOrder=d.renderOrder,b.z=m,b.group=g),t++,b}function l(d,f,x,p,m,g,b){b.reversedDepth===!0&&(m=-m);let y=o(d,f,x,p,m,g);x.transmission>0?i.push(y):x.transparent===!0?s.push(y):e.push(y)}function c(d,f,x,p,m,g){let b=o(d,f,x,p,m,g);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||ab),i.length>1&&i.sort(f||vd),s.length>1&&s.sort(f||vd)}function u(){for(let d=t,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ob(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yd,n.set(i,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hb=0;function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function db(n){let t=new lb,e=cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Lt,a=new Lt;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,x=0,p=0,m=0,g=0,b=0,y=0,v=0,w=0,S=0,_=0,M=0,R=0,A=0;c.sort(ub);for(let I=0,L=c.length;I<L;I++){let C=c[I],F=C.color,G=C.intensity,B=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ln?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],G);A++}else if(C.isSunLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[x]=V,i.sunShadowMap[x]=W;let nt=k.getViewportCount();for(let at=0;at<nt;at++)i.sunShadowMatrix[p+at]=k.getMatrix(at),i.sunShadowCascade[p+at]=k._cascadeData[at];p+=nt,x++}i.sun[f]=U,f++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=U,m++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(F).multiplyScalar(G),U.distance=B,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[b]=U;let k=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[b]=k.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.spotShadow[b]=V,i.spotShadowMap[b]=W,_++}b++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(F).multiplyScalar(G),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=U,y++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,V.shadowCameraNear=k.camera.near,V.shadowCameraFar=k.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=U,g++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(G),U.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[v]=U,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==b||D.rectAreaLength!==y||D.hemiLength!==v||D.numSunShadows!==x||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=b,D.rectAreaLength=y,D.hemiLength=v,D.numSunShadows=x,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=A,i.version=hb++)}function l(c,h){let u=0,d=0,f=0,x=0,p=0,m=0,g=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let v=c[b];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),x++}else if(v.isRectAreaLight){let w=i.rectArea[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function _d(n){let t=new db(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _d(n),t.set(s,[o])):r>=a.length?(o=new _d(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`,gb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],xb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Md=new Lt,ia=new P,Xc=new P;function bb(n,t,e){let i=new Tn,s=new ot,r=new ot,a=new he,o=new Us,l=new ao,c={},h=e.maxTextureSize,u={[Xi]:Ce,[Ce]:Xi,[ue]:ue},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ve;x.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qn;let g=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===du&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qn);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=S.length;C<F;C++){let G=S[C],B=G.shadow;if(B===void 0){Vt("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=U,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gs){if(G.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new li(s.x,s.y,{format:Ln,type:vi,minFilter:Be,magFilter:Be,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new ln(s.x,s.y,bi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=on,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ke,B.map.depthTexture.magFilter=Ke}else G.isPointLight?(B.map=new sa(s.x),B.map.depthTexture=new Mr(s.x,Fi)):(B.map=new li(s.x,s.y),B.map.depthTexture=new ln(s.x,s.y,Fi)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=on,this.type===Qn?(B.map.depthTexture.compareFunction=U?Fc:Nc,B.map.depthTexture.minFilter=Be,B.map.depthTexture.magFilter=Be):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ke,B.map.depthTexture.magFilter=Ke);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,M);let V=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let nt=0;nt<k;nt++){let at=B.getCamera(nt);if(G.isPointLight){let j=B.camera,rt=B.matrix,At=G.distance||j.far;At!==j.far&&(j.far=At,j.updateProjectionMatrix()),ia.setFromMatrixPosition(G.matrixWorld),j.position.copy(ia),Xc.copy(j.position),Xc.add(gb[nt]),j.up.copy(xb[nt]),j.lookAt(Xc),j.updateMatrixWorld(),rt.makeTranslation(-ia.x,-ia.y,-ia.z),Md.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Md,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(B.map),n.clear());let j=B.getViewport(nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),I.viewport(a)}i=B.getFrustum(nt),v(_,M,at,G,V,this.type)}B.isPointLightShadow!==!0&&this.type===Gs&&b(B,M),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,D)};function b(S,_){let M=t.update(p);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new li(s.x,s.y,{format:Ln,type:vi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,p,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,M,f,p,null)}function y(S,_,M,R){let A=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=A.uuid,L=_.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let F=C[L];F===void 0&&(F=A.clone(),C[L]=F,_.addEventListener("dispose",w)),A=F}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Gs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=M}return A}function v(S,_,M,R,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Gs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=t.update(S),F=S.material;if(Array.isArray(F)){let G=C.groups;for(let B=0,W=G.length;B<W;B++){let U=G[B],k=F[U.materialIndex];if(k&&k.visible){let V=y(S,k,R,D);S.onBeforeShadow(n,S,_,M,C,V,U),n.renderBufferDirect(M,null,C,V,S,U),S.onAfterShadow(n,S,_,M,C,V,U)}}}else if(F.visible){let G=y(S,F,R,D);S.onBeforeShadow(n,S,_,M,C,G,null),n.renderBufferDirect(M,null,C,G,S,null),S.onAfterShadow(n,S,_,M,C,G,null)}}let L=S.children;for(let C=0,F=L.length;C<F;C++)v(L[C],_,M,R,A,D)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function vb(n,t){function e(){let O=!1,tt=new he,J=null,xt=new he(0,0,0,0);return{setMask:function(ft){J!==ft&&!O&&(n.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){O=ft},setClear:function(ft,mt,Ot,ie,ht){ht===!0&&(ft*=ie,mt*=ie,Ot*=ie),tt.set(ft,mt,Ot,ie),xt.equals(tt)===!1&&(n.clearColor(ft,mt,Ot,ie),xt.copy(tt))},reset:function(){O=!1,J=null,xt.set(-1,0,0,0)}}}function i(){let O=!1,tt=!1,J=null,xt=null,ft=null;return{setReversed:function(mt){if(tt!==mt){let Ot=t.get("EXT_clip_control");mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),tt=mt;let ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return tt},setTest:function(mt){mt?st(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(mt){J!==mt&&!O&&(n.depthMask(mt),J=mt)},setFunc:function(mt){if(tt&&(mt=Xu[mt]),xt!==mt){switch(mt){case za:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Ga:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Va:n.depthFunc(n.EQUAL);break;case Wa:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=mt}},setLocked:function(mt){O=mt},setClear:function(mt){ft!==mt&&(ft=mt,tt&&(mt=1-mt),n.clearDepth(mt))},reset:function(){O=!1,J=null,xt=null,ft=null,tt=!1}}}function s(){let O=!1,tt=null,J=null,xt=null,ft=null,mt=null,Ot=null,ie=null,ht=null;return{setTest:function(zt){O||(zt?st(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(zt){tt!==zt&&!O&&(n.stencilMask(zt),tt=zt)},setFunc:function(zt,ee,Et){(J!==zt||xt!==ee||ft!==Et)&&(n.stencilFunc(zt,ee,Et),J=zt,xt=ee,ft=Et)},setOp:function(zt,ee,Et){(mt!==zt||Ot!==ee||ie!==Et)&&(n.stencilOp(zt,ee,Et),mt=zt,Ot=ee,ie=Et)},setLocked:function(zt){O=zt},setClear:function(zt){ht!==zt&&(n.clearStencil(zt),ht=zt)},reset:function(){O=!1,tt=null,J=null,xt=null,ft=null,mt=null,Ot=null,ie=null,ht=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],p=null,m=!1,g=null,b=null,y=null,v=null,w=null,S=null,_=null,M=new Ft(0,0,0),R=0,A=!1,D=null,I=null,L=null,C=null,F=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=W>=2);let k=null,V={},nt=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),j=new he().fromArray(nt),rt=new he().fromArray(at);function At(O,tt,J,xt){let ft=new Uint8Array(4),mt=n.createTexture();n.bindTexture(O,mt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<J;Ot++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(tt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return mt}let it={};it[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(ws),wt(!1),dt(gc),st(n.CULL_FACE),ut(ts);function st(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function St(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function pe(O,tt){return d[O]!==tt?(n.bindFramebuffer(O,tt),d[O]=tt,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ut(O,tt){let J=x,xt=!1;if(O){J=f.get(tt),J===void 0&&(J=[],f.set(tt,J));let ft=O.textures;if(J.length!==ft.length||J[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Ot=ft.length;mt<Ot;mt++)J[mt]=n.COLOR_ATTACHMENT0+mt;J.length=ft.length,xt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,xt=!0);xt&&n.drawBuffers(J)}function Bt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let Zt={[es]:n.FUNC_ADD,[fu]:n.FUNC_SUBTRACT,[pu]:n.FUNC_REVERSE_SUBTRACT};Zt[mu]=n.MIN,Zt[gu]=n.MAX;let Q={[xu]:n.ZERO,[Xr]:n.ONE,[bu]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[Su]:n.SRC_ALPHA_SATURATE,[Mu]:n.DST_COLOR,[yu]:n.DST_ALPHA,[vu]:n.ONE_MINUS_SRC_COLOR,[Vs]:n.ONE_MINUS_SRC_ALPHA,[wu]:n.ONE_MINUS_DST_COLOR,[_u]:n.ONE_MINUS_DST_ALPHA,[Eu]:n.CONSTANT_COLOR,[Tu]:n.ONE_MINUS_CONSTANT_COLOR,[Au]:n.CONSTANT_ALPHA,[Ru]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(O,tt,J,xt,ft,mt,Ot,ie,ht,zt){if(O===ts){m===!0&&(St(n.BLEND),m=!1);return}if(m===!1&&(st(n.BLEND),m=!0),O!==xo){if(O!==g||zt!==A){if((b!==es||w!==es)&&(n.blendEquation(n.FUNC_ADD),b=es,w=es),zt)switch(O){case In:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}y=null,v=null,S=null,_=null,M.set(0,0,0),R=0,g=O,A=zt}return}ft=ft||tt,mt=mt||J,Ot=Ot||xt,(tt!==b||ft!==w)&&(n.blendEquationSeparate(Zt[tt],Zt[ft]),b=tt,w=ft),(J!==y||xt!==v||mt!==S||Ot!==_)&&(n.blendFuncSeparate(Q[J],Q[xt],Q[mt],Q[Ot]),y=J,v=xt,S=mt,_=Ot),(ie.equals(M)===!1||ht!==R)&&(n.blendColor(ie.r,ie.g,ie.b,ht),M.copy(ie),R=ht),g=O,A=!1}function ct(O,tt){O.side===ue?St(n.CULL_FACE):st(n.CULL_FACE);let J=O.side===Ce;tt&&(J=!J),wt(J),O.blending===In&&O.transparent===!1?ut(ts):ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;o.setTest(xt),xt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function dt(O){O!==hu?(st(n.CULL_FACE),O!==I&&(O===gc?n.cullFace(n.BACK):O===uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),I=O}function Wt(O){O!==L&&(B&&n.lineWidth(O),L=O)}function Nt(O,tt,J){O?(st(n.POLYGON_OFFSET_FILL),(C!==tt||F!==J)&&(C=tt,F=J,a.getReversed()&&(tt=-tt,J=-J),n.polygonOffset(tt,J))):St(n.POLYGON_OFFSET_FILL)}function te(O){O?st(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function re(O){O===void 0&&(O=n.TEXTURE0+G-1),k!==O&&(n.activeTexture(O),k=O)}function me(O,tt,J){J===void 0&&(k===null?J=n.TEXTURE0+G-1:J=k);let xt=V[J];xt===void 0&&(xt={type:void 0,texture:void 0},V[J]=xt),(xt.type!==O||xt.texture!==tt)&&(k!==J&&(n.activeTexture(J),k=J),n.bindTexture(O,tt||it[O]),xt.type=O,xt.texture=tt)}function H(){let O=V[k];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function we(){try{n.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function vt(){try{n.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Kt(){try{n.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function N(){try{n.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function E(){try{n.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function X(){try{n.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function lt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function et(O,tt){u[O]!==tt&&(n.pixelStorei(O,tt),u[O]=tt)}function pt(O){j.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function yt(O){rt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function Z(O,tt){let J=c.get(tt);J===void 0&&(J=new WeakMap,c.set(tt,J));let xt=J.get(O);xt===void 0&&(xt=n.getUniformBlockIndex(tt,O.name),n.uniformBlockBinding(tt,xt,xt),J.set(O,xt))}function $(O,tt,J){let ft=c.get(tt).get(O);l[ft]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,J),l[ft]=J)}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,V={},d={},l={},f=new WeakMap,x=[],p=null,m=!1,g=null,b=null,y=null,v=null,w=null,S=null,_=null,M=new Ft(0,0,0),R=0,A=!1,D=null,I=null,L=null,C=null,F=null,j.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:St,bindFramebuffer:pe,drawBuffers:Ut,useProgram:Bt,setBlending:ut,setMaterial:ct,setFlipSided:wt,setCullFace:dt,setLineWidth:Wt,setPolygonOffset:Nt,setScissorTest:te,activeTexture:re,bindTexture:me,unbindTexture:H,compressedTexImage2D:Ue,compressedTexImage3D:ne,texImage2D:E,texImage3D:X,pixelStorei:et,getParameter:lt,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Kt,texStorage3D:N,texSubImage2D:we,texSubImage3D:vt,compressedTexSubImage2D:De,compressedTexSubImage3D:Gt,scissor:pt,viewport:yt,reset:gt}}function yb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,p=new FinalizationRegistry(N=>x.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):Ts("canvas")}function b(N,E,X){let lt=1,et=Kt(N);if((et.width>X||et.height>X)&&(lt=X/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let pt=Math.floor(lt*et.width),yt=Math.floor(lt*et.height);d===void 0&&(d=g(pt,yt));let Z=E?g(pt,yt):d;return Z.width=pt,Z.height=yt,Z.getContext("2d").drawImage(N,0,0,pt,yt),Vt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+yt+")."),Z}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),N;return N}function y(N){return N.generateMipmaps}function v(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,E,X,lt,et,pt=!1){if(N!==null){if(n[N]!==void 0)return n[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8),X===n.UNSIGNED_SHORT&&yt&&(Z=yt.R16_EXT),X===n.SHORT&&yt&&(Z=yt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),E===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8),X===n.UNSIGNED_SHORT&&yt&&(Z=yt.RG16_EXT),X===n.SHORT&&yt&&(Z=yt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),E===n.RGB&&(X===n.UNSIGNED_SHORT&&yt&&(Z=yt.RGB16_EXT),X===n.SHORT&&yt&&(Z=yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),E===n.RGBA){let $=pt?mr:le.getTransfer(et);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=$===xe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&yt&&(Z=yt.RGBA16_EXT),X===n.SHORT&&yt&&(Z=yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(N,E){let X;return N?E===null||E===Fi||E===ns?X=n.DEPTH24_STENCIL8:E===bi?X=n.DEPTH32F_STENCIL8:E===qs&&(X=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===ns?X=n.DEPTH_COMPONENT24:E===bi?X=n.DEPTH_COMPONENT32F:E===qs&&(X=n.DEPTH_COMPONENT16),X}function M(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ke&&N.minFilter!==Be?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function R(N){let E=new WeakRef(N);i.get(N).__ref=E,x.add(E),p.register(N,E,E)}function A(N){let E=i.get(N).__ref;E!==void 0&&(x.delete(E),p.unregister(E))}function D(N){L(N.target)}function I(N){C(N.target)}function L(N){N.removeEventListener("dispose",D),A(N),G(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function C(N){N.removeEventListener("dispose",I),A(N),W(N)}function F(){for(let N of x){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):L(E))}x.clear(),u.clear()}function G(N){let E=i.get(N);if(E.__webglInit===void 0)return;let X=N.source,lt=f.get(X);if(lt){let et=lt[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(N),Object.keys(lt).length===0&&f.delete(X)}i.remove(N)}function B(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let X=N.source,lt=f.get(X);delete lt[E.__cacheKey],a.memory.textures--}function W(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&L(X),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let pt=0;pt<E.__webglFramebuffer[et].length;pt++)n.deleteFramebuffer(E.__webglFramebuffer[et][pt]);else n.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)n.deleteFramebuffer(E.__webglFramebuffer[et]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let lt=N.textures;for(let et=0,pt=lt.length;et<pt;et++){let yt=i.get(lt[et]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(lt[et])}i.remove(N)}let U=0;function k(){U=0}function V(){return U}function nt(N){U=N}function at(){let N=U;return N>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function j(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function rt(N,E){let X=i.get(N);if(N.isVideoTexture&&De(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let lt=N.image;if(lt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(X,N,E);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function At(N,E){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ct(X,N,E);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function it(N,E){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){ct(X,N,E);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function st(N,E){let X=i.get(N);if(N.version>0&&X.__version!==N.version){wt(X,N,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}let St={[Si]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Ss]:n.MIRRORED_REPEAT},pe={[Ke]:n.NEAREST,[Lu]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[yo]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},Ut={[ku]:n.NEVER,[Uc]:n.ALWAYS,[Ou]:n.LESS,[Nc]:n.LEQUAL,[Bu]:n.EQUAL,[Fc]:n.GEQUAL,[zu]:n.GREATER,[Hu]:n.NOTEQUAL};function Bt(N,E){if(E.type===bi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Be||E.magFilter===yo||E.magFilter===jr||E.magFilter===Ni||E.minFilter===Be||E.minFilter===yo||E.minFilter===jr||E.minFilter===Ni)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,St[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,St[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,St[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,pe[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==jr&&E.minFilter!==Ni||E.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Zt(N,E){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",D),R(E));let lt=E.source,et=f.get(lt);et===void 0&&(et={},f.set(lt,et));let pt=j(E);if(pt!==N.__cacheKey){et[pt]===void 0&&(et[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[pt].usedTimes++;let yt=et[N.__cacheKey];yt!==void 0&&(et[N.__cacheKey].usedTimes--,yt.usedTimes===0&&B(E)),N.__cacheKey=pt,N.__webglTexture=et[pt].texture}return X}function Q(N,E,X){return Math.floor(Math.floor(N/X)/E)}function ut(N,E,X,lt){let pt=N.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,X,lt,E.data);else{pt.sort((O,tt)=>O.start-tt.start);let yt=0;for(let O=1;O<pt.length;O++){let tt=pt[yt],J=pt[O],xt=tt.start+tt.count,ft=Q(J.start,E.width,4),mt=Q(tt.start,E.width,4);J.start<=xt+1&&ft===mt&&Q(J.start+J.count-1,E.width,4)===ft?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++yt,pt[yt]=J)}pt.length=yt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let O=0,tt=pt.length;O<tt;O++){let J=pt[O],xt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),mt=xt%E.width,Ot=Math.floor(xt/E.width),ie=ft,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,mt,Ot,ie,ht,X,lt,E.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ct(N,E,X){let lt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=n.TEXTURE_3D);let et=Zt(N,E),pt=E.source;e.bindTexture(lt,N.__webglTexture,n.TEXTURE0+X);let yt=i.get(pt);if(pt.version!==yt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ht=le.getPrimaries(le.workingColorSpace),zt=E.colorSpace===fn?null:le.getPrimaries(E.colorSpace),ee=E.colorSpace===fn||ht===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let $=b(E.image,!1,s.maxTextureSize);$=Gt(E,$);let gt=r.convert(E.format,E.colorSpace),O=r.convert(E.type),tt=S(E.internalFormat,gt,O,E.normalized,E.colorSpace,E.isVideoTexture);Bt(lt,E);let J,xt=E.mipmaps,ft=E.isVideoTexture!==!0,mt=yt.__version===void 0||et===!0,Ot=pt.dataReady,ie=M(E,$);if(E.isDepthTexture)tt=_(E.format===dn,E.type),mt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,tt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,tt,$.width,$.height,0,gt,O,null));else if(E.isDataTexture)if(xt.length>0){ft&&mt&&e.texStorage2D(n.TEXTURE_2D,ie,tt,xt[0].width,xt[0].height);for(let ht=0,zt=xt.length;ht<zt;ht++)J=xt[ht],ft?Ot&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,gt,O,J.data):e.texImage2D(n.TEXTURE_2D,ht,tt,J.width,J.height,0,gt,O,J.data);E.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(n.TEXTURE_2D,ie,tt,$.width,$.height),Ot&&ut(E,$,gt,O)):e.texImage2D(n.TEXTURE_2D,0,tt,$.width,$.height,0,gt,O,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,tt,xt[0].width,xt[0].height,$.depth);for(let ht=0,zt=xt.length;ht<zt;ht++)if(J=xt[ht],E.format!==di)if(gt!==null)if(ft){if(Ot)if(E.layerUpdates.size>0){let ee=Wc(J.width,J.height,E.format,E.type);for(let Et of E.layerUpdates){let be=J.data.subarray(Et*ee/J.data.BYTES_PER_ELEMENT,(Et+1)*ee/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,Et,J.width,J.height,1,gt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,$.depth,gt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,tt,J.width,J.height,$.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,$.depth,gt,O,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,tt,J.width,J.height,$.depth,0,gt,O,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(n.TEXTURE_2D,ie,tt,xt[0].width,xt[0].height);for(let ht=0,zt=xt.length;ht<zt;ht++)J=xt[ht],E.format!==di?gt!==null?ft?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,tt,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ot&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,J.width,J.height,gt,O,J.data):e.texImage2D(n.TEXTURE_2D,ht,tt,J.width,J.height,0,gt,O,J.data)}else if(E.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,tt,$.width,$.height,$.depth),Ot)if(E.layerUpdates.size>0){let ht=Wc($.width,$.height,E.format,E.type);for(let zt of E.layerUpdates){let ee=$.data.subarray(zt*ht/$.data.BYTES_PER_ELEMENT,(zt+1)*ht/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,$.width,$.height,1,gt,O,ee)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,O,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,$.width,$.height,$.depth,0,gt,O,$.data);else if(E.isData3DTexture)ft?(mt&&e.texStorage3D(n.TEXTURE_3D,ie,tt,$.width,$.height,$.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,O,$.data)):e.texImage3D(n.TEXTURE_3D,0,tt,$.width,$.height,$.depth,0,gt,O,$.data);else if(E.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(n.TEXTURE_2D,ie,tt,$.width,$.height);else{let ht=$.width,zt=$.height;for(let ee=0;ee<ie;ee++)e.texImage2D(n.TEXTURE_2D,ee,tt,ht,zt,0,gt,O,null),ht>>=1,zt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ht=n.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),$.parentNode!==ht){ht.appendChild($),u.add(E),ht.onpaint=zt=>{let ee=zt.changedElements;for(let Et of u)ee.includes(Et.image)&&(Et.needsUpdate=!0)},ht.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let ee=n.RGBA,Et=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ee,Et,be,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ft&&mt){let ht=Kt(xt[0]);e.texStorage2D(n.TEXTURE_2D,ie,tt,ht.width,ht.height)}for(let ht=0,zt=xt.length;ht<zt;ht++)J=xt[ht],ft?Ot&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,gt,O,J):e.texImage2D(n.TEXTURE_2D,ht,tt,gt,O,J);E.generateMipmaps=!1}else if(ft){if(mt){let ht=Kt($);e.texStorage2D(n.TEXTURE_2D,ie,tt,ht.width,ht.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,O,$)}else e.texImage2D(n.TEXTURE_2D,0,tt,gt,O,$);y(E)&&E.mipmapsAutoUpdate===!0&&v(lt),yt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function wt(N,E,X){if(E.image.length!==6)return;let lt=Zt(N,E),et=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let pt=i.get(et);if(et.version!==pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);let yt=le.getPrimaries(le.workingColorSpace),Z=E.colorSpace===fn?null:le.getPrimaries(E.colorSpace),$=E.colorSpace===fn||yt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let Et=0;Et<6;Et++)!gt&&!O?tt[Et]=b(E.image[Et],!0,s.maxCubemapSize):tt[Et]=O?E.image[Et].image:E.image[Et],tt[Et]=Gt(E,tt[Et]);let J=tt[0],xt=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),mt=S(E.internalFormat,xt,ft,E.normalized,E.colorSpace),Ot=E.isVideoTexture!==!0,ie=pt.__version===void 0||lt===!0,ht=et.dataReady,zt=M(E,J);Bt(n.TEXTURE_CUBE_MAP,E);let ee;if(E.isDepthTexture){if(mt=_(E.format===dn,E.type),ie)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,J.width,J.height,0,xt,ft,null)}else if(gt){Ot&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,J.width,J.height);for(let Et=0;Et<6;Et++){ee=tt[Et].mipmaps;for(let be=0;be<ee.length;be++){let We=ee[be];E.format!==di?xt!==null?Ot?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,We.width,We.height,xt,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,mt,We.width,We.height,0,We.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,We.width,We.height,xt,ft,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,mt,We.width,We.height,0,xt,ft,We.data)}}}else{if(ee=E.mipmaps,Ot&&ie){ee.length>0&&zt++;let Et=Kt(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(O){Ot?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,tt[Et].width,tt[Et].height,xt,ft,tt[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,tt[Et].width,tt[Et].height,0,xt,ft,tt[Et].data);for(let be=0;be<ee.length;be++){let gn=ee[be].image[Et].image;Ot?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,gn.width,gn.height,xt,ft,gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,mt,gn.width,gn.height,0,xt,ft,gn.data)}}else{Ot?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,xt,ft,tt[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,xt,ft,tt[Et]);for(let be=0;be<ee.length;be++){let We=ee[be];Ot?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,xt,ft,We.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,mt,xt,ft,We.image[Et])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),pt.__version=et.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function dt(N,E,X,lt,et,pt){let yt=r.convert(X.format,X.colorSpace),Z=r.convert(X.type),$=S(X.internalFormat,yt,Z,X.normalized,X.colorSpace),gt=i.get(E),O=i.get(X);if(O.__renderTarget=E,!gt.__hasExternalTextures){let tt=Math.max(1,E.width>>pt),J=Math.max(1,E.height>>pt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,$,tt,J,E.depth,0,yt,Z,null):e.texImage2D(et,pt,$,tt,J,0,yt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,et,O.__webglTexture,0,we(E)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,et,O.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(N,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let lt=E.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,pt=_(E.stencilBuffer,et),yt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(E),pt,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(E),pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,N)}else{let lt=E.textures;for(let et=0;et<lt.length;et++){let pt=lt[et],yt=r.convert(pt.format,pt.colorSpace),Z=r.convert(pt.type),$=S(pt.internalFormat,yt,Z,pt.normalized,pt.colorSpace);vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(E),$,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(E),$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(N,E,X){let lt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(E.depthTexture);et.__renderTarget=E;let pt=lt?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||pt.width!==E.width||pt.height!==E.height)&&(pt.width=E.width,pt.height=E.height,E.depthTexture.needsUpdate=!0),lt?st(E.depthTexture,0):rt(E.depthTexture,0);let yt=et.__webglTexture,Z=we(E),$=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,gt=E.depthTexture.format===dn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===on)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,$,yt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,gt,$,yt,0);else if(E.depthTexture.format===dn)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,$,yt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,gt,$,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(N){let E=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let lt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=lt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let lt=0;lt<6;lt++)Nt(E.__webglFramebuffer[lt],N,lt);else N.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],N,0):Nt(E.__webglFramebuffer,N,0);else if(X){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=n.createRenderbuffer(),Wt(E.__webglDepthbuffer[lt],N,!1);else{let et=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Wt(E.__webglDepthbuffer,N,!1);else{let et=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(N,E,X){let lt=i.get(N);E!==void 0&&dt(lt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&te(N)}function me(N){let E=N.texture,X=i.get(N),lt=i.get(E);N.addEventListener("dispose",I),R(N);let et=N.textures,pt=N.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=E.version,a.memory.textures++),pt){X.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){X.__webglFramebuffer[Z]=[];for(let $=0;$<E.mipmaps.length;$++)X.__webglFramebuffer[Z][$]=n.createFramebuffer()}else X.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)X.__webglFramebuffer[Z]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(yt)for(let Z=0,$=et.length;Z<$;Z++){let gt=i.get(et[Z]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&vt(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Z=0;Z<et.length;Z++){let $=et[Z];X.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);let gt=r.convert($.format,$.colorSpace),O=r.convert($.type),tt=S($.internalFormat,gt,O,$.normalized,$.colorSpace,N.isXRRenderTarget===!0),J=we(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,tt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,X.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)dt(X.__webglFramebuffer[Z][$],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else dt(X.__webglFramebuffer[Z],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Z=0,$=et.length;Z<$;Z++){let gt=et[Z],O=i.get(gt),tt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,O.__webglTexture),Bt(tt,gt),dt(X.__webglFramebuffer,N,gt,n.COLOR_ATTACHMENT0+Z,tt,0),y(gt)&&v(tt)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,lt.__webglTexture),Bt(Z,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)dt(X.__webglFramebuffer[$],N,E,n.COLOR_ATTACHMENT0,Z,$);else dt(X.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,Z,0);y(E)?v(Z):E.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&te(N)}function H(N){let E=N.textures;for(let X=0,lt=E.length;X<lt;X++){let et=E[X];if(y(et)&&et.mipmapsAutoUpdate===!0){let pt=w(N),yt=i.get(et).__webglTexture;e.bindTexture(pt,yt),v(pt),e.unbindTexture()}}}let Ue=[];function ne(N){if(N.samples>0){if(vt(N)===!1){let E=N.textures,X=N.width,lt=N.height,et=n.COLOR_BUFFER_BIT,pt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(N),Z=E.length>1;if(Z)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);let O=i.get(E[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,X,lt,0,0,X,lt,et,n.NEAREST),l===!0&&(Ue.length=0,Ue.push(n.COLOR_ATTACHMENT0+gt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ue.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);let O=i.get(E[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function we(N){return Math.min(s.maxSamples,N.samples)}function vt(N){let E=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function De(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Gt(N,E){let X=N.colorSpace,lt=N.format,et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==pr&&X!==fn&&(le.getTransfer(X)===xe?(lt!==di||et!==si)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),E}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=k,this.getTextureUnits=V,this.setTextureUnits=nt,this.setTexture2D=rt,this.setTexture2DArray=At,this.setTexture3D=it,this.setTextureCube=st,this.rebindTextures=re,this.setupRenderTarget=me,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=vt,this.dispose=F}function _b(n,t){function e(i,s=fn){let r,a=le.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Mo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rc)return n.BYTE;if(i===Cc)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===_o)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===Lc)return n.ALPHA;if(i===Dc)return n.RGB;if(i===di)return n.RGBA;if(i===on)return n.DEPTH_COMPONENT;if(i===dn)return n.DEPTH_STENCIL;if(i===So)return n.RED;if(i===Eo)return n.RED_INTEGER;if(i===Ln)return n.RG;if(i===To)return n.RG_INTEGER;if(i===Ao)return n.RGBA_INTEGER;if(i===Yr||i===Jr||i===Zr||i===$r)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Do||i===No||i===Fo||i===Uo||i===Qr||i===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lo||i===Do)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return r.COMPRESSED_R11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===Ko||i===jo||i===Yo||i===Jo||i===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Qo||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===il||i===ta||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:Mb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,p=typeof XRWebGLBinding<"u",m=new Qc,g={},b=e.getContextAttributes(),y=null,v=null,w=[],S=[],_=new ot,M=null,R=null,A=new ti;A.viewport=new he;let D=new ti;D.viewport=new he;let I=[A,D],L=new po,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=w[j];return rt===void 0&&(rt=new Cs,w[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=w[j];return rt===void 0&&(rt=new Cs,w[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=w[j];return rt===void 0&&(rt=new Cs,w[j]=rt),rt.getHandSpace()};function G(j){let rt=S.indexOf(j.inputSource);if(rt===-1)return;let At=w[rt];At!==void 0&&(At.update(j.inputSource,j.frame,c||a),At.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let j=0;j<w.length;j++){let rt=S[j];rt!==null&&(S[j]=null,w[j].disconnect(rt))}C=null,F=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,it=null,st=null;b.depth&&(st=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?dn:on,it=b.stencil?ns:Fi);let St={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new li(d.textureWidth,d.textureHeight,{format:di,type:si,depthTexture:new ln(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new li(f.framebufferWidth,f.framebufferHeight,{format:di,type:si,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(j){for(let rt=0;rt<j.removed.length;rt++){let At=j.removed[rt],it=S.indexOf(At);it>=0&&(S[it]=null,w[it].disconnect(At))}for(let rt=0;rt<j.added.length;rt++){let At=j.added[rt],it=S.indexOf(At);if(it===-1){for(let St=0;St<w.length;St++)if(St>=S.length){S.push(At),it=St;break}else if(S[St]===null){S[St]=At,it=St;break}if(it===-1)break}let st=w[it];st&&st.connect(At)}}function U(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,At=j.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),L.near=D.near=A.near=rt,L.far=D.far=A.far=At,(C!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,F=L.far),L.layers.mask=j.layers.mask|6,A.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let it=j.parent,st=L.cameras;U(L,it);for(let St=0;St<st.length;St++)U(st[St],it);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),k(j,L,it)};function k(j,rt,At){At===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ja*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return g[j]};let V=null;function nt(j,rt){if(h=rt.getViewerPose(c||a),x=rt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let it=!1;At.length!==L.cameras.length&&(L.cameras.length=0,it=!0);for(let Ut=0;Ut<At.length;Ut++){let Bt=At[Ut],Zt=null;if(f!==null)Zt=f.getViewport(Bt);else{let ut=u.getViewSubImage(d,Bt);Zt=ut.viewport,Ut===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let Q=I[Ut];Q===void 0&&(Q=new ti,Q.layers.enable(Ut),Q.viewport=new he,I[Ut]=Q),Q.matrix.fromArray(Bt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Bt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ut===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),it===!0&&L.cameras.push(Q)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){u=i.getBinding();let Ut=u.getDepthInformation(At[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(st&&st.includes("camera-access")&&p){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<At.length;Ut++){let Bt=At[Ut].camera;if(Bt){let Zt=g[Bt];Zt||(Zt=new wr,g[Bt]=Zt);let Q=u.getCameraImage(Bt);Zt.sourceTexture=Q}}}}for(let At=0;At<w.length;At++){let it=S[At],st=w[At];it!==null&&st!==void 0&&st.update(it,rt,c||a)}V&&V(j,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),x=null}let at=new wd;at.setAnimationLoop(nt),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}},Sb=new Lt,Dd=new qt;Dd.set(-1,0,0,0,1,0,0,0,1);function Eb(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Hc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ce&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ce&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ce&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,t,e,i){let s={},r={};function a(b,y){let v=y.program;i.uniformBlockBinding(b,v,s[b.id])}function o(b,y){let v=s[b.id];v===void 0&&(x(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(b,w);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let y=n.createBuffer(),v=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(b){let y=s[b.id],v=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,_=v.length;S<_;S++){let M=v[S];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],S,R,w);else h(M,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,y,v,w){if(d(b,y,v,w)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],D=p(A,!0);u(A,b.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function u(b,y,v){typeof b=="number"||typeof b=="boolean"?y[v]=b:b.isMatrix3?(y[v]=b.elements[0],y[v+1]=b.elements[1],y[v+2]=b.elements[2],y[v+3]=0,y[v+4]=b.elements[3],y[v+5]=b.elements[4],y[v+6]=b.elements[5],y[v+7]=0,y[v+8]=b.elements[6],y[v+9]=b.elements[7],y[v+10]=b.elements[8],y[v+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-v),v):b.toArray(y,v)}function d(b,y,v,w){let S=b.value,_=y+"_"+v;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let M=w[_],R=!1;for(let A=0;A<S.length;A++)f(S[A],M,A)===!0&&(R=!0);return R}return f(S,w,_)}function f(b,y,v){if(y[v]===void 0)return typeof b=="number"||typeof b=="boolean"?y[v]=b:ArrayBuffer.isView(b)?y[v]=b.slice():y[v]=b.clone(),!0;{let w=y[v];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return y[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function x(b){let y=b.uniforms,v=0,w=16;for(let _=0,M=y.length;_<M;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,D=R.length;A<D;A++){let I=R[A],L=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(y[_])||Array.isArray(I.value),F=v;for(let B=0,W=L.length;B<W;B++){let U=L[B],k=p(U,C),V=v%w,nt=V%k.boundary,at=V+nt;v+=nt,at!==0&&w-at<k.storage&&(v+=w-at),B===0&&(F=v),v+=k.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((v-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let S=v%w;return S>0&&(v+=w-S),b.__size=v,b.__cache={},this}function p(b,y){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let y=b.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Rb(){return ji===null&&(ji=new Wi(Ab,16,16,Ln,vi),ji.name="DFG_LUT",ji.minFilter=Be,ji.magFilter=Be,ji.wrapS=Hi,ji.wrapT=Hi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var ul=class{constructor(t={}){let{canvas:e=Vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=si}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let p=f,m=new Set([Ao,To,Eo]),g=new Set([si,Fi,qs,ns,Mo,wo]),b=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,S=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,I=null,L=null,C=null,F=null;this._outputColorSpace=_e;let G=0,B=0,W=null,U=-1,k=null,V=new he,nt=new he,at=null,j=new Ft(0),rt=0,At=e.width,it=e.height,st=1,St=null,pe=null,Ut=new he(0,0,At,it),Bt=new he(0,0,At,it),Zt=!1,Q=new Tn,ut=new $a,ct=!1,wt=!1,dt=new Lt,Wt=new P,Nt=new he,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function me(){return W===null?st:1}let H=i;function Ue(T,z){return e.getContext(T,z)}let ne,we,vt,De,Gt,Kt,N,E,X,lt,et,pt,yt,Z,$,gt,O,tt,J,xt,ft,mt,Ot;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Et,!1),H===null){let z="webgl2";if(H=Ue(z,T),H===null)throw Ue(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Xt("WebGLRenderer: "+T.message),T}function ie(){ne=new Bg(H),ne.init(),ft=new _b(H,ne),we=new Rg(H,ne,t,ft),vt=new vb(H,ne),we.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),L=H.createFramebuffer(),C=H.createFramebuffer(),F=H.createFramebuffer(),De=new Gg(H),Gt=new rb,Kt=new yb(H,ne,vt,Gt,we,ft,De),N=new Og(A),E=new Wp(H),mt=new Tg(H,E),X=new zg(H,E,De,mt),lt=new Wg(H,X,E,mt,De),tt=new Vg(H,we,Kt),$=new Cg(Gt),et=new sb(A,N,ne,we,mt,$),pt=new Eb(A,Gt),yt=new ob,Z=new fb(ne),O=new Eg(A,N,vt,lt,x,l),gt=new bb(A,lt,we),Ot=new Tb(H,De,we,vt),J=new Ag(H,ne,De),xt=new Hg(H,ne,De),De.programs=et.programs,A.capabilities=we,A.extensions=ne,A.properties=Gt,A.renderLists=yt,A.shadowMap=gt,A.state=vt,A.info=De}p!==si&&(R=new Xg(p,e.width,e.height,o,s,r));let ht=new th(A,H);this.xr=ht,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T!==void 0&&(st=T,this.setSize(At,it,!1))},this.getSize=function(T){return T.set(At,it)},this.setSize=function(T,z,Y=!0){if(ht.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,it=z,e.width=Math.floor(T*st),e.height=Math.floor(z*st),Y===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(At*st,it*st).floor()},this.setDrawingBufferSize=function(T,z,Y){At=T,it=z,st=Y,e.width=Math.floor(T*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(p===si){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,z,Y,q){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,z,Y,q),vt.viewport(V.copy(Ut).multiplyScalar(me()).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,z,Y,q){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,z,Y,q),vt.scissor(nt.copy(Bt).multiplyScalar(me()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){vt.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Y=!0){let q=0;if(T){let K=!1;if(W!==null){let _t=W.texture.format;K=m.has(_t)}if(K){let _t=W.texture.type,Ct=g.has(_t),bt=O.getClearColor(),Rt=O.getClearAlpha(),kt=bt.r,Jt=bt.g,ae=bt.b;Ct?(b[0]=kt,b[1]=Jt,b[2]=ae,b[3]=Rt,H.clearBufferuiv(H.COLOR,0,b)):(y[0]=kt,y[1]=Jt,y[2]=ae,y[3]=Rt,H.clearBufferiv(H.COLOR,0,y))}else q|=H.COLOR_BUFFER_BIT}z&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),O.dispose(),yt.dispose(),Z.dispose(),Kt.dispose(),Gt.dispose(),N.dispose(),lt.dispose(),X.dispose(),mt.dispose(),Ot.dispose(),et.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",gh),ht.removeEventListener("sessionend",xh),Un.stop()};function zt(T){T.preventDefault(),Oc("WebGLRenderer: Context Lost."),D=!0}function ee(){Oc("WebGLRenderer: Context Restored."),D=!1;let T=De.autoReset,z=gt.enabled,Y=gt.autoUpdate,q=gt.needsUpdate,K=gt.type;ie(),De.autoReset=T,gt.enabled=z,gt.autoUpdate=Y,gt.needsUpdate=q,gt.type=K}function Et(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let z=T.target;z.removeEventListener("dispose",be),We(z)}function We(T){gn(T),Gt.remove(T)}function gn(T){let z=Gt.get(T).programs;z!==void 0&&(z.forEach(function(Y){et.releaseProgram(Y)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Y,q,K,_t){z===null&&(z=te);let Ct=K.isMesh&&K.matrixWorld.determinantAffine()<0,bt=xf(T,z,Y,q,K);vt.setMaterial(q,Ct);let Rt=Y.index,kt=1;if(q.wireframe===!0){if(Rt=X.getWireframeAttribute(Y),Rt===void 0)return;kt=2}let Jt=Y.drawRange,ae=Y.attributes.position,Pt=Jt.start*kt,oe=(Jt.start+Jt.count)*kt;_t!==null&&(Pt=Math.max(Pt,_t.start*kt),oe=Math.min(oe,(_t.start+_t.count)*kt)),Rt!==null?(Pt=Math.max(Pt,0),oe=Math.min(oe,Rt.count)):ae!=null&&(Pt=Math.max(Pt,0),oe=Math.min(oe,ae.count));let ke=oe-Pt;if(ke<0||ke===1/0)return;mt.setup(K,q,bt,Y,Rt);let Ee,Se=J;if(Rt!==null&&(Ee=E.get(Rt),Se=xt,Se.setIndex(Ee)),K.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*me()),Se.setMode(H.LINES)):Se.setMode(H.TRIANGLES);else if(K.isLine){let Je=q.linewidth;Je===void 0&&(Je=1),vt.setLineWidth(Je*me()),K.isLineSegments?Se.setMode(H.LINES):K.isLineLoop?Se.setMode(H.LINE_LOOP):Se.setMode(H.LINE_STRIP)}else K.isPoints?Se.setMode(H.POINTS):K.isSprite&&Se.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Je=K._multiDrawStarts,It=K._multiDrawCounts,oi=K._multiDrawCount,ge=Rt?E.get(Rt).bytesPerElement:1,kn=Gt.get(q).currentProgram.getUniforms();for(let Ze=0;Ze<oi;Ze++)kn.setValue(H,"_gl_DrawID",Ze),Se.render(Je[Ze]/ge,It[Ze])}else if(K.isInstancedMesh)Se.renderInstances(Pt,ke,K.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,Je);Se.renderInstances(Pt,ke,It)}else Se.render(Pt,ke)};function mh(T,z,Y,q){I!==null&&T.isNodeMaterial&&I.setObject(q,T),ct===!0&&$.setState(T,Y,!1),T.transparent===!0&&T.side===ue&&T.forceSinglePass===!1?(T.side=Ce,T.needsUpdate=!0,Qs(T,z,q),T.side=Xi,T.needsUpdate=!0,Qs(T,z,q),T.side=ue):Qs(T,z,q)}this.compile=function(T,z,Y=null){Y===null&&(Y=T),I!==null&&I.renderStart(T,z,Y),S=Z.get(Y),S.init(z),M.push(S),Y.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),T!==Y&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,ct=$.init(this.clippingPlanes,wt),ct===!0&&$.setGlobalState(this.clippingPlanes,z),I!==null&&gt.render(S.state.shadowsArray,Y,z);let q=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _t=K.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){let bt=_t[Ct];mh(bt,Y,z,K),q.add(bt)}else mh(_t,Y,z,K),q.add(_t)}),S=M.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(T,z,Y=null){let q=this.compile(T,z,Y);return new Promise(K=>{function _t(){if(q.forEach(function(Ct){let Rt=Gt.get(Ct).currentProgram;(Rt===void 0||Rt.isReady())&&q.delete(Ct)}),q.size===0){K(T);return}setTimeout(_t,10)}ne.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ll=null;function mf(T){Ll&&Ll(T)}function gh(){Un.stop()}function xh(){Un.start()}let Un=new wd;Un.setAnimationLoop(mf),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){Ll=T,ht.setAnimationLoop(T),T===null?Un.stop():Un.start()},ht.addEventListener("sessionstart",gh),ht.addEventListener("sessionend",xh),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(T,z);let Y=ht.enabled===!0&&ht.isPresenting===!0,q=R!==null&&(W===null||Y)&&R.begin(A,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,z,W),S=Z.get(T,M.length),S.init(z),S.state.textureUnits=Kt.getTextureUnits(),M.push(S),dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ut.setFromArrayCamera(z):Q.setFromProjectionMatrix(dt,wi,z.reversedDepth),wt=this.localClippingEnabled,ct=$.init(this.clippingPlanes,wt),w=yt.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Dl(Ct,z,-1/0,A.sortObjects)}Dl(T,z,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(St,pe),re=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,re&&O.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&$.beginShadows();let K=S.state.shadowsArray;if(gt.render(K,T,z),ct===!0&&$.endShadows(),(q&&R.hasRenderPass())===!1){let Ct=w.opaque,bt=w.transmissive;if(S.setupLights(),z.isArrayCamera){let Rt=z.cameras;if(bt.length>0)for(let kt=0,Jt=Rt.length;kt<Jt;kt++){let ae=Rt[kt];vh(Ct,bt,T,ae)}re&&O.render(T);for(let kt=0,Jt=Rt.length;kt<Jt;kt++){let ae=Rt[kt];bh(w,T,ae,ae.viewport)}}else bt.length>0&&vh(Ct,bt,T,z),re&&O.render(T),bh(w,T,z)}W!==null&&B===0&&(Kt.updateMultisampleRenderTarget(W),Kt.updateRenderTargetMipmap(W)),q&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,z),mt.resetDefaultState(),U=-1,k=null,M.pop(),M.length>0?(S=M[M.length-1],Kt.setTextureUnits(S.state.textureUnits),ct===!0&&$.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,I!==null&&I.renderEnd()};function Dl(T,z,Y,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ct=z.isArrayCamera?ut:Q;if(!T.frustumCulled||T.intersectsFrustum(Ct)){q&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(dt);let bt=lt.update(T),Rt=T.material;Rt.visible&&w.push(T,bt,Rt,Y,Nt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=z.isArrayCamera?ut:Q;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let bt=lt.update(T),Rt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Nt.copy(bt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(dt)),Array.isArray(Rt)){let kt=bt.groups;for(let Jt=0,ae=kt.length;Jt<ae;Jt++){let Pt=kt[Jt],oe=Rt[Pt.materialIndex];oe&&oe.visible&&w.push(T,bt,oe,Y,Nt.z,Pt,z)}}else Rt.visible&&w.push(T,bt,Rt,Y,Nt.z,null,z)}}}let _t=T.children;for(let Ct=0,bt=_t.length;Ct<bt;Ct++)Dl(_t[Ct],z,Y,q)}function bh(T,z,Y,q){let{opaque:K,transmissive:_t,transparent:Ct}=T;S.setupLightsView(Y),ct===!0&&$.setGlobalState(A.clippingPlanes,Y),q&&vt.viewport(V.copy(q)),K.length>0&&da(K,z,Y),_t.length>0&&da(_t,z,Y),Ct.length>0&&da(Ct,z,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function vh(T,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Pt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new li(1,1,{generateMipmaps:!0,type:Pt?vi:si,minFilter:Ni,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let _t=S.state.transmissionRenderTarget[q.id],Ct=q.viewport||V;_t.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(j),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),re&&O.render(Y);let Jt=A.toneMapping;A.toneMapping=Ki;let ae=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),ct===!0&&$.setGlobalState(A.clippingPlanes,q),da(T,Y,q),Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let oe=0,ke=z.length;oe<ke;oe++){let Ee=z[oe],{object:Se,geometry:Je,material:It,group:oi}=Ee;if(It.side===ue&&Se.layers.test(q.layers)){let ge=It.side;It.side=Ce,It.needsUpdate=!0,yh(Se,Y,q,Je,It,oi),It.side=ge,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t))}A.setRenderTarget(bt,Rt,kt),A.setClearColor(j,rt),ae!==void 0&&(q.viewport=ae),A.toneMapping=Jt}function da(T,z,Y){let q=z.isScene===!0?z.overrideMaterial:null;for(let K=0,_t=T.length;K<_t;K++){let Ct=T[K],{object:bt,geometry:Rt,group:kt}=Ct,Jt=Ct.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),bt.layers.test(Y.layers)&&yh(bt,z,Y,Rt,Jt,kt)}}function yh(T,z,Y,q,K,_t){I!==null&&K.isNodeMaterial&&I.setObject(T,K),T.onBeforeRender(A,z,Y,q,K,_t),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,z,Y,q,T,_t),K.transparent===!0&&K.side===ue&&K.forceSinglePass===!1?(K.side=Ce,K.needsUpdate=!0,A.renderBufferDirect(Y,z,q,K,T,_t),K.side=Xi,K.needsUpdate=!0,A.renderBufferDirect(Y,z,q,K,T,_t),K.side=ue):A.renderBufferDirect(Y,z,q,K,T,_t),T.onAfterRender(A,z,Y,q,K,_t)}function _h(T){let z=0;for(let Y of T)Y.texture!==null&&z++;return z}function Qs(T,z,Y){z.isScene!==!0&&(z=te);let q=Gt.get(T),K=S.state.lights,_t=S.state.shadowsArray,Ct=K.state.version,bt=et.getParameters(T,K.state,_t,z,Y,S.state.lightProbeGridArray),Rt=et.getProgramCacheKey(bt),kt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=N.get(T.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",be),kt=new Map,q.programs=kt,q.programVariants=new Map);let ae=kt.get(Rt);if(ae!==void 0){if(q.currentProgram===ae&&q.lightsStateVersion===Ct)return wh(T,bt),ae}else bt.uniforms=et.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,Y,bt),T.onBeforeCompile(bt,A),ae=et.acquireProgram(bt,Rt),kt.set(Rt,ae),q.uniforms=bt.uniforms;let Pt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=$.uniform),wh(T,bt),q.needsLights=vf(T),q.lightsStateVersion=Ct,q.needsLights&&(Pt.ambientLightColor.value=K.state.ambient,Pt.lightProbe.value=K.state.probe,Pt.sunLights.value=K.state.sun,Pt.sunLightShadows.value=K.state.sunShadow,Pt.directionalLights.value=K.state.directional,Pt.directionalLightShadows.value=K.state.directionalShadow,Pt.spotLights.value=K.state.spot,Pt.spotLightShadows.value=K.state.spotShadow,Pt.rectAreaLights.value=K.state.rectArea,Pt.ltc_1.value=K.state.rectAreaLTC1,Pt.ltc_2.value=K.state.rectAreaLTC2,Pt.pointLights.value=K.state.point,Pt.pointLightShadows.value=K.state.pointShadow,Pt.hemisphereLights.value=K.state.hemi,Pt.sunShadowMatrix.value=K.state.sunShadowMatrix,Pt.sunShadowCascade.value=K.state.sunShadowCascade,Pt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Pt.spotLightMatrix.value=K.state.spotLightMatrix,Pt.spotLightMap.value=K.state.spotLightMap,Pt.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=_h(S.state.lightProbeGridArray),q.currentProgram=ae,q.uniformsList=null,ae}function gf(T,z,Y,q,K){let _t=Gt.get(T),Ct=_t.currentProgram.id+","+q+","+K,bt=_t.programVariants.get(Ct);return bt===void 0?(bt=Qs(T,z,Y),_t.programVariants.set(Ct,bt)):(_t.currentProgram=bt,_t.uniformsList=null,_t.outputColorSpace=q,_t.toneMapping=K),bt}function Mh(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ks.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function wh(T,z){let Y=Gt.get(T);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function xf(T,z,Y,q,K){z.isScene!==!0&&(z=te),Kt.resetTextureUnits();let _t=z.fog,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,bt=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:le.workingColorSpace,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,kt=N.get(q.envMap||Ct,Rt),Jt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Ee=Ki;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let Se=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=Se!==void 0?Se.length:0,It=Gt.get(q),oi=S.state.lights;if(ct===!0&&(wt===!0||T!==k)){let Pe=T===k&&q.id===U;$.setState(q,T,Pe)}let ge=!1,kn=!1;q.version===It.__version?It.needsLights&&It.lightsStateVersion!==oi.state.version||K.isBatchedMesh&&It.batching===!1||!K.isBatchedMesh&&It.batching===!0||K.isBatchedMesh&&It.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&It.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&It.instancing===!1||!K.isInstancedMesh&&It.instancing===!0||K.isSkinnedMesh&&It.skinning===!1||!K.isSkinnedMesh&&It.skinning===!0||K.isInstancedMesh&&It.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&It.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&It.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&It.instancingMorph===!1&&K.morphTexture!==null||It.envMap!==kt||q.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Jt||It.vertexTangents!==ae||It.morphTargets!==Pt||It.morphNormals!==oe||It.morphColors!==ke||It.morphTargetsCount!==Je||It.numLightProbeGrids!==_h(S.state.lightProbeGridArray)?ge=!0:(It.outputColorSpace!==bt||It.toneMapping!==Ee)&&(kn=!0):(ge=!0,It.__version=q.version);let Ze=It.currentProgram;(ge===!0||kn===!0)&&(Ze=kn===!0?gf(q,z,K,bt,Ee):Qs(q,z,K),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Ze,It));let fa=!1,xn=!1,On=!1,fe=Ze.getUniforms(),je=It.uniforms;if(vt.useProgram(Ze.program)&&(fa=!0,xn=!0,On=!0),q.id!==U&&(U=q.id,xn=!0),fa||k!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),fe.setValue(H,"projectionMatrix",T.projectionMatrix),fe.setValue(H,"viewMatrix",T.matrixWorldInverse);let qe=fe.map.cameraPosition;qe!==void 0&&qe.setValue(H,Wt.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&fe.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&fe.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,xn=!0,On=!0)}if(It.needsLights&&(oi.state.sunShadowMap.length>0&&fe.setValue(H,"sunShadowMap",oi.state.sunShadowMap,Kt),oi.state.directionalShadowMap.length>0&&fe.setValue(H,"directionalShadowMap",oi.state.directionalShadowMap,Kt),oi.state.spotShadowMap.length>0&&fe.setValue(H,"spotShadowMap",oi.state.spotShadowMap,Kt),oi.state.pointShadowMap.length>0&&fe.setValue(H,"pointShadowMap",oi.state.pointShadowMap,Kt)),K.isSkinnedMesh){fe.setOptional(H,K,"bindMatrix"),fe.setOptional(H,K,"bindMatrixInverse");let Pe=K.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),fe.setValue(H,"boneTexture",Pe.boneTexture,Kt))}K.isBatchedMesh&&(fe.setOptional(H,K,"batchingTexture"),fe.setValue(H,"batchingTexture",K._matricesTexture,Kt),fe.setOptional(H,K,"batchingIdTexture"),fe.setValue(H,"batchingIdTexture",K._indirectTexture,Kt),fe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&fe.setValue(H,"batchingColorTexture",K._colorsTexture,Kt));let Ti=Y.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&tt.update(K,Y,Ze),(xn||It.receiveShadow!==K.receiveShadow)&&(It.receiveShadow=K.receiveShadow,fe.setValue(H,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(je.envMapIntensity.value=z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Rb()),xn){if(fe.setValue(H,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&bf(je,On),_t&&q.fog===!0&&pt.refreshFogUniforms(je,_t),pt.refreshMaterialUniforms(je,q,st,it,S.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Pe=v,qe=0;for(let Qi of S.state.lightProbeGridArray)Qi.texture!==null&&(Pe.textures[qe]=Qi.texture,Pe.min[qe]=Qi.boundingBox.min,Pe.max[qe]=Qi.boundingBox.max,Pe.resolution[qe]=Qi.resolution,qe++);for(let Qi in Pe)Pe[Qi].length=qe;je.probesSH.value=Pe.textures,je.probesMin.value=Pe.min,je.probesMax.value=Pe.max,je.probesResolution.value=Pe.resolution}Ks.upload(H,Mh(It),je,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ks.upload(H,Mh(It),je,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&fe.setValue(H,"center",K.center),fe.setValue(H,"modelViewMatrix",K.modelViewMatrix),fe.setValue(H,"normalMatrix",K.normalMatrix),fe.setValue(H,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let qe=0,Qi=Pe.length;qe<Qi;qe++){let Eh=Pe[qe];Ot.update(Eh,Ze),Ot.bind(Eh,Ze)}}return Ze}function bf(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function vf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,z,Y){let q=Gt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=z,Gt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let Y=Gt.get(T);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Y=0){W=T,G=z,B=Y;let q=null,K=!1,_t=!1;if(T){let bt=Gt.get(T);if(bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),V.copy(T.viewport),nt.copy(T.scissor),at=T.scissorTest,vt.viewport(V),vt.scissor(nt),vt.setScissorTest(at),U=-1;return}else if(bt.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Kt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Jt=T.depthTexture;if(bt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(T.width!==Jt.image.width||T.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let kt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?q=kt[z][Y]:q=kt[z],K=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?q=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?q=kt[Y]:q=kt,V.copy(T.viewport),nt.copy(T.scissor),at=T.scissorTest}else V.copy(Ut).multiplyScalar(st).floor(),nt.copy(Bt).multiplyScalar(st).floor(),at=Zt;if(Y!==0&&(q=L),vt.bindFramebuffer(H.FRAMEBUFFER,q)&&vt.drawBuffers(T,q),vt.viewport(V),vt.scissor(nt),vt.setScissorTest(at),K){let bt=Gt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,Y)}else if(_t){let bt=z;for(let Rt=0;Rt<T.textures.length;Rt++){let kt=Gt.get(T.textures[Rt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Rt,kt.__webglTexture,Y,bt)}}else if(T!==null&&Y!==0){let bt=Gt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,Y)}U=-1};function Sh(T){let z=Gt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=we.textureFormatReadable(T.format),z.__typeReadable=we.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,Y,q,K,_t,Ct,bt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){vt.bindFramebuffer(H.FRAMEBUFFER,Rt);try{let kt=T.textures[bt],Jt=kt.format,ae=kt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Pt=Sh(kt);if(Pt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&Y>=0&&Y<=T.height-K&&H.readPixels(z,Y,q,K,ft.convert(Jt),ft.convert(ae),_t)}finally{let kt=W!==null?Gt.get(W).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,z,Y,q,K,_t,Ct,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(z>=0&&z<=T.width-q&&Y>=0&&Y<=T.height-K){vt.bindFramebuffer(H.FRAMEBUFFER,Rt);let kt=T.textures[bt],Jt=kt.format,ae=kt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Pt=Sh(kt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.bufferData(H.PIXEL_PACK_BUFFER,_t.byteLength,H.STREAM_READ),H.readPixels(z,Y,q,K,ft.convert(Jt),ft.convert(ae),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ke=W!==null?Gt.get(W).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,ke);let Ee=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await qu(H,Ee,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_t),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(oe),H.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Y=0){let q=Math.pow(2,-Y),K=Math.floor(T.image.width*q),_t=Math.floor(T.image.height*q),Ct=z!==null?z.x:0,bt=z!==null?z.y:0;Kt.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Ct,bt,K,_t),vt.unbindTexture()},this.copyTextureToTexture=function(T,z,Y=null,q=null,K=0,_t=0){let Ct,bt,Rt,kt,Jt,ae,Pt,oe,ke,Ee=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Y!==null)Ct=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Jt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let fe=Math.pow(2,-K);Ct=Math.floor(Ee.width*fe),bt=Math.floor(Ee.height*fe),T.isDataArrayTexture?Rt=Ee.depth:T.isData3DTexture?Rt=Math.floor(Ee.depth*fe):Rt=1,kt=0,Jt=0,ae=0}q!==null?(Pt=q.x,oe=q.y,ke=q.z):(Pt=0,oe=0,ke=0);let Se=ft.convert(z.format),Je=ft.convert(z.type),It;z.isData3DTexture?(Kt.setTexture3D(z,0),It=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Kt.setTexture2DArray(z,0),It=H.TEXTURE_2D_ARRAY):(Kt.setTexture2D(z,0),It=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let oi=vt.getParameter(H.UNPACK_ROW_LENGTH),ge=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),kn=vt.getParameter(H.UNPACK_SKIP_PIXELS),Ze=vt.getParameter(H.UNPACK_SKIP_ROWS),fa=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,Ee.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,kt),vt.pixelStorei(H.UNPACK_SKIP_ROWS,Jt),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,ae);let xn=T.isDataArrayTexture||T.isData3DTexture,On=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let fe=Gt.get(T),je=Gt.get(z),Ti=Gt.get(fe.__renderTarget),Pe=Gt.get(je.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Ti.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let qe=0;qe<Rt;qe++)xn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,K,ae+qe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(z).__webglTexture,_t,ke+qe)),H.blitFramebuffer(kt,Jt,kt+Ct,Jt+bt,Pt,oe,Pt+Ct,oe+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Gt.has(T)){let fe=Gt.get(T),je=Gt.get(z);vt.bindFramebuffer(H.READ_FRAMEBUFFER,C),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let Ti=0;Ti<Rt;Ti++)xn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.__webglTexture,K,ae+Ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,K),On?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,_t,ke+Ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,je.__webglTexture,_t),K!==0?H.blitFramebuffer(kt,Jt,kt+Ct,Jt+bt,Pt,oe,Pt+Ct,oe+bt,H.COLOR_BUFFER_BIT,H.NEAREST):On?H.copyTexSubImage3D(It,_t,Pt,oe,ke+Ti,kt,Jt,Ct,bt):H.copyTexSubImage2D(It,_t,Pt,oe,kt,Jt,Ct,bt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else On?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(It,_t,Pt,oe,ke,Ct,bt,Rt,Se,Je,Ee.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(It,_t,Pt,oe,ke,Ct,bt,Rt,Se,Ee.data):H.texSubImage3D(It,_t,Pt,oe,ke,Ct,bt,Rt,Se,Je,Ee):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_t,Pt,oe,Ct,bt,Se,Je,Ee.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_t,Pt,oe,Ee.width,Ee.height,Se,Ee.data):H.texSubImage2D(H.TEXTURE_2D,_t,Pt,oe,Ct,bt,Se,Je,Ee);vt.pixelStorei(H.UNPACK_ROW_LENGTH,oi),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,kn),vt.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,fa),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(It),vt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){G=0,B=0,W=null,vt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function Fn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(u.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let p=0;p<a[h].length;++p)f.push(a[h][p][d]);let x=Nd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function Nd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Yt(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let p=h.getComponent(d,x);o.setComponent(d+u,x,p)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Ud(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=t*.5,f=Math.log10(1/t),x=Math.pow(10,f),p=d*x;for(let g=0;g<r;g++){let b=i?i.getX(g):g,y="";for(let v=0,w=o.length;v<w;v++){let S=o[v],_=n.getAttribute(S),M=_.itemSize;for(let R=0;R<M;R++)y+=`${Math.trunc(_[u[R]](b)*x+p)},`}y in e?h.push(e[y]):(l.push(b),e[y]=a,h.push(a),a++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,Fd(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(b=>Fd(b,l,c));return m.setIndex(h),m}function kd(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,i=e.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=i.getX(v),r[3*v+1]=i.getY(v),r[3*v+2]=i.getZ(v)}let a=Math.cos(t),o=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let w=9*v,S=r[w+0],_=r[w+1],M=r[w+2],R=r[w+3],A=r[w+4],D=r[w+5],I=r[w+6],L=r[w+7],C=r[w+8],F=I-R,G=L-A,B=C-D,W=S-R,U=_-A,k=M-D,V=G*k-B*U,nt=B*W-F*k,at=F*U-G*W,j=1/(Math.sqrt(V*V+nt*nt+at*at)||1);c[3*v+0]=V*j,c[3*v+1]=nt*j,c[3*v+2]=at*j}let h=new Int32Array(s),u=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let f=d-1,x=new Int32Array(d),p=0;for(let v=0;v<s;v++){let w=3*v,S=Math.trunc(r[w+0]*o),_=Math.trunc(r[w+1]*o),M=Math.trunc(r[w+2]*o),R=(Math.imul(S,73856093)^Math.imul(_,19349663)^Math.imul(M,83492791))&f;for(;;){let A=x[R];if(A===0){let I=3*p;u[I+0]=S,u[I+1]=_,u[I+2]=M,x[R]=p+1,h[v]=p++;break}let D=3*(A-1);if(u[D+0]===S&&u[D+1]===_&&u[D+2]===M){h[v]=A-1;break}R=R+1&f}}let m=new Int32Array(p+1);for(let v=0;v<s;v++)m[h[v]+1]++;for(let v=0;v<p;v++)m[v+1]+=m[v];let g=new Int32Array(s),b=m.slice(0,p);for(let v=0;v<l;v++){let w=3*v;g[b[h[w+0]]++]=v,g[b[h[w+1]]++]=v,g[b[h[w+2]]++]=v}let y=new Float32Array(s*3);for(let v=0;v<l;v++){let w=3*v,S=c[w+0],_=c[w+1],M=c[w+2];for(let R=0;R<3;R++){let A=w+R,D=h[A],I=0,L=0,C=0;for(let G=m[D],B=m[D+1];G<B;G++){let W=3*g[G],U=c[W+0],k=c[W+1],V=c[W+2];S*U+_*k+M*V>a&&(I+=U,L+=k,C+=V)}let F=1/(Math.sqrt(I*I+L*L+C*C)||1);y[3*A+0]=I*F,y[3*A+1]=L*F,y[3*A+2]=C*F}}return e.setAttribute("normal",new Yt(y,3,!1)),e}function Fd(n,t,e=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&e.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var Ys=n=>new Ft(n),Ui=(n,t,e)=>Ys(n).lerp(Ys(t),e),ih={value:new ot(1/960,1/540)},Od=(n,t)=>{n.uniforms.uPx=ih,n.vertexShader=`uniform vec2 uPx;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position.xy += normalize(normalMatrix * normal).xy * uPx * `+(2*t).toFixed(2)+" * gl_Position.w;")};function pl(n,t=.0016,e=1183243,i=0){let s=new Ae({color:e,side:Ce});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * `+t.toFixed(4)+";"),i&&Od(r,i)},i&&(s.customProgramCacheKey=()=>"ol"+t+"_"+i),new Mt(n,s)}function Bd(n,t,e,i,s=22){let r=[],a=[];for(let o=0;o<=s;o++){let l=o/s,c=t/2-l*t;if(n==="dao"){let u=e*(1+.28*Math.min(1,l/.82)),d=i*(1-.45*l),f=-.05*t*l*l,x=l<.82?0:Math.pow((l-.82)/(1-.82),1.35),p=-u*.5+f,m=u*.5+f-x*u*.96,g=p+(m-p)*.62,b=d*(1-x*.85);r.push([[0,m,c],[b*.5,g,c],[b*.5,p,c],[-b*.5,p,c],[-b*.5,g,c]]),a.push([1,.35,.1,.1,.35])}else{let u=l<.9?0:(l-.9)/.09999999999999998,d=e*(1-.2*Math.min(l,.9))*(1-u),f=i*(1-.35*l)*(1-u*.9);r.push([[0,d*.5,c],[f*.5,0,c],[0,-d*.5,c],[-f*.5,0,c]]),a.push([1,0,1,0])}}return{R:r,Cc:a,N:s}}function eh(n,t,e,i,s=1){let r=[],a=[],o=[],l=n[0].length,c=n.length;n.forEach((u,d)=>u.forEach((f,x)=>{r.push(...f),a.push(t[d][x])}));for(let u=0;u<c-1;u++)for(let d=0;d<l;d++){let f=u*l+d,x=u*l+(d+1)%l,p=f+l,m=x+l;o.push(f,x,p,x,m,p)}if(i){let u=r.length/3;r.push(...i),a.push(s);for(let d=0;d<l;d++)o.push((c-1)*l+d,(c-1)*l+(d+1)%l,u)}if(e){let u=r.length/3;r.push(...e),a.push(s);for(let d=0;d<l;d++)o.push((d+1)%l,d,u)}let h=new ve;return h.setAttribute("position",new $t(r,3)),h.setAttribute("edge",new $t(a,1)),h.setIndex(o),h.computeVertexNormals(),h}var ml=n=>{let t=0,e=0,i=0;return n.forEach(s=>{t+=s[0],e+=s[1],i+=s[2]}),[t/n.length,e/n.length,i/n.length]};function Cb(n,t,e,i){let{R:s,Cc:r,N:a}=Bd(n,t,e,i),o=ml(s[a]);return eh(s,r,null,[o[0],o[1],-t/2-.004])}function Pb(n,t,e,i,s){let{R:r,Cc:a,N:o}=Bd(n,t,e,i),l=Math.max(2,Math.min(o-3,Math.round(s*o))),c=[.011,-.004,.007,-.009,.004],h=r[l].map((w,S)=>[w[0],w[1],w[2]-c[S%c.length]]),u=r[l].map((w,S)=>[w[0],w[1],w[2]-c[S%c.length]+.0015]),d=r.slice(0,l).concat([h]),f=a.slice(0,l+1),x=eh(d,f,null,ml(h).map((w,S)=>S===2?w+.003:w),.5),p=t/2-r[l][0][2];x.translate(0,0,p/2-t/2);let m=[u].concat(r.slice(l+1)),g=a.slice(l),b=ml(r[o]),y=eh(m,g,ml(u).map((w,S)=>S===2?w-.003:w),[b[0],b[1],-t/2-.004],.5),v=(r[l][0][2]+-t/2)/2;return y.translate(0,0,-v),{keep:x,Lk:p,frag:y,fragZ:v}}function Ib(n,t){let e=new Ds;e.moveTo(-n,-.01),e.quadraticCurveTo(-n*.55,.004,0,.012),e.quadraticCurveTo(n*.55,.004,n,-.01),e.quadraticCurveTo(n*.98,-.019,n*.82,-.014),e.quadraticCurveTo(n*.4,-.004,0,-.012),e.quadraticCurveTo(-n*.4,-.004,-n*.82,-.014),e.quadraticCurveTo(-n*.98,-.019,-n,-.01);let i=new Dr(e,{depth:t,bevelEnabled:!0,bevelThickness:.002,bevelSize:.0015,bevelSegments:3,curveSegments:26});return i.applyMatrix4(new Lt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),i.translate(-t/2,0,0),kd(i,.7)}function Lb(n){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=Ys(n),s=(o,l)=>"#"+Ui(n,o,l).getHexString();e.fillStyle="#"+i.getHexString(),e.fillRect(0,0,512,512);for(let o=0;o<260;o++)e.globalAlpha=.1,e.fillStyle=o%2?s(0,.5):s(16777215,.3),e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,3+Math.random()*12,1+Math.random()*3,Math.random()*3,0,7),e.fill();e.globalAlpha=1,e.lineCap=e.lineJoin="round";let r=(o,l)=>{e.beginPath();for(let c=0;c<=60;c++){let h=c/60*2-1,u=.3-.62*h*h*.55*l+o;e.lineTo(256+h*236,256+u*100)}e.stroke()};for(let[o,l,c]of[[s(0,.62),7,0],[s(16773312,.55),2.5,-4]]){e.strokeStyle=o,e.lineWidth=l,e.save(),e.translate(0,c),r(0,1),r(-.62,.55);for(let h of[-1,1])for(let u of[0,1,2]){let d=256+h*(62+u*58),f=250-u*u*5.5,x=15-u*2.4;e.beginPath();for(let p=0;p<=34;p++){let m=p/34*8.2,g=x*(1-p/44);e.lineTo(d+h*Math.cos(m)*g,f+Math.sin(m)*g*.8)}e.stroke()}e.restore()}let a=new Ye(t);return a.colorSpace=_e,a.wrapS=a.wrapT=Si,a.anisotropy=4,a}function Db(n,t){let e=document.createElement("canvas");e.width=64,e.height=128;let i=e.getContext("2d");i.fillStyle="#"+Ys(n).getHexString(),i.fillRect(0,0,64,128),i.strokeStyle="#"+Ys(t).getHexString(),i.lineWidth=9;for(let r=-128;r<256;r+=22)i.beginPath(),i.moveTo(0,r),i.lineTo(64,r+40),i.stroke(),i.beginPath(),i.moveTo(64,r),i.lineTo(0,r+40),i.stroke();i.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<128;r+=22)i.fillRect(0,r+9,64,2);let s=new Ye(e);return s.colorSpace=_e,s.wrapS=s.wrapT=Si,s.repeat.set(2,2.2),s}function zd(n={}){if(n.kind==="branch")return Nb(n);let t=n.kind||"jian",e=n.len||.46,i=n.w||(t==="dao"?.036:.026),s=e+.045,r=new Me,a=n.blade||14673646,o=n.guard||9071150,l=!!n.plain,c=l?9276036:15253616,h=l?9410208:16771248,u=n.grip||3806482,d=Cb(t,s,i,t==="dao"?.0085:.0065),f=Ui(a,2764856,n.ink?.2:.55),x=Ui(a,16777215,n.ink?.25:.6),p=new Fe({color:16777215,flatShading:!0,shininess:95,specular:n.ink?8417440:15266047,emissive:Ui(a,0,.82)}),m={value:-9};p.onBeforeCompile=I=>{I.uniforms.uBr=m,Od(I,.8),I.uniforms.uDark={value:f},I.uniforms.uLight={value:x},I.vertexShader=`attribute float edge; varying float vEdge; varying vec3 vBl;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEdge = edge; vBl = position;`),I.fragmentShader=`uniform vec3 uDark; uniform vec3 uLight; uniform float uBr; varying float vEdge; varying vec3 vBl;
      float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
      `+I.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );",`float aw = fwidth(vEdge) + fwidth(vBl.z) * 30.0, fine = 1.0 - smoothstep(.1, .34, aw);   // \uBA40\uC5B4\uC11C \uBB34\uB2AC\uAC00 \uD654\uC18C\uBCF4\uB2E4 \uC798\uC544\uC9C0\uBA74 \uC9C0\uC6B4\uB2E4(\uD1B1\uB2C8\uCC98\uB7FC \uC77C\uB801\uC600\uB2E4)
      float hz = vBl.z * 1000.0, wv = fine * (sin(hz * .085) * .05 + sin(hz * .19 + 1.3) * .03 + (bn(vec2(hz * .12, 3.0)) - .5) * .12);
      vec3 bc = mix(uDark, uLight, .16 + .3 * vEdge); bc *= mix(1.0, .9 + .2 * bn(vec2(hz * .05 + vEdge * 2.0, vEdge * 26.0 + bn(vec2(hz * .03, 7.0)) * 6.0)), fine);
      bc = mix(bc, uLight, smoothstep(.62, .72, vEdge + wv) * .62); bc += uLight * .22 * fine * smoothstep(.05, .0, abs(vEdge + wv - .66)); bc = mix(bc, vec3(1.0), smoothstep(.95, 1.0, vEdge) * .55);
      bc *= 1.0 - .5 * smoothstep(.05, .02, abs(vEdge - .16)) * smoothstep(${(-s*.28).toFixed(4)}, ${(-s*.2).toFixed(4)}, vBl.z); bc += uLight * .4 * fine * smoothstep(.05, .0, vEdge); if (uBr > -8.0) { bc *= .74; bc += uLight * .55 * smoothstep(.07, .0, vEdge) + uLight * .5 * smoothstep(.8, .97, vEdge); bc = mix(bc, vec3(1.0), smoothstep(.02, .004, vBl.z - uBr + (bn(vec2(vEdge * 9.0, 1.0)) - .5) * .012) * .85); } vec4 diffuseColor = vec4( bc, opacity );`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight / max(1.0, max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)) / 1.02);
#include <opaque_fragment>`)};let g=new Mt(d,p);g.position.z=-(.052+s/2);let b=pl(d,9e-4,1183243,1.85);b.position.copy(g.position),r.add(g,b);let y;if(t==="dao"){let I=new ni(.03,.03,.008,28);I.rotateX(Math.PI/2),I.scale(.78,1,1),y=new Mt(I,new Fe({color:o,shininess:60,specular:8939093}));let L=new Mt(new cn(.03,.0025,6,28),new Fe({color:Ui(o,14200928,.6),shininess:80}));L.scale.set(.78,1,1),y.add(L),r.add(pl(I,.0012).translateZ(-.05))}else{let I=Math.max(.034,i*1.6),L=Ib(I,.016),C=Lb(o);C.repeat.set(.5/I,.5/I),C.offset.set(.5,.5),y=new Mt(L,new Fe({map:C,shininess:46,specular:l?6053992:Ui(o,16769184,.5)}));let F=new Fe({color:Ui(o,c,.45),shininess:l?40:80,specular:h}),G=new Fe({color:n.gem||4161414,shininess:120,specular:16777215,emissive:Ui(n.gem||4161414,0,.6)});for(let B of[-1,1]){let W=new Mt(new cn(.0068,.0013,8,22),F);W.rotation.y=Math.PI/2,W.position.set(B*.0098,0,0);let U=new Mt(new ci(.0054,14,10),G);U.scale.set(.45,1,1),U.position.set(B*.0098,0,0),y.add(W,U);let k=new Mt(new cn(.0042,.0021,8,16),F);k.rotation.y=Math.PI/2,k.position.set(0,B*I*.97,-.0125),k.scale.set(1,1,2.6),y.add(k)}r.add(pl(L,.0012).translateZ(-.05))}y.position.z=-.05,r.add(y);let v=.105,w=new ni(.0098,.0108,v,14,1);w.rotateX(Math.PI/2),w.scale(.82,1,1);let S=new Mt(w,new Fe({map:Db(u,Ui(u,0,.45)),shininess:12}));r.add(S);let _=new Fe({color:Ui(o,l?c:14200928,.4),shininess:l?40:80,specular:h});for(let I of[-.043,.048]){let L=new Mt(new ni(.0118,.0118,.008,14),_);L.rotation.x=Math.PI/2,L.scale.set(.82,1,1),L.position.z=I,r.add(L)}let M;if(t==="dao")M=new Mt(new cn(.014,.0035,8,20),_),M.rotation.y=Math.PI/2,M.position.z=.068;else{let I=[[0,0],[.011,.001],[.0135,.007],[.012,.013],[.006,.018],[0,.019]].map(C=>new ot(C[0],C[1])),L=new Fr(I,16);L.rotateX(Math.PI/2),L.scale(.85,1,1),M=new Mt(L,_),M.position.z=.052}r.add(M);let R=new Ne;R.position.z=t==="dao"?.082:.072,r.add(R);let A=t==="dao"?.0085:.0065;return{group:r,blade:g,len:e,L:s,anchor:R,snap:I=>{let L=Pb(t,s,i,A,I);g.geometry.dispose(),g.geometry=L.keep,b.geometry=L.keep;let C=g.position.z;return g.position.z=b.position.z=-(.052+L.Lk/2),m.value=-L.Lk/2,{frag:L.frag,fragZ:L.fragZ,oldZ:C,Lk:L.Lk,mat:p}},tassel:n.tassel===void 0?t==="jian"?11019804:null:n.tassel}}function Nb(n){let t=n.len||.5,e=t+.045,i=new Me,s=new Fe({color:n.bark||3877410,shininess:6,flatShading:!0}),r=[];for(let b=0;b<=8;b++){let y=b/8;r.push(new P(Math.sin(y*5.1)*.012*y,Math.sin(y*3.3+1)*.016*y,.07-y*(e+.12)))}let a=new jn(r),o=(b,y,v,w=28)=>{let S=new Ur(b,w,1,6,!1),_=S.attributes.position,M=new P;for(let R=0;R<_.count;R++){let A=Math.floor(R/7)/w,D=b.getPointAt(Math.min(1,A));M.fromBufferAttribute(_,R).sub(D).multiplyScalar(y+(v-y)*A).add(D),_.setXYZ(R,M.x,M.y,M.z)}return S.computeVertexNormals(),S},l=o(a,.013,.0035);i.add(new Mt(l,s),pl(l,.0012));let c=new Fe({color:n.petal||16239060,shininess:4,side:ue,emissive:3806752}),h=new Fe({color:16774133,shininess:4,side:ue,emissive:2759196}),u=new Ae({color:15911244}),d=new An(.0095,14);d.translate(0,.0102,0);{let b=d.attributes.position,y=new Float32Array(b.count*3);for(let v=0;v<b.count;v++){let w=b.getX(v),S=b.getY(v),_=S/.0197,M=w/.0095;S-=.0022*Math.max(0,_-.72)/.28*(1-Math.min(1,Math.abs(M)*2.4)),b.setXYZ(v,w*(.72+.5*Math.sin(Math.min(1,_)*2.4)),S,.0062*_*_+.0045*M*M-8e-4);let R=.62+.42*Math.min(1,_*1.25);y[v*3]=Math.min(1,R+.16),y[v*3+1]=R,y[v*3+2]=R+.04}d.setAttribute("color",new Yt(y,3)),d.computeVertexNormals()}c.vertexColors=h.vertexColors=!0;let f=(b,y,v,w)=>{let S=new Me;for(let M=0;M<5;M++){let R=new Mt(d,v);R.rotation.z=M*Math.PI*.4,S.add(R)}let _=new Mt(new ci(.0028,6,4),u);_.position.z=.002,S.add(_),S.position.copy(b),S.scale.setScalar(y),S.lookAt(b.clone().add(w)),i.add(S)},x=new ci(.0055,8,6);x.setAttribute("color",new Yt(new Float32Array(x.attributes.position.count*3).fill(.86),3));let p=(b,y)=>{let v=new Mt(x,y);v.scale.set(1,1,1.3),v.position.copy(b),i.add(v)};for(let[b,y,v,w]of[[.42,1,.6,.11],[.68,-.8,.9,.09]]){let S=a.getPointAt(b),_=new jn([S,S.clone().add(new P(y*w*.4,v*w*.5,-w*.5)),S.clone().add(new P(y*w*.7,v*w,-w))]),M=o(_,.005,.0016,10);i.add(new Mt(M,s)),!n.bare&&(f(_.getPointAt(1),1.05,c,new P(y,v,.2)),p(_.getPointAt(.55),c))}if(!n.bare)for(let[b,y,v,w]of[[.24,1,[.9,-.3],h],[.38,.85,[-.6,-.7],c],[.55,1.05,[-.7,.6],c],[.66,.8,[.8,-.5],h],[.8,.95,[.6,.8],h],[.93,.8,[-.4,.9],c]]){let S=a.getPointAt(b);f(S.clone().add(new P(v[0]*.011,v[1]*.011,0)),y,w,new P(v[0],v[1],.3))}n.bare||p(a.getPointAt(.18).add(new P(.006,.004,0)),c),n.bare||p(a.getPointAt(.99),c);let m=new Ne;m.position.z=-(.052+e/2),i.add(m);let g=new Ne;return g.position.z=.072,i.add(g),{group:i,blade:m,len:t,L:e,anchor:g,tassel:null,snap:null}}var gl=class{constructor(t,e,i,s=1){this.root=t,this.anchor=e,this.n=8,this.seg=.0135*s,this.p=[],this.q=[],this.init=!1,this.g=new Me,t.add(this.g);let r=new Fe({color:Ui(i,0,.25),shininess:20});this.links=[];let a=new ni(.0019,.0019,1,6);for(let m=0;m<this.n;m++){let g=new Mt(a,r);this.g.add(g),this.links.push(g)}let o=new Mt(new ci(.0055,8,6),new Fe({color:14200928,shininess:70}));this.end=new Me,this.end.add(o);let l=new Mt(new ni(.0052,.0066,.008,12),new Fe({color:13148240,shininess:70}));l.position.y=-.0085,this.end.add(l);let c=[],h=[],u=[],d=[],f=m=>{let g=Math.sin(m*91.7)*4375.5;return g-Math.floor(g)},x=Ys(i);for(let m=0;m<22;m++){let g=m*2.4,b=.0045*Math.sqrt((m+.5)/22),y=.45+f(m)*.75,v=.046+f(m+40)*.016,w=Math.cos(g),S=Math.sin(g),_=x.clone().multiplyScalar(.62+f(m+9)*.6),M=c.length/3;for(let R=0;R<=5;R++){let A=R/5,D=b*(1+1.5*y*A*(1.5-A*.6)),I=.0011*(1-A*.55);for(let L=0;L<3;L++){let C=g+L*2.094;c.push(w*D+Math.cos(C)*I,-.011-v*A,S*D+Math.sin(C)*I),h.push(Math.cos(C),.15,Math.sin(C)),u.push(_.r,_.g,_.b)}if(R)for(let L=0;L<3;L++){let C=M+(R-1)*3+L,F=M+(R-1)*3+(L+1)%3;d.push(C,F,C+3,F,F+3,C+3)}}}let p=new ve;p.setAttribute("position",new $t(c,3)),p.setAttribute("normal",new $t(h,3)),p.setAttribute("color",new $t(u,3)),p.setIndex(d),this.end.add(new Mt(p,new Fe({vertexColors:!0,side:ue,shininess:14}))),this.g.add(this.end),this.tmp=new P,this.up=new P(0,1,0),this.inv=new Lt}update(t,e){if(this.g.visible=e,!e){this.init=!1;return}let i=this.anchor.getWorldPosition(this.tmp).clone();if(!this.init){for(let o=0;o<=this.n;o++)this.p[o]=i.clone().add(new P(0,-this.seg*o,0)),this.q[o]=this.p[o].clone();this.init=!0}if(this.p[0].copy(i),this.q[0].copy(i),t>0){let o=Math.min(t,.03333333333333333);for(let l=1;l<=this.n;l++){let c=this.p[l],h=c.clone().sub(this.q[l]).multiplyScalar(.9);this.q[l].copy(c),c.add(h),c.y-=9.8*o*o}}for(let o=0;o<3;o++)for(let l=1;l<=this.n;l++){let c=this.p[l-1],h=this.p[l],u=h.clone().sub(c),d=u.length()||1e-6;h.copy(c).addScaledVector(u,this.seg/d)}this.root.updateMatrixWorld(),this.inv.copy(this.root.matrixWorld).invert();let s=this.p.map(o=>o.clone().applyMatrix4(this.inv));for(let o=0;o<this.n;o++){let l=s[o],c=s[o+1],h=this.links[o],u=c.clone().sub(l),d=u.length();h.position.copy(l).add(c).multiplyScalar(.5),h.scale.set(1,d,1),h.quaternion.setFromUnitVectors(this.up,u.normalize())}let r=s[this.n],a=r.clone().sub(s[this.n-1]).normalize();this.end.position.copy(r),this.end.quaternion.setFromUnitVectors(this.up.clone().negate(),a)}},xl=class{constructor(t,e,i){this.head=t,this.inv0=e,this.o=i,this.g=new Me,this.S=9,this.acc=0,this.t=0,this.items=[];let s=h=>{let u=Math.sin(h*57.3+1.7)*9137.3;return u-Math.floor(u)},r=new Fe({color:i.color,specular:5595262,shininess:14,emissive:723986,side:ue}),a=new Fe({color:i.cord,specular:8007720,shininess:18,side:ue}),o=(h,u,d,f,x,p)=>{let m=this.S,g=new Float32Array((m+1)*4*3),b=[];for(let w=0;w<m;w++)for(let S=0;S<4;S++){let _=w*4+S,M=w*4+(S+1)%4;b.push(_,M,_+4,M,M+4,_+4)}let y=new ve;y.setAttribute("position",new Yt(g,3)),y.setAttribute("normal",new Yt(new Float32Array(g.length),3)),y.setIndex(b);let v=new Mt(y,f);v.frustumCulled=!1,v.castShadow=!0,this.g.add(v),this.items.push({off:new P(...h),seg:u/m,w:d,flat:x,dir:p,m:v,silk:f===a,p:null,q:null,ph:s(this.items.length)*6.28})};for(let h=0;h<i.n;h++){let u=(h/(i.n-1)-.5)*2,d=h*2.4,f=Math.sqrt((h+.5)/i.n)*.013;o([i.at[0]+Math.cos(d)*f,i.at[1]-.006+Math.sin(d)*f*.8,i.at[2]-.008],i.len*(.62+s(h)*.5),i.w*(.7+s(h+5)*.6),r,.5,[Math.cos(d)*.16,.02+Math.sin(d)*.12,-1])}for(let h of[-1,1])o([i.at[0]+h*.009,i.at[1]-.001,i.at[2]-.022],i.len*(h>0?.78:.6),.0055,a,.12,[h*.5,.3,-1]);let l=new Mt(new cn(.0245,.0042,8,26),a);l.position.set(i.at[0],i.at[1]+.003,i.at[2]+.012),l.rotation.x=Math.PI/2-.55,l.scale.set(1.08,1,1.4);let c=new Me;c.matrixAutoUpdate=!1,c.matrix.copy(e),c.add(l),t.add(c)}update(t,e){let i=P,s=(this.M||(this.M=new Lt)).multiplyMatrices(this.head.matrixWorld,this.inv0),r=(p,m)=>m?p.transformDirection(s):p.applyMatrix4(s),a=1/120;t>0&&(this.acc=Math.min(.05,this.acc+t));let o=Math.floor(this.acc/a);this.acc-=o*a;let l=r(new i(0,0,-1),!0).setY(0).normalize(),c=r(new i(this.o.at[0],.905,-.012)),h=r(new i(this.o.at[0],.78,-.02)),u=s.getMaxScaleOnAxis(),d=this.S,f=this.g.parent,x=(this.I||(this.I=new Lt)).copy(f.matrixWorld).invert();if(o&&this.items[0].p){let p=this.items.filter(m=>!m.silk&&m.p);for(let m=2;m<=d;m++){let g=new i;for(let b of p)g.add(b.p[m]);g.divideScalar(p.length);for(let b of p)b.p[m].lerp(g,Math.min(.5,o*.05)*(1-.55*m/d))}}for(let p of this.items){let m=r(p.off.clone()),g=r(new i(...p.dir).normalize(),!0),b=p.seg*u;if(!p.p||p.p[0].distanceTo(m)>.5){p.p=[],p.q=[];for(let C=0;C<=d;C++){let F=m.clone().addScaledVector(l,b*Math.min(C,2.6)).add(new i(0,-b*Math.max(0,C-2.2),0));p.p.push(F),p.q.push(F.clone())}}let y=p.p,v=p.q,w=()=>{y[0].copy(m),y[1].copy(m).addScaledVector(g,b);for(let C=2;C<=d;C++){let F=y[C-1],G=y[C],B=G.x-F.x,W=G.y-F.y,U=G.z-F.z,k=Math.hypot(B,W,U)||1e-6,V=(k-b)/k,nt=C===2?0:.5,at=1-nt;F.x+=B*V*nt,F.y+=W*V*nt,F.z+=U*V*nt,G.x-=B*V*at,G.y-=W*V*at,G.z-=U*V*at}for(let C=2;C<=d;C++){let F=y[C],G=m.y+(.012-.01*C)*u;F.y>G&&(F.y+=(G-F.y)*.35);for(let[B,W,U]of[[c,.083,1],[h,.088,.35]]){let k=F.x-B.x,V=(F.y-B.y)*U,nt=F.z-B.z,at=k*l.x+nt*l.z,j=k*k+nt*nt-at*at+V*V,rt=W*u;if(j<rt*rt){let At=Math.sqrt(rt*rt-j);at<At&&(F.x+=l.x*(At-at),F.z+=l.z*(At-at))}}}};{let C=m.clone().sub(p.r0||m).multiplyScalar(.72);for(let F=2;F<=d;F++)y[F].add(C),v[F].add(C);p.r0=m.clone()}for(let C=0;C<o;C++){this.t+=a/this.items.length;for(let F=2;F<=d;F++){let G=y[F],B=(G.x-v[F].x)*.955,W=(G.y-v[F].y)*.955,U=(G.z-v[F].z)*.955;v[F].copy(G);let k=F/d,V=Math.sin(this.t*5.2+p.ph+F*.7)*.9*k;G.x+=B+(e*2.2+V)*a*a,G.y+=Math.min(W,.012)-9.4*a*a,G.z+=U+V*.5*a*a}for(let F=0;F<5;F++)w()}w();let S=y.map(C=>C.clone().applyMatrix4(x)),_=p.m.geometry.attributes.position,M=p.m.geometry.attributes.normal,R=new i(1,0,0).transformDirection(s).transformDirection(x),A=1/(f.scale.x||1),D=new i,I=new i,L=new i;for(let C=0;C<=d;C++){I.copy(S[Math.min(d,C+1)]).sub(S[Math.max(0,C-1)]).normalize(),L.copy(R).addScaledVector(I,-R.dot(I)).normalize(),D.crossVectors(L,I).normalize();let F=C/d,G=p.w*u*A*(p.flat<.2?1-.25*F:Math.min(1,.55+F*2.2)*Math.pow(1-F,.62)+.02),B=G*p.flat;for(let W=0;W<4;W++){let U=W<2?W?1:0:W===2?-1:0,k=W===0?1:W===2||W===1?0:-1,V=C*4+W;_.setXYZ(V,S[C].x+L.x*U*G+D.x*k*B,S[C].y+L.y*U*G+D.y*k*B,S[C].z+L.z*U*G+D.z*k*B);let nt=L.x*U*.7+D.x*k,at=L.y*U*.7+D.y*k,j=L.z*U*.7+D.z*k;M.setXYZ(V,nt,at,j)}}_.needsUpdate=M.needsUpdate=!0}}};var rs=n=>typeof n=="string"?Uint8Array.from(atob(n),t=>t.charCodeAt(0)):n,Ji=(n,t)=>{let e=rs(t);return new n(e.buffer,e.byteOffset,e.byteLength/n.BYTES_PER_ELEMENT)},Js=4;function Hd(n,t,e,i,s,r,a){let o=h=>{if(i===1)h=(h%(t-1)+(t-1))%(t-1);else for(;h<0||h>=t;)h=h<0?-h:2*(t-1)-h;return h},l=new Float32Array(n.length),c=new Float32Array(t);for(let h=0;h<t;h++){let u=o(h-1)*e,d=o(h+1)*e,f=0;for(let x=0;x<e;x++)f+=(n[d+x]-n[u+x])**2;c[h]=Math.sqrt(f)/2}for(let h=0;h<t;h++){let u=Math.min(1,c[h]/s),d=a+(r-a)*u,f=Math.ceil(d*2.5),x=0;for(let p=0;p<e;p++)l[h*e+p]=0;for(let p=-f;p<=f;p++){let m=Math.exp(-.5*(p/d)**2),g=o(h+p)*e;x+=m;for(let b=0;b<e;b++)l[h*e+b]+=n[g+b]*m}for(let p=0;p<e;p++)l[h*e+p]/=x}if(i===1)for(let h=0;h<e;h++)l[(t-1)*e+h]=l[h];return l}function Gd(n,t,e,i){let s=(t-1)*Js+1,r=new Float32Array(s*e),a=o=>i===1?(o%(t-1)+(t-1))%(t-1):Math.max(0,Math.min(t-1,o));for(let o=0;o<t-1;o++)for(let l=0;l<Js;l++){let c=l/Js,h=c*c,u=h*c,d=a(o-1)*e,f=o*e,x=a(o+1)*e,p=a(o+2)*e,m=(o*Js+l)*e;for(let g=0;g<e;g++)r[m+g]=.5*(2*n[f+g]+(-n[d+g]+n[x+g])*c+(2*n[d+g]-5*n[f+g]+4*n[x+g]-n[p+g])*h+(-n[d+g]+3*n[f+g]-3*n[x+g]+n[p+g])*u)}for(let o=0;o<e;o++)r[(s-1)*e+o]=n[(t-1)*e+o];return r}function Vd(n){for(let t=0;t<n.length;t+=4){let e=Math.hypot(n[t],n[t+1],n[t+2],n[t+3])||1;n[t]/=e,n[t+1]/=e,n[t+2]/=e,n[t+3]/=e}return n}function Kd(n,t){let e={},i=typeof window<"u"&&window.__rawClips;for(let s in n){let r=n[s],a=[],o=r.frames,l=r.loop||0,c=i?o:(o-1)*Js+1,h=new Float32Array(c);for(let u=0;u<c;u++)h[u]=u/(i?r.fps:r.fps*Js);for(let u in r.rot){let d=Ji(Int16Array,r.rot[u]),f=new Float32Array(d.length);for(let x=0;x<d.length;x++)f[x]=d[x]/32767;for(let x=4;x<f.length;x+=4)if(f[x]*f[x-4]+f[x+1]*f[x-3]+f[x+2]*f[x-2]+f[x+3]*f[x-1]<0)for(let p=0;p<4;p++)f[x+p]=-f[x+p];i||(f=Vd(Gd(Vd(Hd(f,o,4,l,.035,.55,1.6)),o,4,l))),a.push(new Cn(u+".quaternion",h,f))}if(r.tr&&r.tr.Root){let u=Ji(Float32Array,r.tr.Root),d=new Float32Array(u.length);for(let f=0;f<u.length;f+=3)d[f]=u[f]-t[0],d[f+1]=u[f+1]-t[1],d[f+2]=u[f+2]-t[2];i||(d=Gd(Hd(d,o,3,l,.02,.6,1.4),o,3,l)),a.push(new Jn("RootDelta.position",h,d))}e[s]=new Zn(s,(o-1)/r.fps,a),e[s].meta={loop:l,hit:r.hit||[],reach:r.reach||0,pos:r.pos||[],rm:r.rm||null,fps:r.fps}}return e}var Wd=.0102,rh=1;function qd(n,t,e,i,s=1){let r=n.names.indexOf(i);if(r<0||!n.ibm)return null;let a=new Lt().fromArray(n.ibm,r*16),o=a.clone().invert(),l=rs(n.jo),c=rs(n.we),h=new qt().setFromMatrix4(a),u=new P,d=[],f=[],x=new P;for(let it=0;it<n.n;it++){let st=0;for(let St=0;St<4;St++)l[it*4+St]===r&&(st+=c[it*4+St]);st<128||(u.set(t[it*3],t[it*3+1],t[it*3+2]).applyMatrix4(a),d.push(it),f.push(u.clone()),x.add(u))}if(d.length<30)return null;let p=x.clone().divideScalar(d.length).normalize(),m=new P(0,1,0).applyMatrix3(h),g=m.addScaledVector(p,-m.dot(p)).normalize(),b=new P(0,0,1).applyMatrix3(h),y=new P().crossVectors(p,g).normalize();y.dot(b)<0&&y.negate();let v=0,w=f.map(it=>{let st=it.dot(p);return st>v&&(v=st),st}),S=.47*v,_=.68*v,M=.85*v,R=.012*v/.12,A=f.filter((it,st)=>w[st]<S).map(it=>it.dot(g)).sort((it,st)=>it-st),D=A.length?A[A.length>>1]:0,I=it=>(it=Math.max(0,Math.min(1,it)),it*it*(3-2*it)),L=f.filter((it,st)=>w[st]>S*.7&&w[st]<S*1.02).map(it=>it.dot(y)).sort((it,st)=>it-st),C=it=>L.length?L[Math.min(L.length-1,Math.floor(L.length*it))]:0,F=(C(.04)+C(.96))/2,G=Math.max(.02,(C(.96)-C(.04))/2),B=new qt().setFromMatrix4(o),W=new P,U=(it,st,St,pe)=>{let Ut=it.dot(p),Bt=I((Ut-(St-R))/(2*R));if(Bt<=0)return;let Zt=pe*Bt,Q=Math.cos(Zt),ut=Math.sin(Zt),ct=Ut-St,wt=it.dot(g)-D;it.addScaledVector(p,ct*Q+wt*ut-ct).addScaledVector(g,-ct*ut+wt*Q-wt);let dt=st.dot(p),Wt=st.dot(g);st.addScaledVector(p,dt*Q+Wt*ut-dt).addScaledVector(g,-dt*ut+Wt*Q-Wt)},k=(.73*v-S)*.5,V=f.filter((it,st)=>w[st]>.6*v&&w[st]<.85*v).map(it=>Math.abs(it.dot(g)-D)).sort((it,st)=>it-st),nt=Math.max(.003,Math.min(.0085,V.length?V[Math.floor(V.length*.7)]:.006)),at=Math.min(k*.95,Wd+nt),j=Wd/Math.cos(rh)*.92+nt,rt=[0];for(let it=1;it<=120;it++){let st=(it-.5)/120*4.6;rt.push(rt[it-1]+Math.hypot(j*Math.cos(st),at*Math.sin(st))*4.6/120)}let At=(it,st)=>{let St=it.dot(y)-F,pe=S-.004+Math.max(-.006,Math.min(.015,St*Math.tan(rh)*.75)),Ut=it.dot(p)-pe;if(Ut<=0)return;let Bt=1;for(;Bt<120&&rt[Bt]<Ut;)Bt++;let Zt=(Bt-1+Math.min(1,(Ut-rt[Bt-1])/(rt[Bt]-rt[Bt-1])))/120*4.6,Q=Math.sin(Zt),ut=Math.cos(Zt),ct=it.dot(g)-D,wt=Q/j,dt=ut/at,Wt=Math.hypot(wt,dt);wt/=Wt,dt/=Wt,it.addScaledVector(p,pe+j*Q+wt*ct-it.dot(p)).addScaledVector(g,D-at+at*ut+dt*ct-(ct+D));let Nt=st.dot(p),te=st.dot(g);st.addScaledVector(p,Nt*dt+te*wt-Nt).addScaledVector(g,te*dt-Nt*wt-te)};return d.forEach((it,st)=>{let St=f[st];W.set(e[it*3],e[it*3+1],e[it*3+2]).applyMatrix3(h).normalize();{let pe=St.dot(p),Ut=I((pe-S*.82)/(S*.5)),Bt=St.dot(y)-F;Ut>0&&Math.abs(Bt)>G&&St.addScaledVector(y,-Math.sign(Bt)*(Math.abs(Bt)-G)*.82*Ut)}s===1?At(St,W):(U(St,W,M,1*s),U(St,W,_,1.35*s),U(St,W,S,1.3*s)),St.applyMatrix4(o),t[it*3]=St.x,t[it*3+1]=St.y,t[it*3+2]=St.z,W.applyMatrix3(B).normalize(),e[it*3]=W.x,e[it*3+1]=W.y,e[it*3+2]=W.z}),{c:p.clone().multiplyScalar(S+k*.25).addScaledVector(g,D-(s===1?at:k*.95)).addScaledVector(y,s===1?F:0),f:p,d:g,t:y,L:v}}var nh=(()=>{let t=new Uint8Array(256),e=(s,r,a)=>{let o=Math.max(0,Math.min(1,(a-s)/(r-s)));return o*o*(3-2*o)};for(let s=0;s<64;s++){let r=s/63,a=255*(.16+.5*e(.46,.56,r)+.34*e(.7,.82,r));t.set([a,a,a,255],s*4)}let i=new Wi(t,64,1,di);return i.minFilter=i.magFilter=Be,i.needsUpdate=!0,i})(),pn={rim:{value:new P(.8,.8,.85)},rimDir:{value:new P(-.5,.5,-.6)},px:ih,line:{value:1.5}},Fb=`{ float hl0 = dot(diffuseColor.rgb, vec3(.3, .59, .11)), hk = uHair * max(smoothstep(.45, .85, vHr.w), smoothstep(.01, .05, vHg)) * smoothstep(.085, .03, hl0);
 if (hk > .003) { float u = atan(vHr.x, -vHr.z + .035) * 13.0 + vHr.x * 60.0 + vHr.y * 5.0, fw = fwidth(u), fine = 1.0 - smoothstep(.06, .28, fw), st = mix(.5, hn(u) * .55 + hn(u * 2.7 + 9.0) * .45, fine);
  float nb = normal.y * .62 + dot(normal, normalize(vViewPosition)) * .22 + (st - .5) * .16, hi = smoothstep(.36, .60, nb) * smoothstep(1.0, .64, nb); vec3 li = .35 + uRim * .75;
  outgoingLight = outgoingLight * mix(1.0, .72 + .7 * st, hk) + hk * li * (vec3(.016, .018, .024) + vec3(.095, .108, .135) * hi * (.3 + 1.0 * st)); } }
 if (uEdge > 0.0) { float ef = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); outgoingLight += uEdge * vec3(.30, .44, .66) * smoothstep(.45, .95, ef + .25 * normal.y) * .42; }
`;function Ub(n,t,e){let i=new Map,s=new Uint32Array(e),r=[];for(let o=0;o<e;o++){let l=n[o*3]*4294967296+n[o*3+1]*65536+n[o*3+2],c=i.get(l);c===void 0&&(c=r.length/3,i.set(l,c),r.push(0,0,0)),s[o]=c;for(let h=0;h<3;h++)r[c*3+h]+=t[o*3+h]}let a=new Float32Array(e*3);for(let o=0;o<e;o++){let l=s[o]*3,c=Math.hypot(r[l],r[l+1],r[l+2])||1;for(let h=0;h<3;h++)a[o*3+h]=r[l+h]/c}return a}function kb(n,t,e,i,s,r){let a=new Map,o=new Uint32Array(s),l=0;for(let d=0;d<s;d++){let f=n[d*3]*4294967296+n[d*3+1]*65536+n[d*3+2],x=a.get(f);x===void 0&&a.set(f,x=l++),o[d]=x}let c=new Float32Array(l*3);for(let d=0;d<s;d++)for(let f=0;f<3;f++)c[o[d]*3+f]=t[d*3+f];let h=new Float32Array(l*3);for(let d=0;d<14;d++){let f=new Float32Array(c.length);for(let x=0;x<i.length;x+=3){let p=o[i[x]]*3,m=o[i[x+1]]*3,g=o[i[x+2]]*3;for(let b=0;b<3;b++){let y=c[p+b]+c[m+b]+c[g+b];f[p+b]+=y,f[m+b]+=y,f[g+b]+=y}}for(let x=0;x<f.length;x+=3){let p=Math.hypot(f[x],f[x+1],f[x+2])||1;f[x]/=p,f[x+1]/=p,f[x+2]/=p}c=f,d===4&&h.set(c)}let u=new Float32Array(s*3);for(let d=0;d<s;d++){let f=o[d]*3,x=r[d],p=[0,0,0];for(let g=0;g<3;g++)p[g]=e[d*3+g]*(.3*(1-x)+.14*x)+h[f+g]*(.7*(1-x)+.46*x)+c[f+g]*.4*x;let m=Math.hypot(p[0],p[1],p[2])||1;for(let g=0;g<3;g++)u[d*3+g]=p[g]/m}return u}var sh=.036,Xd={mj:-.018,bh:-.0115,ng:.019,mask:.006};function Ob(n,t,e,i,s){let r=new Float32Array(e*3),a=i.x-sh,o=i.y+Xd[s],l=40,c=new Float32Array(l*l).fill(-9);if(Xd[s]===void 0)return r;let h=u=>[(n[u*3]-a)/(2*sh),(n[u*3+1]-o)/(2*sh)];for(let u=0;u<e;u++){let[d,f]=h(u);if(r[u*3]=d,r[u*3+1]=f,d<0||f<0||d>=1||f>=1||n[u*3+2]<i.z)continue;let x=(f*l|0)*l+(d*l|0);n[u*3+2]>c[x]&&(c[x]=n[u*3+2])}for(let u=0;u<e;u++){let d=r[u*3],f=r[u*3+1];if(d<0||f<0||d>=1||f>=1||n[u*3+2]<i.z||t[u*3+2]<.05)continue;let x=c[(f*l|0)*l+(d*l|0)],p=x-n[u*3+2];r[u*3+2]=Math.max(0,Math.min(1,(.009-p)/.005))*Math.min(1,t[u*3+2]*4)}return r}var Bb=new ce().setFromAxisAngle(new P(1,0,0),-.16),zb=new ce().setFromAxisAngle(new P(1,0,0),-.12),bl=class{constructor(t,e,i={}){let s=t,r=new ve,a=Ji(Uint16Array,s.pos),o=new Float32Array(s.n*3);for(let U=0;U<s.n;U++)for(let k=0;k<3;k++)o[U*3+k]=s.min[k]+a[U*3+k]/65535*(s.max[k]-s.min[k]);if(s.drop)for(let U=0;U<s.drop.length;U+=2)for(let k=s.drop[U];k<=s.drop[U+1];k++)o[k*3]=0,o[k*3+1]=(s.min[1]+s.max[1])*.7,o[k*3+2]=0;let l=Ji(Int8Array,s.nor),c=new Float32Array(s.n*3);for(let U=0;U<c.length;U++)c[U]=l[U]/127;let h=i.sword&&(i.sword.len||.46)>.05,u=h&&i.fist!==!1?qd(s,o,c,"RightHand"):null;u&&qd(s,o,c,"LeftHand",.42),r.setAttribute("position",new Yt(o,3)),r.setAttribute("normal",new Yt(c,3)),r.setAttribute("uv",new Yt(Ji(Uint16Array,s.uv),2,!0)),r.setAttribute("skinIndex",new Yt(new Uint16Array(rs(s.jo)),4)),r.setAttribute("skinWeight",new Yt(Ji(Uint8Array,s.we),4,!0)),r.setIndex(new Yt(s.idx32?Ji(Uint32Array,s.idx):Ji(Uint16Array,s.idx),1));let d=s.names.map(U=>{let k=new Ps;return k.name=U,k});s.names.forEach((U,k)=>{let V=s.rest[k],nt=d[k];nt.position.set(V[0],V[1],V[2]),nt.quaternion.set(V[3],V[4],V[5],V[6]),nt.scale.set(V[7],V[8],V[9]),s.parent[k]>=0&&d[s.parent[k]].add(nt)});let f=s.ibm?s.names.map((U,k)=>new Lt().fromArray(s.ibm,k*16)):void 0;this.skeleton=new Is(d,f),this.root=new Me,this.lean=new Me,this.root.add(this.lean),this.rootDelta=new Me,this.rootDelta.name="RootDelta",this.lean.add(this.rootDelta),d.filter((U,k)=>s.parent[k]<0).forEach(U=>this.rootDelta.add(U));let p=i.ink;this.mat=new Fs(p?{color:1512207,gradientMap:nh}:{map:e,gradientMap:nh,side:Xi}),!p&&e&&(e.colorSpace=_e,e.flipY=!1);let m=this.drag={value:new P},g=i.hem===void 0?.12:i.hem,b=this.hangU={a:{value:new P},l:{value:new P},r:{value:new P}},y=new Float32Array(s.n*3);if(s.cloth){let U=rs(s.cloth);for(let k=0;k<s.n;k++)y[k*3]=U[k*3]/255,y[k*3+1]=U[k*3+1]/510,y[k*3+2]=U[k*3+2]/510}else for(let U=0;U<s.n;U++){let k=o[U*3],V=o[U*3+1],nt=o[U*3+2],at=(j,rt,At)=>{let it=Math.max(0,Math.min(1,(At-j)/(rt-j)));return it*it*(3-2*it)};y[U*3]=at(.52,g+.02,V)*at(g-.05,g+.01,V)*at(.05,.13,Math.hypot(k,nt))}let v=Ub(a,c,s.n),w=r.index.array,S=new Float32Array(s.n),_=new Float32Array(s.n);{let U=s.names.indexOf("Head"),k=rs(s.jo),V=rs(s.we),nt=new P;s.ibm&&nt.setFromMatrixPosition(new Lt().fromArray(s.ibm,U*16).invert()),this.headP=nt;for(let at=0;at<s.n;at++){let j=0;for(let rt=0;rt<4;rt++)k[at*4+rt]===U&&(j+=V[at*4+rt]);_[at]=j/255,S[at]=j>128&&c[at*3+2]>.1&&o[at*3+2]>nt.z?1:0}r.setAttribute("aFace",new Yt(i.face?Ob(o,c,s.n,nt,i.faceKey):new Float32Array(s.n*3),3))}r.setAttribute("aHd",new Yt(_,1)),r.setAttribute("aCloth",new Yt(y,3)),r.setAttribute("aSN",new Yt(v,3)),c.set(kb(a,v,c,w,s.n,S)),this.ex={value:new he(0,0,0,.3)},this.exT={n:-1,w:0,t:0},this.blink=1+Math.random()*3,i.face&&(i.face.colorSpace=_e,i.face.flipY=!0,i.face.anisotropy=4,i.face.needsUpdate=!0),this.clothBones=s.clothBones||[null,null],this.edge={value:i.edge||0},this.flash={value:new he(1,1,1,0)};let M=(U,k=0)=>{U.uniforms.uDrag=m,U.uniforms.uHa=b.a,U.uniforms.uSL=b.l,U.uniforms.uSR=b.r,U.vertexShader=`attribute vec3 aCloth;
uniform vec3 uDrag, uHa, uSL, uSR;
`+U.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed += uDrag * aCloth.x + uHa * aCloth.y + (position.x > 0.0 ? uSL : uSR) * aCloth.z;`).replace("#include <project_vertex>",`#include <project_vertex>
 { float hk = min(1.0, aCloth.x * 3.0), hr = smoothstep(.02, .16, aCloth.y); vec4 fz = projectionMatrix * (mvPosition + vec4(0.0, 0.0, .045 * hk + .075 * hr`+[""," - .016 - .045 * hk - .02 * hr"," - .021 - .045 * hk - .02 * hr"][k]+", 0.0)); gl_Position.z = fz.z / fz.w * gl_Position.w; }")},R=this.flash,A=U=>k=>{M(k,U),Object.assign(k.uniforms,{uRim:pn.rim,uRimD:pn.rimDir,uFl:R,uEx:this.ex,uFace:{value:i.face||null},uHair:{value:i.hair===void 0?1:i.hair},uEdge:this.edge,uHp:{value:this.headP}});let V=!!i.face&&!U;V&&(k.vertexShader=`attribute vec3 aFace; varying vec3 vFace;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFace = aFace;`)),k.vertexShader=`attribute float aHd; varying vec4 vHr; varying float vHg; uniform vec3 uHp;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHr = vec4(position - uHp, aHd); vHg = aCloth.y;`),k.fragmentShader=k.fragmentShader.replace("#include <lights_fragment_begin>",Qt.lights_fragment_begin.replace("RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );","{ float pn = clamp(dot(geometryNormal, directLight.direction) * .5 + .5, 0.0, 1.0); reflectedLight.directDiffuse += directLight.color * pn * pn * .5 * BRDF_Lambert(material.diffuseColor); }")),V&&(k.fragmentShader=`varying vec3 vFace; uniform sampler2D uFace; uniform vec4 uEx;
`+k.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 fq = clamp(vFace.xy, .004, .996); fq.x /= 4.0; float fz = vFace.z * step(.001, vFace.x) * step(vFace.x, .999) * step(.001, vFace.y) * step(vFace.y, .999); vec2 fdx = dFdx(vFace.xy) * vec2(.25, 1.0), fdy = dFdy(vFace.xy) * vec2(.25, 1.0);
 if (fz > 0.0) { vec4 n0 = textureGrad(uFace, fq + vec2(.75, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, n0.rgb, fz * n0.a); }
 if (fz > 0.0) for (int k = 0; k < 3; k++) { float w = (k == 0 ? uEx.x : k == 1 ? uEx.y : uEx.z) * fz; if (w > .003) { vec4 e = textureGrad(uFace, fq + vec2(float(k) * .25, 0.0), fdx, fdy); diffuseColor.rgb = mix(diffuseColor.rgb, e.rgb, w * e.a); } }`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * uEx.w * vFace.z;
#include <opaque_fragment>`)),k.fragmentShader=`uniform vec3 uRim, uRimD; uniform vec4 uFl; uniform float uHair, uEdge; varying vec4 vHr; varying float vHg; float hn(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 127.1) * 43758.55), fract(sin((i + 1.0) * 127.1) * 43758.55), f); }
`+k.fragmentShader.replace("#include <opaque_fragment>",Fb+`float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); float rs = clamp(dot(normal, uRimD) * .8 + .35, 0.0, 1.0); float rl = dot(diffuseColor.rgb, vec3(.3, .59, .11)); outgoingLight += uRim * diffuseColor.rgb * (.25 + .85 * smoothstep(.02, .3, rl)) * smoothstep(.46, .82, fr * rs + fr * fr * .1) * (dot(vNormal, vViewPosition) < 0.0 ? .12 : 1.0); { float pk = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (pk > .98) outgoingLight *= (.98 + (1.0 - exp(-(pk - .98) * 1.6)) * .16) / pk; } outgoingLight += uFl.rgb * uFl.w * (diffuseColor.rgb * 1.5 + .06 + fr * fr * .9);
#include <opaque_fragment>`)};this.mat.onBeforeCompile=A(0),this.mat.customProgramCacheKey=()=>"body"+(i.face?1:0)+(p?1:0),this.mesh=new Vi(r,this.mat),this.mesh.bind(this.skeleton,new Lt),this.mesh.frustumCulled=!1,this.root.add(this.mesh);let D=U=>{if(!U)return r;let k=new ve;return Object.keys(r.attributes).forEach(V=>k.setAttribute(V,r.attributes[V])),k.setIndex(new Yt(s.idx32?Ji(Uint32Array,U):Ji(Uint16Array,U),1)),k},I=new Ae(p?{color:8002580,side:Ce}:{map:e,color:2760476,side:Ce});if(I.onBeforeCompile=U=>{M(U,2),U.uniforms.uPx=pn.px,U.uniforms.uLn=pn.line,U.vertexShader=`attribute vec3 aSN; attribute float aHd; uniform vec2 uPx; uniform float uLn;
`+U.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        vec3 vn = normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz); vec2 on = normalize((projectionMatrix * vec4(vn, 0.0)).xy / uPx + 1e-5); float wd = uLn * clamp(1.9 / max(.5, -mvPosition.z) + .28, .55, 1.5) * (1.0 - .5 * aHd);
        gl_Position.xy += on * uPx * 2.0 * wd * gl_Position.w;`)},this.outline=new Vi(D(s.lod&&s.lodL),I),this.outline.bind(this.skeleton,new Lt),this.outline.frustumCulled=!1,this.root.add(this.outline),!p){let U=new Fs({map:e,gradientMap:nh,side:Ce,color:14472922});U.onBeforeCompile=A(1),U.customProgramCacheKey=()=>"lining";let k=this.lining=new Vi(this.outline.geometry,U);k.bind(this.skeleton,new Lt),k.frustumCulled=!1,this.root.add(k)}let L=new Vi(D(s.lod&&s.lodS),new Ae({colorWrite:!1,depthWrite:!1}));L.bind(this.skeleton,new Lt),L.frustumCulled=!1,L.castShadow=!0;let C=new Us({side:ue});C.onBeforeCompile=U=>M(U),L.customDepthMaterial=C,this.caster=L,this.root.add(L),this.subs=[this.outline.geometry,L.geometry].filter(U=>U!==r),this.ghosts=[],this.ghostCol=i.ghost||10475775,this.ghostGeo=r,this.ghostInv=this.skeleton.boneInverses,this.mixer=new qr(this.lean),this.actions={},this.cur=null,this.bone=Object.fromEntries(d.map(U=>[U.name,U])),this.height=s.max[1]-s.min[1];let F=zd(i.sword||{}),G=F.group,B=F.blade,W=F.len;if(u){let U=i.tilt===void 0?rh:i.tilt,k=u.t.clone().multiplyScalar(Math.cos(U)).addScaledVector(u.f,Math.sin(U)).normalize(),V=k.clone().negate(),nt=u.f.clone().addScaledVector(k,-u.f.dot(k)).normalize(),at=new P().crossVectors(nt,V);G.quaternion.setFromRotationMatrix(new Lt().makeBasis(at,nt,V)),G.position.copy(u.c).addScaledVector(k,.005)}else G.position.set(-.035,-.012,0);this.sword=G,this.blade=B,this.swordLen=W+.045,this.grip=u,this.bone.RightHand&&this.bone.RightHand.add(G),this.locks=i.locks?new xl(this.bone.Head,this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone.Head)],i.locks):null,this.locks&&this.root.add(this.locks.g),this.tassel=h&&F.tassel?new gl(this.root,F.anchor,F.tassel):null,this.S=F,this.tip=new P,this.base=new P,this.lf=[],this.trn=0,this.swing=!1,this.gz=0,this.nk=0,this.foe=null,this.neck0=this.bone.Neck?this.bone.Neck.position.clone():null,this.hipY=.5,this.aim=0,this.y=0,this.kn=0,this.knT=0,this.knD=.5,this.nod=0,this.sq=this.sqV=0,this.meet=null,this.brT=Math.random()*6,this.brW=0,this.x=0,this.z=0,this.face=1,this.kx=0,this.kv=0,this.kz=0,this.kzv=0,this.tilt=0,this.tiltV=0}ghost(t,e=.3,i=.2){let s=this.ghosts.find(o=>o.t>=o.ttl);if(!s){if(this.ghosts.length>=7)return;let o=new Ae({color:this.ghostCol,transparent:!0,opacity:0,depthWrite:!1,blending:xi});o.onBeforeCompile=h=>{h.vertexShader=`varying vec3 vGN, vGV;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vGN = normalize(normalMatrix * objectNormal); vGV = -mvPosition.xyz;`),h.fragmentShader=`varying vec3 vGN, vGV;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a *= .25 + 2.4 * pow(1.0 - abs(dot(normalize(vGN), normalize(vGV))), 1.6);`)};let l=new Is(this.skeleton.bones,this.ghostInv);l.update=()=>{},l.computeBoneTexture();let c=new Vi(this.outline.geometry,o);c.bind(l,new Lt),c.bindMode="detached",c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=-1,s={me:c,sk:l,t:1,ttl:0},this.ghosts.push(s),t.add(c)}let r=s.sk.boneMatrices,a=new Lt;this.skeleton.bones.forEach((o,l)=>{a.multiplyMatrices(o.matrixWorld,this.ghostInv[l]),a.toArray(r,l*16)}),s.sk.boneTexture.needsUpdate=!0,s.t=0,s.ttl=e,s.op=i,s.me.visible=!0}clearGhosts(){for(let t of this.ghosts)t.t=t.ttl,t.me.visible=!1;this.trailT=0}shroud(t,e,i=.6){let s=this.shU={uAmp:{value:i},uK:{value:0},uT:{value:0},uHot:{value:new Ft(e)}},r=new Ae({color:t,side:Ce,transparent:!0,depthWrite:!1,blending:xi});r.onBeforeCompile=o=>{Object.assign(o.uniforms,s);let l=`float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;o.vertexShader=`attribute vec3 aSN; uniform float uK, uT; varying vec3 vSP; varying float vRise, vFc, vNr;
`+l+o.vertexShader.replace("#include <project_vertex>",`vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        float q = vn(transformed * vec3(9.0, 5.0, 9.0) + vec3(20.0, 20.0 - uT * 5.0, 20.0)), q2 = vn(transformed * vec3(21.0, 11.0, 21.0) + vec3(40.0, 40.0 - uT * 9.0, 40.0)); vRise = q;
        transformed += normalize(sn.xyz + 1e-5) * (.004 + .015 * q * q + .006 * q2) * min(uK, 1.4) + vec3(0.0, (.012 + .11 * q * q * q2) * uK, 0.0); vSP = transformed;
        #include <project_vertex>
        vFc = dot(normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz + 1e-5), normalize(mvPosition.xyz)); vNr = smoothstep(.7, 2.2, -mvPosition.z);
        gl_Position.z += .012 * gl_Position.w / max(1.0, -mvPosition.z);`),o.fragmentShader=`uniform float uK, uT, uAmp; uniform vec3 uHot; varying vec3 vSP; varying float vRise, vFc, vNr;
`+l+o.fragmentShader.replace("#include <opaque_fragment>",`float n = vn(vSP * vec3(16.0, 7.0, 16.0) + vec3(9.0, 60.0 - uT * 7.0, 9.0)); float al = smoothstep(.25, .75, n + .25) * (1.0 - vRise * .55) * min(uK, 1.3) * smoothstep(.0, .4, vFc) * (1.0 - smoothstep(.45, .85, vFc) * mix(1.0, .82, vNr)) * mix(.35, 1.45, vNr); outgoingLight = mix(uHot, diffuse, smoothstep(.15, .6, vRise)) * al * uAmp; diffuseColor.a = 1.0;
#include <opaque_fragment>`)};let a=this.shell=new Vi(this.outline.geometry,r);return a.bind(this.skeleton,new Lt),a.frustumCulled=!1,a.renderOrder=2,a.visible=!1,this.root.add(a),s}setClips(t){let e=new Set;for(let i in t){let s=this.mixer.clipAction(t[i]);s.clampWhenFinished=!0,s.setLoop(t[i].meta.loop===2?al:t[i].meta.loop?rl:sl,1/0),this.actions[i]=s,t[i].tracks.forEach(r=>e.add(r.name.split(".")[0]))}this.chan=[...e].map(i=>{let s=i==="RootDelta"?this.rootDelta:this.bone[i];if(!s)return null;let r=i!=="RootDelta";return{o:s,isQ:r,br:i==="Spine1"?1:i==="Spine2"?.7:i==="Head"?-1.1:0,nod:i==="Neck"?.5:i==="Head"?.6:0,lift:i==="Neck"?Bb:i==="Head"?zb:null,lim:i==="Head"?.9:i==="Neck"?.62:0,clip:r?s.quaternion.clone():s.position.clone(),out:r?s.quaternion.clone():s.position.clone(),pre:r?s.quaternion.clone():s.position.clone(),prev:r?s.quaternion.clone():s.position.clone(),ax:new P,c:null}}).filter(Boolean),this.it={t:0,T:0},this.lastDt=1/60}play(t,e=.15,i=1,s=0){let r=this.actions[t];if(!r)return null;let a=this.bone.Hips?this.bone.Hips.matrixWorld.elements[13]/(this.root.scale.x||1)-this.y:.5,o=Math.max(0,Math.min(1,(this.hipY-.09-a)/.16)),l=this.cur,c=e>0&&l&&this.chan?Math.max(Math.min(.42,Math.max(.1,e*1.6)),e>=.12?o*.52:0):0;return l&&l!==r&&l.stop(),r.reset(),r.time=s,r.setEffectiveTimeScale(i),r.setEffectiveWeight(1),r.play(),this.cur=r,this.curName=t,this.rmA=null,this.at0=s,c&&!this.sampling?this.inertialize(r,s,i,c):this.it&&(this.it.T=0,this.velOK=!1,this.velN=0),r}inertialize(t,e,i,s){let r=.016666666666666666,a=this.chan,o=[],l=[],c=y=>a.forEach((v,w)=>{y[w]=v.isQ?v.o.quaternion.clone():v.o.position.clone()});t.time=e,this.mixer.update(0),c(o),t.time=e+r*i,this.mixer.update(0),c(l),t.time=e,this.mixer.update(0);let h=new ce,u=new P,d=new P,f=Math.max(1/240,this.lastDt),x=(y,v,w,S)=>{h.copy(y).multiply(v.clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w)),M=2*Math.acos(Math.min(1,h.w));return _<1e-6?S.set(0,0,0):S.set(h.x/_,h.y/_,h.z/_).multiplyScalar(M/w)};a.forEach((y,v)=>{let w,S;if(y.isQ){h.copy(y.pre).multiply(o[v].clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w));if(w=2*Math.acos(Math.min(1,h.w)),_<1e-6||w<1e-5){y.c=null;return}y.ax.set(h.x/_,h.y/_,h.z/_),x(y.pre,y.prev,f,u),x(l[v],o[v],r,d),S=u.sub(d).dot(y.ax)}else{let _=y.pre.clone().sub(o[v]);if(w=_.length(),w<1e-6){y.c=null;return}y.ax.copy(_).divideScalar(w),S=y.pre.clone().sub(y.prev).divideScalar(f).sub(l[v].clone().sub(o[v]).divideScalar(r)).dot(y.ax)}y.c={x0:w,v0:S}});let p=0,m=0;a.forEach(y=>{y.c&&y.isQ&&(p+=y.c.x0,m+=y.c.v0)});let g=this.velOK&&p>1e-6?Math.min(0,Math.max(-5/s,m/p)):0,b=Math.max(0,(-8*g*s-20)/(s*s));a.forEach(y=>{if(!y.c)return;let v=y.c.x0,w=g*v,S=b*v;y.c={x0:v,v0:w,a0:S,T:s,A:-(S*s*s+6*w*s+12*v)/(2*s**5),B:(3*S*s*s+16*w*s+30*v)/(2*s**4),C:-(3*S*s*s+12*w*s+20*v)/(2*s**3)}}),this.it.t=0,this.it.T=s}pose(t){this.it.T>0&&!this.sampling&&(this.it.t+=t,this.it.t>=this.it.T&&(this.it.T=0));let e=this.it,i=this.sampling&&this.sampleIt!==void 0,s=e.T>0&&(!this.sampling||i),r=i?Math.max(0,this.sampleIt):e.t,a=this._qo||(this._qo=new ce);{let h=this.cur,u=h&&(h.paused||h.getClip().meta.loop===0&&h.time>=h.getClip().duration-.02);this.brW+=((u?1:0)-this.brW)*Math.min(1,t*3),this.cw=(this.cw||0)+((this.calm||0)-(this.cw||0))*Math.min(1,(this.lt||t)*4),this.brT+=(this.lt===void 0?t:this.lt)*(2.3+.5*this.cw)}let o=Math.sin(this.brT)*(.026*Math.max(this.brW,this.cw||0)+.022*(this.cw||0)),l=this._x1||(this._x1=new P(1,0,0)),c=this._qb||(this._qb=new ce);for(let h of this.chan){let u=h.o,d=h.isQ?u.quaternion:u.position;d.equals(h.out)||h.clip.copy(d),h.prev.copy(h.pre);let f=0;if(s&&h.c){let x=h.c;r<x.T&&(f=((((x.A*r+x.B)*r+x.C)*r+x.a0/2)*r+x.v0)*r+x.x0)}if(h.isQ){if(f?(a.setFromAxisAngle(h.ax,f),h.pre.copy(a).multiply(h.clip)):h.pre.copy(h.clip),d.copy(h.pre),h.lift&&d.multiply(h.lift),(h.br&&o||h.nod&&this.nod)&&d.multiply(c.setFromAxisAngle(l,(h.br||0)*o+(h.nod||0)*this.nod)),h.lim){let x=Math.min(1,Math.abs(d.w)),p=2*Math.acos(x);if(p>h.lim){let m=h.lim+(p-h.lim)*.25,g=Math.sin(m/2)/(Math.sin(p/2)||1),b=d.w<0?-1:1;d.set(d.x*g*b,d.y*g*b,d.z*g*b,Math.cos(m/2))}}}else h.pre.copy(h.clip),f&&h.pre.addScaledVector(h.ax,f),d.copy(h.pre);h.out.copy(d)}t>0&&(this.lastDt=t,this.velN=(this.velN||0)+1,this.velOK=this.velN>=2)}breakSword(t=.48){if(!this.S||!this.S.snap)return null;this.root.updateMatrixWorld(!0);let e=this.blade.matrixWorld.clone(),i=this.S.snap(t);return this.swordLen=i.Lk,this.root.updateMatrixWorld(!0),{geo:i.frag,mat:i.mat,matrix:e.multiply(new Lt().makeTranslation(0,0,i.fragZ))}}snap(t,e=1){this.sn=0,this.snV=17*e,this.snD=t,this.snT=0,this.twV=t*5*e}kick(t){this.kv+=t}tip_(t){this.tiltV+=t}express(t,e=.8,i=1){this.exT.n=t,this.exT.t=e,this.exT.w=i}update(t){this.lean.position.y=this.lean.position.z=0,this.kn!==this.knT&&(this.kn+=Math.max(-t/this.knD,Math.min(t/this.knD,this.knT-this.kn)));{let s=this.ex.value,r=this.exT,a=r.t>0,o=this.lt===void 0?t:this.lt;r.t-=o,this.blink-=o,this.blink<-.13&&(this.blink=1.6+Math.random()*3.4);let l=this.blink<0&&!(a&&r.n!==0)?1:0,c=(h,u,d)=>h+(u-h)*(1-Math.exp(-o*d));s.x=c(s.x,a&&r.n===0?r.w:0,a?22:7),s.y=c(s.y,a&&r.n===1?r.w:0,a?26:6),s.z=c(s.z,Math.max(l,a&&r.n===2?r.w:0),l||a?34:24)}this.mixer.update(t),this.chan&&this.pose(t);{let r=Math.max(1,Math.ceil(t/.012)),a=t/r;for(let o=0;o<r;o++)this.sqV+=(-8.5*8.5*this.sq-2*8.5*this.sqV)*a,this.sq+=this.sqV*a}let e=5.5;this.kv+=(-e*e*this.kx-2*e*this.kv)*t,this.kx+=this.kv*t;let i=8;if(this.tiltV+=(-i*i*this.tilt-2*i*this.tiltV)*t,this.tilt+=this.tiltV*t,t>0){let s=Math.max(1,Math.ceil(t/.012)),r=t/s;for(let a=0;a<s;a++)this.snV+=(-81*(this.sn||0)-15*(this.snV||0))*r,this.sn=(this.sn||0)+this.snV*r,this.twV=(this.twV||0)+(-64*(this.tw||0)-14*(this.twV||0))*r,this.tw=(this.tw||0)+this.twV*r}if(this.root.position.set(this.x+this.kx,this.y,this.z),this.root.rotation.y=(this.face>0?Math.PI/2:-Math.PI/2)+this.aim+this.trn,this.lean.rotation.x=-this.tilt-(this.lean0||0),this.root.updateMatrixWorld(!0),!this.sampling&&this.chan&&(this.foe&&this.open(t),this.posture(t),this.headUp(t),this.ready(t),this.gaze(t),this.jolt(),this.neckLim(),this.fling&&this.flung(),this.trem>.001&&this.tremble(t),this.feet(t),this.kn>.001&&this.kneeling(),this.lh>.001&&this.restHand(),this.meet&&this.arm(t),this.locks&&this.locks.update(t>0||this.calm?this.lt||t:0,this.windX||0)),!this.sampling&&t>0){let s=this.bone.Hips,r=this._hw||(this._hw=new P);r.setFromMatrixPosition(s.matrixWorld),(!this._hl||this._hl.distanceTo(r)>.7)&&(this._hl=r.clone(),this._hv=new P);let a=95,o=11,l=Math.max(1,Math.ceil(t/.012)),c=t/l;for(let u=0;u<l;u++)this._hv.addScaledVector(r.clone().sub(this._hl),a*c).multiplyScalar(Math.max(0,1-o*c)),this._hl.addScaledVector(this._hv,c);let h=this._hl.clone().sub(r).clampLength(0,.065);h.y*=.5,this.drag.value.copy(h.applyQuaternion(this.root.getWorldQuaternion(new ce).invert()).divideScalar(this.root.scale.x||1)),this.kn>.01&&(this.drag.value.y-=.075*this.kn),this.hang(this.lt||t);for(let u of this.ghosts)if(u.t<u.ttl){u.t+=t;let d=Math.min(1,u.t/u.ttl);u.me.material.opacity=u.op*(1-d)*(1-d),u.me.visible=d<1}}!this.sampling&&(this.pin||this.pin0)&&this.pinned(),this.tassel&&!this.sampling&&this.tassel.update(t,this.sword.visible&&this.root.visible),this.tip.set(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld),this.base.set(0,0,-this.swordLen*.02).applyMatrix4(this.blade.matrixWorld)}open(t){let e=this.bone.Spine2.matrixWorld.elements,i=Math.hypot(e[8],e[10]);if(t<=0)return;this.dash&&(this.trn*=Math.exp(-t*20));let s=0;if(!this.swing&&!this.dash&&!this.down&&this.curName!=="roll"&&this.curName!=="hop"&&i>.35){let a=Math.atan2(e[8],e[10])-this.trn-(this.face>0?Math.PI/2:-Math.PI/2),o=(this.face>0?-1:1)*Math.atan2(Math.sin(a),Math.cos(a)),l=-.42,c=1.15,h=o<l?l-o:o>c?c-o:0;s=(this.face>0?-1:1)*Math.max(-1.9,Math.min(1.9,h))}let r=1-Math.exp(-t*(this.swing?13:9));this.trn+=(s-this.trn)*r,Math.abs(this.trn)<1e-4&&(this.trn=0)}posture(t){let e=this.bone,i=this.root.scale.x||1,s=P,r=d=>new s().setFromMatrixPosition(e[d].matrixWorld),a=this.swing&&!(this.curName==="broad"&&this.cur.time>.82)||this.down||this.kn>.001||this.nod>.2||["fall","roll","heavy","duck"].includes(this.curName);if(this.pw=(this.pw||0)+((a?0:1)-(this.pw||0))*(1-Math.exp(-t*(a?16:11))),this.pw<.01)return;let o=r("Hips"),l=Math.max(0,this.hipY*.74-(o.y-this.y)/i)*this.pw;if(l>.004){let d=["Left","Right"].map(x=>r(x+"Foot")),f=["Left","Right"].map(x=>r(x+"Leg"));this.lean.position.y+=l,this.lean.updateMatrixWorld(!0),["Left","Right"].forEach((x,p)=>{let m=r(x+"UpLeg");d[p].y>this.y+.14*i||this.leg(e[x+"UpLeg"],e[x+"Leg"],e[x+"Foot"],d[p],f[p].sub(m).add(new s(this.face*.2*i,0,0)))}),this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}let c=r("Neck").sub(r("Hips")).normalize(),h=Math.acos(Math.max(-1,Math.min(1,c.y))),u=.42;if(h>u){let d=new s(0,1,0).lerp(c,.5).normalize(),f=this.curName==="broad"||this.curName==="leap",x=new s(c.x,0,c.z).normalize(),p=u+(h-u)*(f?.1:.3);f&&x.multiplyScalar(.35).add(new s(this.face*.65,0,.1)).normalize(),d.set(x.x*Math.sin(p),Math.cos(p),x.z*Math.sin(p));let m=r("RightHand"),g=r("RightForeArm").sub(r("RightArm"));if(this.turn(e.Spine,c,d,this.pw),e.RightHand&&this.sword.visible){let b=r("RightHand");this.leg(e.RightArm,e.RightForeArm,e.RightHand,m.lerp(b,.3),g)}this.keep(/^(Spine|RightArm|RightForeArm|RightHand)$/)}}headUp(t){let e=this.swing||this.down||this.kn>.001||this.dash||this.nod>.2||["fall","roll","heavy","hit","reel","stagger","duck"].includes(this.curName);if(this.hu=(this.hu||0)+((e?0:1)-(this.hu||0))*(1-Math.exp(-t*(e?18:15))),this.hu<.01)return;let i=this.bone,s=P,r=c=>new s().setFromMatrixPosition(i[c].matrixWorld),a=(c,h,u,d)=>{let f=r(u).sub(r(h)).normalize();if(f.y>=d)return!1;let x=new s(f.x,0,f.z),p=Math.sqrt(1-d*d);return x.lengthSq()<1e-6&&x.set(this.face,0,0),x.normalize().multiplyScalar(p).y=d,this.turn(i[c],f,x,this.hu),!0},o=r("RightHand"),l=r("RightForeArm").sub(r("RightArm"));if(a("Spine1","Spine1","Neck",.86)&&(this.sword.visible&&this.leg(i.RightArm,i.RightForeArm,i.RightHand,o.lerp(r("RightHand"),.45),l),this.keep(/^(Spine1|RightArm|RightForeArm|RightHand)$/)),a("Neck","Neck","Head",.84)&&this.keep(/^Neck$/),!this.foe){let c=i.Head.matrixWorld.elements,h=new s(c[8],0,c[10]).normalize(),u=new s(this.face,0,.35).normalize();h.dot(u)<.5&&(this.turn(i.Head,h,u,this.hu,.8),this.keep(/^Head$/))}}jolt(){let t=this.bone,e=P,i=new e(0,1,0);if(Math.abs(this.tw||0)>.004){let s=new e(this.face,0,0);this.turn(t.Spine1,s.clone(),s.clone().applyAxisAngle(i,-this.tw*.9),1,.5),this.keep(/^Spine1$/)}if((this.sn||0)>.004&&!this.down){let s=t.Head.matrixWorld.elements,r=new e(s[8],s[9],s[10]).normalize(),a=r.clone().add(new e(this.snD*.55,.34,.3).multiplyScalar(this.sn)).normalize();this.turn(t.Head,r,a,1,.75);let o=t.Neck.matrixWorld.elements,l=new e(s[12]-o[12],s[13]-o[13],s[14]-o[14]).normalize();this.turn(t.Neck,l.clone(),l.clone().add(new e(this.snD*.5*this.sn,0,0)).normalize(),1,.5),this.keep(/^(Neck|Head)$/)}}ready(t){let e=this.swing||this.down||this.kn>.001||this.dash||["fall","roll","hop","heavy","reel","hit","stagger"].includes(this.curName),i=this.foe&&this.foe.root.visible&&!this.foe.down?Math.abs(this.foe.x+this.foe.kx-this.x-this.kx):9,s=!this.meet&&/^idle/.test(this.curName)&&i<1.7;if(this.rd=(this.rd||0)+(((this.rdT||s)&&!e?1:0)-(this.rd||0))*(1-Math.exp(-t*(e?14:7))),this.rd<.01&&this.sq<.004)return;let r=this.bone,a=P,o=this.root.scale.x||1,l=m=>new a().setFromMatrixPosition(r[m].matrixWorld),c=/^idle|^stand$|^focus$/.test(this.curName),h=["Left","Right"].map(m=>l(m+"Foot")),u=["Left","Right"].map(m=>l(m+"Leg"));this.lean.position.y-=(c?.05:.025)*this.rd+this.sq,this.lean.position.z=-(c?.05:.02)*this.rd-this.sq*.8,this.lean.updateMatrixWorld(!0),["Left","Right"].forEach((m,g)=>{if(h[g].y>this.y+.14*o)return;let b=l(m+"UpLeg");this.leg(r[m+"UpLeg"],r[m+"Leg"],r[m+"Foot"],h[g],u[g].sub(b).add(new a(this.face*.2*o,0,0)))}),this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/);let d=this.foe;if(!c||!d||this.meet||this.rd<.01||!this.sword.visible||!d.sword.visible)return;let f=l("RightArm"),x=new a(0,0,-this.swordLen*.3).applyMatrix4(this.blade.matrixWorld),p=d.tip.clone();if(p.x=f.x+this.face*Math.max(.25,(p.x-f.x)*this.face),p.y=Math.max(f.y-.3,Math.min(f.y+.28,p.y)),this.turn(r.RightArm,x.sub(f),p.sub(f),.5*this.rd,.75),this.keep(/^RightArm$/),i<1.7){let m=l("RightHand"),g=new a(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld).sub(m),b=Math.min(1,(1.7-i)/.45);this.turn(r.RightHand,g,new a(this.face*(.75-.35*b),.35+.75*b,.12),this.rd*(.45+.55*b),1.25),this.keep(/^RightHand$/)}}restHand(){let t=this.bone,e=P,i=o=>new e().setFromMatrixPosition(t[o].matrixWorld),s=t.Spine2.matrixWorld.elements,r=i("LeftArm").sub(i("RightArm")).setY(0).normalize(),a=new e(s[8],0,s[10]).normalize();this.turn(t.LeftArm,i("LeftForeArm").sub(i("LeftArm")),new e(0,-1,0).addScaledVector(r,.3).addScaledVector(a,.06),this.lh),this.turn(t.LeftForeArm,i("LeftHand").sub(i("LeftForeArm")),new e(0,-1,0).addScaledVector(r,.1).addScaledVector(a,.42),this.lh),this.keep(/^Left(Arm|ForeArm)$/)}flung(){let{d:t,k:e}=this.fling;if(e<.01)return;let i=this.bone,s=P,r=l=>new s().setFromMatrixPosition(i[l].matrixWorld),a=r("LeftArm").sub(r("RightArm")).normalize(),o=(l,c,h)=>t.clone().multiplyScalar(l).add(new s(0,c,0)).addScaledVector(a,h);for(let[l,c]of[["Left",1],["Right",-1]]){let h=(u,d,f)=>this.turn(i[u],r(d).sub(r(u)),f,e);h(l+"Arm",l+"ForeArm",o(.75,.5-.16*c,.55*c)),h(l+"ForeArm",l+"Hand",o(.9,.75,.12*c)),h(l+"UpLeg",l+"Leg",o(1,.12+.2*c,.2*c)),h(l+"Leg",l+"Foot",o(.75,-.5+.3*c,.06*c))}this.keep(/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/)}neckLim(){let t=!1;for(let[e,i]of[["Neck",.95],["Head",1.12]]){let s=this.bone[e].quaternion,r=2*Math.acos(Math.min(1,Math.abs(s.w)));r>i&&(s.slerp(this._q1||(this._q1=new ce),1-i/r),t=!0)}t&&(this.bone.Neck.updateMatrixWorld(!0),this.keep(/^(Neck|Head)$/))}tremble(){let t=this.brT*9,e=this.bone.RightForeArm,i=this._qt||(this._qt=new ce),s=this._et||(this._et=new ii);s.set(Math.sin(t*2.3)*.03*this.trem,Math.sin(t*3.1+1)*.035*this.trem,Math.sin(t*2.7+2)*.03*this.trem),e.quaternion.multiply(i.setFromEuler(s)),e.updateMatrixWorld(!0),this.keep(/^RightForeArm$/)}gaze(t){let e=this.bone.Neck,i=this.bone.Head,s=this.foe,r=P;if(!e||!i)return;let a=["hit","reel","heavy","fall","stagger","roll"].includes(this.curName),o=this.nod>.2||this.kn>.3||this.noGaze?0:a?.15:1;this.gz+=(o-this.gz)*(1-Math.exp(-t*(a?20:7)));let l=i.matrixWorld.elements,c=(this.bone.LeftArm.matrixWorld.elements[13]+this.bone.RightArm.matrixWorld.elements[13])/2,h=this.root.scale.x||1,u=Math.max(0,Math.min(1,(.075-(l[13]-c)/h)/.045));if(this.nk+=(u-this.nk)*(1-Math.exp(-t*10)),e.position.copy(this.neck0).multiplyScalar(1+.3*this.nk),e.updateMatrixWorld(!0),this.gz<.01)return;let d=new r().setFromMatrixPosition(i.matrixWorld),f=new r;if(s&&s.root.visible&&!this.away?(f.setFromMatrixPosition(s.bone.Head.matrixWorld).sub(d),f.x*this.face<.05&&f.set(this.face,0,0)):f.set(this.face,0,0),f.lengthSq()<1e-4)return;f.normalize(),f.z+=.16,f.y=Math.max(-.32,Math.min(.3,f.y))+.02,f.normalize();let x=()=>new r().setFromMatrixColumn(i.matrixWorld,2).normalize(),p=x().angleTo(f);if(p>2.3)return;let m=this.gz*(1-Math.max(0,(p-1.5)/.8)),g=1.05;this.turn(e,x(),f.clone(),m*.45,g*.5),this.turn(i,x(),f.clone(),m*.9,g*.75);let b=x(),y=new r().setFromMatrixColumn(i.matrixWorld,1),v=new r(0,1,0).addScaledVector(b,-b.y),w=y.addScaledVector(b,-y.dot(b));v.lengthSq()>.05&&w.lengthSq()>.05&&this.turn(i,w,v,m*.6,.6),this.keep(/^(Neck|Head)$/)}hang(t){let[e,i]=this.clothBones,s=P;if(!e&&!i)return;let r=this._hj||(this._hj=[[e,"a",.1,.78],[i&&"Left"+i,"l",.13,.82],[i&&"Right"+i,"r",.13,.82]].filter(u=>u[0]&&this.bone[u[0]]).map(([u,d,f,x])=>({b:this.bone[u],u:d,L:f,k:x,d:new s(0,-1,0),v:new s,p:null,pv:new s,q0:this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone[u])]}))),a=this.root.getWorldQuaternion(this._rq||(this._rq=new ce)).invert(),o=this._w1||(this._w1=new s),l=this._w2||(this._w2=new s),c=this._w3||(this._w3=new s),h=this._m1||(this._m1=new Lt);for(let u of r){o.setFromMatrixPosition(u.b.matrixWorld),(!u.p||u.p.distanceTo(o)>.6)&&(u.p=o.clone(),u.pv.set(0,0,0)),l.copy(o).sub(u.p).divideScalar(Math.max(t,1/240)).clampLength(0,9),u.p.copy(o),u.pv.lerp(l,.6),c.set(0,-1,0).addScaledVector(u.pv,u.u==="a"?-.24:-.42),c.x+=(this.windX||0)*.5;{let m=Math.hypot(c.x,c.z),g=u.u==="a"?1.5:3;m>g&&(c.x*=g/m,c.z*=g/m),c.y>-.2&&(c.y=-.2)}c.normalize();let d=130,f=11,x=Math.max(1,Math.ceil(t/.01)),p=t/x;for(let m=0;m<x;m++)u.v.addScaledVector(l.copy(c).sub(u.d),d*p).multiplyScalar(Math.max(0,1-f*p)),u.d.addScaledVector(u.v,p),u.d.lengthSq()>1e-6&&u.d.normalize();l.set(0,-1,0).transformDirection(h.multiplyMatrices(u.b.matrixWorld,u.q0)),c.copy(u.d).sub(l).multiplyScalar(u.k*(u.u==="a"?1:1-.85*this.kn)),this.hangU[u.u].value.copy(c.applyQuaternion(a))}}leg(t,e,i,s,r){let a=P,o=ce,l=new a().setFromMatrixPosition(t.matrixWorld),c=new a().setFromMatrixPosition(e.matrixWorld),h=new a().setFromMatrixPosition(i.matrixWorld),u=i.getWorldQuaternion(new o),d=l.distanceTo(c),f=c.distanceTo(h),x=s.clone().sub(l),p=Math.min(x.length(),(d+f)*.998);x.normalize(),s=l.clone().addScaledVector(x,p);let m=r.clone().addScaledVector(x,-r.dot(x)).normalize(),g=Math.max(-1,Math.min(1,(d*d+p*p-f*f)/(2*d*p||1))),b=l.clone().addScaledVector(x,d*g).addScaledVector(m,d*Math.sqrt(1-g*g));this.turn(t,c.sub(l),b.sub(l)),c.setFromMatrixPosition(e.matrixWorld),h.setFromMatrixPosition(i.matrixWorld),this.turn(e,h.sub(c),s.sub(c)),i.quaternion.copy(e.getWorldQuaternion(new o).invert().multiply(u)),i.updateMatrixWorld(!0)}turn(t,e,i,s=1,r=9){let a=ce,o=new a().setFromUnitVectors(e.normalize(),i.normalize()),l=2*Math.acos(Math.min(1,Math.abs(o.w)));s*=Math.min(1,r/(l||1)),s<1&&o.slerp(new a,1-s);let c=t.parent.getWorldQuaternion(new a);t.quaternion.premultiply(c).premultiply(o).premultiply(c.invert()),t.updateMatrixWorld(!0)}bare(t){this.root.traverse(e=>{e.isSkinnedMesh&&(t&&e._v===void 0?(e._v=e.visible,e.visible=!1):!t&&e._v!==void 0&&(e.visible=e._v,delete e._v))})}pinned(){let t=this.sword,e=Lt,i=P;if(this.pin0||(this.pin0=[t.position.clone(),t.quaternion.clone(),t.scale.clone()]),t.position.copy(this.pin0[0]),t.quaternion.copy(this.pin0[1]),t.scale.copy(this.pin0[2]),t.updateMatrixWorld(!0),!this.pin){this.pin0=null;return}let[s,r,a]=this.pin.at(),o=r.clone().normalize().negate(),l=a.clone().addScaledVector(o,-a.dot(o)).normalize(),c=new i().crossVectors(o,l),h=new i().setFromMatrixScale(this.blade.matrixWorld),u=new e().makeBasis(l,c,o).scale(h).setPosition(s.clone().addScaledVector(o,-this.pin.z*h.z)),d=t.matrixWorld.clone().invert().multiply(this.blade.matrixWorld);t.parent.matrixWorld.clone().invert().multiply(u).multiply(d.invert()).decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0)}keep(t){for(let e of this.chan)e.isQ&&t.test(e.o.name)&&e.out.copy(e.o.quaternion)}kneel(t=1,e=.5){this.knT=t,this.knD=e}kneeling(){let t=P,e=this.root.scale.x,i=this.kn*this.kn*(3-2*this.kn),s=this.bone,r=m=>new t().setFromMatrixPosition(s[m].matrixWorld),a=this.root.rotation.y,o=new t(Math.sin(a),0,Math.cos(a)),l=new t(0,1,0),c=m=>r(m+"Foot").sub(r("Hips")).dot(o),h=this.knF||(this.knF=c("Left")>c("Right")?"Left":"Right"),u=h==="Left"?"Right":"Left",d=r("LeftUpLeg").distanceTo(r("LeftLeg")),f=r("LeftLeg").distanceTo(r("LeftFoot")),x={};for(let m of["Left","Right"])x[m]=r(m+"Foot");let p=Math.min(r("LeftUpLeg").y,r("RightUpLeg").y);this.lean.position.y=Math.min(0,(d*.99+.035*e+this.y-p)*i)/e,this.lean.updateMatrixWorld(!0);for(let m of[h,u]){let g=s[m+"UpLeg"],b=s[m+"Leg"],y=s[m+"Foot"],v=r(m+"UpLeg"),w=r(m+"Leg").sub(v).normalize(),S=m===h?v.clone().addScaledVector(o,d*.86).setY(this.y+.05*e):v.clone().addScaledVector(o,-f*.82).setY(this.y+.045*e),_=w.lerp(m===h?o.clone().addScaledVector(l,.5):o.clone().addScaledVector(l,-.9),i);this.leg(g,b,y,x[m].lerp(S,i),_),m===u&&this.turn(y,o.clone(),o.clone().multiplyScalar(.25).addScaledVector(l,-1),i*.9)}this.keep(/^(Left|Right)(UpLeg|Leg|Foot)$/)}arm(t){let e=this.meet,i=P;e.t=(e.t||0)+t;let s=e.t<e.a?e.t/e.a:e.hold?1:1-(e.t-e.a)/e.b;if(s<=0){this.meet=null;return}let r=s*s*(3-2*s),a=this.bone.RightArm,o=this.bone.RightForeArm;if(!a||!this.sword.visible)return;let l=()=>[new i(0,0,this.swordLen*.3).applyMatrix4(this.blade.matrixWorld),new i(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld)],c=e.at();if(c){for(let h=0;h<3;h++){let[u,d]=l(),f,x;if(c.isVector3)f=c.clone(),x=e.tip?d:u.clone().lerp(d,.6);else{let g=9;for(let b=0;b<=12;b++){let y=c[0].clone().lerp(c[1],b/12),v=d.clone().sub(u),w=u.clone().addScaledVector(v,Math.max(0,Math.min(1,y.clone().sub(u).dot(v)/(v.lengthSq()||1)))),S=y.distanceTo(w)+Math.abs(b/12-.55)*.05;S<g&&(g=S,f=y,x=w)}}let p=h===1?o:a,m=new i().setFromMatrixPosition(p.matrixWorld);this.turn(p,x.clone().sub(m),f.clone().sub(m),r,e.lim||.5)}this.keep(/^Right(Arm|ForeArm)$/)}}feet(t){let e=P,i=ce,s=this.root.scale.x||1,r=this._ft||(this._ft=[0,1].map(()=>({on:!1,L:new e,o:new e,t:1}))),a=this.down||this.fling||this.kn>0||["fall","roll","leap","stagger","broad"].includes(this.curName),o=this.root.position.x;this._rx!==void 0&&Math.abs(o-this._rx)>.4&&r.forEach(h=>{h.on=!1,h.t=1}),this._rx=o;let l=this._fv||(this._fv=Array.from({length:8},()=>new e)),c=this._fq||(this._fq=Array.from({length:4},()=>new i));["Left","Right"].forEach((h,u)=>{let d=this.bone[h+"UpLeg"],f=this.bone[h+"Leg"],x=this.bone[h+"Foot"],p=r[u];if(!d||!f||!x)return;let[m,g,b,y,v,w,S,_]=l;m.setFromMatrixPosition(d.matrixWorld),g.setFromMatrixPosition(f.matrixWorld),b.setFromMatrixPosition(x.matrixWorld),(p.h===void 0||b.y<p.h)&&(p.h=Math.max(.02*s,b.y));let M=b.y<p.h+.045*s,R=Math.hypot(b.x-p.L.x,b.z-p.L.z);if(a){p.on=!1,p.t=1;return}if(p.on&&(b.y>p.h+.075*s||R>.15*s)&&(p.on=!1,p.t=0,p.o.set(p.L.x-b.x,0,p.L.z-b.z),p.lift=b.y>p.h+.05*s?0:Math.min(.06,R*.35)*s),!p.on&&p.t<1&&(p.t=Math.min(1,p.t+t/.17)),!p.on&&p.t>=1&&M&&(p.on=!0,p.L.copy(b)),p.on)y.set(p.L.x,b.y,p.L.z);else if(p.t<1){let k=p.t,V=1-k*k*k*(10-15*k+6*k*k);y.copy(b).addScaledVector(p.o,V),y.y+=Math.sin(Math.PI*k)*(p.lift||0)}else return;if(y.distanceToSquared(b)<1e-7)return;let A=m.distanceTo(g),D=g.distanceTo(b);v.copy(y).sub(m);let I=v.length(),L=(A+D)*.998;if(v.divideScalar(I||1),I>L&&(I=L,y.copy(m).addScaledVector(v,I)),w.copy(g).sub(m),w.addScaledVector(v,-w.dot(v)),w.lengthSq()<1e-8)return;w.normalize();let C=Math.max(-1,Math.min(1,(A*A+I*I-D*D)/(2*A*I||1)));S.copy(m).addScaledVector(v,A*C).addScaledVector(w,A*Math.sqrt(1-C*C));let[F,G,B,W]=c;x.getWorldQuaternion(B);let U=(k,V,nt)=>{F.setFromUnitVectors(V.normalize(),nt.normalize()),k.parent.getWorldQuaternion(G),k.quaternion.premultiply(G).premultiply(F).premultiply(G.invert()),k.updateMatrixWorld(!0)};U(d,_.copy(g).sub(m),v.copy(S).sub(m)),g.setFromMatrixPosition(f.matrixWorld),b.setFromMatrixPosition(x.matrixWorld),U(f,_.copy(b).sub(g),v.copy(y).sub(g)),f.getWorldQuaternion(W),x.quaternion.copy(W.invert().multiply(B)),x.updateMatrixWorld(!0),this._lc||(this._lc=this.chan.filter(k=>/^(Left|Right)(UpLeg|Leg|Foot)$/.test(k.o.name)));for(let k of this._lc)k.out.copy(k.o.quaternion)})}dispose(){(this.subs||[]).forEach(t=>t.dispose()),this.shell&&this.shell.material.dispose(),this.lining&&this.lining.material.dispose(),this.ghosts.forEach(t=>{t.me.removeFromParent(),t.me.material.dispose(),t.sk.dispose()}),this.mesh.geometry.dispose(),this.mat.dispose(),this.mat.map&&this.mat.map.dispose()}};var jd="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",vl={transparent:!0,depthWrite:!1,blending:xo,blendSrc:Xr,blendDst:Vs,blendSrcAlpha:Xr,blendDstAlpha:Vs};function Zi(n,t,e,i=!0){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Ye(s);return i&&(r.colorSpace=_e),r}var as=n=>()=>(n=(n*9301+49297)%233280)/233280,Ht={dot:0,spark:1,petal:2,maple:3,bamboo:4,snow:5,smoke:6,drop:7,shard:8,blossom:9},Hb=()=>Zi(512,512,n=>{let t=(s,r)=>{n.save(),n.beginPath(),n.rect(s%4*128,(s>>2)*128,128,128),n.clip(),n.translate(s%4*128+64,(s>>2)*128+64),r(),n.restore()},e=(s,r)=>{let a=n.createRadialGradient(0,0,0,0,0,s);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},i=as(9);t(0,()=>{n.fillStyle=e(60,[[0,"#fff"],[.35,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]),n.fillRect(-64,-64,128,128)}),t(1,()=>{n.scale(1,.2),n.fillStyle=e(60,[[0,"#fff"],[.5,"rgba(255,255,255,.9)"],[1,"rgba(255,255,255,0)"]]),n.fillRect(-64,-320,128,640)}),t(2,()=>{let s=n.createLinearGradient(0,-50,0,50);s.addColorStop(0,"#fff"),s.addColorStop(1,"#d9a9b6"),n.fillStyle=s,n.beginPath(),n.moveTo(0,50),n.bezierCurveTo(-52,14,-34,-52,-6,-44),n.lineTo(0,-34),n.lineTo(8,-45),n.bezierCurveTo(36,-50,50,14,0,50),n.fill()}),t(3,()=>{n.fillStyle="#fff",n.beginPath();for(let s=0;s<7;s++){let r=-Math.PI/2+(s-3)*.62,a=[26,40,48,56,48,40,26][s];n.lineTo(Math.cos(r-.2)*20,Math.sin(r-.2)*20+8),n.lineTo(Math.cos(r-.07)*a*.8,Math.sin(r-.07)*a*.8+8),n.lineTo(Math.cos(r)*a,Math.sin(r)*a+8),n.lineTo(Math.cos(r+.1)*a*.72,Math.sin(r+.1)*a*.72+8)}n.lineTo(3,14),n.lineTo(4,54),n.lineTo(-3,54),n.lineTo(-3,14),n.fill(),n.strokeStyle="rgba(70,30,10,.4)",n.lineWidth=2;for(let s=1;s<6;s++){let r=-Math.PI/2+(s-3)*.62;n.beginPath(),n.moveTo(0,14),n.lineTo(Math.cos(r)*40,Math.sin(r)*40+8),n.stroke()}}),t(4,()=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(-58,0),n.quadraticCurveTo(-10,-17,58,0),n.quadraticCurveTo(-10,15,-58,0),n.fill(),n.strokeStyle="rgba(20,50,40,.5)",n.beginPath(),n.moveTo(-56,0),n.lineTo(54,0),n.stroke()}),t(5,()=>{for(let s=0;s<6;s++){let r=(i()-.5)*26,a=(i()-.5)*26;n.save(),n.translate(r,a),n.fillStyle=e(34,[[0,"rgba(255,255,255,.85)"],[1,"rgba(255,255,255,0)"]]),n.fillRect(-64,-64,128,128),n.restore()}}),t(6,()=>{for(let s=0;s<22;s++){n.save(),n.translate((i()-.5)*58,(i()-.5)*58);let r=14+i()*18;n.fillStyle=e(r,[[0,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]),n.fillRect(-64,-64,128,128),n.restore()}}),t(7,()=>{n.fillStyle="#fff",n.beginPath(),n.ellipse(8,0,26,18,0,0,7),n.fill(),n.beginPath(),n.moveTo(8,-17),n.quadraticCurveTo(-34,-5,-56,0),n.quadraticCurveTo(-34,5,8,17),n.fill()}),t(8,()=>{n.fillStyle="#fff",n.beginPath(),n.moveTo(-40,8),n.lineTo(-6,-26),n.lineTo(42,-8),n.lineTo(18,24),n.fill(),n.fillStyle="rgba(0,0,0,.35)",n.beginPath(),n.moveTo(-40,8),n.lineTo(18,24),n.lineTo(-2,0),n.fill()}),t(9,()=>{for(let s=0;s<5;s++){n.rotate(1.2566);let r=n.createRadialGradient(0,-30,4,0,-30,34);r.addColorStop(0,"#fff"),r.addColorStop(1,"#e8a0b0"),n.fillStyle=r,n.beginPath(),n.ellipse(0,-31,23,27,0,0,7),n.fill()}n.fillStyle="#ffe28a",n.beginPath(),n.arc(0,0,9,0,7),n.fill()})}),yl=class{constructor(t,e=900){this.max=e;let i=a=>new Float32Array(e*a);this.pos=i(3),this.vel=i(3),this.col=i(4),this.par=i(4),this.mix=i(3),this.life=i(1).fill(-1),this.ttl=i(1),this.grav=i(1),this.drag=i(1),this.amb=new Uint8Array(e),this.base=i(1),this.spin=i(1),this.grow=i(1),this.s0=i(1),this.flip=i(1);let s=new Wr;s.setAttribute("position",new Yt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),s.setIndex([0,1,2,0,2,3]);let r=(a,o,l)=>{let c=new En(o,l);return c.setUsage(ea),s.setAttribute(a,c),c};this.dirty=[r("iPos",this.pos,3),r("iVel",this.vel,3),r("iCol",this.col,4),r("iPar",this.par,4),r("iMix",this.mix,3)],s.instanceCount=0,this.g=s,this.mat=new Re(Object.assign({},vl,{uniforms:{map:{value:Hb()}},vertexShader:`attribute vec3 iPos, iVel, iMix; attribute vec4 iCol, iPar; varying vec2 vU; varying vec4 vC; varying float vA;
        void main(){ vec4 mv = viewMatrix * vec4(iPos, 1.0); float z = -mv.z, s = min(iPar.x, z * .16); vec2 q = position.xy;
          if (iPar.w > 0.0) { vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz; float sp = length(v.xy); vec2 d = sp > 1e-3 ? v.xy / sp : vec2(1.0, 0.0); mv.xy += d * q.x * (s + min(sp * iPar.w, 1.1)) + vec2(-d.y, d.x) * q.y * s; }
          else { q.x *= iMix.z; float c = cos(iPar.y), n = sin(iPar.y); mv.xy += mat2(c, n, -n, c) * q * s; }
          float t = iPar.z; vec2 cell = vec2(mod(t, 4.0), 3.0 - floor(t / 4.0)); vU = (cell + position.xy * .96 + .5) / 4.0; vC = vec4(pow(iCol.rgb, vec3(2.2)) * iMix.y, iCol.a * smoothstep(.4, 1.0, z)); vA = iMix.x; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vU; varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); float a = t.a * vC.a; if (a < .003) discard; gl_FragColor = vec4(t.rgb * vC.rgb * a, a * (1.0 - vA)); }"})),this.points=new Mt(s,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.cursor=0}spawn(t,e,i,s,r,a=0,o=0,l=0,c={}){let h=this.cursor;for(let u=0;u<this.max&&!(this.life[h]<0);u++)h=(h+1)%this.max;return this.cursor=(h+1)%this.max,this.pos.set(t,h*3),this.vel.set(e,h*3),this.col.set(i,h*4),this.life[h]=0,this.ttl[h]=r,this.grav[h]=a,this.drag[h]=o,this.amb[h]=l,this.base[h]=i[3],this.s0[h]=s*.62,this.grow[h]=c.grow||0,this.spin[h]=c.spin||0,this.flip[h]=c.flip||0,this.par.set([s*.62,c.rot===void 0?Math.random()*6.283:c.rot,c.tile||0,c.stretch||0],h*4),this.mix.set([c.add===void 0?0:c.add,c.glow||1,1],h*3),h}kill(t){this.life[t]=-1,this.col[t*4+3]=0}burst(t,e,i){for(let s=0;s<e;s++){let r=Math.random()*6.283,a=Math.acos(2*Math.random()-1),o=i.speed*(.25+Math.random()*1),l=i.dir||[0,0,0],c=i.jit||0;this.spawn([t.x+(Math.random()-.5)*c,t.y+(Math.random()-.5)*c,t.z+(Math.random()-.5)*c],[Math.sin(a)*Math.cos(r)*o+l[0]*(.5+Math.random()),Math.abs(Math.cos(a))*o*(i.up===void 0?1:i.up)+l[1]*(.5+Math.random()),Math.sin(a)*Math.sin(r)*o+l[2]],i.color,i.size*(.6+Math.random()*.8),i.ttl*(.5+Math.random()*.8),i.grav||0,i.drag||0,0,i)}}update(t,e=0){let i=this.pos,s=this.vel,r=this.col,a=0;for(let o=0;o<this.max;o++){if(this.life[o]<0)continue;this.life[o]+=t;let l=this.life[o]/this.ttl[o],c=o*3;if(l>=1){this.life[o]=-1,r[o*4+3]=0,i[c+1]=-99;continue}s[c+1]-=this.grav[o]*t;let h=Math.exp(-this.drag[o]*t);s[c]*=h,s[c+1]*=h,s[c+2]*=h;let u=this.amb[o],d=u?e+Math.sin(this.life[o]*2+o)*.1:0;i[c]+=(s[c]+d)*t,i[c+1]+=s[c+1]*t,i[c+2]+=(s[c+2]+(u?Math.cos(this.life[o]*1.7+o*2)*.06:0))*t,i[c+1]<.012&&s[c+1]<0&&this.par[o*4+2]>1&&(i[c+1]=.012,s[c]*=.82,s[c+2]*=.82,s[c+1]=0,this.spin[o]*=.8,this.flip[o]*=.9),this.par[o*4+1]+=this.spin[o]*t,this.par[o*4]=this.s0[o]*(1+this.grow[o]*this.life[o]),this.mix[c+2]=this.flip[o]?Math.cos(this.life[o]*this.flip[o]+o)*.85+.15:1,r[o*4+3]=this.base[o]*(u?Math.min(1,l*6)*Math.min(1,(1-l)*6):1-l*l),a=o+1}this.g.instanceCount=a,this.dirty.forEach(o=>{o.needsUpdate=!0})}clear(){this.life.fill(-1),this.g.instanceCount=0}dispose(){this.g.dispose(),this.mat.uniforms.map.value.dispose(),this.mat.dispose(),this.points.removeFromParent()}},Gb=()=>{let n=Zi(512,128,(t,e,i)=>{let s=as(41);t.fillStyle="#000",t.fillRect(0,0,e,i);for(let r=0;r<420;r++){let a=s()*i,o=s()*e,l=60+s()*380,c=.05+s()*.22;t.strokeStyle="rgba(255,255,255,"+c+")",t.lineWidth=.6+s()*3.2;for(let h of[0,-e])t.beginPath(),t.moveTo(o+h,a),t.lineTo(o+h+l,a+(s()-.5)*3),t.stroke()}},!1);return n.wrapS=Si,n},Yd=null,oh=()=>Yd||(Yd=Gb()),_l=class{constructor(t){this.scene=t,this.items=[],this.pool=[],this.mat=new Re(Object.assign({},vl,{side:ue,uniforms:{uC:{value:new Ft},uA:{value:1},uG:{value:1},uE:{value:0},uDark:{value:0},uS:{value:0},map:{value:oh()}},vertexShader:"attribute vec2 uv2; varying vec2 vU; void main(){ vU = uv2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uC; uniform float uA, uG, uE, uDark, uS; uniform sampler2D map; varying vec2 vU;
        void main(){ float x = clamp(vU.x, 0.0, 1.0), y = clamp(vU.y, 0.0, 1.0); float b = texture2D(map, vec2(x * .55 + uS, y)).r, al = pow(x, 1.25);
          float edge = 1.0 - smoothstep(.94, 1.0, y), core = exp(-pow((y - .9) / .055, 2.0)) * smoothstep(0.0, .45, x), body = smoothstep(.3, .92, y) * edge;
          float br = smoothstep(.18 + (1.0 - x) * .5 + uE, .55 + (1.0 - x) * .4 + uE, b + y * .28 + x * .18);
          float w = body * br * al * (1.0 - uE), k = core * al * (1.0 - uE * uE);
          vec3 lit = uC * w * .26 * uG + mix(uC, vec3(1.0), .7) * k * 1.4 * uG; float ink = uDark * clamp(w * 1.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(lit, vec3(.012, .008, .02) * ink + uC * (k * 1.5 + w * (1.0 - br) * .3) * uG, uDark) * uA, clamp(mix(w * .2 + k * .5, ink * .74, uDark), 0.0, 1.0) * uA); }`}))}add(t,e,i,s={}){let r=i.length+2,a=new ve;a.setAttribute("position",new Yt(new Float32Array(r*6),3).setUsage(ea)),a.setAttribute("uv2",new Yt(new Float32Array(r*4),2).setUsage(ea));let o=[];for(let u=0;u<r-1;u++){let d=u*2;o.push(d,d+1,d+2,d+1,d+3,d+2)}a.setIndex(o),a.setDrawRange(0,0);let l=this.pool.pop()||this.fresh(),c=l.uniforms;c.uC.value.set(s.color===void 0?16777215:s.color),c.uA.value=s.a||1,c.uG.value=s.glow||1,c.uDark.value=s.dark?1:0,c.uE.value=0,c.uS.value=Math.random();let h=new Mt(a,l);h.frustumCulled=!1,h.renderOrder=5,this.scene.add(h),this.items.push({f:t,clip:e,pts:i,mesh:h,stop:s.stop,tail:s.tail||.15,tau:i[0].t,e:0,wo:new P,wi:new P,cool:this.next=!this.next})}fresh(){let t=this.mat.clone();return t.uniforms.map.value=oh(),t}update(t,e=t){for(let i=this.items.length-1;i>=0;i--){let s=this.items[i],r=s.f,a=s.pts;s.tau=r.curName===s.clip&&r.cur?r.cur.time:s.tau+t;let o=Math.min(s.tau,s.stop,a[a.length-1].t);(s.tau>o+1e-4||r.curName===s.clip&&r.cur&&r.cur.paused)&&(s.e+=Math.max(t,e*.55)/.2),s.mesh.material.uniforms.uE.value=Math.min(1,s.e);let l=Math.max(a[0].t,s.tau-s.tail,s.tau>o?o-s.tail+(s.tau-o)*1.2:-1);if(l>=o-1e-4||s.e>=1){s.tau>a[0].t+.01?(this.scene.remove(s.mesh),s.mesh.geometry.dispose(),this.pool.push(s.mesh.material),this.items.splice(i,1)):s.mesh.geometry.setDrawRange(0,0);continue}let c=p=>{let m=0;for(;m<a.length-2&&a[m+1].t<p;)m++;let g=a[m],b=a[m+1],y=Math.max(0,Math.min(1,(p-g.t)/(b.t-g.t||1)));return[g.o.clone().lerp(b.o,y),g.i.clone().lerp(b.i,y)]},h=[c(l)];for(let p of a)p.t>l&&p.t<o&&h.push([p.o,p.i]);h.push(c(o));let u=r.root.matrixWorld,d=s.mesh.geometry.attributes.position.array,f=s.mesh.geometry.attributes.uv2.array,x=h.length;for(let p=0;p<x;p++){s.wo.copy(h[p][0]).applyMatrix4(u),s.wi.copy(h[p][1]).applyMatrix4(u),d.set([s.wi.x,s.wi.y,s.wi.z,s.wo.x,s.wo.y,s.wo.z],p*6);let m=p/(x-1);f.set([m,0,m,1],p*4)}s.mesh.geometry.attributes.position.needsUpdate=!0,s.mesh.geometry.attributes.uv2.needsUpdate=!0,s.mesh.geometry.setDrawRange(0,(x-1)*6)}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.items.length=0,this.pool.forEach(t=>t.dispose()),this.pool.length=0}warm(){let t=this.pool.pop()||this.fresh();return this.pool.push(t),[t]}},Vb=()=>Zi(256,256,(n,t,e)=>{n.translate(t/2,e/2);for(let i=0;i<26;i++){let s=96+i*.9,r=.05+i*.012;n.strokeStyle="rgba(255,255,255,"+r+")",n.lineWidth=26-i,n.lineCap="round",n.beginPath(),n.arc(-18+i*.5,0,s,-1.15,1.15),n.stroke()}}),ah=n=>Zi(256,256,(t,e,i)=>{let s=as(n);t.fillStyle="#0b0908",t.translate(e/2,i/2);for(let r=0;r<26;r++){let a=s()*6.283,o=s()*s()*80,l=26*(1-o/110)*(.4+s());t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,l*1.5,l*(.5+s()*.4),a,0,6.283),t.fill()}for(let r=0;r<46;r++){let a=s()*6.283,o=50+s()*72;t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,2+s()*8,1+s()*3,a,0,6.283),t.fill()}}),Jd=n=>Zi(512,512,(t,e)=>{let i=as(n);t.translate(e/2,e/2);for(let r=0;r<22;r++){let a=r/22*6.283+(i()-.5)*.25,o=r%5===0?236:70+i()*120,l=r%5===0?.034:.02+i()*.03,c=t.createLinearGradient(0,0,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.6,"rgba(255,255,255,.7)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(Math.cos(a-1.57)*o*l,Math.sin(a-1.57)*o*l),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.lineTo(Math.cos(a+1.57)*o*l,Math.sin(a+1.57)*o*l),t.fill()}let s=t.createRadialGradient(0,0,0,0,0,62);s.addColorStop(0,"#fff"),s.addColorStop(.4,"rgba(255,255,255,.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(-90,-90,180,180)}),Wb=()=>Zi(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"#fff"),i.addColorStop(.2,"rgba(255,255,255,.55)"),i.addColorStop(.5,"rgba(255,255,255,.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),qb=()=>Zi(512,64,(n,t,e)=>{for(let i=0;i<3;i++){let s=[12,5,2][i],r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,255,255,"+[.25,.7,1][i]+")"),r.addColorStop(.72,"rgba(255,255,255,"+[.25,.8,1][i]+")"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.beginPath(),n.moveTo(0,e/2),n.quadraticCurveTo(t*.6,e/2-s*2,t,e/2),n.quadraticCurveTo(t*.6,e/2+s*2,0,e/2),n.fill()}}),Xb=()=>Zi(512,512,(n,t,e)=>{let i=as(3);n.translate(t/2,e/2);for(let s=0;s<130;s++){let r=196+i()*46,a=i()*6.283,o=.3+i()*1.5;n.strokeStyle="rgba(255,255,255,"+(.06+i()*.26)+")",n.lineWidth=.8+i()*5,n.beginPath(),n.arc(0,0,r,a,a+o),n.stroke()}}),Zd=n=>Zi(512,512,(t,e,i)=>{let s=as(n);t.translate(e/2,i/2);let r=(o,l,c,h,u,d)=>{let f=o,x=l;t.lineCap="round";for(let p=0;p<d;p++){c+=(s()-.5)*.8;let m=h/d,g=f+Math.cos(c)*m,b=x+Math.sin(c)*m;t.lineWidth=Math.max(.6,u*(1-p/d)),t.beginPath(),t.moveTo(f,x),t.lineTo(g,b),t.stroke(),u>2&&s()<.42&&r(g,b,c+(s()<.5?-1:1)*(.5+s()*.6),h*.38,u*.55,4),f=g,x=b}},a=9;for(let[o,l]of[["rgba(255,255,255,.2)",3],["rgba(10,7,6,.92)",0]]){let c=s;t.save(),t.translate(l*.6,l),t.strokeStyle=o;let h=as(n+5);for(let u=0;u<a;u++)r(Math.cos(u/a*6.283)*8,Math.sin(u/a*6.283)*8,u/a*6.283+(h()-.5)*.4,130+h()*110,9,9);t.restore()}t.fillStyle="rgba(10,7,6,.85)",t.beginPath();for(let o=0;o<11;o++){let l=o/11*6.283,c=16+s()*18;t.lineTo(Math.cos(l)*c,Math.sin(l)*c)}t.fill()}),Kb={ring:1,crack:1},$d={splat:1,crack:1,gash:1},Ml=class{constructor(t){this.scene=t,this.items=[],this.pool={},this.tex={crescent:Vb(),ring:Xb(),flare:Wb(),cut:qb(),star:[Jd(5),Jd(23)],splat:[ah(7),ah(31),ah(113)],crack:[Zd(3),Zd(57)]},this.tex.gash=this.tex.cut,this.plane=new ye(1,1),this.tex.blob=Zi(128,128,(e,i,s)=>{let r=e.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(0,0,0,.6)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(0,0,i,s)})}add(t,e,i={}){let s=this.mat(t,!!i.front),r=this.tex[t];s.map=Array.isArray(r)?r[Math.random()*r.length|0]:r,s.color.set(i.color===void 0?16777215:i.color).multiplyScalar($d[t]?1:i.glow||1.8),s.opacity=0;let a=new Mt(this.plane,s),o=!!Kb[t];a.position.copy(e),a.renderOrder=t==="splat"?3:t==="crack"?-8:6,o&&(a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.283),a.scale.setScalar(.001),this.scene.add(a);let l=i.follow;this.items.push({mesh:a,kind:t,follow:l,fx0:l?l.x+l.kx:0,px:e.x,t:-(i.delay||0),ttl:i.ttl||.3,s0:i.s0===void 0?.3:i.s0,s1:i.s1||1.2,sx:i.sx||1,thin:i.thin||0,roll:i.roll===void 0?Math.random()*6.283:i.roll,a:i.a===void 0?1:i.a,hold:i.hold||0,flat:o})}mat(t,e){let i=t+(e?"F":""),s=this.pool[i]||(this.pool[i]=[]),r=this.tex[t],a=s.pop()||new Ae({map:Array.isArray(r)?r[0]:r,transparent:!0,depthWrite:!1,depthTest:!e,blending:$d[t]?In:xi,side:ue});return a.userData.key=i,a}give(t){(this.pool[t.userData.key]||(this.pool[t.userData.key]=[])).push(t)}warm(){let t=[];for(let e of["crescent","ring","splat","star","flare","cut","crack","gash"])for(let i of[!1,!0]){let s=this.mat(e,i);this.give(s),t.push(s)}return t}update(t,e){for(let i=this.items.length-1;i>=0;i--){let s=this.items[i];if(s.t+=t,s.t<0)continue;let r=s.t/s.ttl;if(r>=1){this.scene.remove(s.mesh),this.give(s.mesh.material),this.items.splice(i,1);continue}let a=1-Math.pow(1-r,4),o=s.s0+(s.s1-s.s0)*a;s.mesh.scale.set(o*s.sx,o*(s.kind==="cut"||s.kind==="gash"?.125:1)*(s.thin?Math.max(.02,1-r*s.thin):1),1);let l=s.hold?Math.min(1,(1-r)/(1-s.hold)):s.kind==="splat"?Math.min(1,(1-r)*2.2):1-r*r;s.mesh.material.opacity=s.a*l,s.follow&&(s.mesh.position.x=s.px+(s.follow.x+s.follow.kx-s.fx0)),s.flat||(s.mesh.quaternion.copy(e.quaternion),s.mesh.rotateZ(s.roll))}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.material.dispose();this.items.length=0;for(let t in this.pool)this.pool[t].forEach(e=>e.dispose());this.pool={},new Set(Object.values(this.tex).flat()).forEach(t=>t.dispose())}},wl=class{constructor(t){this.scene=t,this.items=[],this.t={value:0}}mk(t,e,i={}){return new Re(Object.assign({},vl,{side:ue,uniforms:Object.assign({uT:this.t,map:{value:oh()},uK:{value:0},uC:{value:new Ft(16777215)},uC2:{value:new Ft(16777215)}},e),vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vD; uniform float uT, uK; uniform vec3 uC, uC2; uniform sampler2D map; ${jd} ${t}`},i))}push(t,e,i){t.frustumCulled=!1,t.renderOrder=6,this.scene.add(t);let s={mesh:t,t:0,ttl:e,fn:i};return this.items.push(s),i(0,0,s),s}wind(t,e,i,s,r={}){let o=r.n||4,l=Math.sign(e-t)||1,c=Math.abs(e-t);for(let h=0;h<o;h++){let u=new ve,d=new Float32Array(264),f=new Float32Array(176),x=[],p=h/o*6.283+(r.ph||0),m=(r.r||.42)*(.75+h%3*.22),g=(r.w||.13)*(1.3-h%2*.5),b=r.turns||1.35;for(let v=0;v<44;v++){let w=v/43,S=p+w*6.283*b,_=m*(.35+.65*Math.sin(Math.min(1,w*1.35)*Math.PI*.72));for(let M of[0,1]){let R=_+(M-.5)*g*Math.sin(w*Math.PI);d.set([t+l*c*(w+(M-.5)*.03),i+Math.sin(S)*R,Math.cos(S)*R],(v*2+M)*3),f.set([w,M],(v*2+M)*2)}if(v){let M=v*2;x.push(M-2,M-1,M,M-1,M+1,M)}}u.setAttribute("position",new Yt(d,3)),u.setAttribute("uv",new Yt(f,2)),u.setIndex(x);let y=this.mk("void main(){ float hd = uK * 1.75, x = vU.x; float a = smoothstep(hd, hd - .06, x) * smoothstep(hd - .85, hd - .1, x); float b = texture2D(map, vec2(x * 1.1 - uT * .9, vU.y)).r; float e = sin(vU.y * 3.1416); a *= e * smoothstep(.12, .5, b + e * .22) * (1.0 - smoothstep(.75, 1.0, uK)) * smoothstep(.7, 1.9, vD); gl_FragColor = vec4(mix(uC * .75, vec3(.92, .98, 1.0), b * b * .5) * a * .85, a * .3); }");y.uniforms.uC.value.set(s),this.push(new Mt(u,y),(r.ttl||.7)+h*.05,v=>{y.uniforms.uK.value=v})}}lance(t,e,i,s={}){let r=this.mk("void main(){ float x = vU.x, y = abs(vU.y - .5) * 2.0; float hd = min(1.0, uK * 5.0), fo = 1.0 - smoothstep(.35, 1.0, uK); float n = nn(vec2(x * 7.0 - uT * 16.0, vU.y * 5.0)), taper = smoothstep(0.0, .16, x) * (1.0 - smoothstep(.86, 1.0, x)); float w = (.5 + n * .3) * taper * fo; float core = 1.0 - smoothstep(w * .22, w * .4 + .001, y), body = 1.0 - smoothstep(w * .35, w + .001, y); float a = smoothstep(hd, hd - .04, x); float s = smoothstep(.45, .8, texture2D(map, vec2(x * 1.4 - uT * 3.0, vU.y)).r + .2) * (1.0 - y) * fo; gl_FragColor = vec4((vec3(1.0, .96, .86) * core * 1.9 + uC * body * 1.3 + uC * s * .6) * a, (core * .5 + body * .2) * a); }");r.uniforms.uC.value.set(i);let a=e.clone().sub(t),o=a.length(),l=new ye(o,s.w||.75,1,1),c=new Mt(l,r);c.position.copy(t).lerp(e,.5),c.quaternion.setFromUnitVectors(new P(1,0,0),a.normalize());let h=new Mt(l,r);h.rotation.x=Math.PI/2,h.frustumCulled=!1,h.renderOrder=6,c.add(h),this.push(c,s.ttl||.55,u=>{r.uniforms.uK.value=u})}splash(t,e={}){let i=e.h||1.8,s=e.r||.45,r=new Me,a=[];r.position.copy(t);for(let[o,l,c,h,u]of[[.55,1.55,.5,0,0],[.35,.95,.74,.04,3],[.2,.16,1.25,.16,7]]){let d=this.mk("uniform float uS; void main(){ float x = vU.x * 6.283, y = vU.y; float n = nn(vec2(vU.x * 14.0 + uS, y * 2.6 - uK * 3.4)) * .6 + nn(vec2(vU.x * 34.0 + uS, y * 6.0 - uK * 6.0)) * .4; float top = .62 + .38 * nn(vec2(vU.x * 9.0 + uS, uS)); float a = smoothstep(top, top - .3, y + (n - .5) * .35) * smoothstep(.24 + uK * .5, .6 + uK * .38, n + .22 * (1.0 - y)); a *= 1.0 - smoothstep(.55, 1.0, uK); vec3 c = mix(vec3(.20, .30, .48), vec3(.92, .97, 1.0), smoothstep(.45, .8, n + y * .15)); gl_FragColor = vec4(c * a * .9, a * .75); }",{uS:{value:u*1.7}}),f=new ni(1,1,1,30,6,!0);f.translate(0,.5,0);let x=new Mt(f,d);x.frustumCulled=!1,x.renderOrder=6,r.add(x),a.push([x,d,o,l,c,h])}r.geometry={dispose:()=>a.forEach(o=>{o[0].geometry.dispose(),o[1].dispose()})},r.material={dispose(){}},this.push(r,e.ttl||1.1,o=>{for(let[l,c,h,u,d,f]of a){let x=Math.max(0,Math.min(1,(o-f)/(1-f))),p=Math.sin(Math.min(1,x*1.12)*Math.PI*.86),m=s*(h+(u-h)*(1-Math.pow(1-x,2.4)));l.visible=x>0,l.scale.set(m,Math.max(.01,i*d*p),m),c.uniforms.uK.value=x}})}pillar(t,e,i={}){let s=i.h||1.8,r=i.w||.8,a=new Me;a.position.copy(t);for(let[o,l,c,h,u]of[[0,.1,-.12,1.12,1.35],[1,0,0,1,1],[2,-.07,.1,.74,.6]]){let d=this.mk(`uniform float uS, uL; void main(){ float y = vU.y, X = (vU.x - .5) * 2.0, up = 1.0 - pow(1.0 - min(1.0, uK * 3.4), 3.0), fo = smoothstep(.3, 1.0, uK); X += (nn(vec2(y * 1.7 - uT * 2.6, uS)) - .5) * .5 * y + (nn(vec2(y * 5.0 - uT * 5.0, uS + 4.0)) - .5) * .16 * y;
        float w = (.3 + .5 * exp(-y * 9.0)) * (1.0 - y * .5), e = abs(X) / w; float s = nn(vec2(X * 6.0 + uS, y * 1.5 - uT * 7.5)) * .6 + nn(vec2(X * 15.0 + uS, y * 3.0 - uT * 13.0)) * .4;
        float env = exp(-e * e * 1.7), top = smoothstep(up, up - .5, y + (s - .5) * .7), f = env * top, k = smoothstep(.2 + fo * .55, .62 + fo * .5, s * .62 + env * .5) * f, c = pow(env, 4.0) * top * smoothstep(.3, .75, s + .3 * (1.0 - y)) * (1.0 - fo), ft = exp(-y * 14.0) * exp(-X * X * 3.0) * (1.0 - fo);
        float edge = smoothstep(1.0, .75, abs(vU.x - .5) * 2.0); vec3 r = uL < .5 ? mix(vec3(.16, .01, .02), uC * .55, s) * k : uL < 1.5 ? uC * k * 1.25 + vec3(1.3, .5, .18) * c * .9 : vec3(1.7, 1.05, .62) * c + uC * k * .6; r += uC * ft * .5;
        gl_FragColor = vec4(r * edge, (uL < .5 ? .5 : uL < 1.5 ? .34 : .12) * k * edge); }`,{uS:{value:Math.random()*90},uL:{value:o}});d.uniforms.uC.value.set(e);let f=new ye(r*u,s*h);f.translate(l,s*h/2,c);let x=new Mt(f,d);x.frustumCulled=!1,x.renderOrder=6,a.add(x)}a.geometry={dispose:()=>a.children.forEach(o=>{o.geometry.dispose(),o.material.dispose()})},a.material={dispose(){}},this.push(a,i.ttl||.7,o=>{for(let l of a.children)l.material.uniforms.uK.value=o;this.cam&&(a.rotation.y=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z))})}aura(t,e,i){let s=this.mk("void main(){ vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); float n = nn(vec2(p.x * 3.2, p.y * 3.0 - uT * 2.3)) * .6 + nn(vec2(p.x * 7.5 + 3.0, p.y * 6.5 - uT * 4.1)) * .4; float w = .46 * sqrt(max(0.0, 1.0 - p.y)) * (.72 + .28 * smoothstep(0.0, .15, p.y)) + (n - .5) * .5 * p.y; float d = abs(p.x) - w; float edge = exp(-abs(d) * 9.0) * smoothstep(.98, .5, p.y + (1.0 - n) * .4), in_ = smoothstep(0.0, -.35, d) * smoothstep(1.0, .3, p.y); float a = (edge * n * n * .8 + in_ * n * .4) * smoothstep(0.0, .06, p.y) * uK; gl_FragColor = vec4(mix(uC2, uC, smoothstep(.25, .8, n)) * a * 1.5, a * .3); }");s.uniforms.uC.value.set(e),s.uniforms.uC2.value.set(i||e);let r=new ye(1.05,1.75);r.translate(0,.84,0);let a=new Mt(r,s),o={k:0,want:0};return this.push(a,1e9,(l,c)=>{if(o.k+=(o.want-o.k)*(1-Math.exp(-5*c)),s.uniforms.uK.value=o.k*.5,a.visible=o.k>.01,t.shU&&(t.shU.uK.value=o.k,t.shU.uT.value=this.t.value,t.shell.visible=o.k>.02),!this.cam)return;let h=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z),u=t.conf.scale;a.scale.setScalar(u*1.12),a.rotation.y=h,a.position.set(t.x+t.kx-Math.sin(h)*.7,0,t.z-Math.cos(h)*.7)}),this.items[this.items.length-1].mesh.renderOrder=1,o}dome(t,e,i={}){let s=new Re(Object.assign({},vl,{side:ue,uniforms:{uT:this.t,uK:{value:0},uC:{value:new Ft(e)}},vertexShader:"varying vec3 vN, vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN, vV, vP; uniform float uT, uK; uniform vec3 uC; ${jd} void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6), an = atan(vP.z, vP.x); float s = nn(vec2(an * 3.0 + 9.0, vP.y * 2.2 - uT * 1.6)) * .55 + nn(vec2(an * 9.0, vP.y * 7.0 - uT * 3.2)) * .45; float a = f * smoothstep(.38 + uK * .4, .78 + uK * .3, s + f * .22) * smoothstep(.8, .12, vP.y) * (1.0 - uK); gl_FragColor = vec4(uC * a * 1.5, a * .12); }`})),r=new Mt(new ci(1,28,16,0,6.2832,0,1.7),s);r.position.copy(t),this.push(r,i.ttl||.45,a=>{s.uniforms.uK.value=a,r.scale.setScalar((i.s0||.2)+((i.s1||1.6)-(i.s0||.2))*(1-Math.pow(1-a,3)))})}update(t,e){this.t.value+=t,this.cam=e;for(let i=this.items.length-1;i>=0;i--){let s=this.items[i];s.t+=t,s.t>=s.ttl?(this.kill(s),this.items.splice(i,1)):s.fn(s.t/s.ttl,t,s)}}drop(){for(let t=this.items.length-1;t>=0;t--)this.items[t].ttl<1e8&&(this.kill(this.items[t]),this.items.splice(t,1))}kill(t){t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose()}warm(t){let e=this.items.length,i=new P(0,-9,0),s=new P(1,-9,0);return this.wind(0,1,-9,0,{n:1}),this.lance(i,s,0),this.pillar(i,0),this.dome(i,0),this.splash(i),()=>{this.items.splice(e).forEach(r=>this.kill(r))}}clear(){this.items.forEach(t=>this.kill(t)),this.items.length=0}};var lh=.15,Sl=16,Qd=.755,ch=.849,tf=.74,jb=(n,t=1)=>new Ft(n).multiplyScalar(t),mn={peak:{yh:.42,floor:"peak",tint:[1,.96,.9],far:6.2,sun:[2,1.5,-2.6],sunC:16763274,sunI:1.9,sky:16771535,gnd:9071184,amb:1.35,rim:[1.5,.82,.38],shadow:[.16,.09,.07],shA:.5,fx:"leaf",sh:[.95,.95,1.06],hi:[1.05,1,.94],sat:1.06,con:1.05,refl:0},bamboo:{yh:.55,floor:"bamboo",tint:[.8,.92,1.08],far:5,sun:[1.3,3,-2.2],sunC:11128063,sunI:1.6,sky:9417436,gnd:2768714,amb:1.15,rim:[.55,.95,1.6],shadow:[.008,.014,.02],shA:.5,fx:"fly",night:1,sh:[.9,1,1.12],hi:[.97,1,1.06],sat:1.05,con:1.04,refl:0},arena:{yh:.46,floor:"arena",tint:[1,.98,.97],far:7,sun:[-2.4,3.2,1.9],sunC:16773336,sunI:1.65,sky:15397631,gnd:12034188,amb:1.3,rim:[1.1,.98,.86],shadow:[.18,.13,.16],shA:.44,fx:"petal",sh:[.94,.95,1.06],hi:[1.04,1,.96],sat:1.14,con:1.1,refl:.04},pavilion:{yh:.45,floor:"pavilion",tint:[.95,1,1.12],far:4.6,sun:[2.3,2.6,-2.4],sunC:12374271,sunI:1.7,sky:10466012,gnd:2828860,amb:1.1,rim:[.75,1,1.7],shadow:[.01,.01,.018],shA:.5,fx:"none",night:1,sh:[.92,.97,1.12],hi:[.98,1,1.05],sat:1,con:1.05,refl:.5},valley:{yh:.55,floor:"hall",tint:[1,1,1.02],far:5.4,sun:[-1.8,3,1.2],sunC:16774378,sunI:1.25,sky:15791359,gnd:11120832,amb:1.5,rim:[1,1.02,1.1],shadow:[.2,.22,.33],shA:.4,fx:"snow",sh:[.96,.98,1.05],hi:[1,1,1.01],sat:1.05,con:1.04,refl:.03},hall:{yh:.56,floor:"hall",tint:[.95,.96,1],far:7.6,sun:[-2,2.9,1.4],sunC:15922687,sunI:1.35,sky:15133946,gnd:10134198,amb:1.4,rim:[.95,1,1.15],shadow:[.17,.19,.3],shA:.46,fx:"snow",sh:[.95,.97,1.06],hi:[1,1,1.02],sat:1.04,con:1.07,refl:.05}},El="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",Ei=n=>()=>(n=(n*9301+49297)%233280)/233280;function ki(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ye(i);return s.colorSpace=_e,s.anisotropy=4,s}var Tl=class{constructor(t,e,i,s,r,a={}){this.scene=t,this.A=mn[e]||mn.arena,this.key=mn[e]?e:"arena",this.group=new Me,t.add(this.group),this.wind={value:0},this.time={value:0},this.gust=0,this.cut=[],this.flames=[],this.opt=a,this.backdrop(i,r),this.ground(s,i),this.mist();let o=this["p_"+this.key];o&&!a.bare&&o.call(this)}backdrop(t,e){let i=this.A,s=f=>{f.wrapS=f.wrapT=Ss,f.colorSpace=_e,f.generateMipmaps=!0,f.minFilter=Ni,f.anisotropy=4,f.needsUpdate=!0};s(t),e&&e!==t&&s(e);let r=5,a=Math.PI/r,o=Math.tan(a)*Sl,l=.7,c=.2,h=[],u=Math.tan(a)/Qd;for(let f=0;f<r;f++){let x=f<=r/2?f:f-r,p=tf+(i.yh+l)*ch*Sl,m=tf-(1-i.yh+c)*ch*Sl,g=new ye(o*2,p-m),b=x*a*2,y=g.attributes.uv,v=new Float32Array(y.count*3);for(let w=0;w<y.count;w++){let S=y.getX(w),_=.5+(S-.5)*u;v.set([x?1:0,Math.abs(x)===1?x>0?S:1-S:1,1-_],w*3),y.setXY(w,x?(lh+(Math.abs(x)===2?1-S:S)*u)/(u+2*lh):_,y.getY(w)>.5?1+l:-c)}g.setAttribute("aE",new Yt(v,3)),g.translate(0,(m+p)/2,-Sl),g.rotateY(-b),h.push(g)}this.bgU={map:{value:t},side:{value:e||t},uBias:{value:0},uMul:{value:new P(1,1,1)}};let d=new Re({uniforms:this.bgU,depthWrite:!1,side:ue,vertexShader:"attribute vec3 aE; varying vec3 vE; varying vec2 vU; void main(){ vU = uv; vE = aE; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; varying vec3 vE; uniform sampler2D map, side; uniform float uBias; uniform vec3 uMul;
        // \uD750\uB9B4\uC218\uB85D \uB0AE\uC740 \uB2E8\uACC4 \uD558\uB098\uB9CC \uC77D\uC73C\uBA74 \uB124\uBAA8\uB09C \uCE78\uC774 \uBCF4\uC600\uB2E4: \uADF8 \uB2E8\uACC4\uC758 \uD55C \uCE78 \uAC70\uB9AC\uB85C \uC544\uD649 \uACF3\uC744 \uC77D\uC5B4 \uD3C9\uADE0 \uB0B8\uB2E4
        vec3 tl(sampler2D t, vec2 u, float l){ if (l < 1.2) return textureLod(t, u, l).rgb; vec2 d = exp2(l) / vec2(textureSize(t, 0)) * smoothstep(1.2, 2.2, l) * .95; vec3 c = textureLod(t, u, l).rgb * 4.0; c += (textureLod(t, u + vec2(d.x, 0.0), l).rgb + textureLod(t, u - vec2(d.x, 0.0), l).rgb + textureLod(t, u + vec2(0.0, d.y), l).rgb + textureLod(t, u - vec2(0.0, d.y), l).rgb) * 2.0; c += textureLod(t, u + d, l).rgb + textureLod(t, u - d, l).rgb + textureLod(t, u + vec2(d.x, -d.y), l).rgb + textureLod(t, u + vec2(-d.x, d.y), l).rgb; return c / 16.0; }
        vec3 px(sampler2D t, float u, float lod){ float q = max(0.0, vU.y - 1.0); vec3 c = q < .15 ? tl(t, vec2(u, 1.0 - abs(1.0 - vU.y)), max(0.0, lod + min(4.0, q * 34.0))) : vec3(0.0); if (vU.y > .9) c = mix(c, (textureLod(side, vec2(.35, .86), 7.0).rgb + textureLod(side, vec2(.65, .86), 7.0).rgb) * .5, smoothstep(-.1, .12, vU.y - 1.0)); return c; }
        void main(){ const float L = ${lh.toFixed(3)}, K = ${u.toFixed(5)}, T = K + 2.0 * L, E = (1.0 - K) * .5; vec3 c;
          vec2 sz = vec2(textureSize(map, 0)), gx = dFdx(vU) * sz, gy = dFdy(vU) * sz; float lod = .5 * log2(max(dot(gx, gx), dot(gy, gy)) + 1e-9) + uBias;   // \uB2E8\uACC4\uB294 \uD654\uBA74 \uD06C\uAE30\uB85C \uD55C \uBC88\uB9CC \uAD6C\uD55C\uB2E4(textureGrad \uB97C \uAC08\uB798\uB9C8\uB2E4 \uBD80\uB974\uBA74 \uB290\uB9AC\uB2E4)
          if (vE.x > .5) c = px(side, vU.x, lod + log2(T)); else { const float W = .05; float r = smoothstep(1.0 - E - L - .01, 1.0 - E - L + W, vU.x), l = 1.0 - smoothstep(E + L - W, E + L + .01, vU.x), s = max(r, l); vec3 a = vec3(0.0), b = vec3(0.0); if (s < 1.0) a = px(map, vU.x, lod); if (s > 0.0) b = px(side, r > l ? max(.002, (vU.x - (1.0 - E - L)) / T) : min(.998, (L + K + vU.x - E) / T), lod); c = mix(a, b, s); }   // \uB450 \uADF8\uB9BC\uC744 \uD3ED\uC744 \uB450\uACE0 \uC11E\uB294\uB2E4(\uB531 \uC798\uB77C \uC774\uC73C\uBA74 \uD750\uB9B4 \uB54C \uC138\uB85C \uC774\uC74C\uB9E4\uAC00 \uBCF4\uC600\uB2E4)
        gl_FragColor = vec4(c * uMul, 1.0); }`});this.bg=new Mt(Fn(h),d),this.bg.renderOrder=-20,this.bg.frustumCulled=!1,this.group.add(this.bg)}ground(t,e){let i=this.A;t.wrapS=t.wrapT=Si,t.colorSpace=_e,t.anisotropy=8,this.gU={map:{value:t},plate:{value:e},uTint:{value:new P(...i.tint)},uFar:{value:i.far},uRefl:{value:i.refl},uYh:{value:i.yh},uGlow:{value:new he(0,0,0,0)},uGlowC:{value:new P}};let s=new Re({uniforms:this.gU,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); w.xz *= 1.0 + 2.4 * smoothstep(-.05, .45, dot(w.xz, normalize(cameraPosition.xz + vec2(0.0, 1e-4))) / max(length(w.xz), 1e-4)); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D map, plate; uniform vec3 uTint, uGlowC; uniform vec4 uGlow; uniform float uFar, uRefl, uYh; ${El}
        void main(){ vec2 p = vW.xz, cd = normalize(cameraPosition.xz + vec2(0.0, 1e-4)); float r = dot(p, cd) > 0.0 ? abs(p.x * cd.y - p.y * cd.x) : length(p), n = nn(p * 1.3) * .6 + nn(p * 3.7) * .4; vec3 c = texture2D(map, vec2(p.x, -p.y) / 7.0 + .5).rgb * uTint;
          c *= .93 + .16 * nn(p * .55 + 4.0);
          if (uRefl > 0.0) { vec3 v = normalize(vW - cameraPosition); vec3 q = vec3(v.x, -v.y, v.z); float k = max(.12, -q.z); vec2 uv = vec2(.5 + q.x / k / (2.0 * ${Qd}), 1.0 - uYh + q.y / k / ${ch}); float f = pow(1.0 - abs(v.y), 3.0); uv += (n - .5) * .03; vec3 rf = vec3(0.0); for (int i = -2; i <= 2; i++) rf += min(texture2D(plate, uv + vec2(0.0, float(i) * .05 + (n - .5) * .08), 4.6).rgb, vec3(.34)); c += rf * .2 * uRefl * f * (.55 + .9 * n); }   // \uB2EC\uC774 \uB3D9\uADF8\uB780 \uC5BC\uB8E9\uC73C\uB85C \uBE44\uCE58\uC9C0 \uC54A\uAC8C \uC138\uB85C\uB85C \uAE38\uAC8C \uBC88\uC9C4\uB2E4
          float g = uGlow.w * exp(-dot(vW - uGlow.xyz, vW - uGlow.xyz) * 1.6); c += uGlowC * g * (c + .12);
          float a = 1.0 - smoothstep(uFar * .52, uFar, r + (n - .5) * 1.9); gl_FragColor = vec4(c, a); }`}),r=new An(i.far*1.25,48);r.rotateX(-Math.PI/2),this.floor=new Mt(r,s),this.floor.renderOrder=-10,this.group.add(this.floor);let a=new kr({color:new Ft(...i.shadow),opacity:i.shA,depthWrite:!1}),o=new ye(11,9);o.rotateX(-Math.PI/2),this.sh=new Mt(o,a),this.sh.position.y=.002,this.sh.receiveShadow=!0,this.sh.renderOrder=-9,this.group.add(this.sh)}mist(){let t={peak:[1,.9,.8,.34],bamboo:[.42,.6,.8,.34],arena:[1,.97,.95,.1],pavilion:[.45,.55,.8,.22],valley:[.95,.97,1,.32],hall:[.9,.93,1,.3]}[this.key],e=new Re({transparent:!0,depthWrite:!1,side:ue,uniforms:{uT:this.time,uN:{value:2},uC:{value:new he(...t)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS, vD; void main(){ vU = uv; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vS, vD; uniform float uT, uN; uniform vec4 uC; ${El} void main(){ vec2 p = vec2(vU.x * 5.0 + uT * (.05 + .03 * vS) + vS * 9.0, vU.y * 1.6 - uT * .02); float n = nn(p) * .55 + nn(p * 2.3 + 3.0) * .3 + nn(p * 5.1) * .15; float a = smoothstep(.3, .8, n) * smoothstep(0.0, .22, vU.y) * smoothstep(1.0, .35, vU.y) * smoothstep(0.0, .2, vU.x) * smoothstep(1.0, .8, vU.x) * smoothstep(uN * .98, uN * 1.3 + .2, vD); gl_FragColor = vec4(uC.rgb, uC.a * a); }`}),i=[[0,-2.6,11,1.5,0],[0,-4.4,15,2.3,0],[-3.6,-1.2,7,1.1,.9],[3.6,-1.2,7,1.1,-.9]].map(([s,r,a,o,l],c)=>{let h=new ye(a,o);return h.translate(0,o*.36,0),h.rotateY(l),h.translate(s,0,r),h.setAttribute("aS",new Yt(new Float32Array(4).fill(c),1)),h});this.fog=new Mt(Fn(i),e),this.fog.renderOrder=1,this.group.add(this.fog)}toon(t,e=16777215,i={}){return new hi(Object.assign({map:t,color:e},i))}solid(t,e,i=!0){let s=new Mt(Fn(t),e);return s.castShadow=i,this.group.add(s),s}bark(t,e,i){return ki(128,256,(s,r,a)=>{let o=Ei(11);s.fillStyle=t,s.fillRect(0,0,r,a);for(let l=0;l<260;l++){let c=o()*r,h=o()*a,u=14+o()*70;s.strokeStyle=o()<.55?e:i,s.globalAlpha=.1+o()*.28,s.lineWidth=1+o()*3,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c+(o()-.5)*10,h+u/2,c+(o()-.5)*8,h+u),s.stroke()}})}cyl(t,e,i,s,r,a=0,o=10){let l=new ni(s,i,r,o,1);return l.translate(t,a+r/2,e),l}box(t,e,i,s,r,a,o=0){let l=new qi(s,r,a);return l.rotateY(o),l.translate(t,e,i),l}cloth(t,e,i=1){let s=t.map(([l,c,h,u,d,f],x)=>{let p=new ye(u,d,6,18);p.translate(0,-d/2,0);let m=p.attributes.position.count,g=new Float32Array(m),b=new Float32Array(m).fill(x*1.7);for(let y=0;y<m;y++)g[y]=-p.attributes.position.getY(y);return p.setAttribute("aH",new Yt(g,1)),p.setAttribute("aP",new Yt(b,1)),p.rotateY(f||0),p.translate(l,c,h),p}),r=this.time,a=this.wind;e.side=ue,e.onBeforeCompile=l=>{l.uniforms.uT=r,l.uniforms.uW=a,l.vertexShader=`attribute float aH, aP; uniform float uT, uW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q = aH * ${i.toFixed(2)}, ph = uT * 1.7 + aP; transformed.z += sin(ph - aH * 2.6) * .07 * q + sin(ph * 1.9 - aH * 5.0 + position.x * 3.0) * .025 * q; transformed.x += (sin(ph * .8 - aH * 1.4) * .05 + uW * .34) * q * min(1.0, q * .8); transformed.y += abs(uW) * .1 * q * q;`)};let o=new Mt(Fn(s),e);return o.renderOrder=e.transparent?2:0,this.group.add(o),o}flame(t,e,i,s=.3){this.flameM||(this.flameM=new Re({transparent:!0,depthWrite:!1,blending:xi,uniforms:{uT:this.time},vertexShader:"varying vec2 vU; varying float vP; void main(){ vU = uv; vec4 o = modelMatrix * vec4(0, 0, 0, 1); vP = o.x * 3.0 + o.z; float s = length(modelMatrix[0].xyz); vec4 mv = viewMatrix * o; mv.xy += position.xy * s * vec2(1.0, 1.5); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vP; uniform float uT; ${El} void main(){ vec2 p = vU * vec2(2.0, 1.0) - vec2(1.0, 0.0); float n = nn(vec2(p.x * 2.4 + vP, p.y * 2.6 - uT * 2.8 + vP)) * .7 + nn(vec2(p.x * 5.0, p.y * 5.0 - uT * 4.6)) * .3; float b = 1.0 - smoothstep(.0, .62 * (1.0 - p.y * .82), abs(p.x + (n - .5) * .5 * p.y)); float a = b * smoothstep(0.0, .1, p.y) * smoothstep(1.0, .3, p.y + (1.0 - n) * .55); vec3 c = mix(vec3(1.6, .28, .05), vec3(2.6, 1.7, .6), smoothstep(.35, .95, a)); gl_FragColor = vec4(c * a, 1.0); }`}));let r=new Mt(this.fG||(this.fG=new ye(1,1).translate(0,.3,0)),this.flameM);return r.position.set(t,e,i),r.scale.setScalar(s),r.renderOrder=3,r.frustumCulled=!1,this.group.add(r),r}rocks(t,e,i){let s=Ei(5),r=t.map(([o,l,c,h])=>{let u=new Nr(1,7);u.deleteAttribute("normal"),u.deleteAttribute("uv"),u=Ud(u,.001);let d=u.attributes.position,f=[s()*9,s()*9,s()*9];for(let p=0;p<d.count;p++){let m=d.getX(p),g=d.getY(p),b=d.getZ(p),y=1+.22*Math.sin(m*3.1+f[0])*Math.sin(g*2.7+f[1])+.14*Math.sin(b*5.3+f[2]+m*2)+.045*Math.sin(m*11+f[1]*3)*Math.sin(g*13+f[0])+.03*Math.sin(b*19+g*9+f[2])-.1*Math.abs(Math.sin(m*4.2+b*3.1+f[0])),v=i?Math.max(0,g-.25)*.16*c:0;d.setXYZ(p,o+m*c*y*1.2,g*c*(h||.7)*y+v,l+b*c*y)}u.computeVertexNormals();let x=new Yt(new Float32Array(d.count*2),2);u.setAttribute("uv",x);for(let p=0;p<d.count;p++)x.setXY(p,d.getX(p)*.22+d.getZ(p)*.1,d.getY(p)*.3+d.getZ(p)*.2);return u}),a=this.toon(e);return a.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vRP, vRN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRP = position; vRN = normal;`),o.fragmentShader=`varying vec3 vRP, vRN;
`+o.fragmentShader.replace("#include <map_fragment>",`vec3 rw = pow(abs(normalize(vRN)), vec3(4.0)); rw /= rw.x + rw.y + rw.z; float vUp = vRN.y; float rk = ${i?".8":".34"};
        vec3 rc = texture2D(map, vRP.zy * rk).rgb * rw.x + texture2D(map, vRP.xz * rk).rgb * rw.y + texture2D(map, vRP.xy * rk + .37).rgb * rw.z; float fine = dot(texture2D(map, vRP.xy * rk * 3.7 + vRP.z).rgb, vec3(.333)); diffuseColor.rgb *= rc * (.72 + .7 * fine);`+(i?`
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .85, .95) * (.86 + .14 * smoothstep(.4, .95, vUp)), smoothstep(.18, .46, vUp + (fine - .4) * .5));`:""))},this.solid(r,a)}tufts(t,e,i,s=.3){let r=ki(256,256,(u,d,f)=>{let x=Ei(17);for(let p=0;p<62;p++){let m=128+(x()+x()-1)*46,g=(m-128)/46*.9+(x()-.5)*.9,b=70+x()*x()*170,y=x(),v=y<.14?"#8c8a5a":y<.55?e:i,w=1.1+x()*1.7,S=u.createLinearGradient(0,f,0,f-b);S.addColorStop(0,"#0a100c"),S.addColorStop(.3,i),S.addColorStop(.75,v),S.addColorStop(1,y>.7?"#a9cbb0":v),u.fillStyle=S;let _=m+g*b*.42,M=f-b*(1-Math.abs(g)*.22),R=m+g*b*.08,A=f-b*.62;u.beginPath(),u.moveTo(m-w,f),u.quadraticCurveTo(R-w,A,_,M),u.quadraticCurveTo(R+w,A,m+w,f),u.fill()}}),a=t.flatMap(([u,d,f])=>[0,1.1].map(x=>{let p=new ye(s*1.2*f,s*f);return p.translate(0,s*f/2,0),p.rotateY(x),p.translate(u,0,d),p.setAttribute("normal",new Yt(new Float32Array(12).map((m,g)=>g%3===1?1:0),3)),p})),o=new hi({map:r,transparent:!0,alphaTest:.35,side:ue}),l=this.time,c=this.wind;o.onBeforeCompile=u=>{u.uniforms.uT=l,u.uniforms.uW=c,u.vertexShader=`uniform float uT, uW;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += (sin(uT * 2.0 + position.x * 4.0) * .02 + uW * .12) * uv.y;`)};let h=new Mt(Fn(a),o);return this.group.add(h),h}shafts(t,e){let i=new Re({transparent:!0,depthWrite:!1,side:ue,blending:xi,uniforms:{uT:this.time,uC:{value:new P(...e)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS; void main(){ vU = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; varying float vS; uniform float uT; uniform vec3 uC; void main(){ float a = pow(sin(vU.x * 3.1416), 2.0) * smoothstep(0.0, .35, vU.y) * smoothstep(1.0, .7, vU.y) * (.7 + .3 * sin(uT * .6 + vS * 2.4)); gl_FragColor = vec4(uC * a, 1.0); }"}),s=t.map(([a,o,l,c,h],u)=>{let d=new ye(l,c);return d.translate(0,c/2-.1,0),d.rotateZ(h),d.translate(a,0,o),d.setAttribute("aS",new Yt(new Float32Array(4).fill(u),1)),d}),r=new Mt(Fn(s),i);r.renderOrder=2,this.group.add(r)}rail(t,e,i,s,r,a){let o=[];for(let l=e;l<=i+.01;l+=s)o.push(this.box(l,a.h/2,t,a.post,a.h,a.post)),a.cap&&o.push(this.box(l,a.h+a.post*.3,t,a.post*1.35,a.post*.6,a.post*1.35));for(let[l,c]of a.bars)o.push(this.box((e+i)/2,l,t,i-e,c,c*(a.flat||1)));return o}p_peak(){let t=this.gU.map.value;this.rocks([[-3.4,-2.5,.55],[-4.6,-1.4,.8,.6],[3.9,-3,.5],[4.9,-1.7,.75,.55],[-2.1,-3.9,.42],[1.6,-4.2,.5,.5],[5.4,.8,.5],[-5.2,1.2,.55]],t),this.tufts([[-2.9,-2.1,1.1],[-3.6,-1.7,.9],[3.3,-2.5,1.2],[4,-2.2,.9],[2.6,-3.4,1],[-1.6,-3.2,.9],[.6,-3.6,.8],[-4.1,.4,1],[4.4,.3,1.1]],"#b8773a","#6d4526",.34),this.shafts([[1.4,-5,1.6,6,.42],[3.4,-5.6,1.1,6.4,.42],[-.6,-5.4,.8,6,.42]],[.3,.18,.08])}p_bamboo(){let t=ki(64,512,(p,m,g)=>{let b=Ei(3),y=p.createLinearGradient(0,0,m,0);y.addColorStop(0,"#0f2420"),y.addColorStop(.35,"#3f6a55"),y.addColorStop(.6,"#2b4c40"),y.addColorStop(1,"#0c1c1a"),p.fillStyle=y,p.fillRect(0,0,m,g);for(let v=0;v<90;v++){p.globalAlpha=.12,p.strokeStyle=b()<.5?"#7fae8c":"#0a1614";let w=b()*m;p.beginPath(),p.moveTo(w,b()*g),p.lineTo(w,b()*g),p.stroke()}p.globalAlpha=1;for(let v=0;v<4;v++){let w=(v+.5)*g/4;p.fillStyle="#081412",p.fillRect(0,w,m,5),p.fillStyle="#7ea78a",p.fillRect(0,w-5,m,4)}});t.wrapT=Si;let e=Ei(29),i=[];for(let p=0;p<46;p++){let m=p<30,g=m?(e()-.5)*11:(e()<.5?-1:1)*(3.1+e()*2.8),b=m?-1.9-e()*4.2:-1.6+e()*1.2;i.push([g,b,.034+e()*.03,(e()-.5)*.14,(e()-.5)*.14])}let s=5.2,r=(p,m)=>{let g=new ni(.92,1,p,8,1,!1);g.translate(0,p/2,0);let b=g.attributes.uv;for(let y=0;y<b.count;y++)b.setY(y,(b.getY(y)*p+m)/1.9);return g},a=this.toon(t,12903148);a.emissive.set(4483167),a.emissiveMap=t;let o=new Kn(r(s,0),a,i.length),l=new Lt,c=new ce,h=new ii;o.castShadow=!0,o.frustumCulled=!1,i.forEach((p,m)=>{c.setFromEuler(h.set(p[3],e()*6,p[4])),o.setMatrixAt(m,l.compose(new P(p[0],0,p[1]),c,new P(p[2],1,p[2])))}),this.group.add(o);let u=this.toon(t,14086382);u.emissive.set(10275768),u.emissiveMap=t,u.side=ue,this.stalks={im:o,pos:i,mk:r,mat:a,mat2:u};let d=ki(128,128,(p,m,g)=>{let b=Ei(8);for(let y=0;y<13;y++){let v=-2.5+y*.33+b()*.3,w=34+b()*26;p.save(),p.translate(64,40),p.rotate(v+1.57),p.fillStyle=["#254a3c","#3a6b52","#16332b","#5b8f6e"][y%4],p.beginPath(),p.moveTo(0,0),p.quadraticCurveTo(6,w*.4,0,w),p.quadraticCurveTo(-6,w*.4,0,0),p.fill(),p.restore()}}),f=220,x=new Kn(new ye(1,1),new hi({map:d,alphaTest:.4,side:ue,color:11983080}),f);x.frustumCulled=!1;for(let p=0;p<f;p++){let m=i[p%i.length],g=1.5+e()*2.6,b=.35+e()*.45;c.setFromEuler(h.set((e()-.5)*1.2,e()*6.28,(e()-.5)*.8)),x.setMatrixAt(p,l.compose(new P(m[0]+(e()-.5)*.6,g,m[1]+(e()-.5)*.6),c,new P(b,b,b)))}this.group.add(x);{let p=Ei(61);this.tufts([...Array(34)].map((m,g)=>{let b=g<24;return[b?(p()-.5)*9:(p()<.5?-1:1)*(3.4+p()*1.8),b?-1.75-p()*2.2:-1+p()*2.2,.55+p()*.75]}),"#39685a","#1d3f38",.34)}this.shafts([[.6,-3.2,.9,6,-.32],[2.1,-4.2,1.3,6,-.32],[-1.8,-4.6,.8,6,-.32]],[.07,.12,.2])}cutBamboo(t,e=.75,i=3){let s=this.stalks;if(!s)return[];let r=s.pos.map((l,c)=>[Math.hypot(l[0]-t,l[1]+2.2),c]).filter(l=>!s.pos[l[1]].cut&&s.pos[l[1]][1]<-1.5).sort((l,c)=>l[0]-c[0]).slice(0,i),a=[],o=new Lt;return r.forEach(([,l],c)=>{let h=s.pos[l],u=e+c*.06;h.cut=!0;let d=new ii(h[3],0,h[4]),f=new ce().setFromEuler(d);s.im.setMatrixAt(l,o.compose(new P(h[0],-9,h[1]),f,new P(.001,.001,.001)));let x=new Mt(s.mk(u,0),s.mat2);x.scale.set(h[2],1,h[2]),x.quaternion.copy(f),x.position.set(h[0],0,h[1]),x.castShadow=!0,this.group.add(x);let p=new Mt(s.mk(5.2-u,u),s.mat);p.scale.set(h[2],1,h[2]),p.quaternion.copy(f),p.position.set(0,u,0).applyQuaternion(f),p.position.x+=h[0],p.position.z+=h[1],p.castShadow=!0,this.group.add(p);let m=new Mt(new An(h[2]*1.02,10),new Ae({color:13624e3}));m.rotation.x=-Math.PI/2+.35,m.position.set(h[0],u+.012,h[1]),this.group.add(m),this.cut.push({m:p,t:-.12-c*.09,d:[.8,1.15,.62,1][(c+this.cut.length)%4]*(t>0?1:-1),y:p.position.y,x:p.position.x}),a.push(new P(h[0],u,h[1]))}),s.im.instanceMatrix.needsUpdate=!0,a}banners(t,e,i,s){let r=ki(128,384,(o,l,c)=>{let h=Ei(4);o.fillStyle=e,o.fillRect(0,0,l,c);for(let u=0;u<90;u++)o.globalAlpha=.022,o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*l,0,.6+h()*1.4,c),o.fillRect(0,h()*c,l,.6+h()*1.2);o.globalAlpha=1,o.strokeStyle=i,o.lineWidth=6,o.strokeRect(5,5,l-10,c-10),o.lineWidth=2,o.strokeRect(15,15,l-30,c-30);for(let[u,d,f,x]of[[15,15,1,1],[l-15,15,-1,1],[15,c-15,1,-1],[l-15,c-15,-1,-1]])o.beginPath(),o.moveTo(u,d+x*26),o.quadraticCurveTo(u+f*4,d+x*4,u+f*26,d),o.moveTo(u,d+x*40),o.quadraticCurveTo(u+f*14,d+x*14,u+f*40,d),o.stroke();o.beginPath(),o.moveTo(15,c-64),o.quadraticCurveTo(l/2,c-18,l-15,c-64),o.stroke(),s&&(o.fillStyle=s[1],o.font='900 78px "Noto Serif KR",serif',o.textAlign="center",[...s[0]].forEach((u,d)=>o.fillText(u,l/2,130+d*96)))}),a=this.bark("#6b4634","#2f1c14","#a87a58");this.solid(t.flatMap(([o,l,c])=>[this.cyl(o,l,.045,.035,c),this.box(o,c*.95,l+.3,.72,.035,.035),this.box(o,c*.95,l+.15,.04,.04,.3),this.cyl(o,l,.15,.11,.16)]),this.toon(a)),this.cloth(t.map(([o,l,c])=>[o,c*.94,l+.3,.54,c*.66,0]),new hi({map:r}),.8)}brazier(t,e){let i=this.bark("#6a6660","#2a2724","#a39d92");this.solid(t.flatMap(([s,r])=>[this.cyl(s,r,.2,.15,.12),this.cyl(s,r,.09,.08,.5,.1),this.cyl(s,r,.1,.24,.16,.58,12)]),this.toon(i)),t.forEach(([s,r])=>this.flame(s,.7,r,.42))}p_arena(){this.banners([[-3.7,-2.7,3.1],[3.7,-2.7,3.1],[-5.6,-4.6,3],[5.6,-4.6,3]],"#f1ede3","#b98f45"),this.brazier([[-2.4,-3.9],[2.4,-3.9]]);let t=this.bark("#b9aea0","#7a6f64","#e4dccf");this.solid([...this.rail(-4.7,-7,7,.78,null,{h:.52,post:.12,cap:!0,bars:[[.42,.07],[.14,.07]]})],this.toon(t))}p_pavilion(){let t=this.bark("#4d3d38","#1b1413","#8f7a6c"),e=this.toon(t);e.emissive.set(4870768),e.emissiveMap=t;let i=[[.44,.05],[.26,.035],[.1,.035]];this.railM=e,this.railSeg=[...Array(8)].map((l,c)=>({x:-5+1.25*(c+.5),m:this.solid(i.map(([h,u])=>this.box(-5+1.25*(c+.5),h,-2.5,1.25,u,u)),e)})),this.solid([...this.rail(-2.5,-5,5,1.25,null,{h:.5,post:.09,cap:!0,bars:[]}),this.cyl(-2.5,-2.5,.11,.1,3.4),this.cyl(2.5,-2.5,.11,.1,3.4),this.cyl(-5,-2.5,.11,.1,3.4),this.cyl(5,-2.5,.11,.1,3.4),this.box(0,2.75,-2.5,11,.16,.14),this.box(0,2.5,-2.5,11,.05,.06)],e);let s=ki(128,256,(l,c,h)=>{let u=Ei(21);l.fillStyle="rgba(205,216,240,.3)",l.fillRect(0,0,c,h);for(let d=0;d<46;d++)l.fillStyle=u()<.6?"rgba(235,242,255,.14)":"rgba(60,70,100,.12)",l.fillRect(u()*c,0,1+u()*7,h)});this.cloth([[-2.05,2.68,-2.42,.9,2.35,0],[2.95,2.68,-2.42,.95,2.35,0],[-4.4,2.68,-2.42,.9,2.3,0]],new hi({map:s,transparent:!0,depthWrite:!1,emissive:1712960}),1.25);let r=[[-1.25,2.2,-2.35],[1.25,2.2,-2.35]];this.solid(r.flatMap(([l,c,h])=>[this.box(l,c+.17,h,.2,.03,.2),this.box(l,c-.17,h,.2,.03,.2),this.cyl(l,h,.008,.008,.4,c+.18,4)]),e,!1);let a=ki(96,192,(l,c,h)=>{let u=l.createRadialGradient(c/2,h*.56,6,c/2,h*.56,h*.62);u.addColorStop(0,"#fff0c0"),u.addColorStop(.35,"#f0a648"),u.addColorStop(1,"#6e2c10"),l.fillStyle=u,l.fillRect(0,0,c,h),l.globalAlpha=.16;let d=Ei(5);for(let f=0;f<70;f++){l.strokeStyle=d()<.5?"#fff":"#7a3a14",l.beginPath();let x=d()*c,p=d()*h;l.moveTo(x,p),l.lineTo(x+(d()-.5)*26,p+(d()-.5)*9),l.stroke()}l.globalAlpha=1,l.strokeStyle="#1c0f0a",l.lineWidth=9,l.strokeRect(0,0,c,h),l.lineWidth=3.5;for(let f of[.34,.66])l.beginPath(),l.moveTo(c*f,0),l.lineTo(c*f,h),l.stroke();for(let f of[.16,.84])l.beginPath(),l.moveTo(0,h*f),l.lineTo(c,h*f),l.stroke()}),o=new Ae({map:a,color:jb(16777215,1.35)})}prints(t,e,i){let s=this.printT||(this.printT=ki(64,64,c=>{for(let[h,u,d,f,x]of[[32,24,12,19,.85],[32,50,9,10,.8]]){let p=c.createRadialGradient(h,u,2,h,u,f);p.addColorStop(0,`rgba(66,78,112,${x})`),p.addColorStop(.72,`rgba(92,104,140,${x*.85})`),p.addColorStop(1,"rgba(150,160,190,0)"),c.fillStyle=p,c.beginPath(),c.ellipse(h,u,d,f,0,0,7),c.fill()}})),r=Math.sign(e-t),a=Math.floor(Math.abs(e-t)/.27),o=[];for(let c=0;c<a;c++){let h=c%2?1:-1,u=new ye(.13,.25);u.rotateX(-Math.PI/2),u.rotateY(-r*Math.PI/2+h*.12),u.translate(t+r*(c+.5)*.27,.007,i+h*.075+Math.sin(c*7.3)*.012),o.push(u)}if(!o.length)return;let l=new Mt(Fn(o),new Ae({map:s,transparent:!0,depthWrite:!1}));l.renderOrder=-9,this.group.add(l)}patch(t){let s=Ei(77),r=ki(1024,1024,d=>{d.fillStyle="#262a30",d.fillRect(0,0,1024,1024);for(let[m,g,b,y]of[[260,40,130,.07],[1500,7,18,.05],[15e3,.8,4,.26]])for(let v=0;v<m;v++){let w=s();d.fillStyle=w<.5?`rgba(10,12,16,${y*(.5+s())})`:`rgba(${78+s()*40|0},${84+s()*38|0},${92+s()*40|0},${y*(.4+s()*.8)})`,d.beginPath();let S=g+s()*(b-g);d.ellipse(s()*1024,s()*1024,S,S*(.5+s()*.5),s()*3.1,0,7),d.fill()}for(let m=0;m<210;m++){let g=s()*1024,b=s()*1024,y=2+s()*s()*s()*15,v=d.createRadialGradient(g-y*.35,b-y*.45,y*.1,g,b,y);d.fillStyle="rgba(0,0,0,.42)",d.beginPath(),d.ellipse(g+y*.2,b+y*.35,y*1.12,y*.92,0,0,7),d.fill(),v.addColorStop(0,"#666e78"),v.addColorStop(.55,"#444a53"),v.addColorStop(1,"#262a30"),d.fillStyle=v,d.beginPath(),d.ellipse(g,b,y,y*(.7+s()*.25),s()*3,0,7),d.fill()}let f=(m,g,b,y,v,w,S)=>{d.save(),d.translate(m,g),d.rotate(v);let _=(R,A)=>{d.beginPath(),d.moveTo(-b+R,A),d.bezierCurveTo(-b*.5+R,-y+A,b*.3+R,-y*.9+A,b+R,b*.05+A),d.bezierCurveTo(b*.3+R,y*.8+A,-b*.5+R,y+A,-b+R,A)};d.fillStyle="rgba(0,0,0,.5)",_(2,3.5),d.fill();let M=d.createLinearGradient(0,-y,0,y);M.addColorStop(0,w),M.addColorStop(.5,S),M.addColorStop(1,w),d.fillStyle=M,_(0,0),d.fill(),d.strokeStyle="rgba(230,235,190,.32)",d.lineWidth=1.6,d.beginPath(),d.moveTo(-b,0),d.quadraticCurveTo(0,-2,b*.96,b*.05),d.stroke(),d.strokeStyle="rgba(0,0,0,.16)",d.lineWidth=1;for(let R=-3;R<=3;R++)R&&(d.beginPath(),d.moveTo(-b*.85,R*y*.06),d.quadraticCurveTo(0,R*y*.24,b*.85,b*.045+R*y*.04),d.stroke());d.restore()},x=[["#38452a","#5f7340"],["#4a5230","#7f8748"],["#5a4d2a","#8d7a42"],["#2f3d2b","#4e6440"],["#54402a","#7d6242"]];for(let m=0;m<74;m++){let g=s()*6.28,b=96+Math.sqrt(s())*400,y=x[s()*x.length|0];f(1024/2+Math.cos(g)*b,1024/2+Math.sin(g)*b,38+s()*48,6.5+s()*5.5,s()*6.28,y[0],y[1])}d.globalCompositeOperation="destination-in";let p=d.createRadialGradient(1024/2,1024/2,1024*.3,1024/2,1024/2,1024*.5);p.addColorStop(0,"#000"),p.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=p,d.fillRect(0,0,1024,1024)});r.anisotropy=8;let a=new ye(1.7,1.7);a.rotateX(-Math.PI/2);let o=new Mt(a,new Ae({map:r,transparent:!0,depthWrite:!1}));o.renderOrder=-8;let l=ki(128,128,d=>{let f=d.createRadialGradient(64,64,14,64,64,62);f.addColorStop(0,"rgba(0,0,0,.95)"),f.addColorStop(.45,"rgba(0,0,0,.6)"),f.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=f,d.fillRect(0,0,128,128)}),c=new ye(1,1);c.rotateX(-Math.PI/2);let h=new Mt(c,new Ae({map:l,transparent:!0,depthWrite:!1}));h.renderOrder=-7;let u=()=>{o.position.set(t.position.x,.008,t.position.z),h.position.set(t.position.x+.008,.01,t.position.z+.01);let d=Math.max(0,t.position.y);h.scale.set(.14+d*.3,1,.17+d*.3),h.rotation.y=t.rotation.y,h.material.opacity=Math.max(0,1-d*1.6)};return u(),{o:[o,h],sync:u}}bay(t){return(this.railSeg||[]).filter(e=>e.m.visible&&Math.abs(Math.abs(e.x)-2.5)>.7).sort((e,i)=>Math.abs(e.x-t)-Math.abs(i.x-t)).map(e=>e.x)[0]}abyss(t,e,i=-9.4){let s=new ye(26,26);s.rotateX(-Math.PI/2);let r=new Re({depthWrite:!0,uniforms:{uT:this.time},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uT; ${El} void main(){ vec2 p = vP; float bank = abs(p.x * .8 + p.y * .25 + (nn(p * .7) - .5) * 1.6 + (nn(p * 2.6) - .5) * .5) - 2.1; float r = nn(vec2(p.x * 3.2 + p.y * .8, p.y * .9 - uT * .8)) * .6 + nn(vec2(p.x * 8.0, p.y * 2.2 - uT * 1.5)) * .4; vec3 w = mix(vec3(.012, .022, .05), vec3(.05, .09, .17), r); w += vec3(.5, .62, .85) * smoothstep(.66, .86, r) * exp(-pow(p.x - .5, 2.0) * .5) * .8;
        float k = nn(p * 2.1) * .5 + nn(p * 5.3) * .3 + nn(p * 13.0) * .2; vec3 c = mix(vec3(.008, .01, .02), vec3(.055, .065, .1), smoothstep(.35, .75, k)); c = mix(w, c, smoothstep(-.12, .1, bank)); c += vec3(.3, .36, .5) * smoothstep(.14, .0, abs(bank)) * smoothstep(.45, .7, r) * .6;
        float f = nn(p * .55 + vec2(uT * .16, 0.0)) * .6 + nn(p * 1.4 - vec2(uT * .1, 3.0)) * .4; c = mix(c, vec3(.13, .17, .28), smoothstep(.42, .85, f) * .7); gl_FragColor = vec4(c * smoothstep(9.0, 2.0, length(p)), 1.0); }`}),a=new Mt(s,r);return a.position.set(t,i,e),a.frustumCulled=!1,this.group.add(a),a}breakRail(t){let e=(this.railSeg||[]).filter(r=>r.m.visible).sort((r,a)=>Math.abs(r.x-t)-Math.abs(a.x-t))[0];if(!e)return[];e.m.visible=!1;let i=[],s=this.railM.clone();s.color.set(14206126),s.emissive.set(2898520);for(let[r,a]of[[.44,.05],[.26,.035],[.1,.035]]){for(let o of[-1,1]){let l=this.box(0,0,0,.2+Math.random()*.12,a,a),c=new Mt(l,this.railM);c.position.set(e.x+o*.5,r,-2.5),c.rotation.set(0,o*.16,o*(.1+Math.random()*.25)),this.group.add(c)}for(let o=0;o<5;o++){let l=new Mt(this.box(0,0,0,.1+Math.random()*.24,a*(.6+Math.random()*.5),a*.8),s);l.position.set(e.x+(o-2)*.17,r,-2.5),l.castShadow=!0,i.push(l)}}return i}p_valley(){let t=this.bark("#4a3a30","#1c1410","#8b7566"),e=this.toon(t),i=Ei(77),s=[],r=[],a=(m,g,b,y,v)=>{let w=m.clone().addScaledVector(g,y),S=new ni(b*.7,b,y,v>2?14:8,3);{let M=S.attributes.position;for(let R=0;R<M.count;R++){let A=M.getY(R)/y+.5,D=Math.atan2(M.getZ(R),M.getX(R)),I=1+(v>2?.13:.06)*Math.sin(D*3+A*5+b*90)+(v>4?.55*Math.pow(Math.max(0,1-A*2.6),2):0),L=Math.sin(A*Math.PI)*b*.5;M.setX(R,M.getX(R)*I+L*Math.sin(b*700)),M.setZ(R,M.getZ(R)*I+L*Math.cos(b*500))}S.computeVertexNormals()}if(S.translate(0,y/2,0),S.applyQuaternion(new ce().setFromUnitVectors(new P(0,1,0),g)),S.translate(m.x,m.y,m.z),s.push(S),v){let M=new ci(b*.74,10,7);M.translate(w.x,w.y,w.z),s.push(M)}if(v<3)for(let M=0;M<3;M++)r.push(m.clone().lerp(w,i()));if(!v){r.push(w);for(let M=0;M<2;M++){let R=g.clone().add(new P((i()-.5)*1.6,(i()-.2)*.9,(i()-.5)*1.4)).normalize(),A=y*(.7+i()*.7),D=w.clone().addScaledVector(R,A),I=new ni(b*.22,b*.5,A,5,1);I.translate(0,A/2,0),I.applyQuaternion(new ce().setFromUnitVectors(new P(0,1,0),R)),I.translate(w.x,w.y,w.z),s.push(I),r.push(D,w.clone().lerp(D,.55))}return}let _=v>3?2:2+(i()<.5?1:0);for(let M=0;M<_;M++){let R=g.clone().add(new P((i()-.5)*1.5,(i()-.28)*.9,(i()-.5)*1.1)).normalize();a(w,R,b*.68,y*(.72+i()*.2),v-1)}};a(new P(-3.7,-.05,-2.5),new P(.18,1,.05).normalize(),.14,.66,5),a(new P(3.9,-.05,-3.3),new P(-.25,1,0).normalize(),.11,.55,5),this.solid(s,e);let o=ki(64,64,m=>{m.translate(32,32);for(let g=0;g<5;g++){m.rotate(1.2566);let b=m.createRadialGradient(0,-14,2,0,-14,16);b.addColorStop(0,"#ffd9e0"),b.addColorStop(1,"#d64a68"),m.fillStyle=b,m.beginPath(),m.ellipse(0,-15,11,13,0,0,7),m.fill()}m.fillStyle="#f7d77a",m.beginPath(),m.arc(0,0,5,0,7),m.fill()}),l=[16777215,16768998,15311796],c=new Ft,h=r.length*3,u=new Kn(new ye(1,1),new hi({map:o,alphaTest:.4,side:ue,emissive:4198424}),h),d=new Lt,f=new ce,x=new ii;u.frustumCulled=!1;for(let m=0;m<h;m++){let g=r[m/3|0],b=.034+i()*i()*.05;u.setColorAt(m,c.setHex(l[i()*3|0])),f.setFromEuler(x.set(i()*3,i()*6,i()*6)),u.setMatrixAt(m,d.compose(new P(g.x+(i()-.5)*.12,g.y+(i()-.5)*.12,g.z+(i()-.5)*.12),f,new P(b,b,b)))}this.group.add(u);let p=this.rail(-2.9,-.9,3.3,.7,null,{h:.62,post:.07,bars:[[.48,.045],[.24,.045]]});this.solid(p,e),this.solid([...Array(7)].map((m,g)=>{let b=new ci(.07,8,5,0,7,0,1.6);return b.scale(1,.7,1),b.translate(-.9+g*.7,.62,-2.9),b}),this.toon(null,15659771),!1),this.rocks([[-4.3,-1.6,.55,.6],[4.7,-1.5,.6,.5],[-1.9,-3.6,.4],[5,1,.5,.5],[-5,1.1,.5,.5]],this.bark("#5a5c66","#26272e","#8d909c"),!0)}p_hall(){this.banners([[-3.9,-3,3.4],[3.9,-3,3.4],[-6.1,-5,3.3],[6.1,-5,3.3]],"#eceae4","#b08a45"),this.brazier([[-2.5,-3.9],[2.5,-3.9],[-5,-3.6],[5,-3.6]])}light(t,e,i){let s=this.gU;s.uGlow.value.set(t.x,t.y*.35,t.z,i),e&&s.uGlowC.value.set(...e)}update(t,e){this.time.value+=e*.35+t*.65,this.gust*=Math.exp(-1.4*e),this.wind.value=Math.sin(this.time.value*.5)*.16+Math.sin(this.time.value*1.3)*.08+this.gust,this.gU.uGlow.value.w*=Math.exp(-9*e);for(let i of this.cut){if(i.t>2.6){i.m.visible=!1;continue}if(i.t+=t,i.t<0)continue;let s=Math.min(1,i.t/.45);i.m.position.y=i.y-s*s*.3,i.m.position.x=i.x+i.d*s*.07;let r=Math.max(0,i.t-.3);i.m.rotation.z=-i.d*r*r*.42,i.m.position.y-=r*r*.25}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.isCanvasTexture&&e.map.dispose(),e.dispose()}})}};var Yb="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Jb=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.0) * 0.28 + vn(p * 4.3 + 19.0) * 0.17; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }`,Zb=`
varying vec2 vUv; uniform sampler2D tS, tB; uniform float uT, uAsp, uBloom, uRad, uCA, uVig, uHush, uLines, uDark, uInk, uImp, uSat, uCon, uFade, uShockA; uniform vec2 uC, uInkC, uPx; uniform vec3 uShock, uSh, uHi, uFadeC;
${Jb}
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
}`,Al=class{constructor(t){this.R=t,this.cam=new $n(-1,1,1,-1,0,1),this.scene=new Xn,this.samples=4,this.on=!0;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float");this.type=e?vi:si,this.quad=new Mt(new ye(2,2),null),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=(o,l)=>new Re({vertexShader:Yb,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 p; void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) { vec3 q = min(texture2D(t, vUv + p * vec2(x, y)).rgb, vec3(4.0)); float l = max(q.r, max(q.g, q.b)); c += q * smoothstep(1.05, 2.0, l); } gl_FragColor = vec4(c * 0.25, 1.0); }",{t:{value:null},p:{value:new ot}}),this.blur=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * 0.316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }",{t:{value:null},d:{value:new ot}}),this.add=i("varying vec2 vUv; uniform sampler2D a, b, c; void main(){ gl_FragColor = vec4(texture2D(a, vUv).rgb * 0.7 + texture2D(b, vUv).rgb * 0.75 + texture2D(c, vUv).rgb * 0.8, 1.0); }",{a:{value:null},b:{value:null},c:{value:null}});let s=(o,l)=>({value:new ot(o,l)}),r=(o,l,c)=>({value:new P(o,l,c)}),a=o=>({value:o});this.final=i(Zb,{tS:a(null),tB:a(null),uT:a(0),uAsp:a(1),uBloom:a(.62),uRad:a(0),uCA:a(0),uVig:a(.4),uHush:a(0),uLines:a(0),uDark:a(0),uInk:a(0),uImp:a(0),uSat:a(1),uCon:a(1),uFade:a(0),uShockA:a(0),uC:s(.5,.5),uInkC:s(.5,.5),uPx:s(0,0),uShock:r(.5,.5,0),uSh:r(1,1,1),uHi:r(1,1,1),uFadeC:r(0,0,0)}),this.u=this.final.uniforms,this.black=new Wi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),this.w===t&&this.h===e&&this.samples===i)return;this.free(),this.w=t,this.h=e,this.samples=i;let s={type:this.type,depthBuffer:!1,minFilter:Be,magFilter:Be,generateMipmaps:!1},r=(a,o)=>new li(Math.max(1,Math.round(t/a)),Math.max(1,Math.round(e/a)),Object.assign({},s,o));this.rt=r(1,{depthBuffer:!0,samples:i}),this.b=[4,8,16].map(a=>[r(a),r(a)]),this.sum=r(4)}free(){this.rt&&([this.rt,this.sum,...this.b.flat()].forEach(t=>t.dispose()),this.rt=null)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,i=!0){let s=this.R,r=this.u;if(s.setRenderTarget(this.rt),s.clear(),s.render(t,e),i){let a=this.rt.texture;this.bright.uniforms.t.value=a,this.bright.uniforms.p.value.set(1.2/this.w,1.2/this.h),this.pass(this.bright,this.b[0][0]),this.b.forEach(([l,c],h)=>{let u=this.blur.uniforms;h&&(u.t.value=this.b[h-1][0].texture,u.d.value.set(.6/this.b[h-1][0].width,0),this.pass(this.blur,l)),u.t.value=l.texture,u.d.value.set(1/l.width,0),this.pass(this.blur,c),u.t.value=c.texture,u.d.value.set(0,1/l.height),this.pass(this.blur,l)});let o=this.add.uniforms;o.a.value=this.b[0][0].texture,o.b.value=this.b[1][0].texture,o.c.value=this.b[2][0].texture,this.pass(this.add,this.sum)}r.tS.value=this.rt.texture,r.tB.value=i?this.sum.texture:this.black,r.uAsp.value=this.w/this.h,r.uPx.value.set(1/this.w,1/this.h),this.pass(this.final,null)}};var jt=(n,t,e=0)=>new P(n,t,e),Dt=n=>n.x+n.kx,de=Math.random,Rl=16761946,oa=16730666,sf=10477823,ef=16758472,hh=(n,t,e,i={})=>{let s=Dt(t)-t.face*.3,r=Dt(e||t)+t.face*(i.far||1.6),a=n.arena.fx==="petal"?Ht.petal:n.arena.fx==="fly"?Ht.bamboo:Ht.maple,o={[Ht.petal]:[1,.76,.84,1],[Ht.bamboo]:[.42,.66,.46,1],[Ht.maple]:[.95,.48,.16,1]}[a];n.flows.wind(s,r,i.y||.68,sf,{n:5,r:.46,w:.13,ttl:.85}),n.stage.gust+=t.face*1.6,n.petals(jt((s+r)/2,.4),34,{tile:a,color:o,r:.9,v:1.1,dx:t.face*2.6,size:.062,ttl:1.9,grav:.7,drag:1.1})},aa=(n,t,e,i=!1)=>{let s=t.face,r=Math.max(.42,Math.min(i?.86:.6,t.tip.y)),a=jt(Dt(t)+s*.3,r,0),o=i==="side"||i==="over",l=jt(Dt(t)+s*3.6,r-.04,0);if(i==="side"?(a.z=.12,a.y=Math.min(a.y,.62),l=jt(Dt(e)+s*1.7,.3,.62)):i==="over"?(a.y=Math.max(a.y,.74),l=jt(Dt(t)+s*3.8,.98,-.25)):i==="up"&&(l=jt(Dt(e)-s*.12,r+.06,.06)),!i){let u=e.bone.Spine2?e.bone.Spine2.matrixWorld.elements[13]-.02:.66;a.set(Dt(e)+s*.1,u,-.02),l=jt(Dt(e)+s*2.5,u+.1,-.3),n.bursts.add("flare",jt(Dt(e)-s*.06,u,.1),{s0:.1,s1:.3,ttl:.18,color:Rl,glow:1.5,front:!0})}if(n.flows.lance(a,l,Rl,{w:o?.28:i?.34:.14,ttl:o?.3:.36}),i==="up"&&(n.flows.lance(l.clone(),jt(Dt(e)+s*.95,r+2.1,-.35),Rl,{w:.3,ttl:.42}),n.parts.burst(l,18,{speed:2.6,color:[1,.8,.42,1],size:.022,ttl:.5,grav:1.4,drag:1.4,up:1.6,tile:Ht.spark,stretch:.09,add:1,glow:4})),i==="side"){let u=jt(Dt(e)-s*.05,.56,.24),d=e.conf.model==="mj"?[.16,.24,.42,1]:[.9,.9,.92,1];n.parts.burst(u,12,{speed:1.5,color:d,size:.03,ttl:.9,grav:1.1,drag:1.6,up:.8,tile:Ht.shard,spin:9,jit:.06}),n.dust({x:l.x,kx:0,z:l.z},6)}n.sfx("qi"),n.shock(a,.022),n.stage.light(a,[1,.72,.3],2.6),n.pl.position.set(Dt(e),.8,.4),n.pl.color.set(Rl),n.pl.intensity=o?1.6:2.4;let c=l.clone().sub(a),h=c.length()||1;for(let u=0;u<26;u++){let d=de(),f=a.clone().addScaledVector(c,d);n.parts.spawn([f.x,f.y+(de()-.5)*.18,f.z+(de()-.5)*.26],[c.x/h*(2+de()*3),c.y/h*3+(de()-.5)*.8,0],[1,.8,.42,1],.02,.5,0,1.6,0,{tile:Ht.spark,stretch:.09,add:1,glow:4})}},Zs=(n,t,e=4,i)=>{let s=i||t.face,r=e>4,a=n.fighters.find(c=>c!==t),o=a?Dt(a):9,l=t.tip.x;!r&&Math.abs(l-o)<.78&&(l=o-s*.78),n.crack(l,0,2),n.shake(.08),n.sfx("thud"),e>2&&n.sfx("qi"),n.bursts.add("ring",jt(l,.012),{s0:.4,s1:4.2,ttl:.6,color:oa,a:.85,glow:1.4}),e=Math.min(3,Math.ceil(e*.7)),n.pl.position.set(l+s*.4,.5,.5),n.pl.color.set(oa),n.pl.intensity=r?3:1.2,n.stage.light(jt(l+s*.5,.3),[1,.25,.1],r?2.4:1.4);for(let c=0;c<e;c++)n.after(c*.07,()=>{if(n.dead)return;let h=r?l+s*c*.55:l-s*c*.34,u=n.fighters.some(f=>Math.abs(h-Dt(f))<.9),d=jt(h,0,u?-.75-de()*.15:c%2?.1:-.25);r?n.flows.pillar(d,oa,{h:1.35+de()*.45,w:.48+c*.06,ttl:.6}):(n.flows.pillar(d,oa,{h:.26+de()*.1,w:.5,ttl:.42}),n.dustSnow(d.x,16,d.z)),(c%2||!r)&&n.crack(d.x,d.z,1.1),n.parts.burst(d,9,{speed:1.6,color:[1,.36,.16,1],size:.026,ttl:.8,grav:-.6,drag:1.2,up:2.2,tile:Ht.spark,stretch:.06,add:1,glow:4}),n.shake(.04)})},Cl=(n,t)=>new P().setFromMatrixPosition(n.bone.Neck.matrixWorld).add(jt(-t.face*.085*n.conf.scale,0,.03)),$b=(n,t,e)=>{t.meet={at:()=>Cl(e,t),a:.12,b:.2,tip:!0,hold:!0,lim:1.25}},$i=(n,t,e=1)=>{n.sfx("gather"),t.au&&(t.au.want=e);for(let i=0;i<16;i++)n.aura(t,t.conf.aura?[1,.3,.15,.9]:[1,.82,.42,.9],1)},nf=async(n,t,e,i={})=>{n.P.hushT=.62;let s=n.rtween(.4,c=>{t.edge.value=.8*c}).catch(()=>{});n.petals(jt(Dt(t),.7),26,{v:.5,ttl:3,size:.05,color:[1,.8,.86,1]}),t.play("focus",.18),t.express(2,(i.wait||.42)+.1),n.frame("wide",{k:7,zoom:n.portrait?.92:1.02}),e.meet=null,e.rmK=.35,e.play(i.rush||"cleave",.16,.62,.06),e.express(0,1.2,.8);{let c=i.wait||.42,h=0;n.rtween(c,u=>{e.x+=e.face*.3*(u-h),h=u}).catch(()=>{})}await n.real(i.wait||.42);let r=t.x,a=e.x+e.kx+t.face*1.02,o=t.z;t.play("lunge",.05,1.5,.9),t.rmK=0,t.trailT=.5,n.sfx("whoosh"),n.speed(!0,!0),n.zoomBlur(.03),t.z=o,t.dash=t.swing=!0,t.face<0&&n.nameS>0?n.nameS=-.35:t.face>0&&n.nameS<0&&(n.nameS=.3),await n.tween(.2,c=>{t.x=r+(a-r)*c,t.z=.34*Math.sin(c*Math.PI)}),t.dash=t.swing=!1,n.speed(!1),t.kv=t.face*1.2,n.slow(.12,9),e.cur.paused=!0,await n.real(i.hold||.6),n.scale=1,n.slowT=0,n.P.hushT=0,e.cur.paused=!1;let l=jt(Dt(e),.72,.06);if(n.rtween(.8,c=>{t.edge.value=.8*(1-c)}).catch(()=>{}),i.fin==="snow"){n.cuts(l,1,{h:0,color:15397631,s:2.5,roll:-.3,ttl:.16}),n.sfx("slash"),n.shake(.03);for(let c=0;c<70;c++)n.parts.spawn([Dt(e)+(de()-.5)*3,.5+de()*1.3,(de()-.5)*1.4],[0,-.6-de()*.5,0],[1,1,1,.95],.022+de()*.02,1.1,5.5,.2,.1,{tile:Ht.snow,spin:2});await n.real(.42),n.sfx("qi"),n.sfx("hit"),n.sfx("thud"),n.impactCut(1),n.hitstop(.14),n.shake(.06),n.punch(18),e.express(1,2),e.flash.value.w=.25,n.shock(l,.02),n.dustSnow(Dt(e),40);for(let c=0;c<34;c++){let h=c%4===0;n.parts.spawn([Dt(e)+(de()-.5)*.24,.42+de()*.5,.1+de()*.1],[t.face*(.6+de()*1.6),.5+de()*1.3,(de()-.3)*.8],h?[.72,.54,.26,1]:[.13,.1,.1,1],.05+de()*.05,2.2,1.5,1.7,.3,{tile:Ht.petal,spin:(de()-.5)*9,flip:3+de()*4})}return}n.cuts(l,i.n||6,{color:ef,follow:e,gap:.045}),await n.real(.24),n.sfx("qi"),i.big!==!1&&n.impactCut(2),n.impact(l,{big:!0,tint:ef,dir:t.face,follow:e}),e.express(1,2),n.petals(l,70,{v:2.4,ttl:2.8,r:.2,size:.07,grav:.45}),n.sfx("hit"),n.sfx("thud"),n.shake(.07),n.hitstop(.16),n.punch(22),e.flash.value.w=.4},Qb=(n,t,e)=>{n.impactCut(1),n.slow(.1,9),t.express(0,.5);let i=n.portrait,s=n.crackBlade(t),r=t.face,a=jt(Dt(t)+r*.5,.95,.3),o=jt(Math.sin(.3),.04,Math.cos(.3)),l=n.rt,c=0,h=f=>Math.sin((n.rt-l)*f)*.0022*(c?0:1),u=()=>Math.min(1,(n.rt-l)/.78),d=()=>c?1-Math.exp(-(n.rt-c)*5):0;n.after(.06,()=>{for(let f of[t,e])f.bare(!0);e.au&&(e.au.want=e.au.k=0),t.pin={z:t.swordLen*.02,at:()=>{let f=u(),x=d();return[jt(a.x+h(83)-r*.02*f-r*.13*x,a.y+h(97)-.035*f+.03*x,a.z),jt(r*(.66+.1*f-.6*x),.75-.12*f+.3*x,.04),o]}},e.pin={z:-e.swordLen*.1,at:()=>{let f=u(),x=d();return[jt(a.x+h(71)-r*.02*f+r*.02*x,a.y+h(89)-.035*f-.24*x,a.z-.014),jt(-r*.93,-.3-.1*f-.12*x,.05),o]}},n.shotSpec=null,n.shot({yaw:.3,pitch:.03,tx:a.x,ty:a.y-.01,tz:a.z,dist:i?1.15:.7,fov:32,cut:!0,roll:.08},1),n.camT.dist*=.84,n.camSpin=.03,n.caption("")}),[.2,.4,.58].forEach((f,x)=>n.after(f,()=>{s.grow(x+1),n.parts.burst(jt(a.x,a.y-.02,a.z+.01),12+x*7,{speed:1+x*.4,color:[1,.85,.55,1],size:.008,ttl:.35,grav:3,drag:1,tile:Ht.spark,stretch:.045,add:1,glow:4}),n.shake(.008+x*.006),n.sfx("clash2")})),n.after(.78,()=>{s.off(),n.breakSword(t,.48),c=n.rt,n.sfx("snap"),n.sfx("thud"),n.shock(a,.02),n.shake(.04),t.express(1,3),n.slow(.16,9),e.curName==="cleave"&&e.cur.setEffectiveTimeScale(1.1),n.bursts.add("flare",a,{s0:.1,s1:.3,ttl:.05,color:16773328,glow:1.2,front:!0}),n.after(.55,()=>{t.pin=e.pin=null,t.bare(!1),e.bare(!1),e.au&&(e.au.want=1),n.slow(.4,.7),t.play("heavy",.12,1),t.kv+=e.face*3.4,n.frame("wide",{cut:!0,k:2.2,hgt:1.6,ty:.62}),n.sfx("hit")})})};var uh={col:[.95,.46,.16,1],tile:Ht.maple,size:.2},Qy={col:[1,1,1,1],tile:Ht.snow,size:.085},la={async train(n,t){t.idleName="focus",t.x=-1.7,n.frame("crane",{cut:!0,w:3.2,hgt:2.9}),n.cine(!0),n.frame("soloB",{k:.8,cut:!1}),n.after(.4,()=>n.caption("\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.",3)),await n.run(t,-.1,1.5),t.play("stand",.35),await n.real(.2),n.puff(t,8),n.detail(t,"rise"),n.after(.15,()=>t.play("focus",.8)),await n.real(.92);let e=async(i,s,r,a,o={})=>{n.frame(a,Object.assign({k:2.5,cut:!0},o.fr));let l=n.strikePoint(t,i),c=[].concat(t.actions[i].getClip().meta.hit)[0]/s,h=n.halves("leaf",jt(l.x,l.y+r,l.z),.2,{yaw:o.fr&&o.fr.yaw||0,ang:.5});h.fall(.75,c+.3),await n.wait(.3),await n.attack(t,null,Object.assign({clip:i,res:"air",speed:s,tail:.55,onHit:()=>o.on(h,jt(l.x,l.y+r,l.z))},o.at)),n.after(1.2,()=>h.hide())};t.express(0,1.6,.8),await e("chop",1.5,.26,"solo",{fr:{dx:.42,w:2,hgt:1.5,ty:.6,yaw:n.portrait?.5:.3},on:(i,s)=>{i.go(1.5,(r,a)=>{let o=1-(1-r)*(1-r);a.position.set(s.x+.62*o,s.y+.3*Math.sin(r*2.6)-.25*r*r,s.z+.1*r),a.rotation.z=-5.5*o}),n.stage.gust+=.9,n.dust(t,6)}}),n.caption("\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.",1.9),t.face=1,await n.move(t,-.25,.5),await e("cross",1.05,-.34,"solo",{fr:{dx:.42,w:2,hgt:1.5,ty:.6,yaw:n.portrait?-.5:-.42},on:(i,s)=>{i.go(1.3,(r,a)=>{a.position.set(s.x+.06*Math.sin(r*6),Math.max(.03,s.y*(1-r*1.15)),s.z+.1*r),a.rotation.z=.5*Math.sin(r*6),a.rotation.x=-1.35*Math.max(0,r-.55)/.45}),n.puff(t,14)}}),n.caption("\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.",1.9),await n.move(t,-.3,.45),n.face(t,{k:1.2}),await n.breath({dur:1.45,stand:!1}),n.P.hushT=.9,n.scale=1;{let i=n.strikePoint(t,"lunge"),s=1.15,r=-.32,a=n.halves("leaf",i,.19,{yaw:r,ang:1.22});n.frame("hero",{k:2.5,cut:!0,w:2.05,dx:.5,hgt:1.24,ty:.55,yaw:.3,clear:!1}),a.fall(.42,1.3/s+.02),n.wait(.78).then(()=>{n.shotSpec=null,n.shot({yaw:r,pitch:.03,tx:i.x,ty:i.y,tz:i.z,dist:n.portrait?1.9:1.2,fov:26,cut:!0,roll:0},1),n.camT.dist*=.93}).catch(()=>{}),await n.attack(t,null,{clip:"lunge",res:"air",speed:s,tail:.3,onHit:()=>{n.slow(.2,9),n.hitstop(.1),a.split(.62),n.cuts(i,1,{h:0,s:.8,roll:-.35,ttl:.1})}}),a.hide(),n.scale=1,n.slowT=0,n.P.hushT=0,n.frame("hero",{k:2,cut:!0,w:2.05,dx:.5,hgt:1.24,ty:.55,yaw:.3,clear:!1});for(let o of[-1,1])n.parts.spawn([i.x,i.y-.06,i.z],[.16*o,.1,.1*o],uh.col,uh.size*.8,3.4,.32,.7,0,{tile:uh.tile,spin:2*o,flip:1.6});hh(n,t,null,{far:2.6}),await n.wait(.5)}t.meet=null,t.play("stand",.5),n.frame("solo",{k:1.4,zoom:1.1}),n.title("\u6DF8\u98A8\u62C2\u5875","\uCCAD\uD48D\uBD88\uC9C4"),await n.wait(.35),t.express(1,1.1,.6),t.play("focus",1.1,.6),await n.wait(1),n.cine(!1)},async awaken(n,t){t.idleName="stand",t.x=0,n.frame("crane",{cut:!0,w:3,hgt:2.7}),n.cine(!0),n.frame("soloB",{k:.7,cut:!1,yaw:-.5}),t.play("stand",0),await n.real(1),n.caption("\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.",1.9),t.express(0,1.3,.7),await n.attack(t,null,{clip:"guard",res:"air",speed:1,tail:.5,hits:[.55],keep:!0,onHit:()=>{n.shake(.02),n.dust(t,12)}}),n.caption("\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.",1.9),n.frame("hero",{cut:!0,k:2,yaw:.5,pitch:-.02,w:1.7,hgt:1.4}),t.express(0,1.4,1),await n.attack(t,null,{clip:"cleave",res:"air",speed:1.2,tail:.7,onHit:()=>{n.stage.gust+=1,n.dust(t,14),n.shake(.03)}}),n.detail(t,"branch"),await n.breath({dur:2,stand:!1,text:"\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4."}),n.P.hushT=.55;let e=(o,l)=>{for(let c=0;c<l;c++)n.after(c*o/l,()=>{if(n.dead)return;let h=t.tip;n.petals(jt(h.x,h.y,h.z),5,{v:.22,ttl:3.2,r:.06,h:.06,size:.095,grav:.26,up:.1})});n.sfx("whoosh")};n.frame("solo",{cut:!0,k:1.6,yaw:-.7,pitch:.08,zoom:.95,hgt:1.8,ty:.68,spin:.09}),t.swing=!0;for(let[o,l,c,h,u]of[["whirl",1.05,.8,.1,.2],["sweep",1.05,.78,.25,.2],["cross",1,.7,.1,.3]])t.play(o,.38,c,h),t.rmK=u,e(l*.8,9),await n.wait(l);t.swing=!1,Math.abs(t.x)>.3&&n.move(t,t.x*.3,.8).catch(()=>{}),t.play("stand",.35),n.frame("hero",{cut:!0,k:1.4,yaw:-.8,w:1.5,hgt:1.3}),t.express(2,1.3),await n.wait(.45),n.P.hushT=1;let i=n.strikePoint(t,"spin"),s=1.25,r=-.7,a=n.halves("flake",i,.13,{yaw:r,ang:1.22});a.fall(.25,.92/s+.02),n.slow(.72,3),n.wait(.12).then(()=>{n.shotSpec=null,n.shot({yaw:r,pitch:.03,tx:i.x,ty:i.y,tz:i.z,dist:n.portrait?1.7:1.15,fov:24,cut:!0,roll:0},1),n.camT.dist*=.92}).catch(()=>{}),await n.attack(t,null,{clip:"spin",from:.4,res:"air",speed:s,tail:.3,keep:!0,onHit:()=>{n.slow(.2,9),a.split(.62),n.cuts(i,1,{h:0,s:.42,roll:-.35,ttl:.1});for(let o=0;o<14;o++)n.parts.spawn([i.x,i.y,i.z],[(de()-.5)*.7,(de()-.3)*.6,(de()-.5)*.4],[1,1,1,.9],.008,1.2,.3,1.6,0,{tile:Ht.dot,add:.6,glow:1.6})}}),a.hide(),n.scale=1,n.slowT=0,n.frame("solo",{cut:!0,k:1,zoom:.96}),n.frame("solo",{k:1.2,zoom:1.12}),n.petals(jt(Dt(t)+.2,.5),70,{v:1.5,ttl:3.4,r:.5,size:.065,grav:.32}),n.sfx("qi"),n.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),t.play("stand",.7),n.after(.7,()=>{n.P.hushT=0}),n.after(.8,()=>{t.express(1,.9,.5),t.deep=1,n.tween(1,o=>{t.nod=-.14*o}).catch(()=>{})}),await n.wait(1.35),n.cine(!1)},async bamboo(n,t,e){await n.intro("\uC5F0\uBB34\uC9C4","\uD751\uC758\uC778",{l:"ang"}),n.cine(!0);let i=(r=3,a=.46)=>{let o=n.stage.cutBamboo(Dt(e),a,r);o.forEach((l,c)=>n.after(c*.05,()=>{n.cuts(l,1,{s:1.1,roll:.3,ttl:.35,color:13625087,front:!1}),n.petals(l,8,{tile:Ht.bamboo,color:[.4,.62,.44,1],v:1.2,size:.07,ttl:2.4})})),o.length&&n.sfx("bamboo")};n.caption("\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.",2.4),t.express(1,1.3,.8),n.frame("faceA",{cut:!0,k:1}),await n.real(1.1),n.apart(e,t,2.7),n.frame("low",{cut:!0}),await n.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",camO:{cut:!0},speed:1.1,onHit:()=>i(3,.9)}],[e,t,{clip:"sweep",res:"dodge",dodge:"duck",cam:"wide",speed:1.25,onHit:()=>i(2,.62)}],[e,t,{clip:"cleave",res:"block",cam:"wideR",camO:{hgt:1.75,ty:.64},speed:1.2,tail:.3}]]),n.detail(t,"tip"),await n.breath({dur:1.5,stand:!1,text:"\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4."}),await n.flow([[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.25}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",cam:"wideR",camO:{cut:!0},speed:1.25,tail:.18}]]),await n.cutin(t,"ser",.6),n.apart(t,e,2.6),await n.attack(t,e,{clip:"lunge",from:.52,res:"hit",speed:1.35,cam:n.portrait?"wideR":"wide",name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",hurt:"stagger",tail:.75,keep:!0,onHit:()=>{hh(n,t,e),e.kv+=t.face*1.2}}),await n.reset(.65),await n.flow([[e,t,{clip:"double",res:["block","dodge"],dodge:"side",cam:"wide",speed:1.35,tail:.2}],[t,e,{clip:"whirl",res:"block",cam:"low",speed:1.3}]]),await n.attack(t,e,{clip:"rising",res:"hit",heavy:!0,finish:!0,keep:!0,tail:.3,cam:"wideR",camO:{cut:!0,w:3.1},speed:1.3,onHit:()=>{e.kv+=t.face*3,n.after(.2,()=>{i(3,1),n.shake(.05),n.sfx("thud")})}}),e.kneel(1,.38),n.frame("wide",{k:2.6,tx:Dt(e)-t.face*.55,w:2.3,hgt:1.3}),await n.wait(.42),n.dust(e,12),n.sfx("thud"),n.shake(.03),await n.wait(.5),t.idleName="idleG",n.toIdle(t,.4),n.caption("\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.",1.9),e.kneel(0,.28),await n.wait(.3),n.smoke(jt(Dt(e),.35)),n.sfx("whoosh"),e.trailT=1,e.face=1,n.shotSpec=null;let s=n.token(Dt(e)+.1,.75,.2);await n.run(e,4.2,3.6),e.root.visible=!1,n.shot({yaw:.2,pitch:.62,tx:s.position.x,ty:.02,tz:s.position.z,dist:.95,fov:30,cut:!0,roll:0},1),n.camT.dist=.75,await n.real(1.5),n.cine(!1)},async spar(n,t,e){await n.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{r:"s"}),n.cine(!0),n.caption("\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.",2.2),n.frame("heroB",{cut:!0,k:1.2}),await n.real(1.4),n.frame("wide",{cut:!0}),await n.flow([[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.2}],[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.25}],[e,t,{clip:"cleave",res:"dodge",dodge:"side",cam:"wideR",camO:{hgt:2.05,ty:.74},speed:1.25,tail:.2}],[t,e,{clip:"whirl",res:"dodge",dodge:"hop",cam:"low",camO:{cut:!0},speed:1.3,tail:.2}],[e,t,{clip:"chop",res:"block",cam:"otsA",camO:{cut:!0},speed:1.3,tail:.3}]]),n.caption("\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.",3),await n.reset(.35),n.detail(t,"feet"),n.petals(jt(Dt(t)-.5,.25),16,{v:.5,dx:1.4,r:.5,h:.3,ttl:2,size:.05}),await n.breath({dur:1.2,stand:!1}),n.apart(t,e,2.5),await n.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.15}],[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.3,tail:.2}],[t,e,{clip:"twin",res:["block","block"],cam:"otsB",camO:{cut:!0,yaw:.74,w:2.3},speed:1.4,tail:.2}]]),await n.cutin(e,"s",.55),$i(n,e,.8),await n.attack(e,t,{clip:"lunge",res:"dodge",from:.5,dodge:"side",cam:"wideR",name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.3,tail:.25,keep:!0,onHit:()=>{aa(n,e,t,"side"),n.petals(jt(Dt(t),.5),40,{dx:e.face*2.4,v:1.2})}}),e.au&&(e.au.want=0),await n.reset(.25),n.face(t,{k:3}),await n.breath({dur:.9}),await n.attack(e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"otsB",camO:{cut:!0},speed:1.3,tail:.06,keep:!0}),n.after(.16,()=>{e.play("parry",.24,.62),e.rdT=1}),t.meet=null,await n.attack(t,e,{clip:"spin",from:.62,res:"stop",cam:"wide",camO:{cut:!0,zoom:.92,ty:.62},name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",hold:.35,keep:!0,speed:1.45,onHit:()=>{t.lh=1,t.deep=e.deep=1,n.after(.16,()=>n.flat(t)),n.after(.1,()=>n.frame("wide",{k:5,zoom:n.portrait?.9:.7,ty:.68})),e.express(1,1.5),n.rtween(.16,r=>{e.lean0=.07*r,e.nod=-.17*r}).catch(()=>{});let i=t.x,s=Dt(e)-t.face*.8;n.rtween(.14,r=>{t.x=i+(s-i)*r}).catch(()=>{}),$b(n,t,e),n.after(.35,()=>{e.meet=null,e.play("stand",.7)}),n.after(1.75,()=>{e.express(2,3,.9),n.rtween(.7,r=>{e.lean0=.07-.05*r,e.nod=-.15+.25*r}).catch(()=>{})}),hh(n,t,e,{far:2.4,y:.8})}}),await n.real(.42);{let i=Cl(e,t),s=i.distanceTo(t.tip)-.1;s>0&&s<.4&&(t.x+=t.face*s)}n.frame("neck",{cut:!0,k:1,w:n.portrait?1.2:1.05,hgt:.72,ty:.82,tx:Dt(e)-.24*t.face,yaw:.06*t.face}),n.flat(t),n.camSpin=.05,await n.real(1.7),n.cine(!1)},async betray(n,t,e){await n.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{short:!0,l:"cry",r:"smk"}),n.cine(!0),n.caption('"\uBC31\uB9AC\uD604\u2014!!"',1.6),await n.cutin(t,"cry",.7),n.apart(t,e,2.8),await n.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},speed:1.2}],[t,e,{clip:"combo",skip:1,res:["block","dodge"],dodge:"side",cam:"chaseB",camO:{cut:!0},speed:1.45,tail:.15,onHit:h=>{h||n.after(.1,()=>n.frame("wideR",{cut:!0,k:5,yaw:-.5}))}}]]),await n.attack(t,e,{clip:"chop",speed:1.4,res:"block",heavy:!0,repel:!0,cam:"wide"}),n.caption("\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC800\uB824 \uC628\uB2E4.",2.6),t.express(1,1.4),await n.wait(.3),await n.reset(),$i(n,e),n.warp(t,t.x-1.2),e.play("charge",.2,1.1),n.frame("heroB",{cut:!0,k:1}),await n.real(1),n.toIdle(e,.3),n.detail(t,"back"),await n.breath({dur:1.2,stand:!1,text:"\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C."}),await n.cutin(e,"smk",.65),n.apart(e,t,2.8),await n.flow([[e,t,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",camO:{cut:!0},name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.2,onHit:()=>{aa(n,e,t,"up"),n.crack(Dt(t),0,1.9),n.caption("\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.",2.4)}}],[e,t,{clip:"sweep",res:"hit",hurt:"stagger",cam:"wideR",speed:1.3,tail:.55}],[e,t,{clip:"cleave",res:"block",heavy:!0,breaks:!0,cam:"wide",camO:{hgt:1.75,ty:.66},speed:1.2,tail:.75,onHit:()=>Qb(n,t,e)}]]),n.caption("\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.",1.9),n.P.hushT=.8,n.detail(t,"stub"),t.express(1,2),e.root.visible=!1,n.stage.light(jt(Dt(t)+.3*t.face,1.1,1),[.7,.82,1],2.2),await n.real(1),n.P.hushT=0,await n.reset(.15),e.root.visible=!0;let i=-.625,s=i+.62-(t.x+t.kx);n.warp(t,t.x+s),n.warp(e,e.x+s),n.stage.gust+=1,$i(n,e,1.2),await n.attack(e,t,{clip:"lunge",from:.45,res:"hit",heavy:!0,down:!0,noslow:!0,cam:"wide",camO:{yaw:.3,k:5,cut:!0},keep:!0,tail:.05,speed:1.35,onHit:()=>aa(n,e,t)});let r=n.portrait,a=t.x+t.kx,o=n.stage.bay(a-.62),l=t.z,c=t.aim;t.kv=t.kx=0,t.dash=!0,t.play("heavy",.08,.7,.1),t.trailT=0,t.fling={d:jt(.25,0,1).normalize(),k:0},n.slow(.35,.22),n.after(.24,()=>{n.flows.drop(),n.speed(!1),n.stage.fog.visible=!1,n.shotSpec=null,n.shot({yaw:r?.06:-.5,pitch:.06,tx:o+(r?.16:.12),ty:.7,tz:-2.1,dist:r?4.9:3.3,fov:34,cut:!0,roll:.03},2),n.camSpin=0}),n.sfx("whoosh"),n.tween(.42,h=>{t.x=a+(o-a)*h,t.z=l+(-2.34-l)*h,t.y=.16*Math.sin(Math.PI*h)-.02*h,t.aim=c-1.1*Math.min(1,h*1.8),t.fling.k=.8*Math.min(1,h*2.4),t.tilt=.62*h,t.tiltV=0},h=>1-Math.pow(1-h,1.7)).catch(()=>{}),await n.wait(.41),n.breakRail(o),n.hitstop(.16),n.shake(.06),n.sfx("thud"),n.stage.light(jt(o,.7,-2.2),[.62,.78,1],5),n.pl.position.set(o,.9,-1.7),n.pl.color.set(11061503),n.pl.intensity=9,n.stage.light(jt(o-.5,1.1,-3.4),[.7,.86,1],7),t.edge.value=1,n.slow(.32,.3),await n.tween(.66,h=>{t.z=-2.34-1.25*h,t.x=o-.05*h,t.y=-.02+.22*Math.sin(Math.PI*Math.min(1,h*1.6))*(h<.625?1:0)-2.5*h*h,t.tilt=.62+1*h,t.tiltV=0},h=>h);{let h=n.stage.abyss(o,-4.2);n.stage.floor.visible=n.stage.sh.visible=!1,n.slowT=0,n.scale=1,t.fling.d=jt(.1,1,.15).normalize(),t.fling.k=.85,t.tilt=1.5,n.shotSpec=null,n.shot({yaw:.3,pitch:1,tx:o+.12,ty:-8.45,tz:-4.15,dist:r?6.6:5.6,fov:r?44:36,cut:!0,roll:.1},1),n.camT.roll=-.08,n.sfx("whoosh"),await n.tween(.8,d=>{t.y=-2.5-6.8*Math.pow(d,1.25),t.x=o+(r?.34-.14*d:.2*d),t.z=-3.42-.73*d,t.aim=c-1.1+1.2*d,t.tiltV=0},d=>d),t.root.visible=!1;let u=jt(o+.2,-9.3,-4.15);for(let d of[1,1.8])n.after(.06+(d-1)*.16,()=>n.bursts.add("ring",jt(u.x,-9.36,u.z),{s0:.3,s1:2*d,ttl:.8*d,color:10336480,a:.38,glow:.9}));n.flows.splash(jt(u.x,-9.38,u.z),{h:2.1,r:.5,ttl:1.15}),n.parts.burst(u,70,{speed:1.7,color:[.86,.93,1,.95],size:.075,ttl:1.1,grav:6.5,drag:.5,up:4.6,tile:Ht.dot,stretch:.05}),n.parts.burst(u,46,{speed:.8,color:[.9,.95,1,.9],size:.05,ttl:1.2,grav:7,drag:.4,up:6,tile:Ht.dot,stretch:.06}),n.parts.burst(u,18,{speed:1.2,color:[.8,.88,1,.22],size:.42,ttl:1,grav:.5,drag:2.4,up:1.6,jit:.3,tile:Ht.smoke}),n.shake(.06),n.sfx("thud"),await n.real(1),h.visible=!1,n.stage.floor.visible=n.stage.sh.visible=!0}n.stage.fog.visible=!0,t.dash=!1,t.fling=null,e.au&&(e.au.want=e.au.k=0),e.play("stand",0,1,.6),e.deep=1,e.express(0,0),n.warp(e,o+.55),e.z=-1.35,e.aim=0,e.nod=.3,n.scale=1,n.slowT=0,n.P.hushT=.45,e.kx=e.kv=0,e.update(0),n.frame("faceB",{cut:!0,k:1,w:.7,hgt:.56,yaw:-.72,pitch:-.12,clear:!1}),await n.real(1.1),e.aim=-1.2,e.nod=.5,e.update(0),n.shotSpec=null,n.shot({yaw:-.3,pitch:-.02,tx:o+(r?.42:.3),ty:.72,tz:-1.5,dist:r?4:3.1,fov:34,cut:!0,roll:0},1),n.camSpin=-.05,n.camT.dist=r?3.5:2.7,await n.real(1.8),n.P.hushT=0,n.cine(!1)},async hyun(n,t,e){await n.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604",{short:!0}),n.cine(!0);let i=t.x,s=e.x,r=.54;n.warp(t,i-r),n.warp(e,s+r),n.stage.prints(-6.2,t.x-.06,t.z),n.stage.prints(6.2,e.x+.06,e.z),n.move(t,i,1.5).catch(()=>{}),n.move(e,s,1.5).catch(()=>{});for(let[h,u]of[[.85,0],[1.4,.5]])n.after(h,()=>{n.stage.prints(i-r*(1-u)-.06,i-r*(.5-u)-.04,t.z),n.stage.prints(s+r*(1-u)+.06,s+r*(.5-u)+.04,e.z)});n.caption("\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.",2.4),n.shotSpec=null,n.shot({yaw:n.portrait?1.12:.3,pitch:n.portrait?.42:.62,tx:(i+s)/2,ty:.3,tz:0,dist:n.portrait?8:4.6,fov:34,cut:!0,roll:0},.8),n.camT.pitch=.34,n.camT.dist*=.86,await n.real(1.5),$i(n,e),e.play("charge",.2,1.15),n.frame("heroB",{cut:!0,k:1.2}),await n.real(1.2),n.toIdle(e,.25),await n.flow([[e,t,{clip:"cross",res:"block",cam:"wide",speed:1.3}],[e,t,{clip:"double",res:["block","block"],cam:"wideR",speed:1.4}],[e,t,{clip:"cleave",res:"hit",heavy:!0,cam:"low",speed:1.3,tail:.5,onHit:()=>n.crack(Dt(t),0,1.4)}]]),n.caption("\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.",2.8),await n.wait(.3),await n.reset(),n.detail(t,"mist"),n.petals(jt(Dt(t)+.5*t.face,1.25),14,{v:.25,r:.5,h:.3,up:-.2,ttl:4,size:.045,grav:.22}),t.express(2,1.3),await n.breath({dur:1.8,stand:!1,text:"\u2026\uBE44\uC6B4\uB2E4. \uB208\uC774 \uC5B9\uD788\uBA74 \uB193\uB358, \uADF8 \uB9E4\uD654 \uAC00\uC9C0\uCC98\uB7FC."});let a=()=>{t.trailT=.4,n.petals(jt(Dt(t),.6),12,{v:.7,ttl:1.8,size:.05})};$i(n,e),await n.cutin(e,"ang",.55),n.apart(e,t,2.7),await n.attack(e,t,{clip:"leap",res:"dodge",dodge:"roll",fly:!0,cam:"low",camO:{cut:!0,ty:.16,hgt:2.2,pitch:.07},speed:1.2,name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",keep:!0,tail:.55,onHit:()=>{aa(n,e,t,"over"),a()}}),n.toIdle(e,.3),n.toIdle(t,.3),n.frame("wide",{cut:!0}),await n.swap(.36),await n.flow([[e,t,{clip:"sweep",res:"dodge",dodge:"weave",cam:"wideR",speed:1.35,tail:.18,onHit:a}],[t,e,{clip:"cross",res:"hit",cam:"chaseA",camO:{cut:!0},speed:1.35,tail:.3}]]),n.frame("wide",{k:4}),n.toIdle(t,.25),n.caption("\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.",2.2),await n.reset(.3),$i(n,e),await n.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["weave","hop"],cam:"wideR",camO:{cut:!0,zoom:1.08},speed:1.4,tail:.18,onHit:a}],[t,e,{clip:"rising",res:"hit",cam:"low",camO:{hgt:1.55,ty:.52},speed:1.35,tail:.3}]]),n.caption("\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.",2.2),await n.reset(.3),$i(n,e),e.express(0,1.6,1),n.frame("faceB",{cut:!0,k:1.5,w:.38,hgt:.3,yaw:1*e.face,pitch:-.02,tx:Dt(e)-e.face*.04,dty:.05,clear:!1}),await n.real(.8),await n.attack(e,t,{clip:"lunge",from:.4,speed:1.45,res:"dodge",dodge:"side",cam:"otsA",camO:{cut:!0},keep:!0,tail:.2,onHit:()=>{aa(n,e,t,"side"),a()}}),await n.reset(.2),await n.cutin(t,"sad",.65),n.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await nf(n,t,e),e.au&&(e.au.want=0),e.play("stagger",.1,.8),e.kv+=t.face*1.5,t.rmK=0,t.play("stand",.5);let o=t.face,l=Dt(e)+o*.42,c=n.disarm(e,l,-.42,{t:.95,h:.75,n:2}).catch(()=>{});n.slow(.5,1.5),n.frame("wideR",{k:5,cut:!0}),n.wait(.16).then(()=>n.turn(e,.46)).catch(()=>{}),await n.wait(.8),n.shotSpec=null,n.shot({yaw:.34*o,pitch:.1,tx:l-o*.06,ty:.25,tz:-.36,dist:n.portrait?2.9:1.8,fov:30,cut:!0,roll:0},1),n.camSpin=.06,await c,e.kneel(1,.55),n.scale=1,n.slowT=0,await n.real(.85),t.lh=1,t.deep=e.deep=1,t.warped=!0,t.x=Dt(e)+o*.6,t.kx=0,t.face=-o,t.aim=0,t.play("spin",0,1,1.12),t.z=.2,e.kx=e.kv=0,e.play("hit",0,.5,.45),e.meet={at:()=>jt(Dt(e)-e.face*.1,.04,.3),a:.01,b:.2,tip:!0,hold:!0},n.frame("wide",{cut:!0,k:1.4,zoom:.95}),await n.wait(.2),t.cur.paused=!0,t.meet={at:()=>Cl(e,t).add(jt(t.face*.06,.025,.075)),a:.25,b:.2,tip:!0,hold:!0,lim:1.1},e.nod=-.2,e.express(1,9,1),n.dustSnow(Dt(e)),await n.real(1.2);{let h=Cl(e,t),u=(h.x-t.tip.x)*t.face;u>.02&&u<.45&&(t.x+=t.face*(u-.01))}n.frame("neck",{cut:!0,k:1,w:1.3,hgt:1,ty:.68,yaw:-.1*t.face}),n.flat(t),await n.real(1.2),n.frame("faceB",{cut:!0,k:1,w:n.portrait?.5:.46,hgt:n.portrait?.5:.38,fov:n.portrait?26:22,yaw:.1*e.face,pitch:.1,tx:Dt(e)+e.face*.1,dty:-.05,clear:!1}),await n.real(1.1),t.express(1,2,.6),n.frame("closeA",{cut:!0,k:1,w:1.05,hgt:.7,yaw:.16*t.face,pitch:0,tx:Dt(t)+t.face*.26,clear:!1}),await n.real(1.5),n.cine(!1)},async final(n,t,e){await n.intro("\uC5F0\uBB34\uC9C4","\uB0A8\uAD81\uD601"),n.cine(!0),$i(n,e,.8);let i=n.fighters&&tv(n,e);n.caption("\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.",2.8),n.frame("heroB",{k:1.2,cut:!0}),await n.real(1),await n.cutin(e,"smk",.55),n.apart(e,t,2.6),await n.flow([[e,t,{clip:"broad",res:"dodge",dodge:"hop",fly:!0,cam:"top",camO:{cut:!0,tx:(Dt(t)+Dt(e))/2-(n.portrait?0:.42),ty:n.portrait?.42:.3,pitch:n.portrait?.55:.75,zoom:n.portrait?.9:1.22},name:"\u8987\u5929\u7F61\u6C23",sub:"\uD328\uCC9C\uAC15\uAE30",speed:1.05,tail:.3,onHit:()=>{n.frame("low",{cut:!0,k:3}),Zs(n,e,5)}}],[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.35}],[t,e,{clip:"chop",res:"block",cam:"chaseA",camO:{cut:!0},speed:1.4}],[e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.2,tail:.2,onHit:()=>Zs(n,e,2)}]]),await n.attack(t,e,{clip:"cleave",res:"block",repel:!0,heavy:!0,cam:"wide",keep:!0,tail:.3,speed:1.35}),n.caption("\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.",2.4),n.toIdle(e,.3),$i(n,e,1),await n.wait(.2),await n.flow([[e,t,{clip:"chop",res:"block",heavy:!0,cam:"wideR",speed:1.2,onHit:()=>Zs(n,e,3)}],[e,t,{clip:"cleave",res:"hit",heavy:!0,finish:!0,cam:"low",speed:1.2,tail:.5,onHit:()=>Zs(n,e,5)}]]),n.frame("wide",{k:4,zoom:1.2}),n.caption("\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.",2.6),await n.wait(.35),await n.reset(),n.detail(t,"rise"),await n.breath({dur:2.1,stand:!1,text:"\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B."});let s=()=>{t.trailT=.4};await n.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["weave","duck"],cam:"wide",speed:1.3,tail:.2,onHit:()=>{Zs(n,e,2),s()}}],[t,e,{clip:"whirl",res:"hit",cam:"low",camO:{cut:!0,pitch:-.16,ty:.5},speed:1.4,tail:.2}],[e,t,{clip:"sweep",res:"dodge",dodge:"side",cam:"top",camO:{cut:!0,zoom:n.portrait?1.3:1.12,pitch:.62,ty:.42},speed:1.3,tail:.18,onHit:()=>{Zs(n,e,3),s()}}]]),await n.reset(.15),n.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131","left"),await nf(n,t,e,{wait:.42,hold:.55,fin:"snow"}),e.play("heavy",.08,1),e.kv+=t.face*2,e.au&&(e.au.want=.3),n.name.classList.remove("on"),n.nameEnd=0,n.frame("wideR",{k:5,cut:!0}),n.caption('"\uC774, \uC774\uB188\uC774\u2026!"',1.8),await n.wait(.9),n.toIdle(t,.3),await n.wait(.25);{let u=(Dt(t)+Dt(e))/2*.4,d=Math.sign(Dt(t)-Dt(e))||1;t.face=-d,e.face=d,t.aim=e.aim=0,n.warp(t,u+d*1.05),n.warp(e,u-d*1.05),t.play("idleG",0),e.play("idleC",0)}$i(n,e,1.25),n.frame("faceB",{k:1.2,cut:!0,w:.6,hgt:.56}),n.caption("\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.",2.6),e.play("charge",.2,.9),e.gather=!0,e.express(0,3,.9),n.stage.gust+=1.5,await n.real(1.1),n.frame("wide",{k:2,cut:!0,zoom:1.12,pitch:-.06});for(let u=0;u<6;u++)n.after(u*.16,()=>{if(n.dead)return;let d=u%2?1:-1;n.flows.pillar(jt(Dt(e)+d*(.35+u*.13),0,-.3-de()*.5),oa,{h:1.5+de()*.4,w:.85,ttl:1}),n.crack(Dt(e)+d*.3*u,-.1,1.3),n.shake(.03+u*.008),n.sfx("thud")});await n.real(1.5),n.flows.drop();let r=e.x;n.warp(e,r+e.face*-1.5),n.frame("hero",{k:2.5,cut:!0,yaw:.35*t.face}),t.play("focus",.3),await n.breath({dur:2,text:"\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4."}),e.gather=!1,i.off=!0,await n.cutin(t,"blink",.7),n.warp(e,r),n.frame("wide",{cut:!0,zoom:1.05}),n.slow(.015,99),n.ink(!0,jt(Dt(t),.7)),n.title("\u96EA\u88CF\u7121\u540D","\uC124\uB9AC\uBB34\uBA85","ink"),n.sfx("wind"),await n.real(1.35);let a=t.face,o=Dt(e)+a*1.02,l=t.x;n.scale=1,n.slowT=0,t.rmK=0,t.play("chop",.05,1.6,.2),t.trailT=.3,n.sfx("slash"),t.dash=!0,await n.tween(.24,u=>{t.x=l+(o-l)*u,t.z=.36*Math.sin(u*Math.PI)}),t.dash=!1,t.clearGhosts();let c=jt(Dt(e),.72,.3);n.slow(.02,99),n.cuts(c,1,{ink:!0,color:328965,s:7,roll:-.22,ttl:.09}),await n.real(1.25),n.ink(!1),n.scale=1,n.slowT=0,n.impactCut(2),n.breakSword(e,.4,{stick:[Dt(e)-a*.85,.42]}),n.sfx("snap"),n.sfx("qi"),e.au&&(e.au.want=0),e.au=null,e.play("stagger",.1,.36),t.play("stand",.4),n.impact(c,{big:!0,ring:!0,tint:sf,dir:a}),n.shake(.09),n.sfx("hit"),n.sfx("thud"),n.frame("wideR",Object.assign({cut:!0,k:3,yaw:e.face*(n.portrait?.8:.3),spin:0},n.portrait?{tx:(Dt(t)+Dt(e))/2+e.face*.22,zoom:.94}:{})),n.slow(.3,1.4),n.petals(jt(Dt(e),.1),90,{tile:Ht.snow,color:[1,1,1,.95],v:2.6,r:1.1,size:.045,ttl:3,up:1.3,grav:1.1}),e.express(1,2.4),await n.wait(.62);let h=Dt(e);e.kneel(1,.5),e.nod=-.42,e.cur&&e.cur.setEffectiveTimeScale(2.6),await n.wait(.5),n.scale=1,n.slowT=0,e.meet={at:()=>jt(Dt(e)+e.face*.34,.02,.2),a:.4,b:.3,tip:!0,hold:!0,lim:.9},n.dustSnow(h,46),n.sfx("thud"),n.shake(.05),n.punch(8),await n.real(.75),n.shotSpec=null,n.shot({yaw:.3,pitch:.1,tx:h-a*.85,ty:.15,tz:.4,dist:1.25,fov:30,cut:!0,roll:0},1),n.camSpin=.06,await n.real(.8),n.face(t,{k:1,w:.5,hgt:.44}),e.root.visible=!1,t.express(2,.5),n.puff(t,12),await n.real(1.15),e.root.visible=!0,t.face=-a,t.aim=0,t.trn=0,t.play("stand",0,1,.6),t.x=Dt(t),t.kx=t.kv=0,e.nod=-.3,n.frame("wide",{cut:!0,k:1,zoom:1}),n.frame("wide",{k:.8,cut:!1,zoom:.84}),t.deep=1,n.tween(1.2,u=>{t.nod=.16*u}).catch(()=>{}),await n.real(1.7),n.cine(!1)}};function tv(n,t){let e={off:!1},i=()=>{n.dead||e.off||t.down||(n.parts.spawn([Dt(t)+(de()-.5)*.8,.06,-.4-de()*.4],[(de()-.5)*.1,.2+de()*.16,-.05],[1,.94,.92,.2],.17,1,0,.6,0,{tile:Ht.smoke,grow:1.9}),de()<.5&&n.parts.spawn([Dt(t)+(de()-.5)*.6,.03,.12+de()*.1],[(de()-.5)*.2,.05,.05],[1,.95,.93,.16],.07,.45,0,.6,0,{tile:Ht.smoke,grow:1.4}),n.after(.12,i))};return i(),e}var rf={en:{'"\uBC31\uB9AC\uD604\u2014!!"':'"Baekri Hyeon\u2014!!"','"\uC774, \uC774\uB188\uC774\u2026!"':'"You... you little...!"',"\u2026\uBE44\uC6B4\uB2E4. \uB208\uC774 \uC5B9\uD788\uBA74 \uB193\uB358, \uADF8 \uB9E4\uD654 \uAC00\uC9C0\uCC98\uB7FC.":"...Empty. Like the plum branch that lets its snow go.","\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B.":"...Count your breaths. One. Two. Three.",\uAC74\uB108\uB6F0\uAE30:"Skip","\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.":"Snow melts to steam with every step. A hundred and twenty years of inner energy.","\uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC800\uB824 \uC628\uB2E4.":"From wrist to shoulder, my arm goes numb.","\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.":"The blade never reaches me.","\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.":"The sword broke. My father's sword.",\uB099\uB9E4\uBB34\uC131:"Falling Plum, No Sound",\uB0A8\uAD81\uD601:"Namgung Hyeok","\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4.":"In the snow there are no names. Breathe all the way out.","\uB208\uBC2D\uC5D0 \uB450 \uC0AC\uB78C\uC758 \uBC1C\uC790\uAD6D\uB9CC \uB0A8\uC558\uB2E4.":"Two sets of footprints in the snow. No one else's.","\uB2A6\uC5C8\uB2E4. \uC228\uC774 \uCC3C\uB2E4.":"Too late. I ran out of air.","\uB458.":"Two.","\uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4.":"Meeting it is force, too.","\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.":"The Alliance Leader draws up all hundred and twenty years of it.",\uBB34\uB9BC\uB9F9\uC8FC:"Leader of the Martial Alliance","\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790":"Pupil of a Nameless Mountain","\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.":"Holding back is force. Meeting it is force. Force cannot win this.","\uBC1B\uC544 \uB0B4\uB294 \uAC83\uC740 \uD798\uC774\uB2E4.":"Holding it back is force.","\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.":"It was not a weight anyone could hold back.","\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4.":"Don't hold it back. Don't meet it. Just let go.",\uBC31\uB9AC\uD604:"Baekri Hyeon",\uBC31\uD64D\uAD00\uC77C:"White Rainbow Pierces the Sun","\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.":"It won't cut. His qi stands like a wall.","\uBCF5\uBA74\uC758 \uC790\uAC1D":"The Masked Assassin","\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.":"The mask slips away beyond the bamboo.","\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.":"My brother's sword has no openings. Except between one breath and the next.",\uC124\uB9AC\uBB34\uBA85:"Nameless in the Snow","\uC218\uBC31 \uAC1C\uC758 \uB208\uC774 \uBE44\uBB34\uB300\uB85C \uBAA8\uC778\uB2E4.":"Hundreds of eyes turn to the stage.",\uC228:"breath","\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C.":"Take it with breath, the way Teacher taught.","\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026":"Steadying the breath\u2026","\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.":"Cut when your breath is all the way out. Exactly then.","\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.":"All his inner energy, cutting only air.",\uC5F0\uBB34\uC9C4:"Yeon Mujin","\uC774\uB974\uB2E4. \uD798\uC774 \uB4E4\uC5B4\uAC14\uB2E4.":"Too early. I tensed up.","\uC774\uB984 \uC5C6\uB294 \uAC80":"The Sword Without a Name","\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615":"First Disciple of Cheongun",\uCCAD\uD48D\uBD88\uC9C4:"Clear Wind Sweeps the Dust","\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.":"The same mask as that night eight years ago. My hands shake.",\uD328\uCC9C\uAC15\uAE30:"Heaven-Conquering Qi","\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4.":"One, two, three. A long breath out.","\uD558\uB098.":"One.",\uD751\uC758\uC778:"Man in Black","\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.":"Force alone cannot overcome a hundred and twenty years."}};var Pl=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq1Zkdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:59Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),y=0;y<g.length;++y){var v=g.charCodeAt(y);b[y]=v>96?v-97:v>64?v-39:v+4}for(var w=0,y=0;y<g.length;++y)b[w++]=b[y]<60?i[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,w)}function l(g,b,y,v,w,S,_){var M=g.exports.sbrk,R=v+3&-4,A=M(R*w),D=M(S.length),I=new Uint8Array(g.exports.memory.buffer);I.set(S,D);var L=b(A,v,w,D,S.length);if(L==0&&_&&_(A,R,w),y.set(I.subarray(A,A+v*w)),M(A-M(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(y){var v=y.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function x(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),y=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(y),w=u.length;w<g;++w)u[w]=f(v);for(var w=g;w<u.length;++w)u[w].object.postMessage({});u.length=g,URL.revokeObjectURL(v)}function p(g,b,y,v,w){for(var S=u[0],_=1;_<u.length;++_)u[_].pending<S.pending&&(S=u[_]);return new Promise(function(M,R){var A=new Uint8Array(y),D=++d;S.pending+=g,S.requests[D]={resolve:M,reject:R},S.object.postMessage({id:D,count:g,size:b,source:A,mode:v,filter:w},[A.buffer])})}function m(g){var b=g.data;self.ready.then(function(y){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);l(y,y.exports[b.mode],v,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:b.id,count:b.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){x(g)},decodeVertexBuffer:function(g,b,y,v,w){l(r,r.exports.meshopt_decodeVertexBuffer,g,b,y,v,r.exports[c[w]])},decodeIndexBuffer:function(g,b,y,v){l(r,r.exports.meshopt_decodeIndexBuffer,g,b,y,v)},decodeIndexSequence:function(g,b,y,v){l(r,r.exports.meshopt_decodeIndexSequence,g,b,y,v)},decodeGltfBuffer:function(g,b,y,v,w,S){l(r,r.exports[h[w]],g,b,y,v,r.exports[c[S]])},decodeGltfBufferAsync:function(g,b,y,v,w){return u.length>0?p(g,b,y,h[v],c[w]):a.then(function(){var S=new Uint8Array(g*b);return l(r,r.exports[h[v]],S,g,b,y,r.exports[c[w]]),S})}}})();var _i={};_i.supported=!0;_i.ready=Promise.resolve();function yi(n){if(!n)throw new Error("Assertion failed")}function Il(n){return n>>>1^-(n&1)}_i.decodeVertexBuffer=(n,t,e,i,s)=>{yi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),l=r===0?e:e+e/4,c=i.length-l,h=i.slice(c,c+e),u=r===0?null:i.slice(c+e,c+l),d=1,f=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<t;p+=a){let m=Math.min(t-p,a),g=(m+15&-16)>>>4,b=(g+3&-4)>>>2,y=d;d+=r===0?0:e/4,o.fill(0);for(let v=0;v<e;v++){let w=v*m,S=r===0?0:i[y+(v>>>2)]>>>((v&3)<<1)&3;if(S===2)continue;if(S===3){o.set(i.subarray(d,d+m),w),d+=m;continue}let _=d;d+=b;for(let M=0;M<g;M++){let R=i[_+(M>>>2)]>>>((M&3)<<1)&3,A=f[r===0?0:S+1][R],D=w+(M<<4);if(A!==0)if(A===1){let I=d;d+=2;for(let L=0;L<16;L++){let C=L&7,F=i[I+(L>>>3)]>>>C&1;F===1&&(F=i[d++]),o[D+L]=F}}else if(A===2){let I=d;d+=4;for(let L=0;L<16;L++){let C=6-((L&3)<<1),F=i[I+(L>>>2)]>>>C&3;F===3&&(F=i[d++]),o[D+L]=F}}else if(A===4){let I=d;d+=8;for(let L=0;L<16;L++){let C=4-((L&1)<<2),F=i[I+(L>>>1)]>>>C&15;F===15&&(F=i[d++]),o[D+L]=F}}else o.set(i.subarray(d,d+16),D),d+=16}}for(let v=0;v<m;v++){let w=p+v;for(let S=0;S<e;S+=4){let _=r===0?0:u[S>>>2]&3;if(yi(_!==3),_===0)for(let M=S;M<S+4;M++){let R=Il(o[M*m+v]),A=h[M]+R&255,D=w*e+M;n[D]=h[M]=A}else if(_===1)for(let M=S;M<S+4;M+=2){let R=Il(o[M*m+v]+(o[(M+1)*m+v]<<8)),A=h[M]+(h[M+1]<<8);A=A+R&65535;let D=w*e+M;n[D]=h[M]=A&255,n[D+1]=h[M+1]=A>>>8}else if(_===2){let M=S,R=o[M*m+v]+(o[(M+1)*m+v]<<8)+(o[(M+2)*m+v]<<16)+(o[(M+3)*m+v]<<24),A=h[M]+(h[M+1]<<8)+(h[M+2]<<16)+(h[M+3]<<24),D=u[S>>>2]>>>4;A=A^(R>>>D|R<<32-D);let I=w*e+M;n[I]=h[M]=A&255,n[I+1]=h[M+1]=A>>>8&255,n[I+2]=h[M+2]=A>>>16&255,n[I+3]=h[M+3]=A>>>24}}}}let x=Math.max(l,r===0?32:24);if(yi(d==i.length-x),s==="OCTAHEDRAL"){yi(e===4||e===8);let p=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4),m=e===4?127:32767;for(let g=0;g<t*4;g+=4){let b=p[g+0],y=p[g+1],v=p[g+2];b/=v,y/=v;let w=1-Math.abs(b)-Math.abs(y),S=Math.max(-w,0);b-=b>=0?S:-S,y-=y>=0?S:-S;let _=m/Math.sqrt(b*b+y*y+w*w);p[g+0]=Math.round(b*_),p[g+1]=Math.round(y*_),p[g+2]=Math.round(w*_)}}else if(s==="QUATERNION"){yi(e===8);let p=new Int16Array(n.buffer,n.byteOffset,t*4);for(let m=0;m<t*4;m+=4){let g=p[m+3],b=g&3,y=Math.SQRT1_2/(g|3),v=p[m+0]*y,w=p[m+1]*y,S=p[m+2]*y,_=Math.sqrt(Math.max(0,1-v*v-w*w-S*S));p[m+(b+1)%4]=Math.round(v*32767),p[m+(b+2)%4]=Math.round(w*32767),p[m+(b+3)%4]=Math.round(S*32767),p[m+(b+0)%4]=Math.round(_*32767)}}else if(s==="EXPONENTIAL"){yi((e&3)===0);let p=new Uint32Array(1),m=new Float32Array(p.buffer),g=new Int32Array(n.buffer,n.byteOffset,t*(e/4)),b=new Float32Array(n.buffer,n.byteOffset,t*(e/4));for(let y=0;y<t*(e/4);y++){let v=g[y],w=v>>24,S=v<<8>>8;p[0]=w+127<<23,b[y]=m[0]*S}}else if(s==="COLOR"){yi(e===4||e===8);let p=(1<<e*2)-1,m=new(e===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,t*4),g=new(e===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,t*4);for(let b=0;b<t*4;b+=4){let y=m[b+0],v=g[b+1],w=g[b+2],S=m[b+3],M=(1<<31-Math.clz32(S)+1)-1,R=y+v-w,A=y+w,D=y-v-w,I=S&M>>1;I=I<<1|I&1;let L=p/M;m[b+0]=Math.round(R*L),m[b+1]=Math.round(A*L),m[b+2]=Math.round(D*L),m[b+3]=Math.round(I*L)}}};function os(n,t){return n[n.offset-1-t&n.length-1]}function ze(n,t){let e=n.offset;n[e]=t,n.offset=e+1&n.length-1}_i.decodeIndexBuffer=(n,t,e,i)=>{yi(i[0]===225),yi(t%3===0),yi(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=t/3,a=1,o=a+r,l=i.length-16;function c(){let m=0;for(let g=0;;g+=7){let b=i[o++];if(m|=(b&127)<<g,b<128)return m}}let h=0,u=0,d=new Uint32Array(32),f=new Uint32Array(16);d.offset=0,f.offset=0;function x(m){return u+=Il(m)}let p=0;for(let m=0;m<r;m++){let g=i[a++],b=g>>>4,y=g&15;if(b<15){let v=os(d,(b<<1)+0),w=os(d,(b<<1)+1),S=-1;if(y===0)S=h++,ze(f,S);else if(y<13)S=os(f,y);else if(y===13)S=--u,ze(f,S);else if(y===14)S=++u,ze(f,S);else if(y===15){let _=c();S=x(_),ze(f,S)}ze(d,w),ze(d,S),ze(d,S),ze(d,v),s[p++]=v,s[p++]=w,s[p++]=S}else{let v=-1,w=-1,S=-1;if(y<14){let _=i[l+y],M=_>>>4,R=_&15;v=h++,M===0?w=h++:w=os(f,M-1),R===0?S=h++:S=os(f,R-1),ze(f,v),M===0&&ze(f,w),R===0&&ze(f,S)}else{let _=i[o++];_===0&&(h=0);let M=_>>>4,R=_&15;y===14?v=h++:v=x(c()),M===0?w=h++:M===15?w=x(c()):w=os(f,M-1),R===0?S=h++:R===15?S=x(c()):S=os(f,R-1),ze(f,v),(M===0||M===15)&&ze(f,w),(R===0||R===15)&&ze(f,S)}ze(d,v),ze(d,w),ze(d,w),ze(d,S),ze(d,S),ze(d,v),s[p++]=v,s[p++]=w,s[p++]=S}}};_i.decodeIndexSequence=(n,t,e,i)=>{yi(i[0]===209),yi(e===2||e===4);let s;e===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<t;l++){let c=a(),h=c&1,u=Il(c>>>1);s[l]=o[h]+=u}};_i.decodeGltfBuffer=(n,t,e,i,s,r)=>{let a={ATTRIBUTES:_i.decodeVertexBuffer,TRIANGLES:_i.decodeIndexBuffer,INDICES:_i.decodeIndexSequence};yi(a[s]!==void 0),a[s](n,t,e,i,r)};_i.decodeGltfBufferAsync=(n,t,e,i,s)=>{let r=new Uint8Array(n*t);return _i.decodeGltfBuffer(r,n,t,e,i,s),Promise.resolve(r)};function af(n){let t={p:{}},e=(d,f)=>t.p[d]||(t.p[d]=f().catch(x=>{throw delete t.p[d],x}));async function i(d){let f=await fetch(d);if(!f.ok)throw new Error(d+" "+f.status);return f.json()}async function s(d){let f=await fetch(d);if(!f.ok)throw new Error(d+" "+f.status);return new Uint8Array(await f.arrayBuffer())}let r=d=>d.data?Promise.resolve(Uint8Array.from(atob(d.data),f=>f.charCodeAt(0))):s(n+d.file),a=()=>e("dec",()=>(Pl.supported?Pl.ready.then(()=>Pl):Promise.reject(new Error("no wasm"))).catch(()=>_i)),o=d=>e("m:"+d,async()=>{let f=await i(n+d+".json");if(!f.bin)return f;let[x,p]=await Promise.all([r(f.bin),a()]),m=D=>x.subarray(f.bin.at[D][0],f.bin.at[D][0]+f.bin.at[D][1]),g=f.n,b=new Uint8Array(g*24),y=new Uint8Array(f.bin.icount*f.bin.isz);p.decodeVertexBuffer(b,g,24,m("v")),p.decodeIndexBuffer(y,f.bin.icount,f.bin.isz,m("i"));let v=new Uint8Array(g*6),w=new Uint8Array(g*4),S=new Uint8Array(g*4),_=new Uint8Array(g*4),M=new Uint8Array(g*3),R=f.lod?new Uint8Array(g*3):null,A=f.lod&&f.lod.map((D,I)=>{let L=new Uint8Array(D*f.bin.isz);return p.decodeIndexBuffer(L,D,f.bin.isz,m("ls"[I])),L});for(let D=0,I=0;D<g;D++,I+=24){for(let L=0;L<6;L++)v[D*6+L]=b[I+L];for(let L=0;L<4;L++)w[D*4+L]=b[I+6+L],S[D*4+L]=b[I+10+L],_[D*4+L]=b[I+14+L];for(let L=0;L<3;L++)M[D*3+L]=b[I+18+L],R&&(R[D*3+L]=b[I+21+L])}return Object.assign(f,{pos:v,uv:w,jo:S,we:_,nor:M,idx:y},R?{cloth:R,lodL:A[0],lodS:A[1]}:{})}),l=d=>e("f:"+d,()=>new Pn().loadAsync(n+"face_"+d+".webp").catch(()=>null)),c=()=>{try{return matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||(navigator.deviceMemory||8)<=3}catch{return!1}};return{face:l,model:o,texture:d=>e("t:"+d,()=>new Pn().loadAsync(n+d+".webp").then(f=>{let x=f.image;if(!c()||x.width<=2048)return f;let p=document.createElement("canvas");p.width=p.height=2048;let m=p.getContext("2d");return m.imageSmoothingQuality="high",m.drawImage(x,0,0,2048,2048),new Ye(p)})),clips:()=>e("clips",async()=>{let[d,f]=await Promise.all([i(n+"clips.json"),o("mj")]),x=d;if(d.bin){let[p,m]=await Promise.all([r(d.bin),a()]);x={};let g=(b,y,v)=>{let w=new Uint8Array(y*v),S=d.bin.at[b];return m.decodeVertexBuffer(w,y,v,p.subarray(S[0],S[0]+S[1])),w};for(let[b,y]of Object.entries(d.clips)){let v=Object.assign({},y,{rot:{},tr:{}});for(let[w,S]of Object.entries(y.rot))v.rot[w]=g(b+"/r/"+w,S,8);for(let[w,S]of Object.entries(y.tr||{}))v.tr[w]=g(b+"/t/"+w,S,12);x[b]=v}}return Kd(x,f.rest[0])})}}var ph="b3d/",Bi={mj:{model:"mj",scale:1,idle:"idleG",hem:.33,trail:10475775,locks:{at:[.005,.962,-.036],n:20,len:.215,w:.0088,color:3816524,cord:11019036},sword:{kind:"jian",len:.44,blade:14213868,guard:4868684,plain:!0,grip:3806482,tassel:2903930}},bh:{model:"bh",scale:1.05,gold:!0,idle:"idleH",trail:16767370,sword:{kind:"jian",len:.5,blade:15920350,guard:13214812,grip:15524556,tassel:15787728}},ng:{model:"ng",scale:1.12,idle:"idleC",dark:!0,trail:16726556,sword:{kind:"dao",len:.56,w:.036,blade:13222586,guard:9313812,grip:2233360,tassel:null},aura:16726556},mask:{model:"mask",scale:1,edge:.55,idle:"idleC",trail:10120191,dark:!0,sword:{kind:"jian",len:.48,blade:5985896,guard:2760752,grip:1709088,tassel:8000544}}},ev=.44+.097;Bi.mjs=Object.assign({},Bi.mj,{sword:{kind:"branch",len:.46,bare:!0,bark:5914672}});Bi.mjb=Object.assign({},Bi.mj,{trail:16762580,sword:{kind:"branch",len:.5}});Bi.mjh=Object.assign({},Bi.mj,{sword:Object.assign({},Bi.mj.sword,{len:.27}),reachK:(.27+.097)/ev});var of={mj:"\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790",mjh:"\uC774\uB984 \uC5C6\uB294 \uAC80",bh:"\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615",mask:"\uBCF5\uBA74\uC758 \uC790\uAC1D",ng:"\uBB34\uB9BC\uB9F9\uC8FC"},fi={out:n=>1-Math.pow(1-n,3),io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,lin:n=>n},iv={cleave:[.672,.28],sweep:[.95,0],lunge:[1.3,.16]},Le=(n,t,e)=>Math.max(t,Math.min(e,n)),nv=(n,t)=>n.spin!==void 0?n.spin:{wide:.05,wideR:-.05,low:.07,otsA:.05,otsB:-.05,chaseA:.06,chaseB:-.06}[t]||0,Ve=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},sv=`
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
.b3 .name small{position:absolute;right:calc(100% + 10px);top:6px;writing-mode:vertical-rl;font-family:"Gowun Batang","Noto Serif KR",serif;font-weight:700;font-size:clamp(24px,4.4vh,42px);line-height:1.12;letter-spacing:.06em;color:#fbf0d6;text-shadow:0 0 3px rgba(0,0,0,.95),0 2px 9px rgba(0,0,0,.95),0 0 20px rgba(0,0,0,.7);white-space:nowrap;opacity:0;transition:opacity .4s .5s}
.b3 .name.on small{opacity:1}
.b3 .name.left{right:auto;left:7%}.b3 .name.left small{right:auto;left:calc(100% + 10px)}
.b3 .name.red{color:#ffd9c8;text-shadow:0 0 22px rgba(120,10,0,.95),3px 3px 0 rgba(60,0,0,.8)}
.b3 .name.ink{color:#120e0b;text-shadow:0 0 5px rgba(247,240,224,.95),0 0 20px rgba(247,240,224,.9)}.b3 .name.ink small{color:#1b1511;text-shadow:0 0 4px rgba(247,240,224,.95),0 0 12px rgba(247,240,224,.9)}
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
`,ca={tier:void 0,dpr:void 0},ai=null,$s=null,dh={},ua=n=>dh[n]||(dh[n]=new Pn().loadAsync(n).catch(()=>{delete dh[n];let t=document.createElement("canvas");t.width=t.height=4;let e=t.getContext("2d");return e.fillStyle="#777",e.fillRect(0,0,4,4),new Ye(t)})),lf=n=>ph+"floor_"+(mn[n]||mn.arena).floor+".webp",cf=n=>ph+"side_"+(mn[n]?n:"arena")+".webp",{model:hf,texture:uf,clips:df,face:ff}=af(ph),ha={clips:null};function pf(n={}){let t=[n.a||"mj",n.b].filter(Boolean);return Promise.all([df(),ua(lf(n.arena)),ua(cf(n.arena)),...t.flatMap(e=>[hf(Bi[e].model),uf(Bi[e].model),ff(Bi[e].model)])]).catch(()=>{})}async function rv(n){let t=Bi[n],e=t.model,[i,s,r,a]=await Promise.all([hf(e),uf(e),df(),ff(e)]);ha.clips=r;let o=new bl(i,s,{sword:t.sword||{len:.01},ghost:t.trail,face:a,faceKey:e,locks:t.locks,edge:t.edge||0,hair:e==="mask"?0:1});return o.setClips(r),o.id=n,o.conf=t,o.root.scale.setScalar(t.scale),t.sword||(o.sword.visible=!1),o}var fh=class{constructor(t,e){this.dprCap=ca.dpr,this.id=t,this.ctx=e,this.lang=e.lang||"ko",this.dead=!1,this.paused=!1,this.t=0,this.scale=1,this.freeze=0,this.waits=[],this.tweens=[],this.result={flags:[]},this.events=[],this.rt=0,this.capEnd=0,this.nameEnd=0,this.shakeAmp=0,this.camS={yaw:0,pitch:.08,dist:3,tx:0,ty:.52,tz:0,fov:34},this.camT=Object.assign({},this.camS),this.camK=4,this.punchF=0,this.punchV=0,this.camSpin=0,this.shotSpec=null,this.camS.roll=this.camT.roll=0,this.rollK=0,this.fp=new P(0,.6,0),this.P={rad:0,ca:0,lines:0,linesT:0,dark:0,sA:0,sT:9,imp:[],ink:0,inkT:0,hush:0,hushT:0,fade:0,fadeD:1,dim:1,dimT:1}}build(){let t=this.ctx.root;if(t.textContent="",!document.getElementById("b3css")){let o=Ve("style");o.id="b3css",o.textContent=sv,document.head.appendChild(o)}let e=this.el=Ve("div","b3");t.appendChild(e),ai||(ai=new ul({antialias:!1,alpha:!1,powerPreference:"high-performance"}),ai.setClearColor(0,1),ai.shadowMap.enabled=!0,ai.shadowMap.type=Qn,$s=new Al(ai)),e.appendChild(ai.domElement),this.cap=Ve("div","cap"),this.name=Ve("div","name"),this.vs=Ve("div","vs"),this.band=Ve("div","band"),this.loadEl=Ve("div","load",this.tx("\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026"));let i=this.skipBtn=Ve("button","skip",this.tx("\uAC74\uB108\uB6F0\uAE30"));i.type="button",i.onclick=o=>{o.stopPropagation(),this.finish(!0)},[Ve("div","bar t"),Ve("div","bar b"),this.cap,this.band,this.name,this.vs,i,this.loadEl].forEach(o=>e.appendChild(o)),this.scene=new Xn,this.cam=new ti(34,1,.05,60);let s=this.arena=mn[this.ctx.cfg.arena]||mn.arena;this.scene.add(new zr(s.sky,s.gnd,s.amb));let r=this.sun=new zs(s.sunC,s.sunI);this.sunD=new P(...s.sun).normalize(),this.scene.add(r,r.target),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2.7,right:2.7,top:2.4,bottom:-2.2,near:.5,far:12}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=2.2,this.fill=new zs(s.sky,this.sunD.z<0?1.15:.35),this.scene.add(this.fill,this.fill.target),this.pl=new Vr(16777215,0,4,1.6),this.scene.add(this.pl),pn.rim.value.set(...s.rim);let a=$s.u;a.uSh.value.set(...s.sh),a.uHi.value.set(...s.hi),a.uSat.value=s.sat,a.uCon.value=s.con;for(let o of["uInk","uImp","uRad","uCA","uLines","uShockA","uHush","uFade"])a[o].value=0;this.parts=new yl(this.scene),this.bursts=new Ml(this.scene),this.arcs=new _l(this.scene),this.flows=new wl(this.scene),this.debris=[],this.fighters=[],this.onResize=()=>this.resize(),addEventListener("resize",this.onResize),this.resize()}resize(){let t=this.el.clientWidth||2,e=this.el.clientHeight||2,i=Math.min(window.devicePixelRatio||1,t*e>12e5?1.5:2,this.dprCap||9);ai.setPixelRatio(i),ai.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.portrait=t/e<.8;let s=this.tier=this.tier===void 0?window.__bTier!==void 0?window.__bTier:ca.tier!==void 0?ca.tier:2:this.tier;$s.size(t*i,e*i,s>1?4:0),pn.px.value.set(1/t,1/e),pn.line.value=Math.max(.75,Math.min(t,e)/720*1.05),this.sun&&this.sun.shadow.mapSize.x!==(s>0?1024:512)&&(this.sun.shadow.mapSize.set(s>0?1024:512,s>0?1024:512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}async addFighter(t,e,i){let s=await rv(t);s.x=s.home=e,s.face=i,s.play(s.conf.idle,0),s.idleName=s.conf.idle;let r=new Mt(this.bursts.plane,new Ae({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.scale.set(.5,.34,1),r.position.y=.004,r.renderOrder=-7,r.material.opacity=.5,this.scene.add(r),s.fsh=[0,1].map(()=>{let a=new Mt(this.bursts.plane,r.material.clone());return a.rotation.x=-Math.PI/2,a.scale.set(.24,.15,1),a.renderOrder=-6,this.scene.add(a),a}),s.shadow=r,s.conf.aura?(s.shroud(16722448,16747072,.5),s.au=this.flows.aura(s,s.conf.aura,2753030),s.au.want=.42):s.conf.gold&&(s.shroud(16747034,16765040,.3),s.au=this.flows.aura(s,16761946,8010248)),this.scene.add(s.root),this.fighters.push(s),s.update(0),s.hipY=s.bone.Hips.matrixWorld.elements[13]/s.conf.scale,s}wait(t){return new Promise((e,i)=>this.waits.push({at:this.t+t,res:e,rej:i}))}real(t){return new Promise((e,i)=>{let s={real:t,res:e,rej:i};this.waits.push(s)})}tween(t,e,i=fi.out){return new Promise((s,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:s,rej:r}))}rtween(t,e,i=fi.lin){return new Promise((s,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:s,rej:r,real:!0}))}after(t,e){this.real(t).then(e,()=>{})}flat(t){let e=t.sword,i=ce,s=P;t.root.updateMatrixWorld(!0);let r=t.blade.getWorldQuaternion(new i),a=new s(1,0,0).applyQuaternion(r),o=new s(0,0,1).applyQuaternion(r),l=new s(Math.sin(this.camT.yaw),0,Math.cos(this.camT.yaw));l.addScaledVector(o,-l.dot(o)).normalize();let c=Math.atan2(new s().crossVectors(a,l).dot(o),a.dot(l));c>Math.PI/2&&(c-=Math.PI),c<-Math.PI/2&&(c+=Math.PI);let h=new s(0,0,1).applyQuaternion(t.blade.quaternion);e.quaternion.multiply(new i().setFromAxisAngle(h,c*.85)),t.root.updateMatrixWorld(!0)}capLift(t){let e=this.capEnd!==0&&this.cap.classList.contains("on")&&this.shotSpec&&!/^(face|close|neck)/.test(this.shotSpec[0])?1:0,i=this.capS||0;if(this.capS=i+(e-i)*(1-Math.exp(-6*t)),Math.abs(this.capS-(this.capV||0))<.004)return;this.capV=this.capS;let s=ai.getSize(this._sz||(this._sz=new ot));this.capS<.005?this.cam.clearViewOffset():this.cam.setViewOffset(s.x,s.y,0,s.y*(this.portrait?.03:.062)*this.capS,s.x,s.y)}hitstop(t){this.ctx.reduce||(this.freeze=Math.max(this.freeze,t))}slow(t,e){this.scale=t,this.slowT=e}shake(t){this.ctx.reduce||(this.shakeAmp=Math.max(this.shakeAmp,t))}sfx(t){try{this.ctx.sfx(t)}catch{}}shot(t,e){this.track=null,Object.assign(this.camT,t),e&&(this.camK=e),t.cut&&(this.cutAt=this.rt,Object.assign(this.camS,this.camT))}face(t,e={}){t.frozen&&(t.frozen=!1),t.play("stand",0,1,.6),t.aim=0,t.meet=null,t.update(0),this.frame(t===this.fighters[1]?"faceB":"faceA",Object.assign({cut:!0},e))}frame(t,e={}){let i=this.fighters[0],s=this.fighters[1],r=s?(i.x+s.x)/2:i.x,a=s?Math.abs(s.x-i.x):0,o=this.portrait;o&&(t={otsA:"wideR",chaseA:"wideR",otsB:"wide",chaseB:"wide"}[t]||t);let l={wide:{yaw:o?.96:.12,pitch:.07,tx:r,ty:.52,w:a+(o?1.15:.8),hgt:1.38},wideR:{yaw:o?-.96:-.3,pitch:.1,tx:r,ty:.52,w:a+(o?1.15:.8),hgt:1.38},low:{yaw:o?.92:.35,pitch:-.1,tx:r,ty:.44,w:a+(o?1.1:.6),hgt:1.22},top:{yaw:.5,pitch:.75,tx:r,ty:.3,w:a+1.2,hgt:2},otsA:{yaw:-1.15,pitch:.1,tx:r+.1,ty:.6,w:a*.55+.9,hgt:1.25},otsB:{yaw:1.15,pitch:.1,tx:r-.1,ty:.6,w:a*.55+.9,hgt:1.25},closeA:{yaw:.55,pitch:.02,tx:i.x+.06,ty:.8*i.conf.scale,w:.62,hgt:.62},faceA:{yaw:.95*i.face,pitch:-.16,tx:i.x+i.kx+.05,ty:.88*i.conf.scale,w:.42,hgt:.38},faceB:{yaw:.95*(s?s.face:-1),pitch:-.16,tx:s?s.x+s.kx-.05:r,ty:.88*(s?s.conf.scale:1),w:.42,hgt:.38},closeB:{yaw:-.55,pitch:.02,tx:s?s.x-.06:r,ty:.8*(s?s.conf.scale:1),w:.62,hgt:.62},solo:{yaw:o?.5:.35,pitch:.08,tx:i.x,ty:.52,w:1.5,hgt:1.45},chaseA:{yaw:-.95,pitch:.02,tx:r+.05,ty:.52,w:a*.6+.8,hgt:1.2},chaseB:{yaw:.95,pitch:.02,tx:r-.05,ty:.52,w:a*.6+.8,hgt:1.2},soloB:{yaw:-.9,pitch:.22,tx:i.x,ty:.5,w:1.5,hgt:1.5},hero:{yaw:.25,pitch:-.13,tx:i.x,ty:.56,w:1.1,hgt:1.22},heroB:{yaw:-.25,pitch:-.13,tx:s?s.x:i.x,ty:.6,w:1.1,hgt:1.3},neck:{yaw:-.5*i.face,pitch:.04,tx:(s?s.x+s.kx:r)-.2*i.face,ty:.84*(s?s.conf.scale:1),w:.74,hgt:.46},crane:{yaw:0,pitch:.42,tx:r,ty:.35,w:a+2.2,hgt:2.6}}[t]||{};if(this.shotSpec=[t,Object.assign({},e)],this.camSpin=nv(e,t),/^(face|close)/.test(t)){let b=/B$/.test(t)?s:i;if(b){let y=this.faceView(b);l.yaw=y[0],l.pitch=y[1],e.cut===void 0&&Math.abs(y[0]-this.camS.yaw)>.75&&(l.cut=!0)}}let c=Object.assign({},l,e),h=c.fov||34,u=h*Math.PI/360,d=Math.atan(Math.tan(u)*this.cam.aspect),f=(c.w||2)*(.35+.65*Math.abs(Math.cos(c.yaw))),x=Math.max(f/(2*Math.tan(d)),(c.hgt||1.4)/(2*Math.tan(u)));if(/^(face|close|hero)/.test(t)&&e.clear!==!1){let b=/B$/.test(t)?s:i;if(b){let y=this.clearYaw(b,c.yaw,c.pitch,x);c.yaw+=y,this.shotSpec[1].dy=y}}let p=/^(wide|low|ots|chase|top)/.test(t),m=p&&this.warpCut;p&&(this.warpCut=!1);let g=c.cut!==void 0?c.cut:m||Math.abs(c.yaw-this.camS.yaw)>.75||p&&this.camS.dist<1.7;this.shot({yaw:c.yaw,pitch:c.pitch,tx:c.tx,ty:c.ty,tz:c.tz!==void 0?c.tz:/^(face|close)/.test(t)?(/B$/.test(t)&&s||i).z:0,dist:x*(o?Math.max(.9,c.zoom||1):c.zoom||1),fov:h,cut:g,roll:c.roll||0},c.k||4),g&&/^(wide|low|ots|chase|face|close)/.test(t)&&(this.follow(0),Object.assign(this.camS,this.camT))}faceView(t){let e=t.bone.Head.matrixWorld.elements,i=Math.hypot(e[8],e[9],e[10])||1,s=Math.atan2(e[8],e[10]),r=[s-.55,s+.55].map(o=>Math.atan2(Math.sin(o),Math.cos(o))),a=Math.abs(r[0])<Math.abs(r[1])?r[0]:r[1];return[Le(a,-1.25,1.25),Le(Math.asin(Le(e[9]/i,-1,1))*.75,-.42,.12)]}clearYaw(t,e,i,s){let r=P,a=(u,d)=>new r().setFromMatrixPosition(u.bone[d].matrixWorld),o=a(t,"Head").add(new r(0,.05*t.conf.scale,0)),l=[];for(let u of this.fighters){u.conf.sword&&u.sword.visible&&l.push([u.sword.getWorldPosition(new r),u.tip,.035]);for(let d of["Left","Right"])l.push([a(u,d+"Arm"),a(u,d+"ForeArm"),.05],[a(u,d+"ForeArm"),a(u,d+"Hand"),.06]);u!==t&&l.push([a(u,"Hips"),a(u,"Head").add(new r(0,.08,0)),.17])}let c=0,h=1e9;for(let u of[0,.25,-.25,.5,-.5,.8,-.8]){let d=e+u,f=new r(Math.sin(d)*Math.cos(i),Math.sin(i),Math.cos(d)*Math.cos(i)),x=o.clone().addScaledVector(f,s),p=Math.abs(u)*.06+Math.max(0,Math.abs(d)-1.35)*.5;for(let[m,g,b]of l)for(let y=0;y<=8;y++){let v=m.clone().lerp(g,y/8).sub(x),w=-v.dot(f);if(w<.05||w>s-.06)continue;let S=Math.sqrt(Math.max(0,v.lengthSq()-w*w))*s/w;p+=Math.max(0,.13*t.conf.scale+b*s/w-S)*.5}p<h-1e-4&&(h=p,c=u)}return c}follow(t=0){this.nameEnd&&this.shotSpec&&/^(face|neck)/.test(this.shotSpec[0])&&(this.nameEnd=Math.min(this.nameEnd,this.rt)),this.nmK=(this.nmK||0)+((this.nameEnd&&!this.portrait&&!(this.shotSpec&&this.shotSpec[1].zoom<1)?1:0)-(this.nmK||0))*(1-Math.exp(-7*t));let e=this.shotSpec;if(!e||!this.fighters.length)return;let[i,s]=e,r=/^ots|^chase/.test(i),a={wide:.8,wideR:.8,low:.6}[i];if(/^(face|close)/.test(i)){let M=/B$/.test(i)?this.fighters[1]:this.fighters[0];if(!M)return;let R=M.bone.Head.matrixWorld.elements,A=i[0]==="c",D=this.faceView(M);s.yaw===void 0&&(this.camT.yaw=D[0]+(s.dy||0)),s.pitch===void 0&&(this.camT.pitch=D[1]),s.tx===void 0&&(this.camT.tx=R[12]+M.face*(A?.05:.035)),s.ty===void 0&&(this.camT.ty=R[13]+(A?-.06:.01)*M.conf.scale+(s.dty||0)),this.camT.tz=M.z,this.camFast=8;return}if(!r&&!a){this.fighters.length===1&&(this.camT.tx=this.fighters[0].x+(s.dx||0));return}let o=this.fighters[0],l=this.fighters[1],c=M=>M.x+M.kx,h=l?(c(o)+c(l))/2:c(o),u=l?Math.min(3.4,Math.abs(c(l)-c(o))):0,d=this.portrait,f=this.camT,x=0,p=0;this.fighters.forEach(M=>{x=Math.max(x,M.bone.Hips.matrixWorld.elements[13]/M.conf.scale);let R=M.bone.Head.matrixWorld.elements[13]+.2*M.conf.scale;p=Math.max(p,R,M.sword.visible?Math.min(M.tip.y,R+.16):0)});let m=Math.max(0,x-.55);f.tx=h+(r?/A$/.test(i)?.07:-.07:0)+(this.nameS||0)*.34*this.nmK,f.ty=(s.ty||(r?.52:i==="low"?.44:.5))+m*.75,this.camFast=m>.02?9:0;let g=(r?u*.6+.8:u+(d?.85:a))+(.5+.45*Le(u-1.6,0,1))*this.nmK,b=(r?1.36:i==="low"?1.4:1.5)+m*1.5,y=d?Math.max(.9,s.zoom||1):s.zoom||1,v=p+b*.12-(f.ty+b*y/2),w=b+(y>.8?Math.max(0,v)*1.1:0),S=f.fov*Math.PI/360,_=Math.atan(Math.tan(S)*this.cam.aspect);if(y>.8&&v>0&&(f.ty+=v*.45),f.dist=Math.max(g*(.35+.65*Math.abs(Math.cos(f.yaw)))/(2*Math.tan(_)),w/(2*Math.tan(S)))*(d?Math.max(.9,s.zoom||1):s.zoom||1),l&&!r&&s.fit!==!1&&o.root.visible&&l.root.visible)for(let M=0;M<3;M++){let R=Math.tan(_),A=Math.cos(f.yaw),D=Math.sin(f.yaw),I=Math.cos(f.pitch),L=d?.93:.88,C=9,F=-9;for(let B of[o,l])for(let W of["Head","Hips"]){let U=B.bone[W].matrixWorld.elements,k=U[12]-f.tx,V=U[13]-f.ty,nt=U[14]-f.tz,at=k*A-nt*D,j=Math.max(.4,f.dist-(k*D*I+V*Math.sin(f.pitch)+nt*A*I)),rt=.17*B.conf.scale;C=Math.min(C,(at-rt)/(j*R)),F=Math.max(F,(at+rt)/(j*R))}F-C>2*L&&(f.dist*=Math.min(1.35,(F-C)/(2*L)));let G=F-C>2*L?(F+C)/2:Math.max(0,F-L)-Math.max(0,-L-C);if(Math.abs(G)<.004)break;f.tx+=G*f.dist*R/Math.max(.45,A)}}punch(t){this.ctx.reduce||(this.punchV-=t)}drive(t){let e=t.cur,i=e&&e.getClip().meta;if(!i||!i.rm){t.rmA=null;return}let s=l=>{let c=Le(l*i.fps,0,i.rm.length-1),h=Math.floor(c),u=Math.min(i.rm.length-1,h+1);return i.rm[h]+(i.rm[u]-i.rm[h])*(c-h)},r=s(e.time);t.rmA!==e&&(t.rmA=e,t.rmV=s(t.at0||0));let a=r-t.rmV;i.loop===1&&a<-.5&&(a+=i.rm[i.rm.length-1]),t.rmV=r,a*=t.conf.scale*(t.rmK===void 0?1:t.rmK);let o=this.fighters.find(l=>l!==t);if(o&&t.rmGap&&a>0){let l=(o.x+o.kx-t.x-t.kx)*t.face;l>0&&(a=Math.min(a,Math.max(0,l-t.rmGap)))}t.x+=t.face*a}tx(t){return t&&this.lang!=="ko"&&(rf[this.lang]||{})[t]||t}caption(t,e=2.2){t=this.tx(t),this.cap.textContent=t||"",this.cap.classList.toggle("on",!!t),this.capEnd=t&&e?this.rt+e:0,this.capT0=this.rt}title(t,e,i=""){this.caption(""),this.nameS=/left/.test(i)?-1:1,this.name.className="name "+i,this.name.innerHTML=[...t].map((s,r)=>'<i style="animation-delay:'+(r*.11).toFixed(2)+'s">'+s+"</i>").join("")+(e?"<small></small>":""),e&&(this.name.querySelector("small").textContent=this.tx(e)),this.name.offsetWidth,this.name.classList.add("on"),this.sfx("brush"),this.nameEnd=this.rt+2.3,this.rt-(this.cutAt||-9)<.05&&this.shotSpec&&!this.portrait&&(this.nmK=1,this.follow(0),Object.assign(this.camS,this.camT))}flashNow(t=.8,e=.25,i="#fff"){let s=this.P;s.fade=Math.min(.3,t*(this.ctx.reduce?.12:.34)),s.fadeD=e,$s.u.uFadeC.value.set(...new Ft(i).convertLinearToSRGB().toArray())}speed(t,e){this.ctx.reduce||(this.P.linesT=t?e?.85:.6:0,t&&(this.P.dark=e?1:0))}focus(t){this.fp.copy(t)}zoomBlur(t){this.ctx.reduce||(this.P.rad=Math.max(this.P.rad,t))}shock(t,e=.02){this.ctx.reduce||(this.focus(t),this.P.sA=e,this.P.sT=0)}impactCut(t=2){!this.ctx.reduce&&!this.ctx.quick&&(this.P.imp=t>1?[[1,.05],[2,.05]]:[[1,.055]])}ink(t,e){this.P.inkT=t?1:0,e&&this.focus(e),t&&(this.P.ink=Math.max(this.P.ink,.001)),this.P.inkP=this.fp.clone()}cine(t){this.el.classList.toggle("cine",!!t)}impact(t,e={}){let i=new Ft(e.tint||16769712),s=i.clone().convertLinearToSRGB().toArray(),r=this.bursts,a=this.parts,o=!!e.big,l=e.dir||0,c=this.arena.fx==="snow";this.focus(t);let h=t.clone();h.x-=l*(e.guard?0:.15);{let u=this.fighters.reduce((d,f)=>!d||Math.abs(f.x+f.kx-t.x)<Math.abs(d.x+d.kx-t.x)?f:d,null);if(u){let d=u.bone.Head.matrixWorld.elements[13]+.05;Math.abs(h.y-d)<.2&&(h.y=d-.22*u.conf.scale)}}if(r.add("star",h,{s0:o?.3:.2,s1:o?.52:.42,ttl:.1,color:e.guard?16766088:i,glow:o?1.3:1.2,front:!0,follow:e.follow}),r.add("flare",h,{s0:o?.3:.24,s1:o?.46:.38,ttl:.1,color:i,glow:.7,a:.4,front:!0}),e.guard)r.add("cut",t,{s0:.5,s1:o?1.25:.85,ttl:.13,color:16773324,glow:1.7,roll:(e.roll||0)+(Math.random()-.5)*.5,front:!0,thin:.6}),a.burst(t,o?54:32,{speed:o?3.6:2.7,color:[1,.72,.34,1],size:.02,ttl:.42,grav:7,drag:1.2,up:.9,tile:Ht.spark,stretch:.05,add:1,glow:5,dir:[l*.9,.5,0]}),a.burst(t,10,{speed:1.1,color:[1,.5,.18,1],size:.022,ttl:.9,grav:2.4,drag:1.6,tile:Ht.dot,add:1,glow:4});else if(a.burst(t,o?46:24,{speed:o?4.2:2.8,color:[s[0]*.5+.5,s[1]*.5+.5,s[2]*.5+.5,1],size:.022,ttl:.3,grav:3,drag:2.6,up:.8,tile:Ht.spark,stretch:.07,add:1,glow:3.4,dir:[l*1.8,.4,0]}),e.ink!==!1){let u=t.clone();u.y-=.16,a.burst(u,o?16:11,{speed:o?2.2:1.6,color:[.05,.03,.04,.96],size:.04,ttl:.7,grav:6.5,drag:.8,tile:Ht.drop,stretch:.035,up:.6,dir:[l*1.7,.25,-.7]});{let d=u.clone();d.z=Math.min(d.z,0)-.24,r.add("splat",d,{s0:.12,s1:o?.9:.5,ttl:o?.34:.3,a:.5,follow:e.follow})}}if(this.pl.position.copy(t).add(new P(0,.1,.35)),this.pl.color.set(e.guard?16761466:i),this.pl.intensity=o?1.7:1,this.stage.light(t,s,o?2.4:1.2),o){let u=new P(t.x,.012,t.z);this.shock(t,.022),this.zoomBlur(.03),this.P.ca=Math.max(this.P.ca,.012),this.stage.gust+=l*.9,e.ring!==!1&&r.add("ring",u,{s0:.3,s1:3.4,ttl:.55,color:i,glow:1.3,a:.8}),this.after(.03,()=>{this.dead||a.burst(this.behind(u,.55),20,{speed:1.4,color:this.dustC(.5,.26),size:.2,ttl:.85,grav:-.15,drag:2.6,up:.25,tile:Ht.smoke,grow:1.9})}),a.burst(u,c?26:12,{speed:2.1,color:c?[1,1,1,.95]:[.42,.36,.32,1],size:.04,ttl:.8,grav:6,drag:.6,up:1.5,tile:c?Ht.snow:Ht.shard,spin:9})}else this.P.ca=Math.max(this.P.ca,.005)}cuts(t,e,i={}){let s=Math.random()*3;for(let r=0;r<e;r++)this.after(r*(i.gap||.05),()=>{if(this.dead)return;let a=t.clone().add(new P((Math.random()-.5)*(i.h===0?0:.16),(Math.random()-.5)*(i.h===void 0?.42:i.h),.05));this.bursts.add(i.ink?"gash":"cut",a,{s0:.3,s1:(i.s||1.7)*(.75+Math.random()*.5),ttl:i.ttl||.3,color:i.color===void 0?16777215:i.color,glow:i.glow||2.4,roll:i.roll===void 0?s+r*2.1:i.roll,thin:.75,front:i.front===void 0?!0:i.front,follow:i.follow}),r%2===0&&this.sfx("slash")})}petals(t,e,i={}){let s=i.tile===void 0?Ht.petal:i.tile,r=i.color||[1,.72,.8,1],a=Math.random;for(let o=0;o<e;o++){let l=a()*6.283,c=(i.r||.5)*Math.sqrt(a()),h=(i.v||1)*(.4+a());this.parts.spawn([t.x+Math.cos(l)*c,t.y+(a()-.3)*(i.h||.8),t.z+Math.sin(l)*c*.8],[Math.cos(l)*h+(i.dx||0),(a()*.9+.1)*h*(i.up===void 0?.8:i.up),Math.sin(l)*h*.6],[r[0],r[1]+(a()-.5)*.14,r[2],r[3]],(i.size||.055)*(.7+a()*.7),(i.ttl||2)*(.7+a()*.6),i.grav===void 0?.5:i.grav,i.drag===void 0?1.5:i.drag,.4,{tile:s,spin:(a()-.5)*8,flip:2+a()*4,glow:i.glow||1})}}smoke(t,e=26,i=[.05,.04,.07,.85]){this.parts.burst(t,e,{speed:1.1,color:i,size:.42,ttl:1.3,grav:-.12,drag:2,up:.5,tile:Ht.smoke,grow:1.5,jit:.3})}crack(t,e=0,i=1.6){this.bursts.add("crack",new P(t,.006,e),{s0:i*.55,s1:i,ttl:14,hold:.85,a:this.arena.fx==="snow"?.55:.8}),this.parts.burst(new P(t,.04,e),16,{speed:2.2,color:[.36,.32,.3,1],size:.055,ttl:.9,grav:7,drag:.4,up:1.7,tile:Ht.shard,spin:10,jit:i*.4})}behind(t,e){let i=this.cam.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r)||1;return new P(t.x+s/a*e,t.y,t.z+r/a*e)}backZ(t){return t.bone&&t.bone.LeftFoot?Math.min(t.z||0,t.bone.LeftFoot.matrixWorld.elements[14],t.bone.RightFoot.matrixWorld.elements[14]):t.z||0}dustC(t,e){return this.arena.fx==="snow"?[1,1,1,t]:this.arena.night?[.36,.42,.54,e*.8]:[.62,.56,.5,e]}dust(t,e=10){let i=this.arena.fx==="snow",s=new P(t.x+(t.kx||0),.04,t.z),r=s.clone();r.z=this.backZ(t)-.16,this.parts.burst(r,e,{speed:.8,color:this.dustC(.26,.2),size:.14,ttl:.75,grav:-.1,drag:2.4,up:.35,tile:Ht.smoke,grow:1.8}),i&&this.parts.burst(s,e,{speed:1.1,color:[1,1,1,.95],size:.028,ttl:.6,grav:5,drag:.6,up:1.4,tile:Ht.snow})}dustSnow(t,e=30,i=0){let s=new P(t,.03,i),r=this.arena.fx==="snow";this.parts.burst(s,e,{speed:1.5,color:r?[1,1,1,.95]:[.6,.55,.5,1],size:.034,ttl:.9,grav:4.5,drag:.8,up:1.5,jit:.16,tile:r?Ht.snow:Ht.shard,spin:6}),s.z=Math.min(i,...this.fighters.map(a=>Math.abs(a.x+a.kx-t)<.8?this.backZ(a):i))-.22,this.parts.burst(s,10,{speed:.7,color:[1,1,1,.3],size:.26,ttl:1.1,grav:-.1,drag:2,up:.3,jit:.2,tile:Ht.smoke,grow:1.7})}aura(t,e=[1,.3,.15,.9],i=4){for(let s=0;s<i;s++)this.parts.spawn([t.x+t.kx+(Math.random()-.5)*.5,Math.random()*.5,t.z+(Math.random()-.5)*.4],[(Math.random()-.5)*.2,.7+Math.random()*1.2,0],e,.02+Math.random()*.03,.9,-.3,.4,0,{tile:Ht.spark,stretch:.06,add:1,glow:3.2})}puff(t,e=8){let i=new P().setFromMatrixPosition(t.bone.Head.matrixWorld);for(let s=0;s<e;s++)this.after(s*.05,()=>this.dead||this.parts.spawn([i.x+t.face*.09,i.y+.035,i.z+.02],[t.face*(.35+Math.random()*.25),.05+Math.random()*.06,(Math.random()-.5)*.08],this.arena.breath||[1,1,1,.13],.05,.8,-.05,1.6,0,{tile:Ht.smoke,grow:4}))}mid(t,e,i=.62){return new P((t.x+t.kx+e.x+e.kx)/2,i,.02)}clear(t){let e=this.fighters;if(e.length<2||this.sepT>this.t||this.noSep||e.some(h=>h.down||h.frozen||h.dash||h.kn>.001||!h.root.visible||h.curName==="roll"||h.y>.25)){this.sepV=0;return}let i=(h,u)=>h.bone[u].matrixWorld.elements,s=0;for(let[h,u]of[e,[e[1],e[0]]]){if(!h.sword.visible)continue;let d=u.conf.scale,f=Math.sign(u.x+u.kx-h.x-h.kx)||h.face,x=h.base,p=h.tip,m=[["LeftFoot","LeftLeg",.05],["RightFoot","RightLeg",.05],["LeftLeg","Hips",.07],["RightLeg","Hips",.07],["Hips","Neck",.1],["Neck","Head",.09]];for(let g=0;g<=12;g++){let b=g/12,y=x.x+(p.x-x.x)*b,v=x.y+(p.y-x.y)*b;for(let[w,S,_]of m){let M=i(u,w),R=i(u,S),A=R[13]-M[13];if(Math.abs(A)<.02)continue;let D=(v-M[13])/A;if(D<-.05||D>(S==="Head"?1.5:1.05))continue;let I=M[12]+(R[12]-M[12])*D,L=(y-I)*f+_*d;L>s&&L<.8&&(s=L)}}}let r=i(e[0],"Hips"),a=i(e[1],"Hips");if(s=Math.max(s,.62-Math.abs(r[12]-a[12])),this.sepV=(this.sepV||0)+((s>0?Math.min(4.2,s*15+.6):0)-(this.sepV||0))*(1-Math.exp(-t*30)),this.sepV<.01)return;let o=Math.sign(e[1].x+e[1].kx-e[0].x-e[0].kx)||1,l=this.sepV*t,c=e[0].swing&&!e[1].swing?.15:e[1].swing&&!e[0].swing?.85:.5;e[0].x-=o*l*c,e[1].x+=o*l*(1-c)}toIdle(t,e=.3){t.down||t.play(t.idleName,e)}move(t,e,i=.4,s=fi.io){let r=t.x;return this.tween(i,a=>{t.x=r+(e-r)*a},s)}async run(t,e,i=3.2){let s=Math.abs(e-t.x)/i;t.play("dash",.14,i/3.4),t.rmK=0,t.trailT=s*.6,await this.move(t,e,s,fi.lin),this.dust(t,6),this.toIdle(t,.18)}async attack(t,e,i={}){let s=ha.clips[i.clip||"slash"],r=i.skip||0,a=(i.hits||s.meta.hit).length?i.hits||s.meta.hit.slice(r):[.5],o=i.speed||1.15,l=Array.isArray(i.res)?i.res:a.map(()=>i.res||"hit"),c=iv[i.clip],h=a.map((I,L)=>c&&!i.hits&&e&&l[L]==="hit"?c[0]:I),u=(s.meta.pos||[]).slice(r),d=t.conf.scale,f=!!t.conf.sword,x=I=>{let L=u[Math.min(I,u.length-1)],C=l[I]||"hit";if(!L)return{d:.6*d,a:0};let F=t.conf.reachK||1,G=(f?L[3]+(L[0]-L[3])*F:L[3])*d,B=(f?L[5]+(L[2]-L[5])*F:L[5])*d;return{d:f?Math.max(C==="hit"?.72:.56*d,Math.hypot(G,B)+(C==="hit"?-.04-(c?c[1]:0):C==="block"?.14:C==="stop"?.12:(i.dodge==="duck"?.02:.16)+(i.gap||0))):Math.max(.82*d,Math.hypot(G,B)+.5),a:Math.atan2(B,G)}},p=e&&i.from===void 0&&!i.fly&&!/^(broad|charge|combo)$/.test(i.clip||"slash")?Math.max(0,h[0]-.5*o):0,m=Math.min(i.from||p,a[0]-.3),g=s.meta,b=I=>g.rm?g.rm[Le(Math.round(I*g.fps),0,g.rm.length-1)]*d:0,y=(I,L)=>{if(!e)return;let C=x(I),F=i.still?t.x:e.x+t.face*(I?0:w)-t.face*C.d,G=t.aim,B=(F-t.x)*t.face,W=b(h[I])-b(I?h[I-1]:m),U=W>.12?Le(B/W,.55,1.6):0,k=B-W*U,V=0;t.rmK=U,t.rmGap=0,this.tween(Math.max(.05,L),nt=>{t.x+=t.face*k*(nt-V),V=nt,t.aim=G+(C.a-G)*nt},fi.io).catch(()=>{})},v=(h[0]-m)/o,w=e&&!i.still&&!e.down&&!e.frozen&&!e.busy&&v>.3&&!i.noGive&&Math.abs(e.x)<2.6?l[0]==="hit"?.26:.16:0,S=e&&!i.still?(e.x-t.face*x(0).d-t.x)*t.face:0,_=Math.max(0,S-(b(h[0])-b(m))*1.3-.25),M=e&&!i.still?Math.max(0,.3-h[0]/o,_>.15?Le(_/3.2,.16,.55):0):0;if(this.capEnd&&(this.capEnd=Math.min(this.capEnd,Math.max(this.rt+.15,this.capT0+1.7))),e&&l[0]==="hit"&&!e.busy&&!e.down&&!e.frozen&&!/^(idle|stand|focus)/.test(e.curName)&&this.toIdle(e,.3),i.cam&&this.frame(i.cam,i.camO),_>.15){t.play("dash",.1,1.15),t.rmK=0,t.trailT=M+.05,this.sfx("whoosh");let I=t.x;this.dust(t,6),await this.tween(M,L=>{t.x=I+t.face*_*L},fi.lin)}else M&&await this.wait(M);this.sepT=e&&l[0]==="hit"?this.t+(h[0]-m)/o+.3:0;let R=this.t-m/o;if(t.swing=!0,t.play(i.clip||"slash",_>.15?.2:.22,o,m),t.busy=!0,i.heavy||i.fly||i.name||i.finish?t.express(0,h[h.length-1]/o+.5):e&&t.express(0,h[0]/o+.2,.55),e?y(0,(h[0]-m)/o*.96):(t.rmK=1,t.rmGap=0),i.fly&&(t.trailT=(h[0]-m)/o,this.sfx("whoosh"),this.dust(t,12),this.zoomBlur(.02)),this.events.push([this.rt,"attack",i.clip||"slash",this.fighters.indexOf(t)]),w){let I=Math.min(.42,v*.8);this.after(Math.max(0,v*.12),()=>{if(e.down||e.frozen||this.dead)return;let L=0;this.tween(I,C=>{e.x+=t.face*w*(C-L),L=C},fi.io).catch(()=>{})})}e&&l[0]==="hit"&&!e.down&&!e.frozen&&e.conf.sword&&e.sword.visible&&v>.38&&this.wait(Math.max(.02,v-.3)).then(()=>{!e.down&&!e.frozen&&!e.swing&&e.kn<.01&&(e.play((this.nLate=(this.nLate||0)+1)%2?"parry":"guard",.16,.5),e.rmK=.4)},()=>{}),e&&!e.down&&!e.frozen&&e.conf.sword&&(e.rdT=1);let A=async(I,L,C,F,G,B)=>{let W=ha.clips[L].meta.hit[0],U=W/C,k=R+h[I]/o,V=Math.min(Math.max(0,Math.min(F/o,k-this.t)),U+.4),nt=W*.42,at=V-(W-nt)/C,j=V>U+.04&&at>.03;k-V>this.t&&await this.wait(k-V-this.t);let rt=e.play(L,j?.3:G,j?nt/at:C);if(!j){B();return}this.wait(at).then(()=>{e.cur===rt&&!rt.paused&&(rt.setEffectiveTimeScale(C),B())},()=>{})},D=async I=>{let L=R+I/o-this.t;L>0&&await this.wait(L)};i.name&&this.title(i.name,i.sub,t===this.fighters[0]?"":"left red");for(let I=0;I<h.length;I++){let L=l[I]||"hit",C=I===h.length-1,F=C&&i.heavy,G=h[I]-(I?h[I-1]:0)-.04;if(e&&L==="block"){this.nPar=(this.nPar||0)+1;let B=(u[Math.min(I,u.length-1)]||[0,.9])[1],W=B>.8||F&&B>.6?"guard":"parry";await A(I,W,1.15,G,.2,()=>{}),e.rmK=1,f&&e.conf.sword&&(e.meet={at:()=>[t.base,t.tip],a:Math.max(.06,h[I]/o-(this.t-R)),b:.3,lim:.75})}else if(e&&L==="dodge"){let B=Array.isArray(i.dodge)?i.dodge[I%i.dodge.length]:i.dodge||["duck","side","weave"][this.nDg=((this.nDg||0)+1)%3],W=i.dspeed||1.2;e.rmK=B==="hop"?.8:1,e.rmGap=B==="roll"?0:.8,await A(I,B,W,G,.17,()=>{this.sfx("whoosh"),this.dust(e,5),(B==="roll"||B==="hop")&&(e.trailT=.45),B!=="hop"&&this.tween(.3,U=>{e.z=(B==="roll"?.75:.3)*U},fi.io).catch(()=>{})})}if(e&&L==="dodge"&&e.curName==="duck"&&this.wait(Math.max(0,R+(h[I]-.14)/o-this.t)).then(()=>{e.curName==="duck"&&(e.sqV=3)},()=>{}),f&&(await D(h[I]-.26),this.arc(t,i.clip||"slash",h[I],L)),await D(h[I]-.16),this.sfx("slash"),await D(h[I]),t.curName===(i.clip||"slash")&&(t.cur.time=Math.min(h[I],s.duration),t.update(0)),t.rmK=C?.55:t.rmK,t.rmGap=e?L==="hit"?.62:.85:0,i.fly&&(this.dust(t,16),this.crack(t.x+t.kx+t.face*.25,t.z,1.25),this.bursts.add("ring",new P(t.x+t.kx,.012,0),{s0:.3,s1:2.6,ttl:.45,color:t.conf.trail,glow:1.2,a:.7}),this.shake(.05),this.sfx("thud")),e&&(e.rdT=0),(L==="hit"||L==="stop")&&(this.sepT=this.t+(L==="stop"?99:.3)),this.events.push([this.rt,e?L:"air",i.clip||"slash",this.fighters.indexOf(t)]),!e||L==="air")this.shake(.012);else if(L==="hit"){let B=this.contact(t,e,"hit");e.play(i.hurt||(F?i.down?"fall":"heavy":(this.nHit=(this.nHit||0)+1)%2?"reel":"hit"),.08,F?1:1.25),e.rmK=1,this.punch(F?26:13),F&&i.down&&(e.down=!0),e.kv+=t.face*(F?5.6:i.hurt?4.2:3.5),e.tiltV+=F?3.2:1.8,e.snap(t.face,F?1:.8),this.impact(B,{big:F,dome:!!i.finish,tint:t.conf.trail,dir:t.face,follow:e}),e.flash.value.w=F?.4:.25,e.express(1,F?1.5:.9),e.conf.model==="mask"?e.flash.value.set(.4,.6,1,e.flash.value.w*.55):e.flash.value.set(1,1,1,e.flash.value.w),i.finish&&this.impactCut(2),this.fxCheck(t,B,"hit"),this.hitstop(i.finish?.2:F?.13:.07),F&&!i.noslow&&this.after(.12,()=>{this.scale===1&&this.slow(.38,.32)}),this.shake(F?.07:.03),this.rollK+=t.face*(F?.05:.02),this.sfx("hit"),F&&(this.sfx("thud"),this.speed(!0),this.after(.26,()=>this.speed(!1)))}else if(L==="block"){e.update(0);let B=this.contact(t,e,"block");if(e.kv+=t.face*(i.heavy?3.1:1.9),t.kv-=t.face*.9,e.tiltV+=i.heavy?1.3:.7,e.sqV=i.heavy?2.7:1.7,e.twV=t.face*(i.heavy?5:3),this.dust(e,i.heavy?9:4),i.heavy&&e.express(0,.9),i.breaks&&t.curName===i.clip)t.cur.setEffectiveTimeScale(o*.03);else if(i.fly&&!i.repel&&t.curName===i.clip){let W=t.cur;W.setEffectiveTimeScale(o*.05),this.wait(.2).then(()=>{t.cur!==W||W.paused||(C?(t.swing=!1,t.play(t.idleName,.42)):W.setEffectiveTimeScale(o))},()=>{})}else if(!i.repel&&t.curName===(i.clip||"slash")){let W=t.cur,U=i.heavy?.16:.09,k=i.heavy?.2:.15,V=()=>t.cur===W&&!W.paused;W.setEffectiveTimeScale(o*.05),this.wait(U).then(()=>{V()&&(W.setEffectiveTimeScale(-o*(i.heavy?.95:.8)),t.kv-=t.face*(i.heavy?1.1:.7))},()=>{}),this.wait(U+k).then(()=>{if(!V())return;if(C){t.swing=!1,t.play(t.idleName,.34);return}let nt=h[I]+(U+k)*o+.16,at=R+h[I+1]/o-this.t;at>.2&&nt<h[I+1]-.15?t.play(i.clip,.2,(h[I+1]-nt)/at,nt):W.setEffectiveTimeScale(o)},()=>{})}i.breaks?(this.parts.burst(B,40,{speed:3,color:[1,.72,.34,1],size:.016,ttl:.4,grav:6,drag:1.4,up:.8,tile:Ht.spark,stretch:.05,add:1,glow:5}),this.stage.light(B,[1,.8,.5],2)):this.impact(B,{guard:!0,dir:t.face,big:i.heavy,tint:16763024}),this.fxCheck(t,B,"block"),this.hitstop(i.heavy?.09:.05),this.punch(i.heavy?18:9),this.shake(i.heavy?.055:.026),this.rollK-=t.face*(i.heavy?.035:.015),this.sfx(I%2?"clash2":"clash"),i.repel&&(t.play("heavy",.06,1),t.kv-=t.face*3.2,this.flows.dome(new P(e.x,0,0),e.conf.trail,{s0:.5,s1:1.5,ttl:.42}),this.bursts.add("ring",new P(e.x,.012,0),{s0:.4,s1:3.6,ttl:.6,color:e.conf.trail,a:.8}),this.shock(B,.03),this.sfx("thud"))}else if(L==="dodge"){this.shake(.01);let B=e.z;this.tween(.5,W=>{e.z=B*(1-W)},fi.io).catch(()=>{})}else if(L==="stop"){this.hitstop(.12),this.sfx("clash2"),this.stage.gust+=t.face*1.1;let B=t.tip.clone();this.shock(B,.014),this.bursts.add("flare",B,{s0:.1,s1:.26,ttl:.4,color:t.conf.trail,glow:1.5,front:!0}),this.bursts.add("ring",new P(B.x,.012,B.z),{s0:.3,s1:2.6,ttl:.6,color:t.conf.trail,a:.5}),t.cur.paused=!0,t.frozen=!0,e.express(1,9)}C&&L!=="stop"&&L!=="block"&&(t.swing=!1),i.onHit&&i.onHit(I,L),!C&&l[I+1]==="hit"&&(this.sepT=R+h[I+1]/o+.3),!C&&L!=="stop"&&y(I+1,(h[I+1]-h[I])/o*.7)}i.hold?await this.wait(i.hold):await D(Math.min(s.duration-.25,h[h.length-1]+Math.max(i.clip==="broad"?.42:i.clip==="leap"?.5:0,i.tail===void 0?.55:i.tail))),t.busy=!1,t.frozen||(t.swing=!1),i.keep||(t.frozen||(this.toIdle(t,.36),this.unaim(t,.4)),e&&!e.down&&this.toIdle(e,.36))}arc(t,e,i,s){let r=t.cur;if(!r||t.curName!==e||!t.conf.sword)return;let a=r.getClip().duration,o=r.time,l=1/240,c=[],h=new Lt,u=P;t.root.updateMatrixWorld(!0),h.copy(t.root.matrixWorld).invert(),t.sampling=!0;let d=t.tip.clone();for(let x=Math.max(0,i-.26);x<=Math.min(a,i+.12)+1e-6;x+=l){r.time=x,t.sampleIt=t.it.t+(x-o)/(r.getEffectiveTimeScale()||1),t.update(0);let p=new u(0,0,t.swordLen/2).applyMatrix4(t.blade.matrixWorld);c.push({t:x,o:t.tip.clone().lerp(p,-.12).applyMatrix4(h),i:p.lerp(t.tip,.3).applyMatrix4(h)})}if(r.time=o,t.sampling=!1,t.sampleIt=void 0,t.update(0),this.events.push([this.rt,"slash",+d.distanceTo(t.tip).toFixed(3),this.fighters.indexOf(t),e]),c.length<3)return;let f=s==="block"||s==="stop"?i:s==="hit"?i+.05:i+.1;this.arcs.add(t,e,c,{stop:f,color:t.conf.trail,tail:.17,a:1,glow:t.conf.glow||1,dark:t.conf.dark})}contact(t,e,i){let s=P,r=e.conf.scale,a=!!t.conf.sword,o=a?t.base.clone():t.bone.RightHand.getWorldPosition(new s),l=a?t.tip.clone():o.clone(),c=e.x+e.kx,h=i==="block"&&e.conf.sword&&e.sword.visible,u=e.base,d=e.tip,f=h?d.clone().sub(u):null,x=null,p=1e9;for(let v=0;v<=16;v++){let w=o.clone().lerp(l,v/16),S=h?u.clone().addScaledVector(f,Le(w.clone().sub(u).dot(f)/(f.lengthSq()||1),0,1)):new s(c,Le(w.y,.3*r,1.45*r),e.z),_=h?w.distanceTo(S):Math.hypot(w.x-S.x,w.z-S.z)+Math.abs(w.y-S.y)*2;_<p&&(p=_,x=[w,S])}let[m,g]=x;if(i==="block"){let v=g.clone().sub(m).multiplyScalar(h?.25:0).clampLength(0,.12);return m.clone().add(v)}{let v=e.bone.Hips.getWorldPosition(new s),w=e.bone.Head.getWorldPosition(new s),S=w.clone().sub(v),_=null,M=null,R=1e9;for(let A=0;A<=24;A++){let D=o.clone().lerp(l,A/24),I=v.clone().addScaledVector(S,Le(D.clone().sub(v).dot(S)/S.lengthSq(),0,1)),L=D.distanceTo(I);L<R&&(R=L,_=D,M=I)}if(_){let A=_.clone().sub(M).clampLength(0,Math.max(.12*r,R-.12));return A.z=Math.max(A.z,-.05*r),M.clone().add(A)}}let b=c-t.face*.1*r,y=t.face>0?Math.max(Math.min(m.x,c),b):Math.min(Math.max(m.x,c),b);return new s(y,g.y,e.z+Le(m.z-e.z,-.12,.12))}fxCheck(t,e,i){let s=t.conf.sword?t.base:t.bone.RightHand.getWorldPosition(new P),a=(t.conf.sword?t.tip:s).clone().sub(s),o=Le(e.clone().sub(s).dot(a)/(a.lengthSq()||1),0,1);this.events.push([this.rt,"fx",+e.distanceTo(s.clone().addScaledVector(a,o)).toFixed(3),i])}breakSword(t,e=.48,i){let s=t.breakSword(e);if(!s)return;let r=new Mt(s.geo,s.mat);s.matrix.decompose(r.position,r.quaternion,r.scale),r.castShadow=!0;let a=new Mt(s.geo,new Ae({color:1183243,side:Ce}));if(a.scale.setScalar(1.06),r.add(a),this.scene.add(r),i&&i.stick){this.stick(r,i.stick[0],i.stick[1],{len:.16,h:.7,t:1,n:3}).catch(()=>{}),this.events.push([this.rt,"break",t.id]);return}this.debris.push({m:r,v:new P(-t.face*(.9+Math.random()*.4),2.9+Math.random()*.5,.35+Math.random()*.3),w:new P(9+Math.random()*6,(Math.random()-.5)*6,7+Math.random()*5)}),this.parts.burst(r.position,40,{speed:3.4,color:[1,.9,.7,1],size:.02,ttl:.7,grav:6,drag:.8,tile:Ht.spark,stretch:.05,add:1,glow:4}),this.parts.burst(r.position,14,{speed:2.2,color:[.85,.9,1,1],size:.035,ttl:1.3,grav:6,drag:.3,tile:Ht.shard,spin:14,glow:1.6}),this.events.push([this.rt,"break",t.id])}crackBlade(t){let e=document.createElement("canvas");e.width=256,e.height=96;let i=e.getContext("2d"),s=new Ye(e),r=new Ae({map:s,transparent:!0,depthWrite:!1,side:ue,blending:xi,color:new Ft(2.4,2.1,1.7)}),a=new Me;for(let l of[-1,1]){let c=new ye(.14,.05);c.rotateY(Math.PI/2);let h=new Mt(c,r);h.position.set(l*.0062,0,t.swordLen*.02),h.renderOrder=8,a.add(h)}t.blade.add(a);let o=[[[128,4],[120,26],[136,44],[122,66],[132,92]],[[136,44],[160,38],[178,50],[204,42]],[[122,66],[98,60],[84,70],[56,62]],[[120,26],[100,18],[86,26]],[[178,50],[190,70],[214,74]],[[84,70],[70,84]]];return{grow(l){i.clearRect(0,0,256,96),i.lineJoin="round";for(let[c,h]of[[5,.16],[1.7,.85]])i.strokeStyle=`rgba(255,255,255,${h})`,i.lineWidth=c,o.slice(0,l*2).forEach(u=>{i.beginPath(),u.forEach(d=>i.lineTo(d[0],d[1])),i.stroke()});s.needsUpdate=!0},off(){a.removeFromParent(),s.dispose(),r.dispose()}}}stick(t,e,i,s={}){t.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),this.debris.push({m:t,rest:!0});let r=t.position.clone(),a=t.quaternion.clone(),o=s.len||.3,l=new P(s.lean===void 0?.28:s.lean,-1,.12).normalize(),c=new ce().setFromUnitVectors(new P(0,0,-1),l),h=new P(e,0,i).addScaledVector(l,-o*.72),u=new ce,d=new P(0,0,1),f=Math.sign(e-r.x)||1;return this.tween(s.t||.8,x=>{t.position.lerpVectors(r,h,x),t.position.y+=4*(s.h||.55)*x*(1-x),t.quaternion.copy(a).slerp(c,x).premultiply(u.setFromAxisAngle(d,-f*(s.n||2)*6.2832*(1-x)))},fi.lin).then(()=>{let x=new P(e,.02,i),p=this.arena.fx==="snow";this.mound(e,i,p),this.sfx("clash2"),this.sfx("thud"),this.shake(.02),this.parts.burst(x,26,{speed:1.5,color:p?[1,1,1,.95]:[.5,.44,.38,1],size:.032,ttl:.8,grav:5,drag:.6,up:1.8,tile:p?Ht.snow:Ht.shard,spin:8}),this.parts.burst(x,6,{speed:.6,color:p?[1,1,1,.5]:[.6,.55,.5,.3],size:.2,ttl:.9,grav:-.1,drag:2,up:.3,tile:Ht.smoke,grow:1.6});let m=t.position.clone();this.tween(.9,g=>{let b=Math.sin(g*60)*.07*(1-g)*(1-g);t.quaternion.copy(c).premultiply(u.setFromAxisAngle(d,b)),t.position.copy(m)},fi.lin).catch(()=>{})})}mound(t,e,i){let s=new ci(1,18,9,0,6.2832,0,1.5708),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=Math.atan2(r.getZ(l),r.getX(l)),h=1+.16*Math.sin(c*3+1)+.1*Math.sin(c*7);r.setXYZ(l,r.getX(l)*h,r.getY(l)*(1-.35*Math.pow(Math.max(0,r.getY(l)),6)),r.getZ(l)*h)}s.computeVertexNormals();let a=new Mt(s,new hi({color:i?15857147:7167829,emissive:i?2765120:0}));a.position.set(t,-.006,e),a.scale.set(.085,.085,.07),a.receiveShadow=!0,a.castShadow=!0,this.scene.add(a),this.debris.push({m:a,rest:!0});for(let[l,c,h]of[[.4,.13,.034],[2.2,.15,.026],[3.6,.12,.04],[5.1,.16,.022],[1.3,.19,.016],[4.4,.2,.018]]){let u=new Mt(s,a.material);u.position.set(t+Math.cos(l)*c,-.003,e+Math.sin(l)*c*.75),u.scale.set(h,h*.8,h*.85),u.rotation.y=l*2,u.castShadow=u.receiveShadow=!0,this.scene.add(u),this.debris.push({m:u,rest:!0})}let o=new Mt(this.bursts.plane,new Ae({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1,opacity:.5}));o.rotation.x=-Math.PI/2,o.scale.set(.4,.26,1),o.position.set(t+.03,.004,e),o.renderOrder=-6,this.scene.add(o),this.debris.push({m:o,rest:!0})}apart(t,e,i=2.7){this.warpCut=!0;let s=Math.sign(t.x-e.x)||-1,r=(t.x+e.x)/2*.4;for(let[a,o]of[[t,r+s*i/2],[e,r-s*i/2]])this.warp(a,o),a.z=0,a.aim=0}swap(t=.34){return Promise.all(this.fighters.map(e=>{e.face=-e.face,e.trn=0;let i=e.face>0?1:-1;return e.aim=i*Math.PI,this.tween(t,s=>{e.aim=i*Math.PI*(1-s)},fi.io)}))}detail(t,e,i={}){t.frozen&&(t.frozen=!1),t.meet=null,t.aim=0,this.shotSpec=null;let s=t.conf.scale,r=t.face,a=this.portrait,o;if(e==="feet")t.play("stand",0,1,.6),t.update(0),o={yaw:.5*r,pitch:.02,tx:t.x+t.kx+r*.1,ty:.15,tz:t.z,dist:a?1.7:1.35,fov:32},this.after(.25,()=>{this.dead||(t.play(t.idleName,.5),this.dust(t,5))});else if(e==="stub"){t.play(t.idleName,0,1,.3),t.nod=.1,t.update(0);let l=t.tip,c=t.bone.Head.matrixWorld.elements,h=l.x-c[12],u=l.z-c[14],d=Math.hypot(h,u)||1;o={yaw:Math.atan2(h,u)-.22*r,pitch:-.02,tx:l.x*.5+c[12]*.5,ty:(l.y+c[13])/2+.02,tz:(l.z+c[14])/2,dist:d*.5+(a?.95:.72),fov:a?46:40},t.trem=.9,this.after(1.5,()=>{t.trem=0,t.nod=0})}else if(e==="back"){t.play(t.idleName,0,1,.3),t.update(0);let l=this.fighters.find(p=>p!==t),c=t.x+t.kx,h=l?l.x+l.kx:c+r*2,u=[c-r*(a?1.7:1),.95,t.z+(a?.24:.32)],d=[c+(h-c)*.85,.66,t.z-(a?.1:.34)],f=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],x=Math.hypot(...f);o={yaw:Math.atan2(f[0],f[2]),pitch:Math.asin(f[1]/x),tx:d[0],ty:d[1],tz:d[2],dist:x,fov:a?40:30},this.shot(Object.assign(o,{cut:!0,roll:0},i),1),this.camT.fov*=.93,this.camSpin=0;return}else if(e==="branch"){t.play("stand",0,1,.6),t.update(0);let l=t.tip.clone(),c=t.sword.getWorldPosition(new P);o={yaw:.62*r,pitch:.1,tx:l.x*.45+c.x*.55,ty:l.y*.45+c.y*.55+.06,tz:l.z*.45+c.z*.55,dist:a?1.35:1,fov:34};for(let h=0;h<9;h++)this.after(.15+h*.2,()=>{if(this.dead)return;let u=t.tip.clone().lerp(c,Math.random()*.6);this.petals(u,2,{v:.12,ttl:2.6,r:.03,h:.04,size:.05,grav:.2,up:0})})}else if(e==="rise"){t.play("stand",0,1,.6),t.update(0);let l=t.bone.Head.matrixWorld.elements,c=(t.bone.LeftFoot.matrixWorld.elements[12]+t.bone.RightFoot.matrixWorld.elements[12])/2;o={yaw:.55*r,pitch:.02,tx:c+r*(a?.02:.1),ty:.12,tz:t.z,dist:a?1.5:1.15,fov:30},this.after(.35,()=>{!this.dead&&!this.shotSpec&&(this.camK=3.2,this.camT.ty=l[13]+.045,this.camT.tx=l[12]+r*(a?.05:.16))})}else if(e==="tip"){t.play(t.idleName,0,1,.3),t.update(0);let l=t.tip,c=t.bone.Head.matrixWorld.elements,h=l.x-c[12],u=l.z-c[14],d=Math.hypot(h,u)||1;o={yaw:Math.atan2(h,u)-.62*r,pitch:.02,tx:(l.x+c[12])/2,ty:(l.y+c[13])/2+.03,tz:(l.z+c[14])/2,dist:d*.5+(a?1:.6),fov:a?44:40},t.trem=1,this.after(1.1,()=>{t.trem=.25}),this.after(1.8,()=>{t.trem=0})}else{t.play("stand",0,1,.6),t.nod=0,t.update(0);let l=t.bone.Head.matrixWorld.elements;o={yaw:.5*r,pitch:-.06,tx:l[12]+r*(a?.06:.2),ty:l[13]+.01*s,tz:t.z,dist:a?1.3:1,fov:30},t.nod=-.16,this.after(1.6,()=>{t.nod=0})}this.shot(Object.assign(o,{cut:!0,roll:0},i),1.2),this.camT.dist*=.9,this.camSpin=.035*r}disarm(t,e,i,s){t.root.updateMatrixWorld(!0);let r=t.sword.clone();return t.sword.matrixWorld.decompose(r.position,r.quaternion,r.scale),this.scene.add(r),t.sword.visible=!1,this.events.push([this.rt,"disarm",t.id]),this.stick(r,e,i,Object.assign({len:t.swordLen+.05},s))}token(t,e,i){let a=document.createElement("canvas");a.width=384,a.height=528;let o=a.getContext("2d"),l=Math.random;o.fillStyle="#2a211d",o.fillRect(0,0,384,528);for(let m=0;m<170;m++){o.strokeStyle=m%2?`rgba(120,94,74,${.06+l()*.16})`:`rgba(0,0,0,${.1+l()*.3})`,o.lineWidth=.6+l()*2.4;let g=l()*528;o.beginPath(),o.moveTo(0,g),o.bezierCurveTo(384*.3,g+(l()-.5)*26,384*.7,g+(l()-.5)*26,384,g+(l()-.5)*20),o.stroke()}let c=(m,g,b)=>{o.lineWidth=g,o.strokeStyle="rgba(0,0,0,.6)",o.strokeRect(m+2,m+3,384-2*m,528-2*m),o.strokeStyle=b,o.strokeRect(m,m,384-2*m,528-2*m)};c(26,11,"#a58a52"),c(46,3,"#7d683e");for(let[m,g]of[[0,0],[1,0],[0,1],[1,1]])o.save(),o.translate(m?326:58,g?470:58),o.scale(m?-1:1,g?-1:1),o.strokeStyle="#8f7847",o.lineWidth=4,o.beginPath(),o.moveTo(0,40),o.lineTo(0,0),o.lineTo(40,0),o.moveTo(14,40),o.lineTo(14,14),o.lineTo(40,14),o.stroke(),o.restore();let h=(m,g,b)=>{o.fillStyle=b,o.beginPath(),o.arc(384/2+m,528/2+g,102,-Math.PI*.62,Math.PI*.72),o.arc(384/2-42+m,528/2-16+g,92,Math.PI*.6,-Math.PI*.5,!0),o.fill()};h(4,6,"rgba(0,0,0,.65)"),h(0,0,"#e9dfbd"),o.globalCompositeOperation="source-atop";for(let m=0;m<60;m++)o.fillStyle=`rgba(60,40,30,${l()*.16})`,o.fillRect(l()*384,l()*528,2+l()*30,1+l()*2);o.globalCompositeOperation="source-over";let u=new Ye(a);u.colorSpace=_e,u.anisotropy=8;let d=new hi({color:3812390,emissive:789001}),f=new hi({map:u,emissive:1380878}),x=new Mt(new qi(.075,.012,.104),[d,d,f,f,d,d]);x.castShadow=!0,x.position.set(t,e,i),this.scene.add(x);let p=this.stage.patch(x);return this.scene.add(...p.o),this.debris.push({m:x,sync:p.sync,flat:!0,v:new P(-.25,.7,.55),w:new P(7,3,9)}),x}breakRail(t){let e=Math.random;for(let s=0;s<8;s++)this.after(s*.06,()=>{this.dead||(this.stage.light(new P(t,.7,-2.2),[.62,.78,1],4.5-s*.5),this.pl.position.set(t,.9,-1.7),this.pl.color.set(11061503),this.pl.intensity=5-s*.5)});this.stage.breakRail(t).forEach(s=>{this.scene.add(s),this.debris.push({m:s,fall:!0,v:new P((e()<.5?-1:1)*(.7+e()*1.5),1+e()*1.8,-1.2-e()*1.6),w:new P((e()-.5)*14,(e()-.5)*8,(e()-.5)*14)})});let i=new P(t,.3,-2.5);this.parts.burst(i,34,{speed:2.2,color:[.36,.27,.22,1],size:.05,ttl:1,grav:6,drag:.5,up:1.2,tile:Ht.shard,spin:12,jit:.5}),this.parts.burst(i,5,{speed:.9,color:[.5,.5,.6,.3],size:.24,ttl:1,grav:-.1,drag:2,tile:Ht.smoke,grow:1.6,jit:.4}),this.sfx("snap"),this.sfx("thud"),this.shake(.09)}halves(t,e,i,s={}){let r=document.createElement("canvas");r.width=r.height=256;let a=r.getContext("2d");if(a.translate(128,128),a.lineCap="round",t==="flake")for(let[f,x]of[["rgba(120,160,215,.55)",13],["#ffffff",6]]){a.strokeStyle=f;for(let p=0;p<6;p++){a.rotate(Math.PI/3),a.lineWidth=x,a.beginPath(),a.moveTo(0,0),a.lineTo(0,-112);for(let[m,g]of[[-34,20],[-58,30],[-84,20]])a.moveTo(0,m),a.lineTo(-g*.86,m-g*.62),a.moveTo(0,m),a.lineTo(g*.86,m-g*.62);a.stroke()}a.lineWidth=x*.7,a.beginPath();for(let p=0;p<=6;p++)a.lineTo(Math.sin(p*Math.PI/3)*26,Math.cos(p*Math.PI/3)*26);a.stroke()}else{let f=a.createRadialGradient(0,40,10,0,0,130);f.addColorStop(0,"#f6b04a"),f.addColorStop(.55,"#e2662a"),f.addColorStop(1,"#a8301c"),a.fillStyle=f,a.beginPath();for(let x=0;x<7;x++){let p=-Math.PI/2+(x-3)*.62,m=[58,88,104,120,104,88,58][x],g=(b,y)=>a.lineTo(Math.cos(p+b)*m*y,Math.sin(p+b)*m*y+22);g(-.24,.38),g(-.13,.7),g(-.1,.62),g(-.05,.86),g(0,1),g(.05,.84),g(.1,.64),g(.14,.72)}a.lineTo(6,34),a.lineTo(7,118),a.lineTo(-5,118),a.lineTo(-6,34),a.fill(),a.strokeStyle="rgba(110,34,12,.6)",a.lineWidth=3;for(let x=0;x<7;x++){let p=-Math.PI/2+(x-3)*.62,m=[40,66,80,96,80,66,40][x];a.beginPath(),a.moveTo(0,32),a.lineTo(Math.cos(p)*m,Math.sin(p)*m+22),a.stroke()}}let o=new Ye(r);o.colorSpace=_e,o.anisotropy=4;let l=new Me,c=new Me,h=[];l.add(c),l.position.copy(e),l.rotation.y=s.yaw||0,l.scale.setScalar(i),c.rotation.z=s.ang||0;for(let f of[-1,1]){let x=new ye(.5,1),p=x.attributes.uv;for(let g=0;g<4;g++)p.setX(g,p.getX(g)*.5+(f>0?.5:0));x.translate(f*.25,0,0);let m=new Mt(x,new Ae({map:o,transparent:!0,alphaTest:.04,side:ue,color:s.color||16777215}));m.renderOrder=7,m.frustumCulled=!1,c.add(m),h.push([m,f])}this.scene.add(l),this.debris.push({m:l,rest:!0});let u=!1,d=this;return{G:l,fall(f,x){d.tween(x,p=>{u||(l.position.y=e.y+f*(1-p),l.position.x=e.x+Math.sin(p*5+1)*.012,c.rotation.y=Math.sin(p*4)*.3*(1-p))},p=>p).catch(()=>{})},go(f,x){u=!0,d.tween(f,p=>x(p,l),p=>p).catch(()=>{})},split(f){u=!0,l.position.copy(e),c.rotation.y=0,d.tween(f,x=>{let p=1-(1-x)*(1-x);for(let[m,g]of h)m.position.set(g*.5*p,(g>0?.1:-.06)*p,.1*g*p),m.rotation.z=-g*.38*p,m.rotation.y=g*.8*x;l.position.y=e.y-.1*x*x},x=>x).catch(()=>{})},hide(){l.visible=!1}}}strikePoint(t,e,i=0){let s=(ha.clips[e].meta.pos||[])[i]||[.6,.8,0],r=t.conf.scale,a=ha.clips[e].meta,o=a.rm?a.rm[Math.round((a.hit[i]||0)*a.fps)]*r:0;return new P(t.x+t.face*(s[0]*r+o),s[1]*r,t.z+t.face*s[2]*r)}warp(t,e){t.x=e,t.kx=0,t.kv=0,t.warped=!0}async turn(t,e=.45){let i=t.aim,s=t.face;await this.tween(e,r=>{t.aim=i*(1-r)-s*Math.PI*r},fi.io),t.face=-t.face,t.aim=0,t.update(0)}unaim(t,e=.3){let i=t.aim;i&&this.tween(e,s=>{t.aim=i*(1-s)}).catch(()=>{})}async reset(t=.4){let e=this.fighters.filter(s=>!s.down),i=[];if(this.fighters.forEach(s=>{if(s.frozen&&(s.frozen=!1),s.swing=!1,this.unaim(s,t),Math.abs(s.z)>.01){let r=s.z;i.push(this.tween(t,a=>{s.z=r*(1-a)},fi.io))}}),e.forEach(s=>this.toIdle(s,.3)),e.length===2){let[s,r]=e,a=Math.sign(r.x-s.x)||1,o=Math.abs(r.x+r.kx-s.x-s.kx),l=Le(o,1.7,2.3),c=(s.x+r.x)/2*.6;for(let[h,u]of[[s,c-a*l/2],[r,c+a*l/2]])Math.abs(u-h.x)>.05&&i.push(this.move(h,u,Le(Math.abs(u-h.x)/1.4,.25,t+.15)))}else e.length===1&&Math.abs(e[0].x-e[0].home)>.05&&i.push(this.move(e[0],e[0].home,t));await Promise.all(i)}async breath(t={}){if(this.ctx.quick)return;let e=Math.max((t.dur||1)*.72,t.text?1.55:0);t.text&&this.caption(t.text,e+.3),this.P.hushT=1,this.sfx("breath"),this.scale=.22,this.slowT=99;let i=this.fighters[0];i&&(t.stand!==!1&&this.fighters.length>1&&i.curName!=="stand"&&(i.play("stand",.45),this.unaim(i,.5)),this.focus(new P(i.x+i.kx,.85,0)),this.puff(i,10),this.after(.25,()=>{this.dead||i.express(2,Math.max(.3,e-.75))}),this.after(e-.28,()=>{this.dead||i.express(0,.7,.55)}));try{await this.real(e)}finally{this.P.hushT=0,this.scale=1,this.slowT=0}}async flow(t){for(let[e,i,s]of t)await this.attack(e,i,Object.assign({keep:!0,tail:.2},s))}async intro(t,e,i={}){let s=this.vs,r=this.fighters,a=this.ctx.art||(()=>null),o=c=>"#"+new Ft(c).getHexString();s.innerHTML="";let l=(c,h,u,d)=>{let f=Ve("div","half "+c),x=u&&a(u.conf.art||u.conf.model,d);if(x){let p=Ve("img");p.alt="",p.src=x.url,x.flip&&(p.className="flip"),f.appendChild(p)}f.appendChild(Ve("div","veil")),of[u&&u.id]&&f.appendChild(Ve("i","",this.tx(of[u.id]))),f.appendChild(Ve("b","",this.tx(h))),s.appendChild(f)};s.style.setProperty("--c","#5b8fc4"),s.style.setProperty("--d",r[1]?o(r[1].conf.vs||r[1].conf.trail):"#c9a45c"),l("l",t,r[0],i.l||"ser"),l("r",e,r[1],i.r||"ang"),s.appendChild(Ve("div","slash")),s.style.setProperty("--sl",(Math.atan(.144*this.el.clientWidth/this.el.clientHeight)*57.2958).toFixed(2)+"deg"),s.appendChild(Ve("em","","\u5C0D")),await Promise.all([...s.querySelectorAll("img")].map(c=>c.decode?Promise.race([c.decode().catch(()=>{}),this.real(1.2)]):0)),s.offsetWidth,s.classList.add("on"),this.sfx("whoosh"),this.after(.3,()=>this.sfx("slash")),this.after(.56,()=>this.sfx("clash2")),await this.real(this.ctx.reduce?1.2:i.short?1.15:1.9),this.frame("crane",{cut:!0}),this.frame("wide",{k:2.6,cut:!1}),s.classList.add("off"),this.sfx("draw"),await this.real(.5),s.classList.remove("on","off"),s.innerHTML=""}async cutin(t,e,i=.62){if(this.ctx.quick)return;let s=this.ctx.art&&this.ctx.art(t.conf.art||t.conf.model,e),r=this.band;if(!s||!s.meta||!s.meta.eye)return;let[a,o,l,c]=s.meta.eye,h=Ve("img"),u=Ve("div","in"),d=this.el.clientWidth*1.08,f=t.face<0;h.alt="",h.src=s.url,r.innerHTML="",u.appendChild(h),r.appendChild(u),r.style.setProperty("--c","#"+new Ft(t.conf.vs||t.conf.trail).getHexString()),r.classList.toggle("rev",f),h.style.setProperty("--from",(f?"-":"")+"14%"),await(h.decode?Promise.race([h.decode().catch(()=>{}),this.real(.5)]):0);let x=r.offsetHeight,p=Math.max(x*3.4,Math.min(d*1.2,x*5.6)),m=p*h.naturalHeight/(h.naturalWidth||1);h.style.width=p+"px",h.style.left=d*(f?.56:.44)-(a+l/2)*p+"px",h.style.top=x*.47-(o+c*.56)*m+"px",r.offsetWidth,this.caption("");let g=this.scale;this.scale=.06,this.slowT=99,r.classList.add("on"),this.sfx("whoosh");try{await this.real(this.ctx.reduce?i*.8:i)}finally{r.classList.remove("on"),this.scale=g===.06?1:g,this.slowT=0}}loop(t){if(this.dead||(this.raf=requestAnimationFrame(r=>this.loop(r)),window.__bManual))return;if(!this.ready){this.last=t;return}let e=window.__bFast||0,i=(t-(this.last||t))/1e3,s=Math.min(e?.5:.05,i)*(e||1);if(this.last=t,!(this.paused||this.ctx.away&&this.ctx.away())&&(this.tick(s),this.wall=(this.wall||0)+Math.min(i,1),!e&&this.wall>.9)){let r=this.pf||(this.pf={t:0,n:0});if(r.t+=Math.min(i,.25),r.n++,r.t>(r.t/r.n>.05?.7:1.5)){let a=ai.getPixelRatio();r.t/r.n>.024&&this.tier>0?(this.tier=r.t/r.n>.05?0:this.tier-1,this.resize(),this.events.push([this.rt,"tier",this.tier])):r.t/r.n>(a>1.01?.024:.04)&&a>.76&&(this.dprCap=r.t/r.n>.05?a>1.01?1:.75:a>1.5?1.5:a>1.25?1.25:a>1.01?1:.75,this.resize(),this.events.push([this.rt,"dpr",this.dprCap])),ca.tier=this.tier,ca.dpr=this.dprCap,this.pf={t:0,n:0}}}}tick(t,e=!0){if(this.dead)return;this.rt+=t,this.capEnd&&this.rt>=this.capEnd&&(this.capEnd=0,this.cap.classList.remove("on")),this.nameEnd&&this.rt>=this.nameEnd&&(this.nameEnd=0,this.name.classList.remove("on"));for(let p=this.waits.length-1;p>=0;p--){let m=this.waits[p];m.real!==void 0&&(m.real-=t,m.real<=0&&(this.waits.splice(p,1),m.res()))}this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.scale=1));let i=t*this.scale;this.freeze>0&&(this.freeze-=t,i=0),this.t+=i;for(let p=this.waits.length-1;p>=0;p--){let m=this.waits[p];m.at!==void 0&&this.t>=m.at&&(this.waits.splice(p,1),m.res())}for(let p=this.tweens.length-1;p>=0;p--){let m=this.tweens[p];m.t+=m.real?t:i;let g=Math.min(1,m.t/m.d);m.fn(m.e(g)),g>=1&&(this.tweens.splice(p,1),m.res())}this.fighters.forEach((p,m)=>{p.foe=this.fighters[1-m]||null});for(let p of this.fighters){if(i>0&&this.drive(p),p.calm=(this.P.hushT>.01||p.deep)&&this.freeze<=0?1:0,p.lt=p.calm?Math.max(i,t*.8):i,p.update(i),p.lt=void 0,p.trailT>0&&i>0&&(p.trailT-=i,p.gT=(p.gT||0)-i,p.gT<=0&&!this.ctx.reduce)){let m=p.bone.Hips.matrixWorld.elements,g=p.gp||(p.gp=[9e9,0,0]);Math.hypot(m[12]-g[0],m[13]-g[1],m[14]-g[2])>.15&&(g[0]=m[12],g[1]=m[13],g[2]=m[14],p.gT=.045,p.ghost(this.scene))}if(p.shadow.position.set(p.x+p.kx,.004,p.z),p.shadow.visible=p.y>-.05&&p.z>-2.4,p.fsh.forEach((m,g)=>{let b=p.bone[g?"RightFoot":"LeftFoot"].matrixWorld.elements,y=b[13]-.06*p.conf.scale;m.position.set(b[12]+p.face*.035,.005,b[14]),m.material.opacity=.62*Le(1-y/.16,0,1),m.visible=p.shadow.visible&&p.root.visible&&m.material.opacity>.02}),p.windX=this.stage.wind.value,p.conf.aura&&!p.down&&Math.random()<.5&&i>0&&this.aura(p,[1,.32,.16,.8],1),p.au&&p.down&&(p.au.want=0),p.flash.value.w>0&&(p.flash.value.w*=Math.exp(-17*t),p.flash.value.w<.02&&(p.flash.value.w=0)),p.gather&&i>0)for(let m=0;m<2;m++)this.aura(p,[1,.25,.1,.95],1)}i>0&&this.clear(i),this.ambient(i),this.stage.fog&&(this.stage.fog.material.uniforms.uN.value=this.camS.dist),this.stage.update(i,t),this.parts.update(i,.12+this.stage.wind.value*1.6),this.bursts.update(i||t*.6,this.cam),this.arcs.update(i,t),this.flows.update(i||t*.15,this.cam),this.pl.intensity*=Math.exp(-11*t);for(let p of this.debris)p.rest||!i||(p.v.y-=9.8*i,p.m.position.addScaledVector(p.v,i),p.m.rotation.x+=p.w.x*i,p.m.rotation.y+=p.w.y*i,p.m.rotation.z+=p.w.z*i,p.m.position.y<.02&&p.v.y<0&&!p.fall&&(p.bounce?(p.rest=!0,p.m.position.y=.012,p.m.rotation.set(0,p.flat?.35:p.m.rotation.y,0),p.flat||(p.m.rotateZ(Math.PI/2),p.m.rotateX(Math.PI/2)),this.dust({x:p.m.position.x,z:p.m.position.z},5)):(p.bounce=!0,p.v.multiplyScalar(.35),p.v.y=Math.abs(p.v.y)*.4+.6,p.w.multiplyScalar(.5),this.sfx("clash"))),p.sync&&p.sync());if(this.follow(t),this.camT.yaw+=this.camSpin*t,this.track){let p=this.track(),m=1-Math.exp(-14*t);for(let g of"xyz")this.camT["t"+g]=p[g],this.camS["t"+g]+=(p[g]-this.camS["t"+g])*m}let s=0;if(this.shotSpec&&/^(wide|low|ots|chase)/.test(this.shotSpec[0])&&this.fighters.length>1){let p=this._ev||(this._ev=new P);for(let m of this.fighters)m.root.visible&&(s=Math.max(s,Math.abs(p.setFromMatrixPosition(m.bone.Head.matrixWorld).project(this.cam).x)))}let r=this.camS,a=this.camT,o=1-Math.exp(-Math.max(this.camK,this.camFast||0,s>.8&&s<2?4+(s-.8)*40:0)*t);for(let p of["yaw","pitch","dist","tx","ty","tz","fov","roll"])r[p]+=(a[p]-r[p])*o;this.shakeAmp*=Math.exp(-13*t),this.punchV+=(-260*this.punchF-26*this.punchV)*t,this.punchF+=this.punchV*t;let l=this.ctx.reduce?0:.006,c=this.rt,h=(Math.sin(c*1.1)+Math.sin(c*2.3+1))*l,u=(Math.sin(c*1.4+2)+Math.sin(c*2.9))*l*.6,d=(Math.random()-.5)*this.shakeAmp+h,f=(Math.random()-.5)*this.shakeAmp+u;this.cam.position.set(r.tx+Math.sin(r.yaw)*Math.cos(r.pitch)*r.dist+d,Math.max(r.ty+Math.sin(r.pitch)*r.dist,r.ty>0?Math.min(.62,r.dist*.1):-99)+f,r.tz+Math.cos(r.yaw)*Math.cos(r.pitch)*r.dist),this.cam.lookAt(r.tx+d,r.ty+f,r.tz),this.rollK*=Math.exp(-7*t),this.cam.rotateZ(r.roll+(this.ctx.reduce?0:this.rollK+(Math.random()-.5)*this.shakeAmp*.35)),this.capLift(t);let x=r.fov+Le(this.punchF,-5,3)+(this.capS||0)*1.1;Math.abs(this.cam.fov-x)>.01&&(this.cam.fov=x,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld(),this.post(t,r),e&&this.draw()}draw(){let t=this.fighters,e=t.length?t.reduce((s,r)=>s+r.x+r.kx,0)/t.length:0;this.sun.target.position.set(e,.5,0),this.sun.position.copy(this.sunD).multiplyScalar(6).add(this.sun.target.position);{let s=this.shotSpec&&/^(face|neck)/.test(this.shotSpec[0])?1:0;this.faceK=(this.faceK||0)+(s-(this.faceK||0))*.25,this.faceW=(this.faceW===void 0?1:this.faceW)+((this.shotSpec&&/B$/.test(this.shotSpec[0])&&this.fighters[1]&&this.fighters[1].conf.gold?.3:1)-(this.faceW===void 0?1:this.faceW))*.25,this.fill.intensity=(this.sunD.z<0?1.15:.35)+(this.arena.faceL||.35)*this.faceK*this.faceW}this.fill.position.copy(this.cam.position),this.fill.target.position.set(this.camS.tx,.7,0);let i=pn.rimDir.value.copy(this.sunD);i.y*=.6,i.transformDirection(this.cam.matrixWorldInverse),i.z=-.55,Math.abs(i.x)<.35&&(i.x=i.x<0?-.35:.35),i.normalize(),$s.render(this.scene,this.cam,this.tier>0)}post(t,e){let i=this.P,s=$s.u,r=(d,f)=>i[d]*=Math.exp(-f*t),a=this._pv||(this._pv=new P),o=(d,f,x)=>{i[d]+=(f-i[d])*(1-Math.exp(-x*t))};a.copy(this.fp).project(this.cam);let l=Le(a.x*.5+.5,.1,.9),c=Le(a.y*.5+.5,.1,.9);s.uC.value.set(l,c),r("rad",9),r("ca",10),o("lines",i.linesT,16),o("hush",i.hushT,7),i.sT+=t,i.fade=Math.max(0,i.fade-t/i.fadeD*.3),o("dim",i.dimT,5),i.imp.length&&(i.imp[0][1]-=t,i.imp[0][1]<=0&&i.imp.shift()),s.uImp.value=i.imp.length?i.imp[0][0]:0,i.ink+=Le(i.inkT-i.ink,-t/.7,t/.55),i.inkP&&(a.copy(i.inkP).project(this.cam),s.uInkC.value.set(Le(a.x*.5+.5,0,1),Le(a.y*.5+.5,0,1)));let h=i.sT<.55?i.sA*(1-i.sT/.55):0;s.uShockA.value=h,s.uShock.value.set(l,c,i.sT*1.9),s.uRad.value=i.rad,s.uCA.value=i.ca,s.uLines.value=i.lines<.01?0:i.lines,s.uDark.value=i.dark,s.uHush.value=i.hush,s.uInk.value=i.ink,s.uFade.value=i.fade,s.uT.value=this.rt%97;let u=this.stage.bgU;u.uBias.value=Le((2.6-e.dist)*1.7,0,3.4),u.uMul.value.setScalar(i.dim),this.stage.gU.uTint.value.set(...this.arena.tint).multiplyScalar(i.dim)}ambient(t){let e=this.arena.fx;if(e==="none"||!t)return;this.ambT=(this.ambT||0)+t;let i=(e==="snow"?.022:e==="fly"?.13:.075)*(this.tier>0?1:2),s=Math.random,r=this.stage.wind.value;for(;this.ambT>i;){this.ambT-=i;let a=this.camS.tx+(s()-.5)*6.4-r*3,o=-3.4+s()*5.2;e==="snow"?this.parts.spawn([a,2.6,o],[r*.8,-.36-s()*.26,0],[1,1,1,.95],.02+s()*s()*.05,8,0,0,1,{tile:Ht.snow}):e==="petal"?this.parts.spawn([a,2.4,o],[.24+r,-.3-s()*.12,0],[1,.74+s()*.12,.8,1],.045+s()*.025,8,0,0,1,{tile:Ht.petal,spin:(s()-.5)*5,flip:2+s()*3}):e==="leaf"?this.parts.spawn([a,2.4,o],[.4+r,-.34-s()*.14,0],[.86+s()*.1,.34+s()*.26,.12,1],.06+s()*.04,8,0,0,1,{tile:Ht.maple,spin:(s()-.5)*4,flip:1.5+s()*3}):e==="fly"&&(this.parts.spawn([a,.2+s()*1.5,o],[(s()-.5)*.16,(s()-.5)*.08,0],[.75,1,.42,1],.03,4,0,0,1,{add:1,glow:3.4}),s()<.4&&this.parts.spawn([a,2.4,o],[.12,-.3,0],[.36,.55,.42,.95],.07,8,0,0,1,{tile:Ht.bamboo,spin:(s()-.5)*3,flip:2+s()*2}))}}async start(){this.build(),this.raf=requestAnimationFrame(c=>this.loop(c));let t=this.ctx.cfg,[,e,i,s]=await Promise.all([pf(t),ua(this.ctx.bg),ua(lf(t.arena)),ua(cf(t.arena))]);if(this.dead)return this.result;this.stage=new Tl(this.scene,t.arena,e,i,s),this.stage.group.updateMatrixWorld(!0);let r=await this.addFighter(t.a||"mj",t.b?-1.05:0,1),a=t.b?await this.addFighter(t.b,1.05,-1):null;if(this.dead)return this.result;let o=this.flows.warm(),l=[...this.arcs.warm(),...this.bursts.warm()].map(c=>{let h=new Mt(this.bursts.plane,c);return h.frustumCulled=!1,h.position.set(0,-5,0),this.scene.add(h),h});try{ai.compileAsync?await ai.compileAsync(this.scene,this.cam):ai.compile(this.scene,this.cam)}catch{ai.compile(this.scene,this.cam)}if(this.cam.updateMatrixWorld(),this.draw(),l.forEach(c=>this.scene.remove(c)),o(),this.dead)return this.result;this.ready=!0,this.loadEl.style.opacity=0,setTimeout(()=>this.loadEl.remove(),420),this.frame(a?"wide":"solo",{cut:!0});try{await la[this.id](this,r,a),await this.real(.2)}catch(c){c!=="stop"&&console.error("battle script",c)}return this.result}finish(t){this.done||(this.done=!0,t&&la[this.id].flags&&(this.result.flags=la[this.id].flags(this)),this.kill(),this.onEnd&&this.onEnd())}kill(){this.dead||(this.dead=!0,cancelAnimationFrame(this.raf),this.waits.splice(0).forEach(t=>t.rej("stop")),this.tweens.splice(0).forEach(t=>t.rej("stop")),removeEventListener("resize",this.onResize),this.fighters.forEach(t=>{t.mixer.stopAllAction(),t.shell&&t.shell.material.dispose(),t.lining&&t.lining.material.dispose(),t.mesh.geometry.dispose(),t.subs.forEach(e=>e.dispose()),t.mat.dispose(),t.outline.material.dispose()}),this.parts.dispose(),this.bursts.clear(),this.arcs.clear(),this.flows.clear(),this.stage&&this.stage.dispose(),this.sun&&this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.debris.forEach(t=>{this.scene.remove(t.m),t.m.geometry&&t.m.geometry.dispose()}),this.debris.length=0)}},Oi=null;window.VNBattle={play(n,t){Oi&&Oi.kill();let e=Oi=new fh(n,t);return la[n]?new Promise(i=>{let s=!1,r=()=>{s||(s=!0,Oi===e&&(Oi=null),e.kill(),i(e.result))};e.onEnd=()=>{t.wipe&&!e.ctx.quick?t.wipe(r):r()},e.start().then(()=>{e.done||(e.done=!0,e.onEnd())}).catch(a=>{console.error(a),r()})}):Promise.resolve({flags:[]})},prefetch:pf,stop(){Oi&&(Oi.kill(),Oi=null)},pause(n){Oi&&(Oi.paused=!!n)},get current(){return Oi},get renderer(){return ai}};})();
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
