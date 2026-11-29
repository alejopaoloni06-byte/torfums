import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import { site } from '../data/site'
import { formatMoney } from '../utils/format'
import { openWhatsApp } from '../utils/whatsapp'

const CartContext = createContext(null)
const STORAGE_KEY = 'torfums-cart-v1'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => products.some((p) => p.id === item.id && p.inStock !== false) && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.min(Number(item.qty), 99) }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [customer, setCustomer] = useState({ name: '', city: '' })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* Almacenamiento no disponible: el carrito sigue funcionando en memoria. */
    }
  }, [items])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  const detailed = useMemo(
    () => items.map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.id),
    })).filter((item) => item.product),
    [items],
  )

  const count = useMemo(() => detailed.reduce((sum, item) => sum + item.qty, 0), [detailed])
  const total = useMemo(
    () => detailed.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [detailed],
  )

  function add(product) {
    if (!product || product.inStock === false) return
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => item.id === product.id
          ? { ...item, qty: Math.min(item.qty + 1, 99) }
          : item)
      }
      return [...prev, { id: product.id, qty: 1 }]
    })
    setToast(`${product.name} se agregó al carrito`)
  }

  function changeQuantity(id, delta) {
    setItems((prev) => prev
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0))
  }

  function remove(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function checkout() {
    if (!detailed.length) return
    const lines = detailed.map((item) =>
      `• ${item.qty} x ${item.product.name} — ${formatMoney(item.product.price * item.qty)}`,
    ).join('\n')

    const message = `Hola ${site.brand} 👋\n\nQuiero hacer este pedido:\n\n${lines}\n\nTotal: ${formatMoney(total)}\n\nMi nombre: ${customer.name || 'Lo indico por aquí'}\nZona de entrega: ${customer.city || 'A coordinar'}\n\n¿Me confirmás disponibilidad y forma de envío?`

    openWhatsApp(message)
    setToast('Abrimos WhatsApp con tu pedido ✨')
  }

  const value = {
    items: detailed,
    count,
    total,
    isOpen,
    toast,
    customer,
    setCustomer,
    add,
    changeQuantity,
    remove,
    checkout,
    openDrawer: () => setIsOpen(true),
    closeDrawer: () => setIsOpen(false),
    notify: setToast,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
