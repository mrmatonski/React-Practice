import { useCallback, useEffect, useState } from 'react'
import { fetchMiracles } from '../api/miracles'

export function useMiracles(filters) {
  const [data, setData] = useState({ miracles: [], total: 0, meta: null })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchMiracles(filters)
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filters.search, filters.country, filters.type, filters.century, filters.status, filters.sort])

  useEffect(() => {
    load()
  }, [load])

  return { ...data, loading, error, reload: load }
}
