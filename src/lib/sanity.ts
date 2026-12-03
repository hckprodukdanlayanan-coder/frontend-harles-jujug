import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: 'md175eyt',
  dataset: 'production',
  // Use the API directly in local development so newly published documents
  // are visible immediately instead of waiting for the CDN cache to refresh.
  useCdn: false,
  apiVersion: '2024-03-01',
})

const SAFE_EXTERNAL_PROTOCOLS = new Set(['https:', 'tel:'])

/** Only allow protocols and hosts that are explicitly used by the public site. */
export function safeExternalUrl(value: unknown, allowedHosts: readonly string[] = [], fallback = '') {
  if (typeof value !== 'string' || !value.trim()) return fallback
  const candidate = value.trim()

  if (candidate.startsWith('#')) return candidate

  try {
    const parsed = new URL(candidate)
    if (!SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) return fallback
    if (parsed.protocol === 'tel:') return /^tel:\+?[0-9 ()-]{3,25}$/i.test(candidate) ? candidate : fallback
    if (!allowedHosts.includes(parsed.hostname.toLowerCase())) return fallback
    return parsed.href
  } catch {
    return fallback
  }
}

export function safeSanityAssetUrl(value: unknown) {
  return safeExternalUrl(value, ['cdn.sanity.io', 'images.unsplash.com'])
}

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: unknown) {
  return builder.image(source as Parameters<typeof builder.image>[0])
}
