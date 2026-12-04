// Hidden SVG sprite. Use with <svg className="gi"><use href="#i-ganesh" /></svg>
export default function Icons() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="i-samorta" viewBox="0 0 48 48"><path d="M7 12Q24 42 41 12" /><circle cx="12" cy="20" r="2.6" /><circle cx="17" cy="27" r="2.6" /><circle cx="24" cy="30" r="2.6" /><circle cx="31" cy="27" r="2.6" /><circle cx="36" cy="20" r="2.6" /><circle cx="24" cy="38" r="3.5" /><path d="M24 41v5" /></symbol>
        <symbol id="i-ganesh" viewBox="0 0 48 48"><path d="M18 12L21 6L24 10L27 6L30 12Z" /><path d="M17 15Q24 11 31 15L30 28Q24 32 18 28Z" /><path d="M17 16Q5 14 6 26Q8 35 17 30" /><path d="M31 16Q43 14 42 26Q40 35 31 30" /><path d="M24 20V35Q24 41 29 40" /><path d="M19 30Q16 34 20 37" /><circle cx="20.5" cy="21" r="1" /><circle cx="27.5" cy="21" r="1" /></symbol>
        <symbol id="i-pithi" viewBox="0 0 48 48"><path d="M9 26H39Q39 41 24 41Q9 41 9 26Z" /><path d="M13 26Q24 12 35 26" /><path d="M24 12Q28 8 32 9Q30 14 24 12Z" /><path d="M8 17L11 20M40 17L37 20M24 3V7" /></symbol>
        <symbol id="i-mandap" viewBox="0 0 48 48"><path d="M9 19Q24 1 39 19" /><path d="M7 19H41" /><path d="M12 19V43M36 19V43" /><path d="M7 43H41" /><path d="M18 43V32Q24 25 30 32V43" /><path d="M24 7V3" /></symbol>
        <symbol id="i-grah" viewBox="0 0 48 48"><path d="M11 33H37L33 43H15Z" /><path d="M24 6Q33 16 27 23Q32 23 29 30Q24 34 19 30Q15 25 21 21Q16 16 24 6Z" /></symbol>
        <symbol id="i-garba" viewBox="0 0 48 48"><path d="M17 23Q9 32 17 41H31Q39 32 31 23Z" /><path d="M19 23V19H29V23" /><circle cx="20" cy="31" r="1.6" /><circle cx="28" cy="31" r="1.6" /><circle cx="24" cy="36" r="1.6" /><path d="M24 17Q29 11 24 5Q19 11 24 17Z" /></symbol>
        <symbol id="i-varghodo" viewBox="0 0 48 48"><path d="M13 42Q13 29 20 23L18 11L24 15Q29 12 34 17Q39 23 37 29L42 33L35 35Q31 33 31 37V42" /><circle cx="30" cy="20" r="1.3" /><path d="M20 23Q15 25 14 31M21 18L16 20" /></symbol>
        <symbol id="i-hasta" viewBox="0 0 48 48"><circle cx="18" cy="29" r="10" /><circle cx="30" cy="29" r="10" /><path d="M24 14Q20 7 15 10Q13 14 24 21Q35 14 33 10Q28 7 24 14Z" /></symbol>
      </defs>
    </svg>
  )
}

export const Gi = ({ id, className = 'gi' }) => (
  <svg className={className}><use href={`#i-${id}`} /></svg>
)
