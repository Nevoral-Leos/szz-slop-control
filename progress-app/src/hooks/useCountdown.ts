import { useEffect, useState } from 'react'

export const EXAM_DATE = new Date('2026-06-20T00:00:00')

export function useCountdown(target: Date) {
  const [diff, setDiff] = useState(() => target.getTime() - Date.now())

  useEffect(() => {
    const id = setInterval(() => setDiff(target.getTime() - Date.now()), 60000)
    return () => clearInterval(id)
  }, [target])

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, over: true }
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    over: false,
  }
}
