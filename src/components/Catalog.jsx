import { CATEGORIES } from '../data/products.js'
import { SORT_OPTIONS } from '../lib/catalog.js'
import ProductCard from './ProductCard.jsx'
import { SearchIcon } from './Icons.jsx'

export default function Catalog({ filters, products, favorites, onSearch, onCategory, onSort, onReset, onToggleFavorite, onOpen, onQuickAdd }) {
  return (
    <section className="catalog" id="magaza">
      <div className="container section-head">
        <h2>Bu haftanın seçkisi</h2>
        <p className="result-count">{products.length} ürün listeleniyor</p>
      </div>

      <div className="toolbar">
        <div className="container toolbar-row">
          <div className="tabs" role="tablist" aria-label="Kategoriler">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filters.category === category}
                className={filters.category === category ? 'tab active' : 'tab'}
                onClick={() => onCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <label className="search">
              <SearchIcon />
              <input
                type="search"
                value={filters.searchText}
                onChange={(event) => onSearch(event.target.value)}
                placeholder="Ürün veya tadım notu ara"
                aria-label="Ürün veya tadım notu ara"
              />
            </label>
            <label className="sort">
              <span>Sırala</span>
              <select value={filters.sort} onChange={(event) => onSort(event.target.value)}>
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="container">
        {products.length === 0 ? (
          <div className="empty empty-catalog">
            <h3>Aramanıza uygun ürün bulamadık</h3>
            <p>Farklı bir kelime deneyin ya da filtreleri temizleyin.</p>
            <button type="button" className="button button-outline" onClick={onReset}>
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onOpen={onOpen}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
