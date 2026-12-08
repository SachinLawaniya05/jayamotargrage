import { defineType, defineField } from 'sanity'
import { CalendarIcon } from '@sanity/icons'

export const booking = defineType({
  name: 'booking',
  title: 'Service Booking',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'customerEmail',
      title: 'Customer Email',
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
      name: 'vehicleModel',
      title: 'Vehicle Make & Model',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'vehicleNumber',
      title: 'Registration Number',
      type: 'string',
    }),
    defineField({
      name: 'service',
      title: 'Selected Service',
      type: 'reference',
      to: [{ type: 'service' }],
    }),
    defineField({
      name: 'serviceTitle',
      title: 'Service Title Snapshot',
      type: 'string',
    }),
    defineField({
      name: 'appointmentDate',
      title: 'Appointment Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'timeSlot',
      title: 'Preferred Time Slot',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'notes',
      title: 'Customer Notes',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'status',
      title: 'Booking Status',
      type: 'string',
      initialValue: 'pending',
      options: {
        list: [
          { title: 'Pending Confirmation', value: 'pending' },
          { title: 'Confirmed', value: 'confirmed' },
          { title: 'In Bay / Servicing', value: 'in-progress' },
          { title: 'Completed', value: 'completed' },
          { title: 'Cancelled', value: 'cancelled' },
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: 'customerName',
      subtitle: 'vehicleModel',
      date: 'appointmentDate',
      status: 'status',
    },
    prepare({ title, subtitle, date, status }) {
      return {
        title: `${title || 'Customer'} — ${subtitle || 'Vehicle'}`,
        subtitle: `${date || 'No date'} · ${(status || 'pending').toUpperCase()}`,
      }
    },
  },
})
