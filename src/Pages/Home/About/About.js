import React from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiArrowUpRight } from 'react-icons/fi'
import person from '../../../assets/images/about_us/person.jpg'
import EngineGearCanvas from '../../../components/Three/EngineGearCanvas'
import useTitle from '../../../hooks/useTitle'

const About = ({ isPage = false }) => {
  useTitle(isPage ? 'About' : 'Home')

  return (
    <section
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
        isPage ? 'py-16 sm:py-20' : 'py-20'
      }`}
    >
      <div className='grid items-center gap-12 lg:grid-cols-12'>
        {/* Visual Column */}
        <div className='relative lg:col-span-6' data-reveal>
          <div className='relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900'>
            <img
              src={person}
              alt='Jaya Motor Garage technician inspecting an engine bay'
              className='h-[380px] w-full object-cover opacity-85 sm:h-[440px]'
              loading='lazy'
            />
            <div className='absolute inset-0 bg-gradient-to-tr from-[#0a0b0d] via-transparent to-transparent' />

            {/* Subtle 3D Gear Assembly */}
            <div className='absolute bottom-4 right-4 h-40 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#0a0b0d]/85 backdrop-blur-md sm:h-48 sm:w-48'>
              <EngineGearCanvas className='h-full w-full' />
            </div>
          </div>
        </div>

        {/* Editorial Copy */}
        <div className='space-y-6 lg:col-span-6' data-reveal>
          <span className='eyebrow-label'>Our Workshop</span>

          <h2 className='font-display text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl'>
            Good service starts with listening —{' '}
            <span className='font-editorial text-red-500'>
              not upselling.
            </span>
          </h2>

          <p className='text-base leading-relaxed text-zinc-400'>
            Every car and every driver is different. At Jaya Motor Garage, we
            combine experienced mechanics with digital OBD-II diagnostics so you
            get clear answers, genuine parts, and fair ₹ pricing every visit.
          </p>

          <ul className='space-y-3 pt-1 text-sm text-zinc-300'>
            {[
              'Online bay booking with same-day turnaround on routine jobs',
              'OEM-grade filters, ceramic pads, and manufacturer-spec oils',
              'Photo-backed digital approval before any extra repair',
              'Dedicated multi-brand technicians for hatchbacks, sedans & SUVs',
            ].map((point) => (
              <li key={point} className='flex items-start gap-3'>
                <FiCheck className='mt-0.5 shrink-0 text-red-500' size={16} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className='flex flex-wrap gap-3.5 pt-2'>
            <Link to='/booking' className='btn-atelier-primary'>
              Book an Appointment <FiArrowUpRight size={16} />
            </Link>
            {!isPage && (
              <Link to='/about' className='btn-atelier-ghost'>
                More about us
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
