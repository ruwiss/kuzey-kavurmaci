import { PRODUCTS } from '../data/products.js'
import ProductArt from './ProductArt.jsx'

const featured = ['kolombiya-huila', 'etiyopya-yirgacheffe', 'kuzey-espresso'].map((id) => PRODUCTS.find((product) => product.id === id))

export default function Hero({ onCategory }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Kadıköy’de küçük partiler halinde kavruluyor</p>
          <h1>
            Fincanınızda <em>kökenin</em> hikâyesi.
          </h1>
          <p className="hero-lead">
            Üreticisini tanıdığımız çekirdekleri her salı ve cuma kavuruyor, tazeliğini kaybetmeden kapınıza gönderiyoruz.
          </p>
          <div className="hero-actions">
            <button type="button" className="button" onClick={() => onCategory('Çekirdek Kahve')}>
              Kahveleri Keşfet
            </button>
            <button type="button" className="button button-outline" onClick={() => onCategory('Ekipman')}>
              Demleme Ekipmanları
            </button>
          </div>
          <dl className="hero-facts">
            <div>
              <dt>5</dt>
              <dd>güncel köken ve harman</dd>
            </div>
            <div>
              <dt>48 sa</dt>
              <dd>içinde kargoda</dd>
            </div>
            <div>
              <dt>2014</dt>
              <dd>yılından beri</dd>
            </div>
          </dl>
        </div>
        <div className="hero-art" aria-hidden="true">
          {featured.map((product) => (
            <div key={product.id} className="hero-card">
              <ProductArt art={product.art} category={product.category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
