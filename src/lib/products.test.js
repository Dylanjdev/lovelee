import assert from 'node:assert/strict'
import test from 'node:test'
import {
  createProductCategories,
  isRandomizedScraperProduct,
  normalizeStoreProduct,
} from './products.js'

test('identifies only the randomized seven-dollar scraper product', () => {
  assert.equal(isRandomizedScraperProduct({ name: 'Board Scraper', price: 7 }), true)
  assert.equal(isRandomizedScraperProduct({ name: 'Board Scarper', price: 7 }), true)
  assert.equal(isRandomizedScraperProduct({ name: 'Board Scraper', price: 8 }), false)
  assert.equal(isRandomizedScraperProduct({ name: 'Cherry Pipe', price: 7 }), false)
})

test('uses specific Odoo categories and classifies generic storefront goods', () => {
  const products = [
    normalizeStoreProduct({ id: 1, name: 'Blue Lace Tee', categoryLabel: 'Crochet & Wearables' }, 0),
    normalizeStoreProduct({ id: 2, name: 'Home-Grown Luffa, Large', categoryLabel: 'LoveLeeVA Goods' }, 1),
    normalizeStoreProduct({ id: 3, name: 'Lavender Soap', categoryLabel: 'Goods' }, 2),
    normalizeStoreProduct({ id: 4, name: 'Walnut Charcuterie Board', categoryLabel: 'LoveLeeVA Goods' }, 3),
  ]

  assert.deepEqual(
    products.map(({ category, categoryLabel }) => ({ category, categoryLabel })),
    [
      { category: 'crochet-wearables', categoryLabel: 'Crochet & Wearables' },
      { category: 'luffa', categoryLabel: 'Luffa' },
      { category: 'soaps', categoryLabel: 'Soaps' },
      { category: 'woodcraft', categoryLabel: 'Woodcraft' },
    ],
  )
  assert.deepEqual(createProductCategories(products), [
    { value: 'all', label: 'All goods' },
    { value: 'crochet-wearables', label: 'Crochet & Wearables' },
    { value: 'luffa', label: 'Luffa' },
    { value: 'soaps', label: 'Soaps' },
    { value: 'woodcraft', label: 'Woodcraft' },
  ])
})
