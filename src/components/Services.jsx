// src/components/Services.jsx
export default function Services({ t, onHireClick, snd }) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <span className="s-chip" data-reveal>{t.services.chip}</span>
        <h2 className="s-h2 tc" data-reveal style={{marginBottom:'clamp(38px,5vw,62px)'}}>
          {t.services.h}
        </h2>
        <div className="srv-grid">
          {t.services.items.map((item,i)=>(
            <div key={i} className="srv-card" data-reveal data-delay={i*0.08}>
              <div className="srv-ico"><i className={`bx ${item.ico}`}/></div>
              <h3>{item.h}</h3>
              <p>{item.p}</p>
              <ul>{item.li.map(l=><li key={l}>{l}</li>)}</ul>
              <span className="srv-price">{item.price}</span>
            </div>
          ))}
        </div>
        <div className="srv-cta" data-reveal>
          <button className="btn-grad" onClick={()=>{onHireClick();snd?.click()}}>
            {t.services.ctaBtn}
          </button>
        </div>
      </div>
    </section>
  )
}
