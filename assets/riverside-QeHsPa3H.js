import{G as V,b as _,as as ae,at as ie,c as F,au as re,t as ce,S as le,av as pe,$ as de,a1 as te,d as N,aw as fe,aj as $,i as I,ap as ue,a as P,P as ve,f as J,ax as me,C as ge,v as L}from"./engine-DCy8gKw-.js";import{m as oe,t as K,b as be}from"./studio-Cms61nje.js";import{c as Q}from"./index-uY0wGNBr.js";import"./ui-DS5UYnvf.js";function he(r){const d=r.getAttribute("position"),t=r.index,s=e=>{const c=d.getY(e),u=d.getZ(e);return Math.abs(d.getX(e)-oe.x)<.541&&c>.977&&c<1.539&&u>-4.051&&u<-3.994&&Math.abs(c-1.18756)>2e-4},o=[];for(let e=0;e<t.count;e+=3){const c=t.getX(e),u=t.getX(e+1),l=t.getX(e+2);(!s(c)||!s(u)||!s(l))&&o.push(c,u,l)}if(t.count-o.length!==264)throw Error("Unexpected monitor housing geometry");r.setIndex(o)}function U(r,d,t){const s=new re,o=r/2,e=d/2;return s.moveTo(-o+t,-e),s.lineTo(o-t,-e),s.quadraticCurveTo(o,-e,o,-e+t),s.lineTo(o,e-t),s.quadraticCurveTo(o,e,o-t,e),s.lineTo(-o+t,e),s.quadraticCurveTo(-o,e,-o,e-t),s.lineTo(-o,-e+t),s.quadraticCurveTo(-o,-e,-o+t,-e),s}function ye(){const r=new V,{x:d,y:t,z:s,width:o,height:e}=oe;r.position.set(d,t,s);const c=new _({color:1447451,roughness:.84,metalness:.08}),u=new _({color:1052692,roughness:.69});function l(x,z,h,k){const f=new ie(x,{depth:z,curveSegments:8,bevelSegments:3,bevelSize:65e-5,bevelThickness:65e-5}),j=new F(f,k);j.position.set(0,-.009,h),r.add(j)}l(U(o+.019,e+.037,.006),.026,-.03,c),l(U(.2,.19,.018),.037,-.065,c);const R=U(o+.02,e+.038,.006),n=new ae,b=o/2-4e-4,w=e/2+.009-4e-4,A=-e/2+.009+4e-4;return n.moveTo(-b,A),n.lineTo(-b,w),n.lineTo(b,w),n.lineTo(b,A),n.closePath(),R.holes.push(n),l(R,.006,-.004,u),r}const Ce=["Day","Night","Focus"],ee="/riverside/",we={river:"Thames.jpg",Rug:"Rug.jpg",EditorLaptop:"EditorLaptop.png",Home:"Home.png",Degree:"local/"+Q[1].texture,Foundation:"local/"+Q[0].texture,handshake:"local/handshake.jpg",london:"local/london.jpg",portrait:"local/portrait.jpg"};function xe(r,d){let t=0;const s=d.map(([o,e,c,u])=>{const l=new Int16Array(r,t,c*10),R=new Float32Array(c*3),n=new Float32Array(c*3),b=new Uint8Array(c*3),w=new Float32Array(c*2),A=e==="wood"||e==="zebra"?2048:3e4;for(let z=0;z<c;z++){const h=z*10,k=z*3;for(let f=0;f<3;f++)R[k+f]=l[h+f]/4500,n[k+f]=l[h+f+3]/32767;w[2*z]=l[h+6]/A,w[2*z+1]=l[h+7]/A,b[k]=l[h+8]&255,b[k+1]=l[h+8]+32768>>8,b[k+2]=l[h+9]}t+=20*c;const x=new te;return x.setAttribute("position",new L(R,3)),x.setAttribute("normal",new L(n,3)),x.setAttribute("color",new L(b,3,!0)),x.setAttribute("uv",new L(w,2)),x.setIndex(new L(new Uint32Array(r,t,u).slice(),1)),t+=4*u,{part:o,finish:e,geometry:x}});if(t!==r.byteLength)throw Error("Apartment geometry version mismatch");return s}function ze(){const r=document.createElement("canvas");r.width=768,r.height=608;const d=r.getContext("2d");d.fillStyle="white",d.fillRect(0,0,768,608),d.filter="blur(12px)",d.fillStyle="#504745";for(const[s,o,e,c]of be)d.fillRect((s+6-e*.51)*64,(o+4.75-c*.51)*64,e*1.02*64,c*1.02*64);const t=new ge(r);return t.flipY=!1,t}const Ae=`
 varying vec3 p,n,c;
 varying vec2 st;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=normalize(mat3(modelMatrix)*normal);
  c=color;st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`,ke=`
 varying vec3 p,n,c;
 varying vec2 st;
 uniform sampler2D artwork,ao;
 uniform float day,focus,opacity;
 float pool(vec3 delta,float falloff){return 1./(1.+falloff*dot(delta,delta));}
 float hash(vec2 v){vec3 t=fract(vec3(v.xyx)*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
 void main(){
  vec3 normal=normalize(n);
  vec3 base=c;
  #ifdef RIVER
    vec2 coords=vec2(.5+(-p.z-.87)/11.33,.012+.477*(p.y-.403)/2.45);
    vec3 evening=texture2D(artwork,coords).rgb;
    vec3 morning=texture2D(artwork,coords+vec2(0.,.5)).rgb;
    vec3 rgb=mix(evening*(1.18-.77*focus),morning,day);
  #else
   #ifdef ART
    base=texture2D(artwork,st).rgb;
   #endif
   #ifdef WOOD
    float u=st.x,v=st.y*95.+sin(u*3.+st.y*12.)*.95+sin(u*8.+st.y*4.);
    base*=.95+.085*sin(v)+.055*sin(v*2.31+u)+.05*sin(v*4.5)+.06*sin(u*5.+st.y*12.);
   #endif
   #ifdef FABRIC
    base*=.87+.25*hash(floor((p.xz+p.y*vec2(.7,-.9))*360.));
   #endif
   #ifdef ZEBRA
    float v=st.x*62.+sin(st.y*17.+st.x*6.)*2.7+sin(st.y*29.-st.x*12.);
    base=mix(vec3(.052,.024,.015),vec3(.89,.81,.68),smoothstep(-.45,-.22,sin(v)+.32*cos(st.y*35.)));
   #endif
   float sky=max(0.,dot(normal,normalize(vec3(-.78,.9,-.4))));
   vec3 sun=vec3(.65,.64,.63)+vec3(.74,.68,.56)*sky;
   sun*=.93-.029*p.x;
   float task=pool(p-vec3(-3.57,1.44,-3.9),.92);
   float bulbs=pool(p-vec3(-4.68,1.28,-3.8),1.8)+pool(p-vec3(-5.,1.38,.12),.94)
    +pool(p-vec3(3.03,1.62,2.1),.8)+pool(p-vec3(-3.43,1.85,1.62),.7)
    +pool(p-vec3(.2,1.72,-4.15),.85)+pool(p-vec3(1.,1.6,4.22),1.)
    +pool(p-vec3(2.23,1.06,-4.),1.8)+pool(p-vec3(4.7,1.06,-4.),1.8)
    +pool((p-vec3(5.43,1.38,2.2))*vec3(1.,1.,.32),1.8);
   vec3 artificial=vec3(.114,.103,.154)+vec3(1.12,.708,.37)*bulbs*(.84+.16*normal.y)*(1.-focus*.70);
   artificial+=task*focus*vec3(1.17,.89,1.95);
   vec3 light=mix(artificial,sun+.092*bulbs,day);
   vec3 rgb=base*light;
   #ifdef METAL
    rgb+=vec3(.25,.17,.065)*pow(max(dot(reflect(normalize(p-cameraPosition),normal),normalize(vec3(-.4,.9,.3))),0.),9.);
   #endif
   #ifdef MIRROR
    rgb=mix(vec3(.19,.15,.135),vec3(.84,.79,.73),.5+.42*sin(3.*p.y+2.*p.x))*light;
   #endif
   #ifdef LAMP
    rgb=vec3(1.,.62,.245)*(1.-.37*day);
   #endif
   #ifdef DISPLAY
    rgb=base*(.78+.2*day);
   #endif
   #ifdef GLASS
    rgb=vec3(.22,.017,.033)*(.64+abs(normal.y))+.085*bulbs;
   #endif
   float edge=min(6.-abs(p.x),4.75-abs(p.z));
   rgb*=.78+.22*smoothstep(0.,.4,max(0.,edge));
   rgb*=mix(.72,1.,smoothstep(.01,.46,p.y));
   if(p.y<.055)rgb*=texture2D(ao,p.xz/vec2(12.,9.5)+.5).r;
  #endif
  gl_FragColor=vec4(rgb,opacity);
  #include <colorspace_fragment>
 }
`;async function je(r,d){const t=new ce,s={};async function o(a){const p=await fetch(ee+a);if(!p.ok)throw Error("Missing "+a);return p}const[e,c]=await Promise.all([o("batches.json").then(a=>a.json()),o("home.bin.gzdata").then(a=>new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),...Object.entries(we).map(async([a,p])=>{const i=await t.loadAsync(ee+p);i.colorSpace=le,i.anisotropy=Math.min(4,d.capabilities.getMaxAnisotropy()),s[a]=i})]),u={value:1},l={value:0},R={value:ze()},n={},b={},w=new V;r.add(w);const A=[];for(const{geometry:a,part:p,finish:i}of xe(c,e)){n[p]||r.add(n[p]=new V);const m={};s[i]&&(m[i==="river"?"RIVER":"ART"]=1),["Homepage","EditorLaptop","Home"].includes(i)&&(m.DISPLAY=1),["fabric","metal","lamp","wood","glass","mirror","zebra"].includes(i)&&(m[i.toUpperCase()]=1);const M=i==="sheer"?.43:i==="glass"?.83:1,S=b[i]??=new pe({vertexShader:Ae,fragmentShader:ke,defines:m,side:de,vertexColors:!0,transparent:M<1,depthWrite:M===1,uniforms:{day:u,focus:l,ao:R,opacity:{value:M},artwork:{value:s[i]??null}}});if(p==="room"&&i==="base"&&(he(a),n[p].add(ye())),p==="room"&&["base","fabric"].includes(i)){const v=a.getAttribute("position"),T=a.index.array,W=[],Z=[];for(let C=0;C<T.length;C+=3){const B=[T[C],T[C+1],T[C+2]];(B.every(Y=>Math.abs(v.getX(Y)+3.45)<.41&&Math.abs(v.getZ(Y)+2.94)<.41&&v.getY(Y)>=0)?W:Z).push(...B)}a.setIndex(Z);const q=new te;for(const[C,B]of Object.entries(a.attributes))q.setAttribute(C,B);q.setIndex(W);const X=new F(q,S);X.userData.item=0,A.push(X),w.add(X)}const g=new F(a,i==="Homepage"?new N({color:0,transparent:!0,opacity:0,blending:fe}):S);i==="Homepage"&&(g.renderOrder=-1),n[p].add(g);const y=i==="EditorLaptop"?0:K.findIndex(v=>v.finish===i);y>=0&&(g.userData.item=y,A.push(g))}const x=["divider","screen","tv","wardrobe","kitchenHigh","pendant","chandelier"].map(a=>{const p=n[a];return{group:p,box:new $().setFromObject(p).expandByScalar(.16)}}),z=r.background=new I,h=new I(1052441),k=new I(4209473),f=new ue,j=new P,H=new P,E=new F(new ve(12.35,9.6),new N);E.rotation.x=Math.PI/2,E.position.y=2.94,r.add(E);const ne=new I(14603714),se=new I(6046777),O=new J(48,1,.05,60);O.position.set(1.86,1.49,-.07),O.lookAt(-6,1.49,-.07);const G=new me,D={chair:w,pick(a,p){G.setFromCamera(p,a);const i=G.intersectObjects(A.filter(m=>m.parent.visible),!1)[0];if(i)return i.object.userData.item;if(n.gallery.visible)for(const[m,M]of K.entries()){if(!M.stop)continue;const[S,g,y]=M.at,[v,T]=[[0,0],[.54,.71],[.69,.91],[.52,.33],[.37,.51],[.28,.4]][m];if(G.ray.intersectsBox(new $(new P(S-v/2,g-T/2,y-.02),new P(S+v/2,g+T/2,y+.02))))return m}return-1},mode:"Day",velvet:0,sheer:0,river:O,scenic:!1,update(a,p,i){const m=1-Math.exp(-i*3);u.value+=((D.mode==="Day"?1:0)-u.value)*m,l.value+=((D.mode==="Focus"?1:0)-l.value)*m,E.visible=D.scenic,E.material.color.copy(se).lerp(ne,u.value).multiplyScalar(1-l.value*.6),z.copy(h).lerp(k,u.value),a.getWorldDirection(H).negate();const{x:M,z:S}=H;n.window.visible=M>0,n.north.visible=n.studyWall.visible=n.gallery.visible=n.headboard.visible=S>0,n.east.visible=M<0,n.entry.visible=S<0;for(const g of["L","R"])for(const y of["velvet","voile"]){const v=n[y+g];v.visible=n.window.visible;const T=y==="velvet"?3.23*D.velvet:1.9*D.sheer;v.scale.z+=(1+T-v.scale.z)*m,v.position.z=(g==="L"?4.71:-4.71)*(1-v.scale.z)}for(const{box:g,group:y}of x){y.visible=!0;for(const v of[.35,1.15,1.68])if(f.origin.copy(p),f.origin.y+=v,f.direction.copy(H),a instanceof J&&f.direction.subVectors(a.position,f.origin).normalize(),f.intersectBox(g,j)&&f.origin.distanceTo(j)<f.origin.distanceTo(a.position)){y.visible=!1;break}}D.scenic&&(n.tv.visible=!1)}};return D}export{Ce as lighting,je as loadHome};
