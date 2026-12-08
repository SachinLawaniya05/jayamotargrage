import React, { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import {
  FiCalendar,
  FiMail,
  FiTool,
  FiPackage,
  FiSettings,
  FiGrid,
  FiUsers,
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiLock,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi'
import useTitle from '../../hooks/useTitle'
import {
  isSanityConfigured,
  sanityClient,
  sanityWriteClient,
} from '../../sanity/client'
import {
  ALL_BOOKINGS_QUERY,
  ALL_CUSTOMERS_QUERY,
  ALL_MESSAGES_QUERY,
  PRODUCTS_QUERY,
  SERVICES_QUERY,
  SITE_SETTINGS_QUERY,
} from '../../sanity/queries'
import {
  FALLBACK_PRODUCTS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  formatINR,
} from '../../sanity/fallbackData'

const ADMIN_PIN = process.env.REACT_APP_ADMIN_PIN || '1234'
const ADMIN_AUTH_KEY = 'jmg-admin-unlocked'

const TABS = [
  { id: 'overview', label: 'Overview', icon: FiGrid },
  { id: 'bookings', label: 'Bookings', icon: FiCalendar },
  { id: 'enquiries', label: 'Enquiries', icon: FiMail },
  { id: 'services', label: 'Services (₹)', icon: FiTool },
  { id: 'products', label: 'Accessories (₹)', icon: FiPackage },
  { id: 'customers', label: 'Customers', icon: FiUsers },
  { id: 'settings', label: 'Garage Settings', icon: FiSettings },
]

const BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'in-progress',
  'completed',
  'cancelled',
]

const MESSAGE_STATUSES = ['new', 'replied', 'resolved']

const AdminDashboard = () => {
  useTitle('Admin Dashboard')
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'
  )
  const [pinInput, setPinInput] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(false)

  const [bookings, setBookings] = useState([])
  const [messages, setMessages] = useState([])
  const [customers, setCustomers] = useState([])
  const [services, setServices] = useState([])
  const [products, setProducts] = useState([])
  const [settings, setSettings] = useState(FALLBACK_SITE_SETTINGS)

  // New / Edit Service Form
  const [editingServiceId, setEditingServiceId] = useState(null)
  const [newService, setNewService] = useState({
    title: '',
    category: 'engine-oil',
    price: '',
    duration: '45 mins',
    badge: '',
    shortDescription: '',
  })

  // New / Edit Product Form
  const [editingProductId, setEditingProductId] = useState(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'interior',
    price: '',
    badge: '',
    externalImageUrl: '',
    description: '',
  })

  const canWriteSanity = Boolean(sanityWriteClient)

  const loadAllData = useCallback(async () => {
    setLoading(true)
    const localBookings = JSON.parse(
      localStorage.getItem('jmg-local-bookings') || '[]'
    )
    const localMessages = JSON.parse(
      localStorage.getItem('jmg-contact-messages') || '[]'
    )
    const localCustomers = JSON.parse(
      localStorage.getItem('jmg-local-customers') || '[]'
    )

    if (!isSanityConfigured || !sanityClient) {
      setBookings(localBookings)
      setMessages(localMessages)
      setCustomers(localCustomers)
      setServices(FALLBACK_SERVICES)
      setProducts(FALLBACK_PRODUCTS)
      setSettings(FALLBACK_SITE_SETTINGS)
      setLoading(false)
      return
    }

    try {
      const [bRes, mRes, cRes, sRes, pRes, stRes] = await Promise.all([
        sanityClient.fetch(ALL_BOOKINGS_QUERY).catch(() => []),
        sanityClient.fetch(ALL_MESSAGES_QUERY).catch(() => []),
        sanityClient.fetch(ALL_CUSTOMERS_QUERY).catch(() => []),
        sanityClient.fetch(SERVICES_QUERY).catch(() => []),
        sanityClient.fetch(PRODUCTS_QUERY).catch(() => []),
        sanityClient.fetch(SITE_SETTINGS_QUERY).catch(() => null),
      ])

      setBookings([...(bRes || []), ...localBookings])
      setMessages([...(mRes || []), ...localMessages])
      setCustomers(cRes?.length ? cRes : localCustomers)
      setServices(sRes?.length ? sRes : FALLBACK_SERVICES)
      setProducts(pRes?.length ? pRes : FALLBACK_PRODUCTS)
      setSettings(stRes || FALLBACK_SITE_SETTINGS)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (unlocked) {
      loadAllData()
    }
  }, [unlocked, loadAllData])

  const handleUnlock = (e) => {
    e.preventDefault()
    if (pinInput.trim() === ADMIN_PIN) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true')
      setUnlocked(true)
      setPinInput('')
      toast.success('Admin dashboard unlocked')
    } else {
      toast.error('Incorrect Admin PIN')
    }
  }

  const handleLock = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY)
    setUnlocked(false)
  }

  // Booking Actions
  const updateBookingStatus = async (id, status) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status } : b))
    )

    if (String(id).startsWith('local-')) {
      const local = JSON.parse(
        localStorage.getItem('jmg-local-bookings') || '[]'
      ).map((b) => (b._id === id ? { ...b, status } : b))
      localStorage.setItem('jmg-local-bookings', JSON.stringify(local))
      toast.success(`Booking marked ${status}`)
      return
    }

    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to save to Sanity')
      return
    }

    try {
      await sanityWriteClient.patch(id).set({ status }).commit()
      toast.success(`Booking updated to ${status}`)
    } catch (err) {
      toast.error(err?.message || 'Failed to update booking')
    }
  }

  const deleteBooking = async (id) => {
    if (!window.confirm('Delete this booking?')) return
    setBookings((prev) => prev.filter((b) => b._id !== id))

    if (String(id).startsWith('local-')) {
      const local = JSON.parse(
        localStorage.getItem('jmg-local-bookings') || '[]'
      ).filter((b) => b._id !== id)
      localStorage.setItem('jmg-local-bookings', JSON.stringify(local))
      toast.success('Booking deleted')
      return
    }

    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to delete from Sanity')
      return
    }

    try {
      await sanityWriteClient.delete(id)
      toast.success('Booking deleted from Sanity')
    } catch (err) {
      toast.error(err?.message || 'Failed to delete booking')
    }
  }

  // Enquiry Actions
  const updateMessageStatus = async (id, status) => {
    setMessages((prev) =>
      prev.map((m) => (m._id === id ? { ...m, status } : m))
    )

    if (String(id).startsWith('msg-')) {
      const local = JSON.parse(
        localStorage.getItem('jmg-contact-messages') || '[]'
      ).map((m) => (m._id === id ? { ...m, status } : m))
      localStorage.setItem('jmg-contact-messages', JSON.stringify(local))
      toast.success(`Enquiry marked ${status}`)
      return
    }

    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to save to Sanity')
      return
    }

    try {
      await sanityWriteClient.patch(id).set({ status }).commit()
      toast.success(`Enquiry marked ${status}`)
    } catch (err) {
      toast.error(err?.message || 'Failed to update enquiry')
    }
  }

  const deleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return
    setMessages((prev) => prev.filter((m) => m._id !== id))

    if (String(id).startsWith('msg-')) {
      const local = JSON.parse(
        localStorage.getItem('jmg-contact-messages') || '[]'
      ).filter((m) => m._id !== id)
      localStorage.setItem('jmg-contact-messages', JSON.stringify(local))
      toast.success('Message deleted')
      return
    }

    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to delete from Sanity')
      return
    }

    try {
      await sanityWriteClient.delete(id)
      toast.success('Message deleted from Sanity')
    } catch (err) {
      toast.error(err?.message || 'Failed to delete message')
    }
  }

  // Create or Update Service
  const resetServiceForm = () => {
    setEditingServiceId(null)
    setNewService({
      title: '',
      category: 'engine-oil',
      price: '',
      duration: '45 mins',
      badge: '',
      shortDescription: '',
    })
  }

  const startEditService = (srv) => {
    setEditingServiceId(srv._id)
    setNewService({
      title: srv.title || '',
      category: srv.category || 'engine-oil',
      price: srv.price ?? '',
      duration: srv.duration || '45 mins',
      badge: srv.badge || '',
      shortDescription: srv.shortDescription || '',
    })
  }

  const handleSaveService = async (e) => {
    e.preventDefault()
    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to save services in Sanity')
      return
    }

    const fields = {
      title: newService.title.trim(),
      category: newService.category,
      price: Number(newService.price || 0),
      duration: newService.duration.trim() || '60 mins',
      badge: newService.badge.trim() || undefined,
      shortDescription: newService.shortDescription.trim(),
    }

    try {
      if (editingServiceId) {
        if (String(editingServiceId).startsWith('srv-')) {
          toast.error('Import seed data to Sanity first to edit this item')
          return
        }
        const updated = await sanityWriteClient
          .patch(editingServiceId)
          .set(fields)
          .commit()
        setServices((prev) =>
          prev.map((s) => (s._id === editingServiceId ? { ...s, ...updated } : s))
        )
        toast.success('Service updated in Sanity!')
      } else {
        const slug = fields.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
        const created = await sanityWriteClient.create({
          _type: 'service',
          ...fields,
          slug: { _type: 'slug', current: slug || `service-${Date.now()}` },
          featured: true,
        })
        setServices((prev) => [...prev, created])
        toast.success('Service added to Sanity!')
      }
      resetServiceForm()
    } catch (err) {
      toast.error(err?.message || 'Could not save service')
    }
  }

  const deleteService = async (id) => {
    if (!sanityWriteClient || String(id).startsWith('srv-')) {
      toast.error('Only live Sanity documents can be deleted here')
      return
    }
    if (!window.confirm('Delete this service from Sanity?')) return
    try {
      await sanityWriteClient.delete(id)
      setServices((prev) => prev.filter((s) => s._id !== id))
      toast.success('Service deleted')
    } catch (err) {
      toast.error(err?.message || 'Could not delete service')
    }
  }

  // Create or Update Product
  const resetProductForm = () => {
    setEditingProductId(null)
    setNewProduct({
      name: '',
      category: 'interior',
      price: '',
      badge: '',
      externalImageUrl: '',
      description: '',
    })
  }

  const startEditProduct = (prod) => {
    setEditingProductId(prod._id)
    setNewProduct({
      name: prod.name || '',
      category: prod.category || 'interior',
      price: prod.price ?? '',
      badge: prod.badge || '',
      externalImageUrl: prod.externalImageUrl || '',
      description: prod.description || '',
    })
  }

  const handleSaveProduct = async (e) => {
    e.preventDefault()
    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to save accessories in Sanity')
      return
    }

    const fields = {
      name: newProduct.name.trim(),
      category: newProduct.category,
      price: Number(newProduct.price || 0),
      badge: newProduct.badge.trim() || undefined,
      externalImageUrl: newProduct.externalImageUrl.trim() || undefined,
      description: newProduct.description.trim(),
    }

    try {
      if (editingProductId) {
        if (String(editingProductId).startsWith('prod-')) {
          toast.error('Import seed/products.ndjson to Sanity first to edit this item')
          return
        }
        const updated = await sanityWriteClient
          .patch(editingProductId)
          .set(fields)
          .commit()
        setProducts((prev) =>
          prev.map((p) => (p._id === editingProductId ? { ...p, ...updated } : p))
        )
        toast.success('Accessory updated in Sanity!')
      } else {
        const slug = fields.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
        const created = await sanityWriteClient.create({
          _type: 'product',
          ...fields,
          slug: { _type: 'slug', current: slug || `product-${Date.now()}` },
          inStock: true,
        })
        setProducts((prev) => [created, ...prev])
        toast.success('Accessory added to Sanity!')
      }
      resetProductForm()
    } catch (err) {
      toast.error(err?.message || 'Could not save accessory')
    }
  }

  const toggleProductStock = async (item) => {
    if (!sanityWriteClient || String(item._id).startsWith('prod-')) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN to update Sanity inventory')
      return
    }
    const nextStock = !item.inStock
    setProducts((prev) =>
      prev.map((p) => (p._id === item._id ? { ...p, inStock: nextStock } : p))
    )
    try {
      await sanityWriteClient.patch(item._id).set({ inStock: nextStock }).commit()
      toast.success(nextStock ? 'Marked In Stock' : 'Marked Out of Stock')
    } catch (err) {
      toast.error(err?.message || 'Failed to update stock')
    }
  }

  const deleteProduct = async (id) => {
    if (!sanityWriteClient || String(id).startsWith('prod-')) {
      toast.error('Only live Sanity documents can be deleted here')
      return
    }
    if (!window.confirm('Delete this accessory?')) return
    try {
      await sanityWriteClient.delete(id)
      setProducts((prev) => prev.filter((p) => p._id !== id))
      toast.success('Accessory deleted')
    } catch (err) {
      toast.error(err?.message || 'Could not delete accessory')
    }
  }

  // Save Site Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault()
    if (!sanityWriteClient) {
      toast.error('Add REACT_APP_SANITY_WRITE_TOKEN in .env to save Garage Settings')
      return
    }
    try {
      await sanityWriteClient.createOrReplace({
        _id: 'siteSettings',
        _type: 'siteSettings',
        ...settings,
      })
      toast.success('Garage settings saved to Sanity!')
    } catch (err) {
      toast.error(err?.message || 'Failed to save settings')
    }
  }

  if (!unlocked) {
    return (
      <section className='mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16'>
        <form
          onSubmit={handleUnlock}
          className='surface-card w-full space-y-5 p-8'
        >
          <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/15 text-red-500'>
            <FiLock size={20} />
          </div>
          <div>
            <span className='eyebrow-label'>Workshop Control</span>
            <h1 className='mt-1 font-display text-2xl font-semibold text-zinc-100'>
              Admin Dashboard
            </h1>
            <p className='mt-1 text-xs text-zinc-400'>
              Enter your Admin PIN to manage bookings, enquiries, services, and
              Sanity content. (Default PIN: <code className='text-zinc-200'>1234</code>)
            </p>
          </div>
          <input
            type='password'
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder='Enter Admin PIN'
            className='atelier-input'
            autoFocus
            required
          />
          <button type='submit' className='btn-atelier-primary w-full'>
            Unlock Dashboard
          </button>
        </form>
      </section>
    )
  }

  const pendingCount = bookings.filter((b) => b.status === 'pending').length
  const newMsgCount = messages.filter((m) => m.status === 'new').length

  return (
    <section className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      {/* Header Bar */}
      <div className='flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center'>
        <div>
          <span className='eyebrow-label'>Jaya Motor Garage · Control Center</span>
          <h1 className='mt-1 font-display text-3xl font-semibold text-zinc-100'>
            Workshop Admin
          </h1>
        </div>

        <div className='flex flex-wrap items-center gap-3'>
          {canWriteSanity ? (
            <span className='inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300'>
              <FiCheckCircle /> Sanity Live Write Enabled
            </span>
          ) : (
            <span className='inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300'>
              <FiAlertCircle /> Read-Only (Add REACT_APP_SANITY_WRITE_TOKEN in .env)
            </span>
          )}
          <button
            type='button'
            onClick={loadAllData}
            className='btn-atelier-ghost !py-2 !px-3 !text-xs'
          >
            <FiRefreshCw className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button
            type='button'
            onClick={handleLock}
            className='btn-atelier-ghost !py-2 !px-3 !text-xs'
          >
            <FiLock /> Lock
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className='mt-6 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4'>
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type='button'
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                active
                  ? 'bg-red-600 text-white'
                  : 'border border-white/[0.08] bg-[#121418] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
              {tab.id === 'bookings' && pendingCount > 0 && (
                <span className='rounded-full bg-black/30 px-1.5 py-0.5 text-[10px]'>
                  {pendingCount}
                </span>
              )}
              {tab.id === 'enquiries' && newMsgCount > 0 && (
                <span className='rounded-full bg-black/30 px-1.5 py-0.5 text-[10px]'>
                  {newMsgCount}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className='mt-8 space-y-8'>
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            <div className='surface-card p-5'>
              <div className='text-xs text-zinc-400'>Pending Bookings</div>
              <div className='mt-2 font-display text-3xl font-semibold text-red-500'>
                {pendingCount}
              </div>
              <div className='mt-1 text-xs text-zinc-500'>
                {bookings.length} total bookings
              </div>
            </div>
            <div className='surface-card p-5'>
              <div className='text-xs text-zinc-400'>New Enquiries</div>
              <div className='mt-2 font-display text-3xl font-semibold text-zinc-100'>
                {newMsgCount}
              </div>
              <div className='mt-1 text-xs text-zinc-500'>
                {messages.length} total messages
              </div>
            </div>
            <div className='surface-card p-5'>
              <div className='text-xs text-zinc-400'>Active Services</div>
              <div className='mt-2 font-display text-3xl font-semibold text-zinc-100'>
                {services.length}
              </div>
              <div className='mt-1 text-xs text-zinc-500'>Live on service menu</div>
            </div>
            <div className='surface-card p-5'>
              <div className='text-xs text-zinc-400'>Accessories Listed</div>
              <div className='mt-2 font-display text-3xl font-semibold text-zinc-100'>
                {products.length}
              </div>
              <div className='mt-1 text-xs text-zinc-500'>Available in shop</div>
            </div>
          </div>

          <div className='grid gap-6 lg:grid-cols-2'>
            <div className='surface-card p-6'>
              <h2 className='font-display text-lg font-semibold text-zinc-100'>
                Latest Bookings
              </h2>
              <div className='mt-4 space-y-3'>
                {bookings.slice(0, 4).map((b) => (
                  <div
                    key={b._id}
                    className='flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0a0b0d] p-3 text-xs'
                  >
                    <div>
                      <div className='font-semibold text-zinc-100'>
                        {b.customerName} · {b.vehicleModel}
                      </div>
                      <div className='text-zinc-400'>
                        {b.serviceTitle} ({b.appointmentDate} · {b.timeSlot})
                      </div>
                    </div>
                    <span className='rounded bg-red-500/15 px-2 py-0.5 uppercase text-red-400'>
                      {b.status}
                    </span>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className='text-xs text-zinc-500'>No bookings yet.</p>
                )}
              </div>
            </div>

            <div className='surface-card p-6'>
              <h2 className='font-display text-lg font-semibold text-zinc-100'>
                Latest Enquiries
              </h2>
              <div className='mt-4 space-y-3'>
                {messages.slice(0, 4).map((m) => (
                  <div
                    key={m._id}
                    className='rounded-lg border border-white/[0.06] bg-[#0a0b0d] p-3 text-xs'
                  >
                    <div className='flex items-center justify-between'>
                      <span className='font-semibold text-zinc-100'>
                        {m.name} ({m.phone})
                      </span>
                      <span className='rounded bg-zinc-800 px-2 py-0.5 uppercase text-zinc-300'>
                        {m.status || 'new'}
                      </span>
                    </div>
                    <p className='mt-1 text-zinc-400 line-clamp-2'>{m.message}</p>
                  </div>
                ))}
                {messages.length === 0 && (
                  <p className='text-xs text-zinc-500'>No enquiries yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className='mt-8 space-y-4'>
          {bookings.length === 0 ? (
            <div className='surface-card p-10 text-center text-sm text-zinc-400'>
              No service bookings found yet.
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b._id}
                className='surface-card flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center'
              >
                <div className='space-y-1'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <h3 className='font-display text-base font-semibold text-zinc-100'>
                      {b.customerName} — {b.vehicleModel}
                    </h3>
                    {b.vehicleNumber && (
                      <span className='rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300'>
                        {b.vehicleNumber}
                      </span>
                    )}
                  </div>
                  <p className='text-sm text-red-400'>{b.serviceTitle}</p>
                  <p className='text-xs text-zinc-400'>
                    {b.appointmentDate} · {b.timeSlot} · {b.phone} · {b.customerEmail}
                  </p>
                  {b.notes && (
                    <p className='text-xs text-zinc-500'>Note: {b.notes}</p>
                  )}
                </div>

                <div className='flex items-center gap-2.5'>
                  <select
                    value={b.status || 'pending'}
                    onChange={(e) => updateBookingStatus(b._id, e.target.value)}
                    className='atelier-input !w-auto !py-1.5 !text-xs'
                  >
                    {BOOKING_STATUSES.map((st) => (
                      <option key={st} value={st} className='bg-zinc-900'>
                        {st.toUpperCase()}
                      </option>
                    ))}
                  </select>
                  <button
                    type='button'
                    onClick={() => deleteBooking(b._id)}
                    className='rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15'
                    title='Delete booking'
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: ENQUIRIES */}
      {activeTab === 'enquiries' && (
        <div className='mt-8 space-y-4'>
          {messages.length === 0 ? (
            <div className='surface-card p-10 text-center text-sm text-zinc-400'>
              No contact enquiries found yet.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m._id}
                className='surface-card flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center'
              >
                <div className='space-y-1'>
                  <div className='font-display text-base font-semibold text-zinc-100'>
                    {m.name}
                  </div>
                  <div className='text-xs text-zinc-400'>
                    {m.phone} · {m.email}
                    {m.address ? ` · ${m.address}` : ''}
                  </div>
                  <p className='pt-1 text-sm text-zinc-300'>{m.message}</p>
                </div>

                <div className='flex items-center gap-2.5'>
                  <select
                    value={m.status || 'new'}
                    onChange={(e) => updateMessageStatus(m._id, e.target.value)}
                    className='atelier-input !w-auto !py-1.5 !text-xs'
                  >
                    {MESSAGE_STATUSES.map((st) => (
                      <option key={st} value={st} className='bg-zinc-900'>
                        {st.toUpperCase()}
                      </option>
                    ))}
                  </select>
                  <button
                    type='button'
                    onClick={() => deleteMessage(m._id)}
                    className='rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15'
                    title='Delete enquiry'
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: SERVICES */}
      {activeTab === 'services' && (
        <div className='mt-8 grid gap-8 lg:grid-cols-12'>
          <form
            onSubmit={handleSaveService}
            className='surface-card space-y-4 p-6 lg:col-span-4 self-start'
          >
            <div className='flex items-center justify-between'>
              <h2 className='flex items-center gap-2 font-display text-lg font-semibold text-zinc-100'>
                {editingServiceId ? (
                  <>
                    <FiEdit2 className='text-red-500' /> Edit Service
                  </>
                ) : (
                  <>
                    <FiPlus className='text-red-500' /> Add New Service
                  </>
                )}
              </h2>
              {editingServiceId && (
                <button
                  type='button'
                  onClick={resetServiceForm}
                  className='text-xs text-zinc-400 hover:text-white'
                >
                  Cancel
                </button>
              )}
            </div>
            <input
              type='text'
              placeholder='Service title *'
              value={newService.title}
              onChange={(e) =>
                setNewService({ ...newService, title: e.target.value })
              }
              required
              className='atelier-input'
            />
            <select
              value={newService.category}
              onChange={(e) =>
                setNewService({ ...newService, category: e.target.value })
              }
              className='atelier-input'
            >
              <option value='engine-oil' className='bg-zinc-900'>Engine &amp; Oil</option>
              <option value='diagnostics' className='bg-zinc-900'>Diagnostics</option>
              <option value='brakes-suspension' className='bg-zinc-900'>Brakes &amp; Wheels</option>
              <option value='full-care' className='bg-zinc-900'>Periodic Service</option>
            </select>
            <div className='grid grid-cols-2 gap-3'>
              <input
                type='number'
                placeholder='Price (₹) *'
                value={newService.price}
                onChange={(e) =>
                  setNewService({ ...newService, price: e.target.value })
                }
                required
                className='atelier-input'
              />
              <input
                type='text'
                placeholder='Duration'
                value={newService.duration}
                onChange={(e) =>
                  setNewService({ ...newService, duration: e.target.value })
                }
                className='atelier-input'
              />
            </div>
            <input
              type='text'
              placeholder='Badge (optional, e.g. Popular)'
              value={newService.badge}
              onChange={(e) =>
                setNewService({ ...newService, badge: e.target.value })
              }
              className='atelier-input'
            />
            <textarea
              rows='3'
              placeholder='Short description *'
              value={newService.shortDescription}
              onChange={(e) =>
                setNewService({ ...newService, shortDescription: e.target.value })
              }
              required
              className='atelier-input'
            />
            <button type='submit' className='btn-atelier-primary w-full'>
              {editingServiceId ? 'Save Service Changes' : 'Publish Service to Sanity'}
            </button>
          </form>

          <div className='space-y-3 lg:col-span-8'>
            {services.map((srv) => (
              <div
                key={srv._id}
                className='surface-card flex items-center justify-between gap-4 p-4'
              >
                <div>
                  <div className='font-display text-base font-semibold text-zinc-100'>
                    {srv.title}
                  </div>
                  <div className='text-xs text-zinc-400'>
                    {srv.category} · {srv.duration || '60 mins'}
                  </div>
                </div>
                <div className='flex items-center gap-2.5'>
                  <span className='tabular-price font-display text-base font-semibold text-red-500'>
                    {formatINR(srv.price)}
                  </span>
                  <button
                    type='button'
                    onClick={() => startEditService(srv)}
                    className='rounded-lg border border-white/10 p-2 text-zinc-300 hover:border-white/25 hover:text-white'
                    title='Edit service'
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    type='button'
                    onClick={() => deleteService(srv._id)}
                    className='rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15'
                    title='Delete service'
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ACCESSORIES */}
      {activeTab === 'products' && (
        <div className='mt-8 grid gap-8 lg:grid-cols-12'>
          <form
            onSubmit={handleSaveProduct}
            className='surface-card space-y-4 p-6 lg:col-span-4 self-start'
          >
            <div className='flex items-center justify-between'>
              <h2 className='flex items-center gap-2 font-display text-lg font-semibold text-zinc-100'>
                {editingProductId ? (
                  <>
                    <FiEdit2 className='text-red-500' /> Edit Accessory
                  </>
                ) : (
                  <>
                    <FiPlus className='text-red-500' /> Add Accessory
                  </>
                )}
              </h2>
              {editingProductId && (
                <button
                  type='button'
                  onClick={resetProductForm}
                  className='text-xs text-zinc-400 hover:text-white'
                >
                  Cancel
                </button>
              )}
            </div>
            <input
              type='text'
              placeholder='Product name *'
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              required
              className='atelier-input'
            />
            <div className='grid grid-cols-2 gap-3'>
              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className='atelier-input'
              >
                <option value='interior' className='bg-zinc-900'>Interior</option>
                <option value='lighting-tech' className='bg-zinc-900'>Lighting &amp; Tech</option>
                <option value='tools' className='bg-zinc-900'>Emergency &amp; Tools</option>
              </select>
              <input
                type='number'
                placeholder='Price (₹) *'
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                required
                className='atelier-input'
              />
            </div>
            <input
              type='url'
              placeholder='Image URL (optional)'
              value={newProduct.externalImageUrl}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  externalImageUrl: e.target.value,
                })
              }
              className='atelier-input'
            />
            <textarea
              rows='3'
              placeholder='Description *'
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
              required
              className='atelier-input'
            />
            <button type='submit' className='btn-atelier-primary w-full'>
              {editingProductId ? 'Save Accessory Changes' : 'Add Product to Sanity'}
            </button>
          </form>

          <div className='space-y-3 lg:col-span-8'>
            {products.map((prod) => (
              <div
                key={prod._id}
                className='surface-card flex items-center justify-between gap-4 p-4'
              >
                <div>
                  <div className='font-display text-base font-semibold text-zinc-100'>
                    {prod.name}
                  </div>
                  <div className='text-xs text-zinc-400'>{prod.category}</div>
                </div>
                <div className='flex items-center gap-2.5'>
                  <span className='tabular-price font-display text-base font-semibold text-red-500'>
                    {formatINR(prod.price)}
                  </span>
                  <button
                    type='button'
                    onClick={() => toggleProductStock(prod)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      prod.inStock !== false
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {prod.inStock !== false ? 'In Stock' : 'Out of Stock'}
                  </button>
                  <button
                    type='button'
                    onClick={() => startEditProduct(prod)}
                    className='rounded-lg border border-white/10 p-2 text-zinc-300 hover:border-white/25 hover:text-white'
                    title='Edit accessory'
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    type='button'
                    onClick={() => deleteProduct(prod._id)}
                    className='rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15'
                    title='Delete accessory'
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: CUSTOMERS */}
      {activeTab === 'customers' && (
        <div className='mt-8 space-y-3'>
          {customers.length === 0 ? (
            <div className='surface-card p-10 text-center text-sm text-zinc-400'>
              No registered customers yet.
            </div>
          ) : (
            customers.map((c) => (
              <div
                key={c._id}
                className='surface-card flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center'
              >
                <div className='flex items-center gap-3'>
                  {c.avatarUrl ? (
                    <img
                      src={c.avatarUrl}
                      alt=''
                      className='h-10 w-10 rounded-full object-cover'
                    />
                  ) : (
                    <div className='flex h-10 w-10 items-center justify-center rounded-full bg-red-500/15 font-display text-sm font-semibold text-red-400'>
                      {(c.name || c.email || 'C')[0].toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className='font-display text-sm font-semibold text-zinc-100'>
                      {c.name || 'Customer'}
                    </div>
                    <div className='text-xs text-zinc-400'>
                      {c.email}
                      {c.phone ? ` · ${c.phone}` : ''}
                    </div>
                  </div>
                </div>
                <span className='self-start rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1 text-[11px] uppercase text-zinc-300 sm:self-auto'>
                  {c.authProvider || 'email'}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: SETTINGS */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className='surface-card mt-8 max-w-3xl space-y-5 p-6 sm:p-8'
        >
          <h2 className='font-display text-xl font-semibold text-zinc-100'>
            Garage Contact &amp; Brand Settings
          </h2>
          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='space-y-1.5 text-xs text-zinc-400'>
              <span>Garage Name</span>
              <input
                type='text'
                value={settings.garageName || ''}
                onChange={(e) =>
                  setSettings({ ...settings, garageName: e.target.value })
                }
                className='atelier-input'
              />
            </label>
            <label className='space-y-1.5 text-xs text-zinc-400'>
              <span>Tagline</span>
              <input
                type='text'
                value={settings.tagline || ''}
                onChange={(e) =>
                  setSettings({ ...settings, tagline: e.target.value })
                }
                className='atelier-input'
              />
            </label>
            <label className='space-y-1.5 text-xs text-zinc-400'>
              <span>Phone</span>
              <input
                type='text'
                value={settings.phone || ''}
                onChange={(e) =>
                  setSettings({ ...settings, phone: e.target.value })
                }
                className='atelier-input'
              />
            </label>
            <label className='space-y-1.5 text-xs text-zinc-400'>
              <span>Email</span>
              <input
                type='email'
                value={settings.email || ''}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                className='atelier-input'
              />
            </label>
          </div>
          <label className='block space-y-1.5 text-xs text-zinc-400'>
            <span>Working Hours</span>
            <input
              type='text'
              value={settings.workingHours || ''}
              onChange={(e) =>
                setSettings({ ...settings, workingHours: e.target.value })
              }
              className='atelier-input'
            />
          </label>
          <label className='block space-y-1.5 text-xs text-zinc-400'>
            <span>Workshop Address</span>
            <textarea
              rows='2'
              value={settings.address || ''}
              onChange={(e) =>
                setSettings({ ...settings, address: e.target.value })
              }
              className='atelier-input'
            />
          </label>
          <button type='submit' className='btn-atelier-primary'>
            Save Settings to Sanity
          </button>
        </form>
      )}
    </section>
  )
}

export default AdminDashboard
