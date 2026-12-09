import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import logo from '../../public/favicon.svg?inline'
import Icon from './Icon.jsx'
import { useStore } from '../context/Store.jsx'
import { categories, money, FREE_SHIPPING_AT } from '../lib/catalog.js'

export default function Header() {
  const { count, wishlist } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const current = location.pathname === '/shop' ? params.get('category') : null

  useEffect(() => {
    setOpen(false)
    setQuery(params.get('q') ?? '')
  }, [location.pathname, location.search])

  const search = e => {
    e.preventDefault()
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop')
  }

  return (
    <header className="header">
      <p className="announce">Free delivery over {money(FREE_SHIPPING_AT)}. Use code WELCOME10 for 10% off.</p>
      <div className="wrap bar">
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <Link to="/" className="logo">
          <img src={logo} alt="" width="28" height="28" />marigold
        </Link>
        <form className="search" role="search" onSubmit={search}>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search dresses, cookware, bats…" aria-label="Search products" />
          <button aria-label="Search"><Icon name="search" /></button>
        </form>
        <nav className="actions" aria-label="Your account">
          <Link to="/orders" className="icon-btn" aria-label="Your orders"><Icon name="box" /></Link>
          <Link to="/wishlist" className="icon-btn" aria-label={`Wishlist, ${wishlist.length} items`}>
            <Icon name="heart" />{wishlist.length > 0 && <b>{wishlist.length}</b>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label={`Cart, ${count} items`}>
            <Icon name="bag" />{count > 0 && <b>{count}</b>}
          </Link>
        </nav>
      </div>
      <nav className={`cats${open ? ' open' : ''}`} aria-label="Departments">
        <div className="wrap">
          <Link to="/shop" aria-current={location.pathname === '/shop' && !current ? 'page' : undefined}>All products</Link>
          {categories.map(c => (
            <Link key={c.id} to={`/shop?category=${c.id}`} aria-current={current === c.id ? 'page' : undefined}>{c.name}</Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
