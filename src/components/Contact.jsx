import { site } from '../data/site'
import { openWhatsApp } from '../utils/whatsapp'

export default function Contact() {
  return (
    <section className="section contact" id="contacto">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div>
            <p className="eyebrow">Hablemos</p>
            <h2>¿Listo para encontrar <span className="gold">tu fragancia?</span></h2>
            <p>Escribinos y te respondemos con la disponibilidad, el envío y todas las dudas que tengas.</p>
          </div>
          <div className="contact-actions">
            <button type="button" className="btn btn-gold" onClick={() => openWhatsApp(`Hola ${site.brand}, quiero hacer una consulta.`)}>Escribir por WhatsApp</button>
            <a className="contact-phone" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">{site.phoneLabel}</a>
            <a className="contact-phone contact-ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${site.brand}`}>{site.instagramLabel}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
