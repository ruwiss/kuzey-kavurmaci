import { useState } from 'react'
import { CITIES, PAYMENT_METHODS, validateCheckout } from '../lib/checkout.js'
import { formatPrice } from '../lib/pricing.js'
import Modal from './Modal.jsx'
import Summary from './Summary.jsx'
import { CheckIcon } from './Icons.jsx'

export default function CheckoutModal({ items, totals, coupon, user, onSubmit, onShowOrders, onClose }) {
  const [form, setForm] = useState({
    fullName: '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    payment: PAYMENT_METHODS[0],
  })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const found = validateCheckout(form)
    setErrors(found)
    if (Object.keys(found).length === 0) setOrder(onSubmit(form))
  }

  const fieldProps = (name) => ({
    id: `checkout-${name}`,
    name,
    value: form[name],
    onChange: update(name),
    'aria-invalid': Boolean(errors[name]),
  })

  const error = (name) =>
    errors[name] && (
      <span className="field-error" role="alert">
        {errors[name]}
      </span>
    )

  if (order) {
    return (
      <Modal key="onay" title="Sipariş onayı" onClose={onClose} className="confirm-dialog">
        <div className="confirm">
          <span className="confirm-mark" aria-hidden="true">
            <CheckIcon />
          </span>
          <h2>Siparişiniz alındı!</h2>
          <p>Teşekkürler {order.customer.fullName}. Kahveniz hazırlanmaya başladı.</p>
          <p className="order-number">
            Sipariş numarası <strong>{order.number}</strong>
          </p>
          <p>
            {order.customer.payment} · Toplam <strong>{formatPrice(order.totals.total)}</strong>
          </p>
          <div className="confirm-actions">
            <button type="button" className="button" onClick={onShowOrders}>
              Siparişlerimi Gör
            </button>
            <button type="button" className="button button-outline" onClick={onClose}>
              Alışverişe Devam Et
            </button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal key="form" title="Ödeme" onClose={onClose} className="checkout-dialog">
      <form className="checkout-form" onSubmit={submit} noValidate>
        <h2>Teslimat ve ödeme</h2>
        <label htmlFor="checkout-fullName">
          Ad Soyad *
          <input {...fieldProps('fullName')} type="text" autoComplete="name" />
          {error('fullName')}
        </label>
        <div className="field-row">
          <label htmlFor="checkout-email">
            E-posta *
            <input {...fieldProps('email')} type="text" autoComplete="email" placeholder="ornek@eposta.com" />
            {error('email')}
          </label>
          <label htmlFor="checkout-phone">
            Telefon *
            <input {...fieldProps('phone')} type="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />
            {error('phone')}
          </label>
        </div>
        <label htmlFor="checkout-address">
          Teslimat Adresi *
          <textarea {...fieldProps('address')} rows="3" autoComplete="street-address" />
          {error('address')}
        </label>
        <label htmlFor="checkout-city">
          Şehir *
          <select {...fieldProps('city')}>
            <option value="">Şehir seçin</option>
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
          {error('city')}
        </label>
        <fieldset className="payment">
          <legend>Ödeme yöntemi</legend>
          <div className="segmented">
            {PAYMENT_METHODS.map((method) => (
              <label key={method} className={form.payment === method ? 'selected' : ''}>
                <input type="radio" name="payment" value={method} checked={form.payment === method} onChange={update('payment')} />
                {method}
              </label>
            ))}
          </div>
          {form.payment === 'Kart (Demo)' && <p className="hint">Demo ödeme: kart bilgisi istenmez, tahsilat yapılmaz.</p>}
          {form.payment === 'Havale / EFT' && <p className="hint">Hesap bilgileri sipariş onayıyla birlikte e-posta adresinize iletilir.</p>}
        </fieldset>
        <button type="submit" className="button button-block" disabled={items.length === 0}>
          Siparişi Tamamla
        </button>
      </form>

      <aside className="checkout-summary">
        <h3>Sipariş özeti</h3>
        <ul>
          {items.map((item) => (
            <li key={item.key}>
              <span>
                {item.quantity} × {item.name}
                {item.grind && <small>{item.grind}</small>}
              </span>
              <span className="price">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <Summary totals={totals} coupon={coupon} />
      </aside>
    </Modal>
  )
}
