import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getBusinessDirectoryPath,
  slugifyBusinessName,
} from './businessDirectory.js'

test('business names become readable URL slugs', () => {
  assert.equal(slugifyBusinessName('Lee & Sons Café'), 'lee-and-sons-cafe')
  assert.equal(slugifyBusinessName('  A Place... Here!  '), 'a-place-here')
  assert.equal(slugifyBusinessName('💚'), 'business')
})

test('business profile paths remain unique when names match', () => {
  const firstPath = getBusinessDirectoryPath({ id: 'one', name: 'Main Street Market' })
  const secondPath = getBusinessDirectoryPath({ id: 'two', name: 'Main Street Market' })

  assert.equal(firstPath, '/directory/one/main-street-market/')
  assert.equal(secondPath, '/directory/two/main-street-market/')
  assert.notEqual(firstPath, secondPath)
})

test('business IDs are safely encoded in profile paths', () => {
  assert.equal(
    getBusinessDirectoryPath({ id: 'location/42', name: 'Test' }),
    '/directory/location%2F42/test/',
  )
  assert.equal(getBusinessDirectoryPath({ name: 'Missing ID' }), '/directory/')
})
