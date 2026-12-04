// All editable content lives here (same role as the $inv array in the PHP version).

export const invite = {
  // Handmade paper background: 'beige' | 'cream' | 'rose'  (preview with ?paper=beige)
  paper: 'rose',

  groom: 'ચિ. રાજ',
  bride: 'સૌ. કાં. મેશ્વા',
  groomParents: ['સુપૌત્ર: ગં. સ્વ. મંજુલાબેન તથા સ્વ. શ્રી શિવરામભાઈ ચૌહાણ', 'સુપુત્ર: અં. સૌ. નંદિનીબેન તથા શ્રી કમલેશભાઈ ચૌહાણ'],
  groomPlace: 'દેશ માં ગામ કુકમા, હાલે તુમસર (મહારાષ્ટ્ર)',
  brideParents: ['સુપૌત્રી: અં. સૌ. લીલાબેન તથા શ્રી મહેન્દ્રભાઈ રાઠોડ', 'સુપુત્રી: અં. સૌ. પીનાબેન તથા શ્રી સતીષભાઈ રાઠોડ'],
  bridePlace: 'દેશ માં ગામ મેઘેપર, હાલ મુકામ સાણંદ (ગુજરાત)',

  // 2 Mar 2027, 16:00 IST  (= 10:30 UTC) – drives the countdown
  weddingTs: Date.UTC(2027, 2, 2, 10, 30),
  coverDate: '૦૨ · ૦૩ · ૨૦૨૭',
  revealText: 'મળીએ ૨ માર્ચ ૨૦૨૭ ના રોજ 🎉',

  wedding: {
    weekday: 'મંગળવાર', day: '૦૨', month: 'માર્ચ ૨૦૨૭',
    lines: ['મહા વદ ૧૦ · સંવત ૨૦૮૩', 'હસ્તમેળાપ સાંજે ૪ વાગ્યે'],
    calendar: {
      title: 'Raj weds Meshwa - Wedding', start: '20270302T160000', end: '20270302T200000',
      location: 'Jaldhara Party Plot, Kolat Road, Krishnanagar Society, Sanand, Gujarat 382110',
      details: 'Raj & Meshwa wedding - Hastmelap at 4 PM',
    },
  },

  venue: {
    name: 'જલધારા પાર્ટી પ્લોટ',
    address: ['કોલટ રોડ, કૃષ્ણનગર સોસાયટી,', 'સાણંદ, જિ. અમદાવાદ, ગુજરાત – ૩૮૨૧૧૦'],
    copy: 'જલધારા પાર્ટી પ્લોટ, કોલટ રોડ, કૃષ્ણનગર સોસાયટી, સાણંદ, જિ. અમદાવાદ, ગુજરાત – ૩૮૨૧૧૦',
    query: 'Jaldhara Party Plot Kolat Road Krishnanagar Society Sanand Gujarat 382110',
  },

  // icon = symbol id from the SVG sprite (components/Icons.jsx)
  events: [
    { icon: 'ganesh', weekday: 'રવિવાર', day: '૨૮', month: 'ફેબ્રુઆરી ૨૦૨૭', title: 'માંગલિક કાર્યક્રમ', small: false, sub: 'મહા વદ ૮ · સંવત ૨૦૮૩',
      rows: [['samorta', 'સમોરતા', 'સાંજે ૭'], ['ganesh', 'ગણેશ સ્થાપના', 'સાંજે ૮'], ['pithi', 'પીઠી', 'સાંજે ૮:૩૦']] },
    { icon: 'garba', weekday: 'સોમવાર', day: '૦૧', month: 'માર્ચ ૨૦૨૭', title: 'મંડપ · ગ્રહશાંતિ · રાસ ગરબા', small: true, sub: 'મહા વદ ૯ · સંવત ૨૦૮૩',
      rows: [['mandap', 'મંડપ રોપણ', 'સવારે ૮:૩૦'], ['grah', 'ગ્રહશાંતિ', 'સવારે ૧૦:૧૫'], ['garba', 'રાસ ગરબા', 'રાત્રે ૮']] },
    { icon: 'varghodo', weekday: 'મંગળવાર', day: '૦૨', month: 'માર્ચ ૨૦૨૭', title: 'વરઘોડો · હસ્તમેળાપ', small: false, sub: 'મહા વદ ૧૦ · શુભ લગ્નતિથિ',
      rows: [['varghodo', 'વરઘોડો', 'બપોરે ૩'], ['hasta', 'હસ્તમેળાપ', 'સાંજે ૪']] },
  ],

  family: [
    { label: '॥ રૂડું મામેરું શોભાવશે ॥', heading: 'નાની મા અને મામા',
      lines: ['ગં. સ્વ. કાન્તાબેન પુરુષોત્તમભાઈ ટાંક', 'અને મામા શ્રી અશોકભાઈ પુરુષોત્તમભાઈ ટાંક'] },
    { label: '॥ મીઠો ટહુકો ॥', heading: 'અમારા ભાઈનાં લગ્નમાં જરૂરથી પધારશો',
      lines: ['અં. સૌ. ખુશી કુંજકુમાર શાહ', 'શ્રી કુંજકુમાર હિતેશભાઈ શાહ'], bold: 'તેમજ કશિશ, આરાધ્યા, રોમાંશી, રુદ્ર' },
  ],
  vinit: {
    lines: ['શ્રી કમલેશભાઈ શિવરામભાઈ ચૌહાણ', 'અં. સૌ. નંદિનીબેન કમલેશભાઈ ચૌહાણ'],
    lines2: ['શ્રી વિનેશભાઈ · અં. સૌ. હર્ષાબેન ચૌહાણ', 'શ્રી દિનેશભાઈ · અં. સૌ. ભાવનાબેન ચૌહાણ'],
  },

  reception: {
    kicker: 'આશીર્વાદ સમારોહ તેમજ સ્વરુચિ ભોજ',
    title: 'ચિ. રાજ સંગ સૌ. કાં. મેશ્વા',
    intro: 'નાં શુભ લગ્ન પ્રસંગે આયોજિત સ્વરુચિ ભોજમાં સહપરિવારની ઉપસ્થિતિ પ્રાર્થનીય છે.',
    date: 'રવિવાર, તા. ૦૭-૦૩-૨૦૨૭',
    time: 'રાત્રે ૮:૦૦ થી આપના આગમન સુધી.',
    place: ['બાલાજી લોન, સ્ટેશન રોડ,', 'તુમસર (મહારાષ્ટ્ર).'],
    query: 'Balaji Lawn Station Road Tumsar Maharashtra',
    calendar: {
      title: 'Raj & Meshwa - Aashirwad Samaroh & Swaruchi Bhoj', start: '20270307T200000', end: '20270307T230000',
      location: 'Balaji Lawn, Station Road, Tumsar, Maharashtra',
    },
  },
}
