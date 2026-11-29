import { useEffect, useState } from 'react'

/* Presentación: muestra el logo en grande y se desvanece lentamente. */
export default function LogoIntro() {
  const [leaving, setLeaving] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const fade = setTimeout(() => setLeaving(true), 800)
    const finish = setTimeout(() => setDone(true), 2800)
    return () => {
      clearTimeout(fade)
      clearTimeout(finish)
    }
  }, [])

  if (done) return null

  return (
    <div className={`logo-intro${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="logo-intro-glow" />
      <img src="/logo.jpeg" alt="" />
    </div>
  )
}
