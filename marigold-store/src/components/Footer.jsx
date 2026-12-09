import { Link } from 'react-router-dom'
import { categories } from '../lib/catalog.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>
          <p className="logo">marigold</p>
          <p>Clothing, home and kitchen things for everyday life.</p>
        </div>
        <div>
          <h2>Shop</h2>
          {categories.map(c => <Link key={c.id} to={`/shop?category=${c.id}`}>{c.name}</Link>)}
        </div>
        <div>
          <h2>Help</h2>
          <Link to="/help/shipping">Delivery</Link>
          <Link to="/help/returns">Returns</Link>
          <Link to="/help/about">About this store</Link>
          <Link to="/orders">Your orders</Link>
        </div>
      </div>
      <p className="wrap fine">Demo project. No real payments or deliveries. Prices, ratings and stock are sample data. Product data and photos from DummyJSON.</p>
    </footer>
  )
}
