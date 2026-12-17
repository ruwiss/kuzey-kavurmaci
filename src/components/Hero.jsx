import { PRODUCTS } from '../data/products.js'
import { formatPrice } from '../lib/pricing.js'
import { ArrowIcon } from './Icons.jsx'

const lots = PRODUCTS.filter((product) => product.category === 'Çekirdek Kahve')
const detail = (product, term) => product.details.find(([name]) => name === term)?.[1]

export default function Hero({ onCategory, onOpen }) {
  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <div className="hero-copy">
          <h1>Salı ve cuma kavuruyoruz.</h1>
          <p className="hero-lead">
            Üreticisini tanıdığımız çekirdekleri Kadıköy’de küçük partiler halinde kavuruyor, tazeliğini kaybetmeden kapınıza gönderiyoruz.
          </p>
          <div className="hero-actions">
            <button type="button" className="button" onClick={() => onCategory('Çekirdek Kahve')}>
              Kahveleri Keşfet
            </button>
            <button type="button" className="button button-outline" onClick={() => onCategory('Ekipman')}>
              Demleme Ekipmanları
            </button>
          </div>
          <ul className="hero-meta">
            <li>2014’ten beri Kadıköy’de</li>
            <li>5 güncel köken ve harman</li>
            <li>48 saat içinde kargoda</li>
          </ul>
        </div>
        <div className="hero-photo">
          <img src={`${import.meta.env.BASE_URL}img/kavurma.jpg`} alt="Soğutma tepsisinde karıştırılan taze kavrulmuş kahve çekirdekleri" width="1400" height="1100" />
        </div>
      </div>

      <div className="container ledger">
        <div className="ledger-head">
          <h2>Tezgâhtaki kahveler</h2>
          <div className="ledger-row ledger-columns" aria-hidden="true">
            <span>Köken</span>
            <span>Tadım notları</span>
            <span>İşlem</span>
            <span>Kavrum</span>
            <span className="ledger-price">250 g</span>
          </div>
        </div>
        <ul>
          {lots.map((product) => (
            <li key={product.id}>
              <button type="button" className="ledger-row" onClick={() => onOpen(product)}>
                <span className="ledger-origin">
                  <span className="swatch" style={{ background: product.media.label.color }} aria-hidden="true" />
                  <strong>{product.media.label.name}</strong>
                  <small>{product.media.label.country}</small>
                </span>
                <span className="ledger-notes">{product.notes.join(', ')}</span>
                <span className="ledger-process">{detail(product, 'İşlem')}</span>
                <span className="ledger-roast">{detail(product, 'Kavrum')}</span>
                <span className="ledger-price">
                  {formatPrice(product.price)}
                  <ArrowIcon />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
