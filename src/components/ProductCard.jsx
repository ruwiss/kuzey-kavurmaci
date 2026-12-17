import { canQuickAdd } from '../lib/catalog.js'
import { formatPrice } from '../lib/pricing.js'
import ProductArt from './ProductArt.jsx'
import { HeartIcon, StarIcon } from './Icons.jsx'

export default function ProductCard({ product, isFavorite, onToggleFavorite, onOpen, onQuickAdd }) {
  const available = canQuickAdd(product)
  const stop = (action) => (event) => {
    event.stopPropagation()
    action()
  }

  return (
    <article className={available ? 'card' : 'card sold-out'} onClick={() => onOpen(product)}>
      <div className="card-media">
        <ProductArt art={product.art} category={product.category} label={product.name} />
        {!product.inStock && <span className="tag tag-out">Stokta Yok</span>}
        {product.inStock && product.badge && <span className="tag">{product.badge}</span>}
        <button
          type="button"
          className={isFavorite ? 'favorite active' : 'favorite'}
          onClick={stop(() => onToggleFavorite(product.id))}
          aria-pressed={isFavorite}
          aria-label={`${product.name} ${isFavorite ? 'favorilerden çıkar' : 'favorilere ekle'}`}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{product.category}</span>
          <span className="rating">
            <StarIcon /> {product.rating.toLocaleString('tr-TR')} ({product.reviews})
          </span>
        </div>
        <h3>
          <button type="button" className="card-title" onClick={stop(() => onOpen(product))}>
            {product.name}
          </button>
        </h3>
        <p className="notes">{product.notes.join(' · ')}</p>
        <div className="card-foot">
          <strong className="price">{formatPrice(product.price)}</strong>
          <button
            type="button"
            className="button button-small"
            disabled={!available}
            onClick={stop(() => onQuickAdd(product))}
            aria-label={available ? `${product.name} sepete ekle` : `${product.name} tükendi`}
          >
            {available ? 'Sepete Ekle' : 'Tükendi'}
          </button>
        </div>
      </div>
    </article>
  )
}
