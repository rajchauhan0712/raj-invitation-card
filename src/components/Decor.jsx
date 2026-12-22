import { Fragment, useMemo } from 'react'

const X = [4, 14, 25, 36, 47, 58, 69, 80, 91]

export default function Decor() {
  const sparks = useMemo(
    () => Array.from({ length: 16 }, () => ({ l: Math.random() * 96, t: 18 + Math.random() * 70, d: Math.random() * 2.4, du: 1.8 + Math.random() * 2 })),
    []
  )
  return (
    <div id="decor">
      {X.map((p, k) => {
        const n = 4 + ((k * 7) % 6)
        return (
          <div key={k} className="gs" style={{ left: `${p}%`, animationDelay: `-${k * 0.6}s`, animationDuration: `${3.4 + (k % 3)}s` }}>
            {Array.from({ length: n }, (_, i) => (i % 2 ? <i key={i} /> : <Fragment key={i}><i /><u /></Fragment>))}
          </div>
        )
      })}
      {sparks.map((s, i) => (
        <i key={i} className="sp" style={{ left: `${s.l}%`, top: `${s.t}%`, animationDelay: `-${s.d}s`, animationDuration: `${s.du}s` }} />
      ))}
    </div>
  )
}
