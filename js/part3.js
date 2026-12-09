
(()=>{
const all=[...document.querySelectorAll('section')];
const sub=document.createElement('p');sub.className='sub';sub.textContent='A soul full of kindness, a mind full of thoughts, and a personality beyond description.';all[0].querySelector('.row').before(sub);
const[g,k]=canvas(160,160);for(let i=0;i<5000;i++){k.fillStyle=Math.random()<.5?'#fff':'#000';k.fillRect(Math.random()*160,Math.random()*160,1,1)}document.documentElement.style.setProperty('--grain',`url(${g.toDataURL()})`);
gsap.registerPlugin(ScrollTrigger);
let strip;const fill=()=>strip.replaceChildren(...photos.slice(0,8).map(p=>{const i=new Image();i.src=p.src;i.alt=p.title;i.loading='lazy';return i}));
[[1,'BEAUTY IN EVERY DETAIL.'],[2,'MORE THAN A PRETTY PICTURE.'],[4,'A LITTLE CHAOS. A LOT OF HEART.'],[6,'HER EXPRESSIONS. HER STORIES.'],[8,'SIMPLY UNFORGETTABLE.']].forEach(([after,text],n)=>{
const m=document.createElement('div');m.className='moment';const s=document.createElement('div');s.className='stick';const h=document.createElement('h2');h.className='phrase';
text.split(' ').forEach(w=>{const e=document.createElement('span');e.textContent=w;if(w=='UNFORGETTABLE.'){e.textContent='Unforgettable.';e.className='script'}h.append(e,' ')});
s.append(h);m.append(s);all[after].after(m);
if(n==3){strip=document.createElement('div');strip.className='strip';s.append(strip);fill()}
if(calm)return;
const st={trigger:m,start:'top 75%',end:'bottom bottom',scrub:1};
gsap.timeline({scrollTrigger:st}).from(h.children,{opacity:0,yPercent:70,rotationX:-60,filter:'blur(12px)',stagger:.15}).to(h,{letterSpacing:'.04em',duration:.8});
if(n==3)gsap.fromTo(strip,{x:()=>innerWidth*.6},{x:()=>innerWidth*.4-strip.scrollWidth,ease:'none',scrollTrigger:{...st,invalidateOnRefresh:true}})});
document.fonts.ready.then(()=>ScrollTrigger.refresh());

const F=document.querySelector('footer canvas'),x=F.getContext('2d');
(function f(t){const W=F.clientWidth,H=F.clientHeight;if(F.getBoundingClientRect().top<innerHeight){F.width=W;F.height=H;x.fillStyle='#d8c5a3';for(let i=0;i<60;i++){x.globalAlpha=.15+(i%5)*.1;x.fillRect((i*137.5)%W,H-((i*79+(calm?0:(t||0)*.008*(1+i%3)))%H),1.5,1.5)}}if(!calm)requestAnimationFrame(f)})();

try{R;meshes}catch(e){return}
sky.forEach((c,i)=>c.set(['#08070b','#171022','#1d142c','#171022','#241833','#302044','#171022','#241833','#1d142c','#08070b'][i]));
dust.material.color.set('#d8c5a3');dust.material.opacity=.5;
function glass(){const h=meshes[0],{width:w,height:t}=h.userData.pic.geometry.parameters,box=new THREE.BoxGeometry(w+.9,t+.9,.35);
add(new THREE.Mesh(box,new THREE.MeshBasicMaterial({color:0xc5a9ff,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false})),0,0,-.12,h);
add(new THREE.LineSegments(new THREE.EdgesGeometry(box),new THREE.LineBasicMaterial({color:0xd8c5a3,transparent:true,opacity:.6})),0,0,-.12,h)}
const prev=build;build=()=>{prev();glass()};glass();
const fine=matchMedia('(pointer:fine)').matches&&!calm;
(function f(){requestAnimationFrame(f);const on=!!hover&&!document.querySelector('.overlay.on');$('hcap').classList.toggle('on',on);if(on)$('hcap').textContent=hover.userData.p.title;$('ring').classList.toggle('view',fine&&on);document.body.classList.toggle('v',fine&&on)})();
})();
