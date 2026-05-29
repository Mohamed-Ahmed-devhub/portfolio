// src/components/HireWizard.jsx
import { useState } from 'react'

export default function HireWizard({ t, isOpen, onClose, snd }) {
  const wt = t.wizard
  const [step, setStep]     = useState(1)
  const [type, setType]     = useState(null)
  const [price, setPrice]   = useState(0)
  const [budget, setBudget] = useState(100)
  const [tl, setTl]         = useState(null)
  const [notes, setNotes]   = useState('')

  const reset = () => { setStep(1);setType(null);setPrice(0);setBudget(100);setTl(null);setNotes('') }
  const close = () => { onClose(); setTimeout(reset,400) }

  const tier = () => {
    if(budget<100) return wt.budgetTiers[0]
    if(budget<250) return wt.budgetTiers[1]
    if(budget<600) return wt.budgetTiers[2]
    if(budget<1200) return wt.budgetTiers[3]
    return wt.budgetTiers[4]
  }

  const send = () => {
    const msg = encodeURIComponent(
      `Hi Mohamed! 👋\n\nProject Brief:\n📌 Type: ${type}\n💰 Budget: ${budget>=2000?'$2000+':'$'+budget}\n⏱️ Timeline: ${tl}\n${notes?`📝 Notes: ${notes}\n`:''}\nPlease send me a quote!`
    )
    window.open(`https://wa.me/201005121073?text=${msg}`,'_blank')
    setStep(5); snd?.success()
  }

  const Dot = (n) => {
    const done = step > n, act = step === n
    return <div key={n} className="hw-dot" style={{
      border:`1.5px solid ${done||act?'var(--ac)':'rgba(255,255,255,.08)'}`,
      color: done?'#fff':act?'var(--ac)':'var(--mu2)',
      background: done?'var(--ac)':act?'var(--ach)':'var(--bg2)'
    }}>{done?<i className="bx bx-check"/>:n}</div>
  }
  const Line = (n) => <div key={'l'+n} className={`hw-line${step>n?' dn':''}`}/>

  if(!isOpen) return null

  return (
    <div id="hw-ov" onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="hw-card">
        {/* Header */}
        <div className="hw-head">
          <div><h2>{wt.title}</h2><p>{wt.sub}</p></div>
          <button className="hw-close" onClick={close}><i className="bx bx-x"/></button>
        </div>

        {/* Progress */}
        {step<5&&(
          <div className="hw-prog-wrap">
            <div className="hw-dots">
              {Dot(1)}{Line(1)}{Dot(2)}{Line(2)}{Dot(3)}{Line(3)}{Dot(4)}
            </div>
            <div className="hw-pbar"><div className="hw-pfill" style={{width:`${(step/4)*100}%`}}/></div>
          </div>
        )}

        <div className="hw-body">
          {/* Step 1 */}
          <div className={`hw-step${step===1?' act':''}`}>
            <div className="hw-step-ti">{wt.step1.title}</div>
            <div className="hw-step-sub">{wt.step1.sub}</div>
            <div className="hw-opts">
              {wt.types.map(tp=>(
                <button key={tp.name} className={`hw-opt${type===tp.name?' sel':''}`}
                  onClick={()=>{setType(tp.name);setPrice(tp.price);snd?.click()}}>
                  <span className="hopt-ico">{tp.emoji}</span>
                  <span className="hopt-name">{tp.name}</span>
                  <span className="hopt-desc">{tp.desc}</span>
                  <span className="hopt-price">{tp.price>0?`From $${tp.price}`:'Custom quote'}</span>
                </button>
              ))}
            </div>
            <div className="hw-footer">
              <span style={{fontSize:12,color:'var(--mu)'}}>Step 1 of 4</span>
              <button className="hw-next" disabled={!type}
                onClick={()=>{setStep(2);snd?.click()}}>
                {wt.next} <i className="bx bx-right-arrow-alt"/>
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className={`hw-step${step===2?' act':''}`}>
            <div className="hw-step-ti">{wt.step2.title}</div>
            <div className="hw-step-sub">{wt.step2.sub}</div>
            <div className="hw-budget-row">
              <span className="hw-bval">{budget>=2000?'$2000+':'$'+budget}</span>
              <span className="hw-btier">{tier()}</span>
            </div>
            <input type="range" min={40} max={2000} step={10} value={budget}
              className="hw-slider" onChange={e=>setBudget(+e.target.value)}/>
            <div className="hw-bmarks">
              {['$40','$250','$500','$1000','$2000+'].map(m=><span key={m}>{m}</span>)}
            </div>
            <div className="hw-footer">
              <button className="hw-back" onClick={()=>{setStep(1);snd?.click()}}>
                <i className="bx bx-left-arrow-alt"/> {wt.back}
              </button>
              <button className="hw-next" onClick={()=>{setStep(3);snd?.click()}}>
                {wt.next} <i className="bx bx-right-arrow-alt"/>
              </button>
            </div>
          </div>

          {/* Step 3 */}
          <div className={`hw-step${step===3?' act':''}`}>
            <div className="hw-step-ti">{wt.step3.title}</div>
            <div className="hw-step-sub">{wt.step3.sub}</div>
            <div className="hw-tl">
              {wt.timelines.map(item=>(
                <button key={item.name} className={`hw-tl-opt${tl===item.name?' sel':''}`}
                  onClick={()=>{setTl(item.name);snd?.click()}}>
                  <div className="htl-ico">{item.emoji}</div>
                  <div className="htl-name">{item.name}</div>
                  <div className="htl-desc">{item.desc}</div>
                </button>
              ))}
            </div>
            <div className="hw-footer">
              <button className="hw-back" onClick={()=>{setStep(2);snd?.click()}}>
                <i className="bx bx-left-arrow-alt"/> {wt.back}
              </button>
              <button className="hw-next" disabled={!tl}
                onClick={()=>{setStep(4);snd?.click()}}>
                {wt.next} <i className="bx bx-right-arrow-alt"/>
              </button>
            </div>
          </div>

          {/* Step 4 */}
          <div className={`hw-step${step===4?' act':''}`}>
            <div className="hw-step-ti">{wt.step4.title}</div>
            <div className="hw-step-sub">{wt.step4.sub}</div>
            <div className="hw-sum">
              {[
                {icon:'bx-code-alt',  label:wt.sumLabels.type,     val:type},
                {icon:'bx-dollar',    label:wt.sumLabels.budget,    val:budget>=2000?'$2000+':'$'+budget},
                {icon:'bx-time',      label:wt.sumLabels.timeline,  val:tl},
              ].map((r,i)=>(
                <div key={i} className="hw-sum-row">
                  <span className="hw-sum-lbl"><i className={`bx ${r.icon}`}/>{r.label}</span>
                  <span className="hw-sum-val">{r.val}</span>
                </div>
              ))}
              <div className="hw-total">
                <span>{wt.sumLabels.starting}</span>
                <span>{price>0?`$${price}`:'Custom'}</span>
              </div>
            </div>
            <textarea className="hw-notes" rows={3} value={notes}
              placeholder={wt.notesPlaceholder}
              onChange={e=>setNotes(e.target.value)}
              onFocus={e=>{e.target.style.borderColor='var(--ac)';e.target.style.boxShadow='0 0 0 3px var(--acg)'}}
              onBlur={e=>{e.target.style.borderColor='var(--bd)';e.target.style.boxShadow=''}}
            />
            <div className="hw-footer">
              <button className="hw-back" onClick={()=>{setStep(3);snd?.click()}}>
                <i className="bx bx-left-arrow-alt"/> {wt.back}
              </button>
              <button className="hw-send" onClick={send}>
                <i className="bx bxl-whatsapp"/> {wt.send}
              </button>
            </div>
          </div>

          {/* Step 5 — Success */}
          <div className={`hw-step${step===5?' act':''}`}>
            <div className="hw-success">
              <span className="hw-sico">🎉</span>
              <h3>{wt.successTitle}</h3>
              <p>{wt.successText}</p>
              <div className="hw-success-btns">
                <a href="https://wa.me/201005121073" target="_blank" rel="noreferrer" className="btn-grad">
                  <i className="bx bxl-whatsapp"/> {wt.openWa}
                </a>
                <button className="btn-border" onClick={close}>{wt.close}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
