import React, { createContext, useEffect, useState } from 'react'
import { sanityClient, sanityWriteClient } from '../../sanity/client'

export const AuthContext = createContext()

const SESSION_KEY = 'jmg-user-session'
const LOCAL_CUSTOMERS_KEY = 'jmg-local-customers'
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || ''

function loadGoogleGsiScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve()
      return
    }
    const existing = document.querySelector('script[data-jmg-gsi]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('Failed to load Google Sign-In')))
      return
    }
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.setAttribute('data-jmg-gsi', 'true')
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Google Sign-In script'))
    document.head.appendChild(script)
  })
}

async function syncCustomerToSanity({ name, email, phone = '', authProvider = 'email', avatarUrl = '' }) {
  const cleanEmail = String(email || '').trim().toLowerCase()
  const now = new Date().toISOString()

  // Always save to local customers list as backup
  try {
    const existingLocal = JSON.parse(localStorage.getItem(LOCAL_CUSTOMERS_KEY) || '[]')
    const idx = existingLocal.findIndex((c) => c.email === cleanEmail)
    const entry = {
      _id: idx >= 0 ? existingLocal[idx]._id : `cust-${Date.now()}`,
      name: name || (idx >= 0 ? existingLocal[idx].name : cleanEmail.split('@')[0]),
      email: cleanEmail,
      phone: phone || (idx >= 0 ? existingLocal[idx].phone : ''),
      authProvider,
      avatarUrl: avatarUrl || (idx >= 0 ? existingLocal[idx].avatarUrl : ''),
      lastLoginAt: now,
    }
    if (idx >= 0) existingLocal[idx] = entry
    else existingLocal.unshift(entry)
    localStorage.setItem(LOCAL_CUSTOMERS_KEY, JSON.stringify(existingLocal))
  } catch {
    // ignore storage errors
  }

  if (!sanityWriteClient || !sanityClient) return

  try {
    const existingId = await sanityClient.fetch(
      `*[_type == "customer" && email == $email][0]._id`,
      { email: cleanEmail }
    )
    if (existingId) {
      const patchData = { lastLoginAt: now, authProvider }
      if (name) patchData.name = name
      if (phone) patchData.phone = phone
      if (avatarUrl) patchData.avatarUrl = avatarUrl
      await sanityWriteClient.patch(existingId).set(patchData).commit()
    } else {
      await sanityWriteClient.create({
        _type: 'customer',
        name: name || cleanEmail.split('@')[0] || 'Customer',
        email: cleanEmail,
        phone: phone || undefined,
        authProvider,
        avatarUrl: avatarUrl || undefined,
        lastLoginAt: now,
      })
    }
  } catch (err) {
    console.warn('Could not sync customer to Sanity:', err?.message)
  }
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY)
      if (saved) setUser(JSON.parse(saved))
    } catch {
      localStorage.removeItem(SESSION_KEY)
    } finally {
      setLoading(false)
    }
  }, [])

  const persistUser = (userObj) => {
    setUser(userObj)
    localStorage.setItem(SESSION_KEY, JSON.stringify(userObj))
    setLoading(false)
    return { user: userObj }
  }

  const createUser = async (email, _password, displayName = '', phone = '') => {
    setLoading(true)
    const cleanEmail = String(email || '').trim().toLowerCase()
    const name = displayName.trim() || cleanEmail.split('@')[0] || 'Customer'
    await syncCustomerToSanity({
      name,
      email: cleanEmail,
      phone,
      authProvider: 'email',
    })
    return persistUser({
      uid: `user-${Date.now()}`,
      email: cleanEmail,
      displayName: name,
      phone,
      provider: 'email',
    })
  }

  const login = async (email, _password) => {
    setLoading(true)
    const cleanEmail = String(email || '').trim().toLowerCase()
    const name = cleanEmail.split('@')[0] || 'Customer'
    await syncCustomerToSanity({
      name,
      email: cleanEmail,
      authProvider: 'email',
    })
    return persistUser({
      uid: `user-${Date.now()}`,
      email: cleanEmail,
      displayName: name,
      provider: 'email',
    })
  }

  const googleSignIn = async (fallbackProfile = null) => {
    setLoading(true)
    try {
      if (GOOGLE_CLIENT_ID) {
        await loadGoogleGsiScript()
        const profile = await new Promise((resolve, reject) => {
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'openid email profile',
            callback: async (tokenResponse) => {
              if (tokenResponse.error) {
                reject(new Error(tokenResponse.error))
                return
              }
              try {
                const res = await fetch(
                  'https://www.googleapis.com/oauth2/v3/userinfo',
                  {
                    headers: {
                      Authorization: `Bearer ${tokenResponse.access_token}`,
                    },
                  }
                )
                const info = await res.json()
                resolve(info)
              } catch (err) {
                reject(err)
              }
            },
          })
          client.requestAccessToken()
        })

        await syncCustomerToSanity({
          name: profile.name,
          email: profile.email,
          authProvider: 'google',
          avatarUrl: profile.picture || '',
        })
        return persistUser({
          uid: profile.sub || `google-${Date.now()}`,
          email: profile.email,
          displayName: profile.name,
          photoURL: profile.picture || '',
          provider: 'google',
        })
      }

      if (fallbackProfile?.email) {
        await syncCustomerToSanity({
          name: fallbackProfile.name,
          email: fallbackProfile.email,
          authProvider: 'google',
        })
        return persistUser({
          uid: `google-${Date.now()}`,
          email: fallbackProfile.email,
          displayName: fallbackProfile.name || fallbackProfile.email.split('@')[0],
          provider: 'google',
        })
      }

      throw new Error('GOOGLE_CLIENT_ID_MISSING')
    } catch (err) {
      setLoading(false)
      throw err
    }
  }

  const logOut = async () => {
    localStorage.removeItem('mechanic-token')
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const authInfo = {
    user,
    loading,
    isGoogleOAuthConfigured: Boolean(GOOGLE_CLIENT_ID),
    createUser,
    login,
    googleSignIn,
    logOut,
  }

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  )
}

export default AuthProvider
