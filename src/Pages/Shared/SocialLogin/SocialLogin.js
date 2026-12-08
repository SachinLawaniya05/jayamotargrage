import React, { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { FcGoogle } from 'react-icons/fc'
import { AuthContext } from '../../../contexts/AuthProvider/AuthProvider'

const SocialLogin = () => {
  const { googleSignIn } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state?.from?.pathname || '/'
  const [busy, setBusy] = useState(false)

  const handleGoogleClick = async () => {
    setBusy(true)
    try {
      await googleSignIn()
      toast.success('Signed in with Google!')
      navigate(from, { replace: true })
    } catch (error) {
      toast.error(
        error?.message === 'GOOGLE_CLIENT_ID_MISSING'
          ? 'Add REACT_APP_GOOGLE_CLIENT_ID in .env and restart npm start for Google OAuth.'
          : error?.message || 'Google authorization was cancelled or failed.'
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type='button'
      onClick={handleGoogleClick}
      disabled={busy}
      className='btn-atelier-ghost w-full justify-center gap-2.5 !py-2.5 text-sm'
    >
      <FcGoogle size={18} />
      <span>{busy ? 'Authorizing with Google…' : 'Continue with Google'}</span>
    </button>
  )
}

export default SocialLogin
