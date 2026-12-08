import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FiCalendar, FiClock, FiCheckCircle, FiArrowUpRight } from 'react-icons/fi'
import { AuthContext } from '../../contexts/AuthProvider/AuthProvider'
import useTitle from '../../hooks/useTitle'
import { useSanityData } from '../../hooks/useSanityData'
import { SERVICES_QUERY } from '../../sanity/queries'
import { FALLBACK_SERVICES, formatINR } from '../../sanity/fallbackData'
import { sanityWriteClient } from '../../sanity/client'

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
]

const Booking = () => {
  useTitle('Book an appointment')
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const { data: services, loading } = useSanityData(
    SERVICES_QUERY,
    {},
    FALLBACK_SERVICES
  )

  const serviceList = useMemo(
    () => (Array.isArray(services) && services.length ? services : FALLBACK_SERVICES),
    [services]
  )

  const requestedId = searchParams.get('service') || ''
  const [selectedId, setSelectedId] = useState('')
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!serviceList.length) return
    if (requestedId && serviceList.some((s) => s._id === requestedId)) {
      setSelectedId(requestedId)
    } else if (!selectedId) {
      setSelectedId(serviceList[0]._id)
    }
  }, [serviceList, requestedId, selectedId])

  const selectedService = useMemo(
    () => serviceList.find((s) => s._id === selectedId) || serviceList[0],
    [serviceList, selectedId]
  )

  const earliestDate = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 10)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!selectedService) {
      setError('Please choose a service before continuing.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const customerName = String(formData.get('customerName') || '').trim()
    const customerEmail = String(formData.get('customerEmail') || user?.email || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const vehicleModel = String(formData.get('vehicleModel') || '').trim()
    const vehicleNumber = String(formData.get('vehicleNumber') || '').trim()
    const appointmentDate = String(formData.get('appointmentDate') || '').trim()
    const notes = String(formData.get('notes') || '').trim()

    if (!customerName || !phone || !vehicleModel || !appointmentDate) {
      setError('Please fill in all required vehicle and contact fields.')
      return
    }

    setSubmitting(true)
    try {
      const bookingPayload = {
        _type: 'booking',
        customerName,
        customerEmail,
        phone,
        vehicleModel,
        vehicleNumber,
        serviceTitle: selectedService.title,
        appointmentDate,
        timeSlot,
        notes,
        status: 'pending',
      }

      if (sanityWriteClient) {
        if (!selectedService._id.startsWith('srv-')) {
          bookingPayload.service = {
            _type: 'reference',
            _ref: selectedService._id,
          }
        }
        await sanityWriteClient.create(bookingPayload)
      } else {
        const existing = JSON.parse(
          localStorage.getItem('jmg-local-bookings') || '[]'
        )
        localStorage.setItem(
          'jmg-local-bookings',
          JSON.stringify([
            {
              _id: `local-${Date.now()}`,
              ...bookingPayload,
              price: selectedService.price,
              _createdAt: new Date().toISOString(),
            },
            ...existing,
          ])
        )
      }

      toast.success('Appointment reserved! Our service advisor will confirm shortly.')
      navigate('/orders')
    } catch (submitError) {
      setError(submitError?.message || 'Unable to save booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className='mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8'>
      <div className='mb-10 space-y-2'>
        <span className='eyebrow-label'>Bay Reservation</span>
        <h1 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
          Book your service slot.
        </h1>
        <p className='max-w-xl text-sm text-zinc-400'>
          Select your service package, preferred time, and vehicle details.
        </p>
      </div>

      <div className='grid gap-8 lg:grid-cols-12'>
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className='surface-card space-y-6 p-6 sm:p-8 lg:col-span-8'
        >
          {error && (
            <div className='rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300'>
              {error}
            </div>
          )}

          <div className='space-y-2'>
            <label className='text-xs font-medium text-zinc-300'>
              Service Package
            </label>
            {loading ? (
              <div className='h-11 animate-pulse rounded-lg bg-zinc-800' />
            ) : (
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className='atelier-input'
              >
                {serviceList.map((srv) => (
                  <option key={srv._id} value={srv._id} className='bg-zinc-900'>
                    {srv.title} — {formatINR(srv.price)} ({srv.duration || '60 mins'})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Full Name *</span>
              <input
                type='text'
                name='customerName'
                defaultValue={user?.displayName || ''}
                placeholder='Your name'
                required
                className='atelier-input'
              />
            </label>

            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Email *</span>
              <input
                type='email'
                name='customerEmail'
                defaultValue={user?.email || ''}
                placeholder='you@example.com'
                required
                className='atelier-input'
              />
            </label>
          </div>

          <div className='grid gap-4 sm:grid-cols-3'>
            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>Phone *</span>
              <input
                type='tel'
                name='phone'
                placeholder='+91 98765 43210'
                required
                className='atelier-input'
              />
            </label>

            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>
                Car Make &amp; Model *
              </span>
              <input
                type='text'
                name='vehicleModel'
                placeholder='e.g. Hyundai Creta'
                required
                className='atelier-input'
              />
            </label>

            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>
                Registration No.
              </span>
              <input
                type='text'
                name='vehicleNumber'
                placeholder='e.g. KA-01-AB-1234'
                className='atelier-input'
              />
            </label>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='block space-y-1.5'>
              <span className='text-xs font-medium text-zinc-400'>
                Appointment Date *
              </span>
              <input
                type='date'
                name='appointmentDate'
                min={earliestDate}
                defaultValue={earliestDate}
                required
                className='atelier-input'
              />
            </label>

            <div className='space-y-1.5'>
              <span className='block text-xs font-medium text-zinc-400'>
                Preferred Time Slot *
              </span>
              <div className='grid grid-cols-3 gap-2'>
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type='button'
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-lg py-2 text-xs font-medium transition ${
                      timeSlot === slot
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'border border-white/[0.08] bg-[#0a0b0d] text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <label className='block space-y-1.5'>
            <span className='text-xs font-medium text-zinc-400'>
              Notes for Mechanic <small className='text-zinc-600'>(optional)</small>
            </span>
            <textarea
              name='notes'
              rows='3'
              placeholder='Any noise, warning light, or pickup request...'
              className='atelier-input'
            />
          </label>

          <button
            type='submit'
            disabled={submitting}
            className='btn-atelier-primary w-full sm:w-auto'
          >
            {submitting ? 'Confirming Reservation…' : 'Confirm Appointment'}
            <FiArrowUpRight size={15} />
          </button>
        </form>

        {/* Summary Card */}
        <aside className='lg:col-span-4'>
          <div className='surface-card sticky top-24 space-y-5 p-6'>
            <div className='border-b border-white/[0.08] pb-3'>
              <span className='eyebrow-label'>Estimate Summary</span>
            </div>

            {selectedService && (
              <>
                <div>
                  <h3 className='font-display text-lg font-semibold text-zinc-100'>
                    {selectedService.title}
                  </h3>
                  <p className='mt-1.5 text-xs leading-relaxed text-zinc-400'>
                    {selectedService.shortDescription || selectedService.description}
                  </p>
                </div>

                <div className='space-y-2.5 rounded-xl border border-white/[0.08] bg-[#0a0b0d] p-4 text-xs text-zinc-300'>
                  <div className='flex items-center justify-between'>
                    <span className='flex items-center gap-2 text-zinc-500'>
                      <FiClock /> Est. Duration
                    </span>
                    <span className='font-medium text-zinc-100'>
                      {selectedService.duration || '60 mins'}
                    </span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <span className='flex items-center gap-2 text-zinc-500'>
                      <FiCalendar /> Selected Slot
                    </span>
                    <span className='font-medium text-zinc-100'>{timeSlot}</span>
                  </div>
                  <div className='flex items-center justify-between border-t border-white/[0.08] pt-2.5'>
                    <span className='text-zinc-400'>Starting Estimate</span>
                    <span className='tabular-price font-display text-xl font-semibold text-red-500'>
                      {formatINR(selectedService.price)}
                    </span>
                  </div>
                </div>

                <div className='flex items-start gap-2.5 text-xs text-zinc-400'>
                  <FiCheckCircle className='mt-0.5 shrink-0 text-emerald-400' />
                  <span>
                    Pay via UPI, card, or cash only after inspection &amp; final
                    road-test approval.
                  </span>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Booking
