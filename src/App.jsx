import { useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS } from './data/products.js'
import { getVisibleProducts, initialFilters, selectCategory, typeSearch } from './lib/catalog.js'
import { applyCoupon, computeTotals, getSubtotal } from './lib/pricing.js'
import { createOrderNumber } from './lib/checkout.js'
import { useStoredState } from './lib/useStoredState.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Catalog from './components/Catalog.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import AccountModal from './components/AccountModal.jsx'
import FavoritesModal from './components/FavoritesModal.jsx'
import Footer from './components/Footer.jsx'

const findProduct = (id) => PRODUCTS.find((product) => product.id === id)

export default function App() {
  const [filters, setFilters] = useState(initialFilters)
  const [cart, setCart] = useStoredState('kk-sepet', [])
  const [coupon, setCoupon] = useStoredState('kk-kupon', null)
  const [favorites, setFavorites] = useStoredState('kk-favoriler', [])
  const [orders, setOrders] = useStoredState('kk-siparisler', [])
  const [user, setUser] = useStoredState('kk-kullanici', null)
  const [overlay, setOverlay] = useState(null)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  const items = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = findProduct(line.id)
        return product ? [{ ...line, name: product.name, price: product.price, media: product.media }] : []
      }),
    [cart],
  )
  const totals = computeTotals(items, coupon)
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const visibleProducts = getVisibleProducts(PRODUCTS, filters)
  const favoriteProducts = PRODUCTS.filter((product) => favorites.includes(product.id))

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const notify = (message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }

  const addToCart = (product, quantity = 1, grind) => {
    const option = product.category === 'Çekirdek Kahve' ? grind || 'Çekirdek' : null
    const key = option ? `${product.id}:${option}` : product.id
    setCart((current) =>
      current.some((line) => line.key === key)
        ? current.map((line) => (line.key === key ? { ...line, quantity: line.quantity + quantity } : line))
        : [...current, { key, id: product.id, grind: option, quantity }],
    )
    notify(`${product.name} sepete eklendi.`)
  }

  const changeQuantity = (key, delta) =>
    setCart((current) =>
      current.map((line) => (line.key === key ? { ...line, quantity: Math.max(1, line.quantity + delta) } : line)),
    )

  const removeLine = (key) => setCart((current) => current.filter((line) => line.key !== key))

  const submitCoupon = (code) => {
    const next = applyCoupon(code, getSubtotal(items))
    if (next) setCoupon(next)
    return Boolean(next)
  }

  const toggleFavorite = (id) =>
    setFavorites((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const placeOrder = (form) => {
    const order = {
      number: createOrderNumber(orders.map((item) => item.number)),
      date: new Date().toISOString(),
      customer: form,
      items: items.map(({ key, name, grind, quantity, price }) => ({ key, name, grind, quantity, price })),
      coupon: coupon?.code ?? null,
      totals,
    }
    setOrders((current) => [order, ...current])
    setCart([])
    setCoupon(null)
    return order
  }

  const chooseCategory = (category) => setFilters((current) => selectCategory(current, category))

  const goToCategory = (category) => {
    chooseCategory(category)
    document.getElementById('magaza')?.scrollIntoView({ behavior: 'smooth' })
  }

  const close = () => setOverlay(null)
  const openProduct = (product) => setOverlay({ type: 'product', id: product.id })

  return (
    <>
      <Header
        activeCategory={filters.category}
        onCategory={goToCategory}
        cartCount={cartCount}
        favoriteCount={favorites.length}
        user={user}
        onOpenCart={() => setOverlay({ type: 'cart' })}
        onOpenFavorites={() => setOverlay({ type: 'favorites' })}
        onOpenAccount={() => setOverlay({ type: 'account' })}
      />

      <main>
        <Hero onCategory={goToCategory} onOpen={openProduct} />
        <Catalog
          filters={filters}
          products={visibleProducts}
          favorites={favorites}
          onSearch={(text) => setFilters((current) => typeSearch(current, text))}
          onCategory={chooseCategory}
          onSort={(sort) => setFilters((current) => ({ ...current, sort }))}
          onReset={() => setFilters(initialFilters)}
          onToggleFavorite={toggleFavorite}
          onOpen={openProduct}
          onQuickAdd={(product) => addToCart(product)}
        />
      </main>

      <Footer onCategory={goToCategory} />

      {overlay?.type === 'product' && (
        <ProductModal
          product={findProduct(overlay.id)}
          isFavorite={favorites.includes(overlay.id)}
          onToggleFavorite={toggleFavorite}
          onAdd={(product, quantity, grind) => {
            addToCart(product, quantity, grind)
            close()
          }}
          onClose={close}
        />
      )}
      {overlay?.type === 'cart' && (
        <CartDrawer
          items={items}
          totals={totals}
          coupon={coupon}
          onQuantity={changeQuantity}
          onRemove={removeLine}
          onApplyCoupon={submitCoupon}
          onRemoveCoupon={() => setCoupon(null)}
          onCheckout={() => setOverlay({ type: 'checkout' })}
          onClose={close}
        />
      )}
      {overlay?.type === 'checkout' && (
        <CheckoutModal
          items={items}
          totals={totals}
          coupon={coupon}
          user={user}
          onSubmit={placeOrder}
          onShowOrders={() => setOverlay({ type: 'account' })}
          onClose={close}
        />
      )}
      {overlay?.type === 'account' && (
        <AccountModal
          user={user}
          orders={orders}
          favorites={favoriteProducts}
          onLogin={setUser}
          onLogout={() => setUser(null)}
          onOpenProduct={openProduct}
          onClose={close}
        />
      )}
      {overlay?.type === 'favorites' && (
        <FavoritesModal
          products={favoriteProducts}
          onOpenProduct={openProduct}
          onRemove={toggleFavorite}
          onClose={close}
        />
      )}

      <div className="toast-region" role="status" aria-live="polite">
        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  )
}
