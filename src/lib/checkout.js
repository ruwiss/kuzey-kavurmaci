export const CITIES = ['Adana', 'Ankara', 'Antalya', 'Bursa', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'İstanbul', 'İzmir', 'Kayseri', 'Kocaeli', 'Konya', 'Mersin', 'Muğla', 'Samsun', 'Trabzon']

export const PAYMENT_METHODS = ['Kapıda Ödeme', 'Havale / EFT', 'Kart (Demo)']

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function validateCheckout(form) {
  const errors = {}
  if (form.fullName.trim().length < 3) errors.fullName = 'Lütfen adınızı ve soyadınızı yazın.'
  if (!form.email.trim()) errors.email = 'Lütfen e-posta adresinizi yazın.'
  if (form.address.trim().length < 10) errors.address = 'Lütfen açık teslimat adresinizi yazın.'
  if (!form.city) errors.city = 'Lütfen şehir seçin.'
  return errors
}

export function createOrderNumber(existing = [], year = new Date().getFullYear()) {
  let number
  do {
    number = `KK-${year}-${Math.floor(1000 + Math.random() * 9000)}`
  } while (existing.includes(number))
  return number
}
