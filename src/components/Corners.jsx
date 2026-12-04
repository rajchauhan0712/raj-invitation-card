const Corner = () => (
  <svg viewBox="0 0 90 90">
    <path d="M4 4 H50 M4 4 V50" stroke="#b8923f" strokeWidth="2" fill="none" />
    <path d="M12 12 Q40 14 44 40 Q16 38 12 12z" fill="#6e1f2f" />
    <circle cx="18" cy="18" r="3" fill="#e3c779" />
  </svg>
)
export default function Corners() {
  return ['c1', 'c2', 'c3', 'c4'].map((c) => <div key={c} className={`corner ${c}`}><Corner /></div>)
}
