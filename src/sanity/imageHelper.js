import { urlFor } from '../sanity/client'

/**
 * Resolves a Sanity image object to an optimized CDN URL, falling back to
 * local/external URLs when running with seed fallback data.
 */
export function resolveImageUrl(item, width = 800) {
  if (!item) return ''
  if (item.image?.asset) {
    const built = urlFor(item.image)?.width(width).auto('format').quality(85).url()
    if (built) return built
  }
  return item.fallbackImg || item.externalImageUrl || item.img || ''
}
