import { useEffect, useState } from 'react'

/* Presentación breve: muestra el logo y se desvanece. Se puede omitir con un toque. */
export default function LogoIntro() {
  const [leaving, setLeaving] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const fade = setTimeout(() => setLeaving(true), 420)
    const finish = setTimeout(() => setDone(true), 1100)
    return () => {
      clearTimeout(fade)
      clearTimeout(finish)
    }
  }, [])

  if (done) return null

  return (
    <div
      className={`logo-intro${leaving ? ' is-leaving' : ''}`}
      aria-hidden="true"
      onClick={() => setDone(true)}
    >
      <div className="logo-intro-glow" />
      <img src="/logo.jpeg" alt="" width="900" height="900" />
    </div>
  )
}
