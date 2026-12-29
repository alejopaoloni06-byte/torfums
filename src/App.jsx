import { useEffect } from 'react'
import { CartProvider, useCartState } from './context/CartContext'
import { products } from './data/products'
import LogoIntro from './components/LogoIntro'
import Navbar from './components/Navbar'
import ScrollCarousel from './components/ScrollCarousel'
import Catalog from './components/Catalog'
import Benefits from './components/Benefits'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import CartDrawer from './components/CartDrawer'

function Toast() {
  const { toast } = useCartState()
  return <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
}

function Site() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <LogoIntro />
      <a className="skip-link" href="#catalogo">Saltar al catálogo</a>
      <Navbar />
      <main>
        {products.some((product) => product.inStock !== false) && <ScrollCarousel />}
        <Catalog />
        <Benefits />
        <section className="quote-band" aria-label="Frase destacada">
          <div className="container" data-reveal>
            <p className="quote-mark" aria-hidden="true">“</p>
            <p>Un perfume no se usa.<br /><span>Se recuerda.</span></p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CartDrawer />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Site />
    </CartProvider>
  )
}
