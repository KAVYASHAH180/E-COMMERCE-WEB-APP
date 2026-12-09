import { Link } from 'react-router-dom'
import Picture from './Picture.jsx'
import Icon from './Icon.jsx'
import { useStore } from '../context/Store.jsx'
import { money, discount } from '../lib/catalog.js'

export default function ProductCard({ product: p }) {
  const { wishlist, toggleWish, addToCart } = useStore()
  const saved = wishlist.includes(p.id)
  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${p.slug}`} tabIndex="-1"><Picture product={p} src={p.thumb} alt={p.name} /></Link>
        <button className={`wish${saved ? ' on' : ''}`} onClick={() => toggleWish(p.id)} aria-pressed={saved}
          aria-label={`Save ${p.name} to wishlist`}>
          <Icon name="heart" filled={saved} />
        </button>
      </div>
      <h3><Link to={`/product/${p.slug}`}>{p.name}</Link></h3>
      <p className="rating"><span aria-hidden="true">★</span> {p.rating}<span className="sr"> out of 5</span></p>
      <p className="price"><strong>{money(p.price)}</strong> <s>{money(p.mrp)}</s> <em>{discount(p)}% off</em></p>
      {p.stock === 0 ? <button className="btn ghost" disabled>Sold out</button>
        : p.sizes.length ? <Link className="btn ghost" to={`/product/${p.slug}`}>Choose size</Link>
        : <button className="btn ghost" onClick={() => addToCart(p.id)}>Add to cart</button>}
    </article>
  )
}
