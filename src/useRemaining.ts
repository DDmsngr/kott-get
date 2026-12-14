import { useEffect, useState } from 'react'

const url = 'https://functions.yandexcloud.net/d4ekno18alraev7tt6eu'

export function useRemaining() {
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    let pending = false
    async function refresh() {
      if (document.hidden || pending) return
      pending = true
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(10000) })
        if (!response.ok) throw new Error()
        const { remaining } = await response.json()
        if (!Number.isInteger(remaining) || remaining < 0 || remaining > 100) throw new Error()
        if (active) setRemaining(remaining)
      } catch {
        if (active) setRemaining(null)
      } finally {
        pending = false
      }
    }
    refresh()
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active = false
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return remaining
}
