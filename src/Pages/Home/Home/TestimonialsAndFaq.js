import React, { useState } from 'react'
import { FiStar, FiChevronDown } from 'react-icons/fi'
import { useSanityData } from '../../../hooks/useSanityData'
import { TESTIMONIALS_QUERY, FAQS_QUERY } from '../../../sanity/queries'
import { FALLBACK_TESTIMONIALS, FALLBACK_FAQS } from '../../../sanity/fallbackData'

const TestimonialsAndFaq = () => {
  const { data: testimonials } = useSanityData(
    TESTIMONIALS_QUERY,
    {},
    FALLBACK_TESTIMONIALS
  )
  const { data: faqs } = useSanityData(FAQS_QUERY, {}, FALLBACK_FAQS)
  const [openFaqId, setOpenFaqId] = useState(null)

  const reviewList = Array.isArray(testimonials)
    ? testimonials
    : FALLBACK_TESTIMONIALS
  const faqList = Array.isArray(faqs) ? faqs : FALLBACK_FAQS

  return (
    <section className='mx-auto max-w-7xl space-y-24 px-4 py-16 sm:px-6 lg:px-8'>
      {/* Testimonials */}
      <div data-reveal>
        <div className='mb-10 space-y-2'>
          <span className='eyebrow-label'>Customer Reviews</span>
          <h2 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            What drivers say after{' '}
            <span className='font-editorial text-red-500'>the drive home.</span>
          </h2>
        </div>

        <div className='grid gap-6 md:grid-cols-3'>
          {reviewList.map((item) => (
            <div key={item._id} className='surface-card flex flex-col justify-between p-6'>
              <div>
                <div className='flex items-center gap-1 text-red-500'>
                  {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                    <FiStar key={idx} className='fill-red-500' size={14} />
                  ))}
                </div>
                <p className='mt-4 text-sm leading-relaxed text-zinc-300'>
                  “{item.quote}”
                </p>
              </div>
              <div className='mt-6 border-t border-white/[0.06] pt-4'>
                <div className='font-display text-sm font-semibold text-zinc-100'>
                  {item.customerName}
                </div>
                <div className='text-xs text-zinc-500'>
                  {item.vehicleModel}
                  {item.serviceType ? ` · ${item.serviceType}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className='grid gap-10 lg:grid-cols-12' data-reveal>
        <div className='lg:col-span-5 space-y-2'>
          <span className='eyebrow-label'>Common Questions</span>
          <h2 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            Clear answers before you visit.
          </h2>
          <p className='pt-1 text-sm leading-relaxed text-zinc-400'>
            Everything about OEM parts, turnaround time, and how our ₹ estimate
            approval works.
          </p>
        </div>

        <div className='divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7'>
          {faqList.map((faq) => {
            const isOpen = openFaqId === faq._id
            return (
              <div key={faq._id}>
                <button
                  type='button'
                  onClick={() => setOpenFaqId(isOpen ? null : faq._id)}
                  className='flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-white'
                  aria-expanded={isOpen}
                >
                  <span className='font-display text-base font-medium text-zinc-100'>
                    {faq.question}
                  </span>
                  <FiChevronDown
                    className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-red-500' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className='pb-5 text-sm leading-relaxed text-zinc-400'>
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsAndFaq
