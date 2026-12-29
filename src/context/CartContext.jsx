import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { products } from '../data/products'
import { site } from '../data/site'
import { formatMoney } from '../utils/format'
import { openWhatsApp } from '../utils/whatsapp'

const CartStateContext = createContext(null)
const CartActionsContext = createContext(null)
const CustomerContext = createContext(null)
const STORAGE_KEY = 'torfums-cart-v1'

const productById = new Map(products.map((p) => [p.id, p]))

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => productById.has(item.id) && productById.get(item.id).inStock !== false && Number(item.qty) > 0)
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
    () => items
      .map((item) => ({ ...item, product: productById.get(item.id) }))
      .filter((item) => item.product),
    [items],
  )

  const count = useMemo(() => detailed.reduce((sum, item) => sum + item.qty, 0), [detailed])
  const total = useMemo(
    () => detailed.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [detailed],
  )

  // Refs para que las acciones tengan identidad estable y nunca provoquen re-render de las tarjetas.
  const detailedRef = useRef(detailed)
  const totalRef = useRef(total)
  const customerRef = useRef(customer)
  detailedRef.current = detailed
  totalRef.current = total
  customerRef.current = customer

  const add = useCallback((product) => {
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
  }, [])

  const changeQuantity = useCallback((id, delta) => {
    setItems((prev) => prev
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0))
  }, [])

  const remove = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const checkout = useCallback(() => {
    const list = detailedRef.current
    if (!list.length) return
    const cust = customerRef.current
    const lines = list.map((item) =>
      `• ${item.qty} x ${item.product.name} — ${formatMoney(item.product.price * item.qty)}`,
    ).join('\n')

    const message = `Hola ${site.brand} 👋\n\nQuiero hacer este pedido:\n\n${lines}\n\nTotal: ${formatMoney(totalRef.current)}\n\nMi nombre: ${cust.name || 'Lo indico por aquí'}\nZona de entrega: ${cust.city || 'A coordinar'}\n\n¿Me confirmás disponibilidad y forma de envío?`

    openWhatsApp(message)
    setToast('Abrimos WhatsApp con tu pedido ✨')
  }, [])

  const openDrawer = useCallback(() => setIsOpen(true), [])
  const closeDrawer = useCallback(() => setIsOpen(false), [])

  const stateValue = useMemo(
    () => ({ items: detailed, count, total, isOpen, toast }),
    [detailed, count, total, isOpen, toast],
  )

  const actionsValue = useMemo(
    () => ({ add, changeQuantity, remove, checkout, openDrawer, closeDrawer, notify: setToast }),
    [add, changeQuantity, remove, checkout, openDrawer, closeDrawer],
  )

  const customerValue = useMemo(() => ({ customer, setCustomer }), [customer])

  return (
    <CartActionsContext.Provider value={actionsValue}>
      <CustomerContext.Provider value={customerValue}>
        <CartStateContext.Provider value={stateValue}>
          {children}
        </CartStateContext.Provider>
      </CustomerContext.Provider>
    </CartActionsContext.Provider>
  )
}

export function useCartActions() {
  return useContext(CartActionsContext)
}

export function useCartState() {
  return useContext(CartStateContext)
}

export function useCustomer() {
  return useContext(CustomerContext)
}

/* Compatibilidad para componentes que necesitan varios estados a la vez. */
export function useCart() {
  return {
    ...useContext(CartStateContext),
    ...useContext(CartActionsContext),
    ...useContext(CustomerContext),
  }
}
