// src/components/Contact.jsx
export default function Contact({ t, onHireClick, snd }) {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <span className="s-chip" data-reveal>{t.contact.chip}</span>
        <div className="con-grid">

          {/* Left */}
          <div data-reveal>
            <h2 className="s-h2" style={{marginBottom:18}}>{t.contact.h}</h2>
            <p className="con-sub">{t.contact.sub}</p>

            {t.contact.links.map((link,i)=>(
              <a key={i} href={link.href}
                target={link.href.startsWith('http')?'_blank':'_self'}
                rel="noreferrer" className={`cc${link.cls?' '+link.cls:''}`}>
                <div className="cc-ic"><i className={`bx ${link.icon}`}/></div>
                <div>
                  <span>{link.label}</span>
                  <p>{link.val}</p>
                </div>
                <i className="bx bx-chevron-right cc-arr"/>
              </a>
            ))}

            <div className="avail-pill">
              <span className="adot"/>{t.contact.avail}
            </div>
          </div>

          {/* Right */}
          <div data-reveal data-delay="0.1">
            <div className="con-card">
              <div className="con-card-head">
                <div className="con-av">MA</div>
                <div>
                  <strong>{t.contact.card.name}</strong>
                  <span>{t.contact.card.role}</span>
                </div>
                <div className="con-status">
                  <span style={{width:6,height:6,borderRadius:'50%',background:'#22C55E'}}/>
                  Online
                </div>
              </div>
              <div className="con-card-body">
                {t.contact.card.rows.map((row,i)=>(
                  <div key={i} className="con-row">
                    <i className={`bx ${row.icon}`}/>{row.text}
                  </div>
                ))}
              </div>
              <button className="btn-grad con-card-btn" onClick={()=>{onHireClick();snd?.click()}}>
                🚀 {t.contact.card.btn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
