const productTones = ['walnut', 'copper', 'forest', 'sage', 'gold', 'clay']

const genericCategoryPattern = /^(loveleeva )?(collection|goods)$/i
const luffaPattern = /\b(?:loofah?|luffa|loffa)s?\b/i
const soapPattern = /\bsoaps?\b/i
const woodcraftPattern = /\b(?:board|cherry|hickory|maple|oak|pine|pipe|poplar|poppler|scraper|tray|walnut|wood|wooden)\b/i

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function storefrontCategoryLabel(categoryLabel, productName) {
  if (!genericCategoryPattern.test(categoryLabel)) return categoryLabel
  if (luffaPattern.test(productName)) return 'Luffa'
  if (soapPattern.test(productName)) return 'Soaps'
  if (woodcraftPattern.test(productName)) return 'Woodcraft'

  return 'LoveLeeVA Collection'
}

export function normalizeStoreProduct(product, index) {
  const rawCategoryLabel = product.categoryLabel || 'LoveLeeVA Goods'
  const trimmedCategoryLabel = rawCategoryLabel.trim()
  const productName = product.name || 'Handmade good'
  const categoryLabel = storefrontCategoryLabel(trimmedCategoryLabel, productName)
  const inventoryCount = Math.max(0, Math.floor(Number(product.inventoryCount) || 0))
  const hasDescription = Boolean(product.description?.trim())

  return {
    id: String(product.id),
    odooId: Number(product.odooId),
    sku: product.sku || null,
    name: productName,
    category: slugify(categoryLabel) || 'goods',
    categoryLabel,
    price: Number(product.price) || 0,
    description: product.description || 'A small-batch piece made in Lee County, Virginia.',
    hasDescription,
    details: product.sku ? `Item ${product.sku}` : 'Handmade in Southwest Virginia',
    badge: inventoryCount === 1 ? 'One available' : null,
    inventoryCount,
    image: product.imageUrl || null,
    imageAlt: productName,
    tone: productTones[index % productTones.length],
  }
}

export function createProductCategories(products) {
  const categories = new Map()

  products.forEach((product) => {
    if (!categories.has(product.category)) {
      categories.set(product.category, product.categoryLabel)
    }
  })

  return [
    { value: 'all', label: 'All goods' },
    ...Array.from(categories, ([value, label]) => ({ value, label })),
  ]
}

export function isRandomizedScraperProduct(product) {
  return Boolean(
    product
    && Math.abs(Number(product.price) - 7) < 0.001
    && /(?:scraper|scarper)/i.test(String(product.name || '')),
  )
}

export function formatMoney(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value)
}
