import { useState } from 'react'
import { GRIND_OPTIONS } from '../data/products.js'
import { formatPrice } from '../lib/pricing.js'
import Modal from './Modal.jsx'
import ProductMedia from './ProductMedia.jsx'
import { HeartIcon, MinusIcon, PlusIcon, StarIcon } from './Icons.jsx'

export default function ProductModal({ product, isFavorite, onToggleFavorite, onAdd, onClose }) {
  const [grind, setGrind] = useState(GRIND_OPTIONS[0])
  const [quantity, setQuantity] = useState(1)
  const isCoffee = product.category === 'Çekirdek Kahve'

  return (
    <Modal title={product.name} onClose={onClose} className="product-dialog">
      <div className="product-media">
        <ProductMedia media={product.media} label={product.name} />
      </div>
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="product-meta">
          <span>{product.category}</span>
          <span className="rating">
            <StarIcon /> {product.rating.toLocaleString('tr-TR')} · {product.reviews} değerlendirme
          </span>
        </p>
        <p className="product-price price">{formatPrice(product.price)}</p>
        {!product.inStock && <p className="stock-note">Stokta Yok — yeni parti bekleniyor.</p>}
        <p className="product-description">{product.description}</p>

        <ul className="note-list" aria-label={isCoffee ? 'Tadım notları' : 'Özellikler'}>
          {product.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <dl className="specs">
          {product.details.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {isCoffee && (
          <fieldset className="grind">
            <legend>Öğütme tipi</legend>
            <div className="segmented">
              {GRIND_OPTIONS.map((option) => (
                <label key={option} className={grind === option ? 'selected' : ''}>
                  <input type="radio" name="grind" value={option} checked={grind === option} onChange={() => setGrind(option)} />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="buy-row">
          <div className="stepper" role="group" aria-label="Adet">
            <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity === 1} aria-label="Adedi azalt">
              <MinusIcon />
            </button>
            <output>{quantity}</output>
            <button type="button" onClick={() => setQuantity((value) => Math.min(10, value + 1))} disabled={quantity === 10} aria-label="Adedi artır">
              <PlusIcon />
            </button>
          </div>
          <button type="button" className="button button-grow" onClick={() => onAdd(product, quantity, grind)}>
            Sepete Ekle
          </button>
          <button
            type="button"
            className={isFavorite ? 'favorite active' : 'favorite'}
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          >
            <HeartIcon filled={isFavorite} />
          </button>
        </div>
      </div>
    </Modal>
  )
}
