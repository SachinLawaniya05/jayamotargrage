import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

const steps = [
  {
    num: '01',
    title: 'Choose your service',
    desc: 'Pick oil care, ECU diagnostics, brake service, or periodic maintenance with upfront ₹ pricing.',
  },
  {
    num: '02',
    title: 'Reserve a time slot',
    desc: 'Select a date and bay window that fits your day — instant confirmation, no phone tag.',
  },
  {
    num: '03',
    title: 'Inspect & drive out',
    desc: 'Review digital inspection findings before any extra work, then drive out road-tested.',
  },
]

const BookingSteps = () => (
  <section className='border-y border-white/[0.08] bg-[#0d0e12] py-20' data-reveal>
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
        <div className='space-y-2'>
          <span className='eyebrow-label'>How it works</span>
          <h2 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            Booked in 30 seconds.{' '}
            <span className='font-editorial text-zinc-400'>No guesswork.</span>
          </h2>
        </div>
        <Link to='/booking' className='btn-atelier-primary self-start md:self-auto'>
          Reserve a Bay <FiArrowUpRight size={16} />
        </Link>
      </div>

      <div className='mt-12 grid gap-8 md:grid-cols-3'>
        {steps.map((step) => (
          <div
            key={step.num}
            className='border-t border-white/[0.12] pt-6'
          >
            <span className='text-xs font-semibold text-red-500'>
              Step {step.num}
            </span>
            <h3 className='mt-2.5 font-display text-xl font-semibold text-zinc-100'>
              {step.title}
            </h3>
            <p className='mt-2 text-sm leading-relaxed text-zinc-400'>
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default BookingSteps
