// All editable content lives here (same role as the $inv array in the PHP version).

export const invite = {
  // Handmade paper background: 'beige' | 'cream' | 'rose'  (preview with ?paper=beige)
  paper: 'rose',

  groom: 'ચિ. રાજ',
  bride: 'સૌ. કાં. મેશ્વા',
  invitationIntro: [
    'સ્નેહી સ્વજન,',
    'સહર્ષ ખુશાલી સાથે જણાવવાનું છે કે, શ્રી રાજશ્યામાજી ની અપાર મહેરથી અમ આંગણે શુભ લગ્ન પ્રસંગના મંગળ ગીતો ગવાય છે. ત્યારે રૂડા માંડવડે ચૌહાણ પરિવારનાં લાડકા દીકરાની કંકોત્રી લખાય છે.',
  ],
  groomParents: ['સુપૌત્ર: ગં. સ્વ. મંજુલાબેન તથા સ્વ. શ્રી શિવરામભાઈ ચૌહાણ', 'સુપુત્ર: અં. સૌ. નંદિનીબેન તથા શ્રી કમલેશભાઈ ચૌહાણ'],
  groomPlace: 'દેશ માં ગામ કુકમા, હાલે તુમસર (મહારાષ્ટ્ર)',
  brideParents: ['સુપૌત્રી: અં. સૌ. લીલાબેન તથા શ્રી મહેન્દ્રભાઈ રાઠોડ', 'સુપુત્રી: અં. સૌ. પીનાબેન તથા શ્રી સતીષભાઈ રાઠોડ'],
  bridePlace: 'દેશ માં ગામ મેઘપર, હાલ મુકામ સાણંદ (ગુજરાત)',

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

export const inviteEn = {
  ...invite,
  groom: 'Raj',
  bride: 'Meshwa',
  invitationIntro: [
    'Dear Family and Friends,',
    'With great joy, we share that, by the boundless grace of Shri Raj Shyamaji, auspicious wedding songs are resounding in our home. On this joyous occasion, we are delighted to present the wedding invitation for the beloved son of the Chauhan family.',
  ],
  groomParents: ['Grandson of Late Manjulaben and Late Shivrambhai Chauhan', 'Son of Nandiniben and Kamleshbhai Chauhan'],
  groomPlace: 'Native of Kukma · Currently in Tumsar, Maharashtra',
  brideParents: ['Granddaughter of Leelaben and Mahendrabhai Rathod', 'Daughter of Pinaben and Satishbhai Rathod'],
  bridePlace: 'Native of Meghpar · Currently in Sanand, Gujarat',
  coverDate: '02 · 03 · 2027',
  revealText: 'See you on March 2, 2027! 🎉',
  wedding: {
    ...invite.wedding,
    weekday: 'Tuesday',
    day: '02',
    month: 'March 2027',
    lines: ['Maha Vad 10 · Vikram Samvat 2083', 'Hastmelap at 4:00 PM'],
  },
  venue: {
    ...invite.venue,
    name: 'Jaldhara Party Plot',
    address: ['Kolat Road, Krishnanagar Society,', 'Sanand, Ahmedabad District, Gujarat 382110'],
    copy: 'Jaldhara Party Plot, Kolat Road, Krishnanagar Society, Sanand, Ahmedabad District, Gujarat 382110',
  },
  events: [
    {
      ...invite.events[0],
      weekday: 'Sunday',
      day: '28',
      month: 'February 2027',
      title: 'Auspicious Ceremonies',
      sub: 'Maha Vad 8 · Vikram Samvat 2083',
      rows: [['samorta', 'Samorta Ceremony', '7:00 PM'], ['ganesh', 'Ganesh Sthapana', '8:00 PM'], ['pithi', 'Pithi Ceremony', '8:30 PM']],
    },
    {
      ...invite.events[1],
      weekday: 'Monday',
      day: '01',
      month: 'March 2027',
      title: 'Mandap · Grah Shanti · Raas Garba',
      sub: 'Maha Vad 9 · Vikram Samvat 2083',
      rows: [['mandap', 'Mandap Ropan', '8:30 AM'], ['grah', 'Grah Shanti', '10:15 AM'], ['garba', 'Raas Garba', '8:00 PM']],
    },
    {
      ...invite.events[2],
      weekday: 'Tuesday',
      day: '02',
      month: 'March 2027',
      title: 'Varghodo · Hastmelap',
      sub: 'Maha Vad 10 · Auspicious Wedding Day',
      rows: [['varghodo', 'Wedding Procession', '3:00 PM'], ['hasta', 'Hastmelap Ceremony', '4:00 PM']],
    },
  ],
  family: [
    {
      label: 'With love from the maternal family',
      heading: 'Grandmother and Uncle',
      lines: ['Late Kantaben Purushottambhai Tank', 'and Ashokbhai Purushottambhai Tank'],
    },
    {
      label: 'A loving invitation',
      heading: 'Please join us for our brother’s wedding',
      lines: ['Khushi Kunjkumar Shah', 'Kunjkumar Hiteshbhai Shah'],
      bold: 'and Kashish, Aradhya, Romanshi and Rudra',
    },
  ],
  vinit: {
    lines: ['Mr. Kamleshbhai Shivrambhai Chauhan', 'Mrs. Nandiniben Kamleshbhai Chauhan'],
    lines2: ['Mr. Vineshbhai · Mrs. Harshaben Chauhan', 'Mr. Dineshbhai · Mrs. Bhavnaben Chauhan'],
  },
  reception: {
    ...invite.reception,
    kicker: 'Blessings Ceremony and Dinner',
    title: 'Raj and Meshwa',
    intro: 'You and your family are warmly invited to join us for dinner as we celebrate our wedding.',
    date: 'Sunday, March 7, 2027',
    time: 'From 8:00 PM until late',
    place: ['Balaji Lawn, Station Road,', 'Tumsar, Maharashtra'],
    calendar: {
      ...invite.reception.calendar,
      title: 'Raj & Meshwa - Blessings Ceremony and Dinner',
    },
  },
}
