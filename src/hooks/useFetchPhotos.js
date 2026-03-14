import { useState, useEffect } from 'react'

export function useFetchPhotos(limit = 30) {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchPhotos = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://picsum.photos/v2/list?limit=${limit}`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch photos (${response.status})`)
        }

        const data = await response.json()

        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    // Cleanup: prevent state updates if the component unmounts mid-fetch
    return () => {
      cancelled = true
    }
  }, [limit])

  return { photos, loading, error }
}
