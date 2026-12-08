import React, { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiMenu, FiX, FiArrowUpRight, FiLogOut } from 'react-icons/fi'
import logo from '../../../assets/jaya-motor-logo.jpg'
import { AuthContext } from '../../../contexts/AuthProvider/AuthProvider'

const Header = () => {
  const { user, logOut } = useContext(AuthContext)
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogOut = async () => {
    try {
      await logOut()
      setMobileOpen(false)
      navigate('/')
    } catch (error) {
      console.error('Unable to sign out:', error)
    }
  }

  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
    }`

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/services', label: 'Services' },
    { to: '/shop', label: 'Accessories' },
    { to: '/about', label: 'Workshop' },
    { to: '/contact', label: 'Contact' },
    { to: '/admin', label: 'Admin' },
  ]

  return (
    <header className='sticky top-0 z-50 border-b border-white/[0.08] bg-[#0a0b0d]/85 backdrop-blur-md print:hidden'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8'>
        <Link
          to='/'
          className='flex items-center gap-3'
          aria-label='Jaya Motor Garage home'
        >
          <img
            src={logo}
            alt='Jaya Motor Garage'
            className='h-10 w-auto rounded-lg bg-white px-1.5 py-0.5 object-contain'
          />
          <div className='hidden sm:block leading-tight'>
            <span className='block font-display text-base font-semibold tracking-tight text-zinc-100'>
              Jaya Motor Garage
            </span>
            <span className='block text-[10px] tracking-wider uppercase text-zinc-400'>
              Service · Repair · Performance
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className='hidden items-center gap-2 lg:flex' aria-label='Main navigation'>
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
          {user?.email && (
            <NavLink to='/orders' className={navLinkClass}>
              My Bookings
            </NavLink>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className='hidden items-center gap-3 lg:flex'>
          {user?.email ? (
            <button
              type='button'
              onClick={handleLogOut}
              className='inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-400 transition hover:text-white'
            >
              <FiLogOut size={15} />
              Sign out
            </button>
          ) : (
            <NavLink
              to='/login'
              className='px-3 py-2 text-sm font-medium text-zinc-300 transition hover:text-white'
            >
              Sign in
            </NavLink>
          )}
          <Link to='/booking' className='btn-atelier-primary !py-2 !px-4 !text-sm'>
            Book Service
            <FiArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className='flex items-center gap-2 lg:hidden'>
          <Link to='/booking' className='btn-atelier-primary !py-1.5 !px-3 !text-xs'>
            Book
          </Link>
          <button
            type='button'
            onClick={() => setMobileOpen((prev) => !prev)}
            className='inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300'
            aria-label='Toggle navigation menu'
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className='border-t border-white/[0.08] bg-[#0a0b0d] px-4 py-4 lg:hidden'>
          <div className='flex flex-col gap-1'>
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            {user?.email && (
              <NavLink
                to='/orders'
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                My Bookings
              </NavLink>
            )}
            <div className='mt-3 border-t border-white/[0.08] pt-3'>
              {user?.email ? (
                <button
                  type='button'
                  onClick={handleLogOut}
                  className='btn-atelier-ghost w-full justify-center !py-2.5'
                >
                  Sign out
                </button>
              ) : (
                <Link
                  to='/login'
                  onClick={() => setMobileOpen(false)}
                  className='btn-atelier-ghost w-full justify-center !py-2.5'
                >
                  Sign in / Create account
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
