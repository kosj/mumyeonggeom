(()=>{var iu=0,fc=1,nu=2;var Yn=1,su=2,zs=3,wn=0,Ee=1,de=2,Jn=0,En=1,Ci=2,pc=3,mc=4,mo=5;var Zn=100,ru=101,au=102,ou=103,lu=104,cu=200,Xr=201,hu=202,uu=203,gc=204,Hs=205,du=206,fu=207,pu=208,mu=209,gu=210,xu=211,bu=212,vu=213,_u=214,ka=0,Ba=1,za=2,ys=3,Ha=4,Ga=5,Va=6,Wa=7,Kr=0,yu=1,Mu=2,Bi=0,xc=1,bc=2,vc=3,_c=4,yc=5,Mc=6,Sc=7,sc="attached",Su="detached",wc=300,$n=301,Gs=302,go=303,xo=304,Si=1e3,Ui=1001,Ms=1002,We=1003,wu=1004;var jr=1005;var Le=1006,bo=1007;var Pi=1008;var Qe=1009,Ec=1010,Tc=1011,Vs=1012,vo=1013,Ii=1014,di=1015,fi=1016,_o=1017,yo=1018,Qn=1020,Ac=35902,Rc=35899,Cc=1021,Pc=1022,oi=1023,Zi=1026,nn=1027,Mo=1028,So=1029,Tn=1030,wo=1031;var Eo=1033,Yr=33776,Jr=33777,Zr=33778,$r=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Po=36196,Io=37492,Do=37496,Lo=37488,No=37489,Qr=37490,Uo=37491,Fo=37808,Oo=37809,ko=37810,Bo=37811,zo=37812,Ho=37813,Go=37814,Vo=37815,Wo=37816,qo=37817,Xo=37818,Ko=37819,jo=37820,Yo=37821,Jo=36492,Zo=36494,$o=36495,Qo=36283,tl=36284,ta=36285,el=36286,il=2200,nl=2201,sl=2202,hr=2300,qa=2301,Ua=2302,rc=2303,kn=2400,Bn=2401,ur=2402,rl=2500,Eu=2501;var Tu=3200;var Ws=0,Au=1,sn="",Me="srgb",dr="srgb-linear",fr="linear",ue="srgb";var Fa=7680;var Ru=519,Cu=512,Pu=513,Iu=514,Ic=515,Du=516,Lu=517,Dc=518,Lc=519,Nu=35044,ea=35048;var Nc="300 es",xi=2e3,Ss=2001;function af(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function of(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){let s=ws("canvas");return s.style.display="block",s}var bh={},Es=null;function Uc(...s){let t="THREE."+s.shift();Es?Es("log",t,...s):console.log(t,...s)}function Fu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Fu(s);let t="THREE."+s.shift();if(Es)Es("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Fu(s);let t="THREE."+s.shift();if(Es)Es("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function or(...s){let t=s.join(" ");t in bh||(bh[t]=!0,Bt(...s))}function Ou(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ku={[ka]:ka,[za]:Va,[Ha]:Ha,[ys]:Ga,[Ba]:Ba,[Va]:za,[Wa]:Wa,[Ga]:ys},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Xa=180/Math.PI;function An(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function lf(s,t){return(s%t+t)%t}function Dl(s,t,e){return(1-e)*s+e*t}function Bu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(s,t){if(t.constructor===Float32Array)return s;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hf(s,t){if(t.constructor===Float32Array)return s;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*x;g<0&&(f=-f,p=-p,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),p=l(n/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new P,vh=new ve,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],x=n[0],g=n[3],m=n[6],v=n[1],y=n[4],b=n[7],S=n[2],w=n[5],_=n[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*y+l*w,r[6]=a*m+o*b+l*_,r[1]=c*x+h*v+u*S,r[4]=c*g+h*y+u*w,r[7]=c*m+h*b+u*_,r[2]=f*x+p*v+d*S,r[5]=f*g+p*y+d*w,r[8]=f*m+p*b+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+i*f+n*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ht,_h=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let s={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===sn?fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[dr]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),s}var se=uf();function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=ws("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ji(e[i]/255)*255):e[i]=Ji(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},df=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ul(n[a].image)):r.push(Ul(n[a]))}else r=Ul(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var ff=0,Fl=new P,Ze=class s extends wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ui,n=Ui,r=Le,a=Pi,o=oi,l=Qe,c=s.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=An(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Ms:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Ms:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=wc;Ze.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(p+1)/2,S=(m+1)/2,w=(h+f)/4,_=(u+x)/4,M=(d+g)/4;return y>b&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=w/i,r=_/i):b>S?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=M/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=_/r,n=M/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g)}set(t,e,i,n,r,a,o,l,c,h,u,f,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,x=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,i){let n=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),un.crossVectors(i,li),un.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),un.crossVectors(i,li)),un.normalize(),da.crossVectors(li,un),n[0]=un.x,n[4]=da.x,n[8]=li.x,n[1]=un.y,n[5]=da.y,n[9]=li.y,n[2]=un.z,n[6]=da.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],b=i[11],S=i[15],w=n[0],_=n[4],M=n[8],R=n[12],A=n[1],D=n[5],U=n[9],B=n[13],C=n[2],L=n[6],z=n[10],k=n[14],et=n[3],W=n[7],X=n[11],$=n[15];return r[0]=a*w+o*A+l*C+c*et,r[4]=a*_+o*D+l*L+c*W,r[8]=a*M+o*U+l*z+c*X,r[12]=a*R+o*B+l*k+c*$,r[1]=h*w+u*A+f*C+p*et,r[5]=h*_+u*D+f*L+p*W,r[9]=h*M+u*U+f*z+p*X,r[13]=h*R+u*B+f*k+p*$,r[2]=d*w+x*A+g*C+m*et,r[6]=d*_+x*D+g*L+m*W,r[10]=d*M+x*U+g*z+m*X,r[14]=d*R+x*B+g*k+m*$,r[3]=v*w+y*A+b*C+S*et,r[7]=v*_+y*D+b*L+S*W,r[11]=v*M+y*U+b*z+S*X,r[15]=v*R+y*B+b*k+S*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],v=l*p-c*f,y=o*p-c*u,b=o*f-l*u,S=a*p-c*h,w=a*f-l*h,_=a*u-o*h;return e*(x*v-g*y+m*b)-i*(d*v-g*S+m*w)+n*(d*y-x*S+m*_)-r*(d*b-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,y=e*l-n*a,b=e*c-r*a,S=i*l-n*o,w=i*c-r*o,_=n*c-r*l,M=h*x-u*d,R=h*g-f*d,A=h*m-p*d,D=u*g-f*x,U=u*m-p*x,B=f*m-p*g,C=v*B-y*U+b*D+S*A-w*R+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(o*B-l*U+c*D)*L,t[1]=(n*U-i*B-r*D)*L,t[2]=(x*_-g*w+m*S)*L,t[3]=(f*w-u*_-p*S)*L,t[4]=(l*A-a*B-c*R)*L,t[5]=(e*B-n*A+r*R)*L,t[6]=(g*b-d*_-m*y)*L,t[7]=(h*_-f*b+p*y)*L,t[8]=(a*U-o*A+c*M)*L,t[9]=(i*A-e*U-r*M)*L,t[10]=(d*w-x*b+m*v)*L,t[11]=(u*b-h*w-p*v)*L,t[12]=(o*R-a*D-l*M)*L,t[13]=(e*D-i*R+n*M)*L,t[14]=(x*y-d*S-g*v)*L,t[15]=(h*S-u*y+f*v)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,x=a*h,g=a*u,m=o*u,v=l*c,y=l*h,b=l*u,S=i.x,w=i.y,_=i.z;return n[0]=(1-(x+m))*S,n[1]=(p+b)*S,n[2]=(d-y)*S,n[3]=0,n[4]=(p-b)*w,n[5]=(1-(f+m))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(d+y)*_,n[9]=(g-v)*_,n[10]=(1-(f+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=os.set(n[0],n[1],n[2]).length(),o=os.set(n[4],n[5],n[6]).length(),l=os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=xi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),p=(i+n)/(i-n),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===xi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=xi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),p=-(i+n)/(i-n),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===xi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},os=new P,vi=new Dt,pf=new P(0,0,0),mf=new P(1,1,1),un=new P,da=new P,li=new P,Mh=new Dt,Sh=new ve,ri=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gf=0,wh=new P,ls=new ve,qi=new Dt,fa=new P,$s=new P,xf=new P,bf=new ve,Eh=new P(1,0,0),Th=new P(0,1,0),Ah=new P(0,0,1),Rh={type:"added"},vf={type:"removed"},cs={type:"childadded",child:null},Ol={type:"childremoved",child:null},Ce=class s extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new ri,i=new ve,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ht}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt($s,fa,this.up):qi.lookAt(fa,$s,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),ls.setFromRotationMatrix(qi),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),cs.child=t,this.dispatchEvent(cs),cs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},pa={h:0,s:0,l:0};function kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=lf(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=kl(a,r,t+1/3),this.g=kl(a,r,t),this.b=kl(a,r,t-1/3)}return se.colorSpaceToWorking(this,n),this}setStyle(t,e=Me){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let i=zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return se.workingToColorSpace(Ye.copy(this),t),Math.round($t(Ye.r*255,0,255))*65536+Math.round($t(Ye.g*255,0,255))*256+Math.round($t(Ye.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,n=Ye.g,r=Ye.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Me){se.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,n=Ye.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(pa);let i=Dl(dn.h,pa.h,e),n=Dl(dn.s,pa.s,e),r=Dl(dn.l,pa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Ct;Ct.NAMES=zu;var Hn=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new P,Xi=new P,Bl=new P,Ki=new P,hs=new P,us=new P,Ch=new P,zl=new P,Hl=new P,Gl=new P,Vl=new oe,Wl=new oe,ql=new oe,xn=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),_i.subVectors(t,e),n.cross(_i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){_i.subVectors(n,e),Xi.subVectors(i,e),Bl.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Xi),l=_i.dot(Bl),c=Xi.dot(Xi),h=Xi.dot(Bl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Vl.setScalar(0),Wl.setScalar(0),ql.setScalar(0),Vl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(t,e,i,n){return _i.subVectors(i,e),Xi.subVectors(t,e),_i.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),_i.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;hs.subVectors(n,i),us.subVectors(r,i),zl.subVectors(t,i);let l=hs.dot(zl),c=us.dot(zl);if(l<=0&&c<=0)return e.copy(i);Hl.subVectors(t,n);let h=hs.dot(Hl),u=us.dot(Hl);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(hs,a);Gl.subVectors(t,r);let p=hs.dot(Gl),d=us.dot(Gl);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(us,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return Ch.subVectors(r,n),o=(u-h)/(u-h+(p-d)),e.copy(n).addScaledVector(Ch,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),ga.subVectors(this.max,Qs),ds.subVectors(t.a,Qs),fs.subVectors(t.b,Qs),ps.subVectors(t.c,Qs),fn.subVectors(fs,ds),pn.subVectors(ps,fs),Nn.subVectors(ds,ps);let e=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-Nn.z,Nn.y,fn.z,0,-fn.x,pn.z,0,-pn.x,Nn.z,0,-Nn.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-Nn.y,Nn.x,0];return!Xl(e,ds,fs,ps,ga)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,ds,fs,ps,ga))?!1:(xa.crossVectors(fn,pn),e=[xa.x,xa.y,xa.z],Xl(e,ds,fs,ps,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new P,new P,new P,new P,new P,new P,new P,new P],yi=new P,ma=new Ei,ds=new P,fs=new P,ps=new P,fn=new P,pn=new P,Nn=new P,Qs=new P,ga=new P,xa=new P,Un=new P;function Xl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);let o=n.x*Math.abs(Un.x)+n.y*Math.abs(Un.y)+n.z*Math.abs(Un.z),l=t.dot(Un),c=e.dot(Un),h=i.dot(Un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new P,ba=new it,yf=0,ae=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}};var gr=class extends ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mf=new Ei,tr=new P,Kl=new P,Fi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(tr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Kl)),this.expandByPoint(tr.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sf=0,gi=new Dt,jl=new Ce,ms=new P,ci=new Ei,er=new Ei,Ve=new P,ge=class s extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(ci.min,er.min),ci.expandByPoint(Ve),Ve.addVectors(ci.max,er.max),ci.expandByPoint(Ve)):(ci.expandByPoint(er.min),ci.expandByPoint(er.max))}ci.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),Ve.add(ms)),n=Math.max(n,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,f=new P,p=new it,d=new it,x=new it,g=new P,m=new P;function v(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let U=1/(d.x*x.y-x.x*d.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(U),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(U),o[R].add(g),o[A].add(g),o[D].add(g),l[R].add(m),l[A].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){let D=y[R],U=D.start,B=D.count;for(let C=U,L=U+B;C<L;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new P,S=new P,w=new P,_=new P;function M(R){w.fromBufferAttribute(n,R),_.copy(w);let A=o[R];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(_,A);let U=S.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new ae(f,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new P,wf=new P,Ef=new Ht,Mi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Yl.subVectors(i,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Yl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ef.getNormalMatrix(t),n=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tf=0,Ti=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=An(),this.name="",this.type="Material",this.blending=En,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=Hs,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new P,Jl=new P,va=new P,_a=new P,br=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Jl.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=_a.dot(this.direction),l=-_a.dot(va),c=_a.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Jl).addScaledVector(va,f),p}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let i=Yi.dot(this.direction),n=Yi.dot(Yi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),_,M,R,A,D,U,B,C,L,z,k,et;if(b>=S&&b>=w?(R=l,U=u,L=d,et=m,l>=0?(_=c,M=h,A=f,D=p,B=x,C=g,z=v,k=y):(_=h,M=c,A=p,D=f,B=g,C=x,z=y,k=v)):S>=w?(R=c,U=f,L=x,et=v,c>=0?(_=h,M=l,A=p,D=u,B=g,C=d,z=y,k=m):(_=l,M=h,A=u,D=p,B=d,C=g,z=m,k=y)):(R=h,U=p,L=g,et=y,h>=0?(_=l,M=c,A=u,D=f,B=d,C=x,z=m,k=v):(_=c,M=l,A=f,D=u,B=x,C=d,z=v,k=m)),R===0)return null;let W=_/R,X=M/R,$=1/R,bt=A-W*U,Lt=D-X*U,j=B-W*L,ft=C-X*L,St=z-W*et,Nt=k-X*et,vt=St*ft-Nt*j,Ot=bt*Nt-Lt*St,_e=j*Lt-ft*bt;if(n){if(vt<0||Ot<0||_e<0)return null}else if((vt<0||Ot<0||_e<0)&&(vt>0||Ot>0||_e>0))return null;let zt=vt+Ot+_e;if(zt===0)return null;let Yt=$*(vt*U+Ot*L+_e*et);return(zt>0?Yt<0:Yt>0)?null:this.at(Yt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ph=new Dt,Fn=new br,ya=new Fi,Ih=new P,Ma=new P,Sa=new P,wa=new P,Zl=new P,Ea=new P,Dh=new P,Ta=new P,Pt=class extends Ce{constructor(t=new ge,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Zl.fromBufferAttribute(u,t),a?Ea.addScaledVector(Zl,h):Ea.addScaledVector(Zl.sub(e),h))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),Fn.copy(t.ray).recast(t.near),!(ya.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(ya,Ih)===null||Fn.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ph.copy(r).invert(),Fn.copy(t.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&Fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let w=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);n=Aa(this,m,t,i,c,h,u,w,_,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);n=Aa(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let w=b,_=b+1,M=b+2;n=Aa(this,m,t,i,c,h,u,w,_,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=g,y=g+1,b=g+2;n=Aa(this,a,t,i,c,h,u,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Af(s,t,e,i,n,r,a,o){let l;if(t.side===Ee?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===wn,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:s}}function Aa(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Ma),s.getVertexPosition(l,Sa),s.getVertexPosition(c,wa);let h=Af(s,t,e,i,Ma,Sa,wa,Dh);if(h){let u=new P;xn.getBarycoord(Dh,Ma,Sa,wa,u),n&&(h.uv=xn.getInterpolatedAttribute(n,o,l,c,u,new it)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,u,new it)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};xn.getNormal(Ma,Sa,wa,f.normal),h.face=f,h.barycoord=u}return h}var ir=new oe,Lh=new oe,Nh=new oe,Rf=new oe,Uh=new Dt,Ra=new P,$l=new Fi,Fh=new Dt,Ql=new br,$i=class extends Pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sc,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(n),t.ray.intersectsSphere($l)!==!1&&(Fh.copy(n).invert(),Ql.copy(t.ray).applyMatrix4(Fh),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Su?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Lh.fromBufferAttribute(n.attributes.skinIndex,t),Nh.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(ir.copy(e),e.set(0,0,0,0)):(ir.set(e.x,e.y,e.z,1),e.set(0,0,0)),ir.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Nh.getComponent(r);if(a!==0){let o=Lh.getComponent(r);Uh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Rf.copy(ir).applyMatrix4(Uh),a)}}return e.isVector4&&(e.w=ir.w),e.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends Ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=We,h=We,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oh=new Dt,Cf=new Dt,Cs=class s{constructor(t=[],e=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Dt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Cf;Oh.multiplyMatrices(o,e[r]),Oh.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Oi(e,t,t,oi,di);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new Rs),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},bn=class extends ae{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Dt,kh=new Dt,Ca=[],Bh=new Ei,Pf=new Dt,nr=new Pt,sr=new Fi,Gn=class extends Pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Pf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Bh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),sr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,gs),kh.multiplyMatrices(i,gs),nr.matrixWorld=kh,nr.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(n*this.count),n,this.count,Mo,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},On=new Fi,If=new it(.5,.5),Pa=new P,vn=class{constructor(t=new Mi,e=new Mi,i=new Mi,n=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],b=r[14],S=r[15];if(n[0].setComponents(c-a,p-h,m-d,S-v).normalize(),n[1].setComponents(c+a,p+h,m+d,S+v).normalize(),n[2].setComponents(c+o,p+u,m+x,S+y).normalize(),n[3].setComponents(c-o,p-u,m-x,S-y).normalize(),i)n[4].setComponents(l,f,g,b).normalize(),n[5].setComponents(c-l,p-f,m-g,S-b).normalize();else if(n[4].setComponents(c-l,p-f,m-g,S-b).normalize(),e===xi)n[5].setComponents(c+l,p+f,m+g,S+b).normalize();else if(e===Ss)n[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){On.center.set(0,0,0);let e=If.distanceTo(t.center);return On.radius=.7071067811865476+e,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Pa.x=n.normal.x>0?t.max.x:t.min.x,Pa.y=n.normal.y>0?t.max.y:t.min.y,Pa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new Dt,Ja=class s{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new vn),i[n].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new vn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var vr=class extends Ze{constructor(t=[],e=$n,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ai=class extends Ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Ze{constructor(t,e,i=Ii,n,r,a,o=We,l=We,c,h=Zi,u=1){if(h!==Zi&&h!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends Qi{constructor(t,e=Ii,i=$n,n,r,a=We,o=We,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class s extends ge{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,r,4),d("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function d(x,g,m,v,y,b,S,w,_,M,R){let A=b/_,D=S/M,U=b/2,B=S/2,C=w/2,L=_+1,z=M+1,k=0,et=0,W=new P;for(let X=0;X<z;X++){let $=X*D-B;for(let bt=0;bt<L;bt++){let Lt=bt*A-U;W[x]=Lt*v,W[g]=$*y,W[m]=C,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/_),u.push(1-X/M),k+=1}}for(let X=0;X<M;X++)for(let $=0;$<_;$++){let bt=f+$+L*X,Lt=f+$+L*(X+1),j=f+($+1)+L*(X+1),ft=f+($+1)+L*X;l.push(bt,Lt,ft),l.push(Lt,j,ft),et+=6}o.addGroup(p,et,R),p+=et,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yn=class s extends ge{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hi=class s extends ge{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function v(){let b=new P,S=new P,w=0,_=(e-t)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,D=A*(e-t)+t;for(let U=0;U<=n;U++){let B=U/n,C=B*l+o,L=Math.sin(C),z=Math.cos(C);S.x=D*L,S.y=-A*i+g,S.z=D*z,u.push(S.x,S.y,S.z),b.set(L,_,z).normalize(),f.push(b.x,b.y,b.z),p.push(B,1-A),R.push(d++)}x.push(R)}for(let M=0;M<n;M++)for(let R=0;R<r;R++){let A=x[R][M],D=x[R+1][M],U=x[R+1][M+1],B=x[R][M+1];(t>0||R!==0)&&(h.push(A,D,B),w+=3),(e>0||R!==r-1)&&(h.push(D,U,B),w+=3)}c.addGroup(m,w,0),m+=w}function y(b){let S=d,w=new it,_=new P,M=0,R=b===!0?t:e,A=b===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,g*A,0),f.push(0,A,0),p.push(.5,.5),d++;let D=d;for(let U=0;U<=n;U++){let C=U/n*l+o,L=Math.cos(C),z=Math.sin(C);_.x=R*z,_.y=g*A,_.z=R*L,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=L*.5+.5,w.y=z*.5*A+.5,p.push(w.x,w.y),d++}for(let U=0;U<n;U++){let B=S+U,C=D+U;b===!0?h.push(C,C+1,B):h.push(C+1,C,B),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mr=class s extends hi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class s extends ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new P,b=new P,S=new P;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],b),p(e[w+2],S),l(y,b,S,v)}function l(v,y,b,S){let w=S+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let R=v.clone().lerp(b,M/w),A=y.clone().lerp(b,M/w),D=w-M;for(let U=0;U<=D;U++)U===0&&M===w?_[M][U]=R:_[M][U]=R.clone().lerp(A,U/D)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){let A=Math.floor(R/2);R%2===0?(f(_[M][A+1]),f(_[M+1][A]),f(_[M][A])):(f(_[M][A+1]),f(_[M+1][A+1]),f(_[M+1][A]))}}function c(v){let y=new P;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=g(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(b,1-S)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],S=a[v+4],w=Math.max(y,b,S),_=Math.min(y,b,S);w>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function d(){let v=new P,y=new P,b=new P,S=new P,w=new it,_=new it,M=new it;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),S.copy(v).add(y).add(b).divideScalar(3);let D=g(S);x(w,A+0,v,D),x(_,A+2,y,D),x(M,A+4,b,D)}}function x(v,y,b,S){S<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,p=(a-h)/f;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new it:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,n=[],r=[],a=[],o=new P,l=new Dt;for(let p=0;p<=t;p++){let d=p/t;n[p]=this.getTangentAt(d,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos($t(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos($t(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(n[d],p*d)),a[d].crossVectors(n[d],r[d])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends ui{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$a=class extends Ps{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,n(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Hh=new P,Gh=new P,tc=new Oc,ec=new Oc,ic=new Oc,Vn=class extends ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Gh.subVectors(n[0],n[1]).add(n[0]),c=Gh);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Hh.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),tc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,g),ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,g),ic.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(tc.calc(l),ec.calc(l),ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Df(s,t){let e=1-s;return e*e*t}function Lf(s,t){return 2*(1-s)*s*t}function Nf(s,t){return s*s*t}function lr(s,t,e,i){return Df(s,t)+Lf(s,e)+Nf(s,i)}function Uf(s,t){let e=1-s;return e*e*e*t}function Ff(s,t){let e=1-s;return 3*e*e*s*t}function Of(s,t){return 3*(1-s)*s*s*t}function kf(s,t){return s*s*s*t}function cr(s,t,e,i,n){return Uf(s,t)+Ff(s,e)+Of(s,i)+kf(s,n)}var Sr=class extends ui{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cr(t,n.x,r.x,a.x,o.x),cr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends ui{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cr(t,n.x,r.x,a.x,o.x),cr(t,n.y,r.y,a.y,o.y),cr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends ui{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends ui{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends ui{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(lr(t,n.x,r.x,a.x),lr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends ui{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(lr(t,n.x,r.x,a.x),lr(t,n.y,r.y,a.y),lr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Vh(o,l.x,c.x,h.x,u.x),Vh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new it().fromArray(n))}return this}},eo=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Vn,CubicBezierCurve:Sr,CubicBezierCurve3:Qa,EllipseCurve:Ps,LineCurve:wr,LineCurve3:to,QuadraticBezierCurve:Er,QuadraticBezierCurve3:Tr,SplineCurve:Ar}),io=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new eo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Rr=class extends io{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Er(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Sr(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ar(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ps(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Is=class extends Rr{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Rr().fromJSON(n))}return this}};function Bf(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Hu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Wf(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<n;f+=e){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Cr(r,a,e,o,l,c,0),a}function Hu(s,t,e,i,n){let r;if(n===ep(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Wh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Wh(a/i|0,s[a],s[a+1],r);return r&&Ds(r,r.next)&&(Ir(r),r=r.next),r}function Wn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ds(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Yf(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Hf(s,i,n,r):zf(s)){t.push(l.i,s.i,c.i),Ir(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Gf(Wn(s),t),Cr(s,t,e,i,n,r,2)):a===2&&Vf(s,t,e,i,n,r):Cr(Wn(s),t,e,i,n,r,1);break}}}function zf(s){let t=s.prev,e=s,i=s.next;if(Se(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),f=Math.max(n,r,a),p=Math.max(o,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&rr(n,o,r,l,a,c,d.x,d.y)&&Se(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Hf(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Se(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=ac(p,d,t,e,i),v=ac(x,g,t,e,i),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&rr(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==n&&b!==a&&rr(o,h,l,u,c,f,b.x,b.y)&&Se(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=g&&y!==n&&y!==a&&rr(o,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=g&&b!==n&&b!==a&&rr(o,h,l,u,c,f,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gf(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ds(i,n)&&Vu(i,e,e.next,n)&&Pr(i,n)&&Pr(n,i)&&(t.push(i.i,e.i,n.i),Ir(e),Ir(e.next),e=s=n),e=e.next}while(e!==s);return Wn(e)}function Vf(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$f(a,o)){let l=Wu(a,o);a=Wn(a,a.next),l=Wn(l,l.next),Cr(a,t,e,i,n,r,0),Cr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Wf(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Hu(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Zf(c))}n.sort(qf);for(let r=0;r<n.length;r++)e=Xf(n[r],e);return e}function qf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Xf(s,t){let e=Kf(s,t);if(!e)return t;let i=Wu(e,s);return Wn(i,i.next),Wn(e,e.next)}function Kf(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Ds(s,e))return e;do{if(Ds(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gu(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Pr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&jf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function jf(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Yf(s,t,e,i){let n=s;do n.z===0&&(n.z=ac(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Jf(n)}function Jf(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function ac(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gu(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function rr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Gu(s,t,e,i,n,r,a,o)}function $f(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Qf(s,t)&&(Pr(s,t)&&Pr(t,s)&&tp(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Ds(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ds(s,t){return s.x===t.x&&s.y===t.y}function Vu(s,t,e,i){let n=Da(Se(s,t,e)),r=Da(Se(s,t,i)),a=Da(Se(e,i,s)),o=Da(Se(e,i,t));return!!(n!==r&&a!==o||n===0&&Ia(s,e,t)||r===0&&Ia(s,i,t)||a===0&&Ia(e,s,i)||o===0&&Ia(e,t,i))}function Ia(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Da(s){return s>0?1:s<0?-1:0}function Qf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function tp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Wu(s,t){let e=oc(s.i,s.x,s.y),i=oc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wh(s,t,e,i){let n=oc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var lc=class{static triangulate(t,e,i=2){return Bf(t,e,i)}},zn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];qh(t),Xh(i,t);let a=t.length;e.forEach(qh);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Xh(i,e[l]);let o=lc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Dr=class s extends ge{constructor(t=new Is([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(n,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ip,y,b=!1,S,w,_,M;if(m){y=m.getSpacedPoints(h),b=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,tt),w=new P,_=new P,M=new P}f||(g=0,p=0,d=0,x=0);let R=o.extractPoints(c),A=R.shape,D=R.holes;if(!zn.isClockWise(A)){A=A.reverse();for(let tt=0,ct=D.length;tt<ct;tt++){let at=D[tt];zn.isClockWise(at)&&(D[tt]=at.reverse())}}function B(tt){let at=10000000000000001e-36,wt=tt[0];for(let xt=1;xt<=tt.length;xt++){let qt=xt%tt.length,It=tt[qt],te=It.x-wt.x,ee=It.y-wt.y,ce=te*te+ee*ee,O=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(wt.x),Math.abs(wt.y)),Pe=at*O*O;if(ce<=Pe){tt.splice(qt,1),xt--;continue}wt=It}}B(A),D.forEach(B);let C=D.length,L=A;for(let tt=0;tt<C;tt++){let ct=D[tt];A=A.concat(ct)}function z(tt,ct,at){return ct||Gt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ct,at)}let k=A.length;function et(tt,ct,at){let wt,xt,qt,It=tt.x-ct.x,te=tt.y-ct.y,ee=at.x-tt.x,ce=at.y-tt.y,O=It*It+te*te,Pe=It*ce-te*ee;if(Math.abs(Pe)>Number.EPSILON){let Zt=Math.sqrt(O),pe=Math.sqrt(ee*ee+ce*ce),pt=ct.x-te/Zt,Ae=ct.y+It/Zt,kt=at.x-ce/pe,Vt=at.y+ee/pe,I=((kt-pt)*ce-(Vt-Ae)*ee)/(It*ce-te*ee);wt=pt+It*I-tt.x,xt=Ae+te*I-tt.y;let E=wt*wt+xt*xt;if(E<=2)return new it(wt,xt);qt=Math.sqrt(E/2)}else{let Zt=!1;It>Number.EPSILON?ee>Number.EPSILON&&(Zt=!0):It<-Number.EPSILON?ee<-Number.EPSILON&&(Zt=!0):Math.sign(te)===Math.sign(ce)&&(Zt=!0),Zt?(wt=-te,xt=It,qt=Math.sqrt(O)):(wt=It,xt=te,qt=Math.sqrt(O/2))}return new it(wt/qt,xt/qt)}let W=[];for(let tt=0,ct=L.length,at=ct-1,wt=tt+1;tt<ct;tt++,at++,wt++)at===ct&&(at=0),wt===ct&&(wt=0),W[tt]=et(L[tt],L[at],L[wt]);let X=[],$,bt=W.concat();for(let tt=0,ct=C;tt<ct;tt++){let at=D[tt];$=[];for(let wt=0,xt=at.length,qt=xt-1,It=wt+1;wt<xt;wt++,qt++,It++)qt===xt&&(qt=0),It===xt&&(It=0),$[wt]=et(at[wt],at[qt],at[It]);X.push($),bt=bt.concat($)}let Lt;if(g===0)Lt=zn.triangulateShape(L,D);else{let tt=[],ct=[];for(let at=0;at<g;at++){let wt=at/g,xt=p*Math.cos(wt*Math.PI/2),qt=d*Math.sin(wt*Math.PI/2)+x;for(let It=0,te=L.length;It<te;It++){let ee=z(L[It],W[It],qt);Ot(ee.x,ee.y,-xt),wt===0&&tt.push(ee)}for(let It=0,te=C;It<te;It++){let ee=D[It];$=X[It];let ce=[];for(let O=0,Pe=ee.length;O<Pe;O++){let Zt=z(ee[O],$[O],qt);Ot(Zt.x,Zt.y,-xt),wt===0&&ce.push(Zt)}wt===0&&ct.push(ce)}}Lt=zn.triangulateShape(tt,ct)}let j=Lt.length,ft=d+x;for(let tt=0;tt<k;tt++){let ct=f?z(A[tt],bt[tt],ft):A[tt];b?(_.copy(S.normals[0]).multiplyScalar(ct.x),w.copy(S.binormals[0]).multiplyScalar(ct.y),M.copy(y[0]).add(_).add(w),Ot(M.x,M.y,M.z)):Ot(ct.x,ct.y,0)}for(let tt=1;tt<=h;tt++)for(let ct=0;ct<k;ct++){let at=f?z(A[ct],bt[ct],ft):A[ct];b?(_.copy(S.normals[tt]).multiplyScalar(at.x),w.copy(S.binormals[tt]).multiplyScalar(at.y),M.copy(y[tt]).add(_).add(w),Ot(M.x,M.y,M.z)):Ot(at.x,at.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){let ct=tt/g,at=p*Math.cos(ct*Math.PI/2),wt=d*Math.sin(ct*Math.PI/2)+x;for(let xt=0,qt=L.length;xt<qt;xt++){let It=z(L[xt],W[xt],wt);Ot(It.x,It.y,u+at)}for(let xt=0,qt=D.length;xt<qt;xt++){let It=D[xt];$=X[xt];for(let te=0,ee=It.length;te<ee;te++){let ce=z(It[te],$[te],wt);b?Ot(ce.x,ce.y+y[h-1].y,y[h-1].x+at):Ot(ce.x,ce.y,u+at)}}}St(),Nt();function St(){let tt=n.length/3;if(f){let ct=0,at=k*ct;for(let wt=0;wt<j;wt++){let xt=Lt[wt];_e(xt[2]+at,xt[1]+at,xt[0]+at)}ct=h+g*2,at=k*ct;for(let wt=0;wt<j;wt++){let xt=Lt[wt];_e(xt[0]+at,xt[1]+at,xt[2]+at)}}else{for(let ct=0;ct<j;ct++){let at=Lt[ct];_e(at[2],at[1],at[0])}for(let ct=0;ct<j;ct++){let at=Lt[ct];_e(at[0]+k*h,at[1]+k*h,at[2]+k*h)}}i.addGroup(tt,n.length/3-tt,0)}function Nt(){let tt=n.length/3,ct=0;vt(L,ct),ct+=L.length;for(let at=0,wt=D.length;at<wt;at++){let xt=D[at];vt(xt,ct),ct+=xt.length}i.addGroup(tt,n.length/3-tt,1)}function vt(tt,ct){let at=tt.length;for(;--at>=0;){let wt=at,xt=at-1;xt<0&&(xt=tt.length-1);for(let qt=0,It=h+g*2;qt<It;qt++){let te=k*qt,ee=k*(qt+1),ce=ct+wt+te,O=ct+xt+te,Pe=ct+xt+ee,Zt=ct+wt+ee;zt(ce,O,Pe,Zt)}}}function Ot(tt,ct,at){l.push(tt),l.push(ct),l.push(at)}function _e(tt,ct,at){Yt(tt),Yt(ct),Yt(at);let wt=n.length/3,xt=v.generateTopUV(i,n,wt-3,wt-2,wt-1);Qt(xt[0]),Qt(xt[1]),Qt(xt[2])}function zt(tt,ct,at,wt){Yt(tt),Yt(ct),Yt(wt),Yt(ct),Yt(at),Yt(wt);let xt=n.length/3,qt=v.generateSideWallUV(i,n,xt-6,xt-3,xt-2,xt-1);Qt(qt[0]),Qt(qt[1]),Qt(qt[3]),Qt(qt[1]),Qt(qt[2]),Qt(qt[3])}function Yt(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function Qt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return np(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new eo[n.type]().fromJSON(n)),new s(i,t.options)}},ip={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],p=t[n*3+1],d=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(f,1-d),new it(x,1-m)]:[new it(o,1-l),new it(h,1-u),new it(p,1-d),new it(g,1-m)]}};function np(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class s extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Nr=class s extends ge{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=$t(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,f=new it,p=new P,d=new P,x=new P,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let y=i+v*h*n,b=Math.sin(y),S=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*S,a.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),o.push(f.x,f.y);let _=l[3*w+0]*b,M=l[3*w+1],R=l[3*w+0]*S;c.push(_,M,R)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,S=b,w=b+t.length,_=b+t.length+1,M=b+1;r.push(S,w,M),r.push(_,M,w)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Re=class s extends ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let y=0;y<c;y++){let b=y*u-r;d.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,b=v+c*(m+1),S=v+1+c*(m+1),w=v+1+c*m;p.push(y,b,w),p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ri=class s extends ge{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,b=a+y*o,S=t*Math.cos(b),w=Math.sqrt(t*t-S*S),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=n+R*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(R+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],b=h[m][v],S=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(y,b,w),(m!==i-1||l<Math.PI)&&p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class s extends ge{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,y=(n+1)*(x-1)+g,b=(n+1)*x+g;l.push(m,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ur=class s extends ge{constructor(t=new Tr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new it,h=new P,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){h=t.getPointAt(y/e,h);let b=a.normals[y],S=a.binormals[y];for(let w=0;w<=n;w++){let _=w/n*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*b.x+M*S.x,l.y=R*b.y+M*S.y,l.z=R*b.z+M*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){let S=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),_=(n+1)*y+b,M=(n+1)*(y-1)+b;d.push(S,w,M),d.push(w,_,M)}}function v(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)c.x=y/e,c.y=b/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fr=class extends Ti{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ct(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ts(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Kh(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Kh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ti(s){let t={};for(let e=0;e<s.length;e++){let i=ts(s[e]);for(let n in i)t[n]=i[n]}return t}function Kh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function sp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var qu={clone:ts,merge:ti},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(n.value);break;case"v2":this.uniforms[i].value=new it().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $e=class extends Ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Or=class extends Ti{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ct(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ki=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ws,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Kr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ns=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ar(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function op(s){function t(n,r){return s[n]-s[r]}let e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function jh(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)n[a++]=s[o+l]}return n}function lp(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}var Mn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends Mn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kn,endingEnd:kn}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bn:r=t,o=2*e-i;break;case ur:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bn:a=t,l=2*i-e;break;case ur:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(n-e),x=d*d,g=x*d,m=-f*g+2*f*x-f*d,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,y=(-1-p)*g+(1.5+p)*x+.5*d,b=p*g-p*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[c+S]+y*a[l+S]+b*a[u+S];return r}},kr=class extends Mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ao=class extends Mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},oo=class extends Mn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-e)/(n-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=p*f+d*2,v=u[m],y=u[m+1],b=t*f+d*2,S=h[b],w=h[b+1],_=hp(i,e,v,S,n);r[d]=Xu(_,x,y,w,g)}return r}};function Xu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function cp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function hp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Xu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=cp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gn(e,this.TimeBufferType),this.values=gn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gn(t.times,Array),values:gn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ar(t.settings)&&(i.settings={inTangents:gn(t.settings.inTangents,Array),outTangents:gn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break;case rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ar(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ar(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&of(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ar(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Jh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=qa;var tn=class extends ai{constructor(t,e,i){super(t,e,i)}};tn.prototype.ValueTypeName="bool";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=hr;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Br.prototype.ValueTypeName="color";var Us=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Us.prototype.ValueTypeName="number";var lo=class extends Mn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sn=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends ai{constructor(t,e,i){super(t,e,i)}};en.prototype.ValueTypeName="string";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=hr;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};qn.prototype.ValueTypeName="vector";var Xn=class{constructor(t="",e=-1,i=[],n=rl){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(dp(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(ai.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=op(l);l=jh(l,1,h),c=jh(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Us(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=n[u];f||(n[u]=f=[]),f.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,n=t.length;i!==n;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function up(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return qn;case"color":return Br;case"quaternion":return Sn;case"bool":case"boolean":return tn;case"string":return en}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function dp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=up(s.type);if(s.times===void 0){let i=[],n=[];lp(s.keys,i,n,"value"),s.times=i,s.values=n}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ar(s.settings)&&(e.settings={inTangents:gn(s.settings.inTangents,Float32Array),outTangents:gn(s.settings.outTangents,Float32Array)}),e}var Oa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Zh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Zh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var co=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new co,Fs=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,ho=class extends Fs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=xs.get(a);u===void 0&&(u=[],xs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=ws("img");function l(){h(),e&&e(this);let u=xs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),Oa.remove(`image:${t}`);let f=xs.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Kn=class extends Fs{constructor(t){super(t)}load(t,e,i,n){let r=new Ze,a=new ho(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Os=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zr=class extends Os{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nc=new Dt,$h=new P,Qh=new P,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vn,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},La=new P,Na=new ve,Ni=new P,Gr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Na,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(La,Na,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mn=new P,tu=new it,eu=new it,Je=class extends Gr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mn.x,mn.y).multiplyScalar(-t/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mn.x,mn.y).multiplyScalar(-t/mn.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cc=class extends Hr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Os{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jn=class extends Gr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hc=class extends Hr{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,vs=1,Bs=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Je(bs,vs,t,e);n.layers=this.layers,this.add(n);let r=new Je(bs,vs,t,e);r.layers=this.layers,this.add(r);let a=new Je(bs,vs,t,e);a.layers=this.layers,this.add(a);let o=new Je(bs,vs,t,e);o.layers=this.layers,this.add(o);let l=new Je(bs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Je(bs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},uo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fo=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,r,a;switch(e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){ve.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;ve.multiplyQuaternionsFlat(t,a,t,e,t,i),ve.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},Bc="\\[\\]\\.:\\/",fp=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",pp="[^"+Bc.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",zc),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),vp=new RegExp("^"+mp+gp+xp+bp+"$"),_p=["material","materials","bones","map"],uc=class{constructor(t,e,i){let n=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);_p.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=uc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var po=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:kn,endingEnd:kn};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=nl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Eu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case rl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===sl;if(t===0)return r===-1?n:a&&(r&1)===1?e-n:n;if(i===il){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings;i?(n.endingStart=Bn,n.endingEnd=Bn):(t?n.endingStart=this.zeroSlopeAtStart?Bn:kn:n.endingStart=ur,e?n.endingEnd=this.zeroSlopeAtEnd?Bn:kn:n.endingEnd=ur)}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},yp=new Float32Array(1),qr=class extends wi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=n[u],p=f.name,d=h[p];if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;d=new fo(be.create(i,p,x),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip[n];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n[e];a===void 0&&(a={},n[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new kr(new Float32Array(2),new Float32Array(2),1,yp),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?Xn.findByName(n,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=rl),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new po(this,a,e,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?Xn.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let n=this._bindingsByRootAndName,r=n[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Hc(s,t,e,i){let n=Mp(i);switch(e){case Cc:return s*t;case Mo:return s*t/n.components*n.byteLength;case So:return s*t/n.components*n.byteLength;case Tn:return s*t*2/n.components*n.byteLength;case wo:return s*t*2/n.components*n.byteLength;case Pc:return s*t*3/n.components*n.byteLength;case oi:return s*t*4/n.components*n.byteLength;case Eo:return s*t*4/n.components*n.byteLength;case Yr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(s,16)*Math.max(t,8)/4;case To:case Ro:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Io:case Lo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case Qr:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Zo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ta:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(s){switch(s){case Qe:case Ec:return{byteLength:1,components:1};case Vs:case Tc:case fi:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case Ii:case vo:case di:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function md(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],x=u[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,ng=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ip,alphahash_pars_fragment:Dp,alphamap_fragment:Lp,alphamap_pars_fragment:Np,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:kp,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Yp,color_fragment:Jp,color_pars_fragment:Zp,color_pars_vertex:$p,color_vertex:Qp,common:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:im,displacementmap_vertex:nm,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Mm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:bm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:_m,lights_pars_begin:ym,lights_toon_fragment:Sm,lights_toon_pars_fragment:wm,lights_phong_fragment:Em,lights_phong_pars_fragment:Tm,lights_physical_fragment:Am,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Pm,lights_fragment_end:Im,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:km,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:qm,morphtarget_pars_vertex:Xm,morphtarget_vertex:Km,normal_fragment_begin:jm,normal_fragment_maps:Ym,normal_pars_fragment:Jm,normal_pars_vertex:Zm,normal_vertex:$m,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:n0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:f0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:b0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:w0,transmission_pars_fragment:E0,uv_pars_fragment:T0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:P0,background_frag:I0,backgroundCube_vert:D0,backgroundCube_frag:L0,cube_vert:N0,cube_frag:U0,depth_vert:F0,depth_frag:O0,distance_vert:k0,distance_frag:B0,equirect_vert:z0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:V0,meshbasic_vert:W0,meshbasic_frag:q0,meshlambert_vert:X0,meshlambert_frag:K0,meshmatcap_vert:j0,meshmatcap_frag:Y0,meshnormal_vert:J0,meshnormal_frag:Z0,meshphong_vert:$0,meshphong_frag:Q0,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ig,meshtoon_frag:ng,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},yt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Hi={basic:{uniforms:ti([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ti([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ti([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ti([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ti([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ti([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ti([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ti([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ti([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ti([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ti([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:ti([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:ti([yt.lights,yt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hi.physical={uniforms:ti([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var al={r:0,b:0,g:0},hg=new Dt,gd=new Ht;gd.set(-1,0,0,0,1,0,0,0,1);function ug(s,t,e,i,n,r){let a=new Ct(0),o=n===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=t.get(y,b)}return y}function d(v){let y=!1,b=p(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,y){let b=p(y);b&&b.isCubeTexture?(c===void 0&&(c=new Pt(new _n(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:ts(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=se.getTransfer(b.colorSpace)!==ue,(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Pt(new Re(2,2),new we({name:"BackgroundMaterial",uniforms:ts(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=se.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(al,kc(s)),e.buffers.color.setClear(al.r,al.g,al.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:d,addToRenderList:x,dispose:m}}function dg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(D,U,B,C,L){let z=!1,k=u(D,C,B,U);r!==k&&(r=k,c(r.object)),z=p(D,C,B,L),z&&d(D,C,B,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(D,U,B,C),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,U,B,C){let L=C.wireframe===!0,z=i[U.id];z===void 0&&(z={},i[U.id]=z);let k=D.isInstancedMesh===!0?D.id:0,et=z[k];et===void 0&&(et={},z[k]=et);let W=et[B.id];W===void 0&&(W={},et[B.id]=W);let X=W[L];return X===void 0&&(X=f(l()),W[L]=X),X}function f(D){let U=[],B=[],C=[];for(let L=0;L<e;L++)U[L]=0,B[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:C,object:D,attributes:{},index:null}}function p(D,U,B,C){let L=r.attributes,z=U.attributes,k=0,et=B.getAttributes();for(let W in et)if(et[W].location>=0){let $=L[W],bt=z[W];if(bt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),$===void 0||$.attribute!==bt||bt&&$.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function d(D,U,B,C){let L={},z=U.attributes,k=0,et=B.getAttributes();for(let W in et)if(et[W].location>=0){let $=z[W];$===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let bt={};bt.attribute=$,$&&$.data&&(bt.data=$.data),L[W]=bt,k++}r.attributes=L,r.attributesNum=k,r.index=C}function x(){let D=r.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function g(D){m(D,0)}function m(D,U){let B=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;B[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),L[D]!==U&&(s.vertexAttribDivisor(D,U),L[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let B=0,C=U.length;B<C;B++)U[B]!==D[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function y(D,U,B,C,L,z,k){k===!0?s.vertexAttribIPointer(D,U,B,L,z):s.vertexAttribPointer(D,U,B,C,L,z)}function b(D,U,B,C){x();let L=C.attributes,z=B.getAttributes(),k=U.defaultAttributeValues;for(let et in z){let W=z[et];if(W.location>=0){let X=L[et];if(X===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let $=X.normalized,bt=X.itemSize,Lt=t.get(X);if(Lt===void 0)continue;let j=Lt.buffer,ft=Lt.type,St=Lt.bytesPerElement,Nt=ft===s.INT||ft===s.UNSIGNED_INT||X.gpuType===vo;if(X.isInterleavedBufferAttribute){let vt=X.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,_e=X.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt,vt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let zt=0;zt<W.locationSize;zt++)g(W.location+zt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let zt=0;zt<W.locationSize;zt++)y(W.location+zt,bt/W.locationSize,ft,$,Ot*St,(_e+bt/W.locationSize*zt)*St,Nt)}else{if(X.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt,X.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let vt=0;vt<W.locationSize;vt++)y(W.location+vt,bt/W.locationSize,ft,$,bt*St,bt/W.locationSize*vt*St,Nt)}}else if(k!==void 0){let $=k[et];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(W.location,$);break;case 3:s.vertexAttrib3fv(W.location,$);break;case 4:s.vertexAttrib4fv(W.location,$);break;default:s.vertexAttrib1fv(W.location,$)}}}}v()}function S(){R();for(let D in i){let U=i[D];for(let B in U){let C=U[B];for(let L in C){let z=C[L];for(let k in z)h(z[k].object),delete z[k];delete C[L]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let B in U){let C=U[B];for(let L in C){let z=C[L];for(let k in z)h(z[k].object),delete z[k];delete C[L]}}delete i[D.id]}function _(D){for(let U in i){let B=i[U];for(let C in B){let L=B[C];if(L[D.id]===void 0)continue;let z=L[D.id];for(let k in z)h(z[k].object),delete z[k];delete L[D.id]}}}function M(D){for(let U in i){let B=i[U],C=D.isInstancedMesh===!0?D.id:0,L=B[C];if(L!==void 0){for(let z in L){let k=L[z];for(let et in k)h(k[et].object),delete k[et];delete L[z]}delete B[C],Object.keys(B).length===0&&delete i[U]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function fg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==oi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qe&&_!==di&&!M&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:w}}function mg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Mi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||d===null||d.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,y=v*4,b=m.clippingState||null;l.value=b,b=h(d,f,y,p);for(let S=0;S!==y;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var sa=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _n(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ee,blending:Jn});r.uniforms.tEquirect.value=e;let a=new Pt(n,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Le),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ju=256,gg=3,xg=20,xd=256,bd=16,bg=3,vg=new P,_g=new Ct,ll=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Pt(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=vg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_g));let g=new Bs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,Bu(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===Gs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yu(t,!1,!1),i=Math.log2(t)-gg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$n||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ju()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Mg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-bg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Yu(s,t,e){return new sa(s,{minFilter:Pi,generateMipmaps:t,type:fi,colorSpace:dr,depthBuffer:e})}function ra(s,t,e){return new we({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ee,blending:Jn,depthTest:!1,depthWrite:!1})}function yg(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function Mg(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function Sg(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`)}function Ju(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===go||p===xo)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new sa(d.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===go||p===xo,x=p===$n||p===Gs;if(d||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ll(s)),g=d?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ll(s)),g=d?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===go?f.mapping=$n:p===xo&&(f.mapping=Gs),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Eg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&or("WebGLRenderer: "+i+" extension not supported."),n}}}function Tg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?xr:gr,b=new y(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let _=x.array;m=x.version;for(let M=0,R=0;M<v;M+=3){let A=_[M+0],D=_[M+1],U=_[M+2];S[R++]=A,S[R++]=D,S[R++]=D,S[R++]=U,S[R++]=U,S[R++]=A}}else{m=g.version;for(let _=0,M=0;_<v;_+=3){let R=_+0,A=_+1,D=_+2;S[M++]=R,S[M++]=A,S[M++]=A,S[M++]=D,S[M++]=D,S[M++]=R}}b.version=m;let w=r.get(d);w&&t.remove(w),r.set(d,b)}function f(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in n){let x=n[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Ag(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,u*a,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Cg(s,t,e){let i=new WeakMap,n=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*S*4*u),_=new pr(w,b,S,u);_.type=di,_.needsUpdate=!0;let M=y*4;for(let A=0;A<u;A++){let D=g[A],U=m[A],B=v[A],C=b*S*4*A;for(let L=0;L<D.count;L++){let z=L*M;p===!0&&(n.fromBufferAttribute(D,L),w[C+z+0]=n.x,w[C+z+1]=n.y,w[C+z+2]=n.z,w[C+z+3]=0),d===!0&&(n.fromBufferAttribute(U,L),w[C+z+4]=n.x,w[C+z+5]=n.y,w[C+z+6]=n.z,w[C+z+7]=0),x===!0&&(n.fromBufferAttribute(B,L),w[C+z+8]=n.x,w[C+z+9]=n.y,w[C+z+10]=n.z,w[C+z+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new it(b,S)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ig={[xc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[_c]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function Dg(s,t,e,i,n,r){let a=new ni(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let u=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pt(h,u),p=new jn(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,v=null,y=[],b=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let _=0;_<y.length;_++){let M=y[_];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let w=a.width,_=a.height;y.length>0&&o===null&&(o=new ni(w,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(w,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Qi(w,_),r===!0&&(c.format=nn,c.type=Qn)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(w,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===Bi&&y.length===0)return!1;if(v=w,w!==null){let _=w.width,M=w.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=m,g=!0;let _=a,M=o;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(S,M,_,w),A.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(d!==S.outputColorSpace||x!==S.toneMapping){d=S.outputColorSpace,x=S.toneMapping,u.defines={},se.getTransfer(d)===ue&&(u.defines.SRGB_TRANSFER="");let R=Ig[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var vd=new Ze,_d=new Qi(1,1),yd=new _r(1),Md=new pr,Sd=new Ya,wd=new vr,$u=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),id=new Float32Array(4);function Xs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=$u[n];if(r===void 0&&(r=new Float32Array(n),$u[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function hl(s,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Og(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;id.set(i),s.uniformMatrix2fv(this.addr,!1,id),Be(e,i)}}function kg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;ed.set(i),s.uniformMatrix3fv(this.addr,!1,ed),Be(e,i)}}function Bg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;td.set(i),s.uniformMatrix4fv(this.addr,!1,td),Be(e,i)}}function zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function Wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function ul(s){return s.version===0&&(s.compareFunction=Lc,s.needsUpdate=!0),s}function jg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ul(_d):r=vd,e.setTexture2D(t||r,n)}function Yg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Sd,n)}function Jg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ul(yd):r=wd,e.setTextureCube(t||r,n)}function Zg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Md,n)}function $g(s){switch(s){case 5126:return Lg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return qg;case 36295:return Xg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Qg(s,t){s.uniform1fv(this.addr,t)}function tx(s,t){let e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function ex(s,t){let e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function ix(s,t){let e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function nx(s,t){let e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sx(s,t){let e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rx(s,t){let e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ax(s,t){s.uniform1iv(this.addr,t)}function ox(s,t){s.uniform2iv(this.addr,t)}function lx(s,t){s.uniform3iv(this.addr,t)}function cx(s,t){s.uniform4iv(this.addr,t)}function hx(s,t){s.uniform1uiv(this.addr,t)}function ux(s,t){s.uniform2uiv(this.addr,t)}function dx(s,t){s.uniform3uiv(this.addr,t)}function fx(s,t){s.uniform4uiv(this.addr,t)}function px(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ul(_d):a=vd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function mx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Sd,r[a])}function gx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ul(yd):a=wd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function xx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Md,r[a])}function bx(s){switch(s){case 5126:return Qg;case 35664:return tx;case 35665:return ex;case 35666:return ix;case 35674:return nx;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var Wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function nd(s,t){s.seq.push(t),s.map[t.id]=t}function vx(s,t,e){let i=s.name,n=i.length;for(Gc.lastIndex=0;;){let r=Gc.exec(i),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){nd(e,c===void 0?new Wc(o,s,t):new qc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Xc(o),nd(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vx(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function sd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var _x=37297,yx=0;function Mx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rd=new Ht;function Sx(s){se._getMatrix(rd,se.workingColorSpace,s);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case fr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ad(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mx(s.getShaderSource(t),o)}else return r}function wx(s,t){let e=Sx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ex={[xc]:"Linear",[bc]:"Reinhard",[vc]:"Cineon",[_c]:"ACESFilmic",[Mc]:"AgX",[Sc]:"Neutral",[yc]:"Custom"};function Tx(s,t){let e=Ex[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ol=new P;function Ax(){se.getLuminanceCoefficients(ol);let s=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Cx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Px(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function na(s){return s!==""}function od(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(s){return s.replace(Ix,Dx)}function Dx(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(s){return s.replace(Lx,Nx)}function Nx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function hd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ux={[Yn]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Fx(s){return Ux[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Gs]:"ENVMAP_MODE_REFRACTION"};function kx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[Kr]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function zx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[s.combine]||"ENVMAP_BLENDING_NONE"}function Hx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kx(e),u=zx(e),f=Rx(e),p=Cx(r),d=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(na).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(na).join(`
`),g.length>0&&(g+=`
`)):(x=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=Kc(a),a=od(a,e),a=ld(a,e),o=Kc(o),o=od(o,e),o=ld(o,e),a=cd(a),o=cd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,b=sd(n,n.VERTEX_SHADER,v),S=sd(n,n.FRAGMENT_SHADER,y);n.attachShader(d,b),n.attachShader(d,S),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function w(A){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(d)||"",U=n.getShaderInfoLog(b)||"",B=n.getShaderInfoLog(S)||"",C=D.trim(),L=U.trim(),z=B.trim(),k=!0,et=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,d,b,S);else{let W=ad(n,b,"vertex"),X=ad(n,S,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+W+`
`+X)}else C!==""?Bt("WebGLProgram: Program Info Log:",C):(L===""||z==="")&&(et=!1);et&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:L,prefix:x},fragmentShader:{log:z,prefix:g}})}n.deleteShader(b),n.deleteShader(S),_=new qs(n,d),M=Px(n,d)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(d,_x)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=S,this}var Gx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yc(t),e.set(t,i)),i}},Yc=class{constructor(t){this.id=Gx++,this.code=t,this.usedTimes=0}};function Vx(s){return s===Tn||s===Qr||s===ta}function Wx(s,t,e,i,n,r){let a=new mr,o=new jc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,M,R,A,D,U){let B=A.fog,C=D.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||L,z),et=f[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=X!==void 0?X.length:0,bt=0;C.morphAttributes.position!==void 0&&(bt=1),C.morphAttributes.normal!==void 0&&(bt=2),C.morphAttributes.color!==void 0&&(bt=3);let Lt,j,ft,St;if(et){let _t=Hi[et];Lt=_t.vertexShader,j=_t.fragmentShader}else{Lt=_.vertexShader,j=_.fragmentShader;let _t=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,_t,fe),ft=_t.id,St=fe.id}let Nt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,zt=!!_.map,Yt=!!_.matcap,Qt=!!k,tt=Qt&&k.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,qt=!!_.displacementMap,It=!!_.emissiveMap,te=!!_.metalnessMap,ee=!!_.roughnessMap,ce=_.anisotropy>0,O=_.clearcoat>0,Pe=_.diffuseRoughness>0,Zt=_.dispersion>0,pe=_.retroreflectivity>0,pt=_.iridescence>0,Ae=_.sheen>0,kt=_.transmission>0,Vt=ce&&!!_.anisotropyMap,I=O&&!!_.clearcoatMap,E=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,nt=Pe&&!!_.diffuseRoughnessMap,Q=pt&&!!_.iridescenceMap,ot=pt&&!!_.iridescenceThicknessMap,mt=Ae&&!!_.sheenColorMap,Y=Ae&&!!_.sheenRoughnessMap,J=!!_.specularMap,ht=!!_.specularColorMap,N=!!_.specularIntensityMap,Z=kt&&!!_.transmissionMap,K=kt&&!!_.thicknessMap,ut=!!_.gradientMap,rt=!!_.alphaMap,lt=_.alphaTest>0,Ut=!!_.alphaHash,Kt=!!_.extensions,st=Bi;_.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(st=s.toneMapping);let Ft=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:j,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Yt,envMap:Qt,envMapMode:Qt&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ft.length-1:null,envMapSize:tt?Ft[0].width:null,aoMap:ct,lightMap:at,bumpMap:wt,normalMap:xt,displacementMap:qt,emissiveMap:It,normalMapObjectSpace:xt&&_.normalMapType===Au,normalMapTangentSpace:xt&&_.normalMapType===Ws,packedNormalMap:xt&&_.normalMapType===Ws&&Vx(_.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:ce,anisotropyMap:Vt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Pe,diffuseRoughnessMap:nt,dispersion:Zt,retroreflection:pe,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Ae,sheenColorMap:mt,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ht,specularIntensityMap:N,transmission:kt,transmissionMap:Z,thicknessMap:K,gradientMap:ut,opaque:_.transparent===!1&&_.blending===En&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:Ut,combine:_.combine,mapUv:zt&&p(_.map.channel),aoMapUv:ct&&p(_.aoMap.channel),lightMapUv:at&&p(_.lightMap.channel),bumpMapUv:wt&&p(_.bumpMap.channel),normalMapUv:xt&&p(_.normalMap.channel),displacementMapUv:qt&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:te&&p(_.metalnessMap.channel),roughnessMapUv:ee&&p(_.roughnessMap.channel),anisotropyMapUv:Vt&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:Z&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xt||ce),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(zt||rt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===de,flipSided:_.side===Ee,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(M,_),m(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=f[_.type],R;if(M){let A=Hi[M];R=qu.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Hx(s,M,_,n),c.push(R),h.set(M,R)),R}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function qx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Xx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ud(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,g,m){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,p,d,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(f,p,d,x,g,m);d.transmission>0?i.push(y):d.transparent===!0?n.push(y):e.push(y)}function c(f,p,d,x,g,m){let v=o(f,p,d,x,g,m);d.transmission>0?i.unshift(v):d.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||Xx),i.length>1&&i.sort(p||ud),n.length>1&&n.sort(p||ud)}function u(){for(let f=t,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Kx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new dd,s.set(i,[a])):n>=r.length?(a=new dd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function jx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Jx=0;function Zx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $x(s){let t=new jx,e=Yx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,r=new Dt,a=new Dt;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,d=0,x=0,g=0,m=0,v=0,y=0,b=0,S=0,w=0,_=0,M=0,R=0,A=0;c.sort(Zx);for(let U=0,B=c.length;U<B;U++){let C=c[U],L=C.color,z=C.intensity,k=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Tn?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*z,u+=L.g*z,f+=L.b*z;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],z);A++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,$=e.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[d]=$,i.sunShadowMap[d]=et;let bt=X.getViewportCount();for(let Lt=0;Lt<bt;Lt++)i.sunShadowMatrix[x+Lt]=X.getMatrix(Lt),i.sunShadowCascade[x+Lt]=X._cascadeData[Lt];x+=bt,d++}i.sun[p]=W,p++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,$=e.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=C.shadow.matrix,S++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(L).multiplyScalar(z),W.distance=k,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[v]=W;let X=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,X.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[v]=X.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=et,_++}v++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(L).multiplyScalar(z),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=W,y++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let X=C.shadow,$=e.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=et,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=W,m++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(z),W.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[b]=W,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==b||D.numSunShadows!==d||D.numDirectionalShadows!==S||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=b,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,D.sunLength=p,D.directionalLength=g,D.pointLength=m,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=b,D.numSunShadows=d,D.numDirectionalShadows=S,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=A,i.version=Jx++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function fd(s){let t=new $x(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new fd(s),t.set(n,[o])):r>=a.length?(o=new fd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
}`,ib=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],nb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],pd=new Dt,ia=new P,Vc=new P;function sb(s,t,e){let i=new vn,n=new it,r=new it,a=new oe,o=new Ns,l=new so,c={},h=e.maxTextureSize,u={[wn]:Ee,[Ee]:wn,[de]:de},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:tb,fragmentShader:eb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ge;d.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yn;let m=this.type;this.render=function(w,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===su&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yn);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=w.length;C<L;C++){let z=w[C],k=z.shadow;if(k===void 0){Bt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let et=k.getFrameExtents();n.multiply(et),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zs){if(z.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ni(n.x,n.y,{format:Tn,type:fi,minFilter:Le,magFilter:Le,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Qi(n.x,n.y,di),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We}else z.isPointLight?(k.map=new sa(n.x),k.map.depthTexture=new _r(n.x,Ii)):(k.map=new ni(n.x,n.y),k.map.depthTexture=new Qi(n.x,n.y,Ii)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===Yn?(k.map.depthTexture.compareFunction=W?Dc:Ic,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let bt=0;bt<X;bt++){let Lt=k.getCamera(bt);if(z.isPointLight){let j=k.camera,ft=k.matrix,St=z.distance||j.far;St!==j.far&&(j.far=St,j.updateProjectionMatrix()),ia.setFromMatrixPosition(z.matrixWorld),j.position.copy(ia),Vc.copy(j.position),Vc.add(ib[bt]),j.up.copy(nb[bt]),j.lookAt(Vc),j.updateMatrixWorld(),ft.makeTranslation(-ia.x,-ia.y,-ia.z),pd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pd,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(k.map),s.clear());let j=k.getViewport(bt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}i=k.getFrustum(bt),b(_,M,Lt,z,$,this.type)}k.isPointLightShadow!==!0&&this.type===zs&&v(k,M),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,D)};function v(w,_){let M=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ni(n.x,n.y,{format:Tn,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,M,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,M,p,x,null)}function y(w,_,M,R){let A=null,D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=A.uuid,B=_.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let L=C[B];L===void 0&&(L=A.clone(),C[B]=L,_.addEventListener("dispose",S)),A=L}if(A.visible=_.visible,A.wireframe=_.wireframe,R===zs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=M}return A}function b(w,_,M,R,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===zs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=t.update(w),L=w.material;if(Array.isArray(L)){let z=C.groups;for(let k=0,et=z.length;k<et;k++){let W=z[k],X=L[W.materialIndex];if(X&&X.visible){let $=y(w,X,R,D);w.onBeforeShadow(s,w,_,M,C,$,W),s.renderBufferDirect(M,null,C,$,w,W),w.onAfterShadow(s,w,_,M,C,$,W)}}}else if(L.visible){let z=y(w,L,R,D);w.onBeforeShadow(s,w,_,M,C,z,null),s.renderBufferDirect(M,null,C,z,w,null),w.onAfterShadow(s,w,_,M,C,z,null)}}let B=w.children;for(let C=0,L=B.length;C<L;C++)b(B[C],_,M,R,A,D)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let R=c[M],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function rb(s,t){function e(){let N=!1,Z=new oe,K=null,ut=new oe(0,0,0,0);return{setMask:function(rt){K!==rt&&!N&&(s.colorMask(rt,rt,rt,rt),K=rt)},setLocked:function(rt){N=rt},setClear:function(rt,lt,Ut,Kt,st){st===!0&&(rt*=Kt,lt*=Kt,Ut*=Kt),Z.set(rt,lt,Ut,Kt),ut.equals(Z)===!1&&(s.clearColor(rt,lt,Ut,Kt),ut.copy(Z))},reset:function(){N=!1,K=null,ut.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,K=null,ut=null,rt=null;return{setReversed:function(lt){if(Z!==lt){let Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=lt;let Kt=rt;rt=null,this.setClear(Kt)}},getReversed:function(){return Z},setTest:function(lt){lt?vt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(lt){K!==lt&&!N&&(s.depthMask(lt),K=lt)},setFunc:function(lt){if(Z&&(lt=ku[lt]),ut!==lt){switch(lt){case ka:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=lt}},setLocked:function(lt){N=lt},setClear:function(lt){rt!==lt&&(rt=lt,Z&&(lt=1-lt),s.clearDepth(lt))},reset:function(){N=!1,K=null,ut=null,rt=null,Z=!1}}}function n(){let N=!1,Z=null,K=null,ut=null,rt=null,lt=null,Ut=null,Kt=null,st=null;return{setTest:function(Ft){N||(Ft?vt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!N&&(s.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,Xt,_t){(K!==Ft||ut!==Xt||rt!==_t)&&(s.stencilFunc(Ft,Xt,_t),K=Ft,ut=Xt,rt=_t)},setOp:function(Ft,Xt,_t){(lt!==Ft||Ut!==Xt||Kt!==_t)&&(s.stencilOp(Ft,Xt,_t),lt=Ft,Ut=Xt,Kt=_t)},setLocked:function(Ft){N=Ft},setClear:function(Ft){st!==Ft&&(s.clearStencil(Ft),st=Ft)},reset:function(){N=!1,Z=null,K=null,ut=null,rt=null,lt=null,Ut=null,Kt=null,st=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,y=null,b=null,S=null,w=null,_=null,M=new Ct(0,0,0),R=0,A=!1,D=null,U=null,B=null,C=null,L=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=et>=2);let X=null,$={},bt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),j=new oe().fromArray(bt),ft=new oe().fromArray(Lt);function St(N,Z,K,ut){let rt=new Uint8Array(4),lt=s.createTexture();s.bindTexture(N,lt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<K;Ut++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(Z+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return lt}let Nt={};Nt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(ys),wt(!1),xt(fc),vt(s.CULL_FACE),ct(Jn);function vt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function _e(N,Z){return f[N]!==Z?(s.bindFramebuffer(N,Z),f[N]=Z,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Z),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function zt(N,Z){let K=d,ut=!1;if(N){K=p.get(Z),K===void 0&&(K=[],p.set(Z,K));let rt=N.textures;if(K.length!==rt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ut=rt.length;lt<Ut;lt++)K[lt]=s.COLOR_ATTACHMENT0+lt;K.length=rt.length,ut=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ut=!0);ut&&s.drawBuffers(K)}function Yt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let Qt={[Zn]:s.FUNC_ADD,[ru]:s.FUNC_SUBTRACT,[au]:s.FUNC_REVERSE_SUBTRACT};Qt[ou]=s.MIN,Qt[lu]=s.MAX;let tt={[cu]:s.ZERO,[Xr]:s.ONE,[hu]:s.SRC_COLOR,[gc]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[Hs]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[xu]:s.CONSTANT_COLOR,[bu]:s.ONE_MINUS_CONSTANT_COLOR,[vu]:s.CONSTANT_ALPHA,[_u]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(N,Z,K,ut,rt,lt,Ut,Kt,st,Ft){if(N===Jn){g===!0&&(Ot(s.BLEND),g=!1);return}if(g===!1&&(vt(s.BLEND),g=!0),N!==mo){if(N!==m||Ft!==A){if((v!==Zn||S!==Zn)&&(s.blendEquation(s.FUNC_ADD),v=Zn,S=Zn),Ft)switch(N){case En:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ci:s.blendFunc(s.ONE,s.ONE);break;case pc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case En:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}y=null,b=null,w=null,_=null,M.set(0,0,0),R=0,m=N,A=Ft}return}rt=rt||Z,lt=lt||K,Ut=Ut||ut,(Z!==v||rt!==S)&&(s.blendEquationSeparate(Qt[Z],Qt[rt]),v=Z,S=rt),(K!==y||ut!==b||lt!==w||Ut!==_)&&(s.blendFuncSeparate(tt[K],tt[ut],tt[lt],tt[Ut]),y=K,b=ut,w=lt,_=Ut),(Kt.equals(M)===!1||st!==R)&&(s.blendColor(Kt.r,Kt.g,Kt.b,st),M.copy(Kt),R=st),m=N,A=!1}function at(N,Z){N.side===de?Ot(s.CULL_FACE):vt(s.CULL_FACE);let K=N.side===Ee;Z&&(K=!K),wt(K),N.blending===En&&N.transparent===!1?ct(Jn):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;o.setTest(ut),ut&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function xt(N){N!==iu?(vt(s.CULL_FACE),N!==U&&(N===fc?s.cullFace(s.BACK):N===nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),U=N}function qt(N){N!==B&&(k&&s.lineWidth(N),B=N)}function It(N,Z,K){N?(vt(s.POLYGON_OFFSET_FILL),(C!==Z||L!==K)&&(C=Z,L=K,a.getReversed()&&(Z=-Z,K=-K),s.polygonOffset(Z,K))):Ot(s.POLYGON_OFFSET_FILL)}function te(N){N?vt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function ee(N){N===void 0&&(N=s.TEXTURE0+z-1),X!==N&&(s.activeTexture(N),X=N)}function ce(N,Z,K){K===void 0&&(X===null?K=s.TEXTURE0+z-1:K=X);let ut=$[K];ut===void 0&&(ut={type:void 0,texture:void 0},$[K]=ut),(ut.type!==N||ut.texture!==Z)&&(X!==K&&(s.activeTexture(K),X=K),s.bindTexture(N,Z||Nt[N]),ut.type=N,ut.texture=Z)}function O(){let N=$[X];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Pe(){try{s.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Zt(){try{s.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function pe(){try{s.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function pt(){try{s.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ae(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Vt(){try{s.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function I(){try{s.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function E(){try{s.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function G(){try{s.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function nt(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function Q(N,Z){u[N]!==Z&&(s.pixelStorei(N,Z),u[N]=Z)}function ot(N){j.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function mt(N){ft.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function Y(N,Z){let K=c.get(Z);K===void 0&&(K=new WeakMap,c.set(Z,K));let ut=K.get(N);ut===void 0&&(ut=s.getUniformBlockIndex(Z,N.name),s.uniformBlockBinding(Z,ut,ut),K.set(N,ut))}function J(N,Z,K){let rt=c.get(Z).get(N);l[rt]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,K),l[rt]=K)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,$={},f={},l={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,y=null,b=null,S=null,w=null,_=null,M=new Ct(0,0,0),R=0,A=!1,D=null,U=null,B=null,C=null,L=null,j.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ot,bindFramebuffer:_e,drawBuffers:zt,useProgram:Yt,setBlending:ct,setMaterial:at,setFlipSided:wt,setCullFace:xt,setLineWidth:qt,setPolygonOffset:It,setScissorTest:te,activeTexture:ee,bindTexture:ce,unbindTexture:O,compressedTexImage2D:Pe,compressedTexImage3D:Zt,texImage2D:E,texImage3D:G,pixelStorei:Q,getParameter:nt,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:Vt,texStorage3D:I,texSubImage2D:pe,texSubImage3D:pt,compressedTexSubImage2D:Ae,compressedTexSubImage3D:kt,scissor:ot,viewport:mt,reset:ht}}function ab(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(I=>d.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return g?new OffscreenCanvas(I,E):ws("canvas")}function v(I,E,G){let nt=1,Q=Vt(I);if((Q.width>G||Q.height>G)&&(nt=G/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(nt*Q.width),mt=Math.floor(nt*Q.height);f===void 0&&(f=m(ot,mt));let Y=E?m(ot,mt):f;return Y.width=ot,Y.height=mt,Y.getContext("2d").drawImage(I,0,0,ot,mt),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+mt+")."),Y}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function y(I){return I.generateMipmaps}function b(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,E,G,nt,Q,ot=!1){if(I!==null){if(s[I]!==void 0)return s[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===s.RED&&(G===s.FLOAT&&(Y=s.R32F),G===s.HALF_FLOAT&&(Y=s.R16F),G===s.UNSIGNED_BYTE&&(Y=s.R8),G===s.UNSIGNED_SHORT&&mt&&(Y=mt.R16_EXT),G===s.SHORT&&mt&&(Y=mt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.R8UI),G===s.UNSIGNED_SHORT&&(Y=s.R16UI),G===s.UNSIGNED_INT&&(Y=s.R32UI),G===s.BYTE&&(Y=s.R8I),G===s.SHORT&&(Y=s.R16I),G===s.INT&&(Y=s.R32I)),E===s.RG&&(G===s.FLOAT&&(Y=s.RG32F),G===s.HALF_FLOAT&&(Y=s.RG16F),G===s.UNSIGNED_BYTE&&(Y=s.RG8),G===s.UNSIGNED_SHORT&&mt&&(Y=mt.RG16_EXT),G===s.SHORT&&mt&&(Y=mt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RG8UI),G===s.UNSIGNED_SHORT&&(Y=s.RG16UI),G===s.UNSIGNED_INT&&(Y=s.RG32UI),G===s.BYTE&&(Y=s.RG8I),G===s.SHORT&&(Y=s.RG16I),G===s.INT&&(Y=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),G===s.UNSIGNED_INT&&(Y=s.RGB32UI),G===s.BYTE&&(Y=s.RGB8I),G===s.SHORT&&(Y=s.RGB16I),G===s.INT&&(Y=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),G===s.UNSIGNED_INT&&(Y=s.RGBA32UI),G===s.BYTE&&(Y=s.RGBA8I),G===s.SHORT&&(Y=s.RGBA16I),G===s.INT&&(Y=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&mt&&(Y=mt.RGB16_EXT),G===s.SHORT&&mt&&(Y=mt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),E===s.RGBA){let J=ot?fr:se.getTransfer(Q);G===s.FLOAT&&(Y=s.RGBA32F),G===s.HALF_FLOAT&&(Y=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Y=J===ue?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&mt&&(Y=mt.RGBA16_EXT),G===s.SHORT&&mt&&(Y=mt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(I,E){let G;return I?E===null||E===Ii||E===Qn?G=s.DEPTH24_STENCIL8:E===di?G=s.DEPTH32F_STENCIL8:E===Vs&&(G=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===Qn?G=s.DEPTH_COMPONENT24:E===di?G=s.DEPTH_COMPONENT32F:E===Vs&&(G=s.DEPTH_COMPONENT16),G}function M(I,E){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==We&&I.minFilter!==Le?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){let E=new WeakRef(I);i.get(I).__ref=E,d.add(E),x.register(I,E,E)}function A(I){let E=i.get(I).__ref;E!==void 0&&(d.delete(E),x.unregister(E))}function D(I){B(I.target)}function U(I){C(I.target)}function B(I){I.removeEventListener("dispose",D),A(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",U),A(I),et(I)}function L(){for(let I of d){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):B(E))}d.clear(),u.clear()}function z(I){let E=i.get(I);if(E.__webglInit===void 0)return;let G=I.source,nt=p.get(G);if(nt){let Q=nt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(I),Object.keys(nt).length===0&&p.delete(G)}i.remove(I)}function k(I){let E=i.get(I);s.deleteTexture(E.__webglTexture);let G=I.source,nt=p.get(G);delete nt[E.__cacheKey],a.memory.textures--}function et(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&B(G),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ot=0;ot<E.__webglFramebuffer[Q].length;ot++)s.deleteFramebuffer(E.__webglFramebuffer[Q][ot]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=I.textures;for(let Q=0,ot=nt.length;Q<ot;Q++){let mt=i.get(nt[Q]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(nt[Q])}i.remove(I)}let W=0;function X(){W=0}function $(){return W}function bt(I){W=I}function Lt(){let I=W;return I>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,I}function j(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ft(I,E){let G=i.get(I);if(I.isVideoTexture&&Ae(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let nt=I.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function St(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){at(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Nt(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){at(G,I,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function vt(I,E){let G=i.get(I);if(I.version>0&&G.__version!==I.version){wt(G,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let Ot={[Si]:s.REPEAT,[Ui]:s.CLAMP_TO_EDGE,[Ms]:s.MIRRORED_REPEAT},_e={[We]:s.NEAREST,[wu]:s.NEAREST_MIPMAP_NEAREST,[jr]:s.NEAREST_MIPMAP_LINEAR,[Le]:s.LINEAR,[bo]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},zt={[Cu]:s.NEVER,[Lc]:s.ALWAYS,[Pu]:s.LESS,[Ic]:s.LEQUAL,[Iu]:s.EQUAL,[Dc]:s.GEQUAL,[Du]:s.GREATER,[Lu]:s.NOTEQUAL};function Yt(I,E){if(E.type===di&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Le||E.magFilter===bo||E.magFilter===jr||E.magFilter===Pi||E.minFilter===Le||E.minFilter===bo||E.minFilter===jr||E.minFilter===Pi)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ot[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ot[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ot[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,_e[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,_e[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==jr&&E.minFilter!==Pi||E.type===di&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",D),R(E));let nt=E.source,Q=p.get(nt);Q===void 0&&(Q={},p.set(nt,Q));let ot=j(E);if(ot!==I.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ot].usedTimes++;let mt=Q[I.__cacheKey];mt!==void 0&&(Q[I.__cacheKey].usedTimes--,mt.usedTimes===0&&k(E)),I.__cacheKey=ot,I.__webglTexture=Q[ot].texture}return G}function tt(I,E,G){return Math.floor(Math.floor(I/G)/E)}function ct(I,E,G,nt){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,nt,E.data);else{ot.sort((N,Z)=>N.start-Z.start);let mt=0;for(let N=1;N<ot.length;N++){let Z=ot[mt],K=ot[N],ut=Z.start+Z.count,rt=tt(K.start,E.width,4),lt=tt(Z.start,E.width,4);K.start<=ut+1&&rt===lt&&tt(K.start+K.count-1,E.width,4)===rt?Z.count=Math.max(Z.count,K.start+K.count-Z.start):(++mt,ot[mt]=K)}ot.length=mt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let N=0,Z=ot.length;N<Z;N++){let K=ot[N],ut=Math.floor(K.start/4),rt=Math.ceil(K.count/4),lt=ut%E.width,Ut=Math.floor(ut/E.width),Kt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,lt,Ut,Kt,st,G,nt,E.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function at(I,E,G){let nt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=s.TEXTURE_3D);let Q=Qt(I,E),ot=E.source;e.bindTexture(nt,I.__webglTexture,s.TEXTURE0+G);let mt=i.get(ot);if(ot.version!==mt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),Ft=E.colorSpace===sn?null:se.getPrimaries(E.colorSpace),Xt=E.colorSpace===sn||st===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,n.maxTextureSize);J=kt(E,J);let ht=r.convert(E.format,E.colorSpace),N=r.convert(E.type),Z=w(E.internalFormat,ht,N,E.normalized,E.colorSpace,E.isVideoTexture);Yt(nt,E);let K,ut=E.mipmaps,rt=E.isVideoTexture!==!0,lt=mt.__version===void 0||Q===!0,Ut=ot.dataReady,Kt=M(E,J);if(E.isDepthTexture)Z=_(E.format===nn,E.type),lt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,Z,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Z,J.width,J.height,0,ht,N,null));else if(E.isDataTexture)if(ut.length>0){rt&&lt&&e.texStorage2D(s.TEXTURE_2D,Kt,Z,ut[0].width,ut[0].height);for(let st=0,Ft=ut.length;st<Ft;st++)K=ut[st],rt?Ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,ht,N,K.data):e.texImage2D(s.TEXTURE_2D,st,Z,K.width,K.height,0,ht,N,K.data);E.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(s.TEXTURE_2D,Kt,Z,J.width,J.height),Ut&&ct(E,J,ht,N)):e.texImage2D(s.TEXTURE_2D,0,Z,J.width,J.height,0,ht,N,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,Z,ut[0].width,ut[0].height,J.depth);for(let st=0,Ft=ut.length;st<Ft;st++)if(K=ut[st],E.format!==oi)if(ht!==null)if(rt){if(Ut)if(E.layerUpdates.size>0){let Xt=Hc(K.width,K.height,E.format,E.type);for(let _t of E.layerUpdates){let fe=K.data.subarray(_t*Xt/K.data.BYTES_PER_ELEMENT,(_t+1)*Xt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,_t,K.width,K.height,1,ht,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,J.depth,ht,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Z,K.width,K.height,J.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,J.depth,ht,N,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Z,K.width,K.height,J.depth,0,ht,N,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(s.TEXTURE_2D,Kt,Z,ut[0].width,ut[0].height);for(let st=0,Ft=ut.length;st<Ft;st++)K=ut[st],E.format!==oi?ht!==null?rt?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Z,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,ht,N,K.data):e.texImage2D(s.TEXTURE_2D,st,Z,K.width,K.height,0,ht,N,K.data)}else if(E.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,Z,J.width,J.height,J.depth),Ut)if(E.layerUpdates.size>0){let st=Hc(J.width,J.height,E.format,E.type);for(let Ft of E.layerUpdates){let Xt=J.data.subarray(Ft*st/J.data.BYTES_PER_ELEMENT,(Ft+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,J.width,J.height,1,ht,N,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,N,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,ht,N,J.data);else if(E.isData3DTexture)rt?(lt&&e.texStorage3D(s.TEXTURE_3D,Kt,Z,J.width,J.height,J.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,N,J.data)):e.texImage3D(s.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,ht,N,J.data);else if(E.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(s.TEXTURE_2D,Kt,Z,J.width,J.height);else{let st=J.width,Ft=J.height;for(let Xt=0;Xt<Kt;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,Z,st,Ft,0,ht,N,null),st>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),u.add(E),st.onpaint=Ft=>{let Xt=Ft.changedElements;for(let _t of u)Xt.includes(_t.image)&&(_t.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Xt=s.RGBA,_t=s.RGBA,fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Xt,_t,fe,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(rt&&lt){let st=Vt(ut[0]);e.texStorage2D(s.TEXTURE_2D,Kt,Z,st.width,st.height)}for(let st=0,Ft=ut.length;st<Ft;st++)K=ut[st],rt?Ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ht,N,K):e.texImage2D(s.TEXTURE_2D,st,Z,ht,N,K);E.generateMipmaps=!1}else if(rt){if(lt){let st=Vt(J);e.texStorage2D(s.TEXTURE_2D,Kt,Z,st.width,st.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,N,J)}else e.texImage2D(s.TEXTURE_2D,0,Z,ht,N,J);y(E)&&E.mipmapsAutoUpdate===!0&&b(nt),mt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wt(I,E,G){if(E.image.length!==6)return;let nt=Qt(I,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let ot=i.get(Q);if(Q.version!==ot.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);let mt=se.getPrimaries(se.workingColorSpace),Y=E.colorSpace===sn?null:se.getPrimaries(E.colorSpace),J=E.colorSpace===sn||mt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,Z=[];for(let _t=0;_t<6;_t++)!ht&&!N?Z[_t]=v(E.image[_t],!0,n.maxCubemapSize):Z[_t]=N?E.image[_t].image:E.image[_t],Z[_t]=kt(E,Z[_t]);let K=Z[0],ut=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),lt=w(E.internalFormat,ut,rt,E.normalized,E.colorSpace),Ut=E.isVideoTexture!==!0,Kt=ot.__version===void 0||nt===!0,st=Q.dataReady,Ft=M(E,K);Yt(s.TEXTURE_CUBE_MAP,E);let Xt;if(E.isDepthTexture){if(lt=_(E.format===nn,E.type),Kt)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,lt,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,K.width,K.height,0,ut,rt,null)}else if(ht){Ut&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,lt,K.width,K.height);for(let _t=0;_t<6;_t++){Xt=Z[_t].mipmaps;for(let fe=0;fe<Xt.length;fe++){let He=Xt[fe];E.format!==oi?ut!==null?Ut?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe,0,0,He.width,He.height,ut,He.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe,lt,He.width,He.height,0,He.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe,0,0,He.width,He.height,ut,rt,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe,lt,He.width,He.height,0,ut,rt,He.data)}}}else{if(Xt=E.mipmaps,Ut&&Kt){Xt.length>0&&Ft++;let _t=Vt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(N){Ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Z[_t].width,Z[_t].height,ut,rt,Z[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,Z[_t].width,Z[_t].height,0,ut,rt,Z[_t].data);for(let fe=0;fe<Xt.length;fe++){let cn=Xt[fe].image[_t].image;Ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe+1,0,0,cn.width,cn.height,ut,rt,cn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe+1,lt,cn.width,cn.height,0,ut,rt,cn.data)}}else{Ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,rt,Z[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,lt,ut,rt,Z[_t]);for(let fe=0;fe<Xt.length;fe++){let He=Xt[fe];Ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe+1,0,0,ut,rt,He.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,fe+1,lt,ut,rt,He.image[_t])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ot.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,G,nt,Q,ot){let mt=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),J=w(G.internalFormat,mt,Y,G.normalized,G.colorSpace),ht=i.get(E),N=i.get(G);if(N.__renderTarget=E,!ht.__hasExternalTextures){let Z=Math.max(1,E.width>>ot),K=Math.max(1,E.height>>ot);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,J,Z,K,E.depth,0,mt,Y,null):e.texImage2D(Q,ot,J,Z,K,0,mt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),pt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,Q,N.__webglTexture,0,pe(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,Q,N.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(I,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let nt=E.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ot=_(E.stencilBuffer,Q),mt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(E),ot,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(E),ot,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ot,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,I)}else{let nt=E.textures;for(let Q=0;Q<nt.length;Q++){let ot=nt[Q],mt=r.convert(ot.format,ot.colorSpace),Y=r.convert(ot.type),J=w(ot.internalFormat,mt,Y,ot.normalized,ot.colorSpace);pt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(E),J,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(E),J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,E,G){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let ot=nt?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||ot.width!==E.width||ot.height!==E.height)&&(ot.width=E.width,ot.height=E.height,E.depthTexture.needsUpdate=!0),nt?vt(E.depthTexture,0):ft(E.depthTexture,0);let mt=Q.__webglTexture,Y=pe(E),J=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ht=E.depthTexture.format===nn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zi)pt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,mt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,mt,0);else if(E.depthTexture.format===nn)pt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,mt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let E=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=nt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)It(E.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?It(E.__webglFramebuffer[0],I,0):It(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=s.createRenderbuffer(),qt(E.__webglDepthbuffer[nt],I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),qt(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(I,E,G){let nt=i.get(I);E!==void 0&&xt(nt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&te(I)}function ce(I){let E=I.texture,G=i.get(I),nt=i.get(E);I.addEventListener("dispose",U),R(I);let Q=I.textures,ot=I.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=E.version,a.memory.textures++),ot){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[Y][J]=s.createFramebuffer()}else G.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)G.__webglFramebuffer[Y]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(mt)for(let Y=0,J=Q.length;Y<J;Y++){let ht=i.get(Q[Y]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&pt(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let J=Q[Y];G.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let ht=r.convert(J.format,J.colorSpace),N=r.convert(J.type),Z=w(J.internalFormat,ht,N,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),K=pe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,Z,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)xt(G.__webglFramebuffer[Y][J],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else xt(G.__webglFramebuffer[Y],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Y=0,J=Q.length;Y<J;Y++){let ht=Q[Y],N=i.get(ht),Z=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,N.__webglTexture),Yt(Z,ht),xt(G.__webglFramebuffer,I,ht,s.COLOR_ATTACHMENT0+Y,Z,0),y(ht)&&b(Z)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),Yt(Y,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)xt(G.__webglFramebuffer[J],I,E,s.COLOR_ATTACHMENT0,Y,J);else xt(G.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,Y,0);y(E)?b(Y):E.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&te(I)}function O(I){let E=I.textures;for(let G=0,nt=E.length;G<nt;G++){let Q=E[G];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ot=S(I),mt=i.get(Q).__webglTexture;e.bindTexture(ot,mt),b(ot),e.unbindTexture()}}}let Pe=[];function Zt(I){if(I.samples>0){if(pt(I)===!1){let E=I.textures,G=I.width,nt=I.height,Q=s.COLOR_BUFFER_BIT,ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=i.get(I),Y=E.length>1;if(Y)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let N=i.get(E[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,Q,s.NEAREST),l===!0&&(Pe.length=0,Pe.push(s.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Pe.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let N=i.get(E[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function pe(I){return Math.min(n.maxSamples,I.samples)}function pt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ae(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function kt(I,E){let G=I.colorSpace,nt=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==dr&&G!==sn&&(se.getTransfer(G)===ue?(nt!==oi||Q!==Qe)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),E}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=bt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=ee,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=pt,this.dispose=L}function ob(s,t){function e(i,n=sn){let r,a=se.getTransfer(n);if(i===Qe)return s.UNSIGNED_BYTE;if(i===_o)return s.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Rc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ec)return s.BYTE;if(i===Tc)return s.SHORT;if(i===Vs)return s.UNSIGNED_SHORT;if(i===vo)return s.INT;if(i===Ii)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===fi)return s.HALF_FLOAT;if(i===Cc)return s.ALPHA;if(i===Pc)return s.RGB;if(i===oi)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===nn)return s.DEPTH_STENCIL;if(i===Mo)return s.RED;if(i===So)return s.RED_INTEGER;if(i===Tn)return s.RG;if(i===wo)return s.RG_INTEGER;if(i===Eo)return s.RGBA_INTEGER;if(i===Yr||i===Jr||i===Zr||i===$r)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Io||i===Do||i===Lo||i===No||i===Qr||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Po||i===Io)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lo)return r.COMPRESSED_R11_EAC;if(i===No)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fo||i===Oo||i===ko||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===Ko||i===jo||i===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===Zo||i===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qo||i===tl||i===ta||i===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cb=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:lb,fragmentShader:cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Re(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends wi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new Jc,m={},v=e.getContextAttributes(),y=null,b=null,S=[],w=[],_=new it,M=null,R=null,A=new Je;A.viewport=new oe;let D=new Je;D.viewport=new oe;let U=[A,D],B=new uo,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ft=S[j];return ft===void 0&&(ft=new As,S[j]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(j){let ft=S[j];return ft===void 0&&(ft=new As,S[j]=ft),ft.getGripSpace()},this.getHand=function(j){let ft=S[j];return ft===void 0&&(ft=new As,S[j]=ft),ft.getHandSpace()};function z(j){let ft=w.indexOf(j.inputSource);if(ft===-1)return;let St=S[ft];St!==void 0&&(St.update(j.inputSource,j.frame,c||a),St.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",et);for(let j=0;j<S.length;j++){let ft=w[j];ft!==null&&(w[j]=null,S[j].disconnect(ft))}C=null,L=null,g.reset();for(let j in m)delete m[j];if(t.setRenderTarget(y),p=null,f=null,u=null,n=null,b=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?nn:Zi,Nt=v.stencil?Qn:Ii);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new ni(f.textureWidth,f.textureHeight,{format:oi,type:Qe,depthTexture:new Qi(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ni(p.framebufferWidth,p.framebufferHeight,{format:oi,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Lt.setContext(n),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(j){for(let ft=0;ft<j.removed.length;ft++){let St=j.removed[ft],Nt=w.indexOf(St);Nt>=0&&(w[Nt]=null,S[Nt].disconnect(St))}for(let ft=0;ft<j.added.length;ft++){let St=j.added[ft],Nt=w.indexOf(St);if(Nt===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=w.length){w.push(St),Nt=Ot;break}else if(w[Ot]===null){w[Ot]=St,Nt=Ot;break}if(Nt===-1)break}let vt=S[Nt];vt&&vt.connect(St)}}function W(j,ft){ft===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ft.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let ft=j.near,St=j.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(St=g.depthFar)),B.near=D.near=A.near=ft,B.far=D.far=A.far=St,(C!==B.near||L!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,L=B.far),B.layers.mask=j.layers.mask|6,A.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Nt=j.parent,vt=B.cameras;W(B,Nt);for(let Ot=0;Ot<vt.length;Ot++)W(vt[Ot],Nt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),X(j,B,Nt)};function X(j,ft,St){St===null?j.matrix.copy(ft.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(ft.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ft.projectionMatrix),j.projectionMatrixInverse.copy(ft.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return m[j]};let $=null;function bt(j,ft){if(h=ft.getViewerPose(c||a),d=ft,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Nt=!1;St.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let zt=0;zt<St.length;zt++){let Yt=St[zt],Qt=null;if(p!==null)Qt=p.getViewport(Yt);else{let ct=u.getViewSubImage(f,Yt);Qt=ct.viewport,zt===0&&(t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b))}let tt=U[zt];tt===void 0&&(tt=new Je,tt.layers.enable(zt),tt.viewport=new oe,U[zt]=tt),tt.matrix.fromArray(Yt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Yt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),zt===0&&(B.matrix.copy(tt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(tt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let zt=u.getDepthInformation(St[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<St.length;zt++){let Yt=St[zt].camera;if(Yt){let Qt=m[Yt];Qt||(Qt=new yr,m[Yt]=Qt);let tt=u.getCameraImage(Yt);Qt.sourceTexture=tt}}}}for(let St=0;St<S.length;St++){let Nt=w[St],vt=S[St];Nt!==null&&vt!==void 0&&vt.update(Nt,ft,c||a)}$&&$(j,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),d=null}let Lt=new md;Lt.setAnimationLoop(bt),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}},hb=new Dt,Ed=new Ht;Ed.set(-1,0,0,0,1,0,0,0,1);function ub(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,kc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ee&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ee&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ed),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ee&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function db(s,t,e,i){let n={},r={};function a(v,y){let b=y.program;i.uniformBlockBinding(v,b,n[v.id])}function o(v,y){let b=n[v.id];b===void 0&&(d(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let y=s.createBuffer(),b=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=n[v.id],b=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,_=b.length;w<_;w++){let M=b[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],w,R,S);else h(M,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,S){if(f(v,y,b,S)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let A=_[R],D=x(A,!0);u(A,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function f(v,y,b,S){let w=v.value,_=y+"_"+b;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let M=S[_],R=!1;for(let A=0;A<w.length;A++)p(w[A],M,A)===!0&&(R=!0);return R}return p(w,S,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let S=y[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function d(v){let y=v.uniforms,b=0,S=16;for(let _=0,M=y.length;_<M;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,D=R.length;A<D;A++){let U=R[A],B=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(y[_])||Array.isArray(U.value),L=b;for(let k=0,et=B.length;k<et;k++){let W=B[k],X=x(W,C),$=b%S,bt=$%X.boundary,Lt=$+bt;b+=bt,Lt!==0&&S-Lt<X.storage&&(b+=S-Lt),k===0&&(L=b),b+=X.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((b-L)/Float32Array.BYTES_PER_ELEMENT),U.__offset=L}}let w=b%S;return w>0&&(b+=S-w),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let y=v.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function pb(){return zi===null&&(zi=new Oi(fb,16,16,Tn,fi),zi.name="DFG_LUT",zi.minFilter=Le,zi.magFilter=Le,zi.wrapS=Ui,zi.wrapT=Ui,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var cl=class{constructor(t={}){let{canvas:e=Uu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Qe}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=p,g=new Set([Eo,wo,So]),m=new Set([Qe,Ii,Vs,Qn,_o,yo]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,B=null,C=null,L=null;this._outputColorSpace=Me;let z=0,k=0,et=null,W=-1,X=null,$=new oe,bt=new oe,Lt=null,j=new Ct(0),ft=0,St=e.width,Nt=e.height,vt=1,Ot=null,_e=null,zt=new oe(0,0,St,Nt),Yt=new oe(0,0,St,Nt),Qt=!1,tt=new vn,ct=new Ja,at=!1,wt=!1,xt=new Dt,qt=new P,It=new oe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ce(){return et===null?vt:1}let O=i;function Pe(T,F){return e.getContext(T,F)}let Zt,pe,pt,Ae,kt,Vt,I,E,G,nt,Q,ot,mt,Y,J,ht,N,Z,K,ut,rt,lt,Ut;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let F="webgl2";if(O=Pe(F,T),O===null)throw Pe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Gt("WebGLRenderer: "+T.message),T}function Kt(){Zt=new Eg(O),Zt.init(),rt=new ob(O,Zt),pe=new pg(O,Zt,t,rt),pt=new rb(O,Zt),pe.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),B=O.createFramebuffer(),C=O.createFramebuffer(),L=O.createFramebuffer(),Ae=new Rg(O),kt=new qx,Vt=new ab(O,Zt,pt,kt,pe,rt,Ae),I=new wg(A),E=new Pp(O),lt=new dg(O,E),G=new Tg(O,E,Ae,lt),nt=new Pg(O,G,E,lt,Ae),Z=new Cg(O,pe,Vt),J=new mg(kt),Q=new Wx(A,I,Zt,pe,lt,J),ot=new ub(A,kt),mt=new Kx,Y=new Qx(Zt),N=new ug(A,I,pt,nt,d,l),ht=new sb(A,nt,pe),Ut=new db(O,Ae,pe,pt),K=new fg(O,Zt,Ae),ut=new Ag(O,Zt,Ae),Ae.programs=Q.programs,A.capabilities=pe,A.extensions=Zt,A.properties=kt,A.renderLists=mt,A.shadowMap=ht,A.state=pt,A.info=Ae}x!==Qe&&(R=new Dg(x,e.width,e.height,o,n,r));let st=new Zc(A,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(T){T!==void 0&&(vt=T,this.setSize(St,Nt,!1))},this.getSize=function(T){return T.set(St,Nt)},this.setSize=function(T,F,q=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Nt=F,e.width=Math.floor(T*vt),e.height=Math.floor(F*vt),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(St*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(T,F,q){St=T,Nt=F,vt=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===Qe){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,F,q,H){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,F,q,H),pt.viewport($.copy(zt).multiplyScalar(ce()).round())},this.getScissor=function(T){return T.copy(Yt)},this.setScissor=function(T,F,q,H){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,F,q,H),pt.scissor(bt.copy(Yt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){pt.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let H=0;if(T){let V=!1;if(et!==null){let gt=et.texture.format;V=g.has(gt)}if(V){let gt=et.texture.type,Et=m.has(gt),dt=N.getClearColor(),Mt=N.getClearAlpha(),Rt=dt.r,Wt=dt.g,ie=dt.b;Et?(v[0]=Rt,v[1]=Wt,v[2]=ie,v[3]=Mt,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Rt,y[1]=Wt,y[2]=ie,y[3]=Mt,O.clearBufferiv(O.COLOR,0,y))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),N.dispose(),mt.dispose(),Y.dispose(),Vt.dispose(),kt.dispose(),I.dispose(),nt.dispose(),G.dispose(),lt.dispose(),Ut.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",lh),st.removeEventListener("sessionend",ch),In.stop()};function Ft(T){T.preventDefault(),Uc("WebGLRenderer: Context Lost."),D=!0}function Xt(){Uc("WebGLRenderer: Context Restored."),D=!1;let T=Ae.autoReset,F=ht.enabled,q=ht.autoUpdate,H=ht.needsUpdate,V=ht.type;Kt(),Ae.autoReset=T,ht.enabled=F,ht.autoUpdate=q,ht.needsUpdate=H,ht.type=V}function _t(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let F=T.target;F.removeEventListener("dispose",fe),He(F)}function He(T){cn(T),kt.remove(T)}function cn(T){let F=kt.get(T).programs;F!==void 0&&(F.forEach(function(q){Q.releaseProgram(q)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,H,V,gt){F===null&&(F=te);let Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=nf(T,F,q,H,V);pt.setMaterial(H,Et);let Mt=q.index,Rt=1;if(H.wireframe===!0){if(Mt=G.getWireframeAttribute(q),Mt===void 0)return;Rt=2}let Wt=q.drawRange,ie=q.attributes.position,Tt=Wt.start*Rt,ne=(Wt.start+Wt.count)*Rt;gt!==null&&(Tt=Math.max(Tt,gt.start*Rt),ne=Math.min(ne,(gt.start+gt.count)*Rt)),Mt!==null?(Tt=Math.max(Tt,0),ne=Math.min(ne,Mt.count)):ie!=null&&(Tt=Math.max(Tt,0),ne=Math.min(ne,ie.count));let Ie=ne-Tt;if(Ie<0||Ie===1/0)return;lt.setup(V,H,dt,q,Mt);let xe,me=K;if(Mt!==null&&(xe=E.get(Mt),me=ut,me.setIndex(xe)),V.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*ce()),me.setMode(O.LINES)):me.setMode(O.TRIANGLES);else if(V.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),pt.setLineWidth(Xe*ce()),V.isLineSegments?me.setMode(O.LINES):V.isLineLoop?me.setMode(O.LINE_LOOP):me.setMode(O.LINE_STRIP)}else V.isPoints?me.setMode(O.POINTS):V.isSprite&&me.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Xe=V._multiDrawStarts,At=V._multiDrawCounts,ii=V._multiDrawCount,he=Mt?E.get(Mt).bytesPerElement:1,Dn=kt.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<ii;Ke++)Dn.setValue(O,"_gl_DrawID",Ke),me.render(Xe[Ke]/he,At[Ke])}else if(V.isInstancedMesh)me.renderInstances(Tt,Ie,V.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,Xe);me.renderInstances(Tt,Ie,At)}else me.render(Tt,Ie)};function oh(T,F,q,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),at===!0&&J.setState(T,q,!1),T.transparent===!0&&T.side===de&&T.forceSinglePass===!1?(T.side=Ee,T.needsUpdate=!0,Zs(T,F,H),T.side=wn,T.needsUpdate=!0,Zs(T,F,H),T.side=de):Zs(T,F,H)}this.compile=function(T,F,q=null){q===null&&(q=T),U!==null&&U.renderStart(T,F,q),w=Y.get(q),w.init(F),M.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),wt=this.localClippingEnabled,at=J.init(this.clippingPlanes,wt),at===!0&&J.setGlobalState(this.clippingPlanes,F),U!==null&&ht.render(w.state.shadowsArray,q,F);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let dt=gt[Et];oh(dt,q,F,V),H.add(dt)}else oh(gt,q,F,V),H.add(gt)}),w=M.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,F,q=null){let H=this.compile(T,F,q);return new Promise(V=>{function gt(){if(H.forEach(function(Et){let Mt=kt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(Et)}),H.size===0){V(T);return}setTimeout(gt,10)}Zt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Cl=null;function tf(T){Cl&&Cl(T)}function lh(){In.stop()}function ch(){In.start()}let In=new md;In.setAnimationLoop(tf),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(T){Cl=T,st.setAnimationLoop(T),T===null?In.stop():In.start()},st.addEventListener("sessionstart",lh),st.addEventListener("sessionend",ch),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(T,F);let q=st.enabled===!0&&st.isPresenting===!0,H=R!==null&&(et===null||q)&&R.begin(A,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,et),w=Y.get(T,M.length),w.init(F),w.state.textureUnits=Vt.getTextureUnits(),M.push(w),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ct.setFromArrayCamera(F):tt.setFromProjectionMatrix(xt,xi,F.reversedDepth),wt=this.localClippingEnabled,at=J.init(this.clippingPlanes,wt),S=mt.get(T,_.length),S.init(),_.push(S),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=A.xr.getDepthSensingMesh();Et!==null&&Pl(Et,F,-1/0,A.sortObjects)}Pl(T,F,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Ot,_e),ee=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ee&&N.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let V=w.state.shadowsArray;if(ht.render(V,T,F),at===!0&&J.endShadows(),(H&&R.hasRenderPass())===!1){let Et=S.opaque,dt=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(dt.length>0)for(let Rt=0,Wt=Mt.length;Rt<Wt;Rt++){let ie=Mt[Rt];uh(Et,dt,T,ie)}ee&&N.render(T);for(let Rt=0,Wt=Mt.length;Rt<Wt;Rt++){let ie=Mt[Rt];hh(S,T,ie,ie.viewport)}}else dt.length>0&&uh(Et,dt,T,F),ee&&N.render(T),hh(S,T,F)}et!==null&&k===0&&(Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et)),H&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),lt.resetDefaultState(),W=-1,X=null,M.pop(),M.length>0?(w=M[M.length-1],Vt.setTextureUnits(w.state.textureUnits),at===!0&&J.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,U!==null&&U.renderEnd()};function Pl(T,F,q,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Et=F.isArrayCamera?ct:tt;if(!T.frustumCulled||T.intersectsFrustum(Et)){H&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let dt=nt.update(T),Mt=T.material;Mt.visible&&S.push(T,dt,Mt,q,It.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=F.isArrayCamera?ct:tt;if(!T.frustumCulled||T.intersectsFrustum(Et)){let dt=nt.update(T),Mt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Mt)){let Rt=dt.groups;for(let Wt=0,ie=Rt.length;Wt<ie;Wt++){let Tt=Rt[Wt],ne=Mt[Tt.materialIndex];ne&&ne.visible&&S.push(T,dt,ne,q,It.z,Tt,F)}}else Mt.visible&&S.push(T,dt,Mt,q,It.z,null,F)}}}let gt=T.children;for(let Et=0,dt=gt.length;Et<dt;Et++)Pl(gt[Et],F,q,H)}function hh(T,F,q,H){let{opaque:V,transmissive:gt,transparent:Et}=T;w.setupLightsView(q),at===!0&&J.setGlobalState(A.clippingPlanes,q),H&&pt.viewport($.copy(H)),V.length>0&&ha(V,F,q),gt.length>0&&ha(gt,F,q),Et.length>0&&ha(Et,F,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function uh(T,F,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Tt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new ni(1,1,{generateMipmaps:!0,type:Tt?fi:Qe,minFilter:Pi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let gt=w.state.transmissionRenderTarget[H.id],Et=H.viewport||$;gt.setSize(Et.z*A.transmissionResolutionScale,Et.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor(j),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),ee&&N.render(q);let Wt=A.toneMapping;A.toneMapping=Bi;let ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),at===!0&&J.setGlobalState(A.clippingPlanes,H),ha(T,q,H),Vt.updateMultisampleRenderTarget(gt),Vt.updateRenderTargetMipmap(gt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ne=0,Ie=F.length;ne<Ie;ne++){let xe=F[ne],{object:me,geometry:Xe,material:At,group:ii}=xe;if(At.side===de&&me.layers.test(H.layers)){let he=At.side;At.side=Ee,At.needsUpdate=!0,dh(me,q,H,Xe,At,ii),At.side=he,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Vt.updateMultisampleRenderTarget(gt),Vt.updateRenderTargetMipmap(gt))}A.setRenderTarget(dt,Mt,Rt),A.setClearColor(j,ft),ie!==void 0&&(H.viewport=ie),A.toneMapping=Wt}function ha(T,F,q){let H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){let Et=T[V],{object:dt,geometry:Mt,group:Rt}=Et,Wt=Et.material;Wt.allowOverride===!0&&H!==null&&(Wt=H),dt.layers.test(q.layers)&&dh(dt,F,q,Mt,Wt,Rt)}}function dh(T,F,q,H,V,gt){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,F,q,H,V,gt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,F,q,H,T,gt),V.transparent===!0&&V.side===de&&V.forceSinglePass===!1?(V.side=Ee,V.needsUpdate=!0,A.renderBufferDirect(q,F,H,V,T,gt),V.side=wn,V.needsUpdate=!0,A.renderBufferDirect(q,F,H,V,T,gt),V.side=de):A.renderBufferDirect(q,F,H,V,T,gt),T.onAfterRender(A,F,q,H,V,gt)}function fh(T){let F=0;for(let q of T)q.texture!==null&&F++;return F}function Zs(T,F,q){F.isScene!==!0&&(F=te);let H=kt.get(T),V=w.state.lights,gt=w.state.shadowsArray,Et=V.state.version,dt=Q.getParameters(T,V.state,gt,F,q,w.state.lightProbeGridArray),Mt=Q.getProgramCacheKey(dt),Rt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,Wt),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",fe),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let ie=Rt.get(Mt);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===Et)return mh(T,dt),ie}else dt.uniforms=Q.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,q,dt),T.onBeforeCompile(dt,A),ie=Q.acquireProgram(dt,Mt),Rt.set(Mt,ie),H.uniforms=dt.uniforms;let Tt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=J.uniform),mh(T,dt),H.needsLights=rf(T),H.lightsStateVersion=Et,H.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.sunLights.value=V.state.sun,Tt.sunLightShadows.value=V.state.sunShadow,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.sunShadowMatrix.value=V.state.sunShadowMatrix,Tt.sunShadowCascade.value=V.state.sunShadowCascade,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=fh(w.state.lightProbeGridArray),H.currentProgram=ie,H.uniformsList=null,ie}function ef(T,F,q,H,V){let gt=kt.get(T),Et=gt.currentProgram.id+","+H+","+V,dt=gt.programVariants.get(Et);return dt===void 0?(dt=Zs(T,F,q),gt.programVariants.set(Et,dt)):(gt.currentProgram=dt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=V),dt}function ph(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function mh(T,F){let q=kt.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function nf(T,F,q,H,V){F.isScene!==!0&&(F=te),Vt.resetTextureUnits();let gt=F.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,dt=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:se.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=I.get(H.envMap||Et,Mt),Wt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ie=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Ie=!!q.morphAttributes.color,xe=Bi;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(xe=A.toneMapping);let me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Xe=me!==void 0?me.length:0,At=kt.get(H),ii=w.state.lights;if(at===!0&&(wt===!0||T!==X)){let ye=T===X&&H.id===W;J.setState(H,T,ye)}let he=!1,Dn=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==ii.state.version||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==Rt||H.fog===!0&&At.fog!==gt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==Wt||At.vertexTangents!==ie||At.morphTargets!==Tt||At.morphNormals!==ne||At.morphColors!==Ie||At.morphTargetsCount!==Xe||At.numLightProbeGrids!==fh(w.state.lightProbeGridArray)?he=!0:(At.outputColorSpace!==dt||At.toneMapping!==xe)&&(Dn=!0):(he=!0,At.__version=H.version);let Ke=At.currentProgram;(he===!0||Dn===!0)&&(Ke=Dn===!0?ef(H,F,V,dt,xe):Zs(H,F,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,Ke,At));let ua=!1,hn=!1,Ln=!1,le=Ke.getUniforms(),qe=At.uniforms;if(pt.useProgram(Ke.program)&&(ua=!0,hn=!0,Ln=!0),H.id!==W&&(W=H.id,hn=!0),ua||X!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",T.projectionMatrix),le.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ge=le.map.cameraPosition;Ge!==void 0&&Ge.setValue(O,qt.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,hn=!0,Ln=!0)}if(At.needsLights&&(ii.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",ii.state.sunShadowMap,Vt),ii.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",ii.state.directionalShadowMap,Vt),ii.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",ii.state.spotShadowMap,Vt),ii.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",ii.state.pointShadowMap,Vt)),V.isSkinnedMesh){le.setOptional(O,V,"bindMatrix"),le.setOptional(O,V,"bindMatrixInverse");let ye=V.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),le.setValue(O,"boneTexture",ye.boneTexture,Vt))}V.isBatchedMesh&&(le.setOptional(O,V,"batchingTexture"),le.setValue(O,"batchingTexture",V._matricesTexture,Vt),le.setOptional(O,V,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",V._indirectTexture,Vt),le.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",V._colorsTexture,Vt));let bi=q.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Z.update(V,q,Ke),(hn||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,le.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=pb()),hn){if(le.setValue(O,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&sf(qe,Ln),gt&&H.fog===!0&&ot.refreshFogUniforms(qe,gt),ot.refreshMaterialUniforms(qe,H,vt,Nt,w.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let ye=b,Ge=0;for(let Wi of w.state.lightProbeGridArray)Wi.texture!==null&&(ye.textures[Ge]=Wi.texture,ye.min[Ge]=Wi.boundingBox.min,ye.max[Ge]=Wi.boundingBox.max,ye.resolution[Ge]=Wi.resolution,Ge++);for(let Wi in ye)ye[Wi].length=Ge;qe.probesSH.value=ye.textures,qe.probesMin.value=ye.min,qe.probesMax.value=ye.max,qe.probesResolution.value=ye.resolution}qs.upload(O,ph(At),qe,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qs.upload(O,ph(At),qe,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(O,"center",V.center),le.setValue(O,"modelViewMatrix",V.modelViewMatrix),le.setValue(O,"normalMatrix",V.normalMatrix),le.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let ye=H.uniformsGroups;for(let Ge=0,Wi=ye.length;Ge<Wi;Ge++){let xh=ye[Ge];Ut.update(xh,Ke),Ut.bind(xh,Ke)}}return Ke}function sf(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function rf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,F,q){let H=kt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=F,kt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=kt.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){et=T,z=F,k=q;let H=null,V=!1,gt=!1;if(T){let dt=kt.get(T);if(dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),$.copy(T.viewport),bt.copy(T.scissor),Lt=T.scissorTest,pt.viewport($),pt.scissor(bt),pt.setScissorTest(Lt),W=-1;return}else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(dt.__hasExternalTextures)Vt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(dt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(gt=!0);let Rt=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?H=Rt[F][q]:H=Rt[F],V=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?H=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[q]:H=Rt,$.copy(T.viewport),bt.copy(T.scissor),Lt=T.scissorTest}else $.copy(zt).multiplyScalar(vt).floor(),bt.copy(Yt).multiplyScalar(vt).floor(),Lt=Qt;if(q!==0&&(H=B),pt.bindFramebuffer(O.FRAMEBUFFER,H)&&pt.drawBuffers(T,H),pt.viewport($),pt.scissor(bt),pt.setScissorTest(Lt),V){let dt=kt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,q)}else if(gt){let dt=F;for(let Mt=0;Mt<T.textures.length;Mt++){let Rt=kt.get(T.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,q,dt)}}else if(T!==null&&q!==0){let dt=kt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,q)}W=-1};function gh(T){let F=kt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=pe.textureFormatReadable(T.format),F.__typeReadable=pe.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,H,V,gt,Et,dt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){pt.bindFramebuffer(O.FRAMEBUFFER,Mt);try{let Rt=T.textures[dt],Wt=Rt.format,ie=Rt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Tt=gh(Rt);if(Tt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&q>=0&&q<=T.height-V&&O.readPixels(F,q,H,V,rt.convert(Wt),rt.convert(ie),gt)}finally{let Rt=et!==null?kt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,H,V,gt,Et,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(F>=0&&F<=T.width-H&&q>=0&&q<=T.height-V){pt.bindFramebuffer(O.FRAMEBUFFER,Mt);let Rt=T.textures[dt],Wt=Rt.format,ie=Rt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Tt=gh(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(F,q,H,V,rt.convert(Wt),rt.convert(ie),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ie=et!==null?kt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Ie);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ou(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ne),O.deleteSync(xe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),gt=Math.floor(T.image.height*H),Et=F!==null?F.x:0,dt=F!==null?F.y:0;Vt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Et,dt,V,gt),pt.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,H=null,V=0,gt=0){let Et,dt,Mt,Rt,Wt,ie,Tt,ne,Ie,xe=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(q!==null)Et=q.max.x-q.min.x,dt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Wt=q.min.y,ie=q.isBox3?q.min.z:0;else{let le=Math.pow(2,-V);Et=Math.floor(xe.width*le),dt=Math.floor(xe.height*le),T.isDataArrayTexture?Mt=xe.depth:T.isData3DTexture?Mt=Math.floor(xe.depth*le):Mt=1,Rt=0,Wt=0,ie=0}H!==null?(Tt=H.x,ne=H.y,Ie=H.z):(Tt=0,ne=0,Ie=0);let me=rt.convert(F.format),Xe=rt.convert(F.type),At;F.isData3DTexture?(Vt.setTexture3D(F,0),At=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),At=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),At=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=pt.getParameter(O.UNPACK_ROW_LENGTH),he=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Dn=pt.getParameter(O.UNPACK_SKIP_PIXELS),Ke=pt.getParameter(O.UNPACK_SKIP_ROWS),ua=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);let hn=T.isDataArrayTexture||T.isData3DTexture,Ln=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let le=kt.get(T),qe=kt.get(F),bi=kt.get(le.__renderTarget),ye=kt.get(qe.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,bi.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ge=0;Ge<Mt;Ge++)hn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,V,ie+Ge),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(F).__webglTexture,gt,Ie+Ge)),O.blitFramebuffer(Rt,Wt,Rt+Et,Wt+dt,Tt,ne,Tt+Et,ne+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||kt.has(T)){let le=kt.get(T),qe=kt.get(F);pt.bindFramebuffer(O.READ_FRAMEBUFFER,C),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,L);for(let bi=0;bi<Mt;bi++)hn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,V,ie+bi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,V),Ln?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,gt,Ie+bi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,gt),V!==0?O.blitFramebuffer(Rt,Wt,Rt+Et,Wt+dt,Tt,ne,Tt+Et,ne+dt,O.COLOR_BUFFER_BIT,O.NEAREST):Ln?O.copyTexSubImage3D(At,gt,Tt,ne,Ie+bi,Rt,Wt,Et,dt):O.copyTexSubImage2D(At,gt,Tt,ne,Rt,Wt,Et,dt);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ln?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(At,gt,Tt,ne,Ie,Et,dt,Mt,me,Xe,xe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(At,gt,Tt,ne,Ie,Et,dt,Mt,me,xe.data):O.texSubImage3D(At,gt,Tt,ne,Ie,Et,dt,Mt,me,Xe,xe):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,Tt,ne,Et,dt,me,Xe,xe.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,Tt,ne,xe.width,xe.height,me,xe.data):O.texSubImage2D(O.TEXTURE_2D,gt,Tt,ne,Et,dt,me,Xe,xe);pt.pixelStorei(O.UNPACK_ROW_LENGTH,ii),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Dn),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,ua),gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(At),pt.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){z=0,k=0,et=null,pt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var pl=s=>new Ct(s),es=(s,t,e)=>pl(s).lerp(pl(t),e);function dl(s,t=.0016,e=1183243){let i=new Ne({color:e,side:Ee});return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * `+t.toFixed(4)+";")},new Pt(s,i)}function Td(s,t,e,i,n=22){let r=[],a=[];for(let o=0;o<=n;o++){let l=o/n,c=t/2-l*t;if(s==="dao"){let u=e*(1+.28*Math.min(1,l/.82)),f=i*(1-.45*l),p=-.05*t*l*l,d=l<.82?0:Math.pow((l-.82)/(1-.82),1.35),x=-u*.5+p,g=u*.5+p-d*u*.96,m=x+(g-x)*.62,v=f*(1-d*.85);r.push([[0,g,c],[v*.5,m,c],[v*.5,x,c],[-v*.5,x,c],[-v*.5,m,c]]),a.push([1,.35,.1,.1,.35])}else{let u=l<.9?0:(l-.9)/.09999999999999998,f=e*(1-.2*Math.min(l,.9))*(1-u),p=i*(1-.35*l)*(1-u*.9);r.push([[0,f*.5,c],[p*.5,0,c],[0,-f*.5,c],[-p*.5,0,c]]),a.push([1,0,1,0])}}return{R:r,Cc:a,N:n}}function $c(s,t,e,i,n=1){let r=[],a=[],o=[],l=s[0].length,c=s.length;s.forEach((u,f)=>u.forEach((p,d)=>{r.push(...p),a.push(t[f][d])}));for(let u=0;u<c-1;u++)for(let f=0;f<l;f++){let p=u*l+f,d=u*l+(f+1)%l,x=p+l,g=d+l;o.push(p,d,x,d,g,x)}if(i){let u=r.length/3;r.push(...i),a.push(n);for(let f=0;f<l;f++)o.push((c-1)*l+f,(c-1)*l+(f+1)%l,u)}if(e){let u=r.length/3;r.push(...e),a.push(n);for(let f=0;f<l;f++)o.push((f+1)%l,f,u)}let h=new ge;return h.setAttribute("position",new Jt(r,3)),h.setAttribute("edge",new Jt(a,1)),h.setIndex(o),h.computeVertexNormals(),h}var fl=s=>{let t=0,e=0,i=0;return s.forEach(n=>{t+=n[0],e+=n[1],i+=n[2]}),[t/s.length,e/s.length,i/s.length]};function mb(s,t,e,i){let{R:n,Cc:r,N:a}=Td(s,t,e,i),o=fl(n[a]);return $c(n,r,null,[o[0],o[1],-t/2-.004])}function gb(s,t,e,i,n){let{R:r,Cc:a,N:o}=Td(s,t,e,i),l=Math.max(2,Math.min(o-3,Math.round(n*o))),c=[.011,-.004,.007,-.009,.004],h=r[l].map((S,w)=>[S[0],S[1],S[2]-c[w%c.length]]),u=r[l].map((S,w)=>[S[0],S[1],S[2]-c[w%c.length]+.0015]),f=r.slice(0,l).concat([h]),p=a.slice(0,l+1),d=$c(f,p,null,fl(h).map((S,w)=>w===2?S+.003:S),.5),x=t/2-r[l][0][2];d.translate(0,0,x/2-t/2);let g=[u].concat(r.slice(l+1)),m=a.slice(l),v=fl(r[o]),y=$c(g,m,fl(u).map((S,w)=>w===2?S-.003:S),[v[0],v[1],-t/2-.004],.5),b=(r[l][0][2]+-t/2)/2;return y.translate(0,0,-b),{keep:d,Lk:x,frag:y,fragZ:b}}function xb(s,t){let e=new Is;e.moveTo(-s,-.01),e.quadraticCurveTo(-s*.55,.004,0,.012),e.quadraticCurveTo(s*.55,.004,s,-.01),e.quadraticCurveTo(s*.98,-.019,s*.82,-.014),e.quadraticCurveTo(s*.4,-.004,0,-.012),e.quadraticCurveTo(-s*.4,-.004,-s*.82,-.014),e.quadraticCurveTo(-s*.98,-.019,-s,-.01);let i=new Dr(e,{depth:t,bevelEnabled:!0,bevelThickness:.002,bevelSize:.0015,bevelSegments:2,curveSegments:10});return i.applyMatrix4(new Dt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),i.translate(-t/2,0,0),i}function bb(s,t){let e=document.createElement("canvas");e.width=64,e.height=128;let i=e.getContext("2d");i.fillStyle="#"+pl(s).getHexString(),i.fillRect(0,0,64,128),i.strokeStyle="#"+pl(t).getHexString(),i.lineWidth=9;for(let r=-128;r<256;r+=22)i.beginPath(),i.moveTo(0,r),i.lineTo(64,r+40),i.stroke(),i.beginPath(),i.moveTo(64,r),i.lineTo(0,r+40),i.stroke();i.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<128;r+=22)i.fillRect(0,r+9,64,2);let n=new Ai(e);return n.colorSpace=Me,n.wrapS=n.wrapT=Si,n.repeat.set(2,2.2),n}function Ad(s={}){if(s.kind==="branch")return vb(s);let t=s.kind||"jian",e=s.len||.46,i=s.w||(t==="dao"?.036:.026),n=e+.045,r=new Oe,a=s.blade||14673646,o=s.guard||9071150,l=s.grip||3806482,c=mb(t,n,i,t==="dao"?.0085:.0065),h=es(a,2764856,s.ink?.2:.55),u=es(a,16777215,s.ink?.25:.6),f=new $e({color:16777215,flatShading:!0,shininess:95,specular:s.ink?8417440:15266047,emissive:es(a,0,.82)});f.onBeforeCompile=M=>{M.uniforms.uDark={value:h},M.uniforms.uLight={value:u},M.vertexShader=`attribute float edge; varying float vEdge;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEdge = edge;`),M.fragmentShader=`uniform vec3 uDark; uniform vec3 uLight; varying float vEdge;
`+M.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( mix(uDark, uLight, smoothstep(0.15, 0.95, vEdge)), opacity );")};let p=new Pt(c,f);p.position.z=-(.052+n/2);let d=dl(c,.0014);d.position.copy(p.position),r.add(p,d);let x;if(t==="dao"){let M=new hi(.03,.03,.008,28);M.rotateX(Math.PI/2),M.scale(.78,1,1),x=new Pt(M,new $e({color:o,shininess:60,specular:8939093}));let R=new Pt(new Ls(.03,.0025,6,28),new $e({color:es(o,14200928,.6),shininess:80}));R.scale.set(.78,1,1),x.add(R),r.add(dl(M,.0012).translateZ(-.05))}else{let M=xb(Math.max(.034,i*1.6),.016);x=new Pt(M,new $e({color:o,shininess:70,specular:16769184})),r.add(dl(M,.0012).translateZ(-.05))}x.position.z=-.05,r.add(x);let g=.105,m=new hi(.0098,.0108,g,14,1);m.rotateX(Math.PI/2),m.scale(.82,1,1);let v=new Pt(m,new $e({map:bb(l,es(l,0,.45)),shininess:12}));r.add(v);let y=new $e({color:es(o,14200928,.4),shininess:80,specular:16771248});for(let M of[-.043,.048]){let R=new Pt(new hi(.0118,.0118,.008,14),y);R.rotation.x=Math.PI/2,R.scale.set(.82,1,1),R.position.z=M,r.add(R)}let b;if(t==="dao")b=new Pt(new Ls(.014,.0035,8,20),y),b.rotation.y=Math.PI/2,b.position.z=.068;else{let M=[[0,0],[.011,.001],[.0135,.007],[.012,.013],[.006,.018],[0,.019]].map(A=>new it(A[0],A[1])),R=new Nr(M,16);R.rotateX(Math.PI/2),R.scale(.85,1,1),b=new Pt(R,y),b.position.z=.052}r.add(b);let S=new Ce;S.position.z=t==="dao"?.082:.072,r.add(S);let w=t==="dao"?.0085:.0065;return{group:r,blade:p,len:e,L:n,anchor:S,snap:M=>{let R=gb(t,n,i,w,M);p.geometry.dispose(),p.geometry=R.keep,d.geometry=R.keep;let A=p.position.z;return p.position.z=d.position.z=-(.052+R.Lk/2),{frag:R.frag,fragZ:R.fragZ,oldZ:A,Lk:R.Lk,mat:f}},tassel:s.tassel===void 0?t==="jian"?11019804:null:s.tassel}}function vb(s){let t=s.len||.5,e=t+.045,i=new Oe,n=new $e({color:s.bark||3877410,shininess:6,flatShading:!0}),r=[];for(let m=0;m<=8;m++){let v=m/8;r.push(new P(Math.sin(v*5.1)*.012*v,Math.sin(v*3.3+1)*.016*v,.07-v*(e+.12)))}let a=new Vn(r),o=(m,v,y,b=28)=>{let S=new Ur(m,b,1,6,!1),w=S.attributes.position,_=new P;for(let M=0;M<w.count;M++){let R=Math.floor(M/7)/b,A=m.getPointAt(Math.min(1,R));_.fromBufferAttribute(w,M).sub(A).multiplyScalar(v+(y-v)*R).add(A),w.setXYZ(M,_.x,_.y,_.z)}return S.computeVertexNormals(),S},l=o(a,.013,.0035);i.add(new Pt(l,n),dl(l,.0012));let c=new $e({color:s.petal||16239060,shininess:4,side:de,emissive:3806752}),h=new $e({color:16774133,shininess:4,side:de,emissive:2759196}),u=new Ne({color:15911244}),f=new yn(.0125,12);f.scale(1,.85,1),f.translate(0,.0125,0);let p=(m,v,y,b)=>{let S=new Oe;for(let _=0;_<5;_++){let M=new Pt(f,y);M.rotation.z=_*Math.PI*.4,S.add(M)}let w=new Pt(new Ri(.0045,6,4),u);w.position.z=.002,S.add(w),S.position.copy(m),S.scale.setScalar(v),S.lookAt(m.clone().add(b)),i.add(S)},d=(m,v)=>{let y=new Pt(new Ri(.0075,8,6),v);y.scale.set(1,1,1.3),y.position.copy(m),i.add(y)};for(let[m,v,y,b]of[[.42,1,.6,.11],[.68,-.8,.9,.09]]){let S=a.getPointAt(m),w=new Vn([S,S.clone().add(new P(v*b*.4,y*b*.5,-b*.5)),S.clone().add(new P(v*b*.7,y*b,-b))]),_=o(w,.005,.0016,10);i.add(new Pt(_,n)),p(w.getPointAt(1),1.05,c,new P(v,y,.2)),d(w.getPointAt(.55),c)}for(let[m,v,y,b]of[[.24,1,[.9,-.3],h],[.38,.85,[-.6,-.7],c],[.55,1.05,[-.7,.6],c],[.66,.8,[.8,-.5],h],[.8,.95,[.6,.8],h],[.93,.8,[-.4,.9],c]]){let S=a.getPointAt(m);p(S.clone().add(new P(y[0]*.011,y[1]*.011,0)),v,b,new P(y[0],y[1],.3))}d(a.getPointAt(.18).add(new P(.006,.004,0)),c),d(a.getPointAt(.99),c);let x=new Ce;x.position.z=-(.052+e/2),i.add(x);let g=new Ce;return g.position.z=.072,i.add(g),{group:i,blade:x,len:t,L:e,anchor:g,tassel:null,snap:null}}var ml=class{constructor(t,e,i,n=1){this.root=t,this.anchor=e,this.n=4,this.seg=.026*n,this.p=[],this.q=[],this.init=!1,this.g=new Oe,t.add(this.g);let r=new $e({color:es(i,0,.25),shininess:20});this.links=[];let a=new hi(.0022,.0022,1,5);for(let h=0;h<this.n;h++){let u=new Pt(a,r);this.g.add(u),this.links.push(u)}let o=new Pt(new Ri(.0055,8,6),new $e({color:14200928,shininess:70})),l=new Mr(.011,.05,10,1,!0);l.translate(0,-.025,0);let c=new Pt(l,new $e({color:i,side:de,shininess:10}));this.end=new Oe,this.end.add(o,c),this.g.add(this.end),this.tmp=new P,this.up=new P(0,1,0),this.inv=new Dt}update(t,e){if(this.g.visible=e,!e){this.init=!1;return}let i=this.anchor.getWorldPosition(this.tmp).clone();if(!this.init){for(let o=0;o<=this.n;o++)this.p[o]=i.clone().add(new P(0,-this.seg*o,0)),this.q[o]=this.p[o].clone();this.init=!0}if(this.p[0].copy(i),this.q[0].copy(i),t>0){let o=Math.min(t,.03333333333333333);for(let l=1;l<=this.n;l++){let c=this.p[l],h=c.clone().sub(this.q[l]).multiplyScalar(.9);this.q[l].copy(c),c.add(h),c.y-=9.8*o*o}}for(let o=0;o<3;o++)for(let l=1;l<=this.n;l++){let c=this.p[l-1],h=this.p[l],u=h.clone().sub(c),f=u.length()||1e-6;h.copy(c).addScaledVector(u,this.seg/f)}this.root.updateMatrixWorld(),this.inv.copy(this.root.matrixWorld).invert();let n=this.p.map(o=>o.clone().applyMatrix4(this.inv));for(let o=0;o<this.n;o++){let l=n[o],c=n[o+1],h=this.links[o],u=c.clone().sub(l),f=u.length();h.position.copy(l).add(c).multiplyScalar(.5),h.scale.set(1,f,1),h.quaternion.setFromUnitVectors(this.up,u.normalize())}let r=n[this.n],a=r.clone().sub(n[this.n-1]).normalize();this.end.position.copy(r),this.end.quaternion.setFromUnitVectors(this.up.clone().negate(),a)}};var aa=s=>typeof s=="string"?Uint8Array.from(atob(s),t=>t.charCodeAt(0)):s,Gi=(s,t)=>{let e=aa(t);return new s(e.buffer,e.byteOffset,e.byteLength/s.BYTES_PER_ELEMENT)},Ks=4;function Rd(s,t,e,i,n,r,a){let o=h=>{if(i===1)h=(h%(t-1)+(t-1))%(t-1);else for(;h<0||h>=t;)h=h<0?-h:2*(t-1)-h;return h},l=new Float32Array(s.length),c=new Float32Array(t);for(let h=0;h<t;h++){let u=o(h-1)*e,f=o(h+1)*e,p=0;for(let d=0;d<e;d++)p+=(s[f+d]-s[u+d])**2;c[h]=Math.sqrt(p)/2}for(let h=0;h<t;h++){let u=Math.min(1,c[h]/n),f=a+(r-a)*u,p=Math.ceil(f*2.5),d=0;for(let x=0;x<e;x++)l[h*e+x]=0;for(let x=-p;x<=p;x++){let g=Math.exp(-.5*(x/f)**2),m=o(h+x)*e;d+=g;for(let v=0;v<e;v++)l[h*e+v]+=s[m+v]*g}for(let x=0;x<e;x++)l[h*e+x]/=d}if(i===1)for(let h=0;h<e;h++)l[(t-1)*e+h]=l[h];return l}function Cd(s,t,e,i){let n=(t-1)*Ks+1,r=new Float32Array(n*e),a=o=>i===1?(o%(t-1)+(t-1))%(t-1):Math.max(0,Math.min(t-1,o));for(let o=0;o<t-1;o++)for(let l=0;l<Ks;l++){let c=l/Ks,h=c*c,u=h*c,f=a(o-1)*e,p=o*e,d=a(o+1)*e,x=a(o+2)*e,g=(o*Ks+l)*e;for(let m=0;m<e;m++)r[g+m]=.5*(2*s[p+m]+(-s[f+m]+s[d+m])*c+(2*s[f+m]-5*s[p+m]+4*s[d+m]-s[x+m])*h+(-s[f+m]+3*s[p+m]-3*s[d+m]+s[x+m])*u)}for(let o=0;o<e;o++)r[(n-1)*e+o]=s[(t-1)*e+o];return r}function Pd(s){for(let t=0;t<s.length;t+=4){let e=Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1;s[t]/=e,s[t+1]/=e,s[t+2]/=e,s[t+3]/=e}return s}function Dd(s,t){let e={},i=typeof window<"u"&&window.__rawClips;for(let n in s){let r=s[n],a=[],o=r.frames,l=r.loop||0,c=i?o:(o-1)*Ks+1,h=new Float32Array(c);for(let u=0;u<c;u++)h[u]=u/(i?r.fps:r.fps*Ks);for(let u in r.rot){let f=Gi(Int16Array,r.rot[u]),p=new Float32Array(f.length);for(let d=0;d<f.length;d++)p[d]=f[d]/32767;for(let d=4;d<p.length;d+=4)if(p[d]*p[d-4]+p[d+1]*p[d-3]+p[d+2]*p[d-2]+p[d+3]*p[d-1]<0)for(let x=0;x<4;x++)p[d+x]=-p[d+x];i||(p=Pd(Cd(Pd(Rd(p,o,4,l,.035,.55,1.6)),o,4,l))),a.push(new Sn(u+".quaternion",h,p))}if(r.tr&&r.tr.Root){let u=Gi(Float32Array,r.tr.Root),f=new Float32Array(u.length);for(let p=0;p<u.length;p+=3)f[p]=u[p]-t[0],f[p+1]=u[p+1]-t[1],f[p+2]=u[p+2]-t[2];i||(f=Cd(Rd(f,o,3,l,.02,.6,1.4),o,3,l)),a.push(new qn("RootDelta.position",h,f))}e[n]=new Xn(n,(o-1)/r.fps,a),e[n].meta={loop:l,hit:r.hit||[],reach:r.reach||0,pos:r.pos||[],rm:r.rm||null,fps:r.fps}}return e}function _b(s,t,e,i){let n=s.names.indexOf(i);if(n<0||!s.ibm)return null;let r=new Dt().fromArray(s.ibm,n*16),a=r.clone().invert(),o=aa(s.jo),l=aa(s.we),c=new Ht().setFromMatrix4(r),h=new P,u=[],f=[],p=new P;for(let L=0;L<s.n;L++){let z=0;for(let k=0;k<4;k++)o[L*4+k]===n&&(z+=l[L*4+k]);z<128||(h.set(t[L*3],t[L*3+1],t[L*3+2]).applyMatrix4(r),u.push(L),f.push(h.clone()),p.add(h))}if(u.length<30)return null;let d=p.clone().divideScalar(u.length).normalize(),x=new P(0,1,0).applyMatrix3(c),g=x.addScaledVector(d,-x.dot(d)).normalize(),m=new P(0,0,1).applyMatrix3(c),v=new P().crossVectors(d,g).normalize();v.dot(m)<0&&v.negate();let y=0,b=f.map(L=>{let z=L.dot(d);return z>y&&(y=z),z}),S=.47*y,w=.73*y,_=.012*y/.12,M=f.filter((L,z)=>b[z]<S).map(L=>L.dot(g)).sort((L,z)=>L-z),R=M.length?M[M.length>>1]:0,A=L=>(L=Math.max(0,Math.min(1,L)),L*L*(3-2*L)),D=new Ht().setFromMatrix4(a),U=new P,B=(L,z,k,et)=>{let W=L.dot(d),X=A((W-(k-_))/(2*_));if(X<=0)return;let $=et*X,bt=Math.cos($),Lt=Math.sin($),j=W-k,ft=L.dot(g)-R;L.addScaledVector(d,j*bt+ft*Lt-j).addScaledVector(g,-j*Lt+ft*bt-ft);let St=z.dot(d),Nt=z.dot(g);z.addScaledVector(d,St*bt+Nt*Lt-St).addScaledVector(g,-St*Lt+Nt*bt-Nt)};u.forEach((L,z)=>{let k=f[z];U.set(e[L*3],e[L*3+1],e[L*3+2]).applyMatrix3(c).normalize(),B(k,U,w,1.75),B(k,U,S,1.4),k.applyMatrix4(a),t[L*3]=k.x,t[L*3+1]=k.y,t[L*3+2]=k.z,U.applyMatrix3(D).normalize(),e[L*3]=U.x,e[L*3+1]=U.y,e[L*3+2]=U.z});let C=(w-S)*.5;return{c:d.clone().multiplyScalar(S+C*.25).addScaledVector(g,R-C*.95),f:d,d:g,t:v,L:y}}var Id=(()=>{let t=new Uint8Array(256),e=(n,r,a)=>{let o=Math.max(0,Math.min(1,(a-n)/(r-n)));return o*o*(3-2*o)};for(let n=0;n<64;n++){let r=n/63,a=255*(.16+.5*e(.46,.56,r)+.34*e(.7,.82,r));t.set([a,a,a,255],n*4)}let i=new Oi(t,64,1,oi);return i.minFilter=i.magFilter=Le,i.needsUpdate=!0,i})(),rn={rim:{value:new P(.8,.8,.85)},rimDir:{value:new P(-.5,.5,-.6)},px:{value:new it(1/960,1/540)},line:{value:1.5}};function yb(s,t,e){let i=new Map,n=new Uint32Array(e),r=[];for(let o=0;o<e;o++){let l=s[o*3]*4294967296+s[o*3+1]*65536+s[o*3+2],c=i.get(l);c===void 0&&(c=r.length/3,i.set(l,c),r.push(0,0,0)),n[o]=c;for(let h=0;h<3;h++)r[c*3+h]+=t[o*3+h]}let a=new Float32Array(e*3);for(let o=0;o<e;o++){let l=n[o]*3,c=Math.hypot(r[l],r[l+1],r[l+2])||1;for(let h=0;h<3;h++)a[o*3+h]=r[l+h]/c}return a}var Mb=new ve().setFromAxisAngle(new P(1,0,0),-.16),Sb=new ve().setFromAxisAngle(new P(1,0,0),-.12),gl=class{constructor(t,e,i={}){let n=t,r=new ge,a=Gi(Uint16Array,n.pos),o=new Float32Array(n.n*3);for(let C=0;C<n.n;C++)for(let L=0;L<3;L++)o[C*3+L]=n.min[L]+a[C*3+L]/65535*(n.max[L]-n.min[L]);let l=Gi(Int8Array,n.nor),c=new Float32Array(n.n*3);for(let C=0;C<c.length;C++)c[C]=l[C]/127;let h=i.sword&&(i.sword.len||.46)>.05,u=h&&i.fist!==!1?_b(n,o,c,"RightHand"):null;r.setAttribute("position",new ae(o,3)),r.setAttribute("normal",new ae(c,3)),r.setAttribute("uv",new ae(Gi(Uint16Array,n.uv),2,!0)),r.setAttribute("skinIndex",new ae(new Uint16Array(aa(n.jo)),4)),r.setAttribute("skinWeight",new ae(Gi(Uint8Array,n.we),4,!0)),r.setIndex(new ae(n.idx32?Gi(Uint32Array,n.idx):Gi(Uint16Array,n.idx),1));let f=n.names.map(C=>{let L=new Rs;return L.name=C,L});n.names.forEach((C,L)=>{let z=n.rest[L],k=f[L];k.position.set(z[0],z[1],z[2]),k.quaternion.set(z[3],z[4],z[5],z[6]),k.scale.set(z[7],z[8],z[9]),n.parent[L]>=0&&f[n.parent[L]].add(k)});let p=n.ibm?n.names.map((C,L)=>new Dt().fromArray(n.ibm,L*16)):void 0;this.skeleton=new Cs(f,p),this.root=new Oe,this.lean=new Oe,this.root.add(this.lean),this.rootDelta=new Oe,this.rootDelta.name="RootDelta",this.lean.add(this.rootDelta),f.filter((C,L)=>n.parent[L]<0).forEach(C=>this.rootDelta.add(C));let x=i.ink;this.mat=new Or(x?{color:1512207,gradientMap:Id}:{map:e,gradientMap:Id,side:de}),!x&&e&&(e.colorSpace=Me,e.flipY=!1);let g=this.drag={value:new P},m=i.hem===void 0?.12:i.hem,v=this.hangU={a:{value:new P},l:{value:new P},r:{value:new P}},y=new Float32Array(n.n*3);if(n.cloth){let C=aa(n.cloth);for(let L=0;L<n.n;L++)y[L*3]=C[L*3]/255,y[L*3+1]=C[L*3+1]/510,y[L*3+2]=C[L*3+2]/510}else for(let C=0;C<n.n;C++){let L=o[C*3],z=o[C*3+1],k=o[C*3+2],et=(W,X,$)=>{let bt=Math.max(0,Math.min(1,($-W)/(X-W)));return bt*bt*(3-2*bt)};y[C*3]=et(.52,m+.02,z)*et(m-.05,m+.01,z)*et(.05,.13,Math.hypot(L,k))}r.setAttribute("aCloth",new ae(y,3)),r.setAttribute("aSN",new ae(yb(a,c,n.n),3)),this.clothBones=n.clothBones||[null,null],this.flash={value:new oe(1,1,1,0)};let b=C=>{C.uniforms.uDrag=g,C.uniforms.uHa=v.a,C.uniforms.uSL=v.l,C.uniforms.uSR=v.r,C.vertexShader=`attribute vec3 aCloth;
uniform vec3 uDrag, uHa, uSL, uSR;
`+C.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed += uDrag * aCloth.x + uHa * aCloth.y + (position.x > 0.0 ? uSL : uSR) * aCloth.z;`)},S=this.flash;this.mat.onBeforeCompile=C=>{b(C),Object.assign(C.uniforms,{uRim:rn.rim,uRimD:rn.rimDir,uFl:S}),C.fragmentShader=`uniform vec3 uRim, uRimD; uniform vec4 uFl;
`+C.fragmentShader.replace("#include <opaque_fragment>",`float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); float rs = clamp(dot(normal, uRimD) * .8 + .35, 0.0, 1.0); outgoingLight += uRim * (.25 + diffuseColor.rgb) * smoothstep(.42, .62, fr * rs + fr * fr * .12); outgoingLight = mix(outgoingLight, uFl.rgb * (.35 + diffuseColor.rgb * .45 + fr * 1.1), uFl.w);
#include <opaque_fragment>`)},this.mesh=new $i(r,this.mat),this.mesh.bind(this.skeleton,new Dt),this.mesh.frustumCulled=!1,this.root.add(this.mesh);let w=C=>{if(!C)return r;let L=new ge;return Object.keys(r.attributes).forEach(z=>L.setAttribute(z,r.attributes[z])),L.setIndex(new ae(n.idx32?Gi(Uint32Array,C):Gi(Uint16Array,C),1)),L},_=new Ne(x?{color:8002580,side:Ee}:{map:e,color:2760476,side:Ee});_.onBeforeCompile=C=>{b(C),C.uniforms.uPx=rn.px,C.uniforms.uLn=rn.line,C.vertexShader=`attribute vec3 aSN; uniform vec2 uPx; uniform float uLn;
`+C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        vec3 vn = normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz); vec2 on = normalize((projectionMatrix * vec4(vn, 0.0)).xy / uPx + 1e-5); float wd = uLn * clamp(1.9 / max(.5, -mvPosition.z) + .28, .55, 1.5);
        gl_Position.xy += on * uPx * 2.0 * wd * gl_Position.w; gl_Position.z += .00035 * gl_Position.w;`)},this.outline=new $i(w(n.lod&&n.lodL),_),this.outline.bind(this.skeleton,new Dt),this.outline.frustumCulled=!1,this.root.add(this.outline);let M=new $i(w(n.lod&&n.lodS),new Ne({colorWrite:!1,depthWrite:!1}));M.bind(this.skeleton,new Dt),M.frustumCulled=!1,M.castShadow=!0;let R=new Ns({side:de});R.onBeforeCompile=b,M.customDepthMaterial=R,this.caster=M,this.root.add(M),this.subs=[this.outline.geometry,M.geometry].filter(C=>C!==r),this.ghosts=[],this.ghostCol=i.ghost||10475775,this.ghostGeo=r,this.ghostInv=this.skeleton.boneInverses,this.mixer=new qr(this.lean),this.actions={},this.cur=null,this.bone=Object.fromEntries(f.map(C=>[C.name,C])),this.height=n.max[1]-n.min[1];let A=Ad(i.sword||{}),D=A.group,U=A.blade,B=A.len;if(u){let C=i.tilt===void 0?1:i.tilt,L=u.t.clone().multiplyScalar(Math.cos(C)).addScaledVector(u.f,Math.sin(C)).normalize(),z=L.clone().negate(),k=u.f.clone().addScaledVector(L,-u.f.dot(L)).normalize(),et=new P().crossVectors(k,z);D.quaternion.setFromRotationMatrix(new Dt().makeBasis(et,k,z)),D.position.copy(u.c)}else D.position.set(-.035,-.012,0);this.sword=D,this.blade=U,this.swordLen=B+.045,this.grip=u,this.bone.RightHand&&this.bone.RightHand.add(D),this.tassel=h&&A.tassel?new ml(this.root,A.anchor,A.tassel):null,this.S=A,this.tip=new P,this.base=new P,this.lf=[],this.aim=0,this.x=0,this.z=0,this.face=1,this.kx=0,this.kv=0,this.kz=0,this.kzv=0,this.tilt=0,this.tiltV=0}ghost(t,e=.3,i=.2){let n=this.ghosts.find(o=>o.t>=o.ttl);if(!n){if(this.ghosts.length>=7)return;let o=new Ne({color:this.ghostCol,transparent:!0,opacity:0,depthWrite:!1,blending:Ci});o.onBeforeCompile=h=>{h.vertexShader=`varying vec3 vGN, vGV;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vGN = normalize(normalMatrix * objectNormal); vGV = -mvPosition.xyz;`),h.fragmentShader=`varying vec3 vGN, vGV;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a *= .25 + 2.4 * pow(1.0 - abs(dot(normalize(vGN), normalize(vGV))), 1.6);`)};let l=new Cs(this.skeleton.bones,this.ghostInv);l.update=()=>{},l.computeBoneTexture();let c=new $i(this.outline.geometry,o);c.bind(l,new Dt),c.bindMode="detached",c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=-1,n={me:c,sk:l,t:1,ttl:0},this.ghosts.push(n),t.add(c)}let r=n.sk.boneMatrices,a=new Dt;this.skeleton.bones.forEach((o,l)=>{a.multiplyMatrices(o.matrixWorld,this.ghostInv[l]),a.toArray(r,l*16)}),n.sk.boneTexture.needsUpdate=!0,n.t=0,n.ttl=e,n.op=i,n.me.visible=!0}shroud(t,e,i=.6){let n=this.shU={uAmp:{value:i},uK:{value:0},uT:{value:0},uHot:{value:new Ct(e)}},r=new Ne({color:t,side:Ee,transparent:!0,depthWrite:!1,blending:Ci});r.onBeforeCompile=o=>{Object.assign(o.uniforms,n);let l=`float hh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;o.vertexShader=`attribute vec3 aSN; uniform float uK, uT; varying vec3 vSP; varying float vRise, vFc;
`+l+o.vertexShader.replace("#include <project_vertex>",`vec4 sn = vec4(aSN, 0.0);
        #ifdef USE_SKINNING
          sn = skinMatrix * vec4(aSN, 0.0);
        #endif
        float q = vn(transformed * vec3(9.0, 5.0, 9.0) + vec3(20.0, 20.0 - uT * 5.0, 20.0)), q2 = vn(transformed * vec3(21.0, 11.0, 21.0) + vec3(40.0, 40.0 - uT * 9.0, 40.0)); vRise = q;
        transformed += normalize(sn.xyz + 1e-5) * (.006 + .040 * q * q + .014 * q2) * min(uK, 1.4) + vec3(0.0, (.02 + .16 * q * q * q2) * uK, 0.0); vSP = transformed;
        #include <project_vertex>
        vFc = dot(normalize((modelViewMatrix * vec4(sn.xyz, 0.0)).xyz + 1e-5), normalize(mvPosition.xyz));
        gl_Position.z += .012 * gl_Position.w / max(1.0, -mvPosition.z);`),o.fragmentShader=`uniform float uK, uT, uAmp; uniform vec3 uHot; varying vec3 vSP; varying float vRise, vFc;
`+l+o.fragmentShader.replace("#include <opaque_fragment>",`float n = vn(vSP * vec3(16.0, 7.0, 16.0) + vec3(9.0, 60.0 - uT * 7.0, 9.0)); float al = smoothstep(.25, .75, n + .25) * (1.0 - vRise * .55) * min(uK, 1.3) * smoothstep(.02, .5, vFc) * 1.35; outgoingLight = mix(uHot, diffuse, smoothstep(.15, .6, vRise)) * al * uAmp; diffuseColor.a = 1.0;
#include <opaque_fragment>`)};let a=this.shell=new $i(this.outline.geometry,r);return a.bind(this.skeleton,new Dt),a.frustumCulled=!1,a.renderOrder=2,a.visible=!1,this.root.add(a),n}setClips(t){let e=new Set;for(let i in t){let n=this.mixer.clipAction(t[i]);n.clampWhenFinished=!0,n.setLoop(t[i].meta.loop===2?sl:t[i].meta.loop?nl:il,1/0),this.actions[i]=n,t[i].tracks.forEach(r=>e.add(r.name.split(".")[0]))}this.chan=[...e].map(i=>{let n=i==="RootDelta"?this.rootDelta:this.bone[i];if(!n)return null;let r=i!=="RootDelta";return{o:n,isQ:r,lift:i==="Neck"?Mb:i==="Head"?Sb:null,lim:i==="Head"?.9:i==="Neck"?.62:0,clip:r?n.quaternion.clone():n.position.clone(),out:r?n.quaternion.clone():n.position.clone(),pre:r?n.quaternion.clone():n.position.clone(),prev:r?n.quaternion.clone():n.position.clone(),ax:new P,c:null}}).filter(Boolean),this.it={t:0,T:0},this.lastDt=1/60}play(t,e=.15,i=1,n=0){let r=this.actions[t];if(!r)return null;let a=this.cur,o=e>0&&a&&this.chan?Math.min(.42,Math.max(.1,e*1.6)):0;return a&&a!==r&&a.stop(),r.reset(),r.time=n,r.setEffectiveTimeScale(i),r.setEffectiveWeight(1),r.play(),this.cur=r,this.curName=t,o&&!this.sampling?this.inertialize(r,n,i,o):this.it&&(this.it.T=0,this.velOK=!1,this.velN=0),r}inertialize(t,e,i,n){let r=.016666666666666666,a=this.chan,o=[],l=[],c=y=>a.forEach((b,S)=>{y[S]=b.isQ?b.o.quaternion.clone():b.o.position.clone()});t.time=e,this.mixer.update(0),c(o),t.time=e+r*i,this.mixer.update(0),c(l),t.time=e,this.mixer.update(0);let h=new ve,u=new P,f=new P,p=Math.max(1/240,this.lastDt),d=(y,b,S,w)=>{h.copy(y).multiply(b.clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w)),M=2*Math.acos(Math.min(1,h.w));return _<1e-6?w.set(0,0,0):w.set(h.x/_,h.y/_,h.z/_).multiplyScalar(M/S)};a.forEach((y,b)=>{let S,w;if(y.isQ){h.copy(y.pre).multiply(o[b].clone().invert()),h.w<0&&(h.x=-h.x,h.y=-h.y,h.z=-h.z,h.w=-h.w);let _=Math.sqrt(1-Math.min(1,h.w*h.w));if(S=2*Math.acos(Math.min(1,h.w)),_<1e-6||S<1e-5){y.c=null;return}y.ax.set(h.x/_,h.y/_,h.z/_),d(y.pre,y.prev,p,u),d(l[b],o[b],r,f),w=u.sub(f).dot(y.ax)}else{let _=y.pre.clone().sub(o[b]);if(S=_.length(),S<1e-6){y.c=null;return}y.ax.copy(_).divideScalar(S),w=y.pre.clone().sub(y.prev).divideScalar(p).sub(l[b].clone().sub(o[b]).divideScalar(r)).dot(y.ax)}y.c={x0:S,v0:w}});let x=0,g=0;a.forEach(y=>{y.c&&y.isQ&&(x+=y.c.x0,g+=y.c.v0)});let m=this.velOK&&x>1e-6?Math.min(0,Math.max(-5/n,g/x)):0,v=Math.max(0,(-8*m*n-20)/(n*n));a.forEach(y=>{if(!y.c)return;let b=y.c.x0,S=m*b,w=v*b;y.c={x0:b,v0:S,a0:w,T:n,A:-(w*n*n+6*S*n+12*b)/(2*n**5),B:(3*w*n*n+16*S*n+30*b)/(2*n**4),C:-(3*w*n*n+12*S*n+20*b)/(2*n**3)}}),this.it.t=0,this.it.T=n}pose(t){let e=this.it,i=this.sampling&&this.sampleIt!==void 0,n=e.T>0&&(!this.sampling||i),r=i?Math.max(0,this.sampleIt):e.t,a=this._qo||(this._qo=new ve);for(let o of this.chan){let l=o.o,c=o.isQ?l.quaternion:l.position;c.equals(o.out)||o.clip.copy(c),o.prev.copy(o.pre);let h=0;if(n&&o.c){let u=o.c;r<u.T&&(h=((((u.A*r+u.B)*r+u.C)*r+u.a0/2)*r+u.v0)*r+u.x0)}if(o.isQ){if(h?(a.setFromAxisAngle(o.ax,h),o.pre.copy(a).multiply(o.clip)):o.pre.copy(o.clip),c.copy(o.pre),o.lift&&c.multiply(o.lift),o.lim){let u=Math.min(1,Math.abs(c.w)),f=2*Math.acos(u);if(f>o.lim){let p=o.lim+(f-o.lim)*.25,d=Math.sin(p/2)/(Math.sin(f/2)||1),x=c.w<0?-1:1;c.set(c.x*d*x,c.y*d*x,c.z*d*x,Math.cos(p/2))}}}else o.pre.copy(o.clip),h&&o.pre.addScaledVector(o.ax,h),c.copy(o.pre);o.out.copy(c)}n&&!this.sampling&&(e.t+=t,e.t>=e.T&&(e.T=0)),t>0&&(this.lastDt=t,this.velN=(this.velN||0)+1,this.velOK=this.velN>=2)}breakSword(t=.48){if(!this.S||!this.S.snap)return null;this.root.updateMatrixWorld(!0);let e=this.blade.matrixWorld.clone(),i=this.S.snap(t);return this.swordLen=i.Lk,this.root.updateMatrixWorld(!0),{geo:i.frag,mat:i.mat,matrix:e.multiply(new Dt().makeTranslation(0,0,i.fragZ))}}kick(t){this.kv+=t}tip_(t){this.tiltV+=t}update(t){this.mixer.update(t),this.chan&&this.pose(t);let e=5.5;this.kv+=(-e*e*this.kx-2*e*this.kv)*t,this.kx+=this.kv*t;let i=8;if(this.tiltV+=(-i*i*this.tilt-2*i*this.tiltV)*t,this.tilt+=this.tiltV*t,this.root.position.set(this.x+this.kx,0,this.z),this.root.rotation.y=(this.face>0?Math.PI/2:-Math.PI/2)+this.aim,this.lean.rotation.x=-this.tilt,this.root.updateMatrixWorld(!0),!this.sampling&&this.chan&&this.feet(t),!this.sampling&&t>0){let n=this.bone.Hips,r=this._hw||(this._hw=new P);r.setFromMatrixPosition(n.matrixWorld),(!this._hl||this._hl.distanceTo(r)>.7)&&(this._hl=r.clone(),this._hv=new P);let a=95,o=11,l=Math.max(1,Math.ceil(t/.012)),c=t/l;for(let u=0;u<l;u++)this._hv.addScaledVector(r.clone().sub(this._hl),a*c).multiplyScalar(Math.max(0,1-o*c)),this._hl.addScaledVector(this._hv,c);let h=this._hl.clone().sub(r).clampLength(0,.11);h.y*=.5,this.drag.value.copy(h.applyQuaternion(this.root.getWorldQuaternion(new ve).invert()).divideScalar(this.root.scale.x||1)),this.hang(t);for(let u of this.ghosts)if(u.t<u.ttl){u.t+=t;let f=Math.min(1,u.t/u.ttl);u.me.material.opacity=u.op*(1-f)*(1-f),u.me.visible=f<1}}this.tassel&&!this.sampling&&this.tassel.update(t,this.sword.visible&&this.root.visible),this.tip.set(0,0,-this.swordLen/2).applyMatrix4(this.blade.matrixWorld),this.base.set(0,0,-this.swordLen*.02).applyMatrix4(this.blade.matrixWorld)}hang(t){let[e,i]=this.clothBones,n=P;if(!e&&!i)return;let r=this._hj||(this._hj=[[e,"a",.1,.9],[i&&"Left"+i,"l",.13,.82],[i&&"Right"+i,"r",.13,.82]].filter(u=>u[0]&&this.bone[u[0]]).map(([u,f,p,d])=>({b:this.bone[u],u:f,L:p,k:d,d:new n(0,-1,0),v:new n,p:null,pv:new n,q0:this.skeleton.boneInverses[this.skeleton.bones.indexOf(this.bone[u])]}))),a=this.root.getWorldQuaternion(this._rq||(this._rq=new ve)).invert(),o=this._w1||(this._w1=new n),l=this._w2||(this._w2=new n),c=this._w3||(this._w3=new n),h=this._m1||(this._m1=new Dt);for(let u of r){o.setFromMatrixPosition(u.b.matrixWorld),(!u.p||u.p.distanceTo(o)>.6)&&(u.p=o.clone(),u.pv.set(0,0,0)),l.copy(o).sub(u.p).divideScalar(Math.max(t,1/240)).clampLength(0,9),u.p.copy(o),u.pv.lerp(l,.6),c.set(0,-1,0).addScaledVector(u.pv,-.42),c.x+=(this.windX||0)*.5,c.normalize();let f=130,p=11,d=Math.max(1,Math.ceil(t/.01)),x=t/d;for(let g=0;g<d;g++)u.v.addScaledVector(l.copy(c).sub(u.d),f*x).multiplyScalar(Math.max(0,1-p*x)),u.d.addScaledVector(u.v,x),u.d.lengthSq()>1e-6&&u.d.normalize();l.set(0,-1,0).transformDirection(h.multiplyMatrices(u.b.matrixWorld,u.q0)),c.copy(u.d).multiplyScalar(1).sub(l).multiplyScalar(u.k),this.hangU[u.u].value.copy(c.applyQuaternion(a))}}feet(t){let e=P,i=ve,n=this.root.scale.x||1,r=this._ft||(this._ft=[0,1].map(()=>({on:!1,L:new e,o:new e,t:1}))),a=this.down||["fall","roll","leap","stagger","broad"].includes(this.curName),o=this.root.position.x;this._rx!==void 0&&Math.abs(o-this._rx)>.4&&r.forEach(h=>{h.on=!1,h.t=1}),this._rx=o;let l=this._fv||(this._fv=Array.from({length:8},()=>new e)),c=this._fq||(this._fq=Array.from({length:4},()=>new i));["Left","Right"].forEach((h,u)=>{let f=this.bone[h+"UpLeg"],p=this.bone[h+"Leg"],d=this.bone[h+"Foot"],x=r[u];if(!f||!p||!d)return;let[g,m,v,y,b,S,w,_]=l;g.setFromMatrixPosition(f.matrixWorld),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(d.matrixWorld),(x.h===void 0||v.y<x.h)&&(x.h=Math.max(.02*n,v.y));let M=v.y<x.h+.045*n,R=Math.hypot(v.x-x.L.x,v.z-x.L.z);if(a){x.on=!1,x.t=1;return}if(x.on&&(v.y>x.h+.075*n||R>.15*n)&&(x.on=!1,x.t=0,x.o.set(x.L.x-v.x,0,x.L.z-v.z),x.lift=v.y>x.h+.05*n?0:Math.min(.06,R*.35)*n),!x.on&&x.t<1&&(x.t=Math.min(1,x.t+t/.17)),!x.on&&x.t>=1&&M&&(x.on=!0,x.L.copy(v)),x.on)y.set(x.L.x,v.y,x.L.z);else if(x.t<1){let X=x.t,$=1-X*X*X*(10-15*X+6*X*X);y.copy(v).addScaledVector(x.o,$),y.y+=Math.sin(Math.PI*X)*(x.lift||0)}else return;if(y.distanceToSquared(v)<1e-7)return;let A=g.distanceTo(m),D=m.distanceTo(v);b.copy(y).sub(g);let U=b.length(),B=(A+D)*.998;if(b.divideScalar(U||1),U>B&&(U=B,y.copy(g).addScaledVector(b,U)),S.copy(m).sub(g),S.addScaledVector(b,-S.dot(b)),S.lengthSq()<1e-8)return;S.normalize();let C=Math.max(-1,Math.min(1,(A*A+U*U-D*D)/(2*A*U||1)));w.copy(g).addScaledVector(b,A*C).addScaledVector(S,A*Math.sqrt(1-C*C));let[L,z,k,et]=c;d.getWorldQuaternion(k);let W=(X,$,bt)=>{L.setFromUnitVectors($.normalize(),bt.normalize()),X.parent.getWorldQuaternion(z),X.quaternion.premultiply(z).premultiply(L).premultiply(z.invert()),X.updateMatrixWorld(!0)};W(f,_.copy(m).sub(g),b.copy(w).sub(g)),m.setFromMatrixPosition(p.matrixWorld),v.setFromMatrixPosition(d.matrixWorld),W(p,_.copy(v).sub(m),b.copy(y).sub(m)),p.getWorldQuaternion(et),d.quaternion.copy(et.invert().multiply(k)),d.updateMatrixWorld(!0),this._lc||(this._lc=this.chan.filter(X=>/^(Left|Right)(UpLeg|Leg|Foot)$/.test(X.o.name)));for(let X of this._lc)X.out.copy(X.o.quaternion)})}dispose(){(this.subs||[]).forEach(t=>t.dispose()),this.shell&&this.shell.material.dispose(),this.ghosts.forEach(t=>{t.me.removeFromParent(),t.me.material.dispose(),t.sk.dispose()}),this.mesh.geometry.dispose(),this.mat.dispose(),this.mat.map&&this.mat.map.dispose()}};var Ld="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",xl={transparent:!0,depthWrite:!1,blending:mo,blendSrc:Xr,blendDst:Hs,blendSrcAlpha:Xr,blendDstAlpha:Hs};function Vi(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let r=new Ai(n);return i&&(r.colorSpace=Me),r}var is=s=>()=>(s=(s*9301+49297)%233280)/233280,re={dot:0,spark:1,petal:2,maple:3,bamboo:4,snow:5,smoke:6,drop:7,shard:8,blossom:9},wb=()=>Vi(512,512,s=>{let t=(n,r)=>{s.save(),s.beginPath(),s.rect(n%4*128,(n>>2)*128,128,128),s.clip(),s.translate(n%4*128+64,(n>>2)*128+64),r(),s.restore()},e=(n,r)=>{let a=s.createRadialGradient(0,0,0,0,0,n);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},i=is(9);t(0,()=>{s.fillStyle=e(60,[[0,"#fff"],[.35,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128)}),t(1,()=>{s.scale(1,.2),s.fillStyle=e(60,[[0,"#fff"],[.5,"rgba(255,255,255,.9)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-320,128,640)}),t(2,()=>{let n=s.createLinearGradient(0,-50,0,50);n.addColorStop(0,"#fff"),n.addColorStop(1,"#d9a9b6"),s.fillStyle=n,s.beginPath(),s.moveTo(0,50),s.bezierCurveTo(-52,14,-34,-52,-6,-44),s.lineTo(0,-34),s.lineTo(8,-45),s.bezierCurveTo(36,-50,50,14,0,50),s.fill()}),t(3,()=>{s.fillStyle="#fff",s.beginPath();for(let n=0;n<7;n++){let r=-Math.PI/2+(n-3)*.62,a=[26,40,48,56,48,40,26][n];s.lineTo(Math.cos(r-.2)*20,Math.sin(r-.2)*20+8),s.lineTo(Math.cos(r-.07)*a*.8,Math.sin(r-.07)*a*.8+8),s.lineTo(Math.cos(r)*a,Math.sin(r)*a+8),s.lineTo(Math.cos(r+.1)*a*.72,Math.sin(r+.1)*a*.72+8)}s.lineTo(3,14),s.lineTo(4,54),s.lineTo(-3,54),s.lineTo(-3,14),s.fill(),s.strokeStyle="rgba(70,30,10,.4)",s.lineWidth=2;for(let n=1;n<6;n++){let r=-Math.PI/2+(n-3)*.62;s.beginPath(),s.moveTo(0,14),s.lineTo(Math.cos(r)*40,Math.sin(r)*40+8),s.stroke()}}),t(4,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-58,0),s.quadraticCurveTo(-10,-17,58,0),s.quadraticCurveTo(-10,15,-58,0),s.fill(),s.strokeStyle="rgba(20,50,40,.5)",s.beginPath(),s.moveTo(-56,0),s.lineTo(54,0),s.stroke()}),t(5,()=>{for(let n=0;n<6;n++){let r=(i()-.5)*26,a=(i()-.5)*26;s.save(),s.translate(r,a),s.fillStyle=e(34,[[0,"rgba(255,255,255,.85)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(6,()=>{for(let n=0;n<22;n++){s.save(),s.translate((i()-.5)*58,(i()-.5)*58);let r=14+i()*18;s.fillStyle=e(r,[[0,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]),s.fillRect(-64,-64,128,128),s.restore()}}),t(7,()=>{s.fillStyle="#fff",s.beginPath(),s.ellipse(8,0,26,18,0,0,7),s.fill(),s.beginPath(),s.moveTo(8,-17),s.quadraticCurveTo(-34,-5,-56,0),s.quadraticCurveTo(-34,5,8,17),s.fill()}),t(8,()=>{s.fillStyle="#fff",s.beginPath(),s.moveTo(-40,8),s.lineTo(-6,-26),s.lineTo(42,-8),s.lineTo(18,24),s.fill(),s.fillStyle="rgba(0,0,0,.35)",s.beginPath(),s.moveTo(-40,8),s.lineTo(18,24),s.lineTo(-2,0),s.fill()}),t(9,()=>{for(let n=0;n<5;n++){s.rotate(1.2566);let r=s.createRadialGradient(0,-30,4,0,-30,34);r.addColorStop(0,"#fff"),r.addColorStop(1,"#e8a0b0"),s.fillStyle=r,s.beginPath(),s.ellipse(0,-31,23,27,0,0,7),s.fill()}s.fillStyle="#ffe28a",s.beginPath(),s.arc(0,0,9,0,7),s.fill()})}),bl=class{constructor(t,e=900){this.max=e;let i=a=>new Float32Array(e*a);this.pos=i(3),this.vel=i(3),this.col=i(4),this.par=i(4),this.mix=i(3),this.life=i(1).fill(-1),this.ttl=i(1),this.grav=i(1),this.drag=i(1),this.amb=new Uint8Array(e),this.base=i(1),this.spin=i(1),this.grow=i(1),this.s0=i(1),this.flip=i(1);let n=new Wr;n.setAttribute("position",new ae(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=(a,o,l)=>{let c=new bn(o,l);return c.setUsage(ea),n.setAttribute(a,c),c};this.dirty=[r("iPos",this.pos,3),r("iVel",this.vel,3),r("iCol",this.col,4),r("iPar",this.par,4),r("iMix",this.mix,3)],n.instanceCount=0,this.g=n,this.mat=new we(Object.assign({},xl,{uniforms:{map:{value:wb()}},vertexShader:`attribute vec3 iPos, iVel, iMix; attribute vec4 iCol, iPar; varying vec2 vU; varying vec4 vC; varying float vA;
        void main(){ vec4 mv = viewMatrix * vec4(iPos, 1.0); float z = -mv.z, s = min(iPar.x, z * .16); vec2 q = position.xy;
          if (iPar.w > 0.0) { vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz; float sp = length(v.xy); vec2 d = sp > 1e-3 ? v.xy / sp : vec2(1.0, 0.0); mv.xy += d * q.x * (s + min(sp * iPar.w, 1.1)) + vec2(-d.y, d.x) * q.y * s; }
          else { q.x *= iMix.z; float c = cos(iPar.y), n = sin(iPar.y); mv.xy += mat2(c, n, -n, c) * q * s; }
          float t = iPar.z; vec2 cell = vec2(mod(t, 4.0), 3.0 - floor(t / 4.0)); vU = (cell + position.xy * .96 + .5) / 4.0; vC = vec4(pow(iCol.rgb, vec3(2.2)) * iMix.y, iCol.a * smoothstep(.4, 1.0, z)); vA = iMix.x; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vU; varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); float a = t.a * vC.a; if (a < .003) discard; gl_FragColor = vec4(t.rgb * vC.rgb * a, a * (1.0 - vA)); }"})),this.points=new Pt(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.cursor=0}spawn(t,e,i,n,r,a=0,o=0,l=0,c={}){let h=this.cursor;for(let u=0;u<this.max&&!(this.life[h]<0);u++)h=(h+1)%this.max;return this.cursor=(h+1)%this.max,this.pos.set(t,h*3),this.vel.set(e,h*3),this.col.set(i,h*4),this.life[h]=0,this.ttl[h]=r,this.grav[h]=a,this.drag[h]=o,this.amb[h]=l,this.base[h]=i[3],this.s0[h]=n*.62,this.grow[h]=c.grow||0,this.spin[h]=c.spin||0,this.flip[h]=c.flip||0,this.par.set([n*.62,c.rot===void 0?Math.random()*6.283:c.rot,c.tile||0,c.stretch||0],h*4),this.mix.set([c.add===void 0?0:c.add,c.glow||1,1],h*3),h}kill(t){this.life[t]=-1,this.col[t*4+3]=0}burst(t,e,i){for(let n=0;n<e;n++){let r=Math.random()*6.283,a=Math.acos(2*Math.random()-1),o=i.speed*(.25+Math.random()*1),l=i.dir||[0,0,0],c=i.jit||0;this.spawn([t.x+(Math.random()-.5)*c,t.y+(Math.random()-.5)*c,t.z+(Math.random()-.5)*c],[Math.sin(a)*Math.cos(r)*o+l[0]*(.5+Math.random()),Math.abs(Math.cos(a))*o*(i.up===void 0?1:i.up)+l[1]*(.5+Math.random()),Math.sin(a)*Math.sin(r)*o+l[2]],i.color,i.size*(.6+Math.random()*.8),i.ttl*(.5+Math.random()*.8),i.grav||0,i.drag||0,0,i)}}update(t,e=0){let i=this.pos,n=this.vel,r=this.col,a=0;for(let o=0;o<this.max;o++){if(this.life[o]<0)continue;this.life[o]+=t;let l=this.life[o]/this.ttl[o],c=o*3;if(l>=1){this.life[o]=-1,r[o*4+3]=0,i[c+1]=-99;continue}n[c+1]-=this.grav[o]*t;let h=Math.exp(-this.drag[o]*t);n[c]*=h,n[c+1]*=h,n[c+2]*=h;let u=this.amb[o],f=u?e+Math.sin(this.life[o]*2+o)*.1:0;i[c]+=(n[c]+f)*t,i[c+1]+=n[c+1]*t,i[c+2]+=(n[c+2]+(u?Math.cos(this.life[o]*1.7+o*2)*.06:0))*t,i[c+1]<.012&&n[c+1]<0&&this.par[o*4+2]>1&&(i[c+1]=.012,n[c]*=.82,n[c+2]*=.82,n[c+1]=0,this.spin[o]*=.8,this.flip[o]*=.9),this.par[o*4+1]+=this.spin[o]*t,this.par[o*4]=this.s0[o]*(1+this.grow[o]*this.life[o]),this.mix[c+2]=this.flip[o]?Math.cos(this.life[o]*this.flip[o]+o)*.85+.15:1,r[o*4+3]=this.base[o]*(u?Math.min(1,l*6)*Math.min(1,(1-l)*6):1-l*l),a=o+1}this.g.instanceCount=a,this.dirty.forEach(o=>{o.needsUpdate=!0})}clear(){this.life.fill(-1),this.g.instanceCount=0}dispose(){this.g.dispose(),this.mat.uniforms.map.value.dispose(),this.mat.dispose(),this.points.removeFromParent()}},Eb=()=>{let s=Vi(512,128,(t,e,i)=>{let n=is(41);t.fillStyle="#000",t.fillRect(0,0,e,i);for(let r=0;r<420;r++){let a=n()*i,o=n()*e,l=60+n()*380,c=.05+n()*.22;t.strokeStyle="rgba(255,255,255,"+c+")",t.lineWidth=.6+n()*3.2;for(let h of[0,-e])t.beginPath(),t.moveTo(o+h,a),t.lineTo(o+h+l,a+(n()-.5)*3),t.stroke()}},!1);return s.wrapS=Si,s},Nd=null,th=()=>Nd||(Nd=Eb()),vl=class{constructor(t){this.scene=t,this.items=[],this.pool=[],this.mat=new we(Object.assign({},xl,{side:de,uniforms:{uC:{value:new Ct},uA:{value:1},uG:{value:1},uE:{value:0},uDark:{value:0},uS:{value:0},map:{value:th()}},vertexShader:"attribute vec2 uv2; varying vec2 vU; void main(){ vU = uv2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uC; uniform float uA, uG, uE, uDark, uS; uniform sampler2D map; varying vec2 vU;
        void main(){ float x = clamp(vU.x, 0.0, 1.0), y = clamp(vU.y, 0.0, 1.0); float b = texture2D(map, vec2(x * .55 + uS, y)).r, al = pow(x, 1.25);
          float edge = 1.0 - smoothstep(.94, 1.0, y), core = exp(-pow((y - .9) / .055, 2.0)) * smoothstep(0.0, .45, x), body = smoothstep(.02, .85, y) * edge;
          float br = smoothstep(.18 + (1.0 - x) * .5 + uE, .55 + (1.0 - x) * .4 + uE, b + y * .28 + x * .18);
          float w = body * br * al * (1.0 - uE), k = core * al * (1.0 - uE * uE);
          vec3 lit = uC * w * .42 * uG + mix(uC, vec3(1.0), .7) * k * 1.35 * uG; float ink = uDark * clamp(w * 1.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(lit, vec3(.012, .008, .02) * ink + uC * (k * 1.5 + w * (1.0 - br) * .3) * uG, uDark) * uA, clamp(mix(w * .42 + k * .5, ink * .92, uDark), 0.0, 1.0) * uA); }`}))}add(t,e,i,n={}){let r=i.length+2,a=new ge;a.setAttribute("position",new ae(new Float32Array(r*6),3).setUsage(ea)),a.setAttribute("uv2",new ae(new Float32Array(r*4),2).setUsage(ea));let o=[];for(let u=0;u<r-1;u++){let f=u*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}a.setIndex(o),a.setDrawRange(0,0);let l=this.pool.pop()||this.fresh(),c=l.uniforms;c.uC.value.set(n.color===void 0?16777215:n.color),c.uA.value=n.a||1,c.uG.value=n.glow||1,c.uDark.value=n.dark?1:0,c.uE.value=0,c.uS.value=Math.random();let h=new Pt(a,l);h.frustumCulled=!1,h.renderOrder=5,this.scene.add(h),this.items.push({f:t,clip:e,pts:i,mesh:h,stop:n.stop,tail:n.tail||.15,tau:i[0].t,e:0,wo:new P,wi:new P,cool:this.next=!this.next})}fresh(){let t=this.mat.clone();return t.uniforms.map.value=th(),t}update(t){for(let e=this.items.length-1;e>=0;e--){let i=this.items[e],n=i.f,r=i.pts;i.tau=n.curName===i.clip&&n.cur?n.cur.time:i.tau+t;let a=Math.min(i.tau,i.stop,r[r.length-1].t);i.tau>a+1e-4&&(i.e+=t/.2),i.mesh.material.uniforms.uE.value=Math.min(1,i.e);let o=Math.max(r[0].t,i.tau-i.tail,i.tau>a?a-i.tail+(i.tau-a)*1.2:-1);if(o>=a-1e-4||i.e>=1){i.tau>r[0].t+.01?(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),this.pool.push(i.mesh.material),this.items.splice(e,1)):i.mesh.geometry.setDrawRange(0,0);continue}let l=d=>{let x=0;for(;x<r.length-2&&r[x+1].t<d;)x++;let g=r[x],m=r[x+1],v=Math.max(0,Math.min(1,(d-g.t)/(m.t-g.t||1)));return[g.o.clone().lerp(m.o,v),g.i.clone().lerp(m.i,v)]},c=[l(o)];for(let d of r)d.t>o&&d.t<a&&c.push([d.o,d.i]);c.push(l(a));let h=n.root.matrixWorld,u=i.mesh.geometry.attributes.position.array,f=i.mesh.geometry.attributes.uv2.array,p=c.length;for(let d=0;d<p;d++){i.wo.copy(c[d][0]).applyMatrix4(h),i.wi.copy(c[d][1]).applyMatrix4(h),u.set([i.wi.x,i.wi.y,i.wi.z,i.wo.x,i.wo.y,i.wo.z],d*6);let x=d/(p-1);f.set([x,0,x,1],d*4)}i.mesh.geometry.attributes.position.needsUpdate=!0,i.mesh.geometry.attributes.uv2.needsUpdate=!0,i.mesh.geometry.setDrawRange(0,(p-1)*6)}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.items.length=0,this.pool.forEach(t=>t.dispose()),this.pool.length=0}warm(){let t=this.pool.pop()||this.fresh();return this.pool.push(t),[t]}},Tb=()=>Vi(256,256,(s,t,e)=>{s.translate(t/2,e/2);for(let i=0;i<26;i++){let n=96+i*.9,r=.05+i*.012;s.strokeStyle="rgba(255,255,255,"+r+")",s.lineWidth=26-i,s.lineCap="round",s.beginPath(),s.arc(-18+i*.5,0,n,-1.15,1.15),s.stroke()}}),Qc=s=>Vi(256,256,(t,e,i)=>{let n=is(s);t.fillStyle="#0b0908",t.translate(e/2,i/2);for(let r=0;r<26;r++){let a=n()*6.283,o=n()*n()*80,l=26*(1-o/110)*(.4+n());t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,l*1.5,l*(.5+n()*.4),a,0,6.283),t.fill()}for(let r=0;r<46;r++){let a=n()*6.283,o=50+n()*72;t.beginPath(),t.ellipse(Math.cos(a)*o,Math.sin(a)*o,2+n()*8,1+n()*3,a,0,6.283),t.fill()}}),Ud=s=>Vi(512,512,(t,e)=>{let i=is(s);t.translate(e/2,e/2);for(let r=0;r<22;r++){let a=r/22*6.283+(i()-.5)*.25,o=r%5===0?236:70+i()*120,l=r%5===0?.034:.02+i()*.03,c=t.createLinearGradient(0,0,Math.cos(a)*o,Math.sin(a)*o);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.6,"rgba(255,255,255,.7)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(Math.cos(a-1.57)*o*l,Math.sin(a-1.57)*o*l),t.lineTo(Math.cos(a)*o,Math.sin(a)*o),t.lineTo(Math.cos(a+1.57)*o*l,Math.sin(a+1.57)*o*l),t.fill()}let n=t.createRadialGradient(0,0,0,0,0,62);n.addColorStop(0,"#fff"),n.addColorStop(.4,"rgba(255,255,255,.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-90,-90,180,180)}),Ab=()=>Vi(128,128,(s,t,e)=>{let i=s.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"#fff"),i.addColorStop(.2,"rgba(255,255,255,.55)"),i.addColorStop(.5,"rgba(255,255,255,.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}),Rb=()=>Vi(512,64,(s,t,e)=>{for(let i=0;i<3;i++){let n=[12,5,2][i],r=s.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,255,255,"+[.25,.7,1][i]+")"),r.addColorStop(.72,"rgba(255,255,255,"+[.25,.8,1][i]+")"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.beginPath(),s.moveTo(0,e/2),s.quadraticCurveTo(t*.6,e/2-n*2,t,e/2),s.quadraticCurveTo(t*.6,e/2+n*2,0,e/2),s.fill()}}),Cb=()=>Vi(512,512,(s,t,e)=>{let i=is(3);s.translate(t/2,e/2);for(let n=0;n<130;n++){let r=196+i()*46,a=i()*6.283,o=.3+i()*1.5;s.strokeStyle="rgba(255,255,255,"+(.06+i()*.26)+")",s.lineWidth=.8+i()*5,s.beginPath(),s.arc(0,0,r,a,a+o),s.stroke()}}),Fd=s=>Vi(512,512,(t,e,i)=>{let n=is(s);t.translate(e/2,i/2);let r=(o,l,c,h,u,f)=>{let p=o,d=l;t.lineCap="round";for(let x=0;x<f;x++){c+=(n()-.5)*.8;let g=h/f,m=p+Math.cos(c)*g,v=d+Math.sin(c)*g;t.lineWidth=Math.max(.6,u*(1-x/f)),t.beginPath(),t.moveTo(p,d),t.lineTo(m,v),t.stroke(),u>2&&n()<.42&&r(m,v,c+(n()<.5?-1:1)*(.5+n()*.6),h*.38,u*.55,4),p=m,d=v}},a=9;for(let[o,l]of[["rgba(255,255,255,.2)",3],["rgba(10,7,6,.92)",0]]){let c=n;t.save(),t.translate(l*.6,l),t.strokeStyle=o;let h=is(s+5);for(let u=0;u<a;u++)r(Math.cos(u/a*6.283)*8,Math.sin(u/a*6.283)*8,u/a*6.283+(h()-.5)*.4,130+h()*110,9,9);t.restore()}t.fillStyle="rgba(10,7,6,.85)",t.beginPath();for(let o=0;o<11;o++){let l=o/11*6.283,c=16+n()*18;t.lineTo(Math.cos(l)*c,Math.sin(l)*c)}t.fill()}),Pb={ring:1,crack:1},Od={splat:1,crack:1,gash:1},_l=class{constructor(t){this.scene=t,this.items=[],this.pool={},this.tex={crescent:Tb(),ring:Cb(),flare:Ab(),cut:Rb(),star:[Ud(5),Ud(23)],splat:[Qc(7),Qc(31),Qc(113)],crack:[Fd(3),Fd(57)]},this.tex.gash=this.tex.cut,this.plane=new Re(1,1),this.tex.blob=Vi(128,128,(e,i,n)=>{let r=e.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(0,0,0,.6)"),r.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=r,e.fillRect(0,0,i,n)})}add(t,e,i={}){let n=this.mat(t,!!i.front),r=this.tex[t];n.map=Array.isArray(r)?r[Math.random()*r.length|0]:r,n.color.set(i.color===void 0?16777215:i.color).multiplyScalar(Od[t]?1:i.glow||1.8),n.opacity=0;let a=new Pt(this.plane,n),o=!!Pb[t];a.position.copy(e),a.renderOrder=t==="splat"?3:t==="crack"?-8:6,o&&(a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*6.283),a.scale.setScalar(.001),this.scene.add(a);let l=i.follow;this.items.push({mesh:a,kind:t,follow:l,fx0:l?l.x+l.kx:0,px:e.x,t:-(i.delay||0),ttl:i.ttl||.3,s0:i.s0===void 0?.3:i.s0,s1:i.s1||1.2,sx:i.sx||1,thin:i.thin||0,roll:i.roll===void 0?Math.random()*6.283:i.roll,a:i.a===void 0?1:i.a,hold:i.hold||0,flat:o})}mat(t,e){let i=t+(e?"F":""),n=this.pool[i]||(this.pool[i]=[]),r=this.tex[t],a=n.pop()||new Ne({map:Array.isArray(r)?r[0]:r,transparent:!0,depthWrite:!1,depthTest:t!=="splat"&&!e,blending:Od[t]?En:Ci,side:de});return a.userData.key=i,a}give(t){(this.pool[t.userData.key]||(this.pool[t.userData.key]=[])).push(t)}warm(){let t=[];for(let e of["crescent","ring","splat","star","flare","cut","crack","gash"])for(let i of[!1,!0]){let n=this.mat(e,i);this.give(n),t.push(n)}return t}update(t,e){for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];if(n.t+=t,n.t<0)continue;let r=n.t/n.ttl;if(r>=1){this.scene.remove(n.mesh),this.give(n.mesh.material),this.items.splice(i,1);continue}let a=1-Math.pow(1-r,4),o=n.s0+(n.s1-n.s0)*a;n.mesh.scale.set(o*n.sx,o*(n.kind==="cut"||n.kind==="gash"?.125:1)*(n.thin?Math.max(.02,1-r*n.thin):1),1);let l=n.hold?Math.min(1,(1-r)/(1-n.hold)):n.kind==="splat"?Math.min(1,(1-r)*2.2):1-r*r;n.mesh.material.opacity=n.a*l,n.follow&&(n.mesh.position.x=n.px+(n.follow.x+n.follow.kx-n.fx0)),n.flat||(n.mesh.quaternion.copy(e.quaternion),n.mesh.rotateZ(n.roll))}}clear(){for(let t of this.items)this.scene.remove(t.mesh),t.mesh.material.dispose();this.items.length=0;for(let t in this.pool)this.pool[t].forEach(e=>e.dispose());this.pool={},new Set(Object.values(this.tex).flat()).forEach(t=>t.dispose())}},yl=class{constructor(t){this.scene=t,this.items=[],this.t={value:0}}mk(t,e,i={}){return new we(Object.assign({},xl,{side:de,uniforms:Object.assign({uT:this.t,map:{value:th()},uK:{value:0},uC:{value:new Ct(16777215)},uC2:{value:new Ct(16777215)}},e),vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; uniform float uT, uK; uniform vec3 uC, uC2; uniform sampler2D map; ${Ld} ${t}`},i))}push(t,e,i){t.frustumCulled=!1,t.renderOrder=6,this.scene.add(t);let n={mesh:t,t:0,ttl:e,fn:i};return this.items.push(n),i(0,0,n),n}wind(t,e,i,n,r={}){let o=r.n||4,l=Math.sign(e-t)||1,c=Math.abs(e-t);for(let h=0;h<o;h++){let u=new ge,f=new Float32Array(264),p=new Float32Array(176),d=[],x=h/o*6.283+(r.ph||0),g=(r.r||.42)*(.75+h%3*.22),m=(r.w||.13)*(1.3-h%2*.5),v=r.turns||1.35;for(let b=0;b<44;b++){let S=b/43,w=x+S*6.283*v,_=g*(.35+.65*Math.sin(Math.min(1,S*1.35)*Math.PI*.72));for(let M of[0,1]){let R=_+(M-.5)*m*Math.sin(S*Math.PI);f.set([t+l*c*(S+(M-.5)*.03),i+Math.sin(w)*R,Math.cos(w)*R],(b*2+M)*3),p.set([S,M],(b*2+M)*2)}if(b){let M=b*2;d.push(M-2,M-1,M,M-1,M+1,M)}}u.setAttribute("position",new ae(f,3)),u.setAttribute("uv",new ae(p,2)),u.setIndex(d);let y=this.mk("void main(){ float hd = uK * 1.75, x = vU.x; float a = smoothstep(hd, hd - .06, x) * smoothstep(hd - .85, hd - .1, x); float b = texture2D(map, vec2(x * 1.1 - uT * .9, vU.y)).r; float e = sin(vU.y * 3.1416); a *= e * smoothstep(.12, .5, b + e * .22) * (1.0 - smoothstep(.75, 1.0, uK)); gl_FragColor = vec4(mix(uC, vec3(1.0), b * .8) * a * 1.5, a * .22); }");y.uniforms.uC.value.set(n),this.push(new Pt(u,y),(r.ttl||.7)+h*.05,b=>{y.uniforms.uK.value=b})}}lance(t,e,i,n={}){let r=this.mk("void main(){ float x = vU.x, y = abs(vU.y - .5) * 2.0; float hd = min(1.0, uK * 5.0), fo = 1.0 - smoothstep(.35, 1.0, uK); float n = nn(vec2(x * 7.0 - uT * 16.0, vU.y * 5.0)), taper = smoothstep(0.0, .16, x) * (1.0 - smoothstep(.86, 1.0, x)); float w = (.5 + n * .3) * taper * fo; float core = 1.0 - smoothstep(w * .22, w * .4 + .001, y), body = 1.0 - smoothstep(w * .35, w + .001, y); float a = smoothstep(hd, hd - .04, x); float s = smoothstep(.45, .8, texture2D(map, vec2(x * 1.4 - uT * 3.0, vU.y)).r + .2) * (1.0 - y) * fo; gl_FragColor = vec4((vec3(1.0, .98, .92) * core * 3.2 + uC * body * 1.5 + uC * s * .6) * a, (core * .5 + body * .2) * a); }");r.uniforms.uC.value.set(i);let a=e.clone().sub(t),o=a.length(),l=new Re(o,n.w||.75,1,1),c=new Pt(l,r);c.position.copy(t).lerp(e,.5),c.quaternion.setFromUnitVectors(new P(1,0,0),a.normalize());let h=new Pt(l,r);h.rotation.x=Math.PI/2,h.frustumCulled=!1,h.renderOrder=6,c.add(h),this.push(c,n.ttl||.55,u=>{r.uniforms.uK.value=u})}pillar(t,e,i={}){let n=i.h||2.2,r=(Math.random()*90).toFixed(2),a=this.mk("void main(){ float y = vU.y; float n0 = nn(vec2(y * 2.6 - uT * 3.2 + "+r+", 1.0)) - .5; float x = abs((vU.x - .5) * 2.0 + n0 * (.25 + y * .7)); float n = nn(vec2(vU.x * 6.0 + "+r+", y * 3.0 - uT * 5.5)) * .6 + nn(vec2(vU.x * 14.0, y * 8.0 - uT * 9.0)) * .4; float up = smoothstep(0.0, .2, uK), fo = 1.0 - smoothstep(.35, 1.0, uK); float w = (.62 * pow(1.0 - y, .7) + .12) * (.45 + n * .95) * mix(.35, 1.0, fo); float b = 1.0 - smoothstep(w * .35, w + .001, x); float t = 1.0 - smoothstep(up * 1.05 - .3, up * 1.05, y + (n - .5) * .35); float a = b * t * smoothstep(0.0, .03, y) * smoothstep(.02, .3, fo); float c = (1.0 - smoothstep(0.0, w * .42 + .001, x)) * t * (1.0 - y); vec3 k = mix(vec3(.10, .0, .01), uC * 1.35, smoothstep(.3, .75, n + c * .35)); gl_FragColor = vec4(k * a + vec3(1.5, .7, .3) * c * c * n * fo, a * .8); }");a.uniforms.uC.value.set(e);let o=new Re(i.w||.8,n);o.translate(0,n/2,0);let l=new Pt(o,a);l.position.copy(t),this.push(l,i.ttl||.7,(c,h,u)=>{a.uniforms.uK.value=c,this.cam&&(l.rotation.y=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z))})}aura(t,e,i){let n=this.mk("void main(){ vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); float n = nn(vec2(p.x * 3.2, p.y * 3.0 - uT * 2.3)) * .6 + nn(vec2(p.x * 7.5 + 3.0, p.y * 6.5 - uT * 4.1)) * .4; float w = .62 * sqrt(max(0.0, 1.0 - p.y)) * (.72 + .28 * smoothstep(0.0, .15, p.y)) + (n - .5) * .5 * p.y; float d = abs(p.x) - w; float edge = exp(-abs(d) * 9.0) * smoothstep(.98, .5, p.y + (1.0 - n) * .4), in_ = smoothstep(0.0, -.35, d) * smoothstep(1.0, .3, p.y); float a = (edge * (.55 + n * .8) + in_ * n * .35) * smoothstep(0.0, .06, p.y) * uK; gl_FragColor = vec4(mix(uC2, uC, smoothstep(.25, .8, n)) * a * 1.5, a * .3); }");n.uniforms.uC.value.set(e),n.uniforms.uC2.value.set(i||e);let r=new Re(1.05,1.75);r.translate(0,.84,0);let a=new Pt(r,n),o={k:0,want:0};return this.push(a,1e9,(l,c)=>{if(o.k+=(o.want-o.k)*(1-Math.exp(-5*c)),n.uniforms.uK.value=o.k*.5,a.visible=o.k>.01,t.shU&&(t.shU.uK.value=o.k,t.shU.uT.value=this.t.value,t.shell.visible=o.k>.02),!this.cam)return;let h=Math.atan2(this.cam.position.x-t.x,this.cam.position.z-t.z),u=t.conf.scale;a.scale.setScalar(u),a.rotation.y=h,a.position.set(t.x+t.kx-Math.sin(h)*.16,0,t.z-Math.cos(h)*.16)}),this.items[this.items.length-1].mesh.renderOrder=1,o}dome(t,e,i={}){let n=new we(Object.assign({},xl,{side:de,uniforms:{uT:this.t,uK:{value:0},uC:{value:new Ct(e)}},vertexShader:"varying vec3 vN, vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vN, vV, vP; uniform float uT, uK; uniform vec3 uC; ${Ld} void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 4.0); float n = nn(vP.xy * 6.0 + uT); float a = f * (1.0 - uK) * (.6 + n * .7); gl_FragColor = vec4(uC * a * 1.2, a * .15); }`})),r=new Pt(new Ri(1,28,16,0,6.2832,0,1.7),n);r.position.copy(t),this.push(r,i.ttl||.45,a=>{n.uniforms.uK.value=a,r.scale.setScalar((i.s0||.2)+((i.s1||1.6)-(i.s0||.2))*(1-Math.pow(1-a,3)))})}update(t,e){this.t.value+=t,this.cam=e;for(let i=this.items.length-1;i>=0;i--){let n=this.items[i];n.t+=t,n.t>=n.ttl?(this.kill(n),this.items.splice(i,1)):n.fn(n.t/n.ttl,t,n)}}kill(t){t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose()}warm(t){let e=this.items.length,i=new P(0,-9,0),n=new P(1,-9,0);return this.wind(0,1,-9,0,{n:1}),this.lance(i,n,0),this.pillar(i,0),this.dome(i,0),()=>{this.items.splice(e).forEach(r=>this.kill(r))}}clear(){this.items.forEach(t=>this.kill(t)),this.items.length=0}};function ns(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=kd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][f]);let d=kd(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function kd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ae(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);o.setComponent(f+u,d,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Ml=16,Bd=.755,eh=.849,zd=.74,Ib=(s,t=1)=>new Ct(s).multiplyScalar(t),Cn={peak:{yh:.42,floor:"peak",tint:[1,.96,.9],far:6.2,sun:[2,1.5,-2.6],sunC:16763274,sunI:1.9,sky:16771535,gnd:9071184,amb:1.35,rim:[1.5,.82,.38],shadow:[.16,.09,.07],shA:.5,fx:"leaf",sh:[.95,.95,1.06],hi:[1.05,1,.94],sat:1.06,con:1.05,refl:0},bamboo:{yh:.55,floor:"bamboo",tint:[.8,.92,1.08],far:5,sun:[1.3,3,-2.2],sunC:11128063,sunI:1.6,sky:9417436,gnd:2768714,amb:1.15,rim:[.55,.95,1.6],shadow:[0,.02,.05],shA:.62,fx:"fly",sh:[.9,1,1.12],hi:[.97,1,1.06],sat:1.05,con:1.04,refl:0},arena:{yh:.46,floor:"arena",tint:[1,.98,.97],far:7,sun:[-2.4,3.2,1.9],sunC:16773336,sunI:1.65,sky:15397631,gnd:12034188,amb:1.3,rim:[1.1,.98,.86],shadow:[.18,.13,.16],shA:.44,fx:"petal",sh:[.94,.95,1.06],hi:[1.04,1,.96],sat:1.14,con:1.1,refl:.04},pavilion:{yh:.45,floor:"pavilion",tint:[.95,1,1.12],far:4.6,sun:[2.3,2.6,-2.4],sunC:12374271,sunI:1.7,sky:10466012,gnd:2828860,amb:1.1,rim:[.75,1,1.7],shadow:[0,0,.02],shA:.66,fx:"none",sh:[.92,.97,1.12],hi:[.98,1,1.05],sat:1,con:1.05,refl:.5},valley:{yh:.55,floor:"hall",tint:[1,1,1.02],far:5.4,sun:[-1.8,3,1.2],sunC:16774378,sunI:1.25,sky:15791359,gnd:11120832,amb:1.5,rim:[1,1.02,1.1],shadow:[.2,.22,.33],shA:.4,fx:"snow",sh:[.96,.98,1.05],hi:[1,1,1.01],sat:1.05,con:1.04,refl:.03},hall:{yh:.56,floor:"hall",tint:[.95,.96,1],far:7.6,sun:[-2,2.9,1.4],sunC:15922687,sunI:1.35,sky:15133946,gnd:10134198,amb:1.4,rim:[.95,1,1.15],shadow:[.17,.19,.3],shA:.46,fx:"snow",sh:[.95,.97,1.06],hi:[1,1,1.02],sat:1.04,con:1.07,refl:.05}},ih="float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }",an=s=>()=>(s=(s*9301+49297)%233280)/233280;function ss(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new Ai(i);return n.colorSpace=Me,n.anisotropy=4,n}var Sl=class{constructor(t,e,i,n,r={}){this.scene=t,this.A=Cn[e]||Cn.arena,this.key=Cn[e]?e:"arena",this.group=new Oe,t.add(this.group),this.wind={value:0},this.time={value:0},this.gust=0,this.cut=[],this.flames=[],this.opt=r,this.backdrop(i),this.ground(n,i),this.mist();let a=this["p_"+this.key];a&&!r.bare&&a.call(this)}backdrop(t){let e=this.A;t.wrapS=t.wrapT=Ms,t.colorSpace=Me,t.generateMipmaps=!0,t.minFilter=Pi,t.anisotropy=4,t.needsUpdate=!0;let i=5,n=Math.PI/i,r=Math.tan(n)*Ml,a=.7,o=.2,l=[];for(let h=0;h<i;h++){let u=zd+(e.yh+a)*eh*Ml,f=zd-(1-e.yh+o)*eh*Ml,p=new Re(r*2,u-f),d=(h<=i/2?h:h-i)*n*2,x=p.attributes.uv,g=Math.tan(n)/Bd,m=h<=i/2?h:h-i;for(let v=0;v<x.count;v++){let y=.5+(x.getX(v)-.5)*g;x.setXY(v,m%2?1-y:y,x.getY(v)>.5?1+a:-o)}p.translate(0,(f+u)/2,-Ml),p.rotateY(-d),l.push(p)}this.bgU={map:{value:t},uBias:{value:0},uMul:{value:new P(1,1,1)}};let c=new we({uniforms:this.bgU,depthWrite:!1,side:de,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; uniform sampler2D map; uniform float uBias; uniform vec3 uMul; void main(){ gl_FragColor = vec4(texture2D(map, vU, uBias).rgb * uMul, 1.0); }"});this.bg=new Pt(ns(l),c),this.bg.renderOrder=-20,this.bg.frustumCulled=!1,this.group.add(this.bg)}ground(t,e){let i=this.A;t.wrapS=t.wrapT=Si,t.colorSpace=Me,t.anisotropy=8,this.gU={map:{value:t},plate:{value:e},uTint:{value:new P(...i.tint)},uFar:{value:i.far},uRefl:{value:i.refl},uYh:{value:i.yh},uGlow:{value:new oe(0,0,0,0)},uGlowC:{value:new P}};let n=new we({uniforms:this.gU,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; uniform sampler2D map, plate; uniform vec3 uTint, uGlowC; uniform vec4 uGlow; uniform float uFar, uRefl, uYh; ${ih}
        void main(){ vec2 p = vW.xz; float r = length(p), n = nn(p * 1.3) * .6 + nn(p * 3.7) * .4; vec3 c = texture2D(map, vec2(p.x, -p.y) / 7.0 + .5).rgb * uTint;
          c *= .93 + .16 * nn(p * .55 + 4.0);
          if (uRefl > 0.0) { vec3 v = normalize(vW - cameraPosition); vec3 q = vec3(v.x, -v.y, v.z); float k = max(.12, -q.z); vec2 uv = vec2(.5 + q.x / k / (2.0 * ${Bd}), 1.0 - uYh + q.y / k / ${eh}); float f = pow(1.0 - abs(v.y), 3.0); c += texture2D(plate, uv + (n - .5) * .03, 3.2).rgb * uRefl * f; }
          float g = uGlow.w * exp(-dot(vW - uGlow.xyz, vW - uGlow.xyz) * 1.6); c += uGlowC * g * (c + .12);
          float a = 1.0 - smoothstep(uFar * .52, uFar, r + (n - .5) * 1.9); gl_FragColor = vec4(c, a); }`}),r=new yn(i.far*1.25,48);r.rotateX(-Math.PI/2),this.floor=new Pt(r,n),this.floor.renderOrder=-10,this.group.add(this.floor);let a=new Fr({color:new Ct(...i.shadow),opacity:i.shA,depthWrite:!1}),o=new Re(11,9);o.rotateX(-Math.PI/2),this.sh=new Pt(o,a),this.sh.position.y=.002,this.sh.receiveShadow=!0,this.sh.renderOrder=-9,this.group.add(this.sh)}mist(){let t={peak:[1,.9,.8,.34],bamboo:[.42,.6,.8,.34],arena:[1,.97,.95,.1],pavilion:[.45,.55,.8,.22],valley:[.95,.97,1,.32],hall:[.9,.93,1,.3]}[this.key],e=new we({transparent:!0,depthWrite:!1,side:de,uniforms:{uT:this.time,uC:{value:new oe(...t)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS, vD; void main(){ vU = uv; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vS, vD; uniform float uT; uniform vec4 uC; ${ih} void main(){ vec2 p = vec2(vU.x * 5.0 + uT * (.05 + .03 * vS) + vS * 9.0, vU.y * 1.6 - uT * .02); float n = nn(p) * .55 + nn(p * 2.3 + 3.0) * .3 + nn(p * 5.1) * .15; float a = smoothstep(.3, .8, n) * smoothstep(0.0, .22, vU.y) * smoothstep(1.0, .35, vU.y) * smoothstep(0.0, .2, vU.x) * smoothstep(1.0, .8, vU.x) * smoothstep(.8, 2.4, vD); gl_FragColor = vec4(uC.rgb, uC.a * a); }`}),i=[[0,-2.6,11,1.5,0],[0,-4.4,15,2.3,0],[-3.6,-1.2,7,1.1,.9],[3.6,-1.2,7,1.1,-.9]].map(([n,r,a,o,l],c)=>{let h=new Re(a,o);return h.translate(0,o*.36,0),h.rotateY(l),h.translate(n,0,r),h.setAttribute("aS",new ae(new Float32Array(4).fill(c),1)),h});this.fog=new Pt(ns(i),e),this.fog.renderOrder=1,this.group.add(this.fog)}toon(t,e=16777215,i={}){return new ki(Object.assign({map:t,color:e},i))}solid(t,e,i=!0){let n=new Pt(ns(t),e);return n.castShadow=i,this.group.add(n),n}bark(t,e,i){return ss(128,256,(n,r,a)=>{let o=an(11);n.fillStyle=t,n.fillRect(0,0,r,a);for(let l=0;l<260;l++){let c=o()*r,h=o()*a,u=14+o()*70;n.strokeStyle=o()<.55?e:i,n.globalAlpha=.1+o()*.28,n.lineWidth=1+o()*3,n.beginPath(),n.moveTo(c,h),n.quadraticCurveTo(c+(o()-.5)*10,h+u/2,c+(o()-.5)*8,h+u),n.stroke()}})}cyl(t,e,i,n,r,a=0,o=10){let l=new hi(n,i,r,o,1);return l.translate(t,a+r/2,e),l}box(t,e,i,n,r,a,o=0){let l=new _n(n,r,a);return l.rotateY(o),l.translate(t,e,i),l}cloth(t,e,i=1){let n=t.map(([l,c,h,u,f,p],d)=>{let x=new Re(u,f,6,18);x.translate(0,-f/2,0);let g=x.attributes.position.count,m=new Float32Array(g),v=new Float32Array(g).fill(d*1.7);for(let y=0;y<g;y++)m[y]=-x.attributes.position.getY(y);return x.setAttribute("aH",new ae(m,1)),x.setAttribute("aP",new ae(v,1)),x.rotateY(p||0),x.translate(l,c,h),x}),r=this.time,a=this.wind;e.side=de,e.onBeforeCompile=l=>{l.uniforms.uT=r,l.uniforms.uW=a,l.vertexShader=`attribute float aH, aP; uniform float uT, uW;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q = aH * ${i.toFixed(2)}, ph = uT * 1.7 + aP; transformed.z += sin(ph - aH * 2.6) * .07 * q + sin(ph * 1.9 - aH * 5.0 + position.x * 3.0) * .025 * q; transformed.x += (sin(ph * .8 - aH * 1.4) * .05 + uW * .34) * q * min(1.0, q * .8); transformed.y += abs(uW) * .1 * q * q;`)};let o=new Pt(ns(n),e);return o.renderOrder=e.transparent?2:0,this.group.add(o),o}flame(t,e,i,n=.3){this.flameM||(this.flameM=new we({transparent:!0,depthWrite:!1,blending:Ci,uniforms:{uT:this.time},vertexShader:"varying vec2 vU; varying float vP; void main(){ vU = uv; vec4 o = modelMatrix * vec4(0, 0, 0, 1); vP = o.x * 3.0 + o.z; float s = length(modelMatrix[0].xyz); vec4 mv = viewMatrix * o; mv.xy += position.xy * s * vec2(1.0, 1.5); gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec2 vU; varying float vP; uniform float uT; ${ih} void main(){ vec2 p = vU * vec2(2.0, 1.0) - vec2(1.0, 0.0); float n = nn(vec2(p.x * 2.4 + vP, p.y * 2.6 - uT * 2.8 + vP)) * .7 + nn(vec2(p.x * 5.0, p.y * 5.0 - uT * 4.6)) * .3; float b = 1.0 - smoothstep(.0, .62 * (1.0 - p.y * .82), abs(p.x + (n - .5) * .5 * p.y)); float a = b * smoothstep(0.0, .1, p.y) * smoothstep(1.0, .3, p.y + (1.0 - n) * .55); vec3 c = mix(vec3(1.6, .28, .05), vec3(2.6, 1.7, .6), smoothstep(.35, .95, a)); gl_FragColor = vec4(c * a, 1.0); }`}));let r=new Pt(this.fG||(this.fG=new Re(1,1).translate(0,.3,0)),this.flameM);return r.position.set(t,e,i),r.scale.setScalar(n),r.renderOrder=3,r.frustumCulled=!1,this.group.add(r),r}rocks(t,e,i){let n=an(5),r=t.map(([o,l,c,h])=>{let u=new Lr(1,2),f=u.attributes.position,p=[n()*9,n()*9,n()*9];for(let x=0;x<f.count;x++){let g=f.getX(x),m=f.getY(x),v=f.getZ(x),y=1+.22*Math.sin(g*3.1+p[0])*Math.sin(m*2.7+p[1])+.14*Math.sin(v*5.3+p[2]+g*2);f.setXYZ(x,o+g*c*y*1.2,m*c*(h||.7)*y,l+v*c*y)}u.computeVertexNormals();let d=u.attributes.uv;for(let x=0;x<f.count;x++)d.setXY(x,f.getX(x)*.22+f.getZ(x)*.1,f.getY(x)*.3+f.getZ(x)*.2);return u}),a=this.toon(e);return i&&(a.onBeforeCompile=o=>{o.vertexShader=`varying float vUp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vUp = normal.y;`),o.fragmentShader=`varying float vUp;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82, .86, .95), smoothstep(.15, .5, vUp));`)}),this.solid(r,a)}tufts(t,e,i,n=.3){let r=ss(128,128,(u,f,p)=>{let d=an(17);for(let x=0;x<26;x++){let g=40+d()*48,m=(d()-.5)*1.5,v=50+d()*66;u.strokeStyle=d()<.5?e:i,u.lineWidth=1.5+d()*3,u.lineCap="round",u.beginPath(),u.moveTo(g,p),u.quadraticCurveTo(g+m*12,p-v*.6,g+m*46,p-v),u.stroke()}}),a=t.flatMap(([u,f,p])=>[0,1.1].map(d=>{let x=new Re(n*1.2*p,n*p);return x.translate(0,n*p/2,0),x.rotateY(d),x.translate(u,0,f),x.setAttribute("normal",new ae(new Float32Array(12).map((g,m)=>m%3===1?1:0),3)),x})),o=new ki({map:r,transparent:!0,alphaTest:.35,side:de}),l=this.time,c=this.wind;o.onBeforeCompile=u=>{u.uniforms.uT=l,u.uniforms.uW=c,u.vertexShader=`uniform float uT, uW;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += (sin(uT * 2.0 + position.x * 4.0) * .02 + uW * .12) * uv.y;`)};let h=new Pt(ns(a),o);return this.group.add(h),h}shafts(t,e){let i=new we({transparent:!0,depthWrite:!1,side:de,blending:Ci,uniforms:{uT:this.time,uC:{value:new P(...e)}},vertexShader:"attribute float aS; varying vec2 vU; varying float vS; void main(){ vU = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; varying float vS; uniform float uT; uniform vec3 uC; void main(){ float a = pow(sin(vU.x * 3.1416), 2.0) * smoothstep(0.0, .35, vU.y) * smoothstep(1.0, .7, vU.y) * (.7 + .3 * sin(uT * .6 + vS * 2.4)); gl_FragColor = vec4(uC * a, 1.0); }"}),n=t.map(([a,o,l,c,h],u)=>{let f=new Re(l,c);return f.translate(0,c/2-.1,0),f.rotateZ(h),f.translate(a,0,o),f.setAttribute("aS",new ae(new Float32Array(4).fill(u),1)),f}),r=new Pt(ns(n),i);r.renderOrder=2,this.group.add(r)}rail(t,e,i,n,r,a){let o=[];for(let l=e;l<=i+.01;l+=n)o.push(this.box(l,a.h/2,t,a.post,a.h,a.post)),a.cap&&o.push(this.box(l,a.h+a.post*.3,t,a.post*1.35,a.post*.6,a.post*1.35));for(let[l,c]of a.bars)o.push(this.box((e+i)/2,l,t,i-e,c,c*(a.flat||1)));return o}p_peak(){let t=this.gU.map.value;this.rocks([[-3.4,-2.5,.55],[-4.6,-1.4,.8,.6],[3.9,-3,.5],[4.9,-1.7,.75,.55],[-2.1,-3.9,.42],[1.6,-4.2,.5,.5],[5.4,.8,.5],[-5.2,1.2,.55]],t),this.tufts([[-2.9,-2.1,1.1],[-3.6,-1.7,.9],[3.3,-2.5,1.2],[4,-2.2,.9],[2.6,-3.4,1],[-1.6,-3.2,.9],[.6,-3.6,.8],[-4.1,.4,1],[4.4,.3,1.1]],"#b8773a","#6d4526",.34),this.shafts([[1.4,-5,1.6,6,.42],[3.4,-5.6,1.1,6.4,.42],[-.6,-5.4,.8,6,.42]],[.3,.18,.08])}p_bamboo(){let t=ss(64,512,(d,x,g)=>{let m=an(3),v=d.createLinearGradient(0,0,x,0);v.addColorStop(0,"#0f2420"),v.addColorStop(.35,"#3f6a55"),v.addColorStop(.6,"#2b4c40"),v.addColorStop(1,"#0c1c1a"),d.fillStyle=v,d.fillRect(0,0,x,g);for(let y=0;y<90;y++){d.globalAlpha=.12,d.strokeStyle=m()<.5?"#7fae8c":"#0a1614";let b=m()*x;d.beginPath(),d.moveTo(b,m()*g),d.lineTo(b,m()*g),d.stroke()}d.globalAlpha=1;for(let y=0;y<4;y++){let b=(y+.5)*g/4;d.fillStyle="#081412",d.fillRect(0,b,x,5),d.fillStyle="#7ea78a",d.fillRect(0,b-5,x,4)}});t.wrapT=Si;let e=an(29),i=[];for(let d=0;d<46;d++){let x=d<30,g=x?(e()-.5)*11:(e()<.5?-1:1)*(3.1+e()*2.8),m=x?-1.9-e()*4.2:-1.6+e()*3.2;i.push([g,m,.034+e()*.03,(e()-.5)*.14,(e()-.5)*.14])}let n=5.2,r=(d,x)=>{let g=new hi(.92,1,d,8,1,!1);g.translate(0,d/2,0);let m=g.attributes.uv;for(let v=0;v<m.count;v++)m.setY(v,(m.getY(v)*d+x)/1.9);return g},a=this.toon(t,11129056),o=new Gn(r(n,0),a,i.length),l=new Dt,c=new ve,h=new ri;o.castShadow=!0,o.frustumCulled=!1,i.forEach((d,x)=>{c.setFromEuler(h.set(d[3],e()*6,d[4])),o.setMatrixAt(x,l.compose(new P(d[0],0,d[1]),c,new P(d[2],1,d[2])))}),this.group.add(o),this.stalks={im:o,pos:i,mk:r,mat:a};let u=ss(128,128,(d,x,g)=>{let m=an(8);for(let v=0;v<13;v++){let y=-2.5+v*.33+m()*.3,b=34+m()*26;d.save(),d.translate(64,40),d.rotate(y+1.57),d.fillStyle=["#254a3c","#3a6b52","#16332b","#5b8f6e"][v%4],d.beginPath(),d.moveTo(0,0),d.quadraticCurveTo(6,b*.4,0,b),d.quadraticCurveTo(-6,b*.4,0,0),d.fill(),d.restore()}}),f=220,p=new Gn(new Re(1,1),new ki({map:u,alphaTest:.4,side:de,color:11983080}),f);p.frustumCulled=!1;for(let d=0;d<f;d++){let x=i[d%i.length],g=1.5+e()*2.6,m=.35+e()*.45;c.setFromEuler(h.set((e()-.5)*1.2,e()*6.28,(e()-.5)*.8)),p.setMatrixAt(d,l.compose(new P(x[0]+(e()-.5)*.6,g,x[1]+(e()-.5)*.6),c,new P(m,m,m)))}this.group.add(p),this.tufts([[-2.2,-1.9,1.2],[2.4,-2,1.3],[-3.2,-1.2,1.3],[3.3,-1,1.2],[.4,-2.6,1.1],[-1.1,-2.9,1.2],[1.6,-3,1],[-3.8,.8,1.3],[3.8,.9,1.2]],"#24463f","#0f2422",.5),this.shafts([[.6,-3.2,.9,6,-.32],[2.1,-4.2,1.3,6,-.32],[-1.8,-4.6,.8,6,-.32]],[.07,.12,.2])}cutBamboo(t,e=.75,i=3){let n=this.stalks;if(!n)return[];let r=n.pos.map((l,c)=>[Math.hypot(l[0]-t,l[1]+2.2),c]).filter(l=>!n.pos[l[1]].cut&&n.pos[l[1]][1]<-1.5).sort((l,c)=>l[0]-c[0]).slice(0,i),a=[],o=new Dt;return r.forEach(([,l],c)=>{let h=n.pos[l],u=e+c*.06;h.cut=!0;let f=new ri(h[3],0,h[4]),p=new ve().setFromEuler(f);n.im.setMatrixAt(l,o.compose(new P(h[0],0,h[1]),p,new P(h[2],u/5.2,h[2])));let d=new Pt(n.mk(5.2-u,u),n.mat);d.scale.set(h[2],1,h[2]),d.quaternion.copy(p),d.position.set(0,u,0).applyQuaternion(p),d.position.x+=h[0],d.position.z+=h[1],d.castShadow=!0,this.group.add(d);let x=new Pt(new yn(h[2]*1.02,10),new Ne({color:13624e3}));x.rotation.x=-Math.PI/2+.35,x.position.set(h[0],u+.012,h[1]),this.group.add(x),this.cut.push({m:d,t:-.12-c*.09,d:c%2?1:-1,y:d.position.y,x:d.position.x}),a.push(new P(h[0],u,h[1]))}),n.im.instanceMatrix.needsUpdate=!0,a}banners(t,e,i,n){let r=ss(128,384,(o,l,c)=>{let h=an(4);o.fillStyle=e,o.fillRect(0,0,l,c);for(let u=0;u<120;u++)o.globalAlpha=.05,o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*l,0,1+h()*5,c);o.globalAlpha=1,o.strokeStyle=i,o.lineWidth=7,o.strokeRect(6,6,l-12,c-12),o.lineWidth=2,o.strokeRect(14,14,l-28,c-28),n&&(o.fillStyle=n[1],o.font='900 78px "Noto Serif KR",serif',o.textAlign="center",[...n[0]].forEach((u,f)=>o.fillText(u,l/2,130+f*96)))}),a=this.bark("#6b4634","#2f1c14","#a87a58");this.solid(t.flatMap(([o,l,c])=>[this.cyl(o,l,.045,.035,c),this.box(o,c*.95,l+.3,.72,.035,.035),this.box(o,c*.95,l+.15,.04,.04,.3),this.cyl(o,l,.15,.11,.16)]),this.toon(a)),this.cloth(t.map(([o,l,c])=>[o,c*.94,l+.3,.54,c*.66,0]),new ki({map:r}),.8)}brazier(t,e){let i=this.bark("#6a6660","#2a2724","#a39d92");this.solid(t.flatMap(([n,r])=>[this.cyl(n,r,.2,.15,.12),this.cyl(n,r,.09,.08,.5,.1),this.cyl(n,r,.1,.24,.16,.58,12)]),this.toon(i)),t.forEach(([n,r])=>this.flame(n,.7,r,.42))}p_arena(){this.banners([[-3.7,-2.7,3.1],[3.7,-2.7,3.1],[-5.6,-4.6,3],[5.6,-4.6,3]],"#f3efe6","#b98f45",["\u6B66","#2a221c"]),this.brazier([[-2.4,-3.9],[2.4,-3.9]]);let t=this.bark("#b9aea0","#7a6f64","#e4dccf");this.solid([...this.rail(-4.7,-7,7,.78,null,{h:.52,post:.12,cap:!0,bars:[[.42,.07],[.14,.07]]})],this.toon(t))}p_pavilion(){let t=this.bark("#2c2320","#0c0908","#57463c"),e=this.toon(t);this.solid([...this.rail(-2.5,-5,5,1.25,null,{h:.5,post:.09,cap:!0,bars:[[.44,.05],[.26,.035],[.1,.035]]}),this.cyl(-2.5,-2.5,.11,.1,3.4),this.cyl(2.5,-2.5,.11,.1,3.4),this.cyl(-5,-2.5,.11,.1,3.4),this.cyl(5,-2.5,.11,.1,3.4),this.box(0,2.75,-2.5,11,.16,.14),this.box(0,2.5,-2.5,11,.05,.06)],e);let i=ss(128,256,(a,o,l)=>{let c=an(21);a.fillStyle="rgba(205,216,240,.3)",a.fillRect(0,0,o,l);for(let h=0;h<46;h++)a.fillStyle=c()<.6?"rgba(235,242,255,.14)":"rgba(60,70,100,.12)",a.fillRect(c()*o,0,1+c()*7,l)});this.cloth([[-2.05,2.68,-2.42,.9,2.35,0],[2.95,2.68,-2.42,.95,2.35,0],[-4.4,2.68,-2.42,.9,2.3,0]],new ki({map:i,transparent:!0,depthWrite:!1,emissive:1712960}),1.25);let n=[[-1.25,2.2,-2.35],[1.25,2.2,-2.35]];this.solid(n.flatMap(([a,o,l])=>[this.box(a,o+.17,l,.2,.03,.2),this.box(a,o-.17,l,.2,.03,.2),this.cyl(a,l,.008,.008,.4,o+.18,4)]),e,!1);let r=new Ne({color:Ib(16755018,1.7)});this.solid(n.map(([a,o,l])=>this.box(a,o,l,.15,.3,.15)),r,!1)}p_valley(){let t=this.bark("#4a3a30","#1c1410","#8b7566"),e=this.toon(t),i=an(77),n=[],r=[],a=(d,x,g,m,v)=>{let y=d.clone().addScaledVector(x,m),b=new hi(g*.72,g,m,7,1);if(b.translate(0,m/2,0),b.applyQuaternion(new ve().setFromUnitVectors(new P(0,1,0),x)),b.translate(d.x,d.y,d.z),n.push(b),v<3)for(let w=0;w<3;w++)r.push(d.clone().lerp(y,i()));if(!v){r.push(y);return}let S=v>3?2:2+(i()<.5?1:0);for(let w=0;w<S;w++){let _=x.clone().add(new P((i()-.5)*1.5,(i()-.28)*.9,(i()-.5)*1.1)).normalize();a(y,_,g*.68,m*(.72+i()*.2),v-1)}};a(new P(-2.7,-.05,-2.3),new P(.18,1,.05).normalize(),.13,.62,5),a(new P(3.9,-.05,-3.3),new P(-.25,1,0).normalize(),.11,.55,5),this.solid(n,e);let o=ss(64,64,d=>{d.translate(32,32);for(let x=0;x<5;x++){d.rotate(1.2566);let g=d.createRadialGradient(0,-14,2,0,-14,16);g.addColorStop(0,"#ffd9e0"),g.addColorStop(1,"#d64a68"),d.fillStyle=g,d.beginPath(),d.ellipse(0,-15,11,13,0,0,7),d.fill()}d.fillStyle="#f7d77a",d.beginPath(),d.arc(0,0,5,0,7),d.fill()}),l=r.length*2,c=new Gn(new Re(1,1),new ki({map:o,alphaTest:.4,side:de,emissive:4198424}),l),h=new Dt,u=new ve,f=new ri;c.frustumCulled=!1;for(let d=0;d<l;d++){let x=r[d>>1],g=.05+i()*.05;u.setFromEuler(f.set(i()*3,i()*6,i()*6)),c.setMatrixAt(d,h.compose(new P(x.x+(i()-.5)*.12,x.y+(i()-.5)*.12,x.z+(i()-.5)*.12),u,new P(g,g,g)))}this.group.add(c);let p=this.rail(-2.9,-.9,3.3,.7,null,{h:.62,post:.07,bars:[[.48,.045],[.24,.045]]});this.solid(p,e),this.solid([...Array(7)].map((d,x)=>{let g=new Ri(.07,8,5,0,7,0,1.6);return g.scale(1,.7,1),g.translate(-.9+x*.7,.62,-2.9),g}),this.toon(null,15659771),!1),this.rocks([[-4.3,-1.6,.55,.6],[4.7,-1.5,.6,.5],[-1.9,-3.6,.4],[5,1,.5,.5],[-5,1.1,.5,.5]],this.bark("#5a5c66","#26272e","#8d909c"),!0)}p_hall(){this.banners([[-3.9,-3,3.4],[3.9,-3,3.4],[-6.1,-5,3.3],[6.1,-5,3.3]],"#7d1414","#c39a4a",["\u76DF","#e9c877"]),this.brazier([[-2.5,-3.9],[2.5,-3.9],[-5,-3.6],[5,-3.6]])}light(t,e,i){let n=this.gU;n.uGlow.value.set(t.x,t.y*.35,t.z,i),e&&n.uGlowC.value.set(...e)}update(t,e){this.time.value+=e*.35+t*.65,this.gust*=Math.exp(-1.4*e),this.wind.value=Math.sin(this.time.value*.5)*.16+Math.sin(this.time.value*1.3)*.08+this.gust,this.gU.uGlow.value.w*=Math.exp(-9*e);for(let i of this.cut){if(i.t>2.6){i.m.visible=!1;continue}if(i.t+=t,i.t<0)continue;let n=Math.min(1,i.t/.45);i.m.position.y=i.y-n*n*.3,i.m.position.x=i.x+i.d*n*.07;let r=Math.max(0,i.t-.3);i.m.rotation.z=-i.d*r*r*.42,i.m.position.y-=r*r*.25}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.isCanvasTexture&&e.map.dispose(),e.dispose()}})}};var Db="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Lb=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.0) * 0.28 + vn(p * 4.3 + 19.0) * 0.17; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }`,Nb=`
varying vec2 vUv; uniform sampler2D tS, tB; uniform float uT, uAsp, uBloom, uRad, uCA, uVig, uHush, uLines, uDark, uInk, uImp, uSat, uCon, uFade, uShockA; uniform vec2 uC, uInkC, uPx; uniform vec3 uShock, uSh, uHi, uFadeC;
${Lb}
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
}`,wl=class{constructor(t){this.R=t,this.cam=new jn(-1,1,1,-1,0,1),this.scene=new Hn,this.samples=4,this.on=!0;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float");this.type=e?fi:Qe,this.quad=new Pt(new Re(2,2),null),this.quad.frustumCulled=!1,this.scene.add(this.quad);let i=(o,l)=>new we({vertexShader:Db,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 p; void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) { vec3 q = min(texture2D(t, vUv + p * vec2(x, y)).rgb, vec3(4.0)); float l = max(q.r, max(q.g, q.b)); c += q * smoothstep(1.05, 2.0, l); } gl_FragColor = vec4(c * 0.25, 1.0); }",{t:{value:null},p:{value:new it}}),this.blur=i("varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c = texture2D(t, vUv).rgb * 0.227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * 0.316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }",{t:{value:null},d:{value:new it}}),this.add=i("varying vec2 vUv; uniform sampler2D a, b, c; void main(){ gl_FragColor = vec4(texture2D(a, vUv).rgb * 0.7 + texture2D(b, vUv).rgb * 0.75 + texture2D(c, vUv).rgb * 0.8, 1.0); }",{a:{value:null},b:{value:null},c:{value:null}});let n=(o,l)=>({value:new it(o,l)}),r=(o,l,c)=>({value:new P(o,l,c)}),a=o=>({value:o});this.final=i(Nb,{tS:a(null),tB:a(null),uT:a(0),uAsp:a(1),uBloom:a(.62),uRad:a(0),uCA:a(0),uVig:a(.4),uHush:a(0),uLines:a(0),uDark:a(0),uInk:a(0),uImp:a(0),uSat:a(1),uCon:a(1),uFade:a(0),uShockA:a(0),uC:n(.5,.5),uInkC:n(.5,.5),uPx:n(0,0),uShock:r(.5,.5,0),uSh:r(1,1,1),uHi:r(1,1,1),uFadeC:r(0,0,0)}),this.u=this.final.uniforms,this.black=new Oi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),this.w===t&&this.h===e&&this.samples===i)return;this.free(),this.w=t,this.h=e,this.samples=i;let n={type:this.type,depthBuffer:!1,minFilter:Le,magFilter:Le,generateMipmaps:!1},r=(a,o)=>new ni(Math.max(1,Math.round(t/a)),Math.max(1,Math.round(e/a)),Object.assign({},n,o));this.rt=r(1,{depthBuffer:!0,samples:i}),this.b=[4,8,16].map(a=>[r(a),r(a)]),this.sum=r(4)}free(){this.rt&&([this.rt,this.sum,...this.b.flat()].forEach(t=>t.dispose()),this.rt=null)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,i=!0){let n=this.R,r=this.u;if(n.setRenderTarget(this.rt),n.clear(),n.render(t,e),i){let a=this.rt.texture;this.bright.uniforms.t.value=a,this.bright.uniforms.p.value.set(1.2/this.w,1.2/this.h),this.pass(this.bright,this.b[0][0]),this.b.forEach(([l,c],h)=>{let u=this.blur.uniforms;h&&(u.t.value=this.b[h-1][0].texture,u.d.value.set(.6/this.b[h-1][0].width,0),this.pass(this.blur,l)),u.t.value=l.texture,u.d.value.set(1/l.width,0),this.pass(this.blur,c),u.t.value=c.texture,u.d.value.set(0,1/l.height),this.pass(this.blur,l)});let o=this.add.uniforms;o.a.value=this.b[0][0].texture,o.b.value=this.b[1][0].texture,o.c.value=this.b[2][0].texture,this.pass(this.add,this.sum)}r.tS.value=this.rt.texture,r.tB.value=i?this.sum.texture:this.black,r.uAsp.value=this.w/this.h,r.uPx.value.set(1/this.w,1/this.h),this.pass(this.final,null)}};var ei=(s,t,e=0)=>new P(s,t,e),Te=s=>s.x+s.kx,Di=Math.random,Hd=16761946,Tl=16730666,Wd=10477823,El=16758472,nh=(s,t,e,i={})=>{let n=Te(t)-t.face*.3,r=Te(e||t)+t.face*(i.far||1.6),a=s.arena.fx==="petal"?re.petal:s.arena.fx==="fly"?re.bamboo:re.maple,o={[re.petal]:[1,.76,.84,1],[re.bamboo]:[.42,.66,.46,1],[re.maple]:[.95,.48,.16,1]}[a];s.flows.wind(n,r,i.y||.68,Wd,{n:5,r:.46,w:.13,ttl:.85}),s.stage.gust+=t.face*1.6,s.petals(ei((n+r)/2,.4),34,{tile:a,color:o,r:.9,v:1.1,dx:t.face*2.6,size:.062,ttl:1.9,grav:.7,drag:1.1})},oa=(s,t,e)=>{let i=ei(Te(t)+t.face*.3,.68),n=ei(Te(t)+t.face*3.6,.62);s.flows.lance(i,n,Hd,{w:.85,ttl:.6}),s.sfx("qi"),s.shock(i,.022),s.stage.light(i,[1,.72,.3],2.6),s.pl.position.set(Te(e),.8,.4),s.pl.color.set(Hd),s.pl.intensity=3;for(let r=0;r<26;r++)s.parts.spawn([i.x+(n.x-i.x)*Di(),.66+(Di()-.5)*.2,(Di()-.5)*.3],[t.face*(2+Di()*3),(Di()-.5)*.8,0],[1,.8,.42,1],.02,.5,0,1.6,0,{tile:re.spark,stretch:.09,add:1,glow:4})},js=(s,t,e=4,i)=>{let n=t.tip.x,r=i||t.face;s.crack(n,0,2),s.shake(.08),s.sfx("thud"),e>2&&s.sfx("qi"),s.bursts.add("ring",ei(n,.012),{s0:.4,s1:4.2,ttl:.6,color:Tl,a:.85,glow:1.4});for(let a=0;a<e;a++)s.after(a*.055,()=>{if(s.dead)return;let o=ei(n+r*a*.46,0,a%2?.22:-.18);s.flows.pillar(o,Tl,{h:1.7+Di()*.8,w:.62+a*.08,ttl:.62}),a%2&&s.crack(o.x,o.z,1.1),s.parts.burst(o,9,{speed:1.6,color:[1,.36,.16,1],size:.026,ttl:.8,grav:-.6,drag:1.2,up:2.2,tile:re.spark,stretch:.06,add:1,glow:4}),s.shake(.04)})},on=(s,t,e=1)=>{s.sfx("gather"),t.au&&(t.au.want=e);for(let i=0;i<16;i++)s.aura(t,t.conf.aura?[1,.3,.15,.9]:[1,.82,.42,.9],1)},Gd=async(s,t,e,i={})=>{s.P.hushT=1,s.petals(ei(Te(t),.7),26,{v:.5,ttl:3,size:.05,color:[1,.8,.86,1]}),t.play("focus",.18),s.frame("wide",{k:7,zoom:.92}),await s.real(i.wait||.42);let n=t.x,r=e.x+e.kx+t.face*1.02,a=t.z;t.play("lunge",.05,1.5,.9),t.rmK=0,t.trailT=.5,s.sfx("whoosh"),s.speed(!0,!0),s.zoomBlur(.03),t.z=a,t.dash=!0,await s.tween(.2,l=>{t.x=n+(r-n)*l,t.z=.34*Math.sin(l*Math.PI)}),t.dash=!1,s.speed(!1),t.kv=t.face*1.2,s.slow(.12,9),e.cur.paused=!0,await s.real(i.hold||.6),s.scale=1,s.slowT=0,s.P.hushT=0,e.cur.paused=!1;let o=ei(Te(e),.72,.06);s.cuts(o,i.n||6,{color:El,follow:e,gap:.045}),await s.real(.24),s.sfx("qi"),i.big!==!1&&s.impactCut(2),s.impact(o,{big:!0,tint:El,dir:t.face,follow:e}),s.petals(o,70,{v:2.4,ttl:2.8,r:.2,size:.07,grav:.45}),s.flows.dome(o,El,{s0:.2,s1:1.6,ttl:.5}),s.sfx("hit"),s.sfx("thud"),s.shake(.07),s.hitstop(.16),s.punch(22),e.flash.value.w=.8},Ub=(s,t,e)=>{s.hitstop(.12),s.shock(t,.012),s.cuts(t,1,{s:.7,roll:.5,ttl:.4});for(let i of[-1,1])s.parts.spawn([t.x,t.y,t.z],[.3*i,.28,.1*i],e.col,e.size||.09,2.6,.7,.6,0,{tile:e.tile,spin:3*i,flip:2});s.parts.burst(t,10,{speed:1,color:[1,1,1,.9],size:.02,ttl:.5,grav:1,drag:1,tile:re.spark,stretch:.05,add:1,glow:2})},Vd=async(s,t,e)=>{t.idleName="focus",t.x=-1.7,s.frame("crane",{cut:!0,w:3.2,hgt:2.9}),s.cine(!0),s.frame("soloB",{k:.8,cut:!1}),s.after(.4,()=>s.caption(e.open,3.2));{let r=s.run(t,-.1,1.5);t.trailT=0,await r}t.play("stand",.35),await s.real(.35),s.puff(t,8),s.frame("faceA",{cut:!0,k:1}),await s.real(1.1),t.play("focus",.4);let i=["chop","whirl","lunge"],n=["solo","soloB","hero"];for(let r=0;r<3;r++){s.frame(n[r],{k:2.5,cut:r===0});let a=s.strikePoint(t,i[r]),o=s.parts.spawn([a.x,a.y+.4,a.z],[0,-.22,0],e.col,e.size||.09,4,0,0,0,{tile:e.tile,spin:1.5,flip:1});await s.breath({dur:1-r*.12}),s.parts.kill(o),(e.slow||r===2)&&s.slow(.5,1.2),await s.attack(t,null,{clip:i[r],res:"air",speed:1.2,tail:.6,fly:r===1,keep:r===2,onHit:()=>{Ub(s,a,e),s.sfx("clash2"),r===2&&e.last(a)}}),r<2&&(s.caption(e.lines[r],2),t.face=1,Math.abs(t.x)>.9&&await s.move(t,-.2,.5)),await s.wait(.12)}s.frame("hero",{k:1.6,zoom:.9}),s.title(e.big,e.sub),await s.wait(2.4),s.cine(!1)},la={train:(s,t)=>Vd(s,t,{open:"\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.",lines:["\uD558\uB098.","\uB458."],col:[.95,.46,.16,1],tile:re.maple,size:.12,big:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",last:()=>nh(s,t,null,{far:2.6})}),awaken:(s,t)=>Vd(s,t,{open:"\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4.",lines:["\uBC84\uD2F0\uC9C0 \uC54A\uB294\uB2E4.","\uB208\uC774 \uC5B9\uD788\uBA74, \uB193\uB294\uB2E4."],col:[1,1,1,1],tile:re.snow,big:"\u843D\u6885\u7121\u8072",sub:"\uB099\uB9E4\uBB34\uC131",slow:!0,last:e=>{s.petals(e,60,{v:1.7,ttl:3.2,r:.3,size:.065,grav:.35}),s.flows.dome(ei(t.x,.1),El,{s0:.4,s1:2.4,ttl:.8}),s.P.hushT=1,s.after(1.3,()=>{s.P.hushT=0})}}),async bamboo(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uD751\uC758\uC778"),s.cine(!0);let i=(n=3,r=.8)=>{let a=s.stage.cutBamboo(Te(e),r,n);a.forEach((o,l)=>s.after(l*.05,()=>{s.cuts(o,1,{s:1.1,roll:.3,ttl:.35,color:13625087}),s.petals(o,8,{tile:re.bamboo,color:[.4,.62,.44,1],v:1.2,size:.07,ttl:2.4})})),a.length&&s.sfx("bamboo")};s.caption("\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.",2.4),s.frame("faceA",{cut:!0,k:1}),await s.real(1.1),s.frame("low",{cut:!0}),await s.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",speed:1.1,onHit:()=>i(3,.9)}],[e,t,{clip:"cross",res:"dodge",dodge:"duck",cam:"wide",speed:1.2,onHit:()=>i(2,.62)}],[e,t,{clip:"cleave",res:"block",cam:"chaseA",speed:1.2,tail:.25}]]),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:1.2,text:"\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4."}),await s.flow([[t,e,{clip:"chop",res:"block",cam:"low",speed:1.25}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",speed:1.25,tail:.02}]]),await s.cutin(t,"ser",.6),await s.attack(t,e,{clip:"lunge",res:"hit",speed:1.3,cam:"wide",name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",tail:.45,keep:!0,onHit:()=>nh(s,t,e)}),await s.reset(.3),await s.flow([[e,t,{clip:"twin",res:["block","dodge"],dodge:"side",cam:"chaseB",speed:1.35,tail:.02}],[t,e,{clip:"cross",res:"block",cam:"low",speed:1.3}]]),await s.attack(t,e,{clip:"rising",res:"hit",heavy:!0,finish:!0,cam:"wideR",speed:1.3,onHit:()=>i(2,1.1)}),s.caption("\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.",2.4),s.frame("wide",{k:2.4}),await s.wait(.35),s.smoke(ei(Te(e),.35)),s.sfx("whoosh"),e.trailT=1,e.face=1,s.shotSpec=null,await s.run(e,4.2,3.6),await s.wait(.3),s.cine(!1)},async spar(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604"),s.cine(!0),s.caption('"\uB0B4\uACF5\uC740 \uC0BC \uD560\uB9CC \uC4F0\uB9C8. \uB9C8\uC74C\uAECF \uB4E4\uC5B4\uC624\uB108\uB77C."',2.6),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.3),s.frame("wide",{cut:!0}),await s.flow([[t,e,{clip:"cross",res:"block",cam:"wide",speed:1.2}],[t,e,{clip:"chop",res:"block",speed:1.25}],[e,t,{clip:"cleave",res:"dodge",dodge:"side",cam:"chaseA",speed:1.25,tail:.02}],[t,e,{clip:"cross",res:"dodge",dodge:"duck",speed:1.3,tail:.02}],[e,t,{clip:"chop",res:"block",cam:"low",speed:1.3,tail:.3}]]),s.caption("\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.",3),await s.reset(.35),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:1.15}),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",speed:1.15}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",cam:"wideR",speed:1.3,tail:.02}],[t,e,{clip:"twin",res:["block","block"],cam:"chaseB",speed:1.4,tail:.02}]]),await s.cutin(e,"s",.55),on(s,e,.8),await s.attack(e,t,{clip:"lunge",res:"dodge",dodge:"side",cam:"wideR",name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.3,tail:.1,keep:!0,onHit:()=>{oa(s,e,t),s.petals(ei(Te(t),.5),40,{dx:e.face*2.4,v:1.2})}}),e.au&&(e.au.want=0),await s.reset(.25),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:.9}),await s.attack(e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.3,tail:.12,keep:!0}),s.slow(.6,.5),e.play("hit",.3,.55),await s.attack(t,e,{clip:"spin",res:"stop",cam:"wide",camO:{k:6,zoom:.62,ty:.7},name:"\u6DF8\u98A8\u62C2\u5875",sub:"\uCCAD\uD48D\uBD88\uC9C4",hold:.3,keep:!0,speed:1.5,onHit:()=>{e.cur.paused=!0,nh(s,t,e,{far:2.4,y:.8})}}),s.caption("\uAC80 \uB05D\uC774, \uBAA9 \uD55C \uCE58 \uC55E\uC5D0\uC11C \uBA48\uCDC4\uB2E4.",3),s.frame("faceB",{k:1.4,w:.8,hgt:.62,tx:Te(e)-.16,ty:.84,zoom:1.1}),await s.real(2.6),s.cine(!1)},async betray(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604"),s.cine(!0),s.caption('"\uBC31\uB9AC\uD604\u2014!!"',1.6),await s.cutin(t,"cry",.7),await s.flow([[t,e,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",speed:1.2}],[t,e,{clip:"cleave",res:"block",cam:"chaseB",speed:1.4,tail:.02}],[t,e,{clip:"cross",res:"dodge",dodge:"side",speed:1.4,tail:.02}]]),await s.attack(t,e,{clip:"chop",speed:1.4,res:"block",heavy:!0,repel:!0,cam:"wide"}),s.caption("\uC0BC \uD560\uC774 \uC544\uB2C8\uC5C8\uB2E4. \uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.",3),await s.wait(.3),await s.reset(),on(s,e),e.play("charge",.2,1.1),s.frame("heroB",{cut:!0,k:1}),await s.real(1),s.toIdle(e,.3),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:1.2,text:"\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C."}),await s.cutin(e,"smk",.65),await s.flow([[e,t,{clip:"leap",res:"block",fly:!0,heavy:!0,cam:"low",name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",speed:1.2,onHit:()=>{oa(s,e,t),s.crack(Te(t),0,1.9),s.caption("\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.",2.4)}}],[e,t,{clip:"cross",res:"hit",cam:"chaseA",speed:1.3,tail:.05}],[e,t,{clip:"cleave",res:"hit",heavy:!0,noslow:!0,finish:!0,cam:"wide",speed:1.25,tail:.5,onHit:()=>{s.breakSword(t,.48),s.sfx("snap"),s.slow(.16,1.6)}}]]),s.caption("\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.",2.8),s.P.hushT=.8,s.frame("faceA",{k:1.5,cut:!0,w:.6,hgt:.5}),await s.wait(1),s.P.hushT=0,await s.reset(.15),await s.attack(e,t,{clip:"lunge",res:"hit",heavy:!0,down:!0,finish:!0,cam:"wideR",keep:!0,tail:.8,speed:1.3,onHit:()=>oa(s,e,t)}),s.frame("wide",{k:1.6,zoom:.9}),e.play("stand",.6),s.unaim(e,.6),e.au&&(e.au.want=0),s.caption('"\uC228\uC73C\uB85C \uCE58\uB294 \uAC80\uC774\uB77C. \uD5C8\uB098 \uAC15\uD638\uB294 \uB0B4\uACF5\uC774\uB2E4, \uBB34\uC9C4\uC544."',3),await s.real(2.8),s.cine(!1)},async hyun(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uBC31\uB9AC\uD604"),s.cine(!0),s.caption('"\uC774\uBC88\uC5D4 \uC2ED \uD560\uB85C \uAC04\uB2E4."',2),on(s,e),s.frame("heroB",{cut:!0,k:1.2}),await s.real(1.3),await s.flow([[e,t,{clip:"cross",res:"block",cam:"wide",speed:1.3}],[e,t,{clip:"chop",res:"block",cam:"chaseA",speed:1.35}],[e,t,{clip:"cleave",res:"hit",heavy:!0,cam:"low",speed:1.3,tail:.5,onHit:()=>s.crack(Te(t),0,1.4)}]]),s.caption("\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.",2.8),await s.wait(.3),await s.reset(),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:1.5,text:"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4."});let i=()=>{t.trailT=.4,s.petals(ei(Te(t),.6),12,{v:.7,ttl:1.8,size:.05})};on(s,e),await s.cutin(e,"ang",.55),await s.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",speed:1.2,name:"\u767D\u8679\u8CAB\u65E5",sub:"\uBC31\uD64D\uAD00\uC77C",onHit:()=>{oa(s,e,t),i()}}],[e,t,{clip:"cross",res:"dodge",dodge:"weave",cam:"wideR",speed:1.35,tail:0,onHit:i}],[t,e,{clip:"cross",res:"hit",cam:"chaseB",speed:1.35,tail:.3}]]),s.caption("\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.",2.2),await s.reset(.3),on(s,e),await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["duck","side"],cam:"chaseA",speed:1.45,tail:0,onHit:i}],[t,e,{clip:"rising",res:"hit",cam:"wide",speed:1.35,tail:.3}]]),s.caption("\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.",2.2),await s.reset(.3),on(s,e),s.frame("faceB",{cut:!0,k:1.5}),await s.real(.8),await s.attack(e,t,{clip:"lunge",speed:1.45,res:"dodge",dodge:"side",cam:"wideR",keep:!0,tail:.1,onHit:()=>{oa(s,e,t),i()}}),await s.reset(.2),await s.cutin(t,"ser",.7),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Gd(s,t,e),e.down=!0,e.au&&(e.au.want=0),e.play("fall",.1,.9),t.rmK=0,t.play("stand",.5),s.slow(.35,1.1),s.frame("wideR",{k:5,cut:!0}),await s.real(1.3),e.sword.visible=!1,s.frame("wide",{k:1.5,zoom:.85}),s.caption("\uC0AC\uD615\uC758 \uAC80\uC774 \uB208 \uC704\uC5D0 \uB5A8\uC5B4\uC84C\uB2E4.",3),await s.real(2.6),s.cine(!1)},async final(s,t,e){await s.intro("\uC5F0\uBB34\uC9C4","\uB0A8\uAD81\uD601"),s.cine(!0),on(s,e,.8);let i=s.fighters&&Fb(s,e);s.caption("\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.",2.8),s.frame("heroB",{k:1.2,cut:!0}),await s.real(1),await s.cutin(e,"smk",.55),await s.flow([[e,t,{clip:"leap",res:"dodge",dodge:"hop",fly:!0,cam:"low",name:"\u8987\u5929\u7F61\u6C23",sub:"\uD328\uCC9C\uAC15\uAE30",speed:1.1,tail:.15,onHit:()=>js(s,e,5)}],[t,e,{clip:"cross",res:"block",cam:"chaseA",speed:1.35}],[t,e,{clip:"chop",res:"block",speed:1.4}],[e,t,{clip:"cleave",res:"dodge",dodge:"duck",cam:"wideR",speed:1.2,tail:.02,onHit:()=>js(s,e,2)}]]),await s.attack(t,e,{clip:"cleave",res:"block",repel:!0,heavy:!0,cam:"wide",keep:!0,tail:.3,speed:1.35}),s.flows.dome(ei(Te(e),.1),Tl,{s0:.6,s1:1.5,ttl:.9}),s.caption("\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.",2.4),s.toIdle(e,.3),on(s,e,1),await s.wait(.2),await s.flow([[e,t,{clip:"chop",res:"block",heavy:!0,cam:"chaseA",speed:1.2,onHit:()=>js(s,e,3)}],[e,t,{clip:"cleave",res:"hit",heavy:!0,finish:!0,cam:"low",speed:1.2,tail:.5,onHit:()=>js(s,e,5)}]]),s.caption("\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.",2.6),await s.wait(.35),await s.reset(),s.frame("faceA",{k:3,cut:!0}),await s.breath({dur:1.5,text:"\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B."});let n=()=>{t.trailT=.4};await s.flow([[e,t,{clip:"twin",res:["dodge","dodge"],dodge:["weave","duck"],cam:"wideR",speed:1.3,tail:.02,onHit:()=>{js(s,e,2),n()}}],[t,e,{clip:"cross",res:"hit",cam:"chaseB",speed:1.4,tail:.02}],[e,t,{clip:"chop",res:"dodge",dodge:"side",cam:"low",speed:1.3,tail:0,onHit:()=>{js(s,e,3),n()}}]]),await s.reset(.15),await s.cutin(t,"ang",.55),s.title("\u843D\u6885\u7121\u8072","\uB099\uB9E4\uBB34\uC131"),await Gd(s,t,e,{wait:.3,hold:.45,n:5}),e.play("heavy",.08,1),e.kv+=t.face*2,e.au&&(e.au.want=.3),s.frame("wideR",{k:5,cut:!0}),s.caption('"\uC774, \uC774\uB188\uC774\u2026!"',1.8),await s.wait(.9),t.face=-t.face,e.face=-e.face,t.aim=e.aim=0,await s.reset(.5),on(s,e,1.25),s.frame("faceB",{k:1.2,cut:!0,w:.6,hgt:.56}),s.caption("\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.",2.6),e.play("charge",.2,.9),e.gather=!0,s.stage.gust+=1.5,await s.real(1.1),s.frame("wide",{k:2,cut:!0,zoom:1.12,pitch:-.06});for(let c=0;c<6;c++)s.after(c*.16,()=>{if(s.dead)return;let h=c%2?1:-1;s.flows.pillar(ei(Te(e)+h*(.35+c*.13),0,-.3-Di()*.5),Tl,{h:2.6,w:.8,ttl:1}),s.crack(Te(e)+h*.3*c,-.1,1.3),s.shake(.03+c*.008),s.sfx("thud")});await s.real(1.5),s.frame("hero",{k:2.5,cut:!0,yaw:-.3}),t.play("focus",.3),await s.breath({dur:2,text:"\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4."}),e.gather=!1,i.off=!0,await s.cutin(t,"ser",.75),s.frame("wide",{cut:!0,zoom:1.05}),s.slow(.015,99),s.ink(!0,ei(Te(t),.7)),s.title("\u96EA\u88CF\u7121\u540D","\uC124\uB9AC\uBB34\uBA85"),s.sfx("wind"),await s.real(1.35);let r=t.face,a=Te(e)+r*1.02,o=t.x;s.scale=1,s.slowT=0,t.rmK=0,t.play("chop",.05,1.6,.2),t.trailT=.3,s.sfx("slash"),t.dash=!0,await s.tween(.24,c=>{t.x=o+(a-o)*c,t.z=.36*Math.sin(c*Math.PI)}),t.dash=!1;let l=ei(Te(e),.72,.3);s.slow(.02,99),s.cuts(l,1,{ink:!0,color:328965,s:7,roll:-.22,ttl:.09}),await s.real(1.25),s.ink(!1),s.scale=1,s.slowT=0,s.impactCut(2),s.breakSword(e,.4),s.sfx("snap"),s.sfx("qi"),e.au&&(e.au.want=0),e.au=null,e.play("stagger",.1,.7),t.play("stand",.4),s.impact(l,{big:!0,ring:!0,tint:Wd,dir:r}),s.flows.dome(l,16777215,{s0:.3,s1:3.4,ttl:.8}),s.shake(.09),s.sfx("hit"),s.sfx("thud"),s.frame("wideR",{cut:!0,k:3}),s.slow(.3,1.4),s.petals(ei(Te(e),.1),90,{tile:re.snow,color:[1,1,1,.95],v:2.6,r:1.1,size:.045,ttl:3,up:1.3,grav:1.1}),await s.wait(1.1),e.cur.paused=!0,s.frame("wide",{k:1.1,zoom:.92}),s.caption("\uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC774, \uC228 \uD55C \uBC88\uC5D0 \uBCA0\uC600\uB2E4.",3.2),await s.real(3.2),s.cine(!1)}};function Fb(s,t){let e={off:!1},i=()=>{s.dead||e.off||t.down||(s.parts.spawn([Te(t)+(Di()-.5)*.5,.06,(Di()-.5)*.3],[(Di()-.5)*.1,.35+Di()*.3,0],[1,.94,.92,.22],.16,1.4,0,.6,0,{tile:re.smoke,grow:2}),s.after(.12,i))};return i(),e}var qd={en:{'"\uB0B4\uACF5\uC740 \uC0BC \uD560\uB9CC \uC4F0\uB9C8. \uB9C8\uC74C\uAECF \uB4E4\uC5B4\uC624\uB108\uB77C."':`"I'll use only thirty percent. Come at me with everything."`,'"\uBC31\uB9AC\uD604\u2014!!"':'"Baekri Hyeon\u2014!!"','"\uC228\uC73C\uB85C \uCE58\uB294 \uAC80\uC774\uB77C. \uD5C8\uB098 \uAC15\uD638\uB294 \uB0B4\uACF5\uC774\uB2E4, \uBB34\uC9C4\uC544."':'"A sword that strikes with breath. But the martial world runs on inner energy, Mujin."','"\uC774, \uC774\uB188\uC774\u2026!"':'"You... you little...!"','"\uC774\uBC88\uC5D4 \uC2ED \uD560\uB85C \uAC04\uB2E4."':'"This time, I hold nothing back."',"\u2026\uBE44\uC6B4\uB2E4. \uC2A4\uC2B9\uC758 \uB9E4\uD654 \uAC00\uC9C0\uB97C \uB5A0\uC62C\uB9B0\uB2E4.":"...Empty yourself. Remember Master's plum branch.","\u2026\uC228\uC744 \uC13C\uB2E4. \uD558\uB098. \uB458. \uC14B.":"...Count your breaths. One. Two. Three.","\uAC78\uC74C\uB9C8\uB2E4 \uB208\uC774 \uB179\uC544 \uAE40\uC774 \uC624\uB978\uB2E4. \uB0B4\uACF5 \uC774 \uAC11\uC790.":"Snow melts to steam with every step. Two cycles of inner energy.","\uAC80 \uB05D\uC774, \uBAA9 \uD55C \uCE58 \uC55E\uC5D0\uC11C \uBA48\uCDC4\uB2E4.":"The blade stopped an inch from his throat.","\uAC80\uC774 \uB2FF\uC9C0 \uC54A\uB294\uB2E4.":"The blade never reaches me.","\uAC80\uC774 \uBD80\uB7EC\uC84C\uB2E4. \uC544\uBC84\uC9C0\uC758 \uAC80\uC774.":"The sword broke. My father's sword.",\uB099\uB9E4\uBB34\uC131:"Falling Plum, No Sound",\uB0A8\uAD81\uD601:"Namgung Hyeok","\uB208 \uC18D\uC5D0 \uC774\uB984\uC740 \uC5C6\uB2E4. \uB2E4 \uB0B4\uC270\uB2E4.":"In the snow there are no names. Breathe all the way out.","\uB208\uC774 \uC5B9\uD788\uBA74, \uB193\uB294\uB2E4.":"When the snow settles, let go.","\uB458.":"Two.","\uB9F9\uC8FC\uAC00 \uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC744 \uB0A8\uAE40\uC5C6\uC774 \uB04C\uC5B4\uC62C\uB9B0\uB2E4.":"The Alliance Leader draws up every drop of two cycles of inner energy.","\uBC1B\uB294 \uAC83\uB3C4, \uB9DE\uC11C\uB294 \uAC83\uB3C4 \uD798\uC774\uB2E4. \uD798\uC73C\uB85C\uB294 \uC774\uAE38 \uC218 \uC5C6\uB2E4.":"Withstanding is force. Meeting it is force. Force cannot win this.","\uBC1B\uC544 \uB0BC \uC218 \uC788\uB294 \uBB34\uAC8C\uAC00 \uC544\uB2C8\uC5C8\uB2E4.":"It was not a weight anyone could withstand.","\uBC1B\uC9C0 \uC54A\uB294\uB2E4. \uB9DE\uC11C\uC9C0 \uC54A\uB294\uB2E4. \uADF8\uC800, \uB193\uB294\uB2E4.":"Don't withstand it. Don't meet it. Just let go.",\uBC31\uB9AC\uD604:"Baekri Hyeon",\uBC31\uD64D\uAD00\uC77C:"White Rainbow Pierces the Sun","\uBC84\uD2F0\uC9C0 \uC54A\uB294\uB2E4.":"Don't hold on.","\uBCA0\uC774\uC9C0 \uC54A\uB294\uB2E4. \uAC15\uAE30\uAC00 \uBCBD\uCC98\uB7FC \uC11C \uC788\uB2E4.":"It won't cut. His qi stands like a wall.","\uBCF5\uBA74\uC774 \uB300\uC232 \uB108\uBA38\uB85C \uBAB8\uC744 \uBE80\uB2E4.":"The mask slips away beyond the bamboo.","\uC0AC\uD615\uC758 \uAC80\uC5D0\uB294 \uBE48\uD2C8\uC774 \uC5C6\uB2E4. \uC228\uC774 \uB4E4\uACE0 \uB098\uB294 \uADF8 \uC0AC\uC774\uB9CC \uBE7C\uBA74.":"My brother's sword has no openings. Except between one breath and the next.","\uC0AC\uD615\uC758 \uAC80\uC774 \uB208 \uC704\uC5D0 \uB5A8\uC5B4\uC84C\uB2E4.":"My brother's sword fell into the snow.","\uC0BC \uD560\uC774 \uC544\uB2C8\uC5C8\uB2E4. \uAC80\uC744 \uB304 \uC190\uBAA9\uBD80\uD130 \uC5B4\uAE68\uAE4C\uC9C0 \uC5BC\uC5B4\uBD99\uB294\uB2E4.":"That was not thirty percent. From wrist to shoulder, my arm goes numb.",\uC124\uB9AC\uBB34\uBA85:"Nameless in the Snow","\uC228\uC73C\uB85C \uBC1B\uC544 \uB0B8\uB2E4. \uC2A4\uC2B9\uC5D0\uAC8C \uBC30\uC6B4 \uB300\uB85C.":"Take it with breath, the way Master taught.","\uC228\uC774 \uB2E4 \uB098\uAC14\uC744 \uB54C, \uB531 \uADF8\uB54C \uBCA4\uB2E4.":"Cut when your breath is all the way out. Exactly then.","\uC2ED \uD560\uC758 \uB0B4\uACF5\uC774, \uD5C8\uACF5\uB9CC \uAC00\uB978\uB2E4.":"All his inner energy, cutting only air.",\uC5F0\uBB34\uC9C4:"Yeon Mujin","\uC774 \uAC11\uC790\uC758 \uB0B4\uACF5\uC774, \uC228 \uD55C \uBC88\uC5D0 \uBCA0\uC600\uB2E4.":"Two cycles of inner energy, cut through in a single breath.",\uCCAD\uD48D\uBD88\uC9C4:"Clear Wind Sweeps the Dust","\uD314 \uB144 \uC804 \uADF8 \uBC24\uACFC \uAC19\uC740 \uBCF5\uBA74. \uC190\uC774 \uB5A8\uB9B0\uB2E4.":"The same mask as that night eight years ago. My hands shake.",\uD328\uCC9C\uAC15\uAE30:"Heaven-Conquering Qi","\uD558\uB098, \uB458, \uC14B. \uAE38\uAC8C \uB0B4\uC270\uB2E4.":"One, two, three. A long breath out.","\uD558\uB098.":"One.",\uD751\uC758\uC778:"Man in Black","\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790":"Pupil of a Nameless Mountain","\uC774\uB984 \uC5C6\uB294 \uAC80":"The Sword Without a Name","\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615":"First Disciple of Cheongun","\uBCF5\uBA74\uC758 \uC790\uAC1D":"The Masked Assassin",\uBB34\uB9BC\uB9F9\uC8FC:"Lord of the Martial Alliance","\uD798\uC73C\uB85C\uB294 \uC774 \uAC11\uC790\uB97C \uB118\uC744 \uC218 \uC5C6\uB2E4.":"Force alone cannot overcome two cycles of inner energy.",\uC228:"breath",\uAC74\uB108\uB6F0\uAE30:"Skip","\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026":"Steadying the breath\u2026"}};var Al=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq1Zkdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:59Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var b=m.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var S=0,y=0;y<m.length;++y)v[S++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,S)}function l(m,v,y,b,S,w,_){var M=m.exports.sbrk,R=b+3&-4,A=M(R*S),D=M(w.length),U=new Uint8Array(m.exports.memory.buffer);U.set(w,D);var B=v(A,b,S,D,w.length);if(B==0&&_&&_(A,R,S),y.set(U.subarray(A,A+b*S)),M(A-M(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function d(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),S=u.length;S<m;++S)u[S]=p(b);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(b)}function x(m,v,y,b,S){for(var w=u[0],_=1;_<u.length;++_)u[_].pending<w.pending&&(w=u[_]);return new Promise(function(M,R){var A=new Uint8Array(y),D=++f;w.pending+=m,w.requests[D]={resolve:M,reject:R},w.object.postMessage({id:D,count:m,size:v,source:A,mode:b,filter:S},[A.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var b=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,v,y,b,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,y,b,r.exports[c[S]])},decodeIndexBuffer:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,y,b)},decodeIndexSequence:function(m,v,y,b){l(r,r.exports.meshopt_decodeIndexSequence,m,v,y,b)},decodeGltfBuffer:function(m,v,y,b,S,w){l(r,r.exports[h[S]],m,v,y,b,r.exports[c[w]])},decodeGltfBufferAsync:function(m,v,y,b,S){return u.length>0?x(m,v,y,h[b],c[S]):a.then(function(){var w=new Uint8Array(m*v);return l(r,r.exports[h[b]],w,m,v,y,r.exports[c[S]]),w})}}})();var mi={};mi.supported=!0;mi.ready=Promise.resolve();function pi(s){if(!s)throw new Error("Assertion failed")}function Rl(s){return s>>>1^-(s&1)}mi.decodeVertexBuffer=(s,t,e,i,n)=>{pi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/e&-16,256),o=new Uint8Array(a*e),l=r===0?e:e+e/4,c=i.length-l,h=i.slice(c,c+e),u=r===0?null:i.slice(c+e,c+l),f=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let g=Math.min(t-x,a),m=(g+15&-16)>>>4,v=(m+3&-4)>>>2,y=f;f+=r===0?0:e/4,o.fill(0);for(let b=0;b<e;b++){let S=b*g,w=r===0?0:i[y+(b>>>2)]>>>((b&3)<<1)&3;if(w===2)continue;if(w===3){o.set(i.subarray(f,f+g),S),f+=g;continue}let _=f;f+=v;for(let M=0;M<m;M++){let R=i[_+(M>>>2)]>>>((M&3)<<1)&3,A=p[r===0?0:w+1][R],D=S+(M<<4);if(A!==0)if(A===1){let U=f;f+=2;for(let B=0;B<16;B++){let C=B&7,L=i[U+(B>>>3)]>>>C&1;L===1&&(L=i[f++]),o[D+B]=L}}else if(A===2){let U=f;f+=4;for(let B=0;B<16;B++){let C=6-((B&3)<<1),L=i[U+(B>>>2)]>>>C&3;L===3&&(L=i[f++]),o[D+B]=L}}else if(A===4){let U=f;f+=8;for(let B=0;B<16;B++){let C=4-((B&1)<<2),L=i[U+(B>>>1)]>>>C&15;L===15&&(L=i[f++]),o[D+B]=L}}else o.set(i.subarray(f,f+16),D),f+=16}}for(let b=0;b<g;b++){let S=x+b;for(let w=0;w<e;w+=4){let _=r===0?0:u[w>>>2]&3;if(pi(_!==3),_===0)for(let M=w;M<w+4;M++){let R=Rl(o[M*g+b]),A=h[M]+R&255,D=S*e+M;s[D]=h[M]=A}else if(_===1)for(let M=w;M<w+4;M+=2){let R=Rl(o[M*g+b]+(o[(M+1)*g+b]<<8)),A=h[M]+(h[M+1]<<8);A=A+R&65535;let D=S*e+M;s[D]=h[M]=A&255,s[D+1]=h[M+1]=A>>>8}else if(_===2){let M=w,R=o[M*g+b]+(o[(M+1)*g+b]<<8)+(o[(M+2)*g+b]<<16)+(o[(M+3)*g+b]<<24),A=h[M]+(h[M+1]<<8)+(h[M+2]<<16)+(h[M+3]<<24),D=u[w>>>2]>>>4;A=A^(R>>>D|R<<32-D);let U=S*e+M;s[U]=h[M]=A&255,s[U+1]=h[M+1]=A>>>8&255,s[U+2]=h[M+2]=A>>>16&255,s[U+3]=h[M+3]=A>>>24}}}}let d=Math.max(l,r===0?32:24);if(pi(f==i.length-d),n==="OCTAHEDRAL"){pi(e===4||e===8);let x=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4),g=e===4?127:32767;for(let m=0;m<t*4;m+=4){let v=x[m+0],y=x[m+1],b=x[m+2];v/=b,y/=b;let S=1-Math.abs(v)-Math.abs(y),w=Math.max(-S,0);v-=v>=0?w:-w,y-=y>=0?w:-w;let _=g/Math.sqrt(v*v+y*y+S*S);x[m+0]=Math.round(v*_),x[m+1]=Math.round(y*_),x[m+2]=Math.round(S*_)}}else if(n==="QUATERNION"){pi(e===8);let x=new Int16Array(s.buffer,s.byteOffset,t*4);for(let g=0;g<t*4;g+=4){let m=x[g+3],v=m&3,y=Math.SQRT1_2/(m|3),b=x[g+0]*y,S=x[g+1]*y,w=x[g+2]*y,_=Math.sqrt(Math.max(0,1-b*b-S*S-w*w));x[g+(v+1)%4]=Math.round(b*32767),x[g+(v+2)%4]=Math.round(S*32767),x[g+(v+3)%4]=Math.round(w*32767),x[g+(v+0)%4]=Math.round(_*32767)}}else if(n==="EXPONENTIAL"){pi((e&3)===0);let x=new Uint32Array(1),g=new Float32Array(x.buffer),m=new Int32Array(s.buffer,s.byteOffset,t*(e/4)),v=new Float32Array(s.buffer,s.byteOffset,t*(e/4));for(let y=0;y<t*(e/4);y++){let b=m[y],S=b>>24,w=b<<8>>8;x[0]=S+127<<23,v[y]=g[0]*w}}else if(n==="COLOR"){pi(e===4||e===8);let x=(1<<e*2)-1,g=new(e===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,t*4),m=new(e===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,t*4);for(let v=0;v<t*4;v+=4){let y=g[v+0],b=m[v+1],S=m[v+2],w=g[v+3],M=(1<<31-Math.clz32(w)+1)-1,R=y+b-S,A=y+S,D=y-b-S,U=w&M>>1;U=U<<1|U&1;let B=x/M;g[v+0]=Math.round(R*B),g[v+1]=Math.round(A*B),g[v+2]=Math.round(D*B),g[v+3]=Math.round(U*B)}}};function rs(s,t){return s[s.offset-1-t&s.length-1]}function Ue(s,t){let e=s.offset;s[e]=t,s.offset=e+1&s.length-1}mi.decodeIndexBuffer=(s,t,e,i)=>{pi(i[0]===225),pi(t%3===0),pi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=t/3,a=1,o=a+r,l=i.length-16;function c(){let g=0;for(let m=0;;m+=7){let v=i[o++];if(g|=(v&127)<<m,v<128)return g}}let h=0,u=0,f=new Uint32Array(32),p=new Uint32Array(16);f.offset=0,p.offset=0;function d(g){return u+=Rl(g)}let x=0;for(let g=0;g<r;g++){let m=i[a++],v=m>>>4,y=m&15;if(v<15){let b=rs(f,(v<<1)+0),S=rs(f,(v<<1)+1),w=-1;if(y===0)w=h++,Ue(p,w);else if(y<13)w=rs(p,y);else if(y===13)w=--u,Ue(p,w);else if(y===14)w=++u,Ue(p,w);else if(y===15){let _=c();w=d(_),Ue(p,w)}Ue(f,S),Ue(f,w),Ue(f,w),Ue(f,b),n[x++]=b,n[x++]=S,n[x++]=w}else{let b=-1,S=-1,w=-1;if(y<14){let _=i[l+y],M=_>>>4,R=_&15;b=h++,M===0?S=h++:S=rs(p,M-1),R===0?w=h++:w=rs(p,R-1),Ue(p,b),M===0&&Ue(p,S),R===0&&Ue(p,w)}else{let _=i[o++];_===0&&(h=0);let M=_>>>4,R=_&15;y===14?b=h++:b=d(c()),M===0?S=h++:M===15?S=d(c()):S=rs(p,M-1),R===0?w=h++:R===15?w=d(c()):w=rs(p,R-1),Ue(p,b),(M===0||M===15)&&Ue(p,S),(R===0||R===15)&&Ue(p,w)}Ue(f,b),Ue(f,S),Ue(f,S),Ue(f,w),Ue(f,w),Ue(f,b),n[x++]=b,n[x++]=S,n[x++]=w}}};mi.decodeIndexSequence=(s,t,e,i)=>{pi(i[0]===209),pi(e===2||e===4);let n;e===2?n=new Uint16Array(s.buffer):n=new Uint32Array(s.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<t;l++){let c=a(),h=c&1,u=Rl(c>>>1);n[l]=o[h]+=u}};mi.decodeGltfBuffer=(s,t,e,i,n,r)=>{let a={ATTRIBUTES:mi.decodeVertexBuffer,TRIANGLES:mi.decodeIndexBuffer,INDICES:mi.decodeIndexSequence};pi(a[n]!==void 0),a[n](s,t,e,i,r)};mi.decodeGltfBufferAsync=(s,t,e,i,n)=>{let r=new Uint8Array(s*t);return mi.decodeGltfBuffer(r,s,t,e,i,n),Promise.resolve(r)};function Xd(s){let t={p:{}},e=(h,u)=>t.p[h]||(t.p[h]=u().catch(f=>{throw delete t.p[h],f}));async function i(h){let u=await fetch(h);if(!u.ok)throw new Error(h+" "+u.status);return u.json()}async function n(h){let u=await fetch(h);if(!u.ok)throw new Error(h+" "+u.status);return new Uint8Array(await u.arrayBuffer())}let r=h=>h.data?Promise.resolve(Uint8Array.from(atob(h.data),u=>u.charCodeAt(0))):n(s+h.file),a=()=>e("dec",()=>(Al.supported?Al.ready.then(()=>Al):Promise.reject(new Error("no wasm"))).catch(()=>mi)),o=h=>e("m:"+h,async()=>{let u=await i(s+h+".json");if(!u.bin)return u;let[f,p]=await Promise.all([r(u.bin),a()]),d=R=>f.subarray(u.bin.at[R][0],u.bin.at[R][0]+u.bin.at[R][1]),x=u.n,g=new Uint8Array(x*24),m=new Uint8Array(u.bin.icount*u.bin.isz);p.decodeVertexBuffer(g,x,24,d("v")),p.decodeIndexBuffer(m,u.bin.icount,u.bin.isz,d("i"));let v=new Uint8Array(x*6),y=new Uint8Array(x*4),b=new Uint8Array(x*4),S=new Uint8Array(x*4),w=new Uint8Array(x*3),_=u.lod?new Uint8Array(x*3):null,M=u.lod&&u.lod.map((R,A)=>{let D=new Uint8Array(R*u.bin.isz);return p.decodeIndexBuffer(D,R,u.bin.isz,d("ls"[A])),D});for(let R=0,A=0;R<x;R++,A+=24){for(let D=0;D<6;D++)v[R*6+D]=g[A+D];for(let D=0;D<4;D++)y[R*4+D]=g[A+6+D],b[R*4+D]=g[A+10+D],S[R*4+D]=g[A+14+D];for(let D=0;D<3;D++)w[R*3+D]=g[A+18+D],_&&(_[R*3+D]=g[A+21+D])}return Object.assign(u,{pos:v,uv:y,jo:b,we:S,nor:w,idx:m},_?{cloth:_,lodL:M[0],lodS:M[1]}:{})});return{model:o,texture:h=>e("t:"+h,()=>new Kn().loadAsync(s+h+".webp")),clips:()=>e("clips",async()=>{let[h,u]=await Promise.all([i(s+"clips.json"),o("mj")]),f=h;if(h.bin){let[p,d]=await Promise.all([r(h.bin),a()]);f={};let x=(g,m,v)=>{let y=new Uint8Array(m*v),b=h.bin.at[g];return d.decodeVertexBuffer(y,m,v,p.subarray(b[0],b[0]+b[1])),y};for(let[g,m]of Object.entries(h.clips)){let v=Object.assign({},m,{rot:{},tr:{}});for(let[y,b]of Object.entries(m.rot))v.rot[y]=x(g+"/r/"+y,b,8);for(let[y,b]of Object.entries(m.tr||{}))v.tr[y]=x(g+"/t/"+y,b,12);f[g]=v}}return Dd(f,u.rest[0])})}}var jd="b3d/",Pn={mj:{model:"mj",scale:1,idle:"idleG",hem:.33,trail:10475775,sword:{kind:"jian",len:.44,blade:14213868,guard:6181440,grip:3806482,tassel:2903930}},bh:{model:"bh",scale:1.05,gold:!0,idle:"idleH",trail:16767370,sword:{kind:"jian",len:.5,blade:15920350,guard:13214812,grip:15524556,tassel:15787728}},ng:{model:"ng",scale:1.12,idle:"idleC",dark:!0,trail:16726556,sword:{kind:"dao",len:.56,w:.036,blade:13222586,guard:9313812,grip:2233360,tassel:null},aura:16726556},mask:{model:"mask",scale:1,idle:"idleC",trail:10120191,dark:!0,sword:{kind:"jian",len:.48,blade:5985896,guard:2760752,grip:1709088,tassel:8000544}}},Ob=.44+.097;Pn.mjb=Object.assign({},Pn.mj,{trail:16762580,sword:{kind:"branch",len:.5}});Pn.mjh=Object.assign({},Pn.mj,{sword:Object.assign({},Pn.mj.sword,{len:.27}),reachK:(.27+.097)/Ob});var Kd={mj:"\uBB34\uBA85 \uC0B0\uACE8\uC758 \uC81C\uC790",mjh:"\uC774\uB984 \uC5C6\uB294 \uAC80",bh:"\uCCAD\uC6B4\uBB38 \uB300\uC0AC\uD615",mask:"\uBCF5\uBA74\uC758 \uC790\uAC1D",ng:"\uBB34\uB9BC\uB9F9\uC8FC"},ln={out:s=>1-Math.pow(1-s,3),io:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,lin:s=>s},Fe=(s,t,e)=>Math.max(t,Math.min(e,s)),kb=(s,t)=>s.spin!==void 0?s.spin:{wide:.05,wideR:-.05,low:.07,otsA:.05,otsB:-.05,chaseA:.06,chaseB:-.06}[t]||0,ze=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},Bb=`
.b3{position:absolute;inset:0;overflow:hidden;font-family:"Gowun Batang","Noto Serif KR",serif;color:#f4ecdc;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.b3 canvas{position:absolute;inset:0;width:100%;height:100%}
.b3 .bar{position:absolute;left:0;right:0;height:7.5%;background:#070605;z-index:3;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.b3 .bar.t{top:0;transform:translateY(-100%)}.b3 .bar.b{bottom:0;transform:translateY(100%)}
.b3.cine .bar{transform:none}
.b3 .cap{position:absolute;left:50%;bottom:calc(10% + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(860px,92%);box-sizing:border-box;padding:.45em 2.6em .5em;text-align:center;font-size:clamp(18px,3.1vh,27px);line-height:1.55;background:linear-gradient(90deg,transparent,rgba(8,7,6,.62) 18%,rgba(8,7,6,.62) 82%,transparent);text-shadow:0 2px 5px #000,0 0 12px #000;z-index:5;opacity:0;transition:opacity .35s;pointer-events:none}
.b3 .cap.on{opacity:1}
.b3 .name{position:absolute;right:7%;top:12%;z-index:5;writing-mode:vertical-rl;text-orientation:upright;font-family:"Noto Serif KR",serif;font-weight:900;font-size:clamp(44px,9.5vh,96px);letter-spacing:.08em;line-height:1;color:#f8f0e0;text-shadow:0 0 22px rgba(0,0,0,.95),3px 3px 0 rgba(0,0,0,.7);filter:url(#rough);pointer-events:none;opacity:0}
.b3 .name i{display:inline-block;font-style:normal;opacity:0;transform:scale(2);filter:blur(12px)}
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
.b3 .vs .veil{position:absolute;inset:0;background:linear-gradient(0deg,rgba(4,4,6,.88),transparent 46%)}
.b3 .vs b{position:absolute;bottom:11%;font-family:"Nanum Brush Script",cursive;font-weight:400;font-size:clamp(52px,15vh,132px);line-height:1;color:#f8f0e0;text-shadow:0 0 26px #000,3px 4px 0 rgba(0,0,0,.65);opacity:0;white-space:nowrap}
.b3 .vs .l b{left:6%}.b3 .vs .r b{right:6%}
.b3 .vs i{position:absolute;bottom:calc(11% + clamp(56px,15.4vh,138px));font-style:normal;font-family:"Noto Serif KR",serif;font-size:clamp(12px,2.2vh,17px);letter-spacing:.22em;color:#d9c59a;opacity:0;white-space:nowrap}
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
@media (max-aspect-ratio:4/5){.b3 .name{font-size:clamp(40px,7vh,72px);top:14%}.b3 .bar{height:7%}}
`,ca={tier:void 0,dpr:void 0},si=null,Ys=null,sh={},rh=s=>sh[s]||(sh[s]=new Kn().loadAsync(s).catch(()=>{delete sh[s];let t=document.createElement("canvas");t.width=t.height=4;let e=t.getContext("2d");return e.fillStyle="#777",e.fillRect(0,0,4,4),new Ai(t)})),Yd=s=>jd+"floor_"+(Cn[s]||Cn.arena).floor+".webp",{model:Jd,texture:Zd,clips:$d}=Xd(jd),Js={clips:null};function Qd(s={}){let t=[s.a||"mj",s.b].filter(Boolean);return Promise.all([$d(),rh(Yd(s.arena)),...t.flatMap(e=>[Jd(Pn[e].model),Zd(Pn[e].model)])]).catch(()=>{})}async function zb(s){let t=Pn[s],e=t.model,[i,n,r]=await Promise.all([Jd(e),Zd(e),$d()]);Js.clips=r;let a=new gl(i,n,{sword:t.sword||{len:.01},ghost:t.trail});return a.setClips(r),a.id=s,a.conf=t,a.root.scale.setScalar(t.scale),t.sword||(a.sword.visible=!1),a}var ah=class{constructor(t,e){this.dprCap=ca.dpr,this.id=t,this.ctx=e,this.lang=e.lang||"ko",this.dead=!1,this.paused=!1,this.t=0,this.scale=1,this.freeze=0,this.waits=[],this.tweens=[],this.result={flags:[]},this.events=[],this.rt=0,this.capEnd=0,this.nameEnd=0,this.shakeAmp=0,this.camS={yaw:0,pitch:.08,dist:3,tx:0,ty:.52,tz:0,fov:34},this.camT=Object.assign({},this.camS),this.camK=4,this.punchF=0,this.punchV=0,this.camSpin=0,this.shotSpec=null,this.camS.roll=this.camT.roll=0,this.rollK=0,this.fp=new P(0,.6,0),this.P={rad:0,ca:0,lines:0,linesT:0,dark:0,sA:0,sT:9,imp:[],ink:0,inkT:0,hush:0,hushT:0,fade:0,fadeD:1,dim:1,dimT:1}}build(){let t=this.ctx.root;if(t.textContent="",!document.getElementById("b3css")){let o=ze("style");o.id="b3css",o.textContent=Bb,document.head.appendChild(o)}let e=this.el=ze("div","b3");t.appendChild(e),si||(si=new cl({antialias:!1,alpha:!1,powerPreference:"high-performance"}),si.setClearColor(0,1),si.shadowMap.enabled=!0,si.shadowMap.type=Yn,Ys=new wl(si)),e.appendChild(si.domElement),this.cap=ze("div","cap"),this.name=ze("div","name"),this.vs=ze("div","vs"),this.band=ze("div","band"),this.loadEl=ze("div","load",this.tx("\uC228\uC744 \uACE0\uB974\uB294 \uC911\u2026"));let i=this.skipBtn=ze("button","skip",this.tx("\uAC74\uB108\uB6F0\uAE30"));i.type="button",i.onclick=o=>{o.stopPropagation(),this.finish(!0)},[ze("div","bar t"),ze("div","bar b"),this.cap,this.band,this.name,this.vs,i,this.loadEl].forEach(o=>e.appendChild(o)),this.scene=new Hn,this.cam=new Je(34,1,.05,60);let n=this.arena=Cn[this.ctx.cfg.arena]||Cn.arena;this.scene.add(new zr(n.sky,n.gnd,n.amb));let r=this.sun=new ks(n.sunC,n.sunI);this.sunD=new P(...n.sun).normalize(),this.scene.add(r,r.target),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-2.7,right:2.7,top:2.4,bottom:-2.2,near:.5,far:12}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=2.2,this.fill=new ks(n.sky,this.sunD.z<0?1.15:.35),this.scene.add(this.fill,this.fill.target),this.pl=new Vr(16777215,0,4,1.6),this.scene.add(this.pl),rn.rim.value.set(...n.rim);let a=Ys.u;a.uSh.value.set(...n.sh),a.uHi.value.set(...n.hi),a.uSat.value=n.sat,a.uCon.value=n.con;for(let o of["uInk","uImp","uRad","uCA","uLines","uShockA","uHush","uFade"])a[o].value=0;this.parts=new bl(this.scene),this.bursts=new _l(this.scene),this.arcs=new vl(this.scene),this.flows=new yl(this.scene),this.debris=[],this.fighters=[],this.onResize=()=>this.resize(),addEventListener("resize",this.onResize),this.resize()}resize(){let t=this.el.clientWidth||2,e=this.el.clientHeight||2,i=Math.min(window.devicePixelRatio||1,t*e>12e5?1.5:2,this.dprCap||9);si.setPixelRatio(i),si.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.portrait=t/e<.8;let n=this.tier=this.tier===void 0?window.__bTier!==void 0?window.__bTier:ca.tier!==void 0?ca.tier:2:this.tier;Ys.size(t*i,e*i,n>1?4:0),rn.px.value.set(1/t,1/e),rn.line.value=Math.max(.75,Math.min(t,e)/720*1.05),this.sun&&this.sun.shadow.mapSize.x!==(n>0?1024:512)&&(this.sun.shadow.mapSize.set(n>0?1024:512,n>0?1024:512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}async addFighter(t,e,i){let n=await zb(t);n.x=n.home=e,n.face=i,n.play(n.conf.idle,0),n.idleName=n.conf.idle;let r=new Pt(this.bursts.plane,new Ne({map:this.bursts.tex.blob,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.scale.set(.5,.34,1),r.position.y=.004,r.renderOrder=-7,r.material.opacity=.55,this.scene.add(r),n.shadow=r,n.conf.aura?(n.shroud(16722448,16747072,.5),n.au=this.flows.aura(n,n.conf.aura,2753030),n.au.want=.42):n.conf.gold&&(n.shroud(16747034,16765040,.3),n.au=this.flows.aura(n,16761946,8010248)),this.scene.add(n.root),this.fighters.push(n),n.update(0),n}wait(t){return new Promise((e,i)=>this.waits.push({at:this.t+t,res:e,rej:i}))}real(t){return new Promise((e,i)=>{let n={real:t,res:e,rej:i};this.waits.push(n)})}tween(t,e,i=ln.out){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r}))}rtween(t,e,i=ln.lin){return new Promise((n,r)=>this.tweens.push({t:0,d:Math.max(.001,t),fn:e,e:i,res:n,rej:r,real:!0}))}after(t,e){this.real(t).then(e,()=>{})}hitstop(t){this.ctx.reduce||(this.freeze=Math.max(this.freeze,t))}slow(t,e){this.scale=t,this.slowT=e}shake(t){this.ctx.reduce||(this.shakeAmp=Math.max(this.shakeAmp,t))}sfx(t){try{this.ctx.sfx(t)}catch{}}shot(t,e){Object.assign(this.camT,t),e&&(this.camK=e),t.cut&&Object.assign(this.camS,this.camT)}frame(t,e={}){let i=this.fighters[0],n=this.fighters[1],r=n?(i.x+n.x)/2:i.x,a=n?Math.abs(n.x-i.x):0,o=this.portrait,l={wide:{yaw:o?1.15:.12,pitch:.07,tx:r,ty:.52,w:a+(o?.55:.8),hgt:1.38},wideR:{yaw:o?-1.15:-.3,pitch:.1,tx:r,ty:.52,w:a+(o?.55:.8),hgt:1.38},low:{yaw:o?1.05:.35,pitch:-.1,tx:r,ty:.44,w:a+(o?.45:.6),hgt:1.22},top:{yaw:.5,pitch:.75,tx:r,ty:.3,w:a+1.2,hgt:2},otsA:{yaw:-1.15,pitch:.1,tx:r+.1,ty:.6,w:a*.55+.9,hgt:1.25},otsB:{yaw:1.15,pitch:.1,tx:r-.1,ty:.6,w:a*.55+.9,hgt:1.25},closeA:{yaw:.55,pitch:.02,tx:i.x+.06,ty:.8*i.conf.scale,w:.62,hgt:.62},faceA:{yaw:.95*i.face,pitch:-.16,tx:i.x+i.kx+.05,ty:.88*i.conf.scale,w:.42,hgt:.38},faceB:{yaw:.95*(n?n.face:-1),pitch:-.16,tx:n?n.x+n.kx-.05:r,ty:.88*(n?n.conf.scale:1),w:.42,hgt:.38},closeB:{yaw:-.55,pitch:.02,tx:n?n.x-.06:r,ty:.8*(n?n.conf.scale:1),w:.62,hgt:.62},solo:{yaw:o?.5:.35,pitch:.08,tx:i.x,ty:.52,w:1.5,hgt:1.45},chaseA:{yaw:-.95,pitch:.02,tx:r+.05,ty:.52,w:a*.6+.8,hgt:1.2},chaseB:{yaw:.95,pitch:.02,tx:r-.05,ty:.52,w:a*.6+.8,hgt:1.2},soloB:{yaw:-.9,pitch:.22,tx:i.x,ty:.5,w:1.5,hgt:1.5},hero:{yaw:.25,pitch:-.13,tx:i.x,ty:.56,w:1.1,hgt:1.22},heroB:{yaw:-.25,pitch:-.13,tx:n?n.x:i.x,ty:.6,w:1.1,hgt:1.3},crane:{yaw:0,pitch:.42,tx:r,ty:.35,w:a+2.2,hgt:2.6}}[t]||{};if(this.shotSpec=[t,Object.assign({},e)],this.camSpin=kb(e,t),/^(face|close)/.test(t)){let g=/B$/.test(t)?n:i;if(g){let m=this.faceView(g);l.yaw=m[0],l.pitch=m[1],e.cut===void 0&&Math.abs(m[0]-this.camS.yaw)>.75&&(l.cut=!0)}}let c=Object.assign({},l,e),h=c.fov||34,u=h*Math.PI/360,f=Math.atan(Math.tan(u)*this.cam.aspect),p=(c.w||2)*(.35+.65*Math.abs(Math.cos(c.yaw))),d=Math.max(p/(2*Math.tan(f)),(c.hgt||1.4)/(2*Math.tan(u))),x=c.cut!==void 0?c.cut:Math.abs(c.yaw-this.camS.yaw)>.75;this.shot({yaw:c.yaw,pitch:c.pitch,tx:c.tx,ty:c.ty,tz:0,dist:d*(o?Math.max(.9,c.zoom||1):c.zoom||1),fov:h,cut:x,roll:c.roll||0},c.k||4)}faceView(t){let e=t.bone.Head.matrixWorld.elements,i=Math.hypot(e[8],e[9],e[10])||1,n=Math.atan2(e[8],e[10]),r=[n-.55,n+.55].map(o=>Math.atan2(Math.sin(o),Math.cos(o))),a=Math.abs(r[0])<Math.abs(r[1])?r[0]:r[1];return[Fe(a,-1.25,1.25),Fe(Math.asin(Fe(e[9]/i,-1,1))*.75,-.42,.12)]}follow(){let t=this.shotSpec;if(!t||!this.fighters.length)return;let[e,i]=t,n=/^ots|^chase/.test(e),r={wide:.8,wideR:.8,low:.6}[e];if(/^(face|close)/.test(e)){let y=/B$/.test(e)?this.fighters[1]:this.fighters[0];if(!y)return;let b=y.bone.Head.matrixWorld.elements,S=e[0]==="c",w=this.faceView(y);i.yaw===void 0&&(this.camT.yaw=w[0]),i.pitch===void 0&&(this.camT.pitch=w[1]),i.tx===void 0&&(this.camT.tx=b[12]+y.face*(S?.05:.035)),i.ty===void 0&&(this.camT.ty=b[13]+(S?-.06:.045)*y.conf.scale),this.camT.tz=y.z,this.camFast=8;return}if(!n&&!r){this.fighters.length===1&&(this.camT.tx=this.fighters[0].x);return}let a=this.fighters[0],o=this.fighters[1],l=y=>y.x+y.kx,c=o?(l(a)+l(o))/2:l(a),h=o?Math.min(3.4,Math.abs(l(o)-l(a))):0,u=this.portrait,f=this.camT,p=0;this.fighters.forEach(y=>{p=Math.max(p,y.bone.Hips.matrixWorld.elements[13]/y.conf.scale)});let d=Math.max(0,p-.55);f.tx=c+(n?/A$/.test(e)?.07:-.07:0),f.ty=(i.ty||(n?.52:e==="low"?.44:.5))+d*.75,this.camFast=d>.02?9:0;let x=n?h*.6+.8:h+(u?.5:r),g=(n?1.36:e==="low"?1.4:1.5)+d*1.5,m=f.fov*Math.PI/360,v=Math.atan(Math.tan(m)*this.cam.aspect);f.dist=Math.max(x*(.35+.65*Math.abs(Math.cos(f.yaw)))/(2*Math.tan(v)),g/(2*Math.tan(m)))*(u?Math.max(.9,i.zoom||1):i.zoom||1)}punch(t){this.ctx.reduce||(this.punchV-=t)}drive(t){let e=t.cur,i=e&&e.getClip().meta;if(!i||!i.rm){t.rmA=null;return}let r=(l=>{let c=Fe(l*i.fps,0,i.rm.length-1),h=Math.floor(c),u=Math.min(i.rm.length-1,h+1);return i.rm[h]+(i.rm[u]-i.rm[h])*(c-h)})(e.time);(t.rmA!==e||e.time<t.rmT&&i.loop!==1)&&(t.rmA=e,t.rmV=0);let a=r-t.rmV;i.loop===1&&a<-.5&&(a+=i.rm[i.rm.length-1]),t.rmV=r,t.rmT=e.time,a*=t.conf.scale*(t.rmK===void 0?1:t.rmK);let o=this.fighters.find(l=>l!==t);if(o&&t.rmGap&&a>0){let l=(o.x+o.kx-t.x-t.kx)*t.face;l>0&&(a=Math.min(a,Math.max(0,l-t.rmGap)))}t.x+=t.face*a}tx(t){return t&&this.lang!=="ko"&&(qd[this.lang]||{})[t]||t}caption(t,e=2.2){t=this.tx(t),this.cap.textContent=t||"",this.cap.classList.toggle("on",!!t),this.capEnd=t&&e?this.rt+e:0}title(t,e,i=""){this.name.className="name "+i,this.name.innerHTML=[...t].map((n,r)=>'<i style="animation-delay:'+(r*.11).toFixed(2)+'s">'+n+"</i>").join("")+(e?"<small></small>":""),e&&(this.name.querySelector("small").textContent=this.tx(e)),this.name.offsetWidth,this.name.classList.add("on"),this.sfx("brush"),this.nameEnd=this.rt+2.3}flashNow(t=.8,e=.25,i="#fff"){let n=this.P;n.fade=Math.min(.3,t*(this.ctx.reduce?.12:.34)),n.fadeD=e,Ys.u.uFadeC.value.set(...new Ct(i).convertLinearToSRGB().toArray())}speed(t,e){this.ctx.reduce||(this.P.linesT=t?e?.85:.6:0,t&&(this.P.dark=e?1:0))}focus(t){this.fp.copy(t)}zoomBlur(t){this.ctx.reduce||(this.P.rad=Math.max(this.P.rad,t))}shock(t,e=.02){this.ctx.reduce||(this.focus(t),this.P.sA=e,this.P.sT=0)}impactCut(t=2){!this.ctx.reduce&&!this.ctx.quick&&(this.P.imp=t>1?[[1,.05],[2,.05]]:[[1,.055]])}ink(t,e){this.P.inkT=t?1:0,e&&this.focus(e),t&&(this.P.ink=Math.max(this.P.ink,.001)),this.P.inkP=this.fp.clone()}cine(t){this.el.classList.toggle("cine",!!t)}impact(t,e={}){let i=new Ct(e.tint||16769712),n=i.clone().convertLinearToSRGB().toArray(),r=this.bursts,a=this.parts,o=!!e.big,l=e.dir||0,c=this.arena.fx==="snow";if(this.focus(t),r.add("star",t,{s0:o?.4:.2,s1:o?1.35:.62,ttl:o?.18:.12,color:e.guard?16766088:i,glow:o?1.7:1.35,front:!0,follow:e.follow}),r.add("flare",t,{s0:o?.6:.32,s1:o?1.2:.55,ttl:o?.24:.16,color:i,glow:.8,a:.55,front:!0}),e.guard?(r.add("cut",t,{s0:.5,s1:o?2.2:1.35,ttl:.15,color:16773324,glow:1.9,roll:(e.roll||0)+(Math.random()-.5)*.5,front:!0,thin:.6}),a.burst(t,o?54:32,{speed:o?3.6:2.7,color:[1,.72,.34,1],size:.02,ttl:.42,grav:7,drag:1.2,up:.9,tile:re.spark,stretch:.05,add:1,glow:5,dir:[l*.9,.5,0]}),a.burst(t,10,{speed:1.1,color:[1,.5,.18,1],size:.022,ttl:.9,grav:2.4,drag:1.6,tile:re.dot,add:1,glow:4})):(a.burst(t,o?46:24,{speed:o?4.2:2.8,color:[n[0]*.5+.5,n[1]*.5+.5,n[2]*.5+.5,1],size:.022,ttl:.3,grav:3,drag:2.6,up:.8,tile:re.spark,stretch:.07,add:1,glow:3.4,dir:[l*1.8,.4,0]}),e.ink!==!1&&(a.burst(t,o?26:13,{speed:o?2.6:1.7,color:[.05,.03,.04,.96],size:.045,ttl:.75,grav:6.5,drag:.8,tile:re.drop,stretch:.035,dir:[l*1.3,.5,0]}),r.add("splat",t,{s0:.12,s1:o?.78:.42,ttl:o?.5:.34,a:.72,follow:e.follow}))),this.pl.position.copy(t).add(new P(0,.1,.35)),this.pl.color.set(e.guard?16761466:i),this.pl.intensity=o?1.7:1,this.stage.light(t,n,o?2.4:1.2),o){let h=new P(t.x,.012,t.z);this.shock(t,.022),this.zoomBlur(.03),this.P.ca=Math.max(this.P.ca,.012),this.stage.gust+=l*.9,this.flows.dome(new P(t.x,.02,t.z),i,{s1:1.4,ttl:.36}),e.ring!==!1&&r.add("ring",h,{s0:.3,s1:3.4,ttl:.55,color:i,glow:1.3,a:.8}),a.burst(h,20,{speed:1.7,color:c?[1,1,1,.5]:[.66,.6,.54,.34],size:.34,ttl:.9,grav:-.15,drag:2.6,up:.25,tile:re.smoke,grow:1.6}),a.burst(h,c?26:12,{speed:2.1,color:c?[1,1,1,.95]:[.42,.36,.32,1],size:.04,ttl:.8,grav:6,drag:.6,up:1.5,tile:c?re.snow:re.shard,spin:9})}else this.P.ca=Math.max(this.P.ca,.005)}cuts(t,e,i={}){let n=Math.random()*3;for(let r=0;r<e;r++)this.after(r*(i.gap||.05),()=>{if(this.dead)return;let a=t.clone().add(new P((Math.random()-.5)*.16,(Math.random()-.5)*(i.h||.42),.05));this.bursts.add(i.ink?"gash":"cut",a,{s0:.3,s1:(i.s||1.7)*(.75+Math.random()*.5),ttl:i.ttl||.3,color:i.color===void 0?16777215:i.color,glow:i.glow||2.4,roll:i.roll===void 0?n+r*2.1:i.roll,thin:.75,front:!0,follow:i.follow}),r%2===0&&this.sfx("slash")})}petals(t,e,i={}){let n=i.tile===void 0?re.petal:i.tile,r=i.color||[1,.72,.8,1],a=Math.random;for(let o=0;o<e;o++){let l=a()*6.283,c=(i.r||.5)*Math.sqrt(a()),h=(i.v||1)*(.4+a());this.parts.spawn([t.x+Math.cos(l)*c,t.y+(a()-.3)*(i.h||.8),t.z+Math.sin(l)*c*.8],[Math.cos(l)*h+(i.dx||0),(a()*.9+.1)*h*(i.up===void 0?.8:i.up),Math.sin(l)*h*.6],[r[0],r[1]+(a()-.5)*.14,r[2],r[3]],(i.size||.055)*(.7+a()*.7),(i.ttl||2)*(.7+a()*.6),i.grav===void 0?.5:i.grav,i.drag===void 0?1.5:i.drag,.4,{tile:n,spin:(a()-.5)*8,flip:2+a()*4,glow:i.glow||1})}}smoke(t,e=26,i=[.05,.04,.07,.85]){this.parts.burst(t,e,{speed:1.1,color:i,size:.42,ttl:1.3,grav:-.12,drag:2,up:.5,tile:re.smoke,grow:1.5,jit:.3})}crack(t,e=0,i=1.6){this.bursts.add("crack",new P(t,.006,e),{s0:i*.55,s1:i,ttl:14,hold:.85,a:this.arena.fx==="snow"?.55:.8}),this.parts.burst(new P(t,.04,e),16,{speed:2.2,color:[.36,.32,.3,1],size:.055,ttl:.9,grav:7,drag:.4,up:1.7,tile:re.shard,spin:10,jit:i*.4})}dust(t,e=10){let i=this.arena.fx==="snow",n=new P(t.x+(t.kx||0),.04,t.z);this.parts.burst(n,e,{speed:.8,color:i?[1,1,1,.55]:[.62,.56,.5,.3],size:.2,ttl:.75,grav:-.1,drag:2.4,up:.35,tile:re.smoke,grow:1.8}),i&&this.parts.burst(n,e,{speed:1.1,color:[1,1,1,.95],size:.028,ttl:.6,grav:5,drag:.6,up:1.4,tile:re.snow})}aura(t,e=[1,.3,.15,.9],i=4){for(let n=0;n<i;n++)this.parts.spawn([t.x+t.kx+(Math.random()-.5)*.5,Math.random()*.5,t.z+(Math.random()-.5)*.4],[(Math.random()-.5)*.2,.7+Math.random()*1.2,0],e,.02+Math.random()*.03,.9,-.3,.4,0,{tile:re.spark,stretch:.06,add:1,glow:3.2})}puff(t,e=8){let i=new P().setFromMatrixPosition(t.bone.Head.matrixWorld);for(let n=0;n<e;n++)this.after(n*.05,()=>this.dead||this.parts.spawn([i.x+t.face*.09,i.y+.035,i.z+.02],[t.face*(.35+Math.random()*.25),.05+Math.random()*.06,(Math.random()-.5)*.08],this.arena.breath||[1,1,1,.13],.05,.8,-.05,1.6,0,{tile:re.smoke,grow:4}))}mid(t,e,i=.62){return new P((t.x+t.kx+e.x+e.kx)/2,i,.02)}toIdle(t,e=.3){t.down||t.play(t.idleName,e)}move(t,e,i=.4,n=ln.io){let r=t.x;return this.tween(i,a=>{t.x=r+(e-r)*a},n)}async run(t,e,i=3.2){let n=Math.abs(e-t.x)/i;t.play("dash",.14,i/3.4),t.rmK=0,t.trailT=n*.6,await this.move(t,e,n,ln.lin),this.dust(t,6),this.toIdle(t,.18)}async attack(t,e,i={}){let n=Js.clips[i.clip||"slash"],r=(i.hits||n.meta.hit).length?i.hits||n.meta.hit:[.5],a=i.speed||1.15,o=Array.isArray(i.res)?i.res:r.map(()=>i.res||"hit"),l=n.meta.pos||[],c=t.conf.scale,h=!!t.conf.sword,u=b=>{let S=l[Math.min(b,l.length-1)],w=o[b]||"hit";if(!S)return{d:.6*c,a:0};let _=t.conf.reachK||1,M=(h?S[3]+(S[0]-S[3])*_:S[3])*c,R=(h?S[5]+(S[2]-S[5])*_:S[5])*c;return{d:h?Math.max(.56*c,Math.hypot(M,R)+(w==="hit"?-.1:w==="block"?.14:w==="stop"?.12:-.04)):Math.max(.82*c,Math.hypot(M,R)+.5),a:Math.atan2(R,M)}},f=n.meta,p=b=>f.rm?f.rm[Fe(Math.round(b*f.fps),0,f.rm.length-1)]*c:0,d=(b,S)=>{if(!e)return;let w=u(b),_=i.still?t.x:e.x-t.face*w.d,M=t.aim,R=(_-t.x)*t.face,A=p(r[b])-p(b?r[b-1]:0),D=A>.12?Fe(R/A,.55,1.6):0,U=R-A*D,B=0;t.rmK=D,t.rmGap=0,this.tween(Math.max(.05,S),C=>{t.x+=t.face*U*(C-B),B=C,t.aim=M+(w.a-M)*C},ln.io).catch(()=>{})},x=e&&!i.still?(e.x-t.face*u(0).d-t.x)*t.face:0,g=Math.max(0,x-p(r[0])*1.3-.25),m=e&&!i.still?Math.max(0,.3-r[0]/a,g>.15?Fe(g/3.2,.16,.55):0):0;if(i.cam&&this.frame(i.cam,i.camO),g>.15){t.play("dash",.1,1.15),t.rmK=0,t.trailT=m+.05,this.sfx("whoosh");let b=t.x;this.dust(t,6),await this.tween(m,S=>{t.x=b+t.face*g*S},ln.lin)}else m&&await this.wait(m);let v=this.t;t.play(i.clip||"slash",g>.15?.16:.13,a),t.busy=!0,e?d(0,r[0]/a*.96):(t.rmK=1,t.rmGap=0),i.fly&&(t.trailT=r[0]/a,this.sfx("whoosh"),this.dust(t,12),this.zoomBlur(.02)),this.events.push([this.rt,"attack",i.clip||"slash",this.fighters.indexOf(t)]);let y=async b=>{let S=v+b/a-this.t;S>0&&await this.wait(S)};i.name&&this.title(i.name,i.sub,t===this.fighters[0]?"":"left red");for(let b=0;b<r.length;b++){let S=o[b]||"hit",w=b===r.length-1,_=w&&i.heavy,M=r[b]-(b?r[b-1]:0)-.04;if(e&&S==="block"){this.nPar=(this.nPar||0)+1;let R=_||this.nPar%2?"guard":"parry",A=1.15;await y(r[b]-Math.min(M,Js.clips[R].meta.hit[0]/A*a)),e.play(R,.12,A),e.rmK=1}else if(e&&S==="dodge"){let R=Array.isArray(i.dodge)?i.dodge[b%i.dodge.length]:i.dodge||["duck","side","weave"][this.nDg=((this.nDg||0)+1)%3],A=i.dspeed||1.2;await y(r[b]-Math.min(M,Js.clips[R].meta.hit[0]/A*a)),e.play(R,.12,A),e.rmK=R==="hop"?.8:1,e.rmGap=R==="roll"?0:.5,this.sfx("whoosh"),this.dust(e,5),(R==="roll"||R==="hop")&&(e.trailT=.45),R!=="hop"&&this.tween(.3,D=>{e.z=(R==="roll"?.42:.26)*D},ln.io).catch(()=>{})}if(h&&(await y(r[b]-.26),this.arc(t,i.clip||"slash",r[b],S)),await y(r[b]-.16),this.sfx("slash"),await y(r[b]),t.curName===(i.clip||"slash")&&(t.cur.time=Math.min(r[b],n.duration),t.update(0)),t.rmK=w?.55:t.rmK,t.rmGap=e?.62:0,i.fly&&(this.dust(t,16),this.crack(t.x+t.kx+t.face*.25,t.z,1.25),this.bursts.add("ring",new P(t.x+t.kx,.012,0),{s0:.3,s1:2.6,ttl:.45,color:t.conf.trail,glow:1.2,a:.7}),this.shake(.05),this.sfx("thud")),this.events.push([this.rt,e?S:"air",i.clip||"slash",this.fighters.indexOf(t)]),!e||S==="air")this.shake(.012);else if(S==="hit"){let R=this.contact(t,e,"hit");e.play(_?i.down?"fall":"heavy":(this.nHit=(this.nHit||0)+1)%2?"reel":"hit",.08,_?1:1.25),e.rmK=1,this.punch(_?26:13),_&&i.down&&(e.down=!0),e.kv+=t.face*(_?3.4:1.7),e.tiltV+=_?3.4:1.8,this.impact(R,{big:_,tint:t.conf.trail,dir:t.face,follow:e}),e.flash.value.w=_?.75:.5,e.flash.value.set(1,1,1,e.flash.value.w),i.finish&&this.impactCut(2),this.fxCheck(t,R,"hit"),this.hitstop(i.finish?.2:_?.13:.07),_&&!i.noslow&&this.after(.12,()=>{this.scale===1&&this.slow(.38,.32)}),this.shake(_?.07:.03),this.rollK+=t.face*(_?.05:.02),this.sfx("hit"),_&&(this.sfx("thud"),this.speed(!0),this.after(.26,()=>this.speed(!1)))}else if(S==="block"){let R=this.contact(t,e,"block");e.kv+=t.face*1.1,t.kv-=t.face*.7,e.tiltV+=1,this.impact(R,{guard:!0,dir:t.face,big:i.heavy,tint:16763024}),this.fxCheck(t,R,"block"),this.hitstop(i.heavy?.09:.05),this.punch(i.heavy?18:9),this.shake(i.heavy?.055:.026),this.rollK-=t.face*(i.heavy?.035:.015),this.sfx(b%2?"clash2":"clash"),i.repel&&(t.play("heavy",.06,1),t.kv-=t.face*3.2,this.flows.dome(new P(e.x,.3,0),e.conf.trail,{s0:.5,s1:2,ttl:.5}),this.bursts.add("ring",new P(e.x,.012,0),{s0:.4,s1:3.6,ttl:.6,color:e.conf.trail,a:.8}),this.shock(R,.03),this.sfx("thud"))}else if(S==="dodge"){this.shake(.01);let R=e.z;this.tween(.5,A=>{e.z=R*(1-A)},ln.io).catch(()=>{})}else if(S==="stop"){this.hitstop(.12),this.sfx("clash2"),this.stage.gust+=t.face*1.1;let R=t.tip.clone();this.shock(R,.014),this.bursts.add("flare",R,{s0:.5,s1:.9,ttl:.5,color:t.conf.trail,glow:1.6,front:!0}),this.bursts.add("cut",R,{s0:.2,s1:1.1,ttl:.3,glow:2,roll:1.2,thin:.7,front:!0}),t.cur.paused=!0,t.frozen=!0}i.onHit&&i.onHit(b,S),!w&&S!=="stop"&&d(b+1,(r[b+1]-r[b])/a*.7)}i.hold?await this.wait(i.hold):await y(Math.min(n.duration-.25,r[r.length-1]+(i.tail===void 0?.55:i.tail))),t.busy=!1,i.keep||(t.frozen||(this.toIdle(t,.36),this.unaim(t,.4)),e&&!e.down&&this.toIdle(e,.36))}arc(t,e,i,n){let r=t.cur;if(!r||t.curName!==e||!t.conf.sword)return;let a=r.getClip().duration,o=r.time,l=1/240,c=[],h=new Dt,u=P;t.root.updateMatrixWorld(!0),h.copy(t.root.matrixWorld).invert(),t.sampling=!0;let f=t.tip.clone();for(let d=Math.max(0,i-.26);d<=Math.min(a,i+.12)+1e-6;d+=l){r.time=d,t.sampleIt=t.it.t+(d-o)/(r.getEffectiveTimeScale()||1),t.update(0);let x=new u(0,0,t.swordLen/2).applyMatrix4(t.blade.matrixWorld);c.push({t:d,o:t.tip.clone().lerp(x,-.12).applyMatrix4(h),i:x.lerp(t.tip,.3).applyMatrix4(h)})}if(r.time=o,t.sampling=!1,t.sampleIt=void 0,t.update(0),this.events.push([this.rt,"slash",+f.distanceTo(t.tip).toFixed(3),this.fighters.indexOf(t),e]),c.length<3)return;let p=n==="block"||n==="stop"?i:n==="hit"?i+.05:i+.1;this.arcs.add(t,e,c,{stop:p,color:t.conf.trail,tail:.17,a:1,glow:t.conf.glow||1,dark:t.conf.dark})}contact(t,e,i){let n=P,r=e.conf.scale,a=!!t.conf.sword,o=a?t.base.clone():t.bone.RightHand.getWorldPosition(new n),l=a?t.tip.clone():o.clone(),c=e.x+e.kx,h=i==="block"&&e.conf.sword&&e.sword.visible,u=e.base,f=e.tip,p=h?f.clone().sub(u):null,d=null,x=1e9;for(let b=0;b<=16;b++){let S=o.clone().lerp(l,b/16),w=h?u.clone().addScaledVector(p,Fe(S.clone().sub(u).dot(p)/(p.lengthSq()||1),0,1)):new n(c,Fe(S.y,.3*r,1.45*r),e.z),_=h?S.distanceTo(w):Math.hypot(S.x-w.x,S.z-w.z)+Math.abs(S.y-w.y)*2;_<x&&(x=_,d=[S,w])}let[g,m]=d;if(i==="block"){let b=m.clone().sub(g).multiplyScalar(h?.25:0).clampLength(0,.12);return g.clone().add(b)}let v=c-t.face*.1*r,y=t.face>0?Math.max(Math.min(g.x,c),v):Math.min(Math.max(g.x,c),v);return new n(y,m.y,e.z+Fe(g.z-e.z,-.12,.12))}fxCheck(t,e,i){let n=t.conf.sword?t.base:t.bone.RightHand.getWorldPosition(new P),a=(t.conf.sword?t.tip:n).clone().sub(n),o=Fe(e.clone().sub(n).dot(a)/(a.lengthSq()||1),0,1);this.events.push([this.rt,"fx",+e.distanceTo(n.clone().addScaledVector(a,o)).toFixed(3),i])}breakSword(t,e=.48){let i=t.breakSword(e);if(!i)return;let n=new Pt(i.geo,i.mat);i.matrix.decompose(n.position,n.quaternion,n.scale),n.castShadow=!0;let r=new Pt(i.geo,new Ne({color:1183243,side:Ee}));r.scale.setScalar(1.06),n.add(r),this.scene.add(n),this.debris.push({m:n,v:new P(-t.face*(.9+Math.random()*.4),2.9+Math.random()*.5,.35+Math.random()*.3),w:new P(9+Math.random()*6,(Math.random()-.5)*6,7+Math.random()*5)}),this.parts.burst(n.position,40,{speed:3.4,color:[1,.9,.7,1],size:.02,ttl:.7,grav:6,drag:.8,tile:re.spark,stretch:.05,add:1,glow:4}),this.parts.burst(n.position,14,{speed:2.2,color:[.85,.9,1,1],size:.035,ttl:1.3,grav:6,drag:.3,tile:re.shard,spin:14,glow:1.6}),this.events.push([this.rt,"break",t.id])}strikePoint(t,e,i=0){let n=(Js.clips[e].meta.pos||[])[i]||[.6,.8,0],r=t.conf.scale,a=Js.clips[e].meta,o=a.rm?a.rm[Math.round((a.hit[i]||0)*a.fps)]*r:0;return new P(t.x+t.face*(n[0]*r+o),n[1]*r,t.z+t.face*n[2]*r)}warp(t,e){t.x=e,t.kx=0,t.kv=0,t.warped=!0}unaim(t,e=.3){let i=t.aim;i&&this.tween(e,n=>{t.aim=i*(1-n)}).catch(()=>{})}async reset(t=.4){let e=this.fighters.filter(n=>!n.down),i=[];if(this.fighters.forEach(n=>{if(n.frozen&&(n.frozen=!1),this.unaim(n,t),Math.abs(n.z)>.01){let r=n.z;i.push(this.tween(t,a=>{n.z=r*(1-a)},ln.io))}}),e.forEach(n=>this.toIdle(n,.3)),e.length===2){let[n,r]=e,a=Math.sign(r.x-n.x)||1,o=Math.abs(r.x+r.kx-n.x-n.kx),l=Fe(o,1.3,2.3),c=(n.x+r.x)/2*.6;for(let[h,u]of[[n,c-a*l/2],[r,c+a*l/2]])Math.abs(u-h.x)>.05&&i.push(this.move(h,u,Fe(Math.abs(u-h.x)/1.4,.25,t+.15)))}else e.length===1&&Math.abs(e[0].x-e[0].home)>.05&&i.push(this.move(e[0],e[0].home,t));await Promise.all(i)}async breath(t={}){if(this.ctx.quick)return;let e=(t.dur||1)*.72;t.text&&this.caption(t.text,e+1.2),this.P.hushT=1,this.sfx("breath"),this.scale=.22,this.slowT=99;let i=this.fighters[0];i&&(t.stand!==!1&&this.fighters.length>1&&(i.play("stand",.45),this.unaim(i,.5)),this.focus(new P(i.x+i.kx,.85,0)),this.puff(i,10));try{await this.real(e)}finally{this.P.hushT=0,this.scale=1,this.slowT=0}}async flow(t){for(let[e,i,n]of t)await this.attack(e,i,Object.assign({keep:!0,tail:.1},n))}async intro(t,e){let i=this.vs,n=this.fighters,r=this.ctx.art||(()=>null),a=l=>"#"+new Ct(l).getHexString();i.innerHTML="";let o=(l,c,h,u)=>{let f=ze("div","half "+l),p=h&&r(h.conf.art||h.conf.model,u);if(p){let d=ze("img");d.alt="",d.src=p.url,p.flip&&(d.className="flip"),f.appendChild(d)}f.appendChild(ze("div","veil")),Kd[h&&h.id]&&f.appendChild(ze("i","",this.tx(Kd[h.id]))),f.appendChild(ze("b","",this.tx(c))),i.appendChild(f)};i.style.setProperty("--c","#5b8fc4"),i.style.setProperty("--d",n[1]?a(n[1].conf.vs||n[1].conf.trail):"#c9a45c"),o("l",t,n[0],"ser"),o("r",e,n[1],"ang"),i.appendChild(ze("div","slash")),i.style.setProperty("--sl",(Math.atan(.144*this.el.clientWidth/this.el.clientHeight)*57.2958).toFixed(2)+"deg"),i.appendChild(ze("em","","\u5C0D")),await Promise.all([...i.querySelectorAll("img")].map(l=>l.decode?Promise.race([l.decode().catch(()=>{}),this.real(1.2)]):0)),i.offsetWidth,i.classList.add("on"),this.sfx("whoosh"),this.after(.3,()=>this.sfx("slash")),this.after(.56,()=>this.sfx("clash2")),await this.real(this.ctx.reduce?1.2:1.9),this.frame("crane",{cut:!0}),this.frame("wide",{k:2.6,cut:!1}),i.classList.add("off"),this.sfx("draw"),await this.real(.5),i.classList.remove("on","off"),i.innerHTML=""}async cutin(t,e,i=.62){if(this.ctx.quick)return;let n=this.ctx.art&&this.ctx.art(t.conf.art||t.conf.model,e),r=this.band;if(!n||!n.meta||!n.meta.eye)return;let[a,o,l,c]=n.meta.eye,h=ze("img"),u=ze("div","in"),f=this.el.clientWidth*1.08,p=t.face<0;h.alt="",h.src=n.url,r.innerHTML="",u.appendChild(h),r.appendChild(u),r.style.setProperty("--c","#"+new Ct(t.conf.vs||t.conf.trail).getHexString()),r.classList.toggle("rev",p),h.style.setProperty("--from",(p?"-":"")+"14%"),await(h.decode?Promise.race([h.decode().catch(()=>{}),this.real(.5)]):0);let d=r.offsetHeight,x=Math.max(d*3.4,Math.min(f*1.2,d*5.6)),g=x*h.naturalHeight/(h.naturalWidth||1);h.style.width=x+"px",h.style.left=f*(p?.56:.44)-(a+l/2)*x+"px",h.style.top=d*.47-(o+c*.56)*g+"px",r.offsetWidth;let m=this.scale;this.scale=.06,this.slowT=99,r.classList.add("on"),this.sfx("whoosh");try{await this.real(this.ctx.reduce?i*.8:i)}finally{r.classList.remove("on"),this.scale=m===.06?1:m,this.slowT=0}}loop(t){if(this.dead||(this.raf=requestAnimationFrame(r=>this.loop(r)),window.__bManual))return;if(!this.ready){this.last=t;return}let e=window.__bFast||0,i=(t-(this.last||t))/1e3,n=Math.min(e?.5:.05,i)*(e||1);if(this.last=t,!(this.paused||this.ctx.away&&this.ctx.away())&&(this.tick(n),this.wall=(this.wall||0)+Math.min(i,1),!e&&this.wall>.9)){let r=this.pf||(this.pf={t:0,n:0});if(r.t+=Math.min(i,.25),r.n++,r.t>(r.t/r.n>.05?.7:1.5)){let a=si.getPixelRatio();r.t/r.n>.024&&this.tier>0?(this.tier=r.t/r.n>.05?0:this.tier-1,this.resize(),this.events.push([this.rt,"tier",this.tier])):r.t/r.n>(a>1.01?.024:.04)&&a>.76&&(this.dprCap=r.t/r.n>.05?a>1.01?1:.75:a>1.5?1.5:a>1.25?1.25:a>1.01?1:.75,this.resize(),this.events.push([this.rt,"dpr",this.dprCap])),ca.tier=this.tier,ca.dpr=this.dprCap,this.pf={t:0,n:0}}}}tick(t,e=!0){if(this.dead)return;this.rt+=t,this.capEnd&&this.rt>=this.capEnd&&(this.capEnd=0,this.cap.classList.remove("on")),this.nameEnd&&this.rt>=this.nameEnd&&(this.nameEnd=0,this.name.classList.remove("on"));for(let d=this.waits.length-1;d>=0;d--){let x=this.waits[d];x.real!==void 0&&(x.real-=t,x.real<=0&&(this.waits.splice(d,1),x.res()))}this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.scale=1));let i=t*this.scale;this.freeze>0&&(this.freeze-=t,i=0),this.t+=i;for(let d=this.waits.length-1;d>=0;d--){let x=this.waits[d];x.at!==void 0&&this.t>=x.at&&(this.waits.splice(d,1),x.res())}for(let d=this.tweens.length-1;d>=0;d--){let x=this.tweens[d];x.t+=x.real?t:i;let g=Math.min(1,x.t/x.d);x.fn(x.e(g)),g>=1&&(this.tweens.splice(d,1),x.res())}for(let d of this.fighters)if(i>0&&this.drive(d),d.update(i),d.trailT>0&&i>0&&(d.trailT-=i,d.gT=(d.gT||0)-i,d.gT<=0&&!this.ctx.reduce&&(d.gT=.045,d.ghost(this.scene))),d.shadow.position.set(d.x+d.kx,.004,d.z),d.windX=this.stage.wind.value,d.conf.aura&&!d.down&&Math.random()<.5&&i>0&&this.aura(d,[1,.32,.16,.8],1),d.au&&d.down&&(d.au.want=0),d.flash.value.w>0&&(d.flash.value.w*=Math.exp(-17*t),d.flash.value.w<.02&&(d.flash.value.w=0)),d.gather&&i>0)for(let x=0;x<2;x++)this.aura(d,[1,.25,.1,.95],1);this.ambient(i),this.stage.update(i,t),this.parts.update(i,.12+this.stage.wind.value*1.6),this.bursts.update(i||t*.25,this.cam),this.arcs.update(i),this.flows.update(i||t*.15,this.cam),this.pl.intensity*=Math.exp(-11*t);for(let d of this.debris)d.rest||!i||(d.v.y-=9.8*i,d.m.position.addScaledVector(d.v,i),d.m.rotation.x+=d.w.x*i,d.m.rotation.y+=d.w.y*i,d.m.rotation.z+=d.w.z*i,d.m.position.y<.02&&d.v.y<0&&(d.bounce?(d.rest=!0,d.m.position.y=.012,d.m.rotation.set(0,d.m.rotation.y,0),d.m.rotateZ(Math.PI/2),d.m.rotateX(Math.PI/2),this.dust({x:d.m.position.x,z:d.m.position.z},5)):(d.bounce=!0,d.v.multiplyScalar(.35),d.v.y=Math.abs(d.v.y)*.4+.6,d.w.multiplyScalar(.5),this.sfx("clash"))));this.follow(),this.camT.yaw+=this.camSpin*t;let n=this.camS,r=this.camT,a=1-Math.exp(-Math.max(this.camK,this.camFast||0)*t);for(let d of["yaw","pitch","dist","tx","ty","tz","fov","roll"])n[d]+=(r[d]-n[d])*a;this.shakeAmp*=Math.exp(-13*t),this.punchV+=(-260*this.punchF-26*this.punchV)*t,this.punchF+=this.punchV*t;let o=this.ctx.reduce?0:.006,l=this.rt,c=(Math.sin(l*1.1)+Math.sin(l*2.3+1))*o,h=(Math.sin(l*1.4+2)+Math.sin(l*2.9))*o*.6,u=(Math.random()-.5)*this.shakeAmp+c,f=(Math.random()-.5)*this.shakeAmp+h;this.cam.position.set(n.tx+Math.sin(n.yaw)*Math.cos(n.pitch)*n.dist+u,n.ty+Math.sin(n.pitch)*n.dist+f,n.tz+Math.cos(n.yaw)*Math.cos(n.pitch)*n.dist),this.cam.lookAt(n.tx+u,n.ty+f,n.tz),this.rollK*=Math.exp(-7*t),this.cam.rotateZ(n.roll+(this.ctx.reduce?0:this.rollK+(Math.random()-.5)*this.shakeAmp*.35));let p=n.fov+Fe(this.punchF,-5,3);Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld(),this.post(t,n),e&&this.draw()}draw(){let t=this.fighters,e=t.length?t.reduce((n,r)=>n+r.x+r.kx,0)/t.length:0;this.sun.target.position.set(e,.5,0),this.sun.position.copy(this.sunD).multiplyScalar(6).add(this.sun.target.position),this.fill.position.copy(this.cam.position),this.fill.target.position.set(this.camS.tx,.7,0);let i=rn.rimDir.value.copy(this.sunD);i.y*=.6,i.transformDirection(this.cam.matrixWorldInverse),i.z=-.55,Math.abs(i.x)<.35&&(i.x=i.x<0?-.35:.35),i.normalize(),Ys.render(this.scene,this.cam,this.tier>0)}post(t,e){let i=this.P,n=Ys.u,r=(f,p)=>i[f]*=Math.exp(-p*t),a=this._pv||(this._pv=new P),o=(f,p,d)=>{i[f]+=(p-i[f])*(1-Math.exp(-d*t))};a.copy(this.fp).project(this.cam);let l=Fe(a.x*.5+.5,.1,.9),c=Fe(a.y*.5+.5,.1,.9);n.uC.value.set(l,c),r("rad",9),r("ca",10),o("lines",i.linesT,16),o("hush",i.hushT,7),i.sT+=t,i.fade=Math.max(0,i.fade-t/i.fadeD*.3),o("dim",i.dimT,5),i.imp.length&&(i.imp[0][1]-=t,i.imp[0][1]<=0&&i.imp.shift()),n.uImp.value=i.imp.length?i.imp[0][0]:0,i.ink+=Fe(i.inkT-i.ink,-t/.7,t/.55),i.inkP&&(a.copy(i.inkP).project(this.cam),n.uInkC.value.set(Fe(a.x*.5+.5,0,1),Fe(a.y*.5+.5,0,1)));let h=i.sT<.55?i.sA*(1-i.sT/.55):0;n.uShockA.value=h,n.uShock.value.set(l,c,i.sT*1.9),n.uRad.value=i.rad,n.uCA.value=i.ca,n.uLines.value=i.lines<.01?0:i.lines,n.uDark.value=i.dark,n.uHush.value=i.hush,n.uInk.value=i.ink,n.uFade.value=i.fade,n.uT.value=this.rt%97;let u=this.stage.bgU;u.uBias.value=Fe((2.6-e.dist)*1.7,0,3.4),u.uMul.value.setScalar(i.dim),this.stage.gU.uTint.value.set(...this.arena.tint).multiplyScalar(i.dim)}ambient(t){let e=this.arena.fx;if(e==="none"||!t)return;this.ambT=(this.ambT||0)+t;let i=(e==="snow"?.022:e==="fly"?.13:.075)*(this.tier>0?1:2),n=Math.random,r=this.stage.wind.value;for(;this.ambT>i;){this.ambT-=i;let a=this.camS.tx+(n()-.5)*6.4-r*3,o=-3.4+n()*5.2;e==="snow"?this.parts.spawn([a,2.6,o],[r*.8,-.36-n()*.26,0],[1,1,1,.95],.02+n()*n()*.05,8,0,0,1,{tile:re.snow}):e==="petal"?this.parts.spawn([a,2.4,o],[.24+r,-.3-n()*.12,0],[1,.74+n()*.12,.8,1],.045+n()*.025,8,0,0,1,{tile:re.petal,spin:(n()-.5)*5,flip:2+n()*3}):e==="leaf"?this.parts.spawn([a,2.4,o],[.4+r,-.34-n()*.14,0],[.86+n()*.1,.34+n()*.26,.12,1],.06+n()*.04,8,0,0,1,{tile:re.maple,spin:(n()-.5)*4,flip:1.5+n()*3}):e==="fly"&&(this.parts.spawn([a,.2+n()*1.5,o],[(n()-.5)*.16,(n()-.5)*.08,0],[.75,1,.42,1],.03,4,0,0,1,{add:1,glow:3.4}),n()<.4&&this.parts.spawn([a,2.4,o],[.12,-.3,0],[.36,.55,.42,.95],.07,8,0,0,1,{tile:re.bamboo,spin:(n()-.5)*3,flip:2+n()*2}))}}async start(){this.build(),this.raf=requestAnimationFrame(l=>this.loop(l));let t=this.ctx.cfg,[,e,i]=await Promise.all([Qd(t),rh(this.ctx.bg),rh(Yd(t.arena))]);if(this.dead)return this.result;this.stage=new Sl(this.scene,t.arena,e,i),this.stage.group.updateMatrixWorld(!0);let n=await this.addFighter(t.a||"mj",t.b?-1.05:0,1),r=t.b?await this.addFighter(t.b,1.05,-1):null;if(this.dead)return this.result;let a=this.flows.warm(),o=[...this.arcs.warm(),...this.bursts.warm()].map(l=>{let c=new Pt(this.bursts.plane,l);return c.frustumCulled=!1,c.position.set(0,-5,0),this.scene.add(c),c});try{si.compileAsync?await si.compileAsync(this.scene,this.cam):si.compile(this.scene,this.cam)}catch{si.compile(this.scene,this.cam)}if(this.cam.updateMatrixWorld(),this.draw(),o.forEach(l=>this.scene.remove(l)),a(),this.dead)return this.result;this.ready=!0,this.loadEl.style.opacity=0,setTimeout(()=>this.loadEl.remove(),420),this.frame(r?"wide":"solo",{cut:!0});try{await la[this.id](this,n,r),await this.real(.2)}catch(l){l!=="stop"&&console.error("battle script",l)}return this.result}finish(t){this.done||(this.done=!0,t&&la[this.id].flags&&(this.result.flags=la[this.id].flags(this)),this.kill(),this.onEnd&&this.onEnd())}kill(){this.dead||(this.dead=!0,cancelAnimationFrame(this.raf),this.waits.splice(0).forEach(t=>t.rej("stop")),this.tweens.splice(0).forEach(t=>t.rej("stop")),removeEventListener("resize",this.onResize),this.fighters.forEach(t=>{t.mixer.stopAllAction(),t.shell&&t.shell.material.dispose(),t.mesh.geometry.dispose(),t.subs.forEach(e=>e.dispose()),t.mat.dispose(),t.outline.material.dispose()}),this.parts.dispose(),this.bursts.clear(),this.arcs.clear(),this.flows.clear(),this.stage&&this.stage.dispose(),this.sun&&this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.debris.forEach(t=>{this.scene.remove(t.m),t.m.geometry.dispose()}),this.debris.length=0)}},Li=null;window.VNBattle={play(s,t){Li&&Li.kill();let e=Li=new ah(s,t);return la[s]?new Promise(i=>{let n=!1,r=()=>{n||(n=!0,Li===e&&(Li=null),e.kill(),i(e.result))};e.onEnd=()=>{t.wipe&&!e.ctx.quick?t.wipe(r):r()},e.start().then(()=>{e.done||(e.done=!0,e.onEnd())}).catch(a=>{console.error(a),r()})}):Promise.resolve({flags:[]})},prefetch:Qd,stop(){Li&&(Li.kill(),Li=null)},pause(s){Li&&(Li.paused=!!s)},get current(){return Li},get renderer(){return si}};})();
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
