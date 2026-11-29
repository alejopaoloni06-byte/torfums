import { useMemo, useState } from 'react'
import { products } from '../data/products'
import { openWhatsApp } from '../utils/whatsapp'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

const categories = ['Todos', ...new Set(products.map((product) => product.category))]

export default function Catalog() {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(
    () => filter === 'Todos' ? products : products.filter((product) => product.category === filter),
    [filter],
  )

  return (
    <section className="section catalog" id="catalogo">
      <div className="container">
        {products.length === 0 ? (
          <div className="catalog-empty" data-reveal>
            <p className="eyebrow">La colección</p>
            <h2>Estamos preparando <span className="gold">algo especial</span></h2>
            <p>Las fragancias TORFUMS llegan pronto. Mientras tanto, escribinos y te contamos novedades.</p>
            <button type="button" className="btn btn-gold" onClick={() => openWhatsApp()}>
              Consultar por WhatsApp
            </button>
          </div>
        ) : (
          <>
            <div className="section-heading" data-reveal>
              <p className="eyebrow">La colección</p>
              <h2>Todas las <span className="gold">fragancias</span></h2>
              <p>Filtrá por marca y encontrá tu próxima fragancia.</p>
            </div>

            <div className="filters" role="group" aria-label="Filtrar por marca">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip${filter === category ? ' is-active' : ''}`}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {visible.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} onOpen={setSelected} />
              ))}
            </div>
          </>
        )}
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
