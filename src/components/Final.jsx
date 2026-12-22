import { useState } from 'react'
import Rv from './Rv'
import { english } from '../english'
import mandap from '../assets/mandap.png'

const RSVP_NUMBER = '917020470750'
const RSVP_WEB_APP_URL = (import.meta.env.VITE_RSVP_WEB_APP_URL || '').trim()
const canSubmitRsvp = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(RSVP_WEB_APP_URL)

export default function Final({ language }) {
  const en = language === 'en'
  const [formOpen, setFormOpen] = useState(false)
  const [attending, setAttending] = useState('yes')
  const rsvpMessage = en
    ? 'Hello, I’m happy to confirm my attendance at Raj and Meshwa’s wedding. Thank you for the invitation!'
    : 'નમસ્તે, હું રાજ અને મેશ્વાના લગ્નમાં મારી હાજરીની પુષ્ટિ કરું છું. નિમંત્રણ બદલ આભાર!'
  const rsvpUrl = `https://wa.me/${RSVP_NUMBER}?text=${encodeURIComponent(rsvpMessage)}`

  return (
    <section className="final" id="end">
      <img className="mand sm1" alt="" src={mandap} />
      <Rv as="h2" style={{ fontSize: 26 }}>{en ? english.final.heading : 'આપની હાજરી અમને પ્રેમથી ભીંજવશે'}</Rv>
      <div className="orn" style={{ '--ivory': '#123e3c' }} />
      <Rv as="p" className="sm">{en ? english.final.message : 'અમારી હાર્દિક ભાવના હોવા છતાં આપને રૂબરૂ મળી ન શકાયું હોય તો આ કંકોત્રીને રૂબરૂ મળ્યા તુલ્ય સમજી શુભ અવસર પર પધારવા કૃપા કરશો.'}</Rv>
      <Rv as="p" style={{ marginTop: 18, fontFamily: 'var(--g)', color: 'var(--gold2)' }}>{en ? english.final.regards : <>શ્રીમતી મંજુલાબેન શિવરામભાઈ ચૌહાણ તથા<br />સમસ્ત ચૌહાણ પરિવારનાં પ્રેમ પ્રણામ</>}</Rv>
      <button className="btn rsvp" type="button" aria-expanded={formOpen} aria-controls="rsvp-form" onClick={() => setFormOpen((open) => !open)}>
        {formOpen ? (en ? 'Close form' : 'ફોર્મ બંધ કરો') : (en ? english.final.rsvp : 'હાજરીની પુષ્ટિ કરો')}
      </button>
      {formOpen && (
        <div className="rsvp-form" id="rsvp-form">
          <h3>{en ? english.final.formHeading : 'હાજરીની માહિતી'}</h3>
          <form action={canSubmitRsvp ? RSVP_WEB_APP_URL : undefined} method="post" target="_blank">
            <label className="rsvp-trap" aria-hidden="true">
              Leave this field empty
              <input name="website" tabIndex="-1" autoComplete="off" />
            </label>
            <label>
              {en ? english.final.guestName : 'તમારું નામ'}
              <input name="guestName" type="text" autoComplete="name" minLength="2" maxLength="100" required />
            </label>
            <label>
              {en ? english.final.guestMobile : 'મોબાઈલ નંબર'}
              <span className="rsvp-phone-input">
                <span aria-hidden="true">+91</span>
                <input name="guestMobile" type="tel" inputMode="numeric" autoComplete="tel-national" minLength="10" maxLength="10" pattern="[6-9][0-9]{9}" placeholder="9876543210" aria-label={en ? '10-digit mobile number' : '૧૦ અંકનો મોબાઈલ નંબર'} required />
              </span>
            </label>
            <label>
              {en ? english.final.attendance : 'શું આપ પધારશો?'}
              <select name="attendance" value={attending} onChange={(event) => setAttending(event.target.value)} required>
                <option value="yes">{en ? 'Yes, I’ll attend' : 'હા, અમે પધારીશું'}</option>
                <option value="no">{en ? 'Sorry, I can’t attend' : 'માફ કરશો, અમે પધારી શકીશું નહીં'}</option>
              </select>
            </label>
            {attending === 'yes' && (
              <label>
                {en ? english.final.guestCount : 'કુલ કેટલા મહેમાનો?'}
                <input name="guestCount" type="number" min="1" max="100" defaultValue="1" required />
              </label>
            )}
            <label>
              {en ? english.final.note : 'સંદેશ (વૈકલ્પિક)'}
              <textarea name="message" maxLength="500" rows="3" />
            </label>
            <p className="rsvp-notice" role={canSubmitRsvp ? 'note' : 'status'}>
              {canSubmitRsvp ? (en ? english.final.notice : 'આપનો જવાબ અને મોબાઈલ નંબર લગ્નના મહેમાન યાદીમાં ઉમેરાશે.') : (
                <>
                  {en ? 'Online submission is not connected yet, so this form cannot save your response and Submit is disabled. Please RSVP on ' : 'ઓનલાઇન જવાબની સુવિધા હજી જોડાઈ નથી, તેથી ફોર્મ જવાબ સાચવી શકતું નથી અને મોકલવાનું બટન બંધ છે. WhatsApp પર જવાબ આપો: '}
                  <a href={rsvpUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
                </>
              )}
            </p>
            <button className="btn rsvp-submit" type="submit" disabled={!canSubmitRsvp}>
              {en ? english.final.submit : 'જવાબ મોકલો'}
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
