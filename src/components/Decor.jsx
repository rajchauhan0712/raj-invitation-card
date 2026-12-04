import { Fragment, useMemo } from 'react'

const ROSES = [
  [150, { left: -45, bottom: -40 }, -10, 0, 3], [95, { left: 60, bottom: -30 }, 20, 1.5, 2], [70, { left: -15, bottom: 90 }, -30, 2.5, 2],
  [150, { right: -45, bottom: -40 }, 10, 0, 3], [95, { right: 60, bottom: -30 }, -20, 1.5, 2], [70, { right: -15, bottom: 90 }, 30, 2.5, 2],
  [80, { left: -28, top: '55%' }, 0, 3, 1], [80, { right: -28, top: '48%' }, 0, 3, 1],
]

const Rose = ({ s, pos, r, bl, z }) => (
  <div className="rs" style={{ width: s, height: s, ...pos, '--r': `${r}deg`, filter: `blur(${bl}px)`, zIndex: z }}>
    <svg viewBox="0 0 100 100">
      <ellipse cx="14" cy="60" rx="22" ry="9" fill="#4d7a45" transform="rotate(-30 14 60)" />
      <ellipse cx="88" cy="58" rx="22" ry="9" fill="#5b8a50" transform="rotate(25 88 58)" />
      <circle cx="50" cy="50" r="42" fill="#b3274d" />
      <circle cx="50" cy="50" r="34" fill="#d04468" />
      <circle cx="50" cy="50" r="25" fill="#e0607f" />
      <path d="M50 50m-4 0a4 4 0 1 1 8 0a9 9 0 1 1-16 0a14 14 0 1 1 28 0a19 19 0 1 1-38 0a24 24 0 1 1 48 0" stroke="#8c1738" strokeWidth="2" fill="none" />
      <path d="M30 30q20-14 40 0" stroke="#f9b2c2" strokeWidth="2.5" fill="none" opacity=".7" />
    </svg>
  </div>
)

const X = [4, 14, 25, 36, 47, 58, 69, 80, 91]

export default function Decor() {
  const sparks = useMemo(
    () => Array.from({ length: 16 }, () => ({ l: Math.random() * 96, t: 18 + Math.random() * 70, d: Math.random() * 2.4, du: 1.8 + Math.random() * 2 })),
    []
  )
  return (
    <div id="decor">
      {ROSES.map(([s, pos, r, bl, z], i) => <Rose key={i} s={s} pos={pos} r={r} bl={bl} z={z} />)}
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
