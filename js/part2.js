
(()=>{
const q=s=>[...document.querySelectorAll(s)];
function split(el){const text=el.textContent;el.setAttribute('aria-label',text);let n=0;el.replaceChildren();text.split(' ').forEach(word=>{const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');for(const c of word){const s=document.createElement('span');s.className='ch';s.textContent=c;s.style.transitionDelay=(.2+n++*.018)+'s';w.append(s)}n+=3;el.append(w,' ')})}
q('section h1,section h2').forEach(split);
const cap=document.createElement('p');cap.id='orbitCap';q('section')[2].append(cap);
let ok=true;try{R;meshes}catch(e){ok=false}
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.55});q('section').forEach(s=>io.observe(s))}
let done=0;const jobs=[document.fonts.ready,...photos.map(p=>{const i=new Image();i.src=p.src;return i.decode()})];
const all=Promise.all(jobs.map(j=>j.catch(()=>{}).then(()=>$('bar').style.transform=`scaleX(${++done/jobs.length})`)));
Promise.race([all,new Promise(r=>setTimeout(r,4000))]).then(()=>{$('loader').classList.add('gone');reveal();if(ok&&!calm){gsap.fromTo('#c',{filter:'brightness(0)'},{filter:'brightness(1)',duration:3,clearProps:'filter'});C.position.z=22}});

const D=$('dust2'),x=D.getContext('2d');let run=0;
function assemble(){if(calm)return;const im=$('big');im.decode().then(()=>{const id=++run,r=im.getBoundingClientRect(),W=D.width=innerWidth,H=D.height=innerHeight,s=document.createElement('canvas');s.width=28;s.height=36;const g=s.getContext('2d');g.drawImage(im,0,0,28,36);const px=g.getImageData(0,0,28,36).data,h=r.height,w=Math.min(r.width,h*im.naturalWidth/im.naturalHeight),l=r.left+(r.width-w)/2,pts=[];for(let i=0;i<1008;i++)pts.push([l+(i%28)*w/28,r.top+(i/28|0)*h/36,Math.random()*W,Math.random()*H,`rgb(${px[i*4]},${px[i*4+1]},${px[i*4+2]})`]);const t0=performance.now();im.style.opacity=0;(function f(t){if(id!==run)return;const k=Math.max(0,Math.min(1,(t-t0)/900)),e=1-Math.pow(1-k,3);x.clearRect(0,0,W,H);pts.forEach(p=>{x.fillStyle=p[4];x.fillRect(p[2]+(p[0]-p[2])*e,p[3]+(p[1]-p[3])*e,w/28*e+2,h/36*e+2)});if(k<1)requestAnimationFrame(f);else{x.clearRect(0,0,W,H);im.style.opacity=1}})(t0)}).catch(()=>im.style.opacity=1)}
const oldShow=show;show=p=>{oldShow(p);split($('vt'));$('view').classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>$('view').classList.add('in')));assemble()};
$('close').onclick=()=>{run++;x.clearRect(0,0,D.width,D.height);gsap.to('#view',{opacity:0,duration:calm?0:.5,onComplete:()=>{$('view').classList.remove('on');gsap.set('#view',{clearProps:'opacity'})}})};
addEventListener('keydown',e=>{if(e.key=='Escape'){run++;x.clearRect(0,0,D.width,D.height)}});

const fine=matchMedia('(pointer:fine)').matches&&!calm,ring=$('ring');
if(fine)addEventListener('pointermove',e=>{ring.style.display='block';gsap.to(ring,{x:e.clientX,y:e.clientY,duration:.25});ring.style.left=ring.style.top=0;const b=e.target.closest('button');ring.classList.toggle('big',!!b||document.body.style.cursor=='pointer');if($('view').classList.contains('on'))$('big').style.transform=`rotateY(${(e.clientX/innerWidth-.5)*14}deg) rotateX(${(.5-e.clientY/innerHeight)*10}deg)`});
if(fine)q('section button,#music,#studioBtn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})};b.onpointerleave=()=>gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out'})});

if(!ok){$('c').remove();cap.textContent='3D is unavailable on this device, so the photographs are shown flat.';q('section').forEach((s,i)=>{const p=photos[i%photos.length],im=new Image();im.src=p.src;im.alt=p.title;im.loading='lazy';im.style.cssText='max-height:42vh;max-width:80vw;margin-bottom:16px';s.prepend(im)});return}

function radial(c){const[v,g]=canvas(128,128),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,c);r.addColorStop(1,'transparent');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(v)}
const flare=(c,s,px,py,pz,o)=>{const f=new THREE.Sprite(new THREE.SpriteMaterial({map:radial(c),transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(s,s,1);return add(f,px,py,pz)};
[[0,'#6c35d9'],[-42,'#8a3f9e'],[-82,'#4b36c9'],[-115,'#a84d78'],[-150,'#4b36c9'],[-185,'#b8925a']].forEach(([z,c],i)=>{flare(c,26,i%2?9:-9,3,z-12,.45);flare('#fff1cf',2.2,i%2?-6:6,5,z-6,.5)});
const spot=flare('#ecd9ae',9,0,.5,-70,.35);
const trails=[0,1,2].map(i=>{const pts=[];for(let k=0;k<=90;k++){const a=k/90*4;pts.push(new THREE.Vector3(Math.cos(a)*(8+i),Math.sin(a*2)*1.2,Math.sin(a)*(8+i)))}const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:[0xb79cff,0xecd9ae,0xf2a7c3][i],transparent:true,opacity:.35,blending:THREE.AdditiveBlending}));return add(l,0,i-1,[-40,-76,-180][i])});
function decorate(){meshes.forEach(g=>{const pic=g.userData.pic,{width:w,height:h}=pic.geometry.parameters;
[[.13,0xecd9ae],[.2,0x8d8aa6]].forEach(([m,c])=>{const s=new THREE.Shape();const rect=(p,a,b)=>{p.moveTo(-a,-b);p.lineTo(a,-b);p.lineTo(a,b);p.lineTo(-a,b);p.lineTo(-a,-b)};rect(s,w/2+m,h/2+m);const hole=new THREE.Path();rect(hole,w/2+m-.035,h/2+m-.035);s.holes.push(hole);add(new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:c})),0,0,.03,g)});
const[v,k]=canvas(128,128),gr=k.createLinearGradient(0,0,128,128);gr.addColorStop(.3,'transparent');gr.addColorStop(.48,'rgba(255,240,250,.5)');gr.addColorStop(.62,'transparent');k.fillStyle=gr;k.fillRect(0,0,128,128);
g.userData.sheen=add(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(v),transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false})),0,0,.05,g)})}
const oldBuild=build;build=()=>{oldBuild();decorate()};decorate();
let slow=0,last=performance.now();
(function fx(now){requestAnimationFrame(fx);const dt=(now||last)-last;last=now||last;if(dt>34&&dt<200&&++slow==120){R.setPixelRatio(1);R.setSize(innerWidth,innerHeight);dust.visible=false}
const t=calm?0:last/1000;trails.forEach((l,i)=>l.rotation.y=t*(.12+i*.05));
let front=null,best=-2;meshes.forEach(g=>{const u=g.userData;u.sheen.material.opacity=.07+.28*Math.max(0,Math.sin(g.rotation.y*5+t*.5+u.phase+(mouse.x<2?mouse.x:0)));if(u.parent===orbit){const c=Math.cos(u.ry+spin);if(c>best){best=c;front=g}if(u.loaded&&u.pic.material.map)u.pic.material.color.setScalar(.25+.75*Math.pow((c+1)/2,3))}});
spot.material.opacity=.2+.15*Math.max(0,best);if(front){const s=front.userData.p.title;if(cap.textContent!==s)cap.textContent=s}})();
})();
