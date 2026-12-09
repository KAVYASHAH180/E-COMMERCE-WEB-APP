import { Link } from 'react-router-dom'
import Picture from '../components/Picture.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories, bySlug, discount, money } from '../lib/catalog.js'

const hero = ['blue-frock-dress', 'blue-women-s-handbag', 'table-lamp'].map(s => bySlug.get(s))
const deals = [...products].filter(p => p.stock > 0).sort((a, b) => discount(b) - discount(a)).slice(0, 4)
const topRated = [...products].filter(p => p.stock > 0 && !deals.includes(p)).sort((a, b) => b.rating - a.rating).slice(0, 8)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>Dress up. Settle in. Cook something.</h1>
            <p>Clothes, accessories and home pieces, delivered to your door. Pay on delivery if you prefer.</p>
            <div className="row">
              <Link className="btn dark" to="/shop?category=women">Shop women</Link>
              <Link className="btn light" to="/shop">See everything</Link>
            </div>
          </div>
          <div className="hero-art">
            {hero.map(p => (
              <Link key={p.id} to={`/product/${p.slug}`} className="arch">
                <Picture product={p} src={p.images[0]} alt={p.name} eager />
                <span>{money(p.price)}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="toran" aria-hidden="true" />
      </section>

      <section className="wrap section">
        <h2>Shop by department</h2>
        <div className="departments">
          {categories.map(c => (
            <Link key={c.id} to={`/shop?category=${c.id}`}>
              <span className="arch"><Picture product={products.find(p => p.category === c.id)} src={products.find(p => p.category === c.id).thumb} alt="" /></span>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Biggest discounts</h2><Link to="/shop?sort=discount">View all</Link></div>
        <div className="grid">{deals.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Top rated</h2><Link to="/shop?sort=rating">View all</Link></div>
        <div className="grid">{topRated.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  )
}
