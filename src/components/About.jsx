// src/components/About.jsx
import { useEffect, useRef, useState } from 'react'

function SkillBar({ icon, label, pct }) {
  const ref = useRef(null)
  const [go, setGo] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if(e.isIntersecting){setGo(true);obs.disconnect()} },{threshold:.3})
    if(ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  },[])
  return (
    <div className="skc" ref={ref}>
      <div className="skc-top">
        <span className="skc-name"><i className={`bx ${icon}`}/>{label}</span>
        <span className="skc-pct">{pct}%</span>
      </div>
      <div className="skc-track">
        <div className="skc-fill" style={{width: go ? `${pct}%` : '0%'}}/>
      </div>
    </div>
  )
}

export default function About({ t, lang }) {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <span className="s-chip" data-reveal>{t.about.chip}</span>
        <div className="ab-grid">

          {/* Left */}
          <div className="ab-text" data-reveal>
            <h2 className="s-h2" style={{marginBottom:20}} dangerouslySetInnerHTML={{__html:
              t.about.h.replace(/The Logic|المنطق/,m=>`<em style="color:var(--ac)">${m}</em>`)
            }}/>
            <p dangerouslySetInnerHTML={{__html:t.about.p1}}/>
            <p dangerouslySetInnerHTML={{__html:t.about.p2}}/>

            <div className="ab-tags">
              {t.about.tags.map(tag=><span key={tag} className="ab-tag">{tag}</span>)}
            </div>

            <div className="ab-btns">
              <a href="./cv.pdf" target="_blank" rel="noreferrer" className="btn-grad">
                {t.about.btnCv} <i className="bx bx-link-external"/>
              </a>
            </div>

            {/* Timeline */}
            <div className="ab-tl" data-reveal data-delay="0.1">
              {t.about.timeline.map((item,i)=>(
                <div key={i} className="abt">
                  {i<t.about.timeline.length-1&&<div style={{position:'absolute',left:lang==='ar'?'auto':15,right:lang==='ar'?15:'auto',top:34,bottom:0,width:1,background:'linear-gradient(180deg,var(--bd),transparent)'}}/>}
                  <div className="abt-dot"><i className={`bx ${item.icon}`}/></div>
                  <div>
                    <div className="abt-yr">{item.yr}</div>
                    <div className="abt-ti">{item.ti}</div>
                    <div className="abt-de">{item.de}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div data-reveal data-delay="0.1">
            <div className="skill-grid">
              {t.about.skills.map(s=><SkillBar key={s.label} icon={s.icon} label={s.label} pct={s.pct}/>)}
            </div>
            <div className="tools-row">
              {t.about.tools.map(tool=><span key={tool} className="tool-tag">{tool}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
