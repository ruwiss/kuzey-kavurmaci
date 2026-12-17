import { formatPrice } from '../lib/pricing.js'

export default function Summary({ totals, coupon }) {
  return (
    <dl className="summary">
      <div>
        <dt>Ara toplam</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
      </div>
      {coupon && (
        <>
          <div className="discount">
            <dt>İndirim ({coupon.code})</dt>
            <dd>−{formatPrice(totals.discount)}</dd>
          </div>
          <div>
            <dt>İndirimli tutar</dt>
            <dd>{formatPrice(totals.discounted)}</dd>
          </div>
        </>
      )}
      <div>
        <dt>Kargo</dt>
        <dd>{totals.shipping === 0 ? 'Ücretsiz' : formatPrice(totals.shipping)}</dd>
      </div>
      <div className="grand">
        <dt>Genel toplam</dt>
        <dd>{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  )
}
