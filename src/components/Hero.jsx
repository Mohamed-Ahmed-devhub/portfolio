// src/components/Hero.jsx
import { useEffect, useRef, useState } from 'react'
import PlasmaCanvas    from './PlasmaCanvas'
import ParticleSphere  from './ParticleSphere'
import profileImg      from '../assets/profile.jpg'

const TECHS = [
  { icon:'bxl-html5',name:'HTML5' },{ icon:'bxl-css3',name:'CSS3' },
  { icon:'bxl-javascript',name:'JavaScript' },{ icon:'bxl-react',name:'React' },
  { icon:'bxl-c-plus-plus',name:'C++' },{ icon:'bxl-python',name:'Python' },
  { icon:'bx-git-branch',name:'Git' },{ icon:'bxl-figma',name:'Figma' },
  { icon:'bxl-vs-code',name:'VS Code' },{ icon:'bxl-github',name:'GitHub' },
]

function useTyped(words) {
  const [text, setText] = useState('')
  const s = useRef({ wi:0, ci:0, del:false })
  useEffect(() => {
    let t
    const tick = () => {
      const { wi,ci,del } = s.current
      const w = words[wi]
      if (!del) { setText(w.slice(0,ci+1)); if(ci+1>=w.length){s.current.del=true;t=setTimeout(tick,2000);return}; s.current.ci++ }
      else       { setText(w.slice(0,ci-1)); if(ci-1<=0){s.current.del=false;s.current.wi=(wi+1)%words.length;s.current.ci=0;t=setTimeout(tick,400);return}; s.current.ci-- }
      t = setTimeout(tick, del?45:95)
    }
    t = setTimeout(tick, 1400)
    return () => clearTimeout(t)
  }, [words])
  return text
}

function StatItem({ n, label }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      let cur=0; const step=Math.ceil(n/50)
      const t=setInterval(()=>{ cur+=step; if(cur>=n){setVal(n);clearInterval(t)}else setVal(cur) },28)
      obs.disconnect()
    },{ threshold:.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  },[n])
  return (
    <div ref={ref}>
      <b className="hst-n">{val}<sup style={{color:'var(--ac)',fontSize:'.65em',WebkitTextFillColor:'var(--ac)'}}>+</sup></b>
      <span className="hst-label">{label}</span>
    </div>
  )
}

export default function Hero({ t, lang, onHireClick, snd }) {
  const roleText = useTyped(t.hero.codeRoles)
  const spotRef  = useRef(null)
  const [badges, setBadges] = useState([false,false,false])

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero||!spotRef.current) return
    const fn = e => { spotRef.current.style.setProperty('--mx',e.clientX+'px'); spotRef.current.style.setProperty('--my',e.clientY+'px') }
    hero.addEventListener('mousemove',fn)
    return () => hero.removeEventListener('mousemove',fn)
  },[])

  useEffect(() => {
    [1800,2600,3400].forEach((d,i) => setTimeout(()=>setBadges(p=>{const n=[...p];n[i]=true;return n}),d))
  },[])

  const SOCIALS = [
    ['bxl-github','https://github.com/Mohamed-Ahmed73'],
    ['bxl-linkedin','https://www.linkedin.com/in/mohamed-ahmed73'],
    ['bxl-whatsapp','https://wa.me/201005121073'],
    ['bxl-telegram','https://t.me/+201005121073'],
    ['bxl-facebook','https://www.facebook.com/share/1AnJ9vCrmY/'],
  ]

  return (
    <section id="hero">
      <PlasmaCanvas />
      <ParticleSphere />
      <div ref={spotRef} className="hero-spotlight" />

      <div className="wrap hero-inner">
        {/* ── LEFT ── */}
        <div className="hero-left">

          <div className="h-eyebrow" data-reveal>
            <span className="h-pulse" />
            {t.hero.badge}
          </div>

          <h1 className="hero-h1" data-reveal data-delay="0.08">
            <span className="h1-name">{t.hero.name1}</span>
            <span className="h1-role grad-text-tri">{t.hero.name2}</span>
          </h1>

          {/* Terminal */}
          <div className="terminal-card" data-reveal data-delay="0.14">
            <div className="term-titlebar">
              <div className="term-dots">
                <div className="term-dot" style={{background:'#FF5F57'}}/>
                <div className="term-dot" style={{background:'#FFBD2E'}}/>
                <div className="term-dot" style={{background:'#28CA41'}}/>
              </div>
              <span className="term-titlebar-name">portfolio.js — Mohamed Ahmed</span>
            </div>
            <div className="term-code">
              {[
                <><span className="tc-ln">1</span><span><span className="kw">const </span><span className="fn">developer</span> = {'{'}</span></>,
                <><span className="tc-ln">2</span><span style={{paddingLeft:14}}><span className="prop">name</span>: <span className="str">"Mohamed Ahmed"</span>,</span></>,
                <><span className="tc-ln">3</span><span style={{paddingLeft:14}}><span className="prop">role</span>: <span className="str">"{roleText}"<span className="t-cur"/></span>,</span></>,
                <><span className="tc-ln">4</span><span style={{paddingLeft:14}}><span className="prop">status</span>: <span className="str" style={{color:'#34D399'}}>"✅ Open to Work"</span>,</span></>,
                <><span className="tc-ln">5</span><span style={{paddingLeft:14}}><span className="prop">passion</span>: <span className="str">"Code + Design"</span>,</span></>,
                <><span className="tc-ln">6</span><span>{'}'}</span></>,
              ].map((line,i) => <div key={i} className="tc-line">{line}</div>)}
            </div>
          </div>

          <p className="hero-sub" data-reveal data-delay="0.2">
            {t.hero.sub.split('\n').map((l,i)=><span key={i}>{i>0&&<br/>}{l}</span>)}
          </p>

          <div className="hero-btns" data-reveal data-delay="0.26">
            <button className="btn-grad" onClick={()=>{document.getElementById('projects')?.scrollIntoView({behavior:'smooth'});snd?.click()}}>
              {t.hero.btnWork} <i className="bx bx-right-arrow-alt"/>
            </button>
            <button className="btn-border" onClick={()=>{onHireClick();snd?.click()}}>
              {t.hero.btnProject} <i className="bx bx-briefcase"/>
            </button>
          </div>

          <div className="hero-stats" data-reveal data-delay="0.32">
            {t.hero.stats.map((s,i)=>(
              <span key={i} style={{display:'flex',alignItems:'center',gap:i>0?24:0}}>
                {i>0&&<span className="hst-sep"/>}
                <StatItem n={s.n} label={s.label}/>
              </span>
            ))}
          </div>

          <div className="marquee-wrap" data-reveal data-delay="0.38">
            <div className="marquee-inner">
              {[...TECHS,...TECHS].map((tech,i)=>(
                <span key={i} className="tm-tag">
                  <i className={`bx ${tech.icon}`}/>{tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="hero-right" data-reveal data-delay="0.1">
          <div className="hv-wrap">
            <div className="hv-glow"/>
            <img src={profileImg} alt="Mohamed Ahmed" className="hv-img"/>

            <div className="hv-otw">
              <span className="otw-dot"/>
              {t.hero.otwLabel}
            </div>

            <div className="hv-badges">
              {t.hero.badges.map((b,i)=>(
                <div key={i} className={`achv${badges[i]?' shown':''}`}>
                  <span style={{fontSize:14}}>{b.ico}</span>
                  <div><strong>{b.strong}</strong><span>{b.span}</span></div>
                </div>
              ))}
            </div>

            <div className="hv-orbit o1"/><div className="hv-orbit o2"/>
            {[['bxl-javascript','d1'],['bxl-react','d2'],['bxl-c-plus-plus','d3'],['bxl-python','d4']].map(([ic,cls])=>(
              <div key={cls} className={`hv-dot ${cls}`}><i className={`bx ${ic}`} style={{fontSize:16,color:'var(--ac)'}}/></div>
            ))}

            {/* Flip card */}
            <div className="flip-card">
              <div className="flip-inner">
                <div className="flip-f">
                  <div style={{fontWeight:900,fontSize:18}}>M<span className="grad-text">.</span>A</div>
                  <div style={{fontSize:9,color:'var(--mu2)',letterSpacing:1,textTransform:'uppercase'}}>Frontend Developer</div>
                </div>
                <div className="flip-b">
                  <div style={{fontWeight:700,fontSize:13}}>Mohamed Ahmed</div>
                  <div style={{fontFamily:'"DM Mono"',fontSize:9,color:'var(--ac)'}}>$ frontend --dev</div>
                  <div style={{display:'flex',gap:7}}>
                    {[['bxl-github','https://github.com/Mohamed-Ahmed73'],['bxl-whatsapp','https://wa.me/201005121073'],['bx-envelope','mailto:mohamed.ahmed.programer@gmail.com']].map(([ic,href])=>(
                      <a key={ic} href={href} target="_blank" rel="noreferrer"><i className={`bx ${ic}`}/></a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side socials */}
      <aside className="side-socials">
        {SOCIALS.map(([ic,href])=>(
          <a key={ic} href={href} target="_blank" rel="noreferrer"><i className={`bx ${ic}`}/></a>
        ))}
        <div className="ss-line"/>
      </aside>

      <div className="scroll-hint" onClick={()=>document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}>
        <div className="sh-track"><div className="sh-dot"/></div>
        <span>Scroll</span>
      </div>

      <style>{`
        [dir="rtl"] .hero-left{text-align:right}
        [dir="rtl"] .h-eyebrow,[dir="rtl"] .hero-btns,[dir="rtl"] .hero-stats{margin-inline:0}
        [dir="rtl"] .hv-otw{left:auto;right:-14%}
        [dir="rtl"] .hv-badges{right:auto;left:-20%}
        [dir="rtl"] .flip-card{right:auto;left:-18%}
        @media(max-width:900px){
          .hero-left{text-align:center!important}
          .h-eyebrow{margin:0 auto 22px}
          .hero-h1{text-align:center}
          .hero-sub{text-align:center;max-width:100%}
          .hero-btns,.hero-stats{justify-content:center}
        }
      `}</style>
    </section>
  )
}
