import { useState } from 'react'
import Rv, { Lines } from './Rv'
import { gmapsDir, gmapsSearch } from '../utils'
import { english } from '../english'

export default function Location({ venue, language }) {
  const [copied, setCopied] = useState(false)
  const en = language === 'en'
  const copy = (e) => {
    e.preventDefault()
    const ok = () => setCopied(true)
    try { navigator.clipboard.writeText(venue.copy).then(ok, ok) } catch { ok() }
  }
  return (
    <section id="loc">
      <Rv as="p" className="kicker">{en ? english.location.kicker : 'શુભ લગ્ન સ્થળ'}</Rv>
      <Rv as="h2" style={{ fontSize: 28 }}>{en ? english.location.heading : 'કેવી રીતે પહોંચશો'}</Rv>
      <a className="mapcard" target="_blank" rel="noopener noreferrer" href={gmapsSearch(venue.query)}>
        <svg viewBox="0 0 320 190">
          <rect width="320" height="190" fill="#f4ead6" />
          <path d="M0 130 Q80 100 160 120 T320 90" stroke="#fff" strokeWidth="14" fill="none" />
          <path d="M60 0 L90 190" stroke="#fff" strokeWidth="9" />
          <path d="M230 0 L200 190" stroke="#fff" strokeWidth="9" />
          <ellipse cx="260" cy="40" rx="42" ry="22" fill="#cfe3dd" />
          <path className="route" d="M40 170 Q90 120 150 125 T250 70" stroke="#14524a" strokeWidth="3" fill="none" />
          <g className="pin"><path d="M250 68 c-14-18-14-34 0-34 s14 16 0 34z" fill="#14524a" /><circle cx="250" cy="48" r="5" fill="#fff9ed" /></g>
        </svg>
        <div style={{ padding: 10, fontSize: 12, background: '#fffdf6' }}>{en ? english.location.map : 'નકશો ખોલવા ટેપ કરો'}</div>
      </a>
      <Rv as="h3">{venue.name}</Rv>
      <Rv as="p" className="sm" id="addr"><Lines lines={venue.address} /></Rv>
      <div style={{ marginTop: 12 }}>
        <a className="btn" target="_blank" rel="noopener noreferrer" href={gmapsDir(venue.query)}>{en ? english.location.directions : '➤ દિશા મેળવો'}</a>
        <a className="btn o" href="#loc" id="cp" onClick={copy}>{copied ? (en ? english.location.copied : 'કૉપી થયું ✓') : (en ? english.location.copy : 'એડ્રેસ કૉપી કરો')}</a>
      </div>
    </section>
  )
}
