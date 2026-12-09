import ProductCard from '../components/ProductCard.jsx'
import Empty from '../components/Empty.jsx'
import { useStore } from '../context/Store.jsx'
import { byId } from '../lib/catalog.js'

export default function Wishlist() {
  const { wishlist } = useStore()
  const items = wishlist.map(id => byId.get(id)).filter(Boolean)
  if (!items.length) return <Empty title="Your wishlist is empty">Tap the heart on any product to save it.</Empty>
  return (
    <div className="wrap page">
      <h1>Wishlist</h1>
      <div className="grid">{items.map(p => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  )
}
