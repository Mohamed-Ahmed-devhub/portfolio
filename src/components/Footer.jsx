// src/components/Footer.jsx
const NAV_IDS = ['hero','about','services','projects','contact']

export default function Footer({ t, lang }) {
  return (
    <footer id="footer">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <div className="ft-logo">M<span className="grad-text">.</span>A</div>
            <p className="ft-tagline">{t.footer.tagline}</p>
            <div className="ft-soc">
              {[['bxl-github','https://github.com/Mohamed-Ahmed73'],['bxl-linkedin','https://www.linkedin.com/in/mohamed-ahmed73'],['bxl-whatsapp','https://wa.me/201005121073'],['bx-envelope','mailto:mohamed.ahmed.programer@gmail.com']].map(([ic,href])=>(
                <a key={ic} href={href} target="_blank" rel="noreferrer"><i className={`bx ${ic}`}/></a>
              ))}
            </div>
          </div>

          <div className="ft-col">
            <div className="ft-col-title">{lang==='ar'?'التنقل':'Navigate'}</div>
            {t.footer.nav.map((label,i)=>(
              <span key={i} onClick={()=>document.getElementById(NAV_IDS[i])?.scrollIntoView({behavior:'smooth'})}>{label}</span>
            ))}
          </div>

          <div className="ft-col">
            <div className="ft-col-title">{lang==='ar'?'روابط':'Links'}</div>
            {t.footer.links.map((link,i)=>(
              <a key={i} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
        </div>

        <div className="ft-bot">
          <p>{t.footer.copy}</p>
          <p>{t.footer.made} <i className="bx bxs-heart" style={{color:'#ef4444',animation:'hb 1.5s infinite'}}/> {t.footer.inEgypt}</p>
        </div>
      </div>
      <style>{`@keyframes hb{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}`}</style>
    </footer>
  )
}
