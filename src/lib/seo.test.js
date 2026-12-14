import assert from 'node:assert/strict'
import test from 'node:test'
import {
  canonicalUrlForPath,
  getSeoForPath,
  normalizeRoutePath,
  robotsContentForPage,
  seoPages,
  siteOrigin,
} from './seo.js'

test('SEO registry has unique canonical paths, titles, and valid summaries', () => {
  const paths = new Set()
  const titles = new Set()

  seoPages.forEach((page) => {
    assert.equal(page.path, normalizeRoutePath(page.path))
    assert.equal(paths.has(page.path), false, `Duplicate path: ${page.path}`)
    assert.equal(titles.has(page.title), false, `Duplicate title: ${page.title}`)
    assert.ok(page.title.length <= 60, `Title is too long: ${page.title}`)
    assert.ok(page.description.length <= 160, `Description is too long: ${page.path}`)

    paths.add(page.path)
    titles.add(page.title)

    if (page.index) {
      assert.match(page.lastModified, /^\d{4}-\d{2}-\d{2}$/)
    }

    if (page.type === 'article') {
      assert.match(page.publishedTime, /^\d{4}-\d{2}-\d{2}$/)
      assert.match(page.modifiedTime, /^\d{4}-\d{2}-\d{2}$/)
      assert.ok(page.modifiedTime >= page.publishedTime)
    }
  })
})

test('canonical URLs use HTTPS and one trailing slash', () => {
  assert.equal(canonicalUrlForPath('/'), `${siteOrigin}/`)
  assert.equal(canonicalUrlForPath('/about'), `${siteOrigin}/about/`)
  assert.equal(canonicalUrlForPath('/about///'), `${siteOrigin}/about/`)
})

test('unknown routes are noindex, nofollow, and have no canonical', () => {
  const page = getSeoForPath('/missing-page/')

  assert.equal(page.path, '/missing-page')
  assert.equal(page.canonical, false)
  assert.equal(robotsContentForPage(page), 'noindex, nofollow')
})

test('dynamic business profiles get canonical, noindex loading metadata', () => {
  const page = getSeoForPath('/directory/business-123/sample-business/')

  assert.equal(page.path, '/directory/business-123/sample-business')
  assert.equal(page.canonical, true)
  assert.equal(robotsContentForPage(page), 'noindex, follow')
  assert.equal(
    canonicalUrlForPath(page.path),
    `${siteOrigin}/directory/business-123/sample-business/`,
  )
})
