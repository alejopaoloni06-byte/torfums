import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { products } from '../data/products'
import { useCartActions, useCartState } from '../context/CartContext'

const links = [
  { href: '#destacados', label: 'Destacados' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#beneficios', label: 'Por qué TORFUMS' },
  { href: '#contacto', label: 'Contacto' },
].filter((link) => link.href !== '#destacados' || products.length > 0)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuOpenRef = useRef(false)
  const lastY = useRef(0)
  const anchorY = useRef(0)
  const directionRef = useRef(0)
  const hiddenRef = useRef(false)
  menuOpenRef.current = menuOpen
  const { count } = useCartState()
  const { openDrawer } = useCartActions()

  useEffect(() => {
    let rafId = 0

    function apply() {
      rafId = 0
      const y = window.scrollY
      if (menuOpenRef.current) {
        lastY.current = y
        anchorY.current = y
        return
      }
      const delta = y - lastY.current
      lastY.current = y

      if (y < 100) {
        if (hiddenRef.current) { hiddenRef.current = false; setHidden(false) }
        anchorY.current = y
        directionRef.current = 0
        return
      }

      // Histéresis: evita parpadeos del header en micro-movimientos de trackpad/táctil.
      const dir = delta > 0.5 ? 1 : delta < -0.5 ? -1 : directionRef.current
      if (dir !== directionRef.current) {
        directionRef.current = dir
        anchorY.current = y
      }
      if (dir === 1 && y - anchorY.current > 36 && !hiddenRef.current) {
        hiddenRef.current = true
        setHidden(true)
      } else if (dir === -1 && anchorY.current - y > 16 && hiddenRef.current) {
        hiddenRef.current = false
        setHidden(false)
        anchorY.current = y
      }
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(apply)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`} id="top">
      <div className="container header-inner">
        <a
          className="brand"
          href="#top"
          aria-label={`${site.brand}, inicio`}
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img className="brand-logo" src="/logo-small.jpg" alt={`Logo de ${site.brand}`} width="96" height="96" />
          <span className="brand-text">
            <strong>{site.brand}</strong>
          </span>
        </a>

        <button
          className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
          ))}
        </nav>

        <button className="cart-button" aria-label={`Abrir carrito, ${count} productos`} onClick={openDrawer}>
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span className="cart-count" aria-live="polite">{count}</span>
        </button>
      </div>
    </header>
  )
}
