import { urlFor } from '../sanity/client'
import serviceImg1 from '../assets/images/services/service-oil.jpg'
import serviceImg2 from '../assets/images/services/22.jpg'
import serviceImg3 from '../assets/images/services/service-periodic.jpg'
import serviceImg4 from '../assets/images/services/44.jpg'
import serviceImg5 from '../assets/images/services/service-battery.jpg'
import serviceImg6 from '../assets/images/services/66.jpg'

const SERVICE_FALLBACK_BY_SLUG = {
  'synthetic-oil-filter-service': serviceImg1,
  'synthetic-engine-oil-filter-care': serviceImg1,
  'obd-ii-ecu-sensor-diagnostics': serviceImg2,
  'obd-ii-computer-diagnostics-tuning': serviceImg2,
  'complete-periodic-car-service': serviceImg3,
  'complete-car-periodic-servicing': serviceImg3,
  'brake-pad-rotor-fluid-overhaul': serviceImg4,
  'brake-rotor-pad-fluid-overhaul': serviceImg4,
  'battery-alternator-health-check': serviceImg5,
  'battery-alternator-starter-health': serviceImg5,
  '4-wheel-alignment-balancing': serviceImg6,
  'wheel-alignment-suspension-balance': serviceImg6,
}

const SERVICE_FALLBACK_BY_CATEGORY = {
  'engine-oil': serviceImg1,
  diagnostics: serviceImg2,
  'full-care': serviceImg3,
  'brakes-suspension': serviceImg4,
}

/**
 * Resolves a Sanity image object to an optimized CDN URL, falling back to
 * local/external URLs or category/slug-matched service imagery.
 */
export function resolveImageUrl(item, width = 800) {
  if (!item) return ''
  if (item.image?.asset) {
    const built = urlFor(item.image)?.width(width).auto('format').quality(85).url()
    if (built) return built
  }
  if (item.fallbackImg) return item.fallbackImg
  if (item.externalImageUrl) return item.externalImageUrl
  if (item.img) return item.img

  const slug = typeof item.slug === 'string' ? item.slug : item.slug?.current
  if (slug && SERVICE_FALLBACK_BY_SLUG[slug]) {
    return SERVICE_FALLBACK_BY_SLUG[slug]
  }
  if (item.category && SERVICE_FALLBACK_BY_CATEGORY[item.category]) {
    return SERVICE_FALLBACK_BY_CATEGORY[item.category]
  }

  return ''
}
