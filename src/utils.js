const q = (o) => new URLSearchParams(o).toString()

export const gcal = ({ title, start, end, location, details }) =>
  'https://calendar.google.com/calendar/render?' +
  q({ action: 'TEMPLATE', text: title, dates: `${start}/${end}`, ctz: 'Asia/Kolkata', location, ...(details ? { details } : {}) })

export const gmapsSearch = (query) => 'https://www.google.com/maps/search/?' + q({ api: 1, query })
export const gmapsDir = (destination) => 'https://www.google.com/maps/dir/?' + q({ api: 1, destination })

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

/** Types text one grapheme at a time (Gujarati-safe). Returns a cancel function. */
export function typeText(txt, onTick, onDone, speed = 170) {
  const seg = window.Intl && Intl.Segmenter
    ? Array.from(new Intl.Segmenter('gu', { granularity: 'grapheme' }).segment(txt), (s) => s.segment)
    : Array.from(txt)
  let i = 0
  const t = setInterval(() => {
    onTick(seg.slice(0, ++i).join(''))
    if (i >= seg.length) { clearInterval(t); onDone && onDone() }
  }, speed)
  return () => clearInterval(t)
}
