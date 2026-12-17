import { useState } from 'react'
import { COUPONS, FREE_SHIPPING_LIMIT, formatPrice } from '../lib/pricing.js'
import Modal from './Modal.jsx'
import ProductMedia from './ProductMedia.jsx'
import Summary from './Summary.jsx'
import { MinusIcon, PlusIcon } from './Icons.jsx'

export default function CartDrawer({ items, totals, coupon, onQuantity, onRemove, onApplyCoupon, onRemoveCoupon, onCheckout, onClose }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const remaining = FREE_SHIPPING_LIMIT - totals.subtotal

  const submit = (event) => {
    event.preventDefault()
    if (onApplyCoupon(code)) {
      setError('')
      setCode('')
    } else {
      setError('Geçersiz indirim kodu.')
    }
  }

  return (
    <Modal title="Sepetim" onClose={onClose} variant="drawer" className="drawer">
      <h2 className="drawer-title">Sepetim</h2>

      {items.length === 0 ? (
        <div className="empty">
          <h3>Sepetiniz boş</h3>
          <p>Taze kavrulmuş kahvelerimize göz atın.</p>
          <button type="button" className="button" onClick={onClose}>
            Alışverişe Devam Et
          </button>
        </div>
      ) : (
        <>
          <div className="drawer-scroll">
            <div className="shipping-progress">
              <p>
                {remaining > 0 ? (
                  <>
                    Ücretsiz kargo için <strong>{formatPrice(remaining)}</strong> daha ekleyin.
                  </>
                ) : (
                  <strong>Kargonuz ücretsiz!</strong>
                )}
              </p>
              <progress max={FREE_SHIPPING_LIMIT} value={Math.min(totals.subtotal, FREE_SHIPPING_LIMIT)} />
            </div>

            <ul className="lines">
              {items.map((item) => (
                <li key={item.key} className="line">
                  <div className="thumb">
                    <ProductMedia media={item.media} compact />
                  </div>
                  <div className="line-info">
                    <p className="line-name">{item.name}</p>
                    {item.grind && <p className="line-option">Öğütme: {item.grind}</p>}
                    <div className="stepper small">
                      <button type="button" onClick={() => onQuantity(item.key, -1)} disabled={item.quantity === 1} aria-label={`${item.name} adedini azalt`}>
                        <MinusIcon />
                      </button>
                      <output>{item.quantity}</output>
                      <button type="button" onClick={() => onQuantity(item.key, 1)} aria-label={`${item.name} adedini artır`}>
                        <PlusIcon />
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <strong className="price">{formatPrice(item.price * item.quantity)}</strong>
                    <button type="button" className="link" onClick={() => onRemove(item.key)} aria-label={`${item.name} ürününü sil`}>
                      Sil
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="drawer-foot">
            <form className="coupon" onSubmit={submit}>
              <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="İndirim kodu" aria-label="İndirim kodu" />
              <button type="submit" className="button button-outline">
                Uygula
              </button>
            </form>
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
            {coupon && (
              <p className="coupon-applied">
                <span>
                  <strong>{coupon.code}</strong> · {COUPONS[coupon.code]?.label} uygulandı
                </span>
                <button type="button" className="link" onClick={onRemoveCoupon}>
                  Kaldır
                </button>
              </p>
            )}

            <Summary totals={totals} coupon={coupon} />

            <button type="button" className="button button-block" onClick={onCheckout}>
              Ödemeye Geç
            </button>
            <p className="hint">
              Geçerli kodlar: <code>HOSGELDIN15</code> (%15 indirim) · <code>KAHVE100</code> (100 ₺ indirim)
            </p>
          </div>
        </>
      )}
    </Modal>
  )
}
