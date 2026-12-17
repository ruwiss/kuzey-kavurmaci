import { formatPrice } from '../lib/pricing.js'
import Modal from './Modal.jsx'
import ProductArt from './ProductArt.jsx'

export default function FavoritesModal({ products, onOpenProduct, onRemove, onClose }) {
  return (
    <Modal title="Favorilerim" onClose={onClose} variant="drawer" className="drawer">
      <h2 className="drawer-title">Favorilerim</h2>
      {products.length === 0 ? (
        <div className="empty">
          <h3>Favori listeniz boş</h3>
          <p>Beğendiğiniz ürünlerdeki kalp simgesine dokunun.</p>
        </div>
      ) : (
        <div className="drawer-scroll">
          <ul className="lines">
            {products.map((product) => (
              <li key={product.id} className="line">
                <div className="thumb">
                  <ProductArt art={product.art} category={product.category} />
                </div>
                <div className="line-info">
                  <p className="line-name">{product.name}</p>
                  <p className="line-option">{formatPrice(product.price)}</p>
                  <button type="button" className="link" onClick={() => onRemove(product.id)} aria-label={`${product.name} favorilerden çıkar`}>
                    Kaldır
                  </button>
                </div>
                <button type="button" className="button button-outline button-small" onClick={() => onOpenProduct(product)}>
                  İncele
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  )
}
