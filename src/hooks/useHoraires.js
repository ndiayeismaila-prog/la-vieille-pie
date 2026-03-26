import { useState, useEffect } from 'react'
import { HORAIRES } from '../data/horaires'

export function useHoraires() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const check = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours() + now.getMinutes() / 60
      const h = HORAIRES[day]
      const isOpen = hour >= h.open && hour < h.close

      if (isOpen) {
        const closeHour = h.close === 24 ? 'minuit' : `${h.close}h`
        setStatus({
          open: true,
          text: `Ouvert aujourd'hui jusqu'à ${closeHour}`,
        })
      } else {
        const tomorrow = HORAIRES[(day + 1) % 7]
        setStatus({
          open: false,
          text: `Fermé · Ouvre demain à ${tomorrow.open}h`,
        })
      }
    }
    check()
    const interval = setInterval(check, 60000)
    return () => clearInterval(interval)
  }, [])

  return status
}
