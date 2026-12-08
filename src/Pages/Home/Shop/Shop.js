import React, { useState } from 'react'
import { FiSearch, FiShoppingBag, FiCheck, FiX } from 'react-icons/fi'
import { useCart } from './Cart'
import useTitle from '../../../hooks/useTitle'
import { useSanityData } from '../../../hooks/useSanityData'
import { PRODUCTS_QUERY } from '../../../sanity/queries'
import { FALLBACK_PRODUCTS, formatINR } from '../../../sanity/fallbackData'
import { resolveImageUrl } from '../../../sanity/imageHelper'

const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'interior', label: 'Interior' },
  { id: 'lighting-tech', label: 'Lighting & Tech' },
  { id: 'tools', label: 'Emergency & Tools' },
]

const Shop = () => {
  useTitle('Accessories Shop')
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { cart, addToCart, showPopup, popupProduct } = useCart()

  const { data: products, loading } = useSanityData(
    PRODUCTS_QUERY,
    {},
    FALLBACK_PRODUCTS
  )

  const list = Array.isArray(products) ? products : FALLBACK_PRODUCTS
  const filteredProducts = list.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesCat = category === 'all' || product.category === category
    return matchesSearch && matchesCat
  })

  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0)

  return (
    <section className='mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'>
      <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
        <div className='space-y-2'>
          <span className='eyebrow-label'>Accessories</span>
          <h1 className='font-display text-3xl font-semibold text-zinc-100 sm:text-4xl'>
            Workshop-tested car gear.
          </h1>
          <p className='max-w-xl text-sm text-zinc-400'>
            Interior protection, LED lighting, and roadside essentials — priced
            clearly in ₹.
          </p>
        </div>

        <button
          type='button'
          onClick={() => setDrawerOpen(true)}
          className='btn-atelier-ghost self-start md:self-auto'
        >
          <FiShoppingBag className='text-red-500' />
          <span>Cart ({cart.length})</span>
          {cart.length > 0 && (
            <span className='tabular-price text-xs font-semibold text-red-500'>
              {formatINR(cartTotal)}
            </span>
          )}
        </button>
      </div>

      {/* Filters & Search */}
      <div className='mt-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center'>
        <div className='flex flex-wrap gap-2'>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type='button'
              onClick={() => setCategory(cat.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat.id
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className='relative w-full sm:max-w-xs'>
          <FiSearch className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500' />
          <input
            type='text'
            placeholder='Search accessories...'
            className='atelier-input !pl-10'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className='h-80 animate-pulse rounded-2xl border border-white/[0.08] bg-zinc-900/50'
            />
          ))}
        </div>
      ) : (
        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const imgUrl = resolveImageUrl(product, 600)
              return (
                <div
                  key={product._id || product.id}
                  className='surface-card flex flex-col overflow-hidden'
                >
                  <div className='relative flex h-52 items-center justify-center bg-white p-4'>
                    {imgUrl && (
                      <img
                        src={imgUrl}
                        alt={product.name}
                        className='h-full w-full object-contain'
                        loading='lazy'
                      />
                    )}
                    {product.badge && (
                      <span className='absolute left-3 top-3 rounded-md bg-zinc-950/90 px-2 py-0.5 text-[11px] font-medium text-zinc-100'>
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className='flex flex-1 flex-col p-5'>
                    <div className='flex items-baseline justify-between gap-2'>
                      <h3 className='font-display text-base font-semibold text-zinc-100'>
                        {product.name}
                      </h3>
                      <span className='tabular-price shrink-0 text-sm font-semibold text-red-500'>
                        {formatINR(product.price)}
                      </span>
                    </div>

                    <p className='mt-2 text-xs leading-relaxed text-zinc-400'>
                      {product.description}
                    </p>

                    {Array.isArray(product.specs) && product.specs.length > 0 && (
                      <div className='mt-3 flex flex-wrap gap-1.5'>
                        {product.specs.slice(0, 2).map((spec) => (
                          <span
                            key={spec}
                            className='rounded-md border border-white/[0.08] bg-zinc-950/60 px-2 py-0.5 text-[10px] text-zinc-400'
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      type='button'
                      onClick={() => addToCart(product)}
                      className='btn-atelier-primary mt-auto w-full !py-2.5 !text-xs mt-5'
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <p className='col-span-full py-12 text-center text-zinc-400'>
              No accessories match your search.
            </p>
          )}
        </div>
      )}

      {/* Toast Popup */}
      {showPopup && popupProduct && (
        <div className='fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-zinc-950/95 px-4 py-3 text-sm text-emerald-300 shadow-2xl backdrop-blur-md'>
          <FiCheck className='text-emerald-400' />
          <span>{popupProduct.name} added to cart</span>
        </div>
      )}

      {/* Cart Drawer */}
      {drawerOpen && (
        <div className='fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm'>
          <div className='flex h-full w-full max-w-md flex-col border-l border-white/[0.08] bg-[#0a0b0d] p-6'>
            <div className='flex items-center justify-between border-b border-white/[0.08] pb-4'>
              <h2 className='font-display text-lg font-semibold text-zinc-100'>
                Your Cart ({cart.length})
              </h2>
              <button
                type='button'
                onClick={() => setDrawerOpen(false)}
                className='rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-white'
              >
                <FiX />
              </button>
            </div>

            <div className='flex-1 space-y-3 overflow-y-auto py-4'>
              {cart.length === 0 ? (
                <p className='py-12 text-center text-sm text-zinc-500'>
                  Your cart is empty.
                </p>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item._id || item.id}-${idx}`}
                    className='flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#121418] p-3.5'
                  >
                    <div className='text-sm font-medium text-zinc-100'>
                      {item.name}
                    </div>
                    <div className='tabular-price text-xs font-semibold text-red-500'>
                      {formatINR(item.price)}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className='border-t border-white/[0.08] pt-4 space-y-3'>
              <div className='flex items-center justify-between text-sm'>
                <span className='text-zinc-400'>Estimated Total</span>
                <span className='tabular-price font-display text-lg font-semibold text-zinc-100'>
                  {formatINR(cartTotal)}
                </span>
              </div>
              <button
                type='button'
                disabled={cart.length === 0}
                onClick={() => setDrawerOpen(false)}
                className='btn-atelier-primary w-full'
              >
                Reserve Items at Garage
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Shop
