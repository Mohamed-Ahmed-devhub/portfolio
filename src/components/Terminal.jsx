// src/components/Terminal.jsx
import { useState, useRef, useEffect } from 'react'

const KB = {
  help:{run:()=>[{t:'suc',x:'Available commands:'},{t:'key',k:'skills',v:'— skills & stack'},{t:'key',k:'projects',v:'— browse projects'},{t:'key',k:'contact',v:'— contact info'},{t:'key',k:'about',v:'— about Mohamed'},{t:'key',k:'hire',v:'— start a project'},{t:'key',k:'price',v:'— pricing'},{t:'key',k:'cv',v:'— open CV'},{t:'key',k:'github',v:'— GitHub profile'},{t:'key',k:'clear',v:'— clear terminal'}]},
  skills:{run:()=>[{t:'info',x:'╔══ Technical Skills ══╗'},{t:'key',k:'HTML5  ',v:'95% ████████████████░░░'},{t:'key',k:'CSS3   ',v:'90% ████████████████░░░'},{t:'key',k:'JS     ',v:'88% ███████████████░░░░'},{t:'key',k:'React  ',v:'75% █████████████░░░░░░'},{t:'key',k:'C++    ',v:'85% ██████████████░░░░░'},{t:'key',k:'Python ',v:'78% █████████████░░░░░░'},{t:'info',x:'╚══════════════════════╝'}]},
  projects:{run:()=>[{t:'info',x:'╔══ Projects ═══════╗'},{t:'key',k:'[01]',v:'Smart Parking — JS'},{t:'link',k:'    ',v:'https://mohamed-ahmed-devhub.github.io/parking/'},{t:'key',k:'[02]',v:'Modern Tech — React'},{t:'key',k:'[03]',v:'Algo Visualizer — C++'},{t:'key',k:'[04]',v:'Portfolio v1 — GSAP'},{t:'info',x:'╚═══════════════════╝'}]},
  contact:{run:()=>[{t:'key',k:'Email   ',v:'mohamed.ahmed.programer@gmail.com'},{t:'key',k:'Phone   ',v:'+20 1005121073'},{t:'link',k:'WhatsApp',v:'https://wa.me/201005121073'},{t:'link',k:'LinkedIn',v:'https://linkedin.com/in/mohamed-ahmed73'},{t:'suc2',x:'Status: ✅ Available for hire'}]},
  about:{run:()=>[{t:'key',k:'Name',v:'Mohamed Ahmed'},{t:'key',k:'Age ',v:'19 · Egypt 🇪🇬'},{t:'key',k:'Role',v:'Frontend Developer & Digital Artist'},{t:'key',k:'Edu ',v:'CS Student — Assiut University'},{t:'suc2',x:'Passionate about code + great design ✨'}]},
  price:{run:()=>[{t:'key',k:'Landing Page ',v:'from $50'},{t:'key',k:'Full Website ',v:'from $150'},{t:'key',k:'React App    ',v:'from $200'},{t:'key',k:'UI/UX Design ',v:'from $80'},{t:'key',k:'Algorithm    ',v:'from $40'}]},
  hire:{run:()=>{setTimeout(()=>window.open('https://wa.me/201005121073?text=Hi!%20I%20want%20to%20start%20a%20project','_blank'),300);return [{t:'suc2',x:'Opening WhatsApp... 🚀'}]}},
  cv:{run:()=>{setTimeout(()=>window.open('./cv.pdf','_blank'),300);return [{t:'suc2',x:'Opening CV...'}]}},
  github:{run:()=>{setTimeout(()=>window.open('https://github.com/Mohamed-Ahmed73','_blank'),300);return [{t:'suc2',x:'Opening GitHub...'}]}},
  clear:{run:()=>'CLEAR'},
}
const HINTS = ['help','skills','projects','contact','about','hire','price','cv','github','clear']

function Line({ item }) {
  const {t,k,v,x} = item.data||{}
  if(item.type==='prompt') return (
    <div className="t-line"><span className="t-prompt">ma@portfolio:~$</span><span className="t-cmd">&nbsp;{item.text}</span></div>
  )
  if(t==='key')  return <div className="t-line t-info"><span className="t-key2">{k}</span>&nbsp;{v}</div>
  if(t==='link') return <div className="t-line t-info"><span className="t-key2">{k}</span>&nbsp;<a href={v} target="_blank" rel="noreferrer" style={{color:'var(--cyan)',textDecoration:'underline'}}>{v}</a></div>
  if(t==='suc2') return <div className="t-line t-suc2">{x}</div>
  if(t==='err2') return <div className="t-line t-err2">{x}</div>
  return <div className="t-line t-info">{x}</div>
}

export default function Terminal({ t, snd, lang }) {
  const [open,  setOpen]  = useState(false)
  const [lines, setLines] = useState([])
  const [inp,   setInp]   = useState('')
  const bodyRef = useRef(null)
  const inputRef= useRef(null)

  const scroll = () => setTimeout(()=>{ if(bodyRef.current) bodyRef.current.scrollTop=99999 },30)

  const addLines = (newLines) => {
    newLines.forEach((data,i)=>{
      setTimeout(()=>{
        setLines(p=>[...p,{id:Date.now()+Math.random(),type:'output',data}])
        scroll()
      },i*32)
    })
  }

  const run = cmd => {
    const c = cmd.toLowerCase().trim()
    setLines(p=>[...p,{id:Date.now(),type:'prompt',text:c}])
    if(c==='clear'){ setTimeout(()=>setLines([{id:Date.now(),type:'output',data:{t:'suc2',x:'Cleared.'}}]),80);return }
    const kb = KB[c]
    if(kb){ const r=kb.run(); if(Array.isArray(r)) setTimeout(()=>addLines(r),60) }
    else { setTimeout(()=>addLines([{t:'err2',x:`Not found: '${c}'. Try 'help'.`}]),60) }
    snd?.click(); scroll()
  }

  const toggle = () => {
    const next = !open; setOpen(next); snd?.click()
    if(next && lines.length===0){
      setTimeout(()=>{
        addLines([{t:'suc2',x:'MA Portfolio Terminal v2 🚀'},{t:'info',x:"Type 'help' for commands."}])
        setTimeout(()=>inputRef.current?.focus(),200)
      },200)
    }
  }

  const right = lang==='ar'?'auto':18
  const left  = lang==='ar'?18:'auto'

  return (
    <>
      <button id="term-fab" onClick={toggle} style={{right,left}}>
        <i className="bx bx-terminal"/>
        <span className="term-badge">$_</span>
      </button>

      {open && (
        <div id="term-win" style={{right,left}}>
          <div className="term-bar">
            <div className="term-bar-dots">
              <div className="tbd" style={{background:'#FF5F57'}} onClick={()=>setOpen(false)}/>
              <div className="tbd" style={{background:'#FFBD2E'}}/>
              <div className="tbd" style={{background:'#28CA41'}}/>
            </div>
            <span className="term-bar-title">terminal — ma@portfolio:~</span>
          </div>

          <div id="term-body" ref={bodyRef}>
            {lines.map(line=><Line key={line.id} item={line}/>)}
          </div>

          <div className="term-hints">
            {HINTS.map(h=>(
              <button key={h} className="t-hint" onClick={()=>{run(h);snd?.click()}}>{h}</button>
            ))}
          </div>

          <div className="term-input">
            <span className="t-pre2">ma@portfolio:~$</span>
            <input ref={inputRef} id="t-input" value={inp}
              placeholder="type 'help'…"
              onChange={e=>{setInp(e.target.value);snd?.type()}}
              onKeyDown={e=>{
                if(e.key==='Enter'&&inp.trim()){ run(inp.trim()); setInp('') }
                if(e.key==='Tab'){ e.preventDefault(); const m=HINTS.find(h=>h.startsWith(inp)); if(m) setInp(m) }
              }}
              autoComplete="off" spellCheck="false"
            />
          </div>
        </div>
      )}
    </>
  )
}
