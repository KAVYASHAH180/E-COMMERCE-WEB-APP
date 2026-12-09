import { money } from '../lib/catalog.js'
export default function Summary({ t }) {
  return (
    <dl className="summary">
      <div><dt>Subtotal</dt><dd>{money(t.subtotal)}</dd></div>
      {t.saved > 0 && <div className="good"><dt>Coupon discount</dt><dd>−{money(t.saved)}</dd></div>}
      <div><dt>Delivery</dt><dd>{t.shipping ? money(t.shipping) : 'Free'}</dd></div>
      <div className="total"><dt>Total</dt><dd>{money(t.total)}</dd></div>
    </dl>
  )
}
