export default function Petals({ items }) {
  return (
    <div id="petals">
      {items.map((p) => (
        <i key={p.id} className="petal"
           style={{ left: `${p.left}vw`, '--dx': `${p.dx}px`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />
      ))}
    </div>
  )
}

let uid = 0
export const makePetals = (n) =>
  Array.from({ length: n }, () => ({
    id: ++uid,
    left: Math.random() * 100,
    dx: Math.random() * 120 - 60,
    dur: 4 + Math.random() * 4,
    delay: Math.random() * 2,
  }))
