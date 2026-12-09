
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,T=s=>calm?0:s;
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function placeholder(i){const[c,g]=canvas(600,750),h=[270,320,250,300,340,230][i%6];
let gr=g.createLinearGradient(0,0,600,750);gr.addColorStop(0,`hsl(${h},60%,14%)`);gr.addColorStop(1,`hsl(${h+50},75%,62%)`);g.fillStyle=gr;g.fillRect(0,0,600,750);
for(let k=0;k<30;k++){g.fillStyle=`hsla(${h+60},90%,80%,.12)`;g.beginPath();g.arc((k*137+i*91)%600,(k*211)%750,8+k%7*8,0,7);g.fill()}
g.fillStyle='rgba(12,5,25,.8)';g.beginPath();g.arc(300+(i%3-1)*40,310,115,0,7);g.fill();g.beginPath();g.ellipse(300,760,240,300,0,0,7);g.fill();
g.fillStyle='#fff';g.font='34px serif';g.textAlign='center';g.fillText('Demo photo '+(i+1),300,710);return c.toDataURL('image/jpeg',.8)}
const names=['Golden hour','The little pout','That smile','Far away','Plot twist','Quiet side','Bright eyes','Just her'],cat=['Moments','Moods','Smiles'];
let photos=window.PHOTOS&&PHOTOS.length?PHOTOS.map((p,i)=>({title:'',desc:'',cat:'Moments',feat:i==0,...p})):names.map((n,i)=>({src:placeholder(i),title:n,desc:'A little piece of her universe.',cat:cat[i%3],feat:i==0}));

const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,1.5));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,160);S.fog=new THREE.FogExp2(0x06030d,.022);S.background=new THREE.Color(0x06030d);
const add=(m,x=0,y=0,z=0,p=S)=>{m.position.set(x,y,z);p.add(m);return m};
const glow=(color,o)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
function dots(n,size,color){const a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*60;a[i*3+1]=(Math.random()-.5)*36;a[i*3+2]=20-Math.random()*210}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));return add(new THREE.Points(g,new THREE.PointsMaterial({size,color,transparent:true,opacity:.8,depthWrite:false})))}
const small=innerWidth<700,stars=dots(small?900:2200,.07,0xe9deff),dust=dots(small?150:400,.18,0xff8fc7);
const rings=[];for(const z of[0,-180])for(let i=0;i<3;i++)rings.push(add(new THREE.Mesh(new THREE.TorusGeometry(4.6+i*.8,.018,6,120),glow(i%2?0xff8fc7:0x9a6bff,.8)),0,0,z-.8));
for(const z of[-2,-182])for(let i=-2;i<=2;i++){const b=add(new THREE.Mesh(new THREE.PlaneGeometry(.7,34),glow(0x7a3cff,.07)),i*3.5,5,z-4);b.rotation.z=i*.22}

const [sc,sg]=canvas(128,128);sg.shadowColor='#000';sg.shadowBlur=22;sg.fillRect(28,28,72,72);const shadowTex=new THREE.CanvasTexture(sc);
let meshes=[],orbit;
function card(i,w,h,x,y,z,parent=S,polaroid=false){
const g=new THREE.Group(),p=photos[i%photos.length];
add(new THREE.Mesh(new THREE.PlaneGeometry(w*1.7,h*1.7),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.7,depthWrite:false})),.25,-.35,-.25,g);
const pw=w+.22,ph=h+(polaroid?.7:.22),oy=polaroid?-.24:0;
const frame=add(new THREE.Mesh(new THREE.BoxGeometry(pw,ph,.08),new THREE.MeshBasicMaterial({color:polaroid?0xeee6fa:0xb9a2ff,transparent:!polaroid,opacity:polaroid?1:.25})),0,oy,-.06,g);
add(new THREE.LineSegments(new THREE.EdgesGeometry(frame.geometry),new THREE.LineBasicMaterial({color:0xffc4e4})),0,oy,-.06,g);
const pic=add(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0x2a1750,side:THREE.DoubleSide})),0,0,.01,g);
add(g,x,y,z,parent);g.userData={p,pic,a:w/h,home:g.position.clone(),ry:g.rotation.y,phase:i*1.7,parent};pic.userData.g=g;meshes.push(g);return g}
function load(g){
const u=g.userData;if(u.loaded)return;u.loaded=true;
const fallback=()=>{
  const c=document.createElement('canvas');c.width=600;c.height=750;const x=c.getContext('2d');
  const grad=x.createLinearGradient(0,0,600,750);grad.addColorStop(0,'#241533');grad.addColorStop(1,'#8b5c91');x.fillStyle=grad;x.fillRect(0,0,600,750);
  x.fillStyle='#f3e8ff';x.textAlign='center';x.font='32px serif';x.fillText(u.p.title||'Her little universe',300,690);
  const t=new THREE.CanvasTexture(c);u.pic.material.map=t;u.pic.material.color.set(0xffffff);u.pic.material.needsUpdate=true;
};
const url=new URL(u.p.src,document.baseURI).href;
new THREE.TextureLoader().load(url,t=>{
  const r=t.image.width/t.image.height;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
  if(r>u.a){t.repeat.x=u.a/r;t.offset.x=(1-u.a/r)/2}else{t.repeat.y=r/u.a;t.offset.y=(1-r/u.a)/2}
  u.pic.material.map=t;u.pic.material.color.set(0xffffff);u.pic.material.needsUpdate=true;
},undefined,fallback);
}
let gallery=[],filter='All';
function build(){
meshes.forEach(g=>{g.parent.remove(g);g.traverse(o=>{o.geometry&&o.geometry.dispose();if(o.material){const m=o.material.map;m&&m!==shadowTex&&m.dispose();o.material.dispose()}})});
meshes=[];orbit&&S.remove(orbit);
const f=Math.max(0,photos.findIndex(p=>p.feat)),n=photos.length,k=Math.min(1,innerWidth/innerHeight);
card(f,2.9,3.6,0,1.7,0);
gallery=[];for(let i=0;i<Math.min(Math.max(n,8),24);i++){const m3=innerWidth<700,cols=m3?3:4,per=m3?9:8,layer=i/per|0,col=i%cols,row=(i%per)/cols|0,w=m3?1.45:2.1;
gallery.push(card(i,w,w*1.25,(col-(cols-1)/2)*(w+.65)+(layer%2)*.9,3.4-row*(m3?2.4:3.4),-36-layer*7-(col%2)*.8,S,i%3==1))}
orbit=add(new THREE.Group(),0,.5,-76);const m=Math.min(Math.max(n,10),18);
for(let i=0;i<m;i++){const a=i/m*Math.PI*2,g=card(i,2.2,2.9,Math.sin(a)*7,0,Math.cos(a)*7,orbit);g.rotation.y=g.userData.ry=a}
add(new THREE.Mesh(new THREE.TorusGeometry(7,.025,6,160),glow(0x9a6bff,.9)),0,-1.9,0,orbit).rotation.x=Math.PI/2;
for(let i=0;i<6;i++){const side=(i%2?-1:1)*(small?0:2.8),g=card(i+1,3,3.8,side,small?1.2:0,-100-i*13);g.userData.ry=-side*.11}
card(f,2.9,3.6,0,1.7,-180)}

const secs=[...document.querySelectorAll('section')];
const camZ=[11,-23,-58,...[0,1,2,3,4,5].map(i=>-91-i*13),-169];
const sky=[0x06030d,0x10052a,0x1a0626,0x1d0a18,0x1c0420,0x200b22,0x080b28,0x17062e,0x210a1e,0x0c0418].map(c=>new THREE.Color(c));
const pos=()=>{let i=0;while(i<9&&secs[i+1].offsetTop<=scrollY)i++;if(i==9)return 9;const a=secs[i].offsetTop;return i+Math.max(0,scrollY-a)/(secs[i+1].offsetTop-a)};
const mouse=new THREE.Vector2(9,9),ray=new THREE.Raycaster();let spin=0,down=null,hover=null,busy=false,cur=0;
const open=()=>document.querySelector('.overlay.on');
function pick(){ray.setFromCamera(mouse,C);const h=ray.intersectObjects(meshes.map(g=>g.userData.pic)).find(h=>h.distance<35);return h?h.object.userData.g:null}
const point=e=>mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);
addEventListener('pointermove',e=>{point(e);if(down&&Math.round(pos())==2){spin+=(e.clientX-down.last)*.006;down.last=e.clientX}});
addEventListener('pointerdown',e=>{point(e);if(!open()&&!e.target.closest('button'))down={x:e.clientX,y:e.clientY,last:e.clientX}});
addEventListener('pointercancel',()=>down=null);
addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<8&&!busy){point(e);const g=pick();g&&fly(g)}down=null});
function show(p){cur=photos.indexOf(p);$('big').src=p.src;$('big').alt=p.title;$('vt').textContent=p.title;$('vd').textContent=p.desc;$('view').classList.add('on')}
function fly(g){busy=true;const to=C.position.clone().add(new THREE.Vector3(0,0,-6));S.attach(g);
gsap.to(g.rotation,{x:0,y:Math.PI*2,z:0,duration:T(1.1),ease:'power3.inOut'});
gsap.to(g.position,{x:to.x,y:to.y,z:to.z,duration:T(1.1),ease:'power3.inOut',onComplete:()=>{show(g.userData.p);g.userData.parent.attach(g);g.position.copy(g.userData.home);g.rotation.set(0,g.userData.ry,0);busy=false}})}
function step(d){show(photos[(cur+d+photos.length)%photos.length]);gsap.fromTo('#big',{rotationY:90*d,scale:.7,transformPerspective:900},{rotationY:0,scale:1,duration:T(.7)})}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('close').onclick=()=>$('view').classList.remove('on');
addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.overlay').forEach(o=>o.classList.remove('on'));else if($('view').classList.contains('on')){e.key=='ArrowLeft'&&step(-1);e.key=='ArrowRight'&&step(1)}});
const turn=d=>gsap.to({v:0},{v:1,duration:T(.8),onUpdate(){const v=this.targets()[0],now=v.v;spin+=d*(now-(v.l||0));v.l=now}});
$('left').onclick=()=>turn(.63);$('right').onclick=()=>turn(-.63);
$('enter').onclick=()=>{secs[1].scrollIntoView({behavior:calm?'auto':'smooth'});if(calm)return;
gsap.fromTo(C,{fov:95},{fov:50,duration:2.2,ease:'power3.out',onUpdate:()=>C.updateProjectionMatrix()});
gallery.forEach(g=>gsap.fromTo(g.position,{x:0,y:0,z:-42},{...g.userData.home,duration:2.4,delay:.4,ease:'expo.out'}))};
function cats(){$('cats').replaceChildren(...['All',...new Set(photos.map(p=>p.cat))].map(c=>{const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',c==filter);if(c==filter)b.style.borderColor='#ff8fc7';b.onclick=()=>{filter=c;cats()};return b}))}
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
addEventListener('resize',size);size();build();cats();
function renderPhotoFallback(){
 const host=$('photoFallback');if(!host)return;
 host.replaceChildren();
 photos.forEach((p,i)=>{
   const card=document.createElement('button');card.type='button';card.className='photo-thumb';card.setAttribute('aria-label','View '+(p.title||'photograph'));
   const img=document.createElement('img');img.src=new URL(p.src,document.baseURI).href;img.alt=p.title||'Photograph';img.loading=i<4?'eager':'lazy';
   img.onerror=()=>{img.style.visibility='hidden';card.classList.add('photo-thumb-error');};
   const label=document.createElement('span');label.textContent=p.title||'A little moment';
   card.append(img,label);card.addEventListener('click',()=>show(p));host.append(card);
 });
}
renderPhotoFallback();C.position.set(0,0,calm?11:20);
const clock=new THREE.Clock();
(function loop(){requestAnimationFrame(loop);const t=calm?0:clock.getElapsedTime(),s=pos(),i=Math.floor(s),j=Math.min(9,i+1),f=s-i;
const far=C.aspect<1?(1-C.aspect)*(i==2?12:5):0,z=camZ[i]+(camZ[j]-camZ[i])*f+far,ease=calm?1:.05;
C.position.z+=(z-C.position.z)*ease;const mx=calm||mouse.x>1?0:mouse.x,my=calm||mouse.y>1?0:mouse.y;
C.position.x+=(mx*.8+Math.sin(t*.18)*.7*Math.max(0,1-s)-C.position.x)*.05;C.position.y+=(my*.5-C.position.y)*.05;C.rotation.set(my*.02,-mx*.03,0);
S.background.lerpColors(sky[i],sky[j],f);S.fog.color.copy(S.background);
rings.forEach((r,k)=>{r.rotation.x=Math.sin(t*.2+k)*.5;r.rotation.y=t*.12*(k%2?1:-1)+k});
stars.rotation.z=Math.sin(t*.03)*.04;dust.position.y=Math.sin(t*.3)*.5;
if(!down&&!calm&&performance.now()>(window.idle||0))spin+=.0012;orbit.rotation.y=spin;
hover=open()?null:pick();document.body.style.cursor=hover?'pointer':'';
const wp=new THREE.Vector3();
meshes.forEach(g=>{const u=g.userData;g.getWorldPosition(wp);if(!u.loaded&&Math.abs(wp.z-C.position.z)<45)load(g);
if(busy)return;const h=g===hover,o=u.parent===orbit,front=o&&Math.cos(u.ry+spin)>.93;
g.rotation.y+=(u.ry+(h?mx*.45:Math.sin(t*.4+u.phase)*.12)-g.rotation.y)*.08;
g.rotation.x+=((h?-my*.35:0)-g.rotation.x)*.08;
const dim=filter!='All'&&gallery.includes(g)&&u.p.cat!=filter,sc=dim?.45:h?1.12:front?1.15:1;g.scale.setScalar(g.scale.x+(sc-g.scale.x)*.1);
if(!gsap.isTweening(g.position)){if(!o)g.position.y+=(u.home.y+Math.sin(t*.7+u.phase)*.15-g.position.y)*.1;g.position.x+=(u.home.x*(front?1.15:1)+(h&&!o?mx*.3:0)-g.position.x)*.08;if(o)g.position.z+=(u.home.z*(front?1.15:1)-g.position.z)*.08}});
R.render(S,C)})();
