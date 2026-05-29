// src/components/Projects.jsx

function BrowserBar({ url }) {
  return (
    <div className="pc-bb">
      <div className="pc-bdots">
        {['#FF5F57','#FFBD2E','#28CA41'].map(c=><div key={c} className="pc-bdot" style={{background:c}}/>)}
      </div>
      <div className="pc-url"><span style={{color:'var(--ac)'}}>🔒</span> {url}</div>
    </div>
  )
}

function BrowserPreview({ item }) {
  return (
    <div>
      <BrowserBar url={item.url||'project.github.io'} />
      <div className="pc-preview" style={{minHeight: item.featured?240:200}}>
        <div className="pc-preview-ph">
          <i className="bx bx-world" style={{fontSize:30,color:'var(--ac)',opacity:.4}}/>
          <span style={{fontFamily:'"DM Mono"',fontSize:10,color:'var(--mu)'}}>{item.title?.toLowerCase().replace(/ /g,'-')}</span>
        </div>
      </div>
    </div>
  )
}

function IphonePreview({ item }) {
  return (
    <div className="pc-preview" style={{minHeight:200,padding:'16px 0 0'}}>
      <div className="iph">
        <div className="iph-notch"/>
        <div className="iph-screen">
          <i className="bx bx-mobile-alt" style={{fontSize:20,color:'var(--ac)',opacity:.4}}/>
          <span>{item.title?.toLowerCase().split(' ')[0]}</span>
        </div>
        <div className="iph-btn"/>
      </div>
    </div>
  )
}

function HoverOverlay({ item }) {
  const BADGES = { 'sb-html':'sb sb-html','sb-css':'sb sb-css','sb-js':'sb sb-js','sb-react':'sb sb-react','sb-cpp':'sb sb-cpp','sb-gsap':'sb sb-gsap' }
  return (
    <div className="pc-ov">
      <div className="pc-ov-title">{item.title}</div>
      <div className="pc-stacks">
        {(item.stacks||[]).map(s=><span key={s} className={BADGES[s]||'sb'}>{s.replace('sb-','')}</span>)}
      </div>
      <ul className="pc-checklist">
        {(item.features||[]).map(f=><li key={f}>{f}</li>)}
      </ul>
      <div className="pc-ov-btns">
        <a href={item.live||'#'} target="_blank" rel="noreferrer" className="pov-btn pov-live">
          Live <i className="bx bx-link-external"/>
        </a>
        <a href={item.gh||'#'} target="_blank" rel="noreferrer" className="pov-btn pov-gh">
          <i className="bx bxl-github"/> GitHub
        </a>
      </div>
    </div>
  )
}

export default function Projects({ t }) {
  const COL = { feat:'feat', span5:'span5', span6:'span6' }
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <span className="s-chip" data-reveal>{t.projects.chip}</span>
        <div className="proj-hrow">
          <h2 className="s-h2" data-reveal>{t.projects.h}</h2>
          <a href="https://github.com/Mohamed-Ahmed73" target="_blank" rel="noreferrer"
            className="btn-border" style={{padding:'8px 18px',fontSize:13}} data-reveal>
            {t.projects.btnGh} <i className="bx bx-link-external"/>
          </a>
        </div>

        <div className="proj-grid">
          {t.projects.items.map((item,i)=>{
            const colClass = item.featured ? 'pc feat' : i===1||i===2 ? 'pc span5' : 'pc span6'
            return (
              <div key={item.id} className={colClass} data-reveal data-delay={i*0.08}>
                {item.badge && <div className="pc-badge">{item.badge}</div>}
                {item.type==='browser' ? <BrowserPreview item={item}/> : <IphonePreview item={item}/>}
                <HoverOverlay item={item}/>
                <div className="pc-body">
                  <div className="pc-meta">
                    <span className="pc-num">{item.num}</span>
                    <div className="pc-tags-row">
                      {(item.tags||[]).map(tag=><span key={tag} className="pc-tag">{tag}</span>)}
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="pc-footer">
                    <a href={item.live||'#'} target="_blank" rel="noreferrer"
                      style={{display:'inline-flex',alignItems:'center',gap:4,padding:'4px 10px',borderRadius:6,fontSize:11,fontWeight:600,background:'var(--ach)',color:'var(--ac)',border:'1px solid rgba(139,92,246,.2)',textDecoration:'none',transition:'all .25s'}}
                      onMouseEnter={e=>{e.currentTarget.style.background='var(--ac)';e.currentTarget.style.color='#fff'}}
                      onMouseLeave={e=>{e.currentTarget.style.background='var(--ach)';e.currentTarget.style.color='var(--ac)'}}>
                      View <i className="bx bx-right-arrow-alt"/>
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
