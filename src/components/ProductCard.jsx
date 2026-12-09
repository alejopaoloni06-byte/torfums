import { formatMoney } from '../utils/format'
import { useCart } from '../context/CartContext'
import BottleArt from './BottleArt'

export default function ProductCard({ product, onOpen, index }) {
  const { add } = useCart()
  const available = product.inStock !== false

  return (
    <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}>
      <button type="button" className="product-media" onClick={() => onOpen(product)} aria-label={`Ver detalle de ${product.name}`}>
        {product.image
          ? <img src={product.image} alt={product.name} loading="lazy" />
          : <BottleArt product={product} />}
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </button>
      <div className="product-info">
        <p className="product-family">{product.brand} · {product.gender || 'Perfume'} · {product.sku}</p>
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description || 'Consultá disponibilidad y detalles por WhatsApp.'}</p>
        <div className="product-bottom">
          <span className="price">{formatMoney(product.price)}</span>
          {available ? (
            <button type="button" className="add-btn" onClick={() => add(product)} aria-label={`Agregar ${product.name} al carrito`} title="Agregar al carrito">+</button>
          ) : (
            <span className="out-of-stock">Sin stock</span>
          )}
        </div>
      </div>
    </article>
  )
}
