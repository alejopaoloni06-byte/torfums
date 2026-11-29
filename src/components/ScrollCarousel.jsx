import { useEffect, useRef, useState } from 'react'
import { featuredProducts } from '../data/products'
import { formatMoney } from '../utils/format'
import { useCart } from '../context/CartContext'
import BottleArt from './BottleArt'

const slides = featuredProducts
const step = slides.length ? 360 / slides.length : 0
const OFFSET = -90

export default function ScrollCarousel() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const { add } = useCart()

  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current
      if (!el) return
      const range = el.offsetHeight - window.innerHeight
      const passed = Math.min(Math.max(-el.getBoundingClientRect().top, 0), range)
      setProgress(range > 0 ? passed / range : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const index = slides.length
    ? Math.min(slides.length - 1, Math.round(progress * (slides.length - 1)))
    : 0
  const active = slides[index] || null
  const rotation = -progress * step * Math.max(slides.length - 1, 0)

  function goTo(slideIndex) {
    const el = sectionRef.current
    if (!el || slides.length < 2) return
    const range = el.offsetHeight - window.innerHeight
    window.scrollTo({
      top: el.offsetTop + range * (slideIndex / (slides.length - 1)),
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
              {slides.map((product, i) => {
                const angle = OFFSET + i * step + rotation
                return (
                  <div
                    key={product.id}
                    className={`orbit-item${i === index ? ' is-active' : ''}`}
                    style={{ transform: `rotate(${angle}deg) translateY(calc(-1 * var(--orbit-radius))) rotate(${-angle}deg)` }}
                  >
                    <div className="orbit-bottle">
                      {product.image
                        ? <img src={product.image} alt="" />
                        : <BottleArt product={product} />}
                    </div>
                    <span className="orbit-label">{product.name}</span>
                  </div>
                )
              })}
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
            <span style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  )
}
