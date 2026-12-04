import { useEffect, useRef, useState } from 'react'

/** Fade/blur-in on scroll. <Rv as="p" className="sm">…</Rv> */
export default function Rv({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSeen(true)), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`${className} rv${seen ? ' in' : ''}`.trim()} {...rest}>{children}</Tag>
}

/** Renders ['line 1','line 2'] as line 1<br/>line 2 */
export const Lines = ({ lines }) =>
  lines.map((l, i) => (
    <span key={i}>{l}{i < lines.length - 1 && <br />}</span>
  ))
