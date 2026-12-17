import { useState } from 'react'
import { CATEGORIES } from '../data/products.js'
import { isValidEmail } from '../lib/checkout.js'
import { Logo } from './Icons.jsx'

export default function Footer({ onCategory }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  const submit = (event) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setStatus({ ok: false, text: 'Lütfen geçerli bir e-posta adresi yazın.' })
      return
    }
    setStatus({ ok: true, text: 'Teşekkürler! Bülten aboneliğiniz alındı.' })
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-address">Caferağa Mahallesi, Kadıköy / İstanbul. Hafta içi ve cumartesi 08.30 – 19.00 arası açığız.</p>
        </div>
        <nav aria-label="Alt menü">
          <h3>Mağaza</h3>
          {CATEGORIES.slice(1).map((category) => (
            <button key={category} type="button" className="link" onClick={() => onCategory(category)}>
              {category}
            </button>
          ))}
        </nav>
        <div>
          <h3>Kavurma Günlüğü</h3>
          <p>Yeni hasatlar ve demleme notları ayda iki kez e-postanızda.</p>
          <form className="newsletter" onSubmit={submit} noValidate>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="E-posta adresiniz" aria-label="Bülten e-posta adresi" />
            <button type="submit" className="button">
              Abone Ol
            </button>
          </form>
          {status && (
            <p className={status.ok ? 'success' : 'field-error'} role={status.ok ? 'status' : 'alert'}>
              {status.text}
            </p>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Kuzey Kavurmacı</span>
        <span>Bu bir demo mağazadır; gerçek satış ve tahsilat yapılmaz. Bilgileriniz yalnızca tarayıcınızda saklanır.</span>
      </div>
    </footer>
  )
}
