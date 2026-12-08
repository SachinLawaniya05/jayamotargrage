import { defineType, defineField } from 'sanity'
import { UsersIcon } from '@sanity/icons'

export const customer = defineType({
  name: 'customer',
  title: 'Customer Account',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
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
    }),
    defineField({
      name: 'authProvider',
      title: 'Sign-In Method',
      type: 'string',
      initialValue: 'email',
      options: {
        list: [
          { title: 'Email & Password', value: 'email' },
          { title: 'Google Sign-In', value: 'google' },
        ],
      },
    }),
    defineField({
      name: 'avatarUrl',
      title: 'Avatar URL',
      type: 'url',
    }),
    defineField({
      name: 'lastLoginAt',
      title: 'Last Login',
      type: 'datetime',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
      provider: 'authProvider',
    },
    prepare({ title, subtitle, provider }) {
      return {
        title: title || subtitle || 'Customer',
        subtitle: `${subtitle || ''} · ${(provider || 'email').toUpperCase()}`,
      }
    },
  },
})
