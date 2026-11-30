import catalog from './products.json'

/* Catálogo editable desde Decap CMS en /admin. */
export const products = catalog.products

/* Destacados usados por el carrusel anillo. */
export const featuredProducts = products.filter((product) => product.inStock !== false).slice(0, 6)
