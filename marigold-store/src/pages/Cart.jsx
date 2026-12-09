import { useState } from 'react'
import { Link } from 'react-router-dom'
import Picture from '../components/Picture.jsx'
import Summary from '../components/Summary.jsx'
import Empty from '../components/Empty.jsx'
import { useStore } from '../context/Store.jsx'
import { money, totals, COUPON, FREE_SHIPPING_AT } from '../lib/catalog.js'

export default function Cart() {
  const { lines, setQty, removeLine, coupon, setCoupon } = useStore()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  if (!lines.length) return <Empty title="Your cart is empty">Add something you like and it will show up here.</Empty>
  const t = totals(lines, coupon)

  const apply = e => {
    e.preventDefault()
    const ok = code.trim().toUpperCase() === COUPON.code
    setCoupon(ok)
    setError(ok ? '' : 'That code is not valid. Try WELCOME10.')
  }

  return (
    <div className="wrap page">
      <h1>Your cart</h1>
      <div className="split">
        <ul className="lines">
          {lines.map(({ product: p, qty, size, id }) => (
            <li key={id + size}>
              <Link to={`/product/${p.slug}`} className="line-img"><Picture product={p} src={p.thumb} alt={p.name} /></Link>
              <div className="line-info">
                <Link to={`/product/${p.slug}`}>{p.name}</Link>
                {size && <span className="muted">Size {size}</span>}
                <span className="muted">{money(p.price)} each</span>
                <div className="stepper">
                  <button onClick={() => setQty(id, size, qty - 1)} disabled={qty <= 1} aria-label={`Decrease ${p.name}`}>−</button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty(id, size, qty + 1)} aria-label={`Increase ${p.name}`}
                    disabled={lines.filter(l => l.id === id).reduce((n, l) => n + l.qty, 0) >= Math.min(10, p.stock)}>+</button>
                </div>
                <button className="link" onClick={() => removeLine(id, size)}>Remove</button>
              </div>
              <strong>{money(p.price * qty)}</strong>
            </li>
          ))}
        </ul>
        <aside className="panel">
          <h2>Order summary</h2>
          {coupon ? (
            <p className="good">{COUPON.code} applied. <button className="link" onClick={() => setCoupon(false)}>Remove</button></p>
          ) : (
            <form className="coupon" onSubmit={apply}>
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
              <button className="btn ghost">Apply</button>
            </form>
          )}
          {error && !coupon && <p className="error" role="alert">{error}</p>}
          <Summary t={t} />
          {t.shipping > 0 && <p className="muted">Add {money(FREE_SHIPPING_AT - t.subtotal)} more for free delivery.</p>}
          <Link className="btn block" to="/checkout">Checkout</Link>
        </aside>
      </div>
    </div>
  )
}
