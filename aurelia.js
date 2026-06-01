/* ===== AURELIA COUTURE — MASTER JS ===== */
(function(){
"use strict";

/* DATA */
const COLL=[
{n:"Everyday Cotton Saree",p:"\u20B91,999",c:["saree"],b:"",d:"Beautifully crafted cotton saree for daily elegance. Lightweight, breathable, with subtle traditional motifs woven into every fold."},
{n:"Printed Casual Saree",p:"\u20B92,299",c:["saree"],b:"",d:"Vibrant prints on premium cotton-silk blend. Ideal for casual outings with an air of effortless grace."},
{n:"Office Wear Saree",p:"\u20B92,499",c:["saree"],b:"",d:"Sophisticated and understated elegance. Transitions seamlessly from boardroom presentations to evening events."},
{n:"Soft Silk Saree",p:"\u20B93,499",c:["saree","silk"],b:"Popular",d:"Lustrous soft silk with a fluid drape that catches light beautifully. A wardrobe essential."},
{n:"Designer Saree",p:"\u20B94,999",c:["saree","designer"],b:"Trending",d:"Contemporary design meets traditional craft. Each piece is a unique artistic expression by our in-house designers."},
{n:"Party Wear Saree",p:"\u20B95,999",c:["saree","party"],b:"",d:"Dazzle at every celebration. Sequin embellishments and intricate thread embroidery on premium georgette."},
{n:"Festival Saree",p:"\u20B96,499",c:["saree","party"],b:"Festive",d:"Celebrate every festival in grandeur. Rich jewel tones with traditional weaving patterns and gold zari borders."},
{n:"Banarasi Saree",p:"\u20B97,999",c:["saree","silk","designer"],b:"Heritage",d:"Handwoven in Varanasi with pure gold and silver zari. A timeless masterpiece taking 15 days to create."},
{n:"Kanchipuram Saree",p:"\u20B98,999",c:["saree","silk","designer"],b:"Iconic",d:"The queen of silk sarees. Temple borders and rich pallu handwoven by fourth-generation master weavers."},
{n:"Organza Saree",p:"\u20B94,499",c:["saree","designer"],b:"",d:"Sheer elegance in pure organza. Light as morning mist with delicate floral cutwork embroidery."},
{n:"Georgette Saree",p:"\u20B93,999",c:["saree","party"],b:"",d:"Flowing georgette with graceful movement. Pearl and sequin borders for evening sophistication."},
{n:"Chiffon Saree",p:"\u20B93,499",c:["saree","party"],b:"",d:"Ethereal chiffon with subtle shimmer thread. Drapes beautifully for a flattering, elegant silhouette."},
{n:"Velvet Saree",p:"\u20B96,999",c:["saree","designer","party"],b:"Luxe",d:"Opulent velvet with hand-embroidered gold threadwork. A statement piece for winter celebrations."},
{n:"Floral Saree",p:"\u20B92,999",c:["saree"],b:"",d:"Romantic florals hand-painted on pure silk. Fresh, feminine, and utterly charming for any occasion."},
{n:"Designer Lehenga",p:"\u20B99,999",c:["lehenga","designer"],b:"New",d:"Stunning lehenga with intricate mirror work, hand-embroidered panels, and a matching dupatta."},
{n:"Engagement Saree",p:"\u20B910,999",c:["saree","party","designer"],b:"Bridal",d:"Begin your bridal journey in splendour. Crafted specifically for engagement ceremonies with auspicious motifs."},
{n:"Reception Saree",p:"\u20B912,999",c:["saree","party","designer"],b:"Premium",d:"Make a grand entrance at your reception. Heavy stone-studded embellishment with regal gold draping."},
{n:"Cocktail Party Saree",p:"\u20B98,499",c:["saree","party","designer"],b:"",d:"Contemporary glamour meets traditional grace. Pre-stitched drape for effortless cocktail evening elegance."},
{n:"Luxury Designer Gown",p:"\u20B914,999",c:["gown","designer"],b:"Exclusive",d:"Show-stopping gown with couture construction. Hand-sewn crystal bodice and flowing tulle trail."},
{n:"Premium Evening Wear Gown",p:"\u20B916,999",c:["gown","designer","party"],b:"Signature",d:"Our signature evening gown. Architectural draping with hand-applied Swarovski crystal accents throughout."}
];
const BRIDAL=[
{n:"Royal Red Bridal Saree",p:"\u20B914,999",d:"Resplendent red with pure gold zari. The quintessential bridal saree, hand-woven over 30 days by master artisans."},
{n:"Gold Heritage Bridal Saree",p:"\u20B918,999",d:"24-karat gold thread woven into the richest Mysore silk. A heritage piece destined to become a family heirloom."},
{n:"Maharani Wedding Saree",p:"\u20B924,999",d:"Fit for royalty. Intricate kundan and zardozi work on handpicked Benares silk with real gold zari."},
{n:"Temple Border Bridal Saree",p:"\u20B916,999",d:"Classic temple border design hand-woven by master craftsmen. Sacred geometry rendered in pure silk and gold."},
{n:"Premium Kanchipuram Bridal Saree",p:"\u20B922,999",d:"The finest Kanchipuram silk with a 1000-thread-count pallu. Takes 45 days to weave by a single master."},
{n:"Diamond Weave Bridal Saree",p:"\u20B928,999",d:"Diamond-pattern jacquard weave with real silver zari. Breathtaking luminance under ceremonial lighting."},
{n:"Traditional South Indian Bridal Saree",p:"\u20B919,999",d:"Authentic South Indian bridal tradition. Nine-yard kasavu with contemporary gold motifs and temple borders."},
{n:"Luxury Zari Bridal Saree",p:"\u20B925,999",d:"Dense zari coverage creating a luminous golden surface. Every inch is woven with devotion and centuries of skill."},
{n:"Signature Bridal Collection",p:"\u20B929,999",d:"Our signature bridal piece. Limited edition, individually numbered with certificate of authenticity and provenance."},
{n:"Elite Wedding Saree",p:"\u20B934,999",d:"For the bride who desires the extraordinary. Antique gold zari on midnight blue silk — a modern classic."},
{n:"Luxury Bridal Lehenga",p:"\u20B939,999",d:"Magnificent lehenga with 3D floral appliqu\u00e9, crystal beading, hand-embroidered veil, and silk lining."},
{n:"Royal Reception Lehenga",p:"\u20B944,999",d:"Make your reception unforgettable. Flowing silhouette with cascading crystal embroidery and mirror panels."},
{n:"Designer Bridal Gown",p:"\u20B949,999",d:"East meets West. Couture-constructed gown with traditional Indian zardozi, sequins, and pearl detailing."},
{n:"Premium Wedding Collection",p:"\u20B954,999",d:"The pinnacle of bridal luxury. Bespoke creation with semi-precious stones on heirloom-grade silk."}
];
const GAL=[
{t:"The Grand Atelier",c:"interior",h:280},{t:"Silk Heritage Wall",c:"interior",h:350},{t:"Bridal Suite",c:"interior",h:300},
{t:"Royal Red Bride",c:"bridal",h:400},{t:"Golden Maharani",c:"bridal",h:320},{t:"Temple Wedding",c:"bridal",h:360},
{t:"Kanchipuram Elegance",c:"designer",h:340},{t:"Banarasi Heritage",c:"designer",h:280},{t:"Modern Fusion",c:"designer",h:380},
{t:"Fashion Gala 2025",c:"events",h:300},{t:"Runway Show",c:"events",h:350},{t:"Designer Meet",c:"events",h:280},
{t:"Spring Collection",c:"arrivals",h:360},{t:"Summer Luxe",c:"arrivals",h:300},{t:"Monsoon Magic",c:"arrivals",h:340},
{t:"Velvet Evening",c:"designer",h:320},{t:"Consultation Lounge",c:"interior",h:280},{t:"Bridal Couture Gala",c:"events",h:370}
];
const TRANS={"home-collections":"Silk Saree Unfold","collections-bridal":"Bridal Veil Opening","bridal-tryon":"Mirror Portal","tryon-gallery":"Magazine Flip","gallery-about":"Golden Curtain","about-contact":"Boutique Door"};

let curPage="home",busy=false,mx=0,my=0;

/* CURSOR */
function initCursor(){
  const r=document.getElementById("curRing"),d=document.getElementById("curDot"),g=document.getElementById("curGlow");
  if(!r)return;
  document.addEventListener("mousemove",e=>{
    mx=e.clientX;my=e.clientY;
    gsap.to(d,{x:e.clientX,y:e.clientY,duration:.08,overwrite:true});
    gsap.to(r,{x:e.clientX,y:e.clientY,duration:.22,overwrite:true});
    if(g){g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";}
  });
  const hoverEls="a,button,.prod-card,.feat-card,.gal-item,.pillar,.c-card,.av-card,.testi-card,.pact,.fbtn,.tbtn,.tryon-dress-grid>div,.modal-close";
  document.addEventListener("mouseover",e=>{if(e.target.closest(hoverEls)){r.classList.add("hov");d.classList.add("hov");}});
  document.addEventListener("mouseout",e=>{if(e.target.closest(hoverEls)){r.classList.remove("hov");d.classList.remove("hov");}});
}

/* LOADER */
function initLoader(){
  const cv=document.getElementById("loaderCanvas");if(!cv)return;
  const ctx=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
  const pts=[];for(let i=0;i<100;i++)pts.push({x:Math.random()*cv.width,y:Math.random()*cv.height,s:Math.random()*2+.3,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,o:Math.random()*.5+.1,ph:Math.random()*Math.PI*2});
  const silks=[];for(let i=0;i<6;i++)silks.push({y:cv.height*.25+i*cv.height*.1,a:25+i*12,f:.002+i*.001,ph:i*.6,o:.02+i*.008});
  let fr=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    silks.forEach(s=>{ctx.beginPath();ctx.strokeStyle=`rgba(201,168,76,${s.o})`;ctx.lineWidth=.8;for(let x=0;x<cv.width;x+=3){const y=s.y+Math.sin(x*s.f+fr*.015+s.ph)*s.a+Math.sin(x*s.f*2+fr*.01)*s.a*.3;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();});
    pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.ph+=.015;if(p.x<0)p.x=cv.width;if(p.x>cv.width)p.x=0;if(p.y<0)p.y=cv.height;if(p.y>cv.height)p.y=0;const fl=.5+Math.sin(p.ph)*.5;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,Math.PI*2);ctx.fillStyle=`rgba(201,168,76,${p.o*fl})`;ctx.fill();});
    fr++;if(document.getElementById("loader"))requestAnimationFrame(draw);
  }
  draw();

  const tl=gsap.timeline();
  tl.to(".loader-diamond",{opacity:1,duration:.8,delay:.3})
    .to(".lb-letter",{opacity:1,y:0,duration:.5,stagger:.04,ease:"power3.out"},"-=.3")
    .to("#loaderTag",{opacity:1,duration:.6},"-=.2")
    .to(".loader-bar-track",{opacity:1,duration:.3},"-=.3")
    .to("#loaderBar",{width:"100%",duration:1.8,ease:"power2.inOut"},"-=.1")
    .to("#loader",{opacity:0,duration:.7,delay:.3,onComplete:()=>{document.getElementById("loader").style.display="none";revealSilk();}});
}

function revealSilk(){
  const tl=gsap.timeline();
  tl.to(".silk-l",{scaleX:0,duration:1,ease:"power3.inOut"})
    .to(".silk-r",{scaleX:0,duration:1,ease:"power3.inOut"},"-=1")
    .to(".silk-gold-line",{opacity:0,duration:.4},"-=.6")
    .call(()=>{document.getElementById("silkReveal").style.display="none";animateHero();initReveal();});
}

/* HERO THREE.JS */
function initHero3D(){
  const cv=document.getElementById("heroCanvas");if(!cv)return;
  const W=innerWidth,H=innerHeight;
  const renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  renderer.setSize(W,H);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(75,W/H,.1,1000);cam.position.z=30;

  // Particles
  const N=400,pos=new Float32Array(N*3);
  for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*90;pos[i*3+1]=(Math.random()-.5)*70;pos[i*3+2]=(Math.random()-.5)*50;}
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const mat=new THREE.PointsMaterial({color:0xc9a84c,size:.12,transparent:true,opacity:.5,blending:THREE.AdditiveBlending});
  const pts=new THREE.Points(geo,mat);scene.add(pts);

  // Lights
  const l1=new THREE.PointLight(0xc9a84c,2,50);l1.position.set(10,10,10);scene.add(l1);
  const l2=new THREE.PointLight(0xb76e79,1.2,40);l2.position.set(-10,-5,15);scene.add(l2);
  scene.add(new THREE.AmbientLight(0xc9a84c,.08));

  // Silk plane
  const pg=new THREE.PlaneGeometry(70,50,80,80);
  const pm=new THREE.MeshPhongMaterial({color:0x14120d,transparent:true,opacity:.25,side:THREE.DoubleSide,shininess:120,specular:0xc9a84c});
  const plane=new THREE.Mesh(pg,pm);plane.position.z=-12;scene.add(plane);

  let t=0;
  function loop(){
    t+=.004;
    pts.rotation.y=t*.08;pts.rotation.x=Math.sin(t*.2)*.04;
    l1.position.x=Math.sin(t)*16;l1.position.y=Math.cos(t*.6)*10;
    l2.position.x=Math.cos(t*.7)*14;l2.position.y=Math.sin(t*.4)*9;
    const pp=pg.attributes.position;
    for(let i=0;i<pp.count;i++){const x=pp.getX(i),y=pp.getY(i);pp.setZ(i,Math.sin(x*.08+t*2)*Math.cos(y*.08+t*1.3)*2.5);}
    pp.needsUpdate=true;
    const mmx=(mx/W-.5)*2,mmy=(my/H-.5)*2;
    cam.position.x+=(mmx*3-cam.position.x)*.015;cam.position.y+=(-mmy*2-cam.position.y)*.015;
    cam.lookAt(scene.position);renderer.render(scene,cam);requestAnimationFrame(loop);
  }
  loop();
  addEventListener("resize",()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
}

function animateHero(){
  gsap.timeline({delay:.2})
    .to(".hero-over",{opacity:1,y:0,duration:.7,ease:"power3.out"})
    .to(".hero-h1",{opacity:1,y:0,duration:.9,ease:"power3.out"},"-=.35")
    .to(".hero-script",{opacity:1,y:0,duration:.7,ease:"power3.out"},"-=.4")
    .to(".hero-sub",{opacity:1,y:0,duration:.7,ease:"power3.out"},"-=.35")
    .to(".hero-btns",{opacity:1,y:0,duration:.7,ease:"power3.out"},"-=.3")
    .to(".hero-scroll",{opacity:1,y:0,duration:.6,ease:"power3.out"},"-=.25");
}

/* SCROLL REVEAL */
function initReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");e.target.querySelectorAll(".ctr").forEach(animCtr);}});
  },{threshold:.12});
  document.querySelectorAll(".reveal-el").forEach(el=>obs.observe(el));
}
function animCtr(el){
  if(el.dataset.done)return;el.dataset.done="1";
  const tgt=+el.dataset.t,dur=2000,st=performance.now();
  function up(now){const p=Math.min((now-st)/dur,1),e=1-Math.pow(1-p,3);el.textContent=Math.floor(e*tgt).toLocaleString();if(p<1)requestAnimationFrame(up);}
  requestAnimationFrame(up);
}

/* NAV */
function initNav(){addEventListener("scroll",()=>{document.getElementById("nav").classList.toggle("scrolled",scrollY>60);});}
window.toggleNav=function(){
  document.getElementById("navBurger").classList.toggle("open");
  document.getElementById("navMenu").classList.toggle("open");
};

/* NAVIGATION */
window.goTo=function(pg){
  if(pg===curPage||busy)return;busy=true;
  document.getElementById("navBurger")?.classList.remove("open");
  document.getElementById("navMenu")?.classList.remove("open");
  const key=curPage+"-"+pg,rkey=pg+"-"+curPage;
  const label=TRANS[key]||TRANS[rkey]||"Aurelia Couture";
  const ov=document.getElementById("pageTrans"),lb=document.getElementById("ptLabel"),bg=ov.querySelector(".pt-bg");
  lb.textContent=label;ov.classList.add("active");
  gsap.timeline()
    .to(bg,{opacity:1,duration:.45,ease:"power2.inOut"})
    .to(lb,{opacity:1,duration:.35},"-=.15")
    .call(()=>{
      document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
      const t=document.getElementById("pg-"+pg);if(t)t.classList.add("active");
      curPage=pg;scrollTo(0,0);
      document.querySelectorAll(".nav-menu a").forEach(a=>a.classList.toggle("active",a.dataset.p===pg));
    })
    .to(lb,{opacity:0,duration:.25,delay:.35})
    .to(bg,{opacity:0,duration:.45})
    .call(()=>{ov.classList.remove("active");busy=false;initReveal();});
};

/* RENDER */
function mkProdCard(item,idx,type){
  const wa="https://wa.me/919876543210?text="+encodeURIComponent("Hi, I'm interested in "+item.n+" ("+item.p+")");
  const cats=item.c?JSON.stringify(item.c):'[]';
  const isBridal=type==="bridal";
  return `<div class="prod-card reveal-el" data-cat='${cats}'>
${item.b?`<div class="prod-badge">${item.b}</div>`:""}${isBridal?'<div class="prod-badge">Bridal</div>':""}
<div class="prod-img"${isBridal?' style="background:linear-gradient(160deg,#140a0a,#221414,#140a0a)"':""}>
<span class="pi">${isBridal?"&#9819;":"&#10022;"}</span>
<div class="prod-hover">
<button class="pact" onclick="openQV(${idx},'${type}')" title="Quick View">&#9673;</button>
<button class="pact" title="Wishlist">&#9825;</button>
<a href="${wa}" target="_blank" class="pact" title="WhatsApp">&#128172;</a>
</div></div>
<div class="prod-info"><div class="prod-name">${item.n}</div><div class="prod-price">${item.p}</div>
<a href="${wa}" target="_blank" class="prod-wa">&#128172; <span>Inquire on WhatsApp</span></a></div></div>`;
}

function renderAll(){
  const pg=document.getElementById("prodGrid");
  if(pg)pg.innerHTML=COLL.map((c,i)=>mkProdCard(c,i,"coll")).join("");
  const bg=document.getElementById("bridalGrid");
  if(bg)bg.innerHTML=BRIDAL.map((b,i)=>mkProdCard(b,i,"bridal")).join("");
  const ms=document.getElementById("masonry");
  if(ms)ms.innerHTML=GAL.map(g=>`<div class="gal-item reveal-el" data-cat="${g.c}" onclick="openLB('${g.t}')"><div class="gal-inner" style="height:${g.h}px">&#10022;</div><div class="gal-over"><h5>${g.t}</h5><span>${g.c}</span></div></div>`).join("");
  const dg=document.getElementById("tryDressGrid");
  if(dg)dg.innerHTML=COLL.slice(0,9).map(d=>`<div onclick="selectDress(this,'${d.n}')">${d.n.split(" ").slice(0,2).join(" ")}</div>`).join("");
}

/* FILTERS */
window.filterColl=function(cat,btn){
  document.querySelectorAll("#collFilters .fbtn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  document.querySelectorAll("#prodGrid .prod-card").forEach(c=>{
    if(cat==="all"){c.style.display="";return;}
    const cats=JSON.parse(c.dataset.cat||"[]");c.style.display=cats.includes(cat)?"":"none";
  });
};
window.filterGal=function(cat,btn){
  document.querySelectorAll("#galFilters .fbtn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  document.querySelectorAll("#masonry .gal-item").forEach(i=>{i.style.display=(cat==="all"||i.dataset.cat===cat)?"":"none";});
};

/* QUICK VIEW */
window.openQV=function(i,type){
  const d=type==="bridal"?BRIDAL[i]:COLL[i];if(!d)return;
  document.getElementById("qvName").textContent=d.n;
  document.getElementById("qvPrice").textContent=d.p;
  document.getElementById("qvDesc").textContent=d.d;
  document.getElementById("qvWA").href="https://wa.me/919876543210?text="+encodeURIComponent("Hi, I'm interested in "+d.n+" ("+d.p+")");
  document.getElementById("qvModal").classList.add("open");
  gsap.fromTo(".qv-wrap",{scale:.92,opacity:0},{scale:1,opacity:1,duration:.35,ease:"power3.out"});
};
window.closeQV=function(){gsap.to(".qv-wrap",{scale:.92,opacity:0,duration:.25,onComplete:()=>document.getElementById("qvModal").classList.remove("open")});};

/* LIGHTBOX */
window.openLB=function(t){document.getElementById("lbInner").textContent=t;document.getElementById("lightbox").classList.add("open");};
window.closeLB=function(){document.getElementById("lightbox").classList.remove("open");};

/* TRY-ON */
window.startCam=function(){
  navigator.mediaDevices.getUserMedia({video:{facingMode:"user"}}).then(s=>{
    const v=document.getElementById("tryVid");v.srcObject=s;v.style.display="block";
    document.getElementById("tryonPH").style.display="none";
    document.getElementById("bodyInfo").innerHTML='<div style="color:var(--gold);margin-bottom:.4rem">AI Analysis Active</div><div>Body Shape: <strong>Hourglass Detected</strong></div><div>Height: <strong>5\'5" (165 cm)</strong></div><div>Size: <strong>Medium (M)</strong></div><div style="margin-top:.4rem;font-size:.8rem;color:rgba(255,255,255,.25)">Simulated analysis for demonstration.</div>';
  }).catch(()=>alert("Camera access required for virtual try-on."));
};
window.uploadTryon=function(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{const img=document.getElementById("tryImg");img.src=ev.target.result;img.style.display="block";document.getElementById("tryonPH").style.display="none";
  document.getElementById("bodyInfo").innerHTML='<div style="color:var(--gold);margin-bottom:.4rem">AI Analysis Complete</div><div>Body Shape: <strong>Pear Detected</strong></div><div>Height: <strong>5\'4" (163 cm)</strong></div><div>Size: <strong>Small (S)</strong></div><div style="margin-top:.4rem;font-size:.8rem;color:rgba(255,255,255,.25)">Simulated analysis for demonstration.</div>';};
  r.readAsDataURL(f);
};
window.selectDress=function(el,name){
  document.querySelectorAll(".tryon-dress-grid>div").forEach(d=>d.style.borderColor="rgba(201,168,76,.06)");
  el.style.borderColor="var(--gold)";
  document.getElementById("styleRecs").innerHTML=`<div style="color:var(--gold);margin-bottom:.4rem">Styling: ${name}</div><p class="muted">Pair with gold temple jewellery and a matching silk blouse. Consider a contrasting dupatta for added dimension. This silhouette flatters your detected body type beautifully.</p>`;
};

/* CONTACT */
window.submitContact=function(e){
  e.preventDefault();
  gsap.to(e.target,{opacity:.5,duration:.2,yoyo:true,repeat:1,onComplete:()=>{alert("Thank you! Our team will respond within 24 hours.");e.target.reset();}});
};

/* INIT */
document.addEventListener("DOMContentLoaded",()=>{
  renderAll();
  initHero3D();
  initCursor();
  initNav();
  initLoader();
});

})();
