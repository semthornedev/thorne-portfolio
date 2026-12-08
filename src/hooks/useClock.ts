import { useEffect, useState } from 'react'

function formatTime(timeZone: string): string {
  const options: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }
  try {
    return new Intl.DateTimeFormat('en-GB', { ...options, timeZone }).format(new Date())
  } catch {
    // Invalid time zone name — fall back to the visitor's local time.
    return new Intl.DateTimeFormat('en-GB', options).format(new Date())
  }
}

/** Current time in the given IANA time zone, e.g. "14:32 GMT+7". Updates every 15 seconds. */
export function useClock(timeZone: string): string {
  const [time, setTime] = useState(() => formatTime(timeZone))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(timeZone)), 15_000)
    return () => window.clearInterval(timer)
  }, [timeZone])

  return time
}
