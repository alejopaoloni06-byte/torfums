import { useEffect } from 'react'
import { formatMoney } from '../utils/format'
import { useCartActions } from '../context/CartContext'
import BottleArt from './BottleArt'

export default function ProductModal({ product, onClose }) {
  const { add, openDrawer } = useCartActions()

  useEffect(() => {
    if (!product) return undefined
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const available = product.inStock !== false

  function handleAdd() {
    if (!available) return
    add(product)
    onClose()
    openDrawer()
  }

  return (
    <div className="modal-overlay" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Cerrar detalle">×</button>
        <div className="modal-image-wrap">
          {product.image
            ? <img src={product.image} alt={product.name} />
            : <BottleArt product={product} />}
        </div>
        <div className="modal-content">
          <p className="eyebrow">{product.brand} · {product.gender || 'Perfume'} · {product.sku}</p>
          <h3 id="modal-title">{product.name}</h3>
          <p className="modal-description">{product.description || 'Consultá disponibilidad, notas y condiciones de envío por WhatsApp.'}</p>
          {product.notes && (product.notes.top || product.notes.heart || product.notes.base) && (
            <div className="notes-block">
              <div><span>Salida</span><p>{product.notes.top}</p></div>
              <div><span>Corazón</span><p>{product.notes.heart}</p></div>
              <div><span>Fondo</span><p>{product.notes.base}</p></div>
            </div>
          )}
          <div className="modal-buy">
            <strong>{formatMoney(product.price)}</strong>
            <button type="button" className="btn btn-gold" onClick={handleAdd} disabled={!available}>
              {available ? 'Agregar al carrito' : 'Sin stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
