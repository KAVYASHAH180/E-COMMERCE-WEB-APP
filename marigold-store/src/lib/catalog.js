import data from '../data/products.json'

export const { products, categories } = data
export const byId = new Map(products.map(p => [p.id, p]))
export const bySlug = new Map(products.map(p => [p.slug, p]))
export const categoryName = id => categories.find(c => c.id === id)?.name
export const discount = p => Math.round((1 - p.price / p.mrp) * 100)

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const money = n => inr.format(n)

export const FREE_SHIPPING_AT = 999
export const COUPON = { code: 'WELCOME10', rate: 0.1 }

export function totals(lines, couponApplied) {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const saved = couponApplied ? Math.round(subtotal * COUPON.rate) : 0
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : 79
  return { subtotal, saved, shipping, total: subtotal - saved + shipping }
}
