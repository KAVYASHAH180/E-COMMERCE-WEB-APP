import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Picture from '../components/Picture.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Empty from '../components/Empty.jsx'
import { useStore } from '../context/Store.jsx'
import { bySlug, products, categoryName, money, discount } from '../lib/catalog.js'

export default function Product() {
  const { slug } = useParams()
  const product = bySlug.get(slug)
  useEffect(() => {
    if (product) document.title = `${product.name} | Marigold`
    return () => { document.title = 'Marigold | Clothing, home and kitchen' }
  }, [product])
  if (!product) return <Empty title="Product not found">This item may have been removed.</Empty>
  // key resets size, quantity and photo when moving between products
  return <Detail key={product.id} p={product} />
}

function Detail({ p }) {
  const { addToCart, toggleWish, wishlist } = useStore()
  const navigate = useNavigate()
  const [photo, setPhoto] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4)
  const maxQty = Math.min(10, p.stock)

  const add = then => {
    if (p.sizes.length && !size) return setError('Select a size first.')
    addToCart(p.id, qty, size)
    then?.()
  }

  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to={`/shop?category=${p.category}`}>{categoryName(p.category)}</Link> / <span>{p.name}</span>
      </nav>
      <div className="detail">
        <div className="gallery">
          <div className="stage"><Picture product={p} key={p.images[photo]} src={p.images[photo]} alt={p.name} eager /></div>
          {p.images.length > 1 && (
            <div className="thumbs">
              {p.images.map((src, i) => (
                <button key={src} aria-pressed={i === photo} onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`}>
                  <Picture product={p} src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="info">
          <h1>{p.name}</h1>
          <p className="rating"><span aria-hidden="true">★</span> {p.rating} out of 5</p>
          <p className="price big"><strong>{money(p.price)}</strong> <s>{money(p.mrp)}</s> <em>{discount(p)}% off</em></p>
          <p className="muted">Inclusive of all taxes</p>
          <p>{p.description}</p>
          {p.sizes.length > 0 && (
            <fieldset className="sizes">
              <legend>Size</legend>
              {p.sizes.map(s => (
                <label key={s}>
                  <input type="radio" name="size" checked={size === s} onChange={() => { setSize(s); setError('') }} />
                  <span>{s}</span>
                </label>
              ))}
            </fieldset>
          )}
          {error && <p className="error" role="alert">{error}</p>}
          {p.stock === 0 ? <p className="error">Sold out</p> : (
            <>
              <p className={p.stock < 10 ? 'low' : 'good'}>{p.stock < 10 ? `Only ${p.stock} left` : 'In stock'}</p>
              <label className="qty">Quantity
                <select value={qty} onChange={e => setQty(Number(e.target.value))}>
                  {Array.from({ length: maxQty }, (_, i) => <option key={i}>{i + 1}</option>)}
                </select>
              </label>
              <div className="row">
                <button className="btn" onClick={() => add()}>Add to cart</button>
                <button className="btn dark" onClick={() => add(() => navigate('/checkout'))}>Buy now</button>
              </div>
            </>
          )}
          <button className="link" onClick={() => toggleWish(p.id)}>
            {wishlist.includes(p.id) ? 'Remove from wishlist' : 'Save to wishlist'}
          </button>
          <ul className="perks">
            <li>Delivery in 3 to 6 working days</li>
            <li>7-day returns on unused items</li>
            <li>Cash on delivery available</li>
          </ul>
        </div>
      </div>
      <section className="section">
        <h2>You may also like</h2>
        <div className="grid">{related.map(x => <ProductCard key={x.id} product={x} />)}</div>
      </section>
    </div>
  )
}
