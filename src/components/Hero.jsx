import { useEffect, useState } from 'react'
import Rv, { Lines } from './Rv'
import { typeText } from '../utils'
import logo from '../assets/logo.png'

export default function Hero({ d, start }) {
  const [n1, setN1] = useState('')
  const [n2, setN2] = useState('')
  const [p1, setP1] = useState(false)
  const [p2, setP2] = useState(false)

  useEffect(() => {
    if (!start) return
    let c1, c2, to
    c1 = typeText(d.groom, setN1, () => {
      setP1(true)
      to = setTimeout(() => { c2 = typeText(d.bride, setN2, () => setP2(true)) }, 400)
    })
    return () => { c1 && c1(); c2 && c2(); clearTimeout(to) }
  }, [start, d.groom, d.bride])

  return (
    <section id="s1">
      <div className="arch">
        <img className="logo" alt="R & M" src={logo} />
        <Rv as="p" className="sm" style={{ color: 'var(--wine)', fontWeight: 500 }}>॥ શ્રી પ્રાણનાથાય નમઃ ॥</Rv>
        <Rv as="p" className="sm" style={{ color: 'var(--wine)', fontWeight: 500 }}>॥ શ્રી રાજ શ્યામાજી સહાય ॥</Rv>
        

        ॥ શ્રી પ્રાણનાથાય નમઃ ॥
        <Rv as="p" style={{ marginTop: 22, fontSize: 13, opacity: 0.8 }}></Rv>
        <p className="kicker" style={{ marginTop: 10 }}>પ્રણામ</p>
        <Rv as="p" className="sm">પ્રભુતામાં પગલાં માંડે, શ્યામાજી તારા બાળ,<br />સઘળું સોંપ્યું તુજને, ધણી લેજો તમે સંભાળ.</Rv>
        <div className="orn" />
        <h1 className="names" id="n1" aria-label={d.groom}>{n1}</h1>
        <p className="sm" style={{ opacity: p1 ? 1 : 0, transition: 'opacity 1s' }}>
          <Lines lines={d.groomParents} /><br /><span className="gold">{d.groomPlace}</span>
        </p>
        <p className="gold" style={{ fontSize: 24, margin: '6px 0', fontFamily: 'var(--g)', fontWeight: 600 }}>સાથે</p>
        <h1 className="names" id="n2" aria-label={d.bride}>{n2}</h1>
        <p className="sm" style={{ opacity: p2 ? 1 : 0, transition: 'opacity 1s' }}>
          <Lines lines={d.brideParents} /><br /><span className="gold">{d.bridePlace}</span>
        </p>
        <Rv as="p" className="sm" style={{ marginTop: 16 }}>શુભ લગ્નપ્રસંગે આપને સહકુટુંબ ભાવભર્યું નિમંત્રણ છે.</Rv>
      </div>
      <div className="arrow">⌄</div>
    </section>
  )
}
