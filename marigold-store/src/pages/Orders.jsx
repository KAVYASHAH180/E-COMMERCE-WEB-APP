import { useSearchParams } from 'react-router-dom'
import Empty from '../components/Empty.jsx'
import { useStore } from '../context/Store.jsx'
import { money } from '../lib/catalog.js'

export default function Orders() {
  const { orders } = useStore()
  const [params] = useSearchParams()
  const placed = orders.find(o => o.id === params.get('placed'))
  if (!orders.length) return <Empty title="No orders yet">Orders you place will be listed here.</Empty>
  return (
    <div className="wrap page narrow">
      <h1>{placed ? 'Order placed' : 'Your orders'}</h1>
      {placed && <p className="notice">Order {placed.id} is confirmed. This is a demo, so nothing will be shipped.</p>}
      {orders.map(o => (
        <article key={o.id} className="order">
          <header>
            <strong>{o.id}</strong>
            <span>{new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <strong>{money(o.total)}</strong>
          </header>
          <ul>{o.items.map(i => <li key={i.id + i.size}>{i.name}{i.size && `, size ${i.size}`} × {i.qty}</li>)}</ul>
          <p className="muted">{o.method}. Delivering to {o.city}.</p>
        </article>
      ))}
    </div>
  )
}
