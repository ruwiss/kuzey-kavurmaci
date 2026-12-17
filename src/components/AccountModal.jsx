import { useState } from 'react'
import { isValidEmail } from '../lib/checkout.js'
import { formatPrice } from '../lib/pricing.js'
import Modal from './Modal.jsx'
import ProductMedia from './ProductMedia.jsx'

const DEMO_USER = { name: 'Demo Kullanıcı', email: 'demo@kuzeykavurmaci.com' }

export default function AccountModal({ user, orders, favorites, onLogin, onLogout, onOpenProduct, onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [tab, setTab] = useState('orders')

  const submit = (event) => {
    event.preventDefault()
    if (!isValidEmail(email)) return setError('Lütfen geçerli bir e-posta adresi yazın.')
    if (!password) return setError('Lütfen şifrenizi yazın.')
    setError('')
    onLogin({ name: email.trim().split('@')[0], email: email.trim() })
  }

  if (!user) {
    return (
      <Modal title="Demo Hesap" onClose={onClose} className="account-dialog">
        <h2>Hesabınıza giriş yapın</h2>
        <p>Siparişlerinizi ve favorilerinizi görüntüleyin.</p>
        <button type="button" className="button button-block" onClick={() => onLogin(DEMO_USER)}>
          Demo Hesapla Giriş Yap
        </button>
        <p className="divider">veya</p>
        <form className="login-form" onSubmit={submit} noValidate>
          <label>
            E-posta
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
          </label>
          <label>
            Şifre
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
          </label>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button button-outline button-block">
            Giriş Yap
          </button>
        </form>
      </Modal>
    )
  }

  return (
    <Modal title="Hesabım" onClose={onClose} className="account-dialog wide">
      <div className="account-head">
        <div>
          <h2>Merhaba, {user.name}</h2>
          <p>{user.email}</p>
        </div>
        <button type="button" className="link" onClick={onLogout}>
          Çıkış Yap
        </button>
      </div>
      <div className="tabs" role="tablist" aria-label="Hesap bölümleri">
        <button type="button" role="tab" aria-selected={tab === 'orders'} className={tab === 'orders' ? 'tab active' : 'tab'} onClick={() => setTab('orders')}>
          Siparişlerim ({orders.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'favorites'} className={tab === 'favorites' ? 'tab active' : 'tab'} onClick={() => setTab('favorites')}>
          Favorilerim ({favorites.length})
        </button>
      </div>

      {tab === 'orders' &&
        (orders.length === 0 ? (
          <p className="muted">Henüz bir siparişiniz yok.</p>
        ) : (
          <ul className="orders">
            {orders.map((order) => (
              <li key={order.number}>
                <div className="order-head">
                  <strong className="order-code">{order.number}</strong>
                  <span>{new Date(order.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <p>{order.items.map((item) => `${item.quantity} × ${item.name}`).join(', ')}</p>
                <div className="order-head">
                  <span className="status">Hazırlanıyor</span>
                  <strong className="price">{formatPrice(order.totals.total)}</strong>
                </div>
              </li>
            ))}
          </ul>
        ))}

      {tab === 'favorites' &&
        (favorites.length === 0 ? (
          <p className="muted">Henüz favori ürününüz yok.</p>
        ) : (
          <ul className="lines">
            {favorites.map((product) => (
              <li key={product.id} className="line">
                <div className="thumb">
                  <ProductMedia media={product.media} compact />
                </div>
                <div className="line-info">
                  <p className="line-name">{product.name}</p>
                  <p className="line-option">{formatPrice(product.price)}</p>
                </div>
                <button type="button" className="button button-outline button-small" onClick={() => onOpenProduct(product)}>
                  İncele
                </button>
              </li>
            ))}
          </ul>
        ))}
    </Modal>
  )
}
