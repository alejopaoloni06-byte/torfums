import { memo, useCallback, useMemo, useState } from 'react'
import { products } from '../data/products'
import { openWhatsApp } from '../utils/whatsapp'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

const genders = ['Hombre', 'Mujer']

function Catalog() {
  const [gender, setGender] = useState('Hombre')
  const [brand, setBrand] = useState('Todos')
  const [selected, setSelected] = useState(null)

  const handleOpen = useCallback((product) => setSelected(product), [])
  const handleClose = useCallback(() => setSelected(null), [])

  const brands = useMemo(() => {
    const pool = products.filter((product) => product.gender === gender)
    return [...new Set(pool.map((product) => product.category))]
  }, [gender])

  function handleGender(next) {
    setGender(next)
    setBrand('Todos')
  }

  function handleBrand(next) {
    setBrand((current) => (current === next ? 'Todos' : next))
  }

  const visible = useMemo(() => {
    return products.filter((product) => {
      const matchGender = product.gender === gender
      const matchBrand = brand === 'Todos' || product.category === brand
      return matchGender && matchBrand
    })
  }, [gender, brand])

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
              <p>Filtrá por género y marca para encontrar tu próxima fragancia.</p>
            </div>

            <div className="filters filters-gender" role="group" aria-label="Filtrar por género">
              {genders.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-chip${gender === option ? ' is-active' : ''}`}
                  aria-pressed={gender === option}
                  onClick={() => handleGender(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="filters" role="group" aria-label="Filtrar por marca">
              {brands.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-chip${brand === option ? ' is-active' : ''}`}
                  aria-pressed={brand === option}
                  onClick={() => handleBrand(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {visible.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} onOpen={handleOpen} />
              ))}
            </div>
          </>
        )}
      </div>
      <ProductModal product={selected} onClose={handleClose} />
    </section>
  )
}

export default memo(Catalog)
