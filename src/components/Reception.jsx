import Rv, { Lines } from './Rv'
import { gcal, gmapsDir } from '../utils'
import { english } from '../english'

export default function Reception({ r, language }) {
  const en = language === 'en'
  return (
    <section id="rec">
      <Rv className="rec">
        <p className="kicker" style={{ color: 'var(--gold2)' }}>{r.kicker}</p>
        <h2 style={{ color: 'var(--gold2)', fontSize: 24 }}>{r.title}</h2>
        <div className="orn" style={{ '--ivory': '#123e3c' }} />
        <p className="sm" style={{ color: '#f3dcc6' }}>{r.intro}</p>
        <p className="dd2">{r.date}</p>
        <p className="sm" style={{ color: 'var(--gold2)' }}>{r.time}</p>
        <p className="sm" style={{ color: '#f3dcc6', marginTop: 12 }}>
          <b style={{ color: 'var(--gold2)' }}>{en ? english.reception.venue : 'સ્થળ :'}</b><br /><Lines lines={r.place} />
        </p>
        <div style={{ marginTop: 14 }}>
          <a className="btn g" target="_blank" rel="noopener noreferrer" href={gmapsDir(r.query)}>{en ? english.reception.directions : '➤ દિશા મેળવો'}</a>
          <a className="btn g o" target="_blank" rel="noopener noreferrer" href={gcal(r.calendar)}>{en ? english.reception.calendar : '📅 કેલેન્ડરમાં ઉમેરો'}</a>
        </div>
      </Rv>
    </section>
  )
}
