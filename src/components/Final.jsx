import Rv from './Rv'
import mandap from '../assets/mandap.png'

export default function Final() {
  return (
    <section className="final" id="end">
      <img className="mand sm1" alt="" src={mandap} />
      <Rv as="h2" style={{ fontSize: 26 }}>આપની હાજરી અમને પ્રેમથી ભીંજવશે</Rv>
      <div className="orn" style={{ '--ivory': '#5a1727' }} />
      <Rv as="p" className="sm">અમારી હાર્દિક ભાવના હોવા છતાં આપને રૂબરૂ મળી ન શકાયું હોય તો આ કંકોત્રીને રૂબરૂ મળ્યા તુલ્ય સમજી શુભ અવસર પર પધારવા કૃપા કરશો.</Rv>
      <Rv as="p" style={{ marginTop: 18, fontFamily: 'var(--g)', color: 'var(--gold2)' }}>શ્રીમતી મંજુલાબેન શિવરામભાઈ ચૌહાણ તથા<br />સમસ્ત ચૌહાણ પરિવારનાં પ્રેમ પ્રણામ</Rv>
      <Rv as="p" style={{ marginTop: 22, fontSize: 13, opacity: 0.8 }}>॥ શ્રી પ્રાણનાથાય નમઃ ॥</Rv>
    </section>
  )
}
