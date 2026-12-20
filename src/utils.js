const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'

export const faDigits = (value) =>
  String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)])

export const faNum = (value) =>
  faDigits(Number(value || 0).toLocaleString('en-US')).replace(/,/g, '٬')

export const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(AR_DIGITS.indexOf(digit)))

export const discountPercent = (price, oldPrice) =>
  oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0

export const normalizeText = (text = '') =>
  String(text)
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const matchesSearch = (product, query) => {
  const terms = normalizeText(query).split(' ').filter(Boolean)
  if (!terms.length) return true
  const haystack = normalizeText(
    [product.title, product.tagline, product.brand, product.keywords].join(' '),
  )
  return terms.every((term) => haystack.includes(term))
}

export const categoryTint = (categories, categoryId, fallback = '#f3eee4') =>
  categories.find((category) => category.id === categoryId)?.tint || fallback

export const categoryAccent = (categories, categoryId, fallback = '#0f5d4e') =>
  categories.find((category) => category.id === categoryId)?.accent || fallback
