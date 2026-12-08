import { facility } from './objects/facility'
import { siteSettings } from './documents/site-settings'
import { service } from './documents/service'
import { product } from './documents/product'
import { testimonial } from './documents/testimonial'
import { faq } from './documents/faq'
import { booking } from './documents/booking'
import { contactMessage } from './documents/contact-message'
import { customer } from './documents/customer'

export const schemaTypes = [
  // Objects
  facility,
  // Documents
  siteSettings,
  service,
  product,
  booking,
  contactMessage,
  customer,
  testimonial,
  faq,
]
