// src/App.jsx
import { useState, useEffect, useRef, useCallback } from 'react'
import { useLang }   from './hooks/useLang'
import { useReveal } from './hooks/useReveal'
import { useSound }  from './hooks/useSound'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Metrics     from './components/Metrics'
import Services    from './components/Services'
import Projects    from './components/Projects'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import HireWizard  from './components/HireWizard'
import Chatbot     from './components/Chatbot'
import Terminal    from './components/Terminal'
import Settings    from './components/Settings'

/* ── LOADER ── */
function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [out, setOut] = useState(false)
  useEffect(() => {
    let v=0
    const t = setInterval(()=>{
      v += Math.random()*14
      if(v>=100){ v=100; clearInterval(t); setTimeout(()=>{ setOut(true); setTimeout(onDone,600) },300) }
      setPct(Math.floor(v))
    },46)
    return ()=>clearInterval(t)
  },[onDone])
  return (
    <div style={{position:'fixed',inset:0,zIndex:9990,background:'var(--bg3)',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',transition:'opacity .6s,visibility .6s',opacity:out?0:1,visibility:out?'hidden':'visible',pointerEvents:out?'none':'all'}}>
      <div style={{fontFamily:'"Plus Jakarta Sans"',fontSize:'clamp(52px,10vw,88px)',fontWeight:900,letterSpacing:-4,marginBottom:24}}>
        M<span className="grad-text">.</span>A
      </div>
      <div style={{width:'min(240px,72vw)',height:2,background:'rgba(255,255,255,.06)',borderRadius:2,overflow:'hidden',marginBottom:10}}>
        <div style={{height:'100%',width:pct+'%',background:'linear-gradient(90deg,var(--ac),var(--pink))',transition:'width .05s linear'}}/>
      </div>
      <div style={{fontFamily:'"DM Mono"',fontSize:11,color:'var(--mu2)',letterSpacing:3}}>{String(pct).padStart(2,'0')}%</div>
    </div>
  )
}

/* ── EXIT POPUP ── */
function ExitPopup({ lang }) {
  const [show, setShow] = useState(false)
  useEffect(()=>{
    // 25 seconds timer
    const timer = setTimeout(()=>{
      if(!sessionStorage.getItem('ep')){ setShow(true); sessionStorage.setItem('ep','1') }
    }, 25000)
    // mouse leave
    const fn = e => { if(e.clientY<=0&&!sessionStorage.getItem('ep_m')){ sessionStorage.setItem('ep_m','1'); setShow(true) } }
    document.addEventListener('mouseleave',fn)
    return ()=>{ clearTimeout(timer); document.removeEventListener('mouseleave',fn) }
  },[])
  if(!show) return null
  return (
    <div id="exit-pop" onClick={e=>{if(e.target===e.currentTarget)setShow(false)}}>
      <div className="ep-card">
        <button className="ep-x" onClick={()=>setShow(false)}><i className="bx bx-x"/></button>
        <span className="ep-emoji">👋</span>
        <h2>{lang==='ar'?'قبل ما تمشي...':'Before You Go...'}</h2>
        <p>{lang==='ar'?'لنبني شيئاً رائعاً معاً. متاح الآن ويرد خلال ساعتين!':
          "Let's build something amazing. I'm available now — response under 2 hours!"}</p>
        <div className="ep-btns">
          <a href="https://wa.me/201005121073?text=Hi%20Mohamed!" target="_blank" rel="noreferrer" className="btn-grad" style={{justifyContent:'center'}}>
            <i className="bx bxl-whatsapp"/> {lang==='ar'?'واتساب':'WhatsApp'}
          </a>
          <button className="btn-border" style={{justifyContent:'center'}} onClick={()=>setShow(false)}>
            {lang==='ar'?'ربما لاحقاً':'Maybe later'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── CURSOR ── */
function Cursor() {
  useEffect(()=>{
    const dot=document.getElementById('c-dot')
    const ring=document.getElementById('c-ring')
    if(!dot||!ring) return
    let mx=0,my=0,rx=0,ry=0
    const onMove=e=>{ mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px' }
    document.addEventListener('mousemove',onMove)
    let raf
    const loop=()=>{ raf=requestAnimationFrame(loop);rx+=(mx-rx)*.08;ry+=(my-ry)*.08;ring.style.left=rx+'px';ring.style.top=ry+'px' }
    requestAnimationFrame(loop)
    const on=()=>ring.classList.add('on')
    const off=()=>ring.classList.remove('on')
    document.querySelectorAll('a,button,.ab-tag,.skc,.pc,.srv-card,.cc,.hw-opt,.hw-tl-opt').forEach(el=>{
      el.addEventListener('mouseenter',on)
      el.addEventListener('mouseleave',off)
    })
    return ()=>{ document.removeEventListener('mousemove',onMove);cancelAnimationFrame(raf) }
  })
  return <><div id="c-dot"/><div id="c-ring"/></>
}

/* ── PROGRESS ── */
function Progress() {
  useEffect(()=>{
    const bar=document.getElementById('prog')
    if(!bar) return
    const fn=()=>{ const h=document.documentElement;bar.style.width=(window.scrollY/(h.scrollHeight-h.clientHeight)*100)+'%' }
    window.addEventListener('scroll',fn,{passive:true})
    return ()=>window.removeEventListener('scroll',fn)
  },[])
  return <div id="prog"/>
}

/* ── MAIN APP ── */
export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [wizard, setWizard] = useState(false)
  const { lang, t, toggle } = useLang()
  const snd = useSound()
  useReveal()

  // Magnetic effect on buttons
  useEffect(()=>{
    const els = document.querySelectorAll('.btn-grad,.btn-border')
    const handlers=[]
    els.forEach(btn=>{
      const move=e=>{ const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)` }
      const leave=()=>{ btn.style.transform='' }
      btn.addEventListener('mousemove',move)
      btn.addEventListener('mouseleave',leave)
      handlers.push({btn,move,leave})
    })
    return ()=>handlers.forEach(({btn,move,leave})=>{ btn.removeEventListener('mousemove',move);btn.removeEventListener('mouseleave',leave) })
  })

  const openWizard = useCallback(()=>setWizard(true),[])

  return (
    <>
      {!loaded && <Loader onDone={()=>{ setLoaded(true); document.body.style.overflow='' }}/>}
      {loaded && (
        <>
          <Cursor/>
          <Progress/>
          <Navbar t={t} lang={lang} onToggleLang={toggle} onHireClick={openWizard} snd={snd}/>
          <main>
            <Hero     t={t} lang={lang} onHireClick={openWizard} snd={snd}/>
            <About    t={t} lang={lang}/>
            <Metrics  t={t}/>
            <Services t={t} onHireClick={openWizard} snd={snd}/>
            <Projects t={t}/>
            <Contact  t={t} onHireClick={openWizard} snd={snd}/>
          </main>
          <Footer   t={t} lang={lang}/>
          <HireWizard t={t} isOpen={wizard} onClose={()=>setWizard(false)} snd={snd}/>
          <Chatbot  t={t} snd={snd}/>
          <Terminal t={t} snd={snd} lang={lang}/>
          <Settings lang={lang} snd={snd}/>
          <ExitPopup lang={lang}/>
        </>
      )}
    </>
  )
}

// Track visit on load
if (typeof window !== 'undefined') {
  setTimeout(() => {
    try {
      const ua = navigator.userAgent
      const isMobile = /Mobi|Android|iPhone/i.test(ua)
      const device = isMobile ? 'Mobile' : 'Desktop'
      const browser = ua.match(/(Chrome|Firefox|Safari|Edge|OPR)/)?.[1] || 'Other'
      const visitors = JSON.parse(localStorage.getItem('ma_visitors') || '[]')
      visitors.push({
        id: Date.now(), date: new Date().toISOString(),
        device, browser,
        lang: navigator.language || 'unknown',
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown',
        referrer: (document.referrer || 'Direct').slice(0, 60),
        screen: `${window.screen.width}x${window.screen.height}`,
        isNew: true,
      })
      if (visitors.length > 200) visitors.shift()
      localStorage.setItem('ma_visitors', JSON.stringify(visitors))
    } catch {}
  }, 1000)
}
