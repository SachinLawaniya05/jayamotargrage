import React, { useContext, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FiArrowUpRight } from 'react-icons/fi'
import img from '../../assets/images/login/login.jpg'
import { AuthContext } from '../../contexts/AuthProvider/AuthProvider'
import useTitle from '../../hooks/useTitle'
import SocialLogin from '../Shared/SocialLogin/SocialLogin'

const Login = () => {
  useTitle('Sign In')
  const { login } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const from = location.state?.from?.pathname || '/'

  const handleLogin = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.email.value.trim()
    const password = form.password.value

    if (!email || !password) {
      toast.error('Please enter your email and password.')
      return
    }

    setSubmitting(true)
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate(from, { replace: true })
    } catch (error) {
      toast.error(error?.message || 'Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className='mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8'>
      <div className='grid items-center gap-10 lg:grid-cols-12'>
        {/* Left Visual */}
        <div className='hidden lg:col-span-6 lg:block'>
          <div className='relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900'>
            <img
              src={img}
              alt='Jaya Motor Garage customer portal'
              className='h-[500px] w-full object-cover opacity-80'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-transparent to-transparent' />
            <div className='absolute bottom-6 left-6 right-6 space-y-1.5'>
              <span className='eyebrow-label'>Customer Portal</span>
              <h2 className='font-display text-2xl font-semibold text-zinc-100'>
                Track your service bays &amp; bookings in one place.
              </h2>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className='lg:col-span-6'>
          <div className='surface-card mx-auto max-w-md space-y-6 p-6 sm:p-8'>
            <div className='space-y-1.5'>
              <span className='eyebrow-label'>Welcome Back</span>
              <h1 className='font-display text-3xl font-semibold text-zinc-100'>
                Sign in to your account
              </h1>
              <p className='text-xs text-zinc-400'>
                Access your vehicle bookings and express checkout.
              </p>
            </div>

            <form onSubmit={handleLogin} className='space-y-4'>
              <label className='block space-y-1.5'>
                <span className='text-xs font-medium text-zinc-400'>Email</span>
                <input
                  type='email'
                  name='email'
                  placeholder='you@example.com'
                  autoComplete='email'
                  required
                  className='atelier-input'
                />
              </label>

              <label className='block space-y-1.5'>
                <span className='text-xs font-medium text-zinc-400'>Password</span>
                <input
                  type='password'
                  name='password'
                  placeholder='••••••••'
                  autoComplete='current-password'
                  required
                  className='atelier-input'
                />
              </label>

              <button
                type='submit'
                disabled={submitting}
                className='btn-atelier-primary w-full'
              >
                {submitting ? 'Signing in…' : 'Sign In'}
                <FiArrowUpRight size={15} />
              </button>
            </form>

            <div className='relative flex items-center py-1'>
              <div className='flex-grow border-t border-white/[0.08]' />
              <span className='mx-3 text-[11px] uppercase tracking-wider text-zinc-500'>
                or
              </span>
              <div className='flex-grow border-t border-white/[0.08]' />
            </div>

            <SocialLogin />

            <p className='text-center text-xs text-zinc-400'>
              New to Jaya Motor Garage?{' '}
              <Link
                to='/signup'
                className='font-semibold text-red-500 hover:underline'
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Login
