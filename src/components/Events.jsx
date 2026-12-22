import { useCallback, useEffect, useRef, useState } from 'react'
import Rv from './Rv'
import { Gi } from './Icons'
import { english } from '../english'

export default function Events({ events, language }) {
  const car = useRef(null)
  const [active, setActive] = useState(0)

  const update = useCallback(() => {
    const el = car.current
    if (!el) return
    const c = el.scrollLeft + el.clientWidth / 2
    let best = 0, bd = 1e9
    Array.from(el.children).forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - c)
      if (dist < bd) { bd = dist; best = i }
    })
    setActive(best)
  }, [])

  useEffect(() => {
    const el = car.current
    let raf
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    el.addEventListener('scroll', onScroll)
    update()
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [update])

  const en = language === 'en'
  return (
    <section id="fest">
      <Rv as="p" className="kicker">{en ? english.events.kicker : 'શુભ અવસરનાં સુગંધી પુષ્પો'}</Rv>
      <Rv as="h2" style={{ fontSize: 28 }}>{en ? english.events.heading : 'લગ્નના કાર્યક્રમો'}</Rv>
      <div className="car" id="car" ref={car}>
        {events.map((ev, i) => (
          <div key={i} className={`card${active === i ? ' act' : ''}`}>
            <div className="ch">
              <span className="ic"><Gi id={ev.icon} /></span>
              <div className="wd">{ev.weekday}</div><div className="dn">{ev.day}</div><div className="mn">{ev.month}</div>
            </div>
            <div className="cbd">
              <h3 className={ev.small ? 's' : undefined}>{ev.title}</h3>
              <p className="sub">{ev.sub}</p>
              <div className="orn" style={{ '--ivory': '#123e3c', margin: '10px auto' }} />
              <div className="rows">
                {ev.rows.map(([ico, label, time], j) => (
                  <div key={j}><Gi id={ico} className="gi r" /><span>{label}</span><i /><b>{time}</b></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="dots" id="dots">{events.map((_, i) => <i key={i} className={active === i ? 'on' : undefined} />)}</div>
    </section>
  )
}
