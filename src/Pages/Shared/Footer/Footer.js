import React from 'react'
import { Link } from 'react-router-dom'
import { FiMapPin, FiPhone, FiClock, FiMail } from 'react-icons/fi'
import logo from '../../../assets/jaya-motor-logo.jpg'
import { useSanityData } from '../../../hooks/useSanityData'
import { SITE_SETTINGS_QUERY } from '../../../sanity/queries'
import { FALLBACK_SITE_SETTINGS } from '../../../sanity/fallbackData'

const Footer = () => {
  const { data: settings } = useSanityData(
    SITE_SETTINGS_QUERY,
    {},
    FALLBACK_SITE_SETTINGS
  )

  return (
    <footer className='border-t border-white/[0.08] bg-[#08090b] text-zinc-400 print:hidden'>
      <div className='mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8'>
        <div className='lg:col-span-2 space-y-4'>
          <div className='flex items-center gap-3'>
            <img
              src={logo}
              alt='Jaya Motor Garage'
              className='h-10 w-auto rounded-lg bg-white px-1.5 py-0.5 object-contain'
            />
            <div>
              <span className='block font-display text-base font-semibold text-zinc-100'>
                {settings?.garageName || 'Jaya Motor Garage'}
              </span>
              <span className='block text-[11px] tracking-wider uppercase text-zinc-500'>
                Service · Repair · Performance
              </span>
            </div>
          </div>
          <p className='max-w-md text-sm leading-relaxed text-zinc-400'>
            Multi-brand car servicing, OBD-II diagnostics, and genuine spare parts
            with upfront ₹ estimates before work begins.
          </p>
          <div className='grid gap-2.5 pt-2 text-xs text-zinc-400 sm:grid-cols-2'>
            <div className='flex items-center gap-2'>
              <FiPhone className='text-zinc-500 shrink-0' />
              <span>{settings?.phone || '+91 98765 43210'}</span>
            </div>
            <div className='flex items-center gap-2'>
              <FiMail className='text-zinc-500 shrink-0' />
              <span>{settings?.email || 'care@jayamotorgarage.com'}</span>
            </div>
            <div className='flex items-center gap-2'>
              <FiClock className='text-zinc-500 shrink-0' />
              <span>{settings?.workingHours || 'Mon – Sat · 8:30 AM – 7:30 PM'}</span>
            </div>
            <div className='flex items-center gap-2'>
              <FiMapPin className='text-zinc-500 shrink-0' />
              <span className='truncate'>{settings?.address || 'Industrial Auto Hub'}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
            Workshop
          </h2>
          <ul className='mt-4 space-y-2.5 text-sm'>
            <li>
              <Link className='transition hover:text-white' to='/services'>
                Services &amp; Pricing
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/shop'>
                Accessories
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/booking'>
                Book a Bay
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/about'>
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
            Account
          </h2>
          <ul className='mt-4 space-y-2.5 text-sm'>
            <li>
              <Link className='transition hover:text-white' to='/login'>
                Sign In
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/signup'>
                Create Account
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/orders'>
                My Bookings
              </Link>
            </li>
            <li>
              <Link className='transition hover:text-white' to='/contact'>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className='border-t border-white/[0.06] py-5 text-center text-xs text-zinc-500'>
        © {new Date().getFullYear()} {settings?.garageName || 'Jaya Motor Garage'}. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
