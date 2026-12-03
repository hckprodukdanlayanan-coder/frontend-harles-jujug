import {describe, expect, it} from 'vitest'
import {safeExternalUrl} from './sanity'

describe('safeExternalUrl', () => {
  it('accepts an allowed HTTPS host', () => {
    expect(safeExternalUrl('https://play.google.com/store/apps', ['play.google.com'])).toBe('https://play.google.com/store/apps')
  })

  it('rejects unsafe protocols and unapproved hosts', () => {
    expect(safeExternalUrl('javascript:alert(1)', ['play.google.com'])).toBe('')
    expect(safeExternalUrl('https://example.com', ['play.google.com'])).toBe('')
  })

  it('validates telephone links', () => {
    expect(safeExternalUrl('tel:+628123456789', [])).toBe('tel:+628123456789')
    expect(safeExternalUrl('tel:javascript', [])).toBe('')
  })
})
