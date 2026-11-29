import { benefits } from '../data/site'

const icons = {
  shield: <><path d="m12 2 8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-4Z" /><path d="m9 12 2 2 4-4" /></>,
  truck: <><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17.5" cy="18" r="2" /></>,
  spark: <><path d="M12 3a6 6 0 0 0-6 6c0 3 1.5 4.5 3 6v3h6v-3c1.5-1.5 3-3 3-6a6 6 0 0 0-6-6Z" /><path d="M9 21h6" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
}

export default function Benefits() {
  return (
    <section className="section benefits" id="beneficios">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">La experiencia TORFUMS</p>
          <h2>Más que un perfume, <span className="gold">una promesa</span></h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit" key={benefit.title} data-reveal>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {icons[benefit.icon]}
                </svg>
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
