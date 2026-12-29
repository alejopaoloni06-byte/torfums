import { useEffect } from 'react'
import { formatMoney } from '../utils/format'
import { useCartActions, useCartState, useCustomer } from '../context/CartContext'
import BottleArt from './BottleArt'

export default function CartDrawer() {
  const { items, total, isOpen } = useCartState()
  const { closeDrawer, changeQuantity, remove, checkout } = useCartActions()
  const { customer, setCustomer } = useCustomer()

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => { if (event.key === 'Escape') closeDrawer() }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeDrawer])

  function explore() {
    closeDrawer()
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div
        className={`drawer-overlay${isOpen ? ' is-open' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside className={`cart-drawer${isOpen ? ' is-open' : ''}`} aria-label="Carrito de compras" aria-hidden={!isOpen}>
        <div className="drawer-header">
          <div>
            <p className="eyebrow">Tu selección</p>
            <h2>Carrito</h2>
          </div>
          <button type="button" className="icon-button" onClick={closeDrawer} aria-label="Cerrar carrito">×</button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span aria-hidden="true">◇</span>
              <p>Tu carrito está vacío.</p>
              <button type="button" className="btn btn-ghost btn-sm" onClick={explore}>Explorar fragancias</button>
            </div>
          ) : (
            items.map(({ product, qty }) => (
              <div className="cart-item" key={product.id}>
                <div className="cart-item-art">
                  {product.image
                    ? <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
                    : <BottleArt product={product} />}
                </div>
                <div>
                  <h4>{product.name}</h4>
                  <p className="cart-item-meta">{product.family}</p>
                  <p className="cart-item-price">{formatMoney(product.price)} c/u</p>
                  <div className="qty-control">
                    <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`Quitar una unidad de ${product.name}`}>−</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`Agregar una unidad de ${product.name}`}>+</button>
                  </div>
                </div>
                <button type="button" className="remove-item" onClick={() => remove(product.id)} aria-label={`Eliminar ${product.name}`}>×</button>
              </div>
            ))
          )}
        </div>

        <div className="cart-bottom">
          <label className="field">
            <span>Tu nombre <small>(opcional)</small></span>
            <input type="text" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="¿Cómo te llamás?" autoComplete="name" />
          </label>
          <label className="field">
            <span>Zona de entrega <small>(opcional)</small></span>
            <input type="text" value={customer.city} onChange={(event) => setCustomer({ ...customer, city: event.target.value })} placeholder="Ciudad o barrio" autoComplete="address-level2" />
          </label>
          <div className="cart-total"><span>Total</span><strong>{formatMoney(total)}</strong></div>
          <button type="button" className="btn btn-gold btn-block" onClick={checkout} disabled={!items.length}>Finalizar por WhatsApp</button>
          <p className="cart-note">Te confirmamos stock, precio y envío antes de cobrar.</p>
        </div>
      </aside>
    </>
  )
}
