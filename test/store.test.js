import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PRODUCTS } from '../src/data/products.js'
import { applyCoupon, computeTotals, formatPrice } from '../src/lib/pricing.js'
import { canQuickAdd, getVisibleProducts, initialFilters, selectCategory, typeSearch } from '../src/lib/catalog.js'
import { createOrderNumber, validateCheckout } from '../src/lib/checkout.js'

const line = (price, quantity = 1) => ({ price, quantity })

test('fiyatlar Türk Lirası biçiminde yazılır', () => {
  assert.equal(formatPrice(420), '420,00 ₺')
  assert.equal(formatPrice(1450), '1.450,00 ₺')
})

test('500 ₺ altındaki sepete 79 ₺ kargo eklenir, üzeri ücretsizdir', () => {
  assert.equal(computeTotals([line(420)], null).total, 499)
  assert.equal(computeTotals([line(420, 2)], null).shipping, 0)
})

test('HOSGELDIN15 sepet tutarının %15’ini düşer', () => {
  const coupon = applyCoupon('hosgeldin15', 400)
  assert.equal(coupon.amount, 60)
  assert.equal(computeTotals([line(400)], coupon).total, 419)
})

test('KAHVE100 sabit 100 ₺ indirim verir', () => {
  const coupon = applyCoupon('KAHVE100', 420)
  assert.equal(coupon.amount, 100)
  assert.equal(computeTotals([line(420)], coupon).total, 399)
})

test('tanımsız indirim kodu reddedilir', () => {
  assert.equal(applyCoupon('BEDAVA', 500), null)
})

test('arama ürün adı ve tadım notlarında eşleşir', () => {
  const byName = getVisibleProducts(PRODUCTS, typeSearch(initialFilters, 'yirgacheffe'))
  const byNote = getVisibleProducts(PRODUCTS, typeSearch(initialFilters, 'bergamot'))
  assert.deepEqual(byName.map((p) => p.id), ['etiyopya-yirgacheffe'])
  assert.deepEqual(byNote.map((p) => p.id), ['etiyopya-yirgacheffe'])
})

test('kategori sekmesi o kategorinin tüm ürünlerini listeler', () => {
  const filters = selectCategory(typeSearch(initialFilters, 'V60'), 'Çekirdek Kahve')
  const expected = PRODUCTS.filter((p) => p.category === 'Çekirdek Kahve')
  assert.equal(getVisibleProducts(PRODUCTS, filters).length, expected.length)
})

test('stokta olmayan ürün hızlı eklenemez', () => {
  assert.equal(canQuickAdd(PRODUCTS.find((p) => p.id === 'hario-cam-karaf')), false)
})

test('zorunlu alanlar doluysa sipariş formu geçerlidir', () => {
  const form = { fullName: 'Deniz Yılmaz', email: 'deniz@ornek.com', phone: '', address: 'Moda Cad. No: 12 Kadıköy', city: 'İstanbul' }
  assert.deepEqual(validateCheckout(form), {})
  assert.ok(validateCheckout({ ...form, fullName: '' }).fullName)
})

test('sipariş numarası KK-YIL-XXXX biçimindedir', () => {
  assert.match(createOrderNumber([], 2026), /^KK-2026-\d{4}$/)
})
