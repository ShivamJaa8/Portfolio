import {useEffect,useRef,useState} from "react";
import {P,photo,shots as SHOTS,banners as BANNERS} from "./data.js";
import "./styles.css";

const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FINE=matchMedia("(pointer:fine)").matches;
const mag=FINE&&!RM?{
  onPointerMove:e=>{const q=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`translate(${(e.clientX-q.left-q.width/2)*.22}px,${(e.clientY-q.top-q.height/2)*.35}px)`},
  onPointerLeave:e=>{e.currentTarget.style.transform=""}
}:{};
const tech="Flutter,Dart,React Native,Kotlin,Java,Riverpod,BLoC,GetX,Redux,Firebase,REST APIs,SQLite".split(",");
const links=[["about","About"],["work","Work"],["experience","Experience"],["contact","Contact"]];

function Count({n}){
  const r=useRef(null);
  useEffect(()=>{
    const el=r.current,io=new IntersectionObserver(([x])=>{
      if(!x.isIntersecting)return;io.disconnect();const t0=performance.now();
      const f=t=>{const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};f(t0)});
    io.observe(el);return()=>io.disconnect();
  },[n]);
  return <span ref={r}>0</span>;
}

function Hero(){
  const hs=[["Fresh Hen",1],["SMS: School Management System",0],["DAMS Alpha",0],["Dravya RO User app",0],["Gym app",0],["Janta Sewa",2]].map(([n,i])=>SHOTS[n]?.[i]).filter(Boolean);
  const [k,setK]=useState(0);
  useEffect(()=>{if(RM)return;const t=setInterval(()=>setK(v=>(v+1)%hs.length),2800);return()=>clearInterval(t)},[hs.length]);
  return(<>
    <header className="hero" id="top"><span className="blob bl1"/><span className="blob bl2"/>
      <div className="wrap"><div>
        <div className="pill"><span className="dot"/>Open to freelance and full-time work</div>
        <h1>{["I build mobile apps","people use every","single day."].map((t,l)=><span className="ln" style={{"--l":l}} key={l}><i>{t}</i></span>)}</h1>
        <p className="sub">Senior-level Flutter, React Native and native Android developer from Noida. Nine apps across education, government, home services and SaaS, from first screen to store release.</p>
        <div className="cta-row"><a className="btn pri" {...mag} href="#work">Explore my apps</a><a className="btn" {...mag} href="mailto:shivamchaudhary22224@gmail.com">Email me</a></div>
      </div>
      <div className="stage" id="stage"><div className="ring"/>
        <div className="dev d1"><img className="on" src={SHOTS["Dravya RO Partner app"][2]} alt=""/></div>
        <div className="dev d2"><img className="on" src={SHOTS["Gym app"][0]} alt=""/></div>
        <div className="dev d0">{hs.map((s,i)=><img key={i} className={i===k?"on":""} src={s} alt=""/>)}</div>
        <div className="me"><img src={photo} alt=""/><div><b>Shivam Kumar</b><span>Flutter, React Native, Kotlin</span></div></div>
      </div></div>
    </header>
    <div className="mq"><div>{[...tech,...tech].map((t,i)=><span key={i}>{t}</span>)}</div></div>
  </>);
}

function Panel({p}){
  const im=SHOTS[p.n]||[],[k,setK]=useState(0),[auto,setAuto]=useState(true);
  useEffect(()=>{
    if(RM||!auto||im.length<2)return;
    const t=setInterval(()=>setK(v=>(v+1)%im.length),3200);return()=>clearInterval(t);
  },[auto,im.length]);
  return(
    <div className="panel sw" style={{"--c":p.c}}>
      <div className="pstage"><div className="glow"/>
        <div className="dev">{im.map((s,x)=><img key={x} className={x===k?"on":""} src={s} alt={`${p.n} screen ${x+1}`}/>)}</div>
        <div className="thumbs">{im.map((s,x)=><button key={x} aria-label={`Screen ${x+1}`} className={x===k?"on":""} onClick={()=>{setK(x);setAuto(false)}}><img src={s} alt=""/></button>)}</div>
      </div>
      <div className="pinfo">
        <div className={"st "+(p.s==="dev"?"wip":"")}><i/>{p.st}</div>
        <h3>{p.n}</h3><p>{p.d}</p>
        {p.m&&<p className="role">{p.m}</p>}
        {p.b&&<ul>{p.b.map(x=><li key={x}>{x}</li>)}</ul>}
        {BANNERS[p.n]&&<img className="banner" src={BANNERS[p.n]} alt={p.n+" banner"}/>}
        <div className="chips">{p.tech.map(x=><span className="chip" key={x}>{x}</span>)}</div>
        {p.links.map(l=><a key={l[0]} className="btn pri" {...mag} href={l[1]} target="_blank" rel="noopener noreferrer">{l[0]}</a>)}
      </div>
    </div>);
}

function Work(){
  const [i,setI]=useState(3);
  return(
    <section id="work" style={{paddingTop:20}}><div className="wrap">
      <h2 className="rv">Selected work</h2><p className="lead rv">Pick a project to see its screens, what I built and where it is live.</p>
      <div className="show rv">
        <div className="tabs" role="tablist" aria-label="Projects">
          {P.map((p,x)=><button key={p.n} className="tab" role="tab" aria-selected={x===i} style={{"--c":p.c}} onClick={()=>setI(x)}><i/><span>{p.n.replace("SMS: ","")}<small>{p.t[0]}, {p.st}</small></span></button>)}
        </div>
        <Panel key={i} p={P[i]}/>
      </div>
    </div></section>);
}

export default function App(){
  const [sc,setSc]=useState(false),[act,setAct]=useState("");
  useEffect(()=>{
    const $=s=>document.querySelector(s),pg=$("#prog"),tl=$("#tl"),b1=$(".bl1"),b2=$(".bl2"),gc=$("#gc"),st=$("#stage");
    const onS=()=>{
      const d=document.documentElement,y=scrollY;
      pg.style.width=y/(d.scrollHeight-innerHeight)*100+"%";setSc(y>40);
      if(!RM){b1.style.transform=`translateY(${y*.25}px)`;b2.style.transform=`translateY(${-y*.15}px)`}
      const q=tl.getBoundingClientRect();tl.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.7-q.top)/q.height)));
    };
    const onM=e=>{
      if(FINE&&!RM)gc.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
      const t=e.target.closest?.(".t");
      if(t){const q=t.getBoundingClientRect();t.style.setProperty("--mx",e.clientX-q.left+"px");t.style.setProperty("--my",e.clientY-q.top+"px")}
      if(!RM){const q=st.getBoundingClientRect();if(e.clientY>q.top-80&&e.clientY<q.bottom+80){st.style.setProperty("--px",((e.clientX-q.left)/q.width-.5)*2);st.style.setProperty("--py",((e.clientY-q.top)/q.height-.5)*2)}}
    };
    addEventListener("scroll",onS,{passive:true});document.addEventListener("pointermove",onM);onS();
    const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
    document.querySelectorAll(".rv").forEach(e=>io.observe(e));
    const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)setAct(x.target.id)}),{rootMargin:"-45% 0px -50% 0px"});
    document.querySelectorAll("section[id]").forEach(s=>so.observe(s));
    return()=>{removeEventListener("scroll",onS);document.removeEventListener("pointermove",onM);io.disconnect();so.disconnect()};
  },[]);
  return(<>
    <div className="prog" id="prog"/><div className="glowc" id="gc"/>
    <nav id="nav" className={sc?"sc":""}>
      <a className="logo" href="#top"><img className="av" src={photo} alt=""/>Shivam Kumar</a>
      <ul>{links.map(([h,t])=><li key={h}><a href={"#"+h} className={act===h?"on":""}>{t}</a></li>)}</ul>
      <a className="btn pri" {...mag} href="#contact">Hire me</a>
    </nav>
    <main>
      <Hero/>
      <section id="about"><div className="wrap"><div className="bento">
<div className="t photo rv"><img src={photo} alt="Portrait of Shivam Kumar"/><div className="cap"><b>Shivam Kumar</b><span>Sector 12, Noida, Uttar Pradesh</span></div></div>
<div className="t bio rv" style={{"--i":"1"}}><h2>Hi, I’m Shivam.</h2><p>I started with native Android in Kotlin and Java, shipped React Native apps for a medical education platform, and now build most of my work in Flutter.</p><p>I enjoy products where several user roles live in one system, such as school ERPs, field-service apps and marketplaces. I care about screens that feel fast, clear and easy to use.</p></div>
<div className="t n rv" style={{"--i":"2"}}><b><Count n={9}/></b><small>apps built</small></div>
<div className="t n rv" style={{"--i":"3"}}><b><Count n={7}/></b><small>live in production</small></div>
<div className="t n rv" style={{"--i":"4"}}><b><Count n={3}/></b><small>frameworks</small></div>
<div className="t n rv" style={{"--i":"5"}}><b><Count n={1}/></b><small>government project</small></div>
<div className="t stk rv" style={{"--i":"2"}}><dl>
<div><dt>Flutter and Dart</dt><dd><span className="chip">Riverpod (code generation)</span><span className="chip">BLoC</span><span className="chip">GetX</span><span className="chip">MVC</span><span className="chip">MVVM</span></dd></div>
<div><dt>React Native</dt><dd><span className="chip">Redux</span><span className="chip">Reusable UI</span></dd></div>
<div><dt>Native Android</dt><dd><span className="chip">Kotlin</span><span className="chip">Java</span><span className="chip">XML</span><span className="chip">Retrofit</span></dd></div>
<div><dt>Backend and data</dt><dd><span className="chip">REST APIs</span><span className="chip">Firebase</span><span className="chip">Firestore</span><span className="chip">SQLite</span><span className="chip">MySQL</span></dd></div>
<div><dt>Tools</dt><dd><span className="chip">Git</span><span className="chip">GitHub</span><span className="chip">Android Studio</span><span className="chip">VS Code</span><span className="chip">Gradle</span></dd></div></dl></div>
</div></div></section>
      <Work/>
      <section id="experience" style={{"paddingTop":"20px"}}><div className="wrap"><h2 className="rv">Experience and education</h2><p className="lead"></p>
<div className="tl" id="tl">
<div className="job rv"><h3>Mobile App Developer, Kasper Infotech Pvt. Ltd.</h3><small>Oct 2025 – Present</small><ul><li>Moved the team’s mobile work to Flutter, Dart, Riverpod and GetX.</li><li>Built the School Management System, Dravya RO apps, Janta Sewa, Fresh Hen and the Gym app.</li><li>Published Dravya RO on the Google Play Store.</li></ul></div>
<div className="job rv"><h3>Mobile App Developer, Delhi Academy of Medical Sciences (DAMS)</h3><small>Jul 2025 – Sep 2025 and earlier</small><ul><li>Worked on DAMS Alpha (Kotlin), DAMS Partner and DAMS Nursing (React Native and Redux).</li><li>Built state management, API integration and reusable UI components.</li></ul></div>
<div className="job rv"><h3>Android Developer (Virtual Internship), Google</h3><small>Apr 2025 – Jun 2025</small><ul><li>Kotlin, XML layouts, Android SDK and app architecture.</li></ul></div>
<div className="job rv"><h3>MCA (Online), Galgotias University</h3><small>2025 – 2027. BCA from Galgotias University, 2022 – 2025.</small></div></div></div></section>
      <section id="contact" style={{"paddingTop":"20px"}}><div className="wrap"><div className="cta rv"><h2>Have an app to build?</h2><p>Tell me what you need and which platform you prefer. I will reply with a plan and a realistic timeline.</p>
<div className="cta-row"><a className="btn pri mag" {...mag} href="mailto:shivamchaudhary22224@gmail.com">shivamchaudhary22224@gmail.com</a><a className="btn mag" {...mag} href="tel:+917983954520">+91 79839 54520</a></div><small>Sector 12, Noida, Uttar Pradesh, India</small></div></div></section>
    </main>
    <footer>Shivam Kumar, Sector 12, Noida, Uttar Pradesh, India</footer>
  </>);
}
