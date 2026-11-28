document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const progress=document.querySelector('.progress');let scheduled=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';const sections=[...document.querySelectorAll('main section[id]')];let current='home';sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)current=s.id});document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});scheduled=false}
addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(updateScroll);scheduled=true}},{passive:true});updateScroll();
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('copy-email').addEventListener('click',async function(){try{await navigator.clipboard.writeText('elmdeligero@gmail.com');this.textContent='Email copied';document.getElementById('copy-status').textContent='Email address copied to clipboard.';setTimeout(()=>{this.textContent='// COPY MY EMAIL'},2500)}catch{document.getElementById('copy-status').textContent='Please select and copy the email address, or click it to open your email app.';this.textContent='Select email to copy'}});

const handsCanvas=document.getElementById('hands-canvas'),ctx=handsCanvas.getContext('2d');
const dots=window.handDots||[],motionButton=document.getElementById('motion-toggle');
let paused=reduced,visible=true,raf=0,lastFrame=0,elapsed=0,previous=0;
const pointer={x:-10,y:-10,active:false};
function drawHands(time){
 const w=handsCanvas.clientWidth,h=handsCanvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 if(handsCanvas.width!==Math.round(w*dpr)||handsCanvas.height!==Math.round(h*dpr)){handsCanvas.width=Math.round(w*dpr);handsCanvas.height=Math.round(h*dpr)}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const mobile=w<700,scaleX=mobile?w*1.48:w,offsetX=(w-scaleX)/2;
 const fieldHeight=mobile?h*.70:h,offsetY=mobile?h*.37:0;
 const t=time*.001;
 for(let i=0;i<dots.length;i++){
  const [px,py,weight,side]=dots[i],seed=Math.sin(i*127.1)*43758.5453,random=seed-Math.floor(seed);
  const pulse=Math.pow(Math.max(0,Math.sin(t*.95+side*2.5)),6);
  const scatter=pulse*Math.max(0,(random-.42)/.58);
  const reach=Math.sin(t*.9)*(mobile?8:15)*(side?-1:1);
  let x=offsetX+px*scaleX+reach+Math.sin(i*1.7+t)*scatter*34;
  let y=offsetY+py*fieldHeight+Math.sin(t*.7+side)*5+Math.cos(i*.8+t)*scatter*28;
  if(pointer.active&&!paused){const dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy);if(dist<90&&dist>0){const push=(1-dist/90)*15;x+=dx/dist*push;y+=dy/dist*push}}
  ctx.fillStyle='rgba(212,212,207,'+((.30+weight*.65)*(1-scatter*.65))+')';
  const radius=Math.max(.55,Math.min(1.7,scaleX/867*(.45+weight*.65)));
  ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
 }
 handsCanvas.dataset.motion=paused?'paused':'playing';
}
function frame(now){if(!visible||paused){raf=0;return}if(previous)elapsed+=Math.min(60,now-previous);previous=now;if(now-lastFrame>32){drawHands(elapsed);lastFrame=now}raf=requestAnimationFrame(frame)}
function startMotion(){cancelAnimationFrame(raf);previous=0;if(visible&&!paused)raf=requestAnimationFrame(frame);else drawHands(elapsed)}
function updateMotionButton(){motionButton.textContent=paused?'Play motion':'Pause motion';motionButton.setAttribute('aria-pressed',String(paused))}
motionButton.addEventListener('click',()=>{paused=!paused;updateMotionButton();startMotion()});
const hero=document.querySelector('.ascii-hero');
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=e.pointerType==='mouse'});
hero.addEventListener('pointerleave',()=>pointer.active=false);
new ResizeObserver(()=>drawHands(elapsed)).observe(handsCanvas);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;startMotion()}).observe(hero);
updateMotionButton();drawHands(0);startMotion();

function playIntro(){hero.classList.remove("intro-playing");void hero.offsetWidth;if(!reduced)hero.classList.add("intro-playing")}
document.getElementById("replay-intro").addEventListener("click",playIntro);
playIntro();

const bookDialog=document.getElementById('project-book-dialog');
let openedBook=null;
document.querySelectorAll('.project-book').forEach(book=>book.addEventListener('click',()=>{openedBook=book;document.getElementById('book-volume').textContent=book.dataset.volume;bookDialog.showModal();document.body.classList.add('book-is-open')}));
bookDialog.querySelector('.book-close').addEventListener('click',()=>bookDialog.close());
bookDialog.addEventListener('click',e=>{const r=bookDialog.getBoundingClientRect();if(e.target===bookDialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))bookDialog.close()});
bookDialog.addEventListener('close',()=>{document.body.classList.remove('book-is-open');if(openedBook)openedBook.focus({preventScroll:true})});

document.querySelectorAll('.tool-tile').forEach(tile=>{tile.addEventListener('click',()=>{const expanded=tile.getAttribute('aria-expanded')==='true';document.querySelectorAll('.tool-tile').forEach(other=>other.setAttribute('aria-expanded','false'));tile.setAttribute('aria-expanded',String(!expanded))});tile.addEventListener('keydown',e=>{if(e.key==='Escape'){tile.setAttribute('aria-expanded','false');tile.blur()}})});

// Pixel koi swim across the journey, with a wave travelling down each tail.
const koiCanvas=document.getElementById('journey-koi'),koiCtx=koiCanvas.getContext('2d');
let koiRaf=0,koiVisible=false,koiTime=0,koiPrevious=0,koiLastDraw=0;
function paintKoi(x,y,angle,size,phase,variant){
 koiCtx.save();koiCtx.translate(x,y);koiCtx.rotate(angle);koiCtx.scale(size,size);
 const colors=['#b9b9ad','#8794b8','#cf997e','#64799f'];
 for(let col=-20;col<=12;col++){
  let width=col>=-10?5.6*Math.sqrt(Math.max(0,1-((col-1)/12)**2)):0;
  if(col<-10)width=(col<-14?(-col-13)*.65:1.6);
  const wave=Math.sin(phase-col*.24)*Math.pow((12-col)/32,1.8)*3;
  for(let row=-7;row<=7;row++){
   const fin=col>=-2&&col<=3&&Math.abs(row)>width&&Math.abs(row)<8-Math.abs(col);
   const tail=col<-14&&Math.abs(row)<width&&Math.abs(row)>(-col-14)*.22;
   if(!fin&&!tail&&(col<-14||Math.abs(row)>width))continue;
   const patch=Math.sin(col*.44+variant*2)+Math.cos(row*.65+col*.16);
   const color=fin||col<-10?colors[0]:(patch>.8?colors[2]:patch<-.2?colors[3]:colors[1]);
   const fade=fin?.25:col<-10?.4:.8;
   koiCtx.globalAlpha=fade;koiCtx.fillStyle=color;
   koiCtx.fillRect(col*3,(row+wave)*3,2.55,2.55);
   if(!fin&&col>-10&&(col+row)%3===0){koiCtx.globalAlpha=.4;koiCtx.fillStyle='#eee';koiCtx.font='2.5px monospace';koiCtx.fillText((col+row)%2?'v':'.',col*3+.4,(row+wave)*3+2)}
  }
 }
 koiCtx.globalAlpha=.9;koiCtx.fillStyle='#ddd';koiCtx.fillRect(9*3,-2*3,2,2);koiCtx.fillRect(9*3,2*3,2,2);koiCtx.restore();
}
function drawKoi(t){
 const w=koiCanvas.clientWidth,h=koiCanvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
 if(koiCanvas.width!==Math.round(w*dpr)||koiCanvas.height!==Math.round(h*dpr)){koiCanvas.width=Math.round(w*dpr);koiCanvas.height=Math.round(h*dpr)}
 koiCtx.setTransform(dpr,0,0,dpr,0,0);koiCtx.clearRect(0,0,w,h);
 const mobile=w<700,scale=mobile?1:1.9;
 for(let i=0;i<4;i++){
  const speed=.018+i*.003,progress=(t*speed+i*.27)%1,direction=i%2?-1:1;
  const x=direction===1?-140+progress*(w+280):w+140-progress*(w+280);
  const y=h*(.22+i*.19)+Math.sin(progress*Math.PI*2+i)*h*.10;
  const slope=Math.cos(progress*Math.PI*2+i)*h*.10*Math.PI*2/(w+280);
  paintKoi(x,y,(direction===1?0:Math.PI)+Math.atan(slope)*direction,scale*(i===2?.6:1),t*3.5+i*2,i);
 }
}
function koiFrame(now){if(!koiVisible||reduced){koiRaf=0;return}if(koiPrevious)koiTime+=Math.min(now-koiPrevious,60)/1000;koiPrevious=now;if(now-koiLastDraw>33){drawKoi(koiTime);koiLastDraw=now}koiRaf=requestAnimationFrame(koiFrame)}
new IntersectionObserver(entries=>{koiVisible=entries[0].isIntersecting;cancelAnimationFrame(koiRaf);koiPrevious=0;if(koiVisible&&!reduced)koiRaf=requestAnimationFrame(koiFrame);else if(koiVisible)drawKoi(9)}).observe(koiCanvas);
new ResizeObserver(()=>drawKoi(koiTime)).observe(koiCanvas);
