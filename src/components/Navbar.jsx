import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const links = [
  { href: '#destacados', label: 'Destacados' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#beneficios', label: 'Por qué TORFUMS' },
  { href: '#contacto', label: 'Contacto' },
].filter((link) => link.href !== '#destacados' || products.length > 0)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const { count, openDrawer } = useCart()

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY
      if (menuOpen) {
        lastY.current = y
        return
      }
      const delta = y - lastY.current
      if (y < 100 || delta < -4) setHidden(false)
      else if (delta > 4) setHidden(true)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  useEffect(() => {
    document.body.classList.toggle('header-hidden', hidden)
    return () => document.body.classList.remove('header-hidden')
  }, [hidden])

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${site.brand}, inicio`}>
          <img className="brand-logo" src="/logo.jpeg" alt={`Logo de ${site.brand}`} />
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
