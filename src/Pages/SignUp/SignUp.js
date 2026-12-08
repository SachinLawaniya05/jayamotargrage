import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FiArrowUpRight } from 'react-icons/fi'
import img from '../../assets/images/login/signup.jpg'
import { AuthContext } from '../../contexts/AuthProvider/AuthProvider'
import useTitle from '../../hooks/useTitle'
import SocialLogin from '../Shared/SocialLogin/SocialLogin'

const SignUp = () => {
  useTitle('Create Account')
  const { createUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  const handleSignUp = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const name = form.name.value.trim()
    const phone = form.phone.value.trim()
    const email = form.email.value.trim()
    const password = form.password.value

    if (!name || !email || !password) {
      toast.error('Please fill in all required fields.')
      return
    }

    setSubmitting(true)
    try {
      await createUser(email, password, name, phone)
      toast.success('Account created! Welcome to Jaya Motor Garage.')
      form.reset()
      navigate('/')
    } catch (err) {
      toast.error(err?.message || 'Unable to create account. Please try again.')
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
              alt='Jaya Motor Garage workshop'
              className='h-[540px] w-full object-cover opacity-80'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-transparent to-transparent' />
            <div className='absolute bottom-6 left-6 right-6 space-y-1.5'>
              <span className='eyebrow-label'>Join Jaya Motor Garage</span>
              <h2 className='font-display text-2xl font-semibold text-zinc-100'>
                Faster bay reservations &amp; digital service history.
              </h2>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className='lg:col-span-6'>
          <div className='surface-card mx-auto max-w-md space-y-6 p-6 sm:p-8'>
            <div className='space-y-1.5'>
              <span className='eyebrow-label'>Get Started</span>
              <h1 className='font-display text-3xl font-semibold text-zinc-100'>
                Create your account
              </h1>
              <p className='text-xs text-zinc-400'>
                Save your contact details for one-click service bookings.
              </p>
            </div>

            <form onSubmit={handleSignUp} className='space-y-4'>
              <div className='grid gap-4 sm:grid-cols-2'>
                <label className='block space-y-1.5'>
                  <span className='text-xs font-medium text-zinc-400'>
                    Full Name *
                  </span>
                  <input
                    type='text'
                    name='name'
                    placeholder='Your name'
                    autoComplete='name'
                    required
                    className='atelier-input'
                  />
                </label>

                <label className='block space-y-1.5'>
                  <span className='text-xs font-medium text-zinc-400'>
                    Phone <small className='text-zinc-600'>(optional)</small>
                  </span>
                  <input
                    type='tel'
                    name='phone'
                    placeholder='+91 98765 43210'
                    autoComplete='tel'
                    className='atelier-input'
                  />
                </label>
              </div>

              <label className='block space-y-1.5'>
                <span className='text-xs font-medium text-zinc-400'>Email *</span>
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
                <span className='text-xs font-medium text-zinc-400'>
                  Password *
                </span>
                <input
                  type='password'
                  name='password'
                  placeholder='Create a password'
                  autoComplete='new-password'
                  required
                  className='atelier-input'
                />
              </label>

              <button
                type='submit'
                disabled={submitting}
                className='btn-atelier-primary w-full'
              >
                {submitting ? 'Creating account…' : 'Create Account'}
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
              Already have an account?{' '}
              <Link
                to='/login'
                className='font-semibold text-red-500 hover:underline'
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignUp
