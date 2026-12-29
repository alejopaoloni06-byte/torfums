import { memo, useEffect, useRef, useState } from 'react'
import { featuredProducts } from '../data/products'
import { formatMoney } from '../utils/format'
import { useCartActions } from '../context/CartContext'
import BottleArt from './BottleArt'

const slides = featuredProducts
const step = slides.length ? 360 / slides.length : 0
const OFFSET = -90

function ScrollCarousel() {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])
  const lineRef = useRef(null)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const { add } = useCartActions()

  useEffect(() => {
    let rafId = 0

    function apply() {
      rafId = 0
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // Si el carrusel esta lejos de la pantalla no hace falta recalcular nada.
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return

      const range = el.offsetHeight - window.innerHeight
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(range, 0))
      const progress = range > 0 ? passed / range : 0
      const rotation = -progress * step * Math.max(slides.length - 1, 0)

      for (let i = 0; i < slides.length; i += 1) {
        const node = itemRefs.current[i]
        if (!node) continue
        const angle = OFFSET + i * step + rotation
        node.style.transform = `rotate(${angle}deg) translateY(calc(-1 * var(--orbit-radius))) rotate(${-angle}deg)`
      }

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${progress})`
      }

      const nextIndex = slides.length
        ? Math.min(slides.length - 1, Math.round(progress * (slides.length - 1)))
        : 0
      if (nextIndex !== indexRef.current) {
        indexRef.current = nextIndex
        setIndex(nextIndex)
      }
    }

    function schedule() {
      if (!rafId) rafId = window.requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
    }
  }, [])

  const active = slides[index] || null

  function goTo(slideIndex) {
    const el = sectionRef.current
    if (!el || slides.length < 2) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const range = el.offsetHeight - window.innerHeight
    window.scrollTo({
      top: top + range * (slideIndex / (slides.length - 1)),
      behavior: 'smooth',
    })
  }

  return (
    <section className="scroll-carousel" id="destacados" ref={sectionRef} aria-label="Fragancias destacadas">
      <div className="scroll-carousel-sticky">
        <div className="container carousel-inner">
          <h1 className="carousel-title">TORFUMS</h1>
          <div className="carousel-head">
            <span className="carousel-counter">
              {String(index + 1).padStart(2, '0')} <i>/</i> {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <div className="carousel-body">
            <div className="carousel-copy" key={active?.id}>
              {active && (
                <>
                  <p className="product-family">{active.brand} · {active.sku}</p>
                  <h2>{active.name}</h2>
                  <p className="carousel-desc">{active.description || 'Consultá disponibilidad y detalles por WhatsApp.'}</p>
                  <p className="carousel-price">{formatMoney(active.price)}</p>
                  <div className="carousel-actions">
                    <button type="button" className="btn btn-gold" onClick={() => add(active)}>Agregar al carrito</button>
                    <a className="btn btn-ghost" href="#catalogo">Ver catálogo</a>
                  </div>
                </>
              )}
            </div>

            <div className="carousel-stage">
              <div className="carousel-orbit-ring carousel-orbit-ring-outer" aria-hidden="true" />
              <div className="carousel-orbit-ring carousel-orbit-ring-inner" aria-hidden="true" />
              <span className="carousel-stage-core" aria-hidden="true">TF</span>
              {slides.map((product, i) => (
                <div
                  key={product.id}
                  ref={(node) => { itemRefs.current[i] = node }}
                  className={`orbit-item${i === index ? ' is-active' : ''}`}
                >
                  <div className="orbit-bottle">
                    {product.image
                      ? <img src={product.image} alt="" width="220" height="293" decoding="async" draggable="false" />
                      : <BottleArt product={product} />}
                  </div>
                  <span className="orbit-label">{product.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-progress" role="group" aria-label="Ir a una fragancia destacada">
            {slides.map((product, i) => (
              <button
                key={product.id}
                type="button"
                className={`carousel-dot${i === index ? ' is-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Ir a ${product.name}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <div className="carousel-progress-line" aria-hidden="true">
            <span ref={lineRef} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(ScrollCarousel)
