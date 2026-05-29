// src/components/Chatbot.jsx
import { useState, useRef, useEffect, useCallback } from 'react'

const KB = [
  {k:/(^hi$|^hello$|^hey|هاي|سلام|مرحبا|ازيك)/i,          r:()=>`Hey! 👋\n\nAsk me about **skills**, **projects**, **pricing**, **CV**, or how to **hire me**!`},
  {k:/(skill|tech|html|css|react|c\+\+|python|مهارات)/i,   r:()=>`**Tech Stack** 💻\n\nHTML5 · CSS3 · JS ES6+ · React · C++ · Python\nGit · Figma · VS Code\n\nStrongest: HTML5 (95%) & JS (88%)`},
  {k:/(project|work|portfolio|مشاريع|شغل)/i,               r:()=>`**Projects** 🚀\n\n⭐ [Smart Parking](https://mohamed-ahmed-devhub.github.io/parking/) — JS\n⚛️ Modern Tech Concept — React\n🧠 Algorithm Visualizer — C++\n\n→ [All on GitHub](https://github.com/Mohamed-Ahmed73)`},
  {k:/(contact|whatsapp|email|تواصل|واتس)/i,               r:()=>`**Reach Me** 📬\n\n💬 [WhatsApp](https://wa.me/201005121073) — fastest!\n📞 [Call](tel:+201005121073)\n📧 [Email](mailto:mohamed.ahmed.programer@gmail.com)\n💼 [LinkedIn](https://www.linkedin.com/in/mohamed-ahmed73)`},
  {k:/(hire|available|freelance|وظيفة|متاح|مشروع)/i,       r:()=>`✅ **Available now!**\n\nOpen for freelance, internships & full-time.\n\n[🚀 Start a Project](https://wa.me/201005121073?text=Hi!%20I%20want%20to%20start%20a%20project)`},
  {k:/(price|cost|how much|سعر|كام|تكلفة)/i,               r:()=>`**Pricing** 💰\n\n🚀 Landing Page — from **$50**\n🌐 Full Website — from **$150**\n⚛️ React App — from **$200**\n🎨 UI/UX — from **$80**`},
  {k:/(cv|resume|سيرة)/i,                                   r:()=>`**CV** 📄\n\n→ [Download CV](./cv.pdf)\n\nFull skills, projects & education!`},
  {k:/(who|about|من انت|عنك|اسمك)/i,                       r:()=>`**Mohamed Ahmed** 👨‍💻\n\n19 y/o · Egypt 🇪🇬\nCS Student @ Assiut University\nFrontend Dev & Digital Artist\n20+ projects · 100+ problems solved`},
  {k:/(thank|شكرا|تسلم)/i,                                 r:()=>`You're welcome! 😊 Feel free to ask anything! 🚀`},
  {k:/(عربي|arabic|بالعربي)/i,                             r:()=>`أهلاً! 😊\n\nمحمد أحمد — مطور واجهات من مصر 🇪🇬\nمتاح للمشاريع. قولي إيه اللي تحتاجه!`},
]
const FALLBACKS = [
  'Try asking about **skills**, **projects**, **pricing**, or **CV** 📚',
  'Reach me directly on [WhatsApp](https://wa.me/201005121073) — fastest! 💬',
  'Ask me about **available services** or how to **start a project** 🚀',
]

const ts = () => new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const fmt = txt => esc(txt)
  .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g,'<a href="$2" target="_blank" style="color:var(--ac);text-decoration:underline">$1</a>')
  .replace(/\n/g,'<br/>')

export default function Chatbot({ t, snd }) {
  const [open,    setOpen]    = useState(false)
  const [msgs,    setMsgs]    = useState([])
  const [inp,     setInp]     = useState('')
  const [typing,  setTyping]  = useState(false)
  const [badge,   setBadge]   = useState(false)
  const [started, setStarted] = useState(false)
  const fbRef  = useRef(0)
  const bodyRef= useRef(null)

  useEffect(()=>{ const t=setTimeout(()=>setBadge(true),7000); return ()=>clearTimeout(t) },[])

  const scroll = () => setTimeout(()=>{ if(bodyRef.current) bodyRef.current.scrollTop=99999 },40)

  const push = useCallback((text, me=false)=>{
    setMsgs(p=>[...p,{text,me,ts:ts(),id:Date.now()+Math.random()}])
    scroll()
  },[])

  const botReply = useCallback(userTxt=>{
    setTyping(true)
    setTimeout(()=>{
      setTyping(false)
      const match = KB.find(k=>k.k.test(userTxt))
      push(match ? match.r() : FALLBACKS[fbRef.current++ % FALLBACKS.length], false)
    }, 700 + Math.random()*500)
  },[push])

  const openChat = () => {
    setOpen(true); setBadge(false); snd?.click()
    if(!started){
      setStarted(true)
      setTimeout(()=>push("Hey! 👋 I'm Mohamed's assistant.\n\nAsk me about his **work**, **skills**, **pricing**, or how to **hire him**!",false),300)
    }
  }

  const send = () => {
    const txt = inp.trim(); if(!txt) return
    push(txt,true); setInp(''); botReply(txt); snd?.click()
  }

  const CHIPS = t.chat.chips

  return (
    <>
      {/* FAB */}
      <div id="chat-fab" onClick={openChat}>
        <i className="bx bx-message-rounded-dots"/>
        <span className={`cb-badge${badge&&!open?'':' hide'}`}>1</span>
      </div>

      {/* Widget */}
      {open && (
        <div id="cw">
          {/* Header */}
          <div className="cw-head">
            <div className="cw-av">MA</div>
            <div className="cw-info">
              <strong>{t.chat.name}</strong>
              <div className="cw-on"><i/>{t.chat.online}</div>
            </div>
            <div className="cw-act-row">
              <button className="cw-act" onClick={()=>{setMsgs([]);setStarted(false);setTyping(false)}} title="Clear">
                <i className="bx bx-trash"/>
              </button>
              <button className="cw-act" onClick={()=>setOpen(false)}>
                <i className="bx bx-x"/>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div id="cw-body" ref={bodyRef}>
            {msgs.map(msg=>(
              <div key={msg.id} className={`cwm${msg.me?' me':''}`}>
                <div className="cwm-av">{msg.me?'✦':'MA'}</div>
                <div>
                  <div className="cw-bbl" dangerouslySetInnerHTML={{__html: msg.me ? esc(msg.text) : fmt(msg.text)}}/>
                  <span className="cw-ts">{msg.ts}</span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="cw-typ-w">
                <div className="cwm-av">MA</div>
                <div className="cw-typ"><span/><span/><span/></div>
              </div>
            )}
          </div>

          {/* Quick chips */}
          {msgs.length<=1 && (
            <div className="cw-chips">
              {CHIPS.map(c=>(
                <button key={c.l} className="cwc"
                  onClick={()=>{push(c.t,true);botReply(c.t);snd?.click()}}>
                  {c.l}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="cw-footer">
            <textarea id="cw-inp" rows={1} value={inp}
              placeholder={t.chat.placeholder}
              onChange={e=>{setInp(e.target.value);snd?.type()}}
              onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}}
              onFocus={e=>e.target.style.borderColor='var(--ac)'}
              onBlur={e=>e.target.style.borderColor='var(--bd)'}
            />
            <button id="cw-send" onClick={send}><i className="bx bx-send"/></button>
          </div>
        </div>
      )}
    </>
  )
}
