export const FREE_SHIPPING_LIMIT = 500
export const SHIPPING_FEE = 79

export const COUPONS = {
  HOSGELDIN15: { type: 'percent', value: 15, label: '%15 hoş geldin indirimi' },
  KAHVE100: { type: 'fixed', value: 100, label: '100 ₺ indirim' },
}

const priceFormat = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatPrice(value) {
  return `${priceFormat.format(value)} ₺`
}

export function roundMoney(value) {
  return Math.round(value * 100) / 100
}

export function getSubtotal(items) {
  return roundMoney(items.reduce((sum, item) => sum + item.price * item.quantity, 0))
}

export function applyCoupon(rawCode, subtotal) {
  const code = rawCode.trim().toUpperCase().replaceAll('İ', 'I')
  const coupon = COUPONS[code]
  if (!coupon) return null
  const amount = coupon.type === 'percent' ? roundMoney((subtotal * coupon.value) / 100) : coupon.value
  return { code, amount }
}

export function computeTotals(items, coupon) {
  const subtotal = getSubtotal(items)
  const discount = coupon ? coupon.amount : 0
  const discounted = roundMoney(subtotal - discount)
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE
  return { subtotal, discount, discounted, shipping, total: roundMoney(discounted + shipping) }
}
