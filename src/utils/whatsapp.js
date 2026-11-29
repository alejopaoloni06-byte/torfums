import { site } from '../data/site'

export const defaultMessage = `Hola ${site.brand}, quiero consultar por sus fragancias.`

export function whatsappUrl(message = defaultMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message = defaultMessage) {
  const url = whatsappUrl(message)
  const opened = window.open(url, '_blank', 'noopener,noreferrer')
  if (!opened) window.location.href = url
}
