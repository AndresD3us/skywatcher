import { useState, useEffect } from 'react'
import { getLocalTime, getLocalDate } from '../utils/weatherUtils.js'

export function useClock(timezone) {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    if (!timezone) return

    const update = () => {
      setTime(getLocalTime(timezone))
      setDate(getLocalDate(timezone))
    }

    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [timezone])

  return { time, date }
}
