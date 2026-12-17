export const SORT_OPTIONS = [
  { value: 'onerilen', label: 'Önerilen' },
  { value: 'fiyat-artan', label: 'Fiyat: Artan' },
  { value: 'fiyat-azalan', label: 'Fiyat: Azalan' },
  { value: 'puan', label: 'En Yüksek Puan' },
]

export const initialFilters = {
  category: 'Tümü',
  searchText: '',
  query: '',
  sort: 'onerilen',
}

export function typeSearch(filters, text) {
  return { ...filters, searchText: text, query: text }
}

export function selectCategory(filters, category) {
  return { ...filters, category, query: '' }
}

const normalize = (text) => text.toLocaleLowerCase('tr-TR').trim()

const sorters = {
  onerilen: null,
  'fiyat-artan': (a, b) => a.price - b.price,
  'fiyat-azalan': (a, b) => b.price - a.price,
  puan: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
}

export function getVisibleProducts(products, filters) {
  const query = normalize(filters.query)
  const list = products.filter((product) => {
    const inCategory = filters.category === 'Tümü' || product.category === filters.category
    const matches = !query || normalize(`${product.name} ${product.notes.join(' ')}`).includes(query)
    return inCategory && matches
  })
  const sorter = sorters[filters.sort]
  return sorter ? [...list].sort(sorter) : list
}

export function canQuickAdd(product) {
  return product.inStock
}
