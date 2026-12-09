
(()=>{
$('enter').textContent='ENTER HER WORLD';
const all=[...document.querySelectorAll('section')];
const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
all[2].querySelector('p').before(make('p','','COUNTLESS MOMENTS. ONE BEAUTIFUL SOUL.'));
['pointerdown','pointerup'].forEach(n=>addEventListener(n,()=>window.idle=performance.now()+4000));

if(!calm){const o=make('div','');o.id='intro';['EVERY UNIVERSE HAS ITS OWN STORY.','AND THIS ONE IS HERS.','A beautiful soul. A thousand expressions. An endless collection of moments.'].forEach((t,i)=>{const d=make('div','');d.setAttribute('aria-label',t);for(const c of t)d.append(make('span','',c));if(i==2)d.style.cssText='font-size:1.1rem;font-style:italic;margin-top:28px;color:#d8c5a3';o.append(d)});document.body.append(o);
let gone=false;const end=()=>{if(gone)return;gone=true;gsap.to(o,{opacity:0,duration:1,onComplete:()=>o.remove()});try{meshes[0].rotation.y=-.8;gsap.fromTo(meshes[0].position,{z:-14},{z:0,duration:2.4,delay:.4,ease:'power3.out',overwrite:true})}catch(e){}};
o.onclick=end;gsap.to(o.querySelectorAll('span'),{opacity:1,duration:.4,stagger:.035,delay:1,onComplete:()=>setTimeout(end,1200)})}

const q=make('div','');q.id='quotes';const b=make('blockquote','');q.append(b);all[9].before(q);
const quotes=['Her heart is soft, even when her words are strong.','She is sunshine with a little thunder.','Not perfect. Not ordinary. Simply unforgettable.','Some people carry kindness without even realizing how beautiful it is.','Her expressions tell stories that words sometimes cannot.','A little chaos, a lot of kindness, and a universe of emotions.'];
const moves=[{opacity:0,y:80},{opacity:0,rotationX:-90},{opacity:0,scale:2.2},{opacity:0,x:-200,skewX:20},{opacity:0,filter:'blur(24px)'},{opacity:0,rotationY:80}];
let n=0;const next=()=>{b.textContent=quotes[n%6];b.style.textAlign=['center','left','right'][n%3];if(!calm)gsap.fromTo(b,moves[n%6],{opacity:1,x:0,y:0,scale:1,rotationX:0,rotationY:0,skewX:0,filter:'blur(0px)',duration:1.6,ease:'power3.out'});n++};next();setInterval(()=>{const r=q.getBoundingClientRect();if(!document.hidden&&r.top<innerHeight&&r.bottom>0)next()},5000);

try{R;meshes}catch(e){return}
const C2=new THREE.PerspectiveCamera(55,1,.1,120),cache=new Map(),chapters=[],S2=Math.sin,Co=Math.cos;
function tex(p){
 let t=cache.get(p.src);if(t)return t;
 const[c,g]=canvas(480,600),grad=g.createLinearGradient(0,0,480,600);
 grad.addColorStop(0,'#241533');grad.addColorStop(1,'#8b5c91');g.fillStyle=grad;g.fillRect(0,0,480,600);
 g.fillStyle='#f4eaff';g.textAlign='center';g.font='italic 30px serif';g.fillText(p.title||'Her little universe',240,550);
 t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
 const im=new Image();im.onload=()=>{const scale=Math.max(480/im.width,600/im.height);g.clearRect(0,0,480,600);g.drawImage(im,(480-im.width*scale)/2,(600-im.height*scale)*.35,im.width*scale,im.height*scale);t.needsUpdate=true};
 im.onerror=()=>{t.needsUpdate=true};im.src=new URL(p.src,document.baseURI).href;cache.set(p.src,t);return t
}
function chapter(place,anchor,title,text,count,colors,layout,frame){const el=make('div','chap'),s=make('div','stick');s.append(make('h2','phrase',title),make('p','',text));el.append(s);anchor[place](el);chapters.push({el,title:s.firstChild,count:innerWidth<700?Math.ceil(count*.65):count,colors:colors.map(c=>new THREE.Color(c)),layout,frame,scene:null,cards:[]})}
function setup(c){const s=c.scene=new THREE.Scene();s.background=c.colors[0].clone();s.fog=new THREE.FogExp2(c.colors[0].getHex(),.032);
for(let i=0;i<c.count;i++){const p=photos[i%photos.length],g=new THREE.Group();if(c.frame)add(new THREE.Mesh(new THREE.PlaneGeometry(2.3,3.1),new THREE.MeshBasicMaterial({color:c.frame,side:THREE.DoubleSide})),0,-.18,-.02,g);const pic=add(new THREE.Mesh(new THREE.PlaneGeometry(2,2.5),new THREE.MeshBasicMaterial({map:tex(p),side:THREE.DoubleSide})),0,0,0,g);pic.userData.g=g;g.userData={p,pic,chapter:true};s.add(g);c.cards.push(g)}
const a=new Float32Array(1200);for(let i=0;i<1200;i++)a[i]=(Math.random()-.5)*34;const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(a,3));c.dots=add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xd8c5a3,size:.06,transparent:true,opacity:.8})),0,0,-8,s)}
const side=()=>Math.min(1,Math.max(.45,innerWidth/innerHeight));
chapter('before',all[3],'HER LITTLE MOMENTS','HER SMILE\nHER EXPRESSIONS · HER BEAUTIFUL SIDE',12,['#171022'],(g,i,t)=>{g.position.set(((i%4)-1.5)*3.6*side()+S2(t*.3+i)*.4,(((i/4)|0)-1)*3.1+S2(t*.5+i*2)*.35+.8,-(i%3)*3.5+S2(t*.15+i)*1.5);g.rotation.set(0,S2(t*.3+i)*.35,S2(i*7)*.2+S2(t*.4+i)*.05)},0xf1e8d8);
chapter('before',all[5],'A LITTLE STORM. A LOT OF HEART.','Sometimes her emotions arrive before her words. Sometimes her thoughts become a little complicated. But beneath those unpredictable moments lives a heart full of kindness, care and beautiful intentions.',10,['#2a0824','#4a3b72'],(g,i,t,p,n)=>{const a=i/n*6.283+t*(.35-.25*p),r=(6.5-p*1.5)*side()+1;g.position.set(Co(a)*r,S2(a*2+t)*(1.8-p)+.8,S2(a)*r-3);g.rotation.set(0,-a*.3,Co(a+t)*.3*(1-p))});
chapter('before',all[7],'LOST IN HER OWN LITTLE WORLD.','',14,['#1b1433'],(g,i,t)=>{const a=t*(.05+(i%3)*.025)+i*2.4;g.position.set(S2(a)*9*side(),S2(a*1.7+i)*3.5+.8,Co(a)*5-6);g.rotation.set(0,S2(a)*.7,S2(t*.2+i)*.1);g.scale.setScalar(.6+(i%4)*.22)});
chapter('before',q,'A UNIVERSE OF MEMORIES.','Scroll slowly to travel through.',28,['#08070b'],(g,i,t,p,n)=>{const a=i*2.4,z=((i*1.6+t*1.2+p*30)%(n*1.6))-n*1.6+8;g.position.set(Co(a)*4.6*side(),S2(a)*4.6*side(),z);g.lookAt(0,0,z+7)});
chapter('before',q,'A THOUSAND MOMENTS. ENDLESS STORIES.','',20,['#150d22'],(g,i,t,p,n)=>{const e=Math.pow(S2(Math.min(1,p*1.15)*3.1416),2),a=i*2.4,r=Math.sqrt(i/n);g.position.set(Co(a)*r*(2+e*11*side()),S2(a)*r*(2+e*7)+.8,i?-i*.06+e*S2(i*5)*6:.5);g.rotation.set(e*S2(i)*.8,e*Co(i*3)*1.4+S2(t*.4+i)*.08,e*S2(i*2)*.5);g.scale.setScalar(i?1:1.8-e*.6)});
chapter('after',all[9],'THERE IS ONLY ONE HER.','Beautiful in her own way.\nDifferent in her own world.\nUnforgettable in every little detail.\n\nTHIS IS HER LITTLE UNIVERSE.',19,['#08070b','#241833'],(g,i,t,p,n)=>{if(!i){g.position.set(0,1+S2(t*.5)*.15,2);g.scale.setScalar(1.5);g.rotation.y=S2(t*.3)*.2;return}const a=i/(n-1)*6.283+t*.05,r=5+(i%3)*2.5;g.position.set(Co(a)*r*side()*1.3,S2(a)*r*.7+1,-3-(i%3)*3);g.rotation.y=-Co(a)*.3});
const mob=innerWidth<700,[garden,storm,cloud,tunnel,burst,fin]=chapters;
garden.count=mob?6:8;garden.layout=(g,i,t)=>{const cols=mob?3:4,c=i%cols;g.position.set((c-(cols-1)/2)*(mob?1.9:4),(i<cols?2.4:-1.5)+S2(t*.4+c*.8)*.12,-(c%2)*1.5);g.rotation.set(0,S2(t*.25+c)*.12,(c%2?1:-1)*.05);g.scale.setScalar(mob?.72:1)};
storm.layout=(g,i,t,p,n)=>{const a=i/n*6.283+t*.12,r=mob?3.8:6.5;g.position.set(Co(a)*r,.8+S2(a*2)*(1-p),S2(a)*r-3);g.rotation.set(0,-Co(a)*.25,Co(a)*.12*(1-p))};
cloud.count=12;cloud.layout=(g,i,t)=>{const l=i%3,W=18,x=(((i/3|0)*4.5+l*1.5+t*[.35,.22,.12][l])%W)-W/2;g.position.set(x,[-1.8,1,3.8][l],[0,-4,-8][l]);g.rotation.set(0,-x*.035,0);g.scale.setScalar(.9)};
tunnel.count=24;tunnel.layout=(g,i,t,p,n)=>{const a=(i%6)/6*6.283+(i/6|0)*.52,L=24,z=(((i/6|0)*6+t*.7+p*18)%L)-L+8,r=mob?2.8:4.8;g.position.set(Co(a)*r,S2(a)*r,z);g.lookAt(0,0,z+7);g.scale.setScalar(mob?.65:1)};
burst.count=20;burst.layout=(g,i,t,p,n)=>{const m=Math.max(0,Math.min(1,(p-.15)/.7)),e=Math.pow(S2(m*3.1416),2),s=mob?.65:1,x=(i%5-2)*1.5*s,y=((i/5|0)-1.5)*1.85*s;g.position.set(x*(1+e*1.8),y*(1+e)+.8,e*S2(i*5)*4);g.rotation.set(0,e*Co(i*3)*.7,e*S2(i*2)*.2);g.scale.setScalar(.7*s)};
fin.count=13;fin.layout=(g,i,t,p,n)=>{if(!i){g.position.set(0,.8+S2(t*.4)*.1,1);g.scale.setScalar(1.5);g.rotation.set(0,S2(t*.25)*.12,0);return}const a=i/(n-1)*6.283+t*.03;g.position.set(Co(a)*(mob?4.2:9.5),.8+S2(a)*5.6,-4);g.rotation.set(0,-Co(a)*.25,0);g.scale.setScalar(mob?.65:.85)};
let last=null,since=0,active=null;const draw=R.render.bind(R),oldPick=pick,oldFly=fly;
R.render=(s,c)=>{active=null;let r;for(const h of chapters){const b=h.el.getBoundingClientRect();if(b.top<innerHeight*.5&&b.bottom>innerHeight*.5){active=h;r=b;break}}
if(!active){last=null;let d=1e9;for(const h of chapters){const b=h.el.getBoundingClientRect(),m=innerHeight*.5;d=Math.min(d,b.top>m?b.top-m:m-b.bottom)}$('c').style.opacity=Math.max(0,Math.min(1,d/(innerHeight*.35)));return draw(s,c)}
if(!active.scene)setup(active);if(last!==active){last=active;since=performance.now();chapters.forEach(x=>x.el.firstChild.classList.toggle('in',x===active))}const h=active,p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight))),t=calm?0:performance.now()/1000,mx=mouse.x<2&&!calm?mouse.x:0,my=mouse.y<2&&!calm?mouse.y:0;
$('c').style.opacity=Math.max(0,Math.min(1,Math.min(innerHeight*.5-r.top,r.bottom-innerHeight*.5)/(innerHeight*.35)));
C2.setViewOffset(innerWidth,innerHeight,0,innerHeight*.13,innerWidth,innerHeight);
C2.position.set(mx*.7+S2(t*.1)*.35,my*.4,h===chapters[5]?10+p*8:13.5-p*1.5);C2.lookAt(0,0,-4);
if(h.colors[1]){h.scene.background.lerpColors(h.colors[0],h.colors[1],p);h.scene.fog.color.copy(h.scene.background)}
h.cards.forEach((g,i)=>{if(g.userData.held)return;g.scale.setScalar(1);h.layout(g,i,t,p,h.cards.length);const k=calm?1:Math.max(.001,Math.min(1,((performance.now()-since)/1000-.35-Math.min(i,12)*.07)/.9));g.scale.multiplyScalar((1-Math.pow(1-k,3))*(g===hover?1.1:1))});h.dots.rotation.y=t*.03;draw(h.scene,C2)};
pick=()=>{if(!active||!active.scene)return oldPick();ray.setFromCamera(mouse,C2);const x=ray.intersectObjects(active.cards.map(g=>g.userData.pic))[0];return x?x.object.userData.g:null};
fly=g=>{if(!g.userData.chapter)return oldFly(g);busy=true;g.userData.held=true;const to=C2.position.clone().add(C2.getWorldDirection(new THREE.Vector3()).multiplyScalar(4));gsap.to(g.rotation,{x:0,y:0,z:0,duration:T(1)});gsap.to(g.position,{x:to.x,y:to.y,z:to.z,duration:T(1),ease:'power3.inOut',onComplete:()=>{show(g.userData.p);g.userData.held=false;busy=false}})};
ScrollTrigger.refresh();
})();
