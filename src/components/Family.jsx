import Rv, { Lines } from './Rv'
import { english } from '../english'

export default function Family({ family, vinit, language }) {
  const en = language === 'en'
  return (
    <section id="fam">
      <Rv as="p" className="kicker">{en ? english.family.kicker : 'આશીર્વાદ અને સ્નેહ'}</Rv>
      {family.map((f, i) => (
        <Rv key={i} className="box">
          <p className="gold" style={{ fontSize: 13 }}>{f.label}</p>
          <h3>{f.heading}</h3>
          <p className="sm">
            <Lines lines={f.lines} />
            {f.bold && <><br /><b style={{ color: 'var(--wine)' }}>{f.bold}</b></>}
          </p>
        </Rv>
      ))}
      <Rv className="box">
        <p className="gold" style={{ fontSize: 13 }}>{en ? english.family.regards : '॥ વિનીત ॥'}</p>
        <p className="sm"><Lines lines={vinit.lines} /></p>
        <p className="gold" style={{ fontSize: 13, marginTop: 10 }}>{en ? english.family.affection : '॥ લિ. સ્નેહાધીન ॥'}</p>
        <p className="sm"><Lines lines={vinit.lines2} /></p>
      </Rv>
    </section>
  )
}
