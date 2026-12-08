import React from 'react'

const highlights = [
  {
    title: 'Upfront ₹ Estimates',
    description:
      'You see exact parts and labour pricing before any extra work begins on your car.',
  },
  {
    title: 'Dealer-Level OBD-II Scan',
    description:
      'Live ECU fault-code diagnosis for engine, ABS, airbag, and sensor warnings.',
  },
  {
    title: 'Genuine OEM Spares',
    description:
      'Manufacturer-grade filters, ceramic pads, and synthetic oils with warranty.',
  },
  {
    title: 'Same-Day Express Bays',
    description:
      'Oil changes, battery checks, and alignments wrapped up in 30 to 90 minutes.',
  },
]

const ServiceHighlights = () => (
  <section className='border-b border-white/[0.08] bg-[#0d0e12]'>
    <div
      className='mx-auto grid max-w-7xl divide-y divide-white/[0.08] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8'
      data-reveal
    >
      {highlights.map((item) => (
        <div key={item.title} className='py-8 sm:px-6 first:pl-0 last:pr-0'>
          <h3 className='font-display text-base font-semibold text-zinc-100'>
            {item.title}
          </h3>
          <p className='mt-2 text-sm leading-relaxed text-zinc-400'>
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </section>
)

export default ServiceHighlights
