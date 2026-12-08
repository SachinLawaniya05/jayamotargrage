import { useEffect, useState } from 'react'
import { isSanityConfigured, sanityClient } from '../sanity/client'

/**
 * Fetches GROQ query data from Sanity with graceful fallback when Sanity is
 * not configured yet or returns empty results.
 */
export function useSanityData(query, params = {}, fallbackData = null) {
  const [data, setData] = useState(fallbackData)
  const [loading, setLoading] = useState(isSanityConfigured)
  const [source, setSource] = useState(isSanityConfigured ? 'sanity' : 'fallback')

  const paramsKey = JSON.stringify(params)

  useEffect(() => {
    let active = true

    if (!isSanityConfigured || !sanityClient) {
      setData(fallbackData)
      setLoading(false)
      setSource('fallback')
      return undefined
    }

    setLoading(true)
    sanityClient
      .fetch(query, params)
      .then((result) => {
        if (!active) return
        const isEmptyArray = Array.isArray(result) && result.length === 0
        if (!result || isEmptyArray) {
          setData(fallbackData)
          setSource('fallback')
        } else {
          setData(result)
          setSource('sanity')
        }
      })
      .catch(() => {
        if (!active) return
        setData(fallbackData)
        setSource('fallback')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, paramsKey])

  return { data, loading, source }
}
