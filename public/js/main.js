// ===== EDIT THESE =====
const EMAIL="helloegerx@gmail.com";
const INSTAGRAM="https://instagram.com/egerx";
const YOUTUBE="https://youtube.com/@egerx";
const LINKEDIN="https://www.linkedin.com/in/sejal-kathane-8806794167s";
// ======================
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add("js");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const low=(navigator.hardwareConcurrency||8)<=4||innerWidth<700;
const RGB="95,150,168",MINT="212,235,227";
$("#mail span").textContent=EMAIL;$("#fmail").textContent=EMAIL;$("#fmail").href="mailto:"+EMAIL;$("#mail").href="mailto:"+EMAIL;
/* socials */
const IC={ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor"/>',yt:'<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',ml:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',li:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7v.1M12 17v-6.5m0 3c0-2.2 5-3 5 0V17"/>'};
$("#soc").innerHTML=[["Instagram",INSTAGRAM,"ig"],["YouTube",YOUTUBE,"yt"],["Email","mailto:"+EMAIL,"ml"],["LinkedIn",LINKEDIN,"li"]].map(s=>`<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}" title="${s[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[s[2]]}</svg></a>`).join("");
/* nav / reveal */
const nav=$("#nav"),rail=$("#rail"),rt=$("#rtrack"),pgb=$("#pgb");
const SEC=[["home","Home"],["services","Services"],["work","Work"],["why","Why us"],["founder-preview","Founder"],["process","Process"],["faq","FAQ"],["contact","Contact"]];
rt.innerHTML=SEC.map(x=>`<a href="#${x[0]}" data-l="${x[1]}" aria-label="${x[1]}"></a>`).join("");
const dots=[...rt.children];
function onScroll(){nav.classList.toggle("on",scrollY>80);rail.classList.toggle("moved",scrollY>160);
const max=document.documentElement.scrollHeight-innerHeight;pgb.style.width=(max>0?scrollY/max*100:0)+"%";
let cur=0;SEC.forEach((x,i)=>{const el=document.getElementById(x[0]);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=i});
dots.forEach((d,i)=>{d.classList.toggle("act",i===cur);d.classList.toggle("past",i<cur)})}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);onScroll();
$("#burger").onclick=()=>$("#links").classList.toggle("open");$("#links").onclick=()=>$("#links").classList.remove("open");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
const links=$$(".links a");
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
$$("header[id],section[id]").forEach(s=>so.observe(s));
/* canvas helper */
function cv(sel,draw,col){const c=$(sel),x=c.getContext("2d");let W,H,on=true;const dpr=Math.min(devicePixelRatio||1,1.5);
function rs(){W=c.offsetWidth;H=c.offsetHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener("resize",rs);
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);const t0=performance.now();
(function f(){if(on){x.clearRect(0,0,W,H);draw(x,W,H,reduce?3:(performance.now()-t0)/1000,col)}if(!reduce)requestAnimationFrame(f)})()}
/* Rising Lines: horizon sits at the bottom edge of the hero */
const hs=i=>Math.abs(Math.sin(i*91.7)*43758.5)%1;
cv("#rise",(x,W,H,t,C)=>{const hz=H-3,g=x.createLinearGradient(0,hz-H*.6,0,hz);
g.addColorStop(0,`rgba(${C},0)`);g.addColorStop(1,`rgba(${C},.3)`);x.fillStyle=g;x.fillRect(0,hz-H*.6,W,H*.6);
const n=low?40:110;for(let i=0;i<n;i++){const xx=(i+.5)/n*W,p=(t*(.04+.08*hs(i+7))+hs(i))%1,len=50+170*hs(i+3),y=hz-p*H*.8;
const l=x.createLinearGradient(0,y-len,0,y);l.addColorStop(0,`rgba(${C},0)`);l.addColorStop(1,`rgba(${C},${.8*(1-p)})`);x.fillStyle=l;x.fillRect(xx,y-len,1.4,len)}
const h=x.createLinearGradient(0,0,W,0);h.addColorStop(0,`rgba(${MINT},0)`);h.addColorStop(.5,`rgba(${MINT},.9)`);h.addColorStop(1,`rgba(${MINT},0)`);x.fillStyle=h;x.fillRect(0,hz,W,2)},RGB);
/* Contour Tide */
cv("#tide",(x,W,H,t,C)=>{const Cn=low?42:90,Rw=low?10:22;for(let r=0;r<Rw;r++){const k=r/Rw;x.fillStyle=`rgba(${C},${.1+k*.4})`;const sz=1+k*1.7;
for(let c=0;c<Cn;c++){const u=c/Cn;x.fillRect(u*W,H*.42+k*H*.55+Math.sin(u*9+t*.9+r*.35)*(12+r*2.4)+Math.sin(u*4-t*.6)*10,sz,sz)}}},MINT);
/* Luminous Type */
const h1=$("#h1");let mx=null,mt=0;
addEventListener("pointermove",e=>{const r=h1.getBoundingClientRect();mx=[e.clientX-r.left,e.clientY-r.top];mt=performance.now()});
if(!reduce)(function f(t){let x,y;if(mx&&t-mt<2500){x=mx[0];y=mx[1]}else{const w=h1.offsetWidth,h=h1.offsetHeight;x=w*(.5+.45*Math.sin(t/1800));y=h*(.5+.4*Math.sin(t/1300+1))}
h1.style.setProperty("--x",x+"px");h1.style.setProperty("--y",y+"px");requestAnimationFrame(f)})(0);
/* Hero laptop loop: website → automation */
const scs=$$(".scene"),tbs=$$(".tabs span"),URL_=["egerx.in","chatbot · automation"];let si_=0;
if(!reduce)setInterval(()=>{si_=(si_+1)%2;scs.forEach((s,i)=>s.classList.toggle("on",i===si_));tbs.forEach((s,i)=>s.classList.toggle("on",i===si_));$("#lt").textContent=URL_[si_]},4600);
/* Ticker */
$("#tkt").innerHTML=Array(4).fill(["React","Next.js","TypeScript","Node.js","MongoDB","PostgreSQL","Python","REST APIs","OpenAI","Gemini","Tailwind CSS","Figma"].map(t=>`<span>${t.replace("&","&amp;")}</span>`).join("")).join("");
/* Services: Depth Cards */
const SV=[["01","Web Development","Fast, secure websites and web applications built around your business goals.",["Business, portfolio & e-commerce sites","Custom web apps & dashboards","Admin panels & content management","API & database integration","SEO-ready, mobile-first builds"]],["02","AI & Chatbot Automation","Chatbots and automation that save time, answer customers and connect your tools.",["Website & WhatsApp chatbots","Lead capture & CRM sync","Workflow & email automation","Custom AI assistants (OpenAI, Gemini)","Reporting & document automation"]]];
const SI=['<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><circle cx="6.4" cy="6.5" r=".5"/>','<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'];
$("#grid").innerHTML=SV.map((s,i)=>`<div class="cardw rv" style="--d:${i*.12}s"><a class="dc" href="/#contact"><span class="n">${s[0]}</span><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${SI[i]}</svg></span><h3>${s[1]}</h3><p>${s[2]}</p><div class="cap">Capabilities &amp; scope</div><ul class="fl">${s[3].map(f=>`<li>${f}</li>`).join("")}</ul><span class="go">Get a quote →</span></a></div>`).join("");
$$(".dc").forEach(c=>{c.onpointermove=e=>{if(reduce)return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
c.style.setProperty("--ry",(px-.5)*16+"deg");c.style.setProperty("--rx",(.5-py)*16+"deg");c.style.setProperty("--mx",px*100+"%");c.style.setProperty("--my",py*100+"%")};
c.onpointerleave=()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}});
/* Work preview: project data is shared with the dedicated /work page.
   Edit /public/projects.json to add, remove or update projects.
   Keep concept demos clearly labelled until they are replaced by real work. */
const projectGrid=$("#project-grid"),projectEmpty=$("#project-empty");
function projectCard(p,i){const coverStyle=p.cover?.startsWith('/')?`background-image:url(${p.cover});background-size:cover;background-position:center`:`--cover:${p.cover||'linear-gradient(135deg,#2F4F68,#131B2B)'}`;return `<article class="project-card rv" style="--d:${Math.min(i,5)*.08}s">
  <div class="project-cover" style="${coverStyle}"><span>${p.type||'Project'}</span><b>${String(i+1).padStart(2,'0')}</b></div>
  <div class="project-info"><span class="mono">${p.category||'Digital project'}</span><h3>${p.title||'Project'}</h3><p>${p.description||''}</p>
  <div class="project-tags">${(p.tags||[]).map(t=>`<i>${t}</i>`).join('')}</div>
  <a class="project-link" href="${p.url||'/#contact'}" ${p.url?'target="_blank" rel="noopener"':''}>${p.url?'View project':'Discuss a similar project'} <b>↗</b></a></div>
 </article>`}
async function renderProjects(){
 if(!projectGrid)return;
 try{
  const response=await fetch('/projects.json');if(!response.ok)throw new Error('Project list unavailable');
  const projects=await response.json();
  const featured=projects.filter(p=>p.featured!==false).slice(0,3);
  projectGrid.innerHTML=featured.map(projectCard).join('');
  if(projectEmpty)projectEmpty.hidden=featured.length>0;
  $$(".project-card.rv").forEach(el=>io.observe(el));
 }catch(error){if(projectEmpty)projectEmpty.hidden=false;}
}
renderProjects();
/* Process: advances one step at a time as you scroll */
const pin=$("#pin"),pss=$$(".ps"),pps=$$(".pp");
function prog(){const r=pin.getBoundingClientRect(),t=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),i=Math.min(4,Math.floor(t*5));
pss.forEach((n,k)=>{n.classList.toggle("on",k===i);n.classList.toggle("done",k<i)});pps.forEach((n,k)=>n.classList.toggle("on",k===i));
$("#pl").style.setProperty("--p",i/4);$("#pf").style.width=((i+1)/5*100)+"%"}
addEventListener("scroll",prog,{passive:true});addEventListener("resize",prog);prog();
/* Stardust cursor + ambient sparkles (one light canvas). Dust trails behind the cursor; click makes a small mushroom puff. */
{const c=$("#px"),x=c.getContext("2d"),fine=matchMedia("(pointer:fine)").matches,MAX=low?70:140,D=[],S=[];let W,H,dark=false,lastEl=0,lastS=0,ox=-999,oy=-999,lx=-99,ly=-99,fx=-99,fy=-99,hot=false,ring=14;
const CL=["212,235,227","255,255,255","212,235,227"],CD=["19,27,43","47,79,104","19,27,43"],pick=()=>(dark?CD:CL)[Math.random()*3|0];
const SL=["95,150,168","212,235,227","95,150,168","255,255,255"],SD=["19,27,43","47,79,104","47,79,104","19,27,43"];
const upd=()=>{if(lx>=0)dark=lightBg(document.elementFromPoint(lx,ly))};
function lightBg(el){while(el){const m=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5)){const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2])>.22}el=el.parentElement}return false}
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener("resize",rs);
if(!reduce){for(let i=0;i<(low?12:28);i++)S.push({x:Math.random()*W,y:Math.random()*H,s:1.5+Math.random()*2.5,v:.08+Math.random()*.22,ph:Math.random()*6.3,sp:.6+Math.random()*1.4,n:i%4,c:"212,235,227"});
function dust(px,py,vx,vy){if(D.length<MAX)D.push({x:px,y:py,vx,vy,l:0,L:50+Math.random()*50,s:1.4+Math.random()*1.8,c:pick(),g:0})}
function puff(px,py){const n=low?14:26;for(let i=0;i<n;i++){const stem=i<n*.4,a=Math.random()*2-1;
D.push({x:px+(stem?a*3:0),y:py,vx:stem?a*.4:(a<0?-1:1)*(.6+Math.random()*1.6),vy:stem?-(1.8+Math.random()*1.6):-(2.4+Math.random()*1.4),l:0,L:55+Math.random()*35,s:1.5+Math.random()*2,c:pick(),g:stem?.01:.055})}}
if(fine){addEventListener("pointermove",e=>{if(ox<-500){ox=e.clientX;oy=e.clientY}const dx=e.clientX-ox,dy=e.clientY-oy;ox=e.clientX;oy=e.clientY;
const k=Math.ceil(Math.min(Math.hypot(dx,dy),40)/10);for(let i=0;i<k;i++)dust(e.clientX-dx*i/k+(Math.random()-.5)*6,e.clientY-dy*i/k+(Math.random()-.5)*6,dx*.05+(Math.random()-.5)*.6,dy*.05+(Math.random()-.5)*.6);
lx=e.clientX;ly=e.clientY;if(fx<-50){fx=lx;fy=ly}hot=!!(e.target.closest&&e.target.closest("a,button,summary,input,textarea,select"));
const t=performance.now();if(t-lastEl>100){lastEl=t;upd()}});
addEventListener("scroll",()=>{const t=performance.now();if(t-lastEl>100){lastEl=t;upd()}},{passive:true});
addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")puff(e.clientX,e.clientY)})}
(function f(t){x.clearRect(0,0,W,H);
if(t-lastS>500){lastS=t;rail.classList.toggle("lightbg",lightBg(document.elementFromPoint(innerWidth-20,innerHeight/2)));S.forEach(s=>{const el=document.elementFromPoint(Math.max(0,Math.min(W-1,s.x)),Math.max(0,Math.min(H-1,s.y)));s.c=(lightBg(el)?SD:SL)[s.n]})}
S.forEach(s=>{s.y-=s.v;s.x+=Math.sin(t/2500+s.ph)*.12;if(s.y<-10){s.y=H+10;s.x=Math.random()*W}
x.fillStyle=`rgba(${s.c},${(.12+.38*(.5+.5*Math.sin(t/1000*s.sp+s.ph))).toFixed(2)})`;
x.fillRect(s.x-s.s,s.y-.5,s.s*2,1);x.fillRect(s.x-.5,s.y-s.s,1,s.s*2);x.fillRect(s.x-1,s.y-1,2,2)});
for(let i=D.length-1;i>=0;i--){const p=D[i];if(++p.l>p.L){D.splice(i,1);continue}
p.vx+=Math.sin(p.y*.03+t/400)*.025;p.vy+=p.g;p.vx*=.965;p.vy*=.965;p.x+=p.vx;p.y+=p.vy;
x.fillStyle=`rgba(${p.c},${((1-p.l/p.L)*.9).toFixed(2)})`;x.fillRect(p.x,p.y,p.s,p.s)}
if(lx>=0){fx+=(lx-fx)*.28;fy+=(ly-fy)*.28;ring+=((hot?26:14)-ring)*.18;const col=dark?"19,27,43":"212,235,227";
x.fillStyle=`rgba(${col},.95)`;x.beginPath();x.arc(fx,fy,3,0,6.3);x.fill();x.strokeStyle=`rgba(${col},.55)`;x.lineWidth=1.3;x.beginPath();x.arc(fx,fy,ring,0,6.3);x.stroke()}
requestAnimationFrame(f)})(0)}}
/* Contact: submit enquiries to the EGERX backend API. */
$("#f").onsubmit=async e=>{
 e.preventDefault();
 const f=e.target,d=Object.fromEntries(new FormData(f)),m=$("#msg"),b=f.querySelector("button");
 if(d.website)return;
 if(!d.name?.trim()||!/^\S+@\S+\.\S+$/.test(d.email||"")||(d.message||"").trim().length<10){
  m.className="bad";m.textContent="Please add your name, a valid email and a short description.";return;
 }
 b.disabled=true;b.textContent="Sending…";m.className="";m.textContent="";
 try{
  const r=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
   name:d.name,email:d.email,phone:d.phone||"",company:d.company||"",service:d.service,budget:d.budget||"",message:d.message,website:d.website||""
  })});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||"Unable to send your enquiry right now.");
  f.reset();m.className="ok";m.textContent="Thank you! Your enquiry has been sent. We’ll reply to you soon.";
 }catch(err){
  m.className="bad";m.textContent=err.message||"Your enquiry could not be sent. Please try again later.";
 }finally{b.disabled=false;b.textContent="Send enquiry →";}
};
$$(".rv").forEach(el=>io.observe(el));
