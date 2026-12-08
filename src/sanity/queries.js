import { defineQuery } from 'groq'

const imageFragment = /* groq */ `
  asset->{
    _id,
    url,
    metadata { lqip, dimensions }
  },
  alt
`

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings"][0]{
    garageName,
    tagline,
    heroEyebrow,
    heroHeadline,
    heroSubheadline,
    phone,
    whatsapp,
    email,
    address,
    workingHours,
    stats[]{
      _key,
      value,
      label
    }
  }
`)

export const SERVICES_QUERY = defineQuery(/* groq */ `
  *[_type == "service"] | order(serviceCode asc, _createdAt asc){
    _id,
    title,
    "slug": slug.current,
    serviceCode,
    category,
    price,
    duration,
    badge,
    featured,
    shortDescription,
    description,
    image { ${imageFragment} },
    facilities[]{
      _key,
      name,
      details
    }
  }
`)

export const SERVICE_BY_ID_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && (_id == $id || slug.current == $id)][0]{
    _id,
    title,
    "slug": slug.current,
    serviceCode,
    category,
    price,
    duration,
    badge,
    shortDescription,
    description,
    image { ${imageFragment} },
    facilities[]{
      _key,
      name,
      details
    }
  }
`)

export const PRODUCTS_QUERY = defineQuery(/* groq */ `
  *[_type == "product"] | order(_createdAt desc){
    _id,
    name,
    "slug": slug.current,
    category,
    price,
    badge,
    inStock,
    externalImageUrl,
    image { ${imageFragment} },
    description,
    specs
  }
`)

export const TESTIMONIALS_QUERY = defineQuery(/* groq */ `
  *[_type == "testimonial"] | order(_createdAt desc){
    _id,
    customerName,
    vehicleModel,
    serviceType,
    rating,
    quote
  }
`)

export const FAQS_QUERY = defineQuery(/* groq */ `
  *[_type == "faq"] | order(order asc){
    _id,
    question,
    answer,
    order
  }
`)

export const BOOKINGS_BY_EMAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "booking" && customerEmail == $email] | order(appointmentDate desc, _createdAt desc){
    _id,
    customerName,
    customerEmail,
    phone,
    vehicleModel,
    vehicleNumber,
    serviceTitle,
    appointmentDate,
    timeSlot,
    notes,
    status,
    _createdAt
  }
`)

export const ALL_BOOKINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "booking"] | order(appointmentDate desc, _createdAt desc){
    _id,
    customerName,
    customerEmail,
    phone,
    vehicleModel,
    vehicleNumber,
    serviceTitle,
    appointmentDate,
    timeSlot,
    notes,
    status,
    _createdAt
  }
`)

export const ALL_MESSAGES_QUERY = defineQuery(/* groq */ `
  *[_type == "contactMessage"] | order(submittedAt desc, _createdAt desc){
    _id,
    name,
    email,
    phone,
    address,
    message,
    status,
    submittedAt,
    _createdAt
  }
`)

export const ALL_CUSTOMERS_QUERY = defineQuery(/* groq */ `
  *[_type == "customer"] | order(lastLoginAt desc, _createdAt desc){
    _id,
    name,
    email,
    phone,
    authProvider,
    avatarUrl,
    lastLoginAt,
    _createdAt
  }
`)
