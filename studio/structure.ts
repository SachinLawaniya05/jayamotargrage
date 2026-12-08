import type { StructureResolver } from 'sanity/structure'
import {
  CogIcon,
  WrenchIcon,
  PackageIcon,
  CalendarIcon,
  CommentIcon,
  HelpCircleIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckmarkCircleIcon,
  UsersIcon,
} from '@sanity/icons'

const SINGLETON_ID = 'siteSettings'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Jaya Motor Garage · Dashboard')
    .items([
      S.listItem()
        .title('Garage Settings & Contact Info')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId(SINGLETON_ID)
        ),
      S.divider(),

      // Bookings & Operations
      S.listItem()
        .title('Pending Bookings')
        .icon(ClockIcon)
        .child(
          S.documentList()
            .title('Pending Bookings')
            .filter('_type == "booking" && status == "pending"')
            .defaultOrdering([{ field: 'appointmentDate', direction: 'asc' }])
        ),
      S.listItem()
        .title('Active & Confirmed Bays')
        .icon(CheckmarkCircleIcon)
        .child(
          S.documentList()
            .title('Active & Confirmed Bays')
            .filter('_type == "booking" && status in ["confirmed", "in-progress"]')
            .defaultOrdering([{ field: 'appointmentDate', direction: 'asc' }])
        ),
      S.documentTypeListItem('booking')
        .title('All Service Bookings')
        .icon(CalendarIcon),

      S.divider(),

      // Customer Inquiries
      S.listItem()
        .title('New Contact Messages')
        .icon(EnvelopeIcon)
        .child(
          S.documentList()
            .title('New Contact Messages')
            .filter('_type == "contactMessage" && status == "new"')
            .defaultOrdering([{ field: 'submittedAt', direction: 'desc' }])
        ),
      S.documentTypeListItem('contactMessage')
        .title('All Contact Messages')
        .icon(EnvelopeIcon),
      S.documentTypeListItem('customer')
        .title('Registered Customers')
        .icon(UsersIcon),

      S.divider(),

      // Catalog & Content
      S.documentTypeListItem('service')
        .title('Garage Services (₹)')
        .icon(WrenchIcon),
      S.documentTypeListItem('product')
        .title('Accessories Shop (₹)')
        .icon(PackageIcon),
      S.divider(),
      S.documentTypeListItem('testimonial')
        .title('Customer Reviews')
        .icon(CommentIcon),
      S.documentTypeListItem('faq')
        .title('FAQs')
        .icon(HelpCircleIcon),
    ])
