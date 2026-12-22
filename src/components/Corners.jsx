const Corner = () => (
  <svg viewBox="0 0 90 90" aria-hidden="true">
    <path d="M4 4 H50 M4 4 V50" stroke="#b88a45" strokeWidth="2" fill="none" />
  </svg>
)
export default function Corners() {
  return ['c1', 'c2', 'c3', 'c4'].map((c) => <div key={c} className={`corner ${c}`}><Corner /></div>)
}
