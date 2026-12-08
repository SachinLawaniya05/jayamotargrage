import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FiArrowUpRight, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import useTitle from '../../../hooks/useTitle'
import { useSanityData } from '../../../hooks/useSanityData'
import { SITE_SETTINGS_QUERY } from '../../../sanity/queries'
import { FALLBACK_SITE_SETTINGS } from '../../../sanity/fallbackData'
import { sanityWriteClient } from '../../../sanity/client'

const Contact = ({ isPage = false }) => {
  useTitle(isPage ? 'Contact' : 'Home')
  const form = useRef(null)
  const [sending, setSending] = useState(false)
  const { data: settings } = useSanityData(
    SITE_SETTINGS_QUERY,
    {},
    FALLBACK_SITE_SETTINGS
  )

  const sendEmail = async (event) => {
    event.preventDefault()
    setSending(true)

    const formData = new FormData(form.current)
    const payload = {
      _type: 'contactMessage',
      name: String(formData.get('user_name') || '').trim(),
      email: String(formData.get('user_email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      address: String(formData.get('user_address') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      status: 'new',
      submittedAt: new Date().toISOString(),
    }

    try {
      if (sanityWriteClient) {
        await sanityWriteClient.create(payload)
      } else {
        const existing = JSON.parse(
          localStorage.getItem('jmg-contact-messages') || '[]'
        )
        localStorage.setItem(
          'jmg-contact-messages',
          JSON.stringify([{ _id: `msg-${Date.now()}`, ...payload }, ...existing])
        )
      }

      toast.success('Thanks for reaching out! Our workshop advisor will contact you shortly.')
      form.current.reset()
    } catch (error) {
      toast.error(
        error?.message || 'Unable to submit your message right now. Please call us directly.'
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
        isPage ? 'py-16 sm:py-20' : 'py-16 pb-24'
      }`}
    >
      <div className='grid gap-10 lg:grid-cols-12'>
        {/* Left Info */}
        <div className='space-y-6 lg:col-span-5' data-reveal>
          <span className='eyebrow-label'>Get in touch</span>

          <h2 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            Questions about a repair or{' '}
            <span className='font-editorial text-red-500'>estimate?</span>
          </h2>

          <p className='text-sm leading-relaxed text-zinc-400 sm:text-base'>
            Share your car model and what you’ve noticed. Our service advisor will
            get back with a clear plan and ₹ quote.
          </p>

          <div className='space-y-3 pt-2'>
            <div className='surface-card flex items-center gap-4 p-4'>
              <FiPhone className='text-red-500 shrink-0' size={18} />
              <div>
                <div className='text-xs text-zinc-500'>Workshop Desk</div>
                <div className='text-sm font-medium text-zinc-100'>
                  {settings?.phone || '+91 98765 43210'}
                </div>
              </div>
            </div>

            <div className='surface-card flex items-center gap-4 p-4'>
              <FiMail className='text-red-500 shrink-0' size={18} />
              <div>
                <div className='text-xs text-zinc-500'>Email</div>
                <div className='text-sm font-medium text-zinc-100'>
                  {settings?.email || 'care@jayamotorgarage.com'}
                </div>
              </div>
            </div>

            <div className='surface-card flex items-center gap-4 p-4'>
              <FiMapPin className='text-red-500 shrink-0' size={18} />
              <div>
                <div className='text-xs text-zinc-500'>Location</div>
                <div className='text-sm font-medium text-zinc-100'>
                  {settings?.address || 'Plot 42, Industrial Auto Hub, Main Highway Road'}
                </div>
              </div>
            </div>
          </div>

          <Link to='/booking' className='btn-atelier-ghost inline-flex'>
            Prefer to book directly? Reserve a slot <FiArrowUpRight size={15} />
          </Link>
        </div>

        {/* Right Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className='surface-card space-y-5 p-6 sm:p-8 lg:col-span-7'
          data-reveal
        >
          <h3 className='font-display text-xl font-semibold text-zinc-100'>
            Send a message
          </h3>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Your name</span>
              <input
                type='text'
                name='user_name'
                placeholder='Full name'
                autoComplete='name'
                required
                className='atelier-input'
              />
            </label>

            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Email address</span>
              <input
                type='email'
                name='user_email'
                placeholder='you@example.com'
                autoComplete='email'
                required
                className='atelier-input'
              />
            </label>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Phone number</span>
              <input
                type='tel'
                name='phone'
                placeholder='+91 98765 43210'
                autoComplete='tel'
                required
                className='atelier-input'
              />
            </label>

            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>
                Area / City <small className='text-zinc-600'>(optional)</small>
              </span>
              <input
                type='text'
                name='user_address'
                placeholder='Your area'
                autoComplete='street-address'
                className='atelier-input'
              />
            </label>
          </div>

          <label className='block space-y-1.5'>
            <span className='text-xs font-medium text-zinc-400'>How can we help?</span>
            <textarea
              name='message'
              placeholder='Tell us your car model and what you need'
              rows='4'
              required
              className='atelier-input'
            />
          </label>

          <button
            className='btn-atelier-primary w-full sm:w-auto'
            type='submit'
            disabled={sending}
          >
            {sending ? 'Sending…' : 'Send Message'} <FiArrowUpRight size={15} />
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
