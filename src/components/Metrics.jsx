// src/components/Metrics.jsx
import { useEffect, useRef, useState } from 'react'

function Counter({ n, suffix, go }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!go) return
    let cur=0; const step=Math.ceil(n/60)
    const t=setInterval(()=>{ cur+=step; if(cur>=n){setVal(n);clearInterval(t)}else setVal(cur) },24)
    return ()=>clearInterval(t)
  },[go,n])
  return <>{val}<span style={{color:'var(--ac)',fontSize:'.65em',WebkitTextFillColor:'var(--ac)'}}>{suffix}</span></>
}

export default function Metrics({ t }) {
  const ref = useRef(null)
  const [go, setGo] = useState(false)
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setGo(true);obs.disconnect();}},{threshold:.2})
    if(ref.current) obs.observe(ref.current)
    return ()=>obs.disconnect()
  },[])

  return (
    <section id="metrics" className="section" ref={ref}>
      <div className="wrap">
        <div style={{textAlign:'center',marginBottom:'clamp(38px,5vw,62px)'}}>
          <span className="s-chip" data-reveal>{t.metrics.chip}</span>
          <h2 className="s-h2 tc" data-reveal>{t.metrics.h}</h2>
        </div>
        <div className="met-grid">
          {t.metrics.items.map((item,i)=>(
            <div key={i} className="met-card" data-reveal data-delay={i*0.07}>
              <span className="met-ico">{item.ico}</span>
              <span className="met-n"><Counter n={item.n} suffix={item.suffix} go={go}/></span>
              <span className="met-label">{item.label}</span>
              <span className="met-sub">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
