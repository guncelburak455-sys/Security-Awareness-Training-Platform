import { useEffect, useState } from 'react'

// Tiny in-memory cache so revisiting a page doesn't refetch the same file.
const cache = new Map()

// Custom hook: fetch JSON from a URL with loading/error state.
export default function useFetch(url) {
  const [data, setData] = useState(cache.get(url) ?? null)
  const [loading, setLoading] = useState(!cache.has(url))
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cache.has(url)) {
      setData(cache.get(url))
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const json = await response.json()
        cache.set(url, json)
        if (!cancelled) {
          setData(json)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) setError(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()

    // Ignore the result if the component unmounts mid-request.
    return () => {
      cancelled = true
    }
  }, [url])

  return { data, loading, error }
}
