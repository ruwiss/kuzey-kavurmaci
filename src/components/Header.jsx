import { CATEGORIES } from '../data/products.js'
import { BagIcon, HeartIcon, Logo, UserIcon } from './Icons.jsx'

export default function Header({ activeCategory, onCategory, cartCount, favoriteCount, user, onOpenCart, onOpenFavorites, onOpenAccount }) {
  return (
    <>
      <div className="announcement">
        <span>500 ₺ ve üzeri ücretsiz kargo</span>
        <span className="announcement-extra">Siparişiniz kavrumdan sonraki 48 saat içinde yola çıkar</span>
      </div>

      <header className="site-header">
        <div className="header-row">
          <a href="#top" className="logo-link" aria-label="Kuzey Kavurmacı ana sayfa">
            <Logo />
          </a>

          <nav className="header-nav" aria-label="Kategori kısayolları">
            {CATEGORIES.slice(1).map((category) => (
              <button key={category} type="button" className={activeCategory === category ? 'active' : ''} onClick={() => onCategory(category)}>
                {category}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button type="button" className="header-button" onClick={onOpenFavorites} aria-label={`Favoriler (${favoriteCount})`}>
              <HeartIcon />
              <span className="header-label">Favoriler</span>
              <span className="count">{favoriteCount}</span>
            </button>
            <button type="button" className="header-button" onClick={onOpenAccount} aria-label={user ? 'Siparişlerim' : 'Demo Hesap'}>
              <UserIcon />
              <span className="header-label">{user ? 'Siparişlerim' : 'Demo Hesap'}</span>
            </button>
            <button type="button" className="header-button header-cart" onClick={onOpenCart} aria-label={`Sepet (${cartCount} ürün)`}>
              <BagIcon />
              <span className="header-label">Sepet</span>
              <span className="count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
