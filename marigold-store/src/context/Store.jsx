import { createContext, useContext, useEffect, useState } from 'react'
import { byId } from '../lib/catalog.js'

const StoreContext = createContext(null)
export const useStore = () => useContext(StoreContext)

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked: keep in memory */ }
  }, [key, value])
  return [value, setValue]
}

const MAX_PER_ITEM = 10
const limit = id => Math.min(MAX_PER_ITEM, byId.get(id).stock)

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted('marigold.cart', [])
  const [wishlist, setWishlist] = usePersisted('marigold.wishlist', [])
  const [orders, setOrders] = usePersisted('marigold.orders', [])
  const [coupon, setCoupon] = usePersisted('marigold.coupon', false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2500)
    return () => clearTimeout(t)
  }, [toast])

  const lines = cart.filter(l => byId.has(l.id)).map(l => ({ ...l, product: byId.get(l.id) }))
  const same = (l, id, size) => l.id === id && l.size === size

  const addToCart = (id, qty = 1, size = '') => {
    const held = cart.reduce((n, l) => n + (l.id === id ? l.qty : 0), 0)
    if (held >= limit(id)) return setToast(`You already have the maximum of ${limit(id)} in your cart`)
    setCart(items => {
      const found = items.find(l => same(l, id, size))
      // the limit applies to the product across all of its sizes
      const others = items.reduce((n, l) => n + (l.id === id && l.size !== size ? l.qty : 0), 0)
      const next = Math.min((found?.qty ?? 0) + qty, limit(id) - others)
      if (next <= 0) return items
      return found
        ? items.map(l => (l === found ? { ...l, qty: next } : l))
        : [...items, { id, size, qty: next }]
    })
    setToast(`${byId.get(id).name} added to cart`)
  }

  const setQty = (id, size, qty) => setCart(items => {
    const others = items.reduce((n, l) => n + (l.id === id && l.size !== size ? l.qty : 0), 0)
    return items.map(l => (same(l, id, size) ? { ...l, qty: Math.max(1, Math.min(qty, limit(id) - others)) } : l))
  })
  const removeLine = (id, size) => setCart(items => items.filter(l => !same(l, id, size)))

  const toggleWish = id => {
    setToast(wishlist.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist')
    setWishlist(w => (w.includes(id) ? w.filter(x => x !== id) : [...w, id]))
  }

  const placeOrder = order => {
    setOrders(o => [order, ...o])
    setCart([])
    setCoupon(false)
  }

  const value = {
    lines, count: lines.reduce((n, l) => n + l.qty, 0),
    wishlist, orders, coupon, setCoupon, toast,
    addToCart, setQty, removeLine, toggleWish, placeOrder,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
