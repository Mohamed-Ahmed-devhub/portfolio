// src/components/Navbar.jsx
import { useState, useEffect, useRef, useCallback } from 'react'

export default function Navbar({ t, lang, onToggleLang, onHireClick, snd }) {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('hero')
  const [open,     setOpen]     = useState(false)
  const [ind,      setInd]      = useState({ left: 0, width: 0 })
  const linkRefs   = useRef({})
  const listRef    = useRef(null)

  const ITEMS = [
    { id: 'hero',     label: t.nav.home },
    { id: 'about',    label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact',  label: t.nav.contact },
  ]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const secs = document.querySelectorAll('section[id]')
      let cur = 'hero'
      secs.forEach(s => { if (window.scrollY >= s.offsetTop - 140) cur = s.id })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el   = linkRefs.current[active]
    const list = listRef.current
    if (!el || !list) return
    const lr = list.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    setInd({ left: er.left - lr.left, width: er.width })
  }, [active, lang])

  const go = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
    snd?.click()
  }, [snd])

  return (
    <nav id="navbar" className={scrolled ? 'glass' : ''}>
      <div className="nav-inner">
        {/* Logo */}
        <a href="#hero" className="nav-logo" onClick={e => { e.preventDefault(); go('hero') }}>
          M<span className="grad-text">.</span>A
        </a>

        {/* Desktop links */}
        <ul ref={listRef} className={`nav-links${open ? ' open' : ''}`}>
          <div id="nav-indicator" style={{ left: ind.left, width: ind.width }} />
          {ITEMS.map(({ id, label }) => (
            <li key={id}>
              <span
                ref={el => { if (el) linkRefs.current[id] = el }}
                className={`nav-link${active === id ? ' active' : ''}`}
                onClick={() => go(id)}
                onMouseEnter={() => snd?.hover()}
              >{label}</span>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="nav-right">
          {/* Lang pill */}
          <div className="lang-pill">
            <button className={`lang-btn${lang === 'en' ? ' on' : ''}`} onClick={() => { onToggleLang(); snd?.click() }}>EN</button>
            <button className={`lang-btn${lang === 'ar' ? ' on' : ''}`} onClick={() => { onToggleLang(); snd?.click() }}>ع</button>
          </div>
          <a href="./cv.pdf" target="_blank" rel="noreferrer" className="nav-cv">{t.nav.cv}</a>
          <button className="btn-grad" style={{ padding: '8px 18px', borderRadius: 50, fontSize: 13 }} onClick={() => { onHireClick(); snd?.click() }}>
            {t.nav.hire}
          </button>
        </div>

        {/* Hamburger */}
        <button id="ham" className={open ? 'open' : ''} onClick={() => setOpen(p => !p)} aria-label="menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
