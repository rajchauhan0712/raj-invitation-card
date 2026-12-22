import { useEffect, useRef, useState } from 'react'
import Rv from './Rv'
import { clamp, gcal } from '../utils'
import { english } from '../english'

const H = 300
const EASE = 'cubic-bezier(.2,.8,.2,1)'

export default function SaveTheDate({ d, onReveal, language }) {
  const [pull, setPull] = useState(0)          // px the tassel is pulled while dragging
  const [dragging, setDragging] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [handGone, setHandGone] = useState(false)
  const y0 = useRef(0)

  const reveal = () => { setRevealed(true); setDragging(false); setHandGone(true); onReveal() }

  const down = (e) => { setDragging(true); setHandGone(true); y0.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => {
    if (!dragging || revealed) return
    const v = clamp(e.clientY - y0.current, 0, H)
    setPull(v)
    if (v > H * 0.6) reveal()
  }
  const up = () => {
    if (!dragging) return
    setDragging(false)
    if (!revealed) { if (pull < 8) reveal(); else setPull(0) }
  }

  const pos = revealed ? H : pull
  const tr = dragging ? 'none' : revealed ? `all 1.4s ${EASE}` : 'all .5s'

  // countdown
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const s = Math.max(0, Math.floor((d.weddingTs - Date.now()) / 1000))
      setLeft({ d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 })
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [d.weddingTs])

  const w = d.wedding
  const en = language === 'en'
  return (
    <section id="s2" className={revealed ? 'done' : ''}>
      <Rv as="h2" style={{ fontSize: 28 }}>{en ? english.date.heading : 'તારીખ જાણવા ટેસલ ખેંચો'}</Rv>
      <div className="rodwrap" id="rw">
        <div className="rod" style={{ top: 0 }} />
        <div className="scroll" id="sc" style={{ height: pos, transition: dragging ? 'none' : revealed ? `height 1.4s ${EASE}` : 'all .5s' }}>
          <div className="gold" style={{ fontSize: 13, letterSpacing: '.2em' }}>{w.weekday}</div>
          <div className="dd">{w.day}</div><div className="ss">{w.month}</div>
          <div className="tt">{w.lines[0]}<br />{w.lines[1]}</div>
        </div>
        <div className="rod b" id="rod2" style={{ top: pos, transition: tr }} />
        <div className="tassel" id="ts" style={{ transform: pos ? `translateY(${pos}px)` : undefined, transition: tr }}
             onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDragging(false)}>
          <div className="str" /><div className="bd" /><div className="fr" />
        </div>
        {!handGone && <div className="hand" id="hd">👆</div>}
      </div>
      <span className="hint" id="hint">{revealed ? d.revealText : en ? english.date.hint : 'ટેસલને નીચે ખેંચો'}</span>
      <div id="cd">
        <div><b>{left.d}</b><span>{en ? english.date.days : 'દિવસ'}</span></div>
        <div><b>{left.h}</b><span>{en ? english.date.hours : 'કલાક'}</span></div>
        <div><b>{left.m}</b><span>{en ? english.date.minutes : 'મિનિટ'}</span></div>
        <div><b>{left.s}</b><span>{en ? english.date.seconds : 'સેકંડ'}</span></div>
      </div>
      <a className="btn" target="_blank" rel="noopener noreferrer" href={gcal(w.calendar)}>{en ? english.date.calendar : '📅 કેલેન્ડરમાં ઉમેરો'}</a>
    </section>
  )
}
