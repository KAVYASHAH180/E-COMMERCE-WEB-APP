import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Summary from '../components/Summary.jsx'
import Empty from '../components/Empty.jsx'
import { useStore } from '../context/Store.jsx'
import { totals, money } from '../lib/catalog.js'

const fields = [
  { name: 'name', label: 'Full name', auto: 'name', pattern: /^.{2,}$/, error: 'Enter your name.' },
  { name: 'phone', label: 'Mobile number', auto: 'tel-national', type: 'tel', pattern: /^[6-9]\d{9}$/, error: 'Enter a 10-digit mobile number.' },
  { name: 'email', label: 'Email', auto: 'email', type: 'email', pattern: /^\S+@\S+\.\S+$/, error: 'Enter a valid email address.' },
  { name: 'address', label: 'Address', auto: 'street-address', wide: true, pattern: /^.{8,}$/, error: 'Enter your house number, street and area.' },
  { name: 'city', label: 'City', auto: 'address-level2', pattern: /^.{2,}$/, error: 'Enter your city.' },
  { name: 'pin', label: 'PIN code', auto: 'postal-code', pattern: /^[1-9]\d{5}$/, error: 'Enter a 6-digit PIN code.' },
]
const methods = ['Cash on delivery', 'UPI (simulated)', 'Card (simulated)']

export default function Checkout() {
  const { lines, coupon, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const [method, setMethod] = useState(methods[0])
  if (!lines.length) return <Empty title="Nothing to check out">Your cart is empty.</Empty>
  const t = totals(lines, coupon)

  const submit = e => {
    e.preventDefault()
    const found = Object.fromEntries(
      fields.filter(f => !f.pattern.test((form[f.name] ?? '').trim())).map(f => [f.name, f.error]),
    )
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.target.elements[first].focus()
    const id = 'MG' + Date.now().toString().slice(-8)
    placeOrder({
      id, date: new Date().toISOString(), method, total: t.total, city: form.city,
      items: lines.map(l => ({ id: l.id, name: l.product.name, size: l.size, qty: l.qty })),
    })
    navigate(`/orders?placed=${id}`, { replace: true })
  }

  return (
    <div className="wrap page">
      <h1>Checkout</h1>
      <p className="notice">This is a demo store. No money is taken and nothing is shipped, so please use made-up details.</p>
      <form className="split" onSubmit={submit} noValidate>
        <div>
          <h2>Delivery address</h2>
          <div className="fields">
            {fields.map(f => (
              <label key={f.name} className={f.wide ? 'wide' : ''}>{f.label}
                <input name={f.name} type={f.type ?? 'text'} autoComplete={f.auto} value={form[f.name] ?? ''}
                  aria-invalid={!!errors[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />
                {errors[f.name] && <span className="error">{errors[f.name]}</span>}
              </label>
            ))}
          </div>
          <h2>Payment</h2>
          {methods.map(m => (
            <label key={m} className="check">
              <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />{m}
            </label>
          ))}
        </div>
        <aside className="panel">
          <h2>Order summary</h2>
          <ul className="mini">
            {lines.map(l => (
              <li key={l.id + l.size}><span>{l.product.name}{l.size && `, ${l.size}`} × {l.qty}</span><span>{money(l.product.price * l.qty)}</span></li>
            ))}
          </ul>
          <Summary t={t} />
          <button className="btn block">Place order</button>
        </aside>
      </form>
    </div>
  )
}
