import { site } from '../data/site'
import { products } from '../data/products'
import { openWhatsApp } from '../utils/whatsapp'

const links = [
  { href: '#destacados', label: 'Destacados' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#beneficios', label: 'Por qué TORFUMS' },
  { href: '#contacto', label: 'Contacto' },
].filter((link) => link.href !== '#destacados' || products.length > 0)

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#top" aria-label={`${site.brand}, inicio`}>
            <img className="brand-logo" src="/logo.jpeg" alt={`Logo de ${site.brand}`} />
            <span className="brand-text"><strong>{site.brand}</strong></span>
          </a>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <h3>Explorá</h3>
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div>
          <h3>Atención</h3>
          <button type="button" className="footer-wa" onClick={() => openWhatsApp(`Hola ${site.brand}, necesito ayuda con mi pedido.`)}>Consultar disponibilidad</button>
          <a className="footer-wa footer-ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${site.brand}`}>Instagram · {site.instagramLabel}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.brand}. Todos los derechos reservados.</p>
        <p>Hecho con elegancia en Argentina.</p>
      </div>
    </footer>
  )
}
