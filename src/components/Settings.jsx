// src/components/Settings.jsx
import { useState, useEffect } from 'react'

const COLORS = [
  { id:'violet',  bg:'linear-gradient(135deg,#8B5CF6,#EC4899)', title:'Violet' },
  { id:'cyan',    bg:'#06B6D4', title:'Cyan' },
  { id:'rose',    bg:'#F43F5E', title:'Rose' },
  { id:'emerald', bg:'#10B981', title:'Emerald' },
  { id:'amber',   bg:'#F59E0B', title:'Amber' },
]

function Toggle({ label, checked, onChange }) {
  return (
    <div className="sp-toggle" onClick={()=>onChange(!checked)}>
      <span>{label}</span>
      <div className={`tog-wrap${checked?' on':''}`}>
        <div className="tog-track"/><div className="tog-thumb"/>
      </div>
    </div>
  )
}

export default function Settings({ lang, snd }) {
  const [open,   setOpen]   = useState(false)
  const [ac,     setAc]     = useState(()=>localStorage.getItem('ma_ac')||'violet')
  const [fs,     setFs]     = useState(()=>+( localStorage.getItem('ma_fs')||15))
  const [anim,   setAnim]   = useState(()=>localStorage.getItem('ma_na')!=='1')
  const [cursor, setCursor] = useState(()=>localStorage.getItem('ma_nc')!=='1')
  const [sound,  setSound]  = useState(()=>!!localStorage.getItem('ma_snd'))
  const [wipe,   setWipe]   = useState(false)

  const applyAc = id => {
    setWipe(true)
    setTimeout(()=>{
      document.documentElement.dataset.ac = id
      setAc(id); localStorage.setItem('ma_ac',id)
      setTimeout(()=>setWipe(false),80)
      snd?.click()
    },320)
  }

  useEffect(()=>{ document.documentElement.style.fontSize=fs+'px'; localStorage.setItem('ma_fs',fs) },[fs])
  useEffect(()=>{ document.body.classList.toggle('na',!anim); localStorage.setItem('ma_na',anim?'0':'1') },[anim])
  useEffect(()=>{ document.body.classList.toggle('nc',!cursor); localStorage.setItem('ma_nc',cursor?'0':'1') },[cursor])
  useEffect(()=>{ sound?localStorage.setItem('ma_snd','1'):localStorage.removeItem('ma_snd') },[sound])

  return (
    <>
      {wipe && <div style={{position:'fixed',inset:0,zIndex:9985,background:'var(--bg)',pointerEvents:'none',transform:'scale(4)',borderRadius:'50%'}}/>}

      {/* Sound */}
      <button id="snd-btn" className={sound?'on':''} onClick={()=>{setSound(p=>!p);snd?.click()}} title={sound?'Sound On':'Sound Off'}>
        <i className={`bx ${sound?'bxs-volume-full':'bxs-volume-mute'}`}/>
      </button>

      {/* Settings FAB */}
      <button id="settings-fab" onClick={()=>{setOpen(p=>!p);snd?.click()}}>
        <i className="bx bx-cog"/>
      </button>

      {open && (
        <div id="settings-panel">
          <div className="sp-head">
            <h4><i className="bx bx-palette"/> {lang==='ar'?'التخصيص':'Customize'}</h4>
            <button className="sp-close" onClick={()=>setOpen(false)}><i className="bx bx-x"/></button>
          </div>

          <span className="sp-lbl">{lang==='ar'?'لون التمييز':'Accent Color'}</span>
          <div className="swatches">
            {COLORS.map(c=>(
              <button key={c.id} className={`sw${ac===c.id?' on':''}`}
                style={{background:c.bg}} title={c.title}
                onClick={()=>applyAc(c.id)}/>
            ))}
          </div>

          <span className="sp-lbl">{lang==='ar'?'حجم الخط':'Font Size'}</span>
          <div className="sp-range-row">
            <span>A</span>
            <input type="range" min={13} max={19} value={fs} className="sp-range"
              onChange={e=>setFs(+e.target.value)}/>
            <span style={{fontSize:18}}>A</span>
          </div>

          <span className="sp-lbl">{lang==='ar'?'الخيارات':'Options'}</span>
          <Toggle label={lang==='ar'?'الرسوم المتحركة':'Animations'} checked={anim}   onChange={setAnim}/>
          <Toggle label={lang==='ar'?'مؤشر مخصص':'Custom Cursor'}    checked={cursor} onChange={setCursor}/>
          <Toggle label={lang==='ar'?'المؤثرات الصوتية':'Sound FX'}   checked={sound}  onChange={setSound}/>

          <button className="sp-reset" onClick={()=>{localStorage.clear();window.location.reload()}}>
            ↺ {lang==='ar'?'إعادة الضبط':'Reset Defaults'}
          </button>
        </div>
      )}
    </>
  )
}
