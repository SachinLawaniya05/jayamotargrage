import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import HeroCarCanvas from '../../../components/Three/HeroCarCanvas'
import { useSanityData } from '../../../hooks/useSanityData'
import { SITE_SETTINGS_QUERY } from '../../../sanity/queries'
import { FALLBACK_SITE_SETTINGS } from '../../../sanity/fallbackData'

const Banner = () => {
  const { data: settings } = useSanityData(
    SITE_SETTINGS_QUERY,
    {},
    FALLBACK_SITE_SETTINGS
  )

  const stats = settings?.stats?.length ? settings.stats : FALLBACK_SITE_SETTINGS.stats

  return (
    <section className='relative overflow-hidden border-b border-white/[0.08] py-14 sm:py-20 lg:py-24'>
      <div className='mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8'>
        {/* Left Editorial Column */}
        <div className='lg:col-span-6 space-y-6' data-reveal>
          <span className='eyebrow-label'>
            {settings?.heroEyebrow || 'Jaya Motor Garage · Est. 2014'}
          </span>

          <h1 className='font-display text-4xl font-semibold leading-[1.06] text-zinc-50 sm:text-5xl lg:text-[3.5rem]'>
            Honest car care,{' '}
            <span className='font-editorial text-red-500 text-[1.06em]'>
              built around
            </span>{' '}
            your schedule.
          </h1>

          <p className='max-w-lg text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]'>
            {settings?.heroSubheadline ||
              'From routine synthetic oil changes to deep ECU fault diagnostics — transparent estimates in ₹, genuine OEM parts, and same-day bay turnaround.'}
          </p>

          <div className='flex flex-wrap items-center gap-3.5 pt-1'>
            <Link to='/booking' className='btn-atelier-primary'>
              Book a Service Bay
              <FiArrowUpRight size={16} />
            </Link>
            <Link to='/services' className='btn-atelier-ghost'>
              View ₹ Price List
            </Link>
          </div>

          {/* Clean Hairline Metrics */}
          <div className='grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4'>
            {stats.map((stat) => (
              <div key={stat._key || stat.label}>
                <div className='font-display text-xl font-semibold text-zinc-100 sm:text-2xl'>
                  {stat.value}
                </div>
                <div className='mt-0.5 text-xs text-zinc-500'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Seamless 3D Animated Car Stage */}
        <div className='relative lg:col-span-6' data-reveal>
          <div className='relative h-[360px] w-full sm:h-[440px] lg:h-[500px]'>
            <HeroCarCanvas className='h-full w-full cursor-grab active:cursor-grabbing' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
