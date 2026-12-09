import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories, categoryName, discount, money } from '../lib/catalog.js'

const sorters = {
  featured: () => 0,
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => discount(b) - discount(a),
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const q = (params.get('q') ?? '').toLowerCase()
  const max = Number(params.get('max')) || 0
  const inStock = params.get('stock') === '1'
  const sort = Object.hasOwn(sorters, params.get('sort')) ? params.get('sort') : 'featured'

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }

  const list = products
    .filter(p => !category || p.category === category)
    .filter(p => !q || `${p.name} ${categoryName(p.category)} ${p.description}`.toLowerCase().includes(q))
    .filter(p => !max || p.price <= max)
    .filter(p => !inStock || p.stock > 0)
    .sort(sorters[sort])

  return (
    <div className="wrap page">
      <h1>{q ? `Results for “${params.get('q')}”` : categoryName(category) ?? 'All products'}</h1>
      <div className="filters">
        <label>Department
          <select value={category} onChange={e => set('category', e.target.value)}>
            <option value="">All</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Price
          <select value={max || ''} onChange={e => set('max', e.target.value)}>
            <option value="">Any</option>
            {[1000, 2000, 5000].map(n => <option key={n} value={n}>Up to {money(n)}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={sort} onChange={e => set('sort', e.target.value === 'featured' ? '' : e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Rating</option>
            <option value="discount">Discount</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={inStock} onChange={e => set('stock', e.target.checked ? '1' : '')} />
          In stock only
        </label>
        <p className="count" role="status">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
      </div>
      {list.length ? (
        <div className="grid">{list.map(p => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div className="empty">
          <p>No products match. Try a different word or clear the filters.</p>
          <button className="btn" onClick={() => setParams({})}>Clear filters</button>
        </div>
      )}
    </div>
  )
}
