import { Link } from 'react-router-dom'
export default function Empty({ title, children, action = 'Browse products', to = '/shop' }) {
  return (
    <div className="wrap empty">
      <h1>{title}</h1>
      <p>{children}</p>
      <Link className="btn" to={to}>{action}</Link>
    </div>
  )
}
