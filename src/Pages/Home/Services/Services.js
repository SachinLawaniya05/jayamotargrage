import React from 'react'
import useTitle from '../../../hooks/useTitle'
import ServiceCard from './ServiceCard'

const Services = ({ isPage = false }) => {
  useTitle(isPage ? 'Services' : 'Home')

  return (
    <section
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
        isPage ? 'py-16 sm:py-20' : 'py-20'
      }`}
      data-reveal
    >
      <div className='mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
        <div className='space-y-2'>
          <span className='eyebrow-label'>Service Menu</span>
          <h2 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            Workshop care,{' '}
            <span className='font-editorial text-red-500'>upfront &amp; clear.</span>
          </h2>
        </div>
        <p className='max-w-md text-sm leading-relaxed text-zinc-400'>
          Select a package to see what’s included and reserve a bay slot in under
          a minute.
        </p>
      </div>
      <ServiceCard />
    </section>
  )
}

export default Services
