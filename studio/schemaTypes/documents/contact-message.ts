import { defineType, defineField } from 'sanity'
import { EnvelopeIcon } from '@sanity/icons'

export const contactMessage = defineType({
  name: 'contactMessage',
  title: 'Customer Message',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Customer Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Area / Address',
      type: 'string',
    }),
    defineField({
      name: 'message',
      title: 'Message',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Inquiry Status',
      type: 'string',
      initialValue: 'new',
      options: {
        list: [
          { title: 'New Inquiry', value: 'new' },
          { title: 'Replied', value: 'replied' },
          { title: 'Resolved', value: 'resolved' },
        ],
      },
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'message',
      status: 'status',
    },
    prepare({ title, subtitle, status }) {
      return {
        title: `${title || 'Customer'} (${(status || 'new').toUpperCase()})`,
        subtitle: subtitle || '',
      }
    },
  },
})
