import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FiCalendar, FiClock, FiTrash2, FiArrowUpRight } from 'react-icons/fi'
import { AuthContext } from '../../contexts/AuthProvider/AuthProvider'
import useTitle from '../../hooks/useTitle'
import { isSanityConfigured, sanityClient } from '../../sanity/client'
import { BOOKINGS_BY_EMAIL_QUERY } from '../../sanity/queries'

const Orders = () => {
  useTitle('My Bookings')
  const { user } = useContext(AuthContext)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const loadBookings = async () => {
      const localItems = JSON.parse(
        localStorage.getItem('jmg-local-bookings') || '[]'
      )

      if (isSanityConfigured && sanityClient && user?.email) {
        try {
          const sanityItems = await sanityClient.fetch(BOOKINGS_BY_EMAIL_QUERY, {
            email: user.email,
          })
          if (active) {
            setBookings([...(sanityItems || []), ...localItems])
          }
        } catch {
          if (active) setBookings(localItems)
        } finally {
          if (active) setLoading(false)
        }
      } else {
        if (active) {
          setBookings(localItems)
          setLoading(false)
        }
      }
    }

    loadBookings()
    return () => {
      active = false
    }
  }, [user?.email])

  const handleCancelLocal = (id) => {
    if (!window.confirm('Cancel this booking?')) return
    const updated = bookings.filter((b) => b._id !== id)
    setBookings(updated)
    const localOnly = updated.filter((b) => String(b._id).startsWith('local-'))
    localStorage.setItem('jmg-local-bookings', JSON.stringify(localOnly))
    toast.success('Booking removed.')
  }

  return (
    <section className='mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8'>
      <div className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
        <div className='space-y-2'>
          <span className='eyebrow-label'>Service History</span>
          <h1 className='font-display text-3xl font-semibold text-zinc-100'>
            My Garage Bookings
          </h1>
        </div>
        <Link to='/booking' className='btn-atelier-primary self-start sm:self-auto'>
          New Appointment <FiArrowUpRight />
        </Link>
      </div>

      {loading ? (
        <div className='space-y-4'>
          {[1, 2].map((n) => (
            <div
              key={n}
              className='h-28 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50'
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className='surface-card p-12 text-center space-y-4'>
          <p className='text-zinc-400'>
            You don’t have any scheduled service bookings yet.
          </p>
          <Link to='/booking' className='btn-atelier-primary inline-flex'>
            Book Your First Service <FiArrowUpRight />
          </Link>
        </div>
      ) : (
        <div className='space-y-4'>
          {bookings.map((item) => (
            <div
              key={item._id}
              className='surface-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center'
            >
              <div className='space-y-1.5'>
                <div className='flex flex-wrap items-center gap-2.5'>
                  <span className='rounded-lg bg-orange-500/15 px-2.5 py-0.5 font-mono-tech text-xs font-semibold uppercase text-orange-400'>
                    {item.status || 'pending'}
                  </span>
                  <h3 className='font-display text-lg font-semibold text-white'>
                    {item.serviceTitle || 'Garage Service'}
                  </h3>
                </div>
                <p className='text-sm text-slate-300'>
                  {item.vehicleModel}
                  {item.vehicleNumber ? ` · ${item.vehicleNumber}` : ''}
                </p>
                <div className='flex flex-wrap items-center gap-4 text-xs text-slate-400'>
                  <span className='flex items-center gap-1.5'>
                    <FiCalendar className='text-orange-400' />
                    {item.appointmentDate}
                  </span>
                  <span className='flex items-center gap-1.5'>
                    <FiClock className='text-orange-400' />
                    {item.timeSlot}
                  </span>
                </div>
              </div>

              {String(item._id).startsWith('local-') && (
                <button
                  type='button'
                  onClick={() => handleCancelLocal(item._id)}
                  className='inline-flex items-center gap-2 self-start rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20 sm:self-auto'
                >
                  <FiTrash2 /> Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Orders
