import React,{useState,useEffect,useRef} from "react";
import "./App.css";
const RESUME_URL = "/Gowtham_B_Resume.pdf";
const LINKEDIN_URL = "http://www.linkedin.com/in/gowtham-boothal-84b672266";
const EMAIL = "gowthamboothal22@gmail.com";
const PHONE = "+916379148128";

const IMAGE_URLS = {
  profile: "/personal/profile.jpg.jpeg",
  standing: "/personal/IMG-20250824-WA0072.jpg.jpg",
  sunset: "https://i.postimg.cc/BQ65LCzq/sunset-jpg.jpg",
  wipro: "/personal/wipro.png.png",
  unacademy: "/personal/unacademy.png.webp",
  urbanGear: "https://i.postimg.cc/mkcj4Zzk/UG-colored-logo-png.png",
   
  booking: [
  "/projects/booking1.jpg.jpg",
  "/projects/booking2.jpg.jpg",
  "/projects/booking3.jpg.jpg",
  "/projects/booking4.jpg.jpg",
  "/projects/booking5.jpg.jpg",
  ],
  neithal: [
    "/projects/neithal1.png.png",
    "/projects/neithal2.png.png",
    "/projects/neithal3.png.png",
    "/projects/neithal4.png.png",
    "/projects/neithal5.png.png",
  ],
  instagrocery: [
    "/projects/insta1.png.png",
    "/projects/insta2.png.png",
    "/projects/insta3.png.png",
  ],
  urban: [
    "/projects/urban1.png.png",
    "/projects/urban2.png.png",
    "/projects/urban3.png.png",
  ],
  graphicDesign: [
    "https://i.postimg.cc/W1HPcjDM/1-1.png",
    "https://i.postimg.cc/ht5qRgJJ/2-1.png",
    "https://i.postimg.cc/fRrhQZ3v/2-2.png",
    "https://i.postimg.cc/13jZ1PgJ/3-1.png",
    "https://i.postimg.cc/d1MPDBjL/4-1.png",
    "https://i.postimg.cc/kgpdP9Vw/4thwall-2-1.png",
    "https://i.postimg.cc/y8bzCBJQ/4thwall-3-1.png",
    "https://i.postimg.cc/nz8bMkGM/Annasie-01-1.png",
    "https://i.postimg.cc/SsW09MgP/Annasie-02-1.png",
    "https://i.postimg.cc/MHxCmpLd/Annasie-03-1.png",
    "https://i.postimg.cc/wvhKNmwV/Annasie-1-1.png",
    "https://i.postimg.cc/BbsrBnzm/Annasie-2-1.png",
    "https://i.postimg.cc/j2Kp4S1g/Annasie-3-1.png",
    "https://i.postimg.cc/8cD2mzYx/Children-s-Day-1.png",
    "https://i.postimg.cc/ryNXF50m/Next-Level-1.png",
    "https://i.postimg.cc/3rF5J24x/RC-1-1.png",
    "https://i.postimg.cc/bY9cN1Dd/RC-Poster-2-1.png",
    "https://i.postimg.cc/jdqVWCPD/RC-Poster-3-1.png",
    "https://i.postimg.cc/htjqYhGz/Mockup-1.png",
    "https://i.postimg.cc/cLHNz6JJ/Mockup-2.png",
    "https://i.postimg.cc/YC9wPjS4/Mockup-3.png",
    "https://i.postimg.cc/rwmLHzpm/Mockup-4.png",
  ],
  /* ─── PRODUCT DESIGN / URBAN GEAR images ─── */
  products: [
    { label: "Insulated Mug", img: "https://i.postimg.cc/X7Q2tJRf/profile-jpg.jpg", realImg: "Mug_package.png", thumb: "https://i.postimg.cc/htjqYhGz/Mockup-1.png" },
  ],
};

/* ─── HOW TO USE YOUR LOCAL PRODUCT IMAGES ──────────────────────
   1. Copy all uploaded product images into  src/assets/
   2. Then replace the fallback URLs below with:
        import mugImg from "./assets/Mug_package.png"; etc.
      or use dynamic import: new URL("./assets/Mug_package.png", import.meta.url).href
   For now they fall back gracefully to placeholder cards.
   ──────────────────────────────────────────────────────────── */


/* Projects */
const PROJECTS = [
  {
    id: "01", title: "Booking.com", type: "Payment Flow Optimization",
    desc: "Optimized travel booking screens to improve cost visibility, CTA clarity, and checkout confidence. ",
    tags: ["Web UX", "Conversion UX", "Task Walkthrough"],
    accent: "#0071c2", accentRgb: "0,113,194",
    images: IMAGE_URLS.booking,
    figma: "https://www.figma.com/proto/cWyEeTr2NMsnmVWUXHNWC2/Projects?node-id=482-4342",
    problem: "Users abandoned checkout due to poor pricing visibility and unclear CTA hierarchy.",
    solution: "Persistent price summary panel + stronger visual hierarchy throughout payment journey.",
    impact: "Design outcome: clearer pricing and payment hierarchy; production impact not verified.",
  },
  {
    id: "02", title: "DOODH", type: "Milk Subscription App",
    desc: "End-to-end UX for a daily milk delivery platform — onboarding, subscription plans, schedule management, pause/resume, and transparent billing.",
    tags: ["Mobile App", "Design System", "Subscription UX"],
    accent: "#2f7d32", accentRgb: "47,125,50",
    images: [
      "https://i.postimg.cc/RhQtVxxV/img-1.png",
      "https://i.postimg.cc/7hy7kYdb/img-2.png",
      "https://i.postimg.cc/Gt1YChVd/img-3.png",
      "https://i.postimg.cc/WzPrvbCb/img-4.png",
      "https://i.postimg.cc/nrt7JcgH/img-5.png",
      "https://i.postimg.cc/PxDZ986R/img-6.png",
    ],
    figma: "#",
    problem: "Managing milk delivery schedules, pausing during holidays, and tracking payments was complicated in existing apps.",
    solution: "Designed clean onboarding, flexible subscription tiers, DhoodCoins rewards, and a one-tap pause/resume flow.",
    impact: "Subscription experience design spanning onboarding and delivery management.",
  },
  {
    id: "03", title: "Neithal", type: "Seafood Delivery App",
    desc: "Tamil-inspired seafood delivery app focused on freshness trust, live order tracking, and post-order support.",
    tags: ["Mobile App", "Service UX", "Design System"],
    accent: "#ff8a00", accentRgb: "255,138,0",
    images: IMAGE_URLS.neithal,
    figma: "https://www.figma.com/design/cWyEeTr2NMsnmVWUXHNWC2/Projects?node-id=656-628",
    problem: "Users couldn't trust seafood freshness or delivery reliability when ordering online.",
    solution: "Built freshness indicators, delivery slot management, driver comms, and trust-building UI patterns.",
    impact: "End-to-end seafood ordering design.",
  },
  {
    id: "04", title: "InstaGrocery", type: "Social Commerce Grocery App",
    desc: "Feed-style grocery discovery that collapses complex category hierarchies into intuitive social-media-like browsing.",
    tags: ["Social Commerce", "Mobile UX", "Product Discovery"],
    accent: "#ff304f", accentRgb: "255,48,79",
    images: IMAGE_URLS.instagrocery,
    figma: "https://www.figma.com/design/cWyEeTr2NMsnmVWUXHNWC2/Projects?node-id=489-8191",
    problem: "Deep 4-level category tree made grocery discovery slow and cognitively heavy.",
    solution: "Simplified to 2-level navigation + social feed-based product discovery.",
    impact: "Design outcome: simplified discovery navigation.",
  },
  {
    id: "05", title: "Urban Company", type: "Checkout Redesign",
    desc: "Service checkout redesign that collapsed a multi-step flow into a single, confidence-building screen.",
    tags: ["Heuristic Evaluation", "Checkout UX", "Usability Testing"],
    accent: "#7c5cff", accentRgb: "124,92,255",
    images: IMAGE_URLS.urban,
    figma: "https://www.figma.com/design/cWyEeTr2NMsnmVWUXHNWC2/Projects?node-id=124-312",
    problem: "Multi-step checkout caused cognitive overload and high drop-off.",
    solution: "Merged shipping + payment into a unified checkout screen with clearer hierarchy.",
    impact: "Design outcome: streamlined checkout.",
  },
  {"id":"06","title":"Urban Gear Command Centre","type":"B2B SaaS · Internal platform","desc":"Dealer CRM and operations platform connecting quotations, orders, invoicing, payments, shipments and campaign management.","tags":["Enterprise UX","CRM","Role-based access"],"accent":"#c6a15b","accentRgb":"198,161,91","images":[],"figma":"#","problem":"Disconnected dealer and operational workflows make it difficult to track work across teams.","solution":"Designed connected workflows, dashboards, role-based permissions and WhatsApp campaign management.","impact":"A unified internal platform with AI-assisted development; no measured outcome claimed.","preview":["Dealer CRM","Quotations & orders","Payments & shipments","Campaign management"]},
  {"id":"07","title":"UG NOVA","type":"AI product concept · In development","desc":"AI-assisted product discovery and catalogue platform for corporate gifting, with filters, voice search and custom PDF catalogues.","tags":["AI UX","Product discovery","B2B catalogue"],"accent":"#a78bfa","accentRgb":"167,139,250","images":[],"figma":"#","problem":"Finding relevant products across prices, stock, colors and categories requires manual catalogue work.","solution":"Designed advanced filtering, voice-assisted discovery, catalogue generation and OTP at download.","impact":"Concept and development work focused on simplifying product discovery.","preview":["Product filters","Voice-assisted search","Custom PDF catalogues","OTP at download"]},
  {"id":"08","title":"NEET PG & INI-CET","type":"EdTech · Independent project","desc":"Mock examination platform for timed competitive-exam practice and answer review.","tags":["EdTech","Exam UX","Web application"],"accent":"#38bdf8","accentRgb":"56,189,248","images":[],"figma":"#","problem":"Exam preparation requires clear navigation, time awareness and efficient question review.","solution":"Designed timed mock exams, section navigation, question review, submission and answer explanations.","impact":"Independent application project covering the exam-taking journey.","preview":["Timed mock exams","Section navigation","Question review","Answer explanations"]},
  {"id":"09","title":"CrackersHub","type":"E-commerce web project","desc":"Festive product browsing and catalogue experience with category navigation and enquiry-oriented workflows.","tags":["E-commerce","Catalogue UX","Responsive design"],"accent":"#fb923c","accentRgb":"251,146,60","images":[],"figma":"#","problem":"Customers need a simple way to explore festive products and make enquiries.","solution":"Designed product browsing, category navigation and enquiry-focused interactions.","impact":"Web project focused on accessible catalogue discovery.","preview":["Product browsing","Category navigation","Catalogue experience","Customer enquiries"]},
  {"id":"10","title":"Voice AI & Automation","type":"AI interaction · Explorations","desc":"Exploration of conversational interfaces, voice-controlled product discovery and business communication automation.","tags":["Conversational UX","Voice AI","Automation"],"accent":"#2dd4bf","accentRgb":"45,212,191","images":[],"figma":"#","problem":"Repeated product searches and communication tasks can require unnecessary manual effort.","solution":"Explored voice-driven discovery and WhatsApp campaign automation workflows.","impact":"Exploratory work; no production performance claims.","preview":["Conversational interfaces","Voice navigation","Campaign workflows","Business automation"]},
];

const SKILLS = [
  { cat: "Research", items: ["User Interviews", "Journey Mapping", "Persona Creation", "Card Sorting", "Usability Testing", "Heuristic Evaluation"] },
  { cat: "Design", items: ["Wireframing", "Prototyping", "Design Systems", "Interaction Design", "Accessibility (WCAG)", "Responsive Design"] },
  { cat: "Tools", items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Canva", "Miro", "Hotjar"] },
  { cat: "Development", items: ["HTML / CSS", "Vite", "Supabase", "Git / GitHub", "REST APIs", "Authentication", "Webhooks"] },
  { cat: "AI", items: ["ChatGPT", "Claude", "Gemini", "Midjourney", "Adobe Firefly", "Cursor", "Lovable"] },
];


const order=["06","07","08","01","09","02","03","04","05","10"];
const slugs={"06":"urban-gear-command-centre","07":"ug-nova","08":"neet-mock-tests","01":"booking","09":"crackershub","02":"doodh","03":"neithal","04":"instagrocery","05":"urban-company","10":"voice-ai"};
const categories={"06":["Enterprise SaaS","Web Apps"],"07":["AI & Automation","Enterprise SaaS"],"08":["EdTech","Web Apps"],"09":["E-commerce","Web Apps"],"01":["UX Case Studies"],"02":["Mobile Apps"],"03":["Mobile Apps","E-commerce"],"04":["Mobile Apps","UX Case Studies"],"05":["UX Case Studies"],"10":["AI & Automation"]};
const projects=order.map(id=>({...PROJECTS.find(p=>p.id===id),slug:slugs[id],categories:categories[id]}));
const experience=[
["Urban Gear Gifts LLP","Product / UI/UX Designer","Jul 2026 – Present",IMAGE_URLS.urbanGear,"Enterprise product design, dealer CRM, UG NOVA, WhatsApp workflows, responsive interfaces and AI-assisted implementation."],
["Unacademy","UI/UX Designer","Jan 2026 – Jun 2026",IMAGE_URLS.unacademy,"Gamified learning, onboarding, quizzes, AI-assisted interfaces and interactive Figma prototypes."],
["Wipro Technologies","UX / Design Operations Specialist","Jan 2024 – Dec 2025",IMAGE_URLS.wipro,"Enterprise workflow improvements and stakeholder-led UX recommendations. 30% reduction in training-related support queries (resume-reported)."]];
const lab=[["◉","Voice AI Interfaces","Conversational product discovery","Exploration"],["↗","WhatsApp Automation","Campaigns and CRM workflows","Professional work"],["▣","AI Product Discovery","Search and catalogue generation","In development"],["⌘","CRM Automation","Dealer and operations workflows","Professional work"],["⌗","API Integrations","Supabase, REST APIs, webhooks","Professional work"],["✦","AI-Assisted Development","Design to functional prototypes","Professional work"]];
const process=[["Discover","Understand users, business needs and workflows."],["Define","Identify problems and map requirements."],["Ideate","Explore and prioritize solutions."],["Design","Create UI and scalable systems."],["Prototype","Validate interactive user flows."],["Test & Iterate","Review usability and accessibility."],["Build & Deliver","Collaborate on practical implementation."]];
const filters=["All","Enterprise SaaS","Web Apps","Mobile Apps","EdTech","E-commerce","AI & Automation","UX Case Studies"];
function Picture({src,alt,...props}){const [bad,setBad]=useState(false);return bad?<div className="image-error">Image unavailable</div>:<img {...props} src={src} alt={alt} onError={()=>setBad(true)}/>;}
function Heading({tag,title,desc}){return <header className="section-head"><span className="eyebrow">{tag}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</header>}
function ProjectVisual({p}){return p.images.length?<Picture key={p.images[0]} src={p.images[0]} alt={p.title+" design preview"} loading="lazy" decoding="async"/>:<div className="feature-visual"><span className="micro">FEATURE OVERVIEW · NOT A SCREENSHOT</span><div className="feature-grid">{(p.preview||p.tags).map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}</div></div>}
function Card({p,featured=false}){return <a className={"project-card "+(featured?"featured-card":"")} href={"/work/"+p.slug} style={{"--project":p.accent}}><div className="project-copy"><span className="micro">{p.categories[0]}</span><h3>{p.title}</h3><p>{p.type}</p></div><div className="project-visual"><ProjectVisual p={p}/></div><span className="card-arrow" aria-hidden="true">↗</span></a>}
function GalaxyEffects(){
 const canvas=useRef(null), cursor=useRef(null), trail=useRef(null);
 useEffect(()=>{
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"), fine=matchMedia("(hover: hover) and (pointer: fine)");
  const el=canvas.current,ctx=el?.getContext("2d"); if(!ctx)return;
  let w=0,h=0,dpr=1,stars=[],raf=0,last=0,visible=!document.hidden,active=false,hover=false,pressed=false;
  let px=0,py=0,cx=0,cy=0,tx=0,ty=0,parX=0,parY=0;
  let seed=1927; const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);seed=1927;stars=Array.from({length:w<700?85:210},(_,i)=>{const band=i%3!==0;const x=rand();return {x:x*w,y:band?(0.8-x*0.58+(rand()+rand()+rand()-1.5)*0.27)*h:rand()*h,r:rand()<.055?1.55:.25+rand()*.9,a:.22+rand()*.66,phase:rand()*Math.PI*2,depth:.3+rand()*.7,tint:i%7===0?"244,187,142":i%4===0?"162,153,255":"225,230,255"}});draw(0)}
  function draw(t){ctx.clearRect(0,0,w,h);for(const s of stars){const x=s.x+parX*s.depth,y=s.y+parY*s.depth;const a=s.a*(.78+.22*Math.sin(t*.0008+s.phase));ctx.beginPath();ctx.fillStyle="rgba("+s.tint+","+a+")";ctx.arc(x,y,s.r,0,Math.PI*2);ctx.fill();if(s.r>1.4){ctx.strokeStyle="rgba("+s.tint+","+a*.32+")";ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+4,y);ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke()}}}
  function tick(t){raf=0;if(!visible||reduced.matches)return;if(t-last>=32){last=t;parX+=((active?(px-w/2)*.025:0)-parX)*.07;parY+=((active?(py-h/2)*.025:0)-parY)*.07;draw(t)}if(active&&fine.matches){cx+=(px-cx)*.36;cy+=(py-cy)*.36;tx+=(px-tx)*.13;ty+=(py-ty)*.13;cursor.current.style.transform="translate3d("+cx+"px,"+cy+"px,0)";trail.current.style.transform="translate3d("+tx+"px,"+ty+"px,0)";cursor.current.dataset.active=trail.current.dataset.active="true";cursor.current.dataset.hover=String(hover);cursor.current.dataset.pressed=String(pressed);trail.current.dataset.hover=String(hover)}else{cursor.current.dataset.active=trail.current.dataset.active="false"}raf=requestAnimationFrame(tick)}
  function sync(){if(raf)cancelAnimationFrame(raf);raf=0;if(visible&&!reduced.matches)raf=requestAnimationFrame(tick);else{cursor.current.dataset.active=trail.current.dataset.active="false";draw(0)}}
  function move(e){if(e.pointerType==="touch"||!fine.matches||reduced.matches)return;px=e.clientX;py=e.clientY;if(!active){cx=tx=px;cy=ty=py}active=true;hover=!!e.target.closest?.("a,button,summary,input,textarea,[role=button]")}
  function leave(){active=false;pressed=false;cursor.current.dataset.active=trail.current.dataset.active="false"}
  function down(){pressed=true}function up(){pressed=false}function visibility(){visible=!document.hidden;sync()}
  resize();sync();window.addEventListener("resize",resize);window.addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",leave);window.addEventListener("blur",leave);window.addEventListener("pointerdown",down,{passive:true});window.addEventListener("pointerup",up,{passive:true});window.addEventListener("pointercancel",up);document.addEventListener("visibilitychange",visibility);reduced.addEventListener("change",sync);fine.addEventListener("change",leave);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",leave);window.removeEventListener("blur",leave);window.removeEventListener("pointerdown",down);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",up);document.removeEventListener("visibilitychange",visibility);reduced.removeEventListener("change",sync);fine.removeEventListener("change",leave)}
 },[]);
 return <><div className="galaxy-nebula" aria-hidden="true"/><canvas className="galaxy-stars" ref={canvas} aria-hidden="true"/><div className="galaxy-cursor" ref={cursor} aria-hidden="true"><i/></div><div className="galaxy-trail" ref={trail} aria-hidden="true"><i/></div></>
}

function App(){
const [path,setPath]=useState(location.pathname),[filter,setFilter]=useState("All"),[query,setQuery]=useState(""),[theme,setTheme]=useState(()=>localStorage.getItem("portfolio-theme")||"dark"),[palette,setPalette]=useState(false),[search,setSearch]=useState(""),[mobile,setMobile]=useState(false),[step,setStep]=useState(0),[gallery,setGallery]=useState("All"),[lightbox,setLightbox]=useState(null),[zoom,setZoom]=useState(false);
const dialog=useRef(null);
useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("portfolio-theme",theme)},[theme]);
useEffect(()=>{const pop=()=>{setPath(location.pathname);setMobile(false)};window.addEventListener("popstate",pop);const click=e=>{const a=e.target.closest("a[href]");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute("download"))return;const url=new URL(a.href);if(url.origin!==location.origin||url.pathname.endsWith(".pdf"))return;e.preventDefault();history.pushState(null,"",url.pathname+url.hash);setPath(url.pathname);setMobile(false);setPalette(false);requestAnimationFrame(()=>{if(url.hash)document.getElementById(url.hash.slice(1))?.scrollIntoView();else window.scrollTo(0,0)})};document.addEventListener("click",click);return()=>{window.removeEventListener("popstate",pop);document.removeEventListener("click",click)}},[]);
useEffect(()=>{const key=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setPalette(v=>!v)}if(e.key==="Escape"){setPalette(false);setLightbox(null);setZoom(false)}if(lightbox&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))setLightbox(v=>({...v,index:(v.index+(e.key==="ArrowRight"?1:v.images.length-1))%v.images.length}))};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[lightbox]);
useEffect(()=>{if(palette||lightbox)dialog.current?.focus()},[palette,lightbox]);
const selected=projects.find(p=>path==="/work/"+p.slug);const all=path==="/work";const resume=path==="/resume";
useEffect(()=>{document.title=selected?selected.title+" | Gowtham B":"Gowtham B | Product Designer & UI/UX Designer"},[selected]);
const toggle=()=>setTheme(v=>v==="dark"?"light":"dark");
const nav=[["Home","/"],["Work","/#work"],["Experience","/#experience"],["AI Lab","/#lab"],["About","/#about"],["Contact","/#contact"]];
const art=IMAGE_URLS.graphicDesign.map((src,i)=>({src,cat:i>=18?"Mockups":i>=7&&i<=12?"Brand artwork":"Posters"}));
const shownArt=art.filter(a=>gallery==="All"||a.cat===gallery);
const open=(images,index)=>{setZoom(false);setLightbox({images,index})};
const viewResume=<a className="button secondary" href={RESUME_URL} target="_blank" rel="noreferrer">View Resume ↗</a>;
return <><GalaxyEffects/><a className="skip" href="#main">Skip to content</a><nav className="nav"><a className="brand" href="/"><span className="brand-icon">G</span> GOWTHAM B</a><div className={"nav-links "+(mobile?"open":"")}>{nav.map(([label,url])=><a key={label} href={url}>{label}</a>)}</div><div className="nav-actions"><button aria-label="Search portfolio" onClick={()=>setPalette(true)} className="icon-button">⌘K</button><button aria-label="Toggle theme" onClick={toggle} className="icon-button">{theme==="dark"?"☼":"☾"}</button><a className="button small" href="/resume">Resume</a><button className="menu icon-button" aria-label="Toggle menu" aria-expanded={mobile} onClick={()=>setMobile(v=>!v)}>☰</button></div></nav>
<main id="main" className="shell">
{selected?<><section className="detail-hero panel"><a href="/work" className="back">← All projects</a><div className="detail-grid"><div><span className="eyebrow">{selected.categories[0]}</span><h1>{selected.title}</h1><div className="chips">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><p>{selected.desc}</p><div className="actions">{selected.figma!=="#"&&<a className="button" href={selected.figma} target="_blank" rel="noreferrer">View prototype ↗</a>}<a className="button secondary" href={"/work/"+projects[(projects.indexOf(selected)+1)%projects.length].slug}>Next project →</a></div></div><div className="detail-visual"><ProjectVisual p={selected}/></div></div><div className="detail-nav">{["Overview","Problem","Solution","Interfaces","Outcome"].map(x=><a key={x} href={"#"+x.toLowerCase()}>{x}</a>)}</div></section><div className="case-body">{[["Overview",selected.desc],["Problem",selected.problem],["Solution",selected.solution],["Outcome",selected.impact]].map(([title,body])=><section id={title.toLowerCase()} className="panel case-section" key={title}><Heading tag="CASE STUDY" title={title}/><p>{body}</p></section>)}<section id="interfaces" className="panel case-section"><Heading tag="DESIGN EVIDENCE" title="Interfaces"/>{selected.images.length?<div className="screens">{selected.images.map((src,i)=><button key={src} onClick={()=>open(selected.images,i)}><Picture src={src} alt={selected.title+" screen "+(i+1)} loading="lazy"/></button>)}</div>:<p>Actual project screenshots are not yet included. The feature overview above describes the project scope.</p>}</section></div></>:resume?<section className="panel section"><Heading tag="RESUME" title="Gowtham B"/><div className="actions">{viewResume}<a className="button" href={RESUME_URL} download>Download Resume ↓</a></div><iframe className="resume-frame" title="Gowtham B resume" src={RESUME_URL}/></section>:<>
{!all&&<><section className="hero panel"><div className="hero-copy"><span className="eyebrow availability"><i/> Open to Product & UI/UX Design Opportunities</span><h1>I design products that make complex experiences <em>feel simple.</em></h1><p>Product Designer with nearly 3 years of experience across enterprise workflows, EdTech and B2B platforms. I combine UX research, scalable design systems and AI-assisted development.</p><p className="current">Currently designing at <strong>Urban Gear Gifts LLP</strong>.</p><div className="actions"><a className="button" href="#work">Explore My Work →</a>{viewResume}</div></div><div className="portrait"><div className="orb one"/><div className="orb two"/><Picture src={IMAGE_URLS.profile} alt="Gowtham B, Product Designer" fetchPriority="high"/><div className="portrait-label"><strong>Gowtham B</strong><span>Product Designer · UI/UX Designer</span></div></div><div className="stats">{[["~3 Years","Experience"],["10","Selected projects"],["Enterprise &","Consumer products"],["AI-Assisted","Development"],["30%","Training query reduction*"]].map(([a,b])=><div key={b}><strong>{a}</strong><small>{b}</small></div>)}</div><small className="metric-note">*Resume-reported Wipro outcome.</small></section>
<section id="work" className="section"><div className="heading-row"><Heading tag="FEATURED WORK" title="Selected Projects" desc="Enterprise, product and UX projects that solve meaningful problems."/><a className="button secondary" href="/work">View all projects ↗</a></div><div className="bento">{projects.slice(0,5).map(p=><Card key={p.id} p={p} featured/>)}</div></section></>}
<section id={all?"work":"all-projects"} className="section"><Heading tag="ALL PROJECTS" title="Complete Project Portfolio" desc="Explore product design, UX case studies and AI-driven experiences."/><div className="filter-row">{filters.map(f=><button key={f} className={filter===f?"active":""} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}<input aria-label="Search projects" placeholder="Search projects…" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="project-grid">{projects.filter(p=>(filter==="All"||p.categories.includes(filter))&&(p.title+" "+p.desc).toLowerCase().includes(query.toLowerCase())).map(p=><Card key={p.id} p={p}/>)}</div>{!projects.some(p=>(filter==="All"||p.categories.includes(filter))&&(p.title+" "+p.desc).toLowerCase().includes(query.toLowerCase()))&&<p>No matching projects.</p>}</section>
{!all&&<><section id="experience" className="section"><Heading tag="EXPERIENCE" title="Professional Journey" desc="My experience across enterprise, EdTech and design operations."/><div className="timeline">{experience.map(([co,role,date,logo,desc],i)=><details className="panel job" key={co} open={i===0}><summary><Picture src={logo} alt={co+" logo"} loading="lazy"/><div><h3>{co}</h3><p>{role}</p></div><span>{date}</span></summary><p>{desc}</p></details>)}</div></section>
<section id="lab" className="section"><Heading tag="AI & DEVELOPMENT LAB" title="Beyond Design — Building with AI" desc="Exploring how design, AI and development create practical products."/><div className="tile-grid">{lab.map(([icon,title,desc,status],i)=><article className="panel tile" key={title}><span className={"tile-icon color"+i}>{icon}</span><h3>{title}</h3><p>{desc}</p><span className="micro">{status}</span></article>)}</div><div className="panel architecture"><span className="micro">CONCEPTUAL SYSTEM FLOW</span><div>{["User interface","API integration","Data & authentication","AI / automation"].map((x,i)=><React.Fragment key={x}>{i>0&&<span>→</span>}<b>{x}</b></React.Fragment>)}</div></div></section>
<section id="skills" className="section"><Heading tag="SKILLS & CAPABILITIES" title="My Design & Product Toolkit" desc="A blend of product, design, research, development and AI tools."/><div className="tile-grid">{[...SKILLS,{cat:"Business & Automation",items:["CRM workflows","WhatsApp Business API","Campaign management","Product catalogues"]}].map(({cat,items},i)=><article className="panel tile" key={cat}><span className={"tile-icon color"+i}>{["◇","◎","✦","⌘","✧","↗"][i]}</span><h3>{cat}</h3><div className="chips">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></section>
<section id="process" className="section"><Heading tag="DESIGN PROCESS" title="From Problem to Product" desc="My end-to-end approach to practical, scalable solutions."/><div className="process-grid">{process.map(([name,desc],i)=><button key={name} className={"panel process-card "+(step===i?"selected":"")} onClick={()=>setStep(i)} aria-pressed={step===i}><span className="tile-icon">0{i+1}</span><h3>{name}</h3><p>{desc}</p></button>)}</div><div className="panel process-detail"><button className="icon-button" aria-label="Previous step" onClick={()=>setStep(v=>(v+6)%7)}>←</button><div><strong>{process[step][0]}</strong><p>{process[step][1]}</p></div><button className="icon-button" aria-label="Next step" onClick={()=>setStep(v=>(v+1)%7)}>→</button></div></section>
<section id="creative" className="section"><Heading tag="CREATIVE WORK" title="Graphic Design & Visuals" desc="A collection of existing commercial and brand design artwork."/><div className="filter-row">{["All","Posters","Brand artwork","Mockups"].map(x=><button className={gallery===x?"active":""} key={x} onClick={()=>setGallery(x)} aria-pressed={gallery===x}>{x}</button>)}</div><div className="gallery">{shownArt.map((a,i)=><button key={a.src} onClick={()=>open(shownArt.map(x=>x.src),i)} aria-label={"Open artwork "+(i+1)}><Picture src={a.src} alt={"Portfolio artwork "+(i+1)} loading="lazy" decoding="async"/></button>)}</div></section>
<section id="about" className="section"><div className="panel about"><div><Heading tag="ABOUT ME" title="A designer who thinks beyond the screen."/><p>I am Gowtham B, a Product Designer and UI/UX Designer based in Bengaluru, with nearly three years of experience across enterprise workflows, EdTech and B2B platforms.</p><p>My journey spans Wipro Technologies, Unacademy and Urban Gear Gifts LLP. I focus on simplifying complex workflows through research, interaction design, scalable systems and AI-assisted development.</p><div className="chips"><span>Bengaluru, India</span><span>Product Designer</span><span>Design × AI × Development</span></div></div><Picture src={IMAGE_URLS.standing} alt="Gowtham B" loading="lazy"/></div></section>
<section id="education" className="section"><Heading tag="EDUCATION" title="My Academic Background" desc="A foundation in design and a strong analytical mindset."/><div className="education-grid">{[["◇","Master in UI/UX Design","Zero Schools","2025"],["♧","B.Sc. Chemistry","Periyar University","2023"]].map(([icon,title,school,year])=><article className="panel tile" key={title}><span className="tile-icon">{icon}</span><h3>{title}</h3><p>{school}</p><span className="micro">{year}</span></article>)}</div></section></>}
</>}
{!selected&&!all&&!resume&&<section id="contact" className="section contact panel"><div><Heading tag="GET IN TOUCH" title="Let’s design something meaningful." desc="Open to Product Designer, UI/UX Designer and Interaction Designer roles in Bengaluru, Chennai and remote teams."/><div className="actions"><a className="button" href={"mailto:"+EMAIL}>Send an Email →</a><a className="button secondary" href={LINKEDIN_URL} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>{viewResume}<a className="button secondary" href={RESUME_URL} download>Download Resume ↓</a></div><p className="contact-details"><a href={"mailto:"+EMAIL}>{EMAIL}</a> · <a href={"tel:"+PHONE}>{PHONE}</a></p></div><div className="mail-art" aria-hidden="true">✉</div></section>}
</main><footer className="footer"><span>© 2026 Gowtham B · Design beyond interfaces</span><a href="/">Back to home ↑</a><a href="https://github.com/GocraftsStudio" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
{palette&&<div className="overlay" onClick={()=>setPalette(false)}><div className="modal palette" role="dialog" aria-modal="true" aria-label="Portfolio search" tabIndex={-1} ref={dialog} onClick={e=>e.stopPropagation()}><input autoFocus placeholder="Search or jump to…" value={search} onChange={e=>setSearch(e.target.value)}/><button className="icon-button close" onClick={()=>setPalette(false)} aria-label="Close search">×</button>{[...nav,...projects.map(p=>[p.title,"/work/"+p.slug]),["View Resume","/resume"]].filter(([x])=>x.toLowerCase().includes(search.toLowerCase())).map(([x,url])=><a key={url} href={url}>{x}<span>↗</span></a>)}<button onClick={()=>{toggle();setPalette(false)}}>Toggle theme ☼</button></div></div>}
{lightbox&&<div className="overlay" onClick={()=>setLightbox(null)}><div className="modal lightbox" ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Artwork preview" onClick={e=>e.stopPropagation()}><button className="icon-button close" aria-label="Close preview" onClick={()=>setLightbox(null)}>×</button><div className={"light-image "+(zoom?"zoom":"")}><Picture key={lightbox.images[lightbox.index]} src={lightbox.images[lightbox.index]} alt="Selected portfolio artwork"/></div><div className="actions"><button className="button secondary" onClick={()=>setLightbox(v=>({...v,index:(v.index+v.images.length-1)%v.images.length}))}>←</button><span>{lightbox.index+1} / {lightbox.images.length}</span><button className="button secondary" onClick={()=>setZoom(v=>!v)}>{zoom?"Zoom out":"Zoom in"}</button><button className="button secondary" onClick={()=>setLightbox(v=>({...v,index:(v.index+1)%v.images.length}))}>→</button></div></div></div>}
</>}
export default App;
