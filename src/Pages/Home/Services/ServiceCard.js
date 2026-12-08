import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiClock } from 'react-icons/fi'
import { useSanityData } from '../../../hooks/useSanityData'
import { SERVICES_QUERY } from '../../../sanity/queries'
import { FALLBACK_SERVICES, formatINR } from '../../../sanity/fallbackData'
import { resolveImageUrl } from '../../../sanity/imageHelper'

const CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'engine-oil', label: 'Engine & Oil' },
  { id: 'diagnostics', label: 'Diagnostics' },
  { id: 'brakes-suspension', label: 'Brakes & Wheels' },
  { id: 'full-care', label: 'Periodic Service' },
]

const ServiceCard = () => {
  const { data: services, loading } = useSanityData(
    SERVICES_QUERY,
    {},
    FALLBACK_SERVICES
  )
  const [activeCategory, setActiveCategory] = useState('all')

  const list = Array.isArray(services) ? services : FALLBACK_SERVICES
  const filtered =
    activeCategory === 'all'
      ? list
      : list.filter((s) => s.category === activeCategory)

  return (
    <div className='space-y-8'>
      {/* Minimal Filter Tabs */}
      <div className='flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4'>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              type='button'
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className='h-96 animate-pulse rounded-2xl border border-white/[0.08] bg-zinc-900/50'
            />
          ))}
        </div>
      ) : (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {filtered.map((service) => {
            const imgUrl = resolveImageUrl(service, 720)
            return (
              <article
                key={service._id}
                className='surface-card group flex flex-col overflow-hidden'
              >
                <div className='relative h-52 w-full overflow-hidden bg-zinc-900'>
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={service.image?.alt || service.title}
                      className='h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]'
                      loading='lazy'
                    />
                  ) : (
                    <div className='flex h-full items-center justify-center text-xs text-zinc-600'>
                      No preview
                    </div>
                  )}
                  <div className='absolute inset-0 bg-gradient-to-t from-[#121418] via-transparent to-transparent' />

                  {service.badge && (
                    <span className='absolute left-4 top-4 rounded-md bg-zinc-950/85 px-2.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-sm border border-white/10'>
                      {service.badge}
                    </span>
                  )}
                </div>

                <div className='flex flex-1 flex-col p-6'>
                  <div className='flex items-baseline justify-between gap-4'>
                    <h3 className='font-display text-lg font-semibold text-zinc-100'>
                      {service.title}
                    </h3>
                    <span className='tabular-price shrink-0 font-display text-lg font-semibold text-red-500'>
                      {formatINR(service.price)}
                    </span>
                  </div>

                  <div className='mt-1.5 flex items-center gap-1.5 text-xs text-zinc-500'>
                    <FiClock size={12} />
                    <span>{service.duration || '60 mins'}</span>
                  </div>

                  <p className='mt-3 text-sm leading-relaxed text-zinc-400'>
                    {service.shortDescription || service.description}
                  </p>

                  {Array.isArray(service.facilities) && service.facilities.length > 0 && (
                    <ul className='mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-400'>
                      {service.facilities.slice(0, 3).map((fac) => (
                        <li key={fac._key || fac.name} className='flex items-center gap-2'>
                          <span className='h-1 w-1 rounded-full bg-red-500' />
                          <span>{fac.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className='mt-auto pt-6'>
                    <Link
                      to={`/booking?service=${encodeURIComponent(service._id)}`}
                      className='btn-atelier-ghost w-full justify-between !py-2.5 !px-4 text-xs font-medium'
                    >
                      <span>Book this service</span>
                      <FiArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ServiceCard
