import { useEffect, useState } from 'react'

type FetchStatus = 'idle' | 'loading' | 'error' | 'success'

interface UseFetchResult<T> {
  data: T | null
  status: FetchStatus
}

export function useFetch<T>(url: string | null): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [status, setStatus] = useState<FetchStatus>('idle')

  useEffect(() => {
    if (!url) {
      setStatus('idle')
      setData(null)
      return
    }

    const controller = new AbortController()
    setStatus('loading')

    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`)
        const json: T = await response.json()
        setData(json)
        setStatus('success')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        setStatus('error')
      }
    }

    fetchData()

    return () => controller.abort()
  }, [url])

  return { data, status }
}
