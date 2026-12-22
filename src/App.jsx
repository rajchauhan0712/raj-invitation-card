import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { invite, inviteEn } from './data'
import Icons from './components/Icons'
import LanguageToggle from './components/LanguageToggle'
import Cover from './components/Cover'
import Petals, { makePetals } from './components/Petals'
import Corners from './components/Corners'
import Hero from './components/Hero'
import SaveTheDate from './components/SaveTheDate'
import Events from './components/Events'
import Family from './components/Family'
import Location from './components/Location'
import Reception from './components/Reception'
import Final from './components/Final'

const PAPERS = ['beige', 'cream', 'rose']

/** Deters casual inspecting (right-click, F12, view-source). Cannot truly hide client code. */
function useProtect(enabled) {
  useEffect(() => {
    if (!enabled) return
    const stop = (e) => { e.preventDefault(); return false }
    const key = (e) => {
      const k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey
      if (e.keyCode === 123 || (c && e.shiftKey && 'ijc'.includes(k)) || (c && 'us'.includes(k)) || (e.metaKey && e.altKey && 'iuj'.includes(k))) stop(e)
    }
    document.addEventListener('contextmenu', stop)
    document.addEventListener('dragstart', stop)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('contextmenu', stop)
      document.removeEventListener('dragstart', stop)
      document.removeEventListener('keydown', key)
    }
  }, [enabled])
}

export default function App() {
  const [language, setLanguage] = useState('en')
  const d = language === 'en' ? inviteEn : invite
  const qp = new URLSearchParams(window.location.search).get('paper')
  const paper = PAPERS.includes(qp) ? qp : d.paper

  const [opened, setOpened] = useState(false)   // gate opens
  const [gone, setGone] = useState(false)       // cover fades away
  const [petals, setPetals] = useState([])

  useProtect(true)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'en'
      ? 'Raj & Meshwa · Wedding Invitation'
      : 'રાજ સાથે મેશ્વા · લગ્ન નિમંત્રણ'
  }, [language])

  useLayoutEffect(() => {
    document.body.classList.add(`paper-${paper}`)
    return () => document.body.classList.remove(`paper-${paper}`)
  }, [paper])

  useEffect(() => { document.body.classList.toggle('lock', !gone) }, [gone])

  const burst = useCallback((n) => {
    const items = makePetals(n)
    setPetals((p) => [...p, ...items])
    setTimeout(() => setPetals((p) => p.filter((x) => !items.includes(x))), 9000)
  }, [])

  const open = useCallback(() => {
    if (opened) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setOpened(true)
    burst(25)
    setTimeout(() => setGone(true), 1300)
  }, [opened, burst])

  return (
    <>
      <Icons />
      <LanguageToggle language={language} onChange={setLanguage} />
      <Cover coverDate={d.coverDate} opened={opened} gone={gone} onOpen={open} language={language} />
      <Petals items={petals} />
      <Corners />
      <Hero d={d} start={gone} language={language} />
      <SaveTheDate d={d} onReveal={() => burst(40)} language={language} />
      <Events events={d.events} language={language} />
      <Family family={d.family} vinit={d.vinit} language={language} />
      <Location venue={d.venue} language={language} />
      <Reception r={d.reception} language={language} />
      <Final language={language} />
    </>
  )
}
