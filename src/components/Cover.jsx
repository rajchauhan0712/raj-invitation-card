import { useRef } from 'react'
import Decor from './Decor'
import { clamp } from '../utils'
import { english } from '../english'
import seal from '../assets/seal.png'

export default function Cover({ coverDate, opened, gone, onOpen, language }) {
  const dori = useRef(null)
  const st = useRef({ dn: false, y0: 0 })
  const en = language === 'en'

  const back = () => {
    const el = dori.current
    el.style.transition = 'transform .5s cubic-bezier(.3,1.6,.5,1),opacity .8s'
    el.style.transform = ''
  }
  const down = (e) => {
    st.current = { dn: true, y0: e.clientY }
    dori.current.style.transition = 'none'
    dori.current.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!st.current.dn) return
    const d = clamp(e.clientY - st.current.y0, 0, 100)
    dori.current.style.transform = `translateY(${d}px)`
    if (d > 55) { st.current.dn = false; back(); onOpen() }
  }
  const up = () => { if (st.current.dn) { st.current.dn = false; back(); onOpen() } }
  const cancel = () => { st.current.dn = false; back() }

  return (
    <div id="cover" className={gone ? 'go' : ''}>
      <Decor />
      <div className="ct">
        <span style={{ fontSize: 12, opacity: 0.85 }}>{en ? english.cover.blessing1 : ' ॥ શ્રી પ્રાણનાથાય નમઃ ॥'}</span><br />
        {en ? english.cover.blessing2 : '॥ શ્રી અક્ષરાતીતાય નમઃ ॥'}<br />
      </div>
      <div className={`gate${opened ? ' open' : ''}`} id="book">
        <div className="gin">
          <div className="glow">
            <span>{en ? 'Raj' : 'રાજ'}<br /><em>{en ? '&' : 'સાથે'}</em><br />{en ? 'Meshwa' : 'મેશ્વા'}</span>
          </div>
          <div className="dl dd1" /><div className="dr2 dd1" />
        </div>
        <svg className="arcf2" viewBox="0 0 300 400" preserveAspectRatio="none">
          <path d="M0,400 V170 C0,140 20,125 40,120 C35,95 60,80 85,85 C85,55 115,35 150,0 C185,35 215,55 215,85 C240,80 265,95 260,120 C280,125 300,140 300,170 V400 Z" fill="none" stroke="#8c6a22" strokeWidth="9" vectorEffect="non-scaling-stroke" />
          <path d="M0,400 V170 C0,140 20,125 40,120 C35,95 60,80 85,85 C85,55 115,35 150,0 C185,35 215,55 215,85 C240,80 265,95 260,120 C280,125 300,140 300,170 V400 Z" fill="none" stroke="#fff0b8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <i className="fin" /><i className="pil pl" /><i className="pil pr" />
        <div className="dori" id="dori" ref={dori} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
          <div className="ln" /><div className="bd3" /><div className="fr3" /><span className="dh">{en ? english.cover.pull : '↓ દોરી ખેંચો'}</span>
        </div>
        <div className="seal"><img alt="R & M" src={seal} /></div>
      </div>
      <div className="cb"><span className="lbl">{en ? english.cover.invitation : 'શુભ લગ્ન પત્રિકા'}</span><span className="dt2">{coverDate}</span></div>
      <div id="tap">{en ? english.cover.openHint : 'દ્વારની દોરી ખેંચીને દ્વાર ખોલો'}</div>
    </div>
  )
}
