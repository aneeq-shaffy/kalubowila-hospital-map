{
const $=s=>document.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const FH=3.2,EYE=1.65,KEY='kalubowila-survey';
const UI=[
 {q:'Search ward or clinic',none:'Nothing found.',unk:'Not located yet',from:'From',bus:'Bus stop, Hospital Road',way:'Show the way',walk:'Walk it',inside:'Go inside',back:'Back',floor:'Floor',g:'Ground floor',unkl:'We do not know where this is yet. Please ask at the hospital.',chk:'Suggested route. Not yet checked on foot.',noway:'No clear path found from there.',out:'Go outside',sv:'Services',wd:'Wards',fly:'Fly',me:'Locate',leg:'Solid colour: on the map. Outline: not located yet.',near:'You have arrived',pin:'Dropped pin',tapm:'Tap the map to drop a pin',go:'Start',clr:'Remove',dir:'Directions here',tl:'Turn left',tr:'Turn right',st:'Go straight',far:'That spot is outside the map.'},
 {q:'වාට්ටුව හෝ සායනය සොයන්න',none:'කිසිවක් හමු නොවීය.',unk:'ස්ථානය තවම නැත',from:'ආරම්භය',bus:'බස් නැවතුම, රෝහල පාර',way:'මග පෙන්වන්න',walk:'ඇවිදින්න',inside:'ඇතුළට යන්න',back:'ආපසු',floor:'මහල',g:'බිම් මහල',unkl:'මෙය ඇති තැන තවම නොදනී. කරුණාකර රෝහලෙන් විමසන්න.',chk:'යෝජිත මාර්ගයකි. තවම පරීක්ෂා කර නැත.',noway:'මාර්ගයක් හමු නොවීය.',out:'පිටතට යන්න',sv:'සේවා',wd:'වාට්ටු',fly:'උඩින්',me:'මා සිටින තැන',leg:'පාට පිරවූ ඒවා සිතියමේ ඇත. අනෙක්වා තවම නැත.',near:'ඔබ පැමිණ ඇත',pin:'සලකුණ',tapm:'සලකුණක් තැබීමට සිතියම ස්පර්ශ කරන්න',go:'අරඹන්න',clr:'ඉවත් කරන්න',dir:'මෙතැනට මග',tl:'වමට හැරෙන්න',tr:'දකුණට හැරෙන්න',st:'කෙළින් යන්න',far:'එම ස්ථානය සිතියමෙන් පිටතය.'},
 {q:'வார்டு அல்லது கிளினிக்கைத் தேடுங்கள்',none:'எதுவும் கிடைக்கவில்லை.',unk:'இடம் இன்னும் இல்லை',from:'தொடக்கம்',bus:'பேருந்து நிறுத்தம், வைத்தியசாலை வீதி',way:'வழியைக் காட்டு',walk:'நடந்து செல்',inside:'உள்ளே செல்',back:'பின்',floor:'மாடி',g:'தரைத் தளம்',unkl:'இது எங்கே உள்ளது என்று இன்னும் தெரியவில்லை. வைத்தியசாலையில் கேளுங்கள்.',chk:'பரிந்துரைக்கப்பட்ட வழி. இன்னும் சரிபார்க்கப்படவில்லை.',noway:'வழி கிடைக்கவில்லை.',out:'வெளியே செல்',sv:'சேவைகள்',wd:'வார்டுகள்',fly:'மேலிருந்து',me:'என் இடம்',leg:'நிறம் நிரப்பியவை வரைபடத்தில் உள்ளன. மற்றவை இன்னும் இல்லை.',near:'வந்துவிட்டீர்கள்',pin:'குறித்த இடம்',tapm:'இடத்தைக் குறிக்க வரைபடத்தைத் தொடவும்',go:'தொடங்கு',clr:'நீக்கு',dir:'இங்கே வழி',tl:'இடப்புறம் திரும்பவும்',tr:'வலப்புறம் திரும்பவும்',st:'நேராகச் செல்லவும்',far:'அந்த இடம் வரைபடத்திற்கு வெளியே உள்ளது.'}];
let lang=0;const t=k=>UI[lang][k];
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,IC={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M9 21l3-7-2-2 1-5 4 3 3 1M12 14l3 3 1 4M11 7l-4 3v3"/>',fly:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',me:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',edit:'<path d="M4 20l1-5L16 4l4 4L9 19z"/>',move:'<path d="M12 4v16M4 12h16M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
opd:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3-7 8-7s8 2 8 7"/>',etu:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',clinics:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 11h6M9 15h4"/>',ent:'<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0M10 9a2 2 0 0 1 4 0c0 2-2 2-2 4"/>',pharm:'<rect x="1.500" y="8" width="21" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9 9l6 6"/>',lab:'<path d="M9 3h6M10 3v6L4 19a1.500 1.500 0 0 0 1 2h14a1.500 1.500 0 0 0 1-2L14 9V3M7 15h10"/>',xray:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M12 7v10M8 10h8M9 14h6"/>',blood:'<path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/>',icu:'<path d="M2 12h5l2-6 4 12 3-6h6"/>',toilet:'<circle cx="7" cy="5" r="2"/><circle cx="17" cy="5" r="2"/><path d="M12 3v18M7 9v12M4 10h6M17 9l-3 7h6zM17 16v5"/>',pin:'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2"/>'};
const phone=()=>innerWidth<=760;let finding=false,hid=phone();const cl=document.body.classList,sheet=o=>{cl.toggle('open',o)},find=o=>{finding=o;cl.toggle('finding',o);if(o)sheet(true);else{filter='';$('#q').value='';$('#q').blur()}};
const VER=+(document.querySelector('meta[name=ver]')?.content||0);
// ---------- survey data
const clean=d=>{const o={at:{},b:{},ent:[],custom:[]},num=Number.isFinite;if(!d||typeof d!='object')return o;
 for(const[k,v]of Object.entries(d.at||{}))if(v&&typeof v.b=='string'){o.at[k]={b:v.b,f:Math.min(20,Math.max(0,v.f|0))};if(num(v.x)&&num(v.z)){o.at[k].x=v.x;o.at[k].z=v.z}}
 for(const[k,v]of Object.entries(d.b||{}))if(v)o.b[k]={name:String(v.name||'').slice(0,80),floors:Math.min(20,Math.max(0,v.floors|0))};
 for(const e of Array.isArray(d.ent)?d.ent:[])if(e&&num(e.x)&&num(e.z))o.ent.push({b:String(e.b),x:e.x,z:e.z});
 for(const c of Array.isArray(d.custom)?d.custom:[])if(c&&c.id&&c.name)o.custom.push({id:String(c.id),name:String(c.name).slice(0,80)});return o};
let D,undo=[];try{D=clean(JSON.parse(localStorage.getItem(KEY))||window.SURVEY)}catch{D=clean(window.SURVEY)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{say('This browser is not saving. Export your survey before closing.')}};
const change=f=>{undo.push(JSON.stringify(D));f();save();rebuild();render()};
const places=()=>PLACES.concat(D.custom.map(c=>({id:c.id,cat:'service',key:'',note:'',names:[c.name,c.name,c.name],subs:['','','']})));
const fl=f=>f?t('floor')+' '+f:t('g');
let msgT;const say=(m,ms=4200)=>{const e=$('#msg');e.textContent=m;e.hidden=false;clearTimeout(msgT);msgT=setTimeout(()=>e.hidden=true,ms)};
// ---------- geometry
const [la0,lo0]=[6.8677,79.8762],KX=111320*Math.cos(la0*Math.PI/180),KZ=110574;
const xz=p=>[(p[1]-lo0)*KX,-(p[0]-la0)*KZ];
const ring=s=>{const r=s.map(xz),a=r[0],b=r[r.length-1];if(Math.hypot(a[0]-b[0],a[1]-b[1])<.05)r.pop();return r};
const inP=(x,z,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],k=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-k*dx,z-a[1]-k*dz)};
const edgeD=(x,z,P)=>{let m=1e9;for(let i=0;i<P.length;i++)m=Math.min(m,segD(x,z,P[i],P[(i+1)%P.length]));return m};
const box=P=>{const X=P.map(p=>p[0]),Z=P.map(p=>p[1]);return[Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z)]};
const site=ring(BASE.site),B=BASE.buildings.map(b=>({id:b.id,roof:b.roof,P:ring(b.shape)}));
for(const b of B){b.bb=box(b.P);let best=-1;const[x0,z0,x1,z1]=b.bb;for(let i=1;i<16;i++)for(let j=1;j<16;j++){const x=x0+(x1-x0)*i/16,z=z0+(z1-z0)*j/16;if(inP(x,z,b.P)){const d=edgeD(x,z,b.P);if(d>best){best=d;b.c=[x,z];b.r=d}}}if(!b.c)b.c=b.P[0]}
const byId=Object.fromEntries(B.map(b=>[b.id,b])),others=BASE.others.map(ring),roads=BASE.roads.map(r=>({...r,p:r.pts.map(xz),w:{primary:10,tertiary:7.5,residential:5.5}[r.kind]||4.5}));
const bus=BASE.busStops[0]?xz(BASE.busStops[0]):[0,120];
const bname=b=>D.b[b.id]?.name||'Building '+b.id.slice(1);
// ---------- walking grid
const G=1.5,sb=box(site),gx=sb[0]-45,gz=sb[1]-45,nx=Math.ceil((sb[2]-sb[0]+90)/G),nz=Math.ceil((sb[3]-sb[1]+90)/G);
const own=new Int16Array(nx*nz).fill(-1),road=new Uint8Array(nx*nz),ins=new Uint8Array(nx*nz);
const cell=(x,z)=>{const i=Math.floor((x-gx)/G),j=Math.floor((z-gz)/G);return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i},ctr=c=>[gx+(c%nx+.5)*G,gz+(Math.floor(c/nx)+.5)*G];
const paint=(P,f)=>{const[a,b,c,d]=box(P);for(let z=Math.max(b,gz);z<=d+G;z+=G)for(let x=Math.max(a,gx);x<=c+G;x+=G){const k=cell(x,z);if(k<0)continue;const[u,v]=ctr(k);if(inP(u,v,P))f(k)}};
paint(site,k=>ins[k]=1);others.forEach(P=>paint(P,k=>own[k]=9999));B.forEach((b,i)=>b.roof||paint(b.P,k=>own[k]=i));
for(const r of roads)for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let s=0;s<=n;s++)for(let o=-2;o<=2;o++)for(let u=-2;u<=2;u++){const k=cell(a[0]+(b[0]-a[0])*s/(n||1)+o*r.w/4.5,a[1]+(b[1]-a[1])*s/(n||1)+u*r.w/4.5);if(k>=0&&own[k]<0)road[k]=1}}
const free=k=>k>=0&&own[k]<0&&(ins[k]||road[k]);
const nearFree=(x,z)=>{let best=-1,m=1e9;for(let k=0;k<nx*nz;k++)if(free(k)){const[u,v]=ctr(k),d=(u-x)**2+(v-z)**2;if(d<m){m=d;best=k}}return best};
function findPath(from,b,pt){
 const s=nearFree(...from),bi=B.indexOf(b),pk=pt?nearFree(...pt):-1,ents=pt?[]:D.ent.filter(e=>e.b==b.id).map(e=>nearFree(e.x,e.z)),dist=new Float64Array(nx*nz).fill(1e9),prev=new Int32Array(nx*nz).fill(-1),H=[[0,s]];dist[s]=0;
 const goal=k=>{if(pt)return k==pk;if(ents.length)return ents.includes(k);if(b.roof){const[x,z]=ctr(k);return Math.hypot(x-b.c[0],z-b.c[1])<3}return own[k-1]==bi||own[k+1]==bi||own[k-nx]==bi||own[k+nx]==bi};
 while(H.length){const top=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=H[i][0])break;[H[c],H[i]]=[H[i],H[c]];i=c}}
  const[d,k]=top;if(d>dist[k])continue;
  if(goal(k)){let p=[];for(let c=k;c>=0;c=prev[c])p.unshift(ctr(c));for(let n=0;n<4;n++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+2*q[0]+p[i+1][0])/4,(p[i-1][1]+2*q[1]+p[i+1][1])/4]:q);return p}
  const x=k%nx;for(let dz=-1;dz<2;dz++)for(let dx=-1;dx<2;dx++){if(!dx&&!dz||x+dx<0||x+dx>=nx)continue;const n=k+dz*nx+dx;if(n<0||n>=nx*nz||!free(n))continue;if(dx&&dz&&(!free(k+dx)||!free(k+dz*nx)))continue;if(ins[n]!=ins[k]&&!road[n])continue;
   const e=d+Math.hypot(dx,dz)*(road[n]?1:1.7);if(e<dist[n]-1e-4){dist[n]=e;prev[n]=k;H.push([e,n]);let i=H.length-1;while(i&&H[(i-1)>>1][0]>H[i][0]){const q=(i-1)>>1;[H[q],H[i]]=[H[i],H[q]];i=q}}}}
 return null}
// ---------- scene
let R;try{R=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true})}catch{$('#body').innerHTML='<p class="warn">This browser cannot show 3D. Try another browser or update this one.</p>';throw new Error('WebGL unavailable')}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.15,1600);S.background=new THREE.Color('#a9dcf2');S.fog=new THREE.Fog('#bfe5f3',300,900);
S.add(new THREE.HemisphereLight('#e9f7ff','#b9a98a',.62));const sun=new THREE.DirectionalLight('#fff0d2',.58);sun.position.set(-160,230,120);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.4;Object.assign(sun.shadow.camera,{left:-210,right:210,top:210,bottom:-210,near:10,far:620});S.add(sun);
const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide,...o});
const add=(g,m,p=S)=>{const o=new THREE.Mesh(g,m);p.add(o);return o};
const geo=(v,uv)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));if(uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
const cap=(v,P,y)=>{const c=P.map(p=>new THREE.Vector2(p[0],-p[1]));if(THREE.ShapeUtils.isClockWise(c)){c.reverse()}for(const f of THREE.ShapeUtils.triangulateShape(c,[]))for(const i of f)v.push(c[i].x,y,-c[i].y)};
const walls=(v,uv,P,y0,y1)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3)),k=(y1-y0)/FH;v.push(a[0],y0,a[1],b[0],y0,b[1],b[0],y1,b[1],a[0],y0,a[1],b[0],y1,b[1],a[0],y1,a[1]);uv&&uv.push(0,0,l,0,l,k,0,0,l,k,0,k)}};
const flat=(P,y,c)=>{const v=[];cap(v,P,y);const m=add(geo(v),mat(c));m.receiveShadow=true;return m};
flat([[-900,-900],[900,-900],[900,900],[-900,900]],-.1,'#b9cf9b');flat(site,.02,'#efe5cd');
{const v=[];const dot=(p,r,y)=>{for(let i=0;i<12;i++){const a=i*Math.PI/6,b=a+Math.PI/6;v.push(p[0],y,p[1],p[0]+Math.cos(b)*r,y,p[1]+Math.sin(b)*r,p[0]+Math.cos(a)*r,y,p[1]+Math.sin(a)*r)}};
for(const r of roads){r.p.forEach(p=>dot(p,r.w/2,.08));for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ox=-(b[1]-a[1])/l*r.w/2,oz=(b[0]-a[0])/l*r.w/2,A=[a[0]+ox,.08,a[1]+oz],E=[a[0]-ox,.08,a[1]-oz],C=[b[0]+ox,.08,b[1]+oz],F=[b[0]-ox,.08,b[1]-oz];v.push(...A,...C,...E,...C,...F,...E)}}
const g=geo(v);g.setAttribute('normal',new THREE.Float32BufferAttribute(v.map((_,i)=>i%3==1?1:0),3));add(g,mat('#87939a')).receiveShadow=true}
{const v=[],w=[];others.forEach((P,i)=>{const y=4+i*7%4;walls(v,null,P,0,y);cap(w,P,y)});let m=add(geo(v),mat('#d9dcd2'));m.castShadow=m.receiveShadow=true;m=add(geo(w),mat('#c4c8bd'));m.castShadow=m.receiveShadow=true}
const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#d5d8d2';x.fillRect(0,0,128,8);x.fillStyle='#5f8ea0';x.fillRect(28,34,72,50);x.fillStyle='#8fbccb';x.beginPath();x.moveTo(28,34);x.lineTo(74,34);x.lineTo(40,84);x.lineTo(28,84);x.fill();x.fillStyle='#fff';x.fillRect(62,34,4,50);x.fillStyle='#bfc5bf';x.fillRect(24,84,80,5);const q=new THREE.CanvasTexture(c);q.wrapS=q.wrapT=THREE.RepeatWrapping;q.anisotropy=4;return q})();
// ---------- buildings (rebuilt when survey data changes)
let mode='fly',sel=null,dest=null,start=null,edit=false,path=null,cur=null,floor=0,tour=null,entFor=null,placing='',inside=null,labels=[],filter='';
const BG=new THREE.Group(),PG=new THREE.Group(),IG=new THREE.Group();S.add(BG,PG,IG);
const drop=g=>{for(const o of [...g.children]){g.remove(o);o.geometry?.dispose();o.material?.dispose?.()}};
const at=()=>dest?dest.pin||D.at[dest.id]:undefined;
const known=b=>D.b[b.id]?.name||Object.values(D.at).some(a=>a.b==b.id);
const hgt=b=>b.roof?3.4:(D.b[b.id]?.floors||2)*FH;
function rebuild(){drop(BG);
 for(const b of B){const y=hgt(b),on=sel==b||at()?.b==b.id,v=[],uv=[],w=[],hide=mode=='in'&&cur==b;
  if(b.roof){cap(w,b.P,y);const m=add(geo(w),mat('#7fb2bd',{transparent:true,opacity:.7}),BG);m.userData.b=b;b.y=y;continue}
  walls(v,uv,b.P,0,y);cap(w,b.P,y);const col=on?'#ff8d73':known(b)?'#8fd3cc':'#fdf8ec';
  for(const m of[add(geo(v,uv),mat(col,{map:tex}),BG),add(geo(w),mat(on?'#e5341f':known(b)?'#0a7f86':'#c9654a'),BG)]){m.castShadow=m.receiveShadow=true;m.userData.b=b;m.visible=!hide}b.y=y}
 for(const e of D.ent){const m=add(new THREE.ConeGeometry(.8,1.8,12),mat('#ffb300'),BG);m.rotation.x=Math.PI;m.position.set(e.x,3.2,e.z)}
 R.shadowMap.needsUpdate=true;interior();setLabels();paintBase()}
function interior(){drop(IG);if(mode!='in')return;const y=floor*FH,b=cur,q=(a,z,m)=>{const v=[];walls(v,null,b.P,y+a,y+z);return add(geo(v),m,IG)};
 let v=[];cap(v,b.P,y+.12);add(geo(v),mat('#dfe7e3'),IG).userData.floor=1;v=[];cap(v,b.P,y+FH-.02);add(geo(v),mat('#ffffff',{emissive:'#8a8f8c'}),IG);
 q(0,.95,mat('#8fc7c2',{emissive:'#16302e'}));q(.95,2.3,mat('#cfeef7',{transparent:true,opacity:.22,depthWrite:false}));q(2.3,FH,mat('#f4f3ea',{emissive:'#33332f'}));
 const post=[];b.P.forEach((a,i)=>{const c=b.P[(i+1)%b.P.length],n=Math.max(1,Math.round(Math.hypot(c[0]-a[0],c[1]-a[1])/3));for(let k=0;k<n;k++)post.push([a[0]+(c[0]-a[0])*k/n,a[1]+(c[1]-a[1])*k/n])});
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.14,FH,.14),mat('#f4f3ea'),post.length),M=new THREE.Matrix4();post.forEach((p,i)=>im.setMatrixAt(i,M.makeTranslation(p[0],y+FH/2,p[1])));IG.add(im);
 for(const[id,a]of Object.entries(D.at))if(a.b==b.id&&a.f==floor&&a.x!=null){const m=add(new THREE.CylinderGeometry(.45,.45,.12,24),mat(dest?.id==id?'#e5341f':'#0a7f86'),IG);m.position.set(a.x,y+.2,a.z)}}
// ---------- labels
const LB=$('#labels');
function setLabels(){labels=[];const L=(txt,x,y,z,cls='',far=1e9)=>labels.push({txt,p:new THREE.Vector3(x,y,z),cls,far});
 if(mode=='in'){for(const p of places()){const a=D.at[p.id];if(a?.b==cur.id&&a.f==floor&&a.x!=null)L(p.names[lang],a.x,floor*FH+1.9,a.z,dest?.id==p.id?'end':'')}}
 else{const seen={};for(const r of roads)if(r.name&&!seen[r.name]&&['Hospital Road','De Silva Road','Sri Sunandarama Road'].includes(r.name)){let c=r.p[0];for(const p of r.p)if(Math.hypot(p[0],p[1])<Math.hypot(c[0],c[1]))c=p;seen[r.name]=1;L(r.name,c[0],1,c[1],'road',mode=='walk'?45:500)}
  for(const b of B){const n=D.b[b.id]?.name,ps=places().filter(p=>D.at[p.id]?.b==b.id),on=at()?.b==b.id;if(on)L(dest.names[lang]+(dest.pin?'':', '+fl(at().f)),b.c[0],b.y+3,b.c[1],'end');else if(!b.roof||n||ps.length){const w=ps.slice(0,3).map(p=>p.names[lang]).join(', ')+(ps.length>3?' +'+(ps.length-3):''),k=[n,w].filter(Boolean).join(': ');L((mode=='walk'?'Building ':'')+b.id.slice(1)+(k?'  '+k:''),b.c[0],b.y+(mode=='walk'?1:0),b.c[1],'id'+(k?' has':'')+(sel==b?' sel':''),mode=='walk'?60:1e9)}}
  if(dest?.pin&&!dest.pin.b)L(t('pin'),dest.pin.x,7,dest.pin.z,'end');
  if(mode!='fly'||start||dest)L(start?start.name:t('bus'),...(start?[start.p[0],2.5,start.p[1]]:[bus[0],2.5,bus[1]]),'start')}
 LB.innerHTML=labels.map(l=>`<div class="lb ${l.cls}">${h(l.txt)}</div>`).join('');labels.forEach((l,i)=>l.e=LB.children[i])}
const V=new THREE.Vector3();function drawLabels(){const w=innerWidth,H=innerHeight;for(const l of labels){V.copy(l.p);const d=V.distanceTo(cam.position);V.project(cam);const ok=V.z<1&&Math.abs(V.x)<1.1&&Math.abs(V.y)<1.1&&d<l.far;l.e.style.visibility=ok?'':'hidden';if(ok)l.e.style.transform=`translate(${((V.x+1)*w/2).toFixed(1)}px,${((1-V.y)*H/2).toFixed(1)}px) translate(-50%,${mode!='fly'?-100:l.cls.startsWith('id')?-50:l.cls=='start'?25:-100}%)`}}
// ---------- camera and movement
const orb=new THREE.MapControls(cam,$('#c'));Object.assign(orb,{enableDamping:true,dampingFactor:.09,maxPolarAngle:1.45,minDistance:18,maxDistance:480});
let yaw=0,pitch=0,joy=[0,0],run=false,fly=null;const keys={},pos=new THREE.Vector3();
const flyTo=(x,z,d=120)=>{fly={a:cam.position.clone(),b:orb.target.clone(),c:new THREE.Vector3(x-d*.35,d*.75,z+d*.75),d:new THREE.Vector3(x,0,z),t:0};if(matchMedia('(prefers-reduced-motion:reduce)').matches)fly.t=.999};
const home=()=>{const f=phone()?1.25:1;flyTo(0,10,215*f)};
function setMode(m){const was=mode;mode=m;tour=null;orb.enabled=m=='fly';cl.toggle('fly',m=='fly');cl.toggle('walk',m!='fly');stopStick();cam.fov=m=='fly'?50:68;if(m!='fly'){fly=null;if(!edit||was=='fly')sheet(false);$('#c').focus({preventScroll:true})}else sheet(!hid||!!(dest||sel||edit));if(m!='in')cur=null;view();drawPath();rebuild();render()}
function walkAt(x,z,look){const c=ctr(nearFree(x,z));pos.set(c[0],EYE,c[1]);if(look)yaw=Math.atan2(-(look[0]-c[0]),-(look[1]-c[1]));pitch=0;setMode('walk')}
function enter(b,f=0){cur=b;floor=f;const a=at(),q=a?.b==b.id&&a.f==f&&a.x!=null;pos.set(b.c[0],f*FH+EYE,b.c[1]);if(q)yaw=Math.atan2(-(a.x-pos.x),-(a.z-pos.z));else{let m=0;for(const p of b.P){const d=Math.hypot(p[0]-pos.x,p[1]-pos.z);if(d>m){m=d;yaw=Math.atan2(-(p[0]-pos.x),-(p[1]-pos.z))}}}pitch=-.08;sel=b;setMode('in')}
const front=b=>{const p=findPath(bus,b);walkAt(...(p?p[Math.max(0,p.length-9)]:b.c),b.c)};
function leave(){front(cur)}
const blocked=(x,z)=>{if(mode=='in')return!inP(x,z,cur.P)||edgeD(x,z,cur.P)<.35;for(const b of B)if(!b.roof&&x>b.bb[0]-1&&x<b.bb[2]+1&&z>b.bb[1]-1&&z<b.bb[3]+1&&(inP(x,z,b.P)||edgeD(x,z,b.P)<.4))return true;const k=cell(x,z);return k<0||own[k]==9999};
// ---------- pointer
const cv=$('#c'),ray=new THREE.Raycaster();let dn=null;
const isT=e=>{if(e.pointerType=='touch'&&!cl.contains('touch')){cl.add('touch')}};addEventListener('pointerdown',isT,true);if(matchMedia('(pointer:coarse)').matches)cl.add('touch');
cv.addEventListener('pointerdown',e=>{if(document.activeElement==$('#q'))$('#q').blur();if(mode!='fly'&&e.pointerType=='touch'&&!stk&&e.clientX<innerWidth*.45&&e.clientY>innerHeight*.3)return grab(e);if(mode=='fly'&&!e.isPrimary){dn=null;return}if(mode!='fly'&&dn)return;dn={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,m:0};fly=null;if(mode!='fly')cv.setPointerCapture(e.pointerId)});
for(const n of['pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(stk?.id==e.pointerId)stopStick();if(dn?.id==e.pointerId&&n=='pointercancel')dn=null});
cv.addEventListener('pointermove',e=>{if(stk?.id==e.pointerId)return push(e);if(!dn||dn.id!=e.pointerId)return;dn.m=Math.max(dn.m,Math.hypot(e.clientX-dn.x,e.clientY-dn.y));if(mode!='fly'){if(tour)tour.hold=performance.now()+1500;const g=e.pointerType=='touch'?-.0065:-.0045;yaw+=(e.clientX-dn.lx)*g;pitch=Math.max(-1.2,Math.min(1.2,pitch+(e.clientY-dn.ly)*g*.8))}dn.lx=e.clientX;dn.ly=e.clientY});
cv.addEventListener('pointerup',e=>{let d=dn;if(stk?.id==e.pointerId){d=stk;letGo();if(performance.now()-d.t>300)return}else{if(!d||d.id!=e.pointerId)return;dn=null}if(d.m>7)return;ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);
 if(mode=='in'){if(!edit||!placing)return;const q=ray.intersectObjects(IG.children).find(i=>i.object.userData.floor);if(q){const id=placing;change(()=>D.at[id]={b:cur.id,f:floor,x:+q.point.x.toFixed(2),z:+q.point.z.toFixed(2)});say('Placed. Tap again to move it.')}return}
 if(entFor){const p=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());if(p){const c=ctr(nearFree(p.x,p.z)),b=entFor;entFor=null;change(()=>D.ent.push({b:b.id,x:c[0],z:c[1]}));say('Entrance marked.')}return}
 const q=ray.intersectObjects(BG.children).find(i=>i.object.userData.b);sel=q?q.object.userData.b:null;if(sel){dest=null;clearPath()}if(sel){if(finding)find(false);sheet(true)}else sheet(mode=='fly'&&(!hid||edit));view();rebuild();render()});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;keys[e.code]=1;if(mode!='fly'&&/^(Arrow|Space)/.test(e.code)&&e.target==cv)e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const se=$('#sm'),knob=se.firstElementChild,lockE=$('#lock');let stk=null;knob.innerHTML=svg(IC.move);lockE.innerHTML=svg(IC.lock);
const knobAt=(x,y)=>knob.style.transform=x||y?`translate(${x}px,${y}px)`:'',mark2=()=>{se.classList.toggle('run',run);se.classList.toggle('held',!!stk)};
function stopStick(){stk=null;joy=[0,0];run=false;se.style.transform='';knobAt(0,0);mark2()}
function grab(e){stopStick();const q=se.getBoundingClientRect(),R2=q.width/2,x=Math.max(R2+4,e.clientX),y=Math.min(innerHeight-R2-4,e.clientY);se.style.transform=`translate(${x-q.left-R2}px,${y-q.top-R2}px)`;stk={id:e.pointerId,x:e.clientX,y:e.clientY,m:0,t:performance.now()};cv.setPointerCapture(e.pointerId);mark2()}
function push(e){const dx=e.clientX-stk.x,dy=e.clientY-stk.y,l=Math.hypot(dx,dy),k=Math.min(1,l/52);stk.m=Math.max(stk.m,l);if(l<6){joy=[0,0];run=false}else{joy=[dx/l*k,dy/l*k];run=l>80&&-dy>l*.8}knobAt(dx/(l||1)*Math.min(l,52),dy/(l||1)*Math.min(l,52));if(l>8)tour=null;mark2()}
function letGo(){if(!run)return stopStick();stk=null;joy=[0,-1];se.style.transform='';knobAt(0,-52);mark2()}
addEventListener('blur',stopStick);document.addEventListener('visibilitychange',()=>document.hidden&&stopStick());
// ---------- minimap (turns with you, like a game)
const mc=$('#mini canvas'),mx=mc.getContext('2d'),MS=4,mw=nx*G,mh=nz*G,base=document.createElement('canvas');base.width=Math.ceil(mw*MS);base.height=Math.ceil(mh*MS);let mR=48,left=null,leftT=0;
function paintMap(x){const poly=(P,c)=>{x.fillStyle=c;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill()};x.fillStyle='#b9cf9b';x.fillRect(-900,-900,1800,1800);poly(site,'#f0e7d0');x.lineCap=x.lineJoin='round';x.strokeStyle='#8a979d';for(const q of roads){x.lineWidth=q.w;x.beginPath();q.p.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
 others.forEach(P=>poly(P,'#c9ccc2'));const db=at()?.b;for(const b of B)poly(b.P,b.roof?'#9cc6ce':db==b.id?'#e5341f':known(b)?'#0a7f86':'#c9654a')}
function paintBase(){const x=base.getContext('2d');x.setTransform(MS,0,0,MS,-gx*MS,-gz*MS);paintMap(x)}
// what to do next along the route
function turnText(bi){const D2=i=>{const a=path[Math.min(i,path.length-1)],b=path[Math.min(i+4,path.length-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return l<2?null:[(b[0]-a[0])/l,(b[1]-a[1])/l]},a=D2(bi);if(!a)return t('st');let l=0;for(let i=bi+1;i<path.length-4;i++){l+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);const b=D2(i);if(!b)break;const c=a[0]*b[1]-a[1]*b[0],dt=a[0]*b[0]+a[1]*b[1];if(dt<.77){const m=Math.round((l+3)/5)*5;return t(c>0?'tr':'tl')+(m>5?', '+m+' m':'')}}return t('st')}
let reT=0;
function drawMini(now){const c=mc.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!c)return;if(mc.width!=Math.round(c*d))mc.width=mc.height=Math.round(c*d);const h2=mc.width/2,k=h2/mR,x=mx;x.setTransform(1,0,0,1,0,0);x.fillStyle='#b9cf9b';x.fillRect(0,0,mc.width,mc.height);x.translate(h2,h2);x.rotate(yaw);x.scale(k,k);x.translate(-pos.x,-pos.z);x.drawImage(base,gx,gz,base.width/MS,base.height/MS);
 if(path){x.strokeStyle='#e5341f';x.lineWidth=5*d/k;x.lineCap=x.lineJoin='round';x.beginPath();path.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
 const mark=(px,pz,r2,fill,txt)=>{const ax=px-pos.x,az=pz-pos.z,co=Math.cos(yaw),si=Math.sin(yaw);let u=(ax*co-az*si)*k,v=(ax*si+az*co)*k;const l=Math.hypot(u,v),m=h2-r2-2*d;if(l>m){u*=m/l;v*=m/l}x.setTransform(1,0,0,1,h2+u,h2+v);x.beginPath();x.arc(0,0,r2,0,7);x.fillStyle=fill;x.fill();x.lineWidth=2*d;x.strokeStyle='#fff';x.stroke();if(txt){x.fillStyle='#fff';x.font=`700 ${11*d}px system-ui`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,d*.5)}};
 mark(pos.x,pos.z-9999,9*d,'#10272c','N');const db=at();if(db){const e=path?path[path.length-1]:byId[db.b]?.c||[db.x,db.z];mark(e[0],e[1],7*d,'#e5341f')}
 x.setTransform(d,0,0,d,h2,h2);x.beginPath();x.moveTo(0,-10);x.lineTo(7.5,8);x.lineTo(0,4);x.lineTo(-7.5,8);x.closePath();x.fillStyle='#0a5f68';x.fill();x.lineWidth=2.5;x.lineJoin='round';x.strokeStyle='#fff';x.stroke();
 if(path&&now>leftT){leftT=now+250;let bi=0,m=1e9;path.forEach((p,i)=>{const q=Math.hypot(p[0]-pos.x,p[1]-pos.z);if(q<m){m=q;bi=i}});if(m>9&&mode=='walk'&&!tour&&now>reT){reT=now+2000;const old=path;if(!calc()){path=old;drawPath()}return}const te=$('#turn');if(te&&mode=='walk'){const x2=turnText(bi);if(te.textContent!=x2)te.textContent=x2}let l=m;for(let i=bi+1;i<path.length;i++)l+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);const tx=mode=='in'||l<6?t('near'):Math.max(5,Math.round(l/5)*5)+' m';if(tx!=left){left=tx;$('#nd').textContent=tx;$('#nd').style.fontSize=tx.length>7?'14px':''}}}
// ---------- big map: tap to drop a pin
const big=$('#big'),bv=$('#big canvas'),bx=bv.getContext('2d'),P2=new Map();let bc=[0,0],bk=2,tapd=null;
function openBig(){big.hidden=false;const w=bv.clientWidth,H=bv.clientHeight;bk=Math.min(w/265,(H-230)/275);bc=[(sb[0]+sb[2])/2,(sb[1]+sb[3])/2+12/bk];bigUI()}
const closeBig=()=>{big.hidden=true;P2.clear();$('#c').focus({preventScroll:true})};
function bigUI(){const a=at();$('#bt').textContent=dest&&path?dest.names[lang]:t('tapm');$('#bcard').hidden=!(dest&&path);if(dest&&path){$('#bn1').textContent=dest.names[lang];$('#bn2').textContent=Math.max(5,Math.round(path.len/5)*5)+' m. '+t('chk');$('#bgo').textContent=t('go');$('#bau').textContent=t('walk');$('#bcl').textContent=t('clr')}drawBig()}
function drawBig(){if(big.hidden)return;const d=Math.min(2,devicePixelRatio||1),w=bv.clientWidth,H=bv.clientHeight,x=bx;bv.width=w*d;bv.height=H*d;x.setTransform(d,0,0,d,0,0);x.fillStyle='#b9cf9b';x.fillRect(0,0,w,H);x.translate(w/2,H/2);x.scale(bk,bk);x.translate(-bc[0],-bc[1]);paintMap(x);
 if(path){x.lineCap=x.lineJoin='round';for(const[c,l]of[['#fff',9],['#e5341f',5.5]]){x.strokeStyle=c;x.lineWidth=l/bk;x.beginPath();path.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}}
 x.setTransform(d,0,0,d,0,0);const S2=(a,b)=>[(a-bc[0])*bk+w/2,(b-bc[1])*bk+H/2],txt=(s,a,b,f,c)=>{x.font=f;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=3.5;x.strokeStyle=c[1];x.strokeText(s,a,b);x.fillStyle=c[0];x.fillText(s,a,b)};
 const db2=at()?.b;for(const b of B)if(!b.roof){const q=S2(...b.c),n=D.b[b.id]?.name,ps=places().filter(p=>D.at[p.id]?.b==b.id).slice(0,2).map(p=>p.names[lang]).join(', ');{const f=Math.max(11,Math.min(17,5*bk)),s=b.id.slice(1);x.font=`800 ${f}px system-ui`;const w2=x.measureText(s).width+f*.7,h3=f*1.35;x.fillStyle=db2==b.id?'#10272c':'#e5341f';x.strokeStyle='#fff';x.lineWidth=2;x.lineJoin='round';x.beginPath();x.rect(q[0]-w2/2,q[1]-h3/2,w2,h3);x.stroke();x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(s,q[0],q[1]+.5)}if(n||ps)txt(n||ps,q[0],q[1]+Math.max(13,5*bk),'700 12px system-ui',['#10272c','#fff'])}
 for(const l of labels)if(l.cls=='road'){const q=S2(l.p.x,l.p.z);txt(l.txt,q[0],q[1],'600 12px system-ui',['#33474e','#ffffffcc'])}
 const a=at();if(a){const e=byId[a.b]?.c||[a.x,a.z],q=S2(...e);x.fillStyle='#e5341f';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(q[0],q[1]);x.bezierCurveTo(q[0]-5,q[1]-12,q[0]-14,q[1]-17,q[0]-14,q[1]-28);x.arc(q[0],q[1]-28,14,Math.PI,0);x.bezierCurveTo(q[0]+14,q[1]-17,q[0]+5,q[1]-12,q[0],q[1]);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(q[0],q[1]-28,5,0,7);x.fill()}
 if(gps){const q=S2(...gps.p);x.beginPath();x.arc(q[0],q[1],Math.max(12,gps.acc*bk),0,7);x.fillStyle='#1a73e82e';x.fill();x.beginPath();x.arc(q[0],q[1],7,0,7);x.fillStyle='#1a73e8';x.fill();x.lineWidth=2.5;x.strokeStyle='#fff';x.stroke()}
 const y=S2(pos.x,pos.z);x.translate(...y);x.rotate(-yaw);x.beginPath();x.moveTo(0,-14);x.lineTo(10,11);x.lineTo(0,5);x.lineTo(-10,11);x.closePath();x.fillStyle='#0a5f68';x.strokeStyle='#fff';x.lineWidth=3;x.lineJoin='round';x.stroke();x.fill()}
const zoomAt=(f,px,py)=>{const w=bv.clientWidth,H=bv.clientHeight,k=Math.max(.8,Math.min(9,bk*f)),wx=(px-w/2)/bk+bc[0],wz=(py-H/2)/bk+bc[1];bc=[wx-(px-w/2)/k,wz-(py-H/2)/k];bk=k;drawBig()};
bv.addEventListener('pointerdown',e=>{bv.setPointerCapture(e.pointerId);P2.set(e.pointerId,[e.clientX,e.clientY]);tapd=P2.size==1?{x:e.clientX,y:e.clientY,m:0}:null});
bv.addEventListener('pointermove',e=>{const o=P2.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(tapd)tapd.m=Math.max(tapd.m,Math.hypot(n[0]-tapd.x,n[1]-tapd.y));if(P2.size==1){if(!tapd||tapd.m>8){bc=[bc[0]-(n[0]-o[0])/bk,bc[1]-(n[1]-o[1])/bk];drawBig()}}else{const q=[...P2].find(([i])=>i!=e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(n[0]-q[0],n[1]-q[1]);bc=[bc[0]-(n[0]-o[0])/2/bk,bc[1]-(n[1]-o[1])/2/bk];zoomAt(b/(a||1),(n[0]+q[0])/2,(n[1]+q[1])/2)}P2.set(e.pointerId,n)});
bv.addEventListener('pointercancel',e=>{P2.delete(e.pointerId);tapd=null});
bv.addEventListener('pointerup',e=>{P2.delete(e.pointerId);const q=tapd;tapd=null;if(!q||q.m>8)return;const x=(e.clientX-bv.clientWidth/2)/bk+bc[0],z=(e.clientY-bv.clientHeight/2)/bk+bc[1],b=B.find(b=>!b.roof&&inP(x,z,b.P)),f=ctr(nearFree(x,z));if(!b&&Math.hypot(f[0]-x,f[1]-z)>12)return say(t('far'));setPin(b,b?0:f[0],f[1]);render();bigUI()});
bv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
$('#bz1').onclick=()=>zoomAt(1.5,bv.clientWidth/2,bv.clientHeight/2);$('#bz0').onclick=()=>zoomAt(1/1.5,bv.clientWidth/2,bv.clientHeight/2);$('#bx').innerHTML=svg(IC.x);$('#bx').onclick=()=>closeBig();
$('#bgo').onclick=()=>{closeBig();if(mode=='in')leave();calc();if(path?.length>3){const p=path[3];pos.x=path[0][0];pos.z=path[0][1];yaw=Math.atan2(-(p[0]-pos.x),-(p[1]-pos.z));pitch=0}sheet(false);render()};$('#bau').onclick=()=>{closeBig();if(mode=='in')leave();calc();act.tour();sheet(false);render()};$('#bcl').onclick=()=>{act.back();bigUI()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&!big.hidden)closeBig();if(e.code=='KeyM'&&mode!='fly'&&!/INPUT|SELECT/.test(e.target.tagName))big.hidden?openBig():closeBig()});addEventListener('resize',()=>drawBig());
$('#mini').onclick=()=>openBig();
// ---------- route
const from=()=>mode!='fly'?[pos.x,pos.z]:start?start.p:bus;
function clearPath(){path=null;tour=null;drop(PG)}
function drawPath(){drop(PG);const p0=at();if(p0?.pin&&!p0.b){const m=add(new THREE.SphereGeometry(1.3,20,14),new THREE.MeshBasicMaterial({color:'#e5341f'}),PG),n=add(new THREE.ConeGeometry(1.1,3.4,20),new THREE.MeshBasicMaterial({color:'#b52413'}),PG);m.position.set(p0.x,5,p0.z);n.position.set(p0.x,2.9,p0.z);n.rotation.x=Math.PI}if(!path||path.length<2)return;const m=add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path.map(p=>new THREE.Vector3(p[0],.3,p[1]))),path.length*2,mode=='fly'?.75:.22,8),new THREE.MeshBasicMaterial({color:'#e5341f'}),PG);m.scale.y=.5}
function calc(){const a=at(),b=a&&byId[a.b];path=!a?null:b?findPath(from(),b):a.pin?findPath(from(),null,[a.x,a.z]):null;if(path){let l=0;for(let i=1;i<path.length;i++)l+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);path.len=l}drawPath();return path}
function route(){clearPath();const a=at();if(!a)return;if(!calc()){say(t('noway'));return}if(mode!='fly')return;const e=byId[a.b]?.c||[a.x,a.z],o=from();flyTo((o[0]+e[0])/2,(o[1]+e[1])/2,Math.max(90,path.len*.95))}
function setPin(b,x,z){dest={id:'pin',names:[0,1,2].map(i=>b?bname(b):UI[i].pin),subs:['','',''],pin:b?{b:b.id,f:0,pin:1}:{pin:1,f:0,x,z}};sel=null;route();rebuild()}
// ---------- panel
const body=$('#body');
function opts(){return places().map(p=>`<option value="${h(p.id)}"${placing==p.id?' selected':''}>${h(p.names[0])}${p.subs[0]?' ('+h(p.subs[0])+')':''}${D.at[p.id]?' - placed':''}</option>`).join('')}
const row=(p,a,st)=>`<button class="item" data-a="${a}" data-v="${h(p.id)}"><span class="bdg${D.at[p.id]?' on':''}" style="flex:none">${p.no?h(p.no):svg(IC[p.id]||IC.pin)}</span><span>${h(p.names[lang])}<small>${h([p.subs[lang],st].filter(Boolean).join('. '))}</small></span></button>`;
const where=p=>{if(p.pin)return p.pin.b?t('pin'):'';const a=D.at[p.id];return a?bname(byId[a.b])+', '+fl(a.f):t('unk')};
function here(b,f){return places().filter(p=>D.at[p.id]?.b==b.id&&(f==null||D.at[p.id].f==f)).map(p=>row(p,edit?'unplace':'open',edit?'Tap to remove':fl(D.at[p.id].f))).join('')}
function search(){const w=filter.toLowerCase().split(/\s+/).filter(Boolean),n=w.find(k=>/^\d+[a-z]?$/.test(k));return places().filter(p=>{const s=(p.names.join(' ')+' '+p.subs.join(' ')+' '+(p.key||'')).toLowerCase();return w.every(k=>/^\d+$/.test(k)?new RegExp('(^|\\D)0*'+(+k)+'(?!\\d)').test(s):s.includes(k))}).sort((a,b)=>(b.no?.toLowerCase()==n)-(a.no?.toLowerCase()==n))}
function render(){let o='',ti='Kalubowila Hospital',su='Colombo South Teaching Hospital. Unofficial prototype.',bk=true;$('#ver').textContent='Version '+VER+'. ';$('#q').placeholder=t('q');$('#q').setAttribute('aria-label',t('q'));
 $('#qb').innerHTML=svg(IC[finding?'back':'search']);$('#qb').setAttribute('aria-label',finding?'Close search':'Search');$('#qx').hidden=!filter;$('#sx').innerHTML=svg(IC.x);$('#bHide').innerHTML=svg(IC.eye)+(cl.contains('clean')?'Show':'Hide');
 $('#bMode').innerHTML=svg(IC[mode=='fly'?'walk':'fly'])+h(mode=='fly'?['Walk','ඇවිදින්න','நடக்க'][lang]:t('fly'));$('#bGps').innerHTML=svg(IC.me)+h(t('me'));$('#bEdit').innerHTML=svg(IC.edit)+'Survey';$('#bEdit').setAttribute('aria-pressed',edit);
 const nav=mode!='fly'&&!!dest&&!!path&&!finding;$('#nav').hidden=!nav;$('#top').hidden=nav;$('#mini').hidden=mode=='fly'||finding&&phone();$('#hint').hidden=mode=='fly';if(nav){$('#nt').innerHTML=`${h(dest.names[lang])}<small id="turn">${h(where(dest))}</small>`;left=null;leftT=0}
 if(finding&&filter){bk=false;o=search().map(p=>row(p,'open',where(p))).join('')||`<p style="padding-top:12px">${t('none')}</p>`}
 else if(mode=='in'&&!finding){bk=false;ti=bname(cur);su=fl(floor);o=`<p class="warn">No floor plan yet. The outer wall shape comes from the map. Rooms, corridors and stairs are not drawn.</p>`;
  if(edit)o+=`<label for="pl" class="s">Choose a ward, then tap the floor where it is</label><div class="row"><select id="pl"><option value="">Choose</option>${opts()}</select></div>`;o+=here(cur,floor)}
 else if(dest&&!finding){const a=at(),ab=a&&byId[a.b];ti=dest.names[lang];su=dest.subs[lang];if(dest.note)o+=`<p class="warn">${h(dest.note)}</p>`;
  if(!a)o+=`<p class="warn">${t('unkl')}</p>`;else{o+=`<div class="row" style="flex-wrap:nowrap;gap:16px">${path?`<span class="big">${Math.round(path.len/10)*10} m</span>`:''}<span><b>${h(where(dest))}</b>${mode=='fly'?`<br><span class="s">${t('from')}: ${h(start?start.name:t('bus'))}</span>`:''}</span></div><div class="row"><button class="go" data-a="${path?'tour':'route'}">${t(path?'walk':'way')}</button>${!ab||ab.roof?'':`<button data-a="goin">${t('inside')}</button>`}</div>`;if(path)o+=`<p class="s">${t('chk')}</p>`}}
 else if(sel&&!finding){const b=sel,i=D.b[b.id]||{};ti=bname(b);su=b.roof?'Covered walkway or open roof':i.floors?i.floors+' floors':'Height is a guess. Floors not checked yet.';
  if(!b.roof&&edit)o+=`<label for="bn" class="s">Name on the sign</label><div class="row"><input id="bn" value="${h(i.name)}" placeholder="Building name"></div><label for="bf" class="s">Number of floors, counting ground</label><div class="row"><input id="bf" type="number" inputmode="numeric" min="1" max="20" value="${i.floors||''}" placeholder="Not checked"></div><label for="pl" class="s">Ward or service in this building</label><div class="row"><select id="pl"><option value="">Choose</option>${opts()}</select></div><div class="row"><select id="pf" class="g" style="width:auto" aria-label="Floor">${Array.from({length:i.floors||1},(_,f)=>`<option value="${f}">${f?'Floor '+f:'Ground floor'}</option>`).join('')}</select><button data-a="place">Add</button></div><div class="row"><button data-a="ent">Mark an entrance</button></div>`;
  if(!b.roof)o+=`<div class="row"><button class="go" data-a="goin">${t('inside')}</button><button data-a="dirs">${t('dir')}</button></div><div class="row"><button data-a="start" style="flex:1">Start from here</button></div>`;o+=here(b)}
 else{bk=false;const P=places(),on=p=>D.at[p.id]?' class="on"':'';if(edit&&!finding){ti='Survey';su=Object.keys(D.at).length+' of '+P.length+' places located';o=`<p class="s">Tap a building to name it and add its wards. Saved in this browser only, so export often.</p><div class="row"><button data-a="undo" ${undo.length?'':'disabled'}>Undo</button><button data-a="export">Export</button><button data-a="import">Import</button></div><div class="row" style="flex-wrap:nowrap"><input id="cn" aria-label="New place name" placeholder="New place, e.g. Canteen"><button data-a="custom">Add</button></div>`}
  o+=`<h2>${t('sv')}</h2><div class="sv">${P.filter(p=>!p.no).map(p=>`<button${on(p)} data-a="open" data-v="${h(p.id)}">${svg(IC[p.id]||IC.pin)}<span>${h(p.names[lang])}</span></button>`).join('')}</div><h2>${t('wd')}</h2>`+Object.entries(WARD_TYPES).map(([k,n])=>`<div class="wg"><span>${h(n[lang])}</span><div>${P.filter(p=>p.type==k).map(p=>`<button${on(p)} data-a="open" data-v="${h(p.id)}" aria-label="${h(p.names[lang]+', '+p.subs[lang])}">${h(p.no)}</button>`).join('')}</div></div>`).join('')+`<p class="s" style="margin-top:10px">${t('leg')}</p>`}
 body.innerHTML=o;$('#ht').textContent=ti;$('#hs').textContent=su;$('#hb').innerHTML=svg(IC.back);$('#hb').hidden=!bk;ph();nearKey=''}
const ph=()=>{document.documentElement.style.setProperty('--ph',(phone()&&!finding?$('#sheet').offsetHeight:0)+'px');view()};
const act={
 open(v){find(false);if(mode=='in')leave();dest=places().find(p=>p.id==v);sel=null;clearPath();if(D.at[v])route();sheet(mode=='fly'||!path);view();rebuild();render();body.scrollTop=0},
 back(){dest=sel=null;clearPath();sheet(mode=='fly'&&(!hid||edit));view();rebuild();render()},dirs(){setPin(sel);sheet(mode=='fly'||!path);render()},route(){route();if(mode=='walk'&&path)sheet(false);render()},
 tour(){if(!path)return;walkAt(...path[0],path[Math.min(4,path.length-1)]);pos.set(path[0][0],EYE,path[0][1]);tour={i:0}},
 goin(){const a=at();enter(a?byId[a.b]:sel,a?a.f:0)},leave,up(){enter(cur,floor+1)},down(){enter(cur,floor-1)},
 start(){const c=ctr(nearFree(...sel.c));start={name:bname(sel),p:c};sel=null;setLabels();rebuild();render();say('Start point set.')},
 place(){const v=$('#pl').value,f=+$('#pf').value;if(v){placing='';change(()=>D.at[v]={b:sel.id,f})}else say('Choose a ward or service first.')},unplace(v){change(()=>delete D.at[v])},
 ent(){entFor=sel;say('Now tap the ground at the entrance.')},undo(){if(undo.length){D=clean(JSON.parse(undo.pop()));save();rebuild();render()}},
 custom(){const n=$('#cn').value.trim();if(n)change(()=>D.custom.push({id:'c'+Date.now(),name:n}))},
 export(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,1)],{type:'application/json'}));a.download='hospital-survey.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},import(){$('#file').click()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act[b.dataset.a](b.dataset.v)});
body.addEventListener('change',e=>{const i=e.target.id;if(i=='bn'||i=='bf'){const n=$('#bn').value.trim(),f=+$('#bf').value||0;change(()=>D.b[sel.id]={name:n,floors:Math.min(20,Math.max(0,f|0))})}if(i=='pl')placing=e.target.value});
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());if(!d||!d.at)throw 0;change(()=>D=clean(d));say('Survey loaded.')}catch{say('That file is not a survey export.')}};
$('#q').onfocus=()=>{if(!finding){find(true);render()}};$('#q').oninput=e=>{filter=e.target.value.trim();render();body.scrollTop=0};$('#q').onkeydown=e=>{if(e.key=='Enter'){const p=filter&&search()[0];if(p)act.open(p.id)}if(e.key=='Escape')closeFind()};
const closeFind=()=>{find(false);sheet(mode=='fly'?!hid||!!(dest||sel||edit):!!(dest&&!path||sel));view();render()};$('#qb').onclick=()=>finding?closeFind():$('#q').focus();$('#qx').onclick=()=>{$('#q').value=filter='';$('#q').focus();render()};$('#qx').innerHTML=$('#nx').innerHTML=svg(IC.x);
$('#sx').onclick=()=>{hid=true;if(finding)find(false);if(mode=='fly'&&!edit){dest=sel=null;clearPath();rebuild()}sheet(false);render()};$('#bHide').onclick=()=>{if(finding)find(false);cl.toggle('clean');render()};$('#hb').onclick=()=>act.back();$('#nx').onclick=()=>act.back();$('#nt').onclick=()=>{sheet(true);render()};
$('#lang').onchange=e=>{lang=+e.target.value;document.documentElement.lang=['en','si','ta'][lang];setLabels();render()};
$('#bMode').onclick=()=>{if(mode!='fly'){setMode('fly');return dest||sel?flyTo(...(sel||byId[at()?.b]||{c:[0,0]}).c,130):home()}if(sel)front(sel);else{walkAt(...from());let m=-1;for(let i=0;i<24;i++){const a=i*Math.PI/12;let d=1;while(d<70&&!blocked(pos.x-Math.sin(a)*d,pos.z-Math.cos(a)*d))d++;const mid=Math.cos(a-Math.atan2(pos.x,pos.z));if(d+mid*12>m){m=d+mid*12;yaw=a}}}};
$('#bEdit').onclick=()=>{edit=!edit;entFor=null;placing='';sheet(edit||mode=='fly'&&(!hid||!!(dest||sel)));view();rebuild();render()};
// ---------- live location: the phone works this out itself, no server involved
const GG=new THREE.Group();S.add(GG);let watch=null,gps=null,follow=false,told='';
{const m=add(new THREE.SphereGeometry(1.6,20,14),new THREE.MeshBasicMaterial({color:'#1a73e8',depthTest:false}),GG);m.position.y=1.6;m.renderOrder=6;const c=add(new THREE.CircleGeometry(1,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#1a73e8',transparent:true,opacity:.18,depthWrite:false}),GG);c.position.y=.25;GG.visible=false}
const once=(k,m)=>{if(told!=k){told=k;say(m,7000)}},stopGps=()=>{if(watch!=null)navigator.geolocation.clearWatch(watch);watch=gps=null;follow=false;told='';GG.visible=false;if(start?.gps)start=null;$('#bGps').setAttribute('aria-pressed',false)};
function fix(g){const p=xz([g.coords.latitude,g.coords.longitude]),acc=Math.round(g.coords.accuracy),first=!gps;
 if(cell(...p)<0){const d=Math.hypot(...p);gps=null;GG.visible=false;if(start?.gps)start=null;setLabels();once('far','Location works. You are '+(d>950?(d/1000).toFixed(1)+' km':Math.round(d/10)*10+' m')+' from the hospital, so live tracking starts when you get there.');return}
 gps={p,acc,h:g.coords.speed>.5&&Number.isFinite(g.coords.heading)?-g.coords.heading*Math.PI/180:null};if(!start||start.gps)start={name:'You',p,gps:true};GG.position.set(p[0],0,p[1]);GG.children[1].scale.setScalar(Math.max(3,Math.min(acc,80)));GG.visible=true;
 once(acc>35?'weak':'good',acc>35?'Found you, but only to within '+acc+' m. It gets better outdoors.':'Found you, to within '+acc+' m.');
 if(first){if(mode=='in')leave();if(mode=='walk')follow=true;else if(dest)route();else flyTo(...p,80)}else if(mode=='fly'&&dest&&path&&Math.hypot(path[0][0]-p[0],path[0][1]-p[1])>8)calc();
 setLabels();render();drawBig()}
function noFix(e){if(e.code==1){stopGps();say('Location is blocked. If you opened this inside Teams or WhatsApp, open it in Safari or Chrome instead. Then allow location for this site.',11000)}else once('wait'+e.code,'Still looking for you. Check that Location is on in your phone settings, and step outside if you can.')}
$('#bGps').onclick=()=>{if(!navigator.geolocation||!isSecureContext)return say('This browser cannot share your location. Open the link in Safari or Chrome.',8000);if(watch!=null){if(mode=='walk'&&gps&&!follow){follow=true;return say('Following you again.')}stopGps();setLabels();render();return say('Live location is off.')}
 say('Finding you. Tap Allow if your phone asks.',9000);$('#bGps').setAttribute('aria-pressed',true);watch=navigator.geolocation.watchPosition(fix,noFix,{enableHighAccuracy:true,maximumAge:2000,timeout:20000})};
// ---------- loop
let nearKey='';function nearBtn(){let b=null;if(mode=='walk'&&!tour){let m=5;for(const q of B)if(!q.roof&&pos.x>q.bb[0]-5&&pos.x<q.bb[2]+5&&pos.z>q.bb[1]-5&&pos.z<q.bb[3]+5){const d=edgeD(pos.x,pos.z,q.P);if(d<m){m=d;b=q}}}
 const k=mode+(b?.id||'')+lang+floor;if(k==nearKey)return;nearKey=k;const n=$('#near'),mx2=cur?D.b[cur.id]?.floors||1:1;n.innerHTML=mode=='fly'?'':b?`<button class="go" data-n="in">${h(t('inside'))}: ${h(bname(b))}</button>`:mode=='in'?`<div class="fl"><button data-a="down" aria-label="Down a floor" ${floor?'':'disabled'}>${svg(IC.down)}</button><span>${h(fl(floor))}</span><button data-a="up" aria-label="Up a floor" ${floor>=mx2-1?'disabled':''}>${svg(IC.up)}</button></div><button class="go" data-a="leave">${h(t('out'))}</button>`:'';const q=n.querySelector('[data-n]');if(q)q.onclick=()=>enter(b,at()?.b==b.id?at().f:0)}
function view(){const w=innerWidth,H=innerHeight,f=mode=='fly';cam.aspect=w/H;cam.setViewOffset(w,H,!phone()&&f&&cl.contains('open')&&!cl.contains('clean')?-190:0,phone()&&f&&cl.contains('open')&&!finding?$('#sheet').offsetHeight/2:0,w,H)}
function size(){R.setSize(innerWidth,innerHeight,false);view();ph()}addEventListener('resize',size);
let last=performance.now();function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000);last=n;
 if(mode=='fly'){if(fly){fly.t=Math.min(1,fly.t+dt/1.1);const k=1-(1-fly.t)**3;cam.position.lerpVectors(fly.a,fly.c,k);orb.target.lerpVectors(fly.b,fly.d,k);if(fly.t==1)fly=null}orb.update()}
 else{let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy[1],s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy[0];yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*1.9*dt;
  if(tour&&(f||s))tour=null;if(f||s||tour||mode!='walk')follow=false;
  if(follow&&gps){const q=ctr(gps.cell??=nearFree(...gps.p)),k=Math.min(1,dt*1.5);pos.x+=(q[0]-pos.x)*k;pos.z+=(q[1]-pos.z)*k;if(gps.h!=null){let a=gps.h-yaw;a=Math.atan2(Math.sin(a),Math.cos(a));yaw+=a*Math.min(1,dt*2)}}
  if(tour){let go=6*dt;while(go>0&&tour.i<path.length-1){const q=path[tour.i+1],d=Math.hypot(q[0]-pos.x,q[1]-pos.z);if(d<=go){pos.x=q[0];pos.z=q[1];go-=d;tour.i++}else{pos.x+=(q[0]-pos.x)/d*go;pos.z+=(q[1]-pos.z)/d*go;go=0}}
   const done=tour.i>=path.length-1,b=byId[at()?.b],q=done&&b?b.c:path[Math.min(path.length-1,tour.i+5)];let a=Math.atan2(-(q[0]-pos.x),-(q[1]-pos.z))-yaw;a=Math.atan2(Math.sin(a),Math.cos(a));if(done&&!b)tour=null;else if(!(tour.hold>n)){yaw+=a*Math.min(1,dt*3);pitch*=1-Math.min(1,dt*3)}if(done&&Math.abs(a)<.05)tour=null}
  else if(f||s){const l=Math.max(1,Math.hypot(f,s)),v=(mode=='in'?3.2:6)*(keys.ShiftLeft||run?1.7:1)*dt/l,dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*v,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*v,stuck=blocked(pos.x,pos.z);if(stuck||!blocked(pos.x+dx,pos.z))pos.x+=dx;if(stuck||!blocked(pos.x,pos.z+dz))pos.z+=dz}
  cam.position.copy(pos);cam.rotation.set(pitch,yaw,0,'YXZ');drawMini(n)}
 nearBtn();R.render(S,cam);drawLabels()}
cam.position.set(-150,260,330);orb.target.set(0,0,0);size();setMode('fly');home();requestAnimationFrame(loop);
window.MAP={B,findPath,get D(){return D},get mode(){return mode},get pos(){return pos},get yaw(){return yaw},get pitch(){return pitch},get dest(){return dest},get gps(){return gps},get follow(){return follow},get path(){return path},bus};
// ---------- phones keep old pages for a while: if a newer version is online, load it
const fresh=async()=>{if(!/^https?:$/.test(location.protocol))return;try{const x=await(await fetch('./?t='+Date.now(),{cache:'no-store'})).text(),v=+(x.match(/name="ver" content="(\d+)"/)||[])[1];if(v>VER&&new URLSearchParams(location.search).get('v')!=v)location.replace('./?v='+v)}catch{}};
fresh();document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()});
}
