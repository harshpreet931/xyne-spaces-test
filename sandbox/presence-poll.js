import { useEffect, useState } from 'react'
import { fetchPresence } from './api'

export function usePresence(userIds) {
  const [presence, setPresence] = useState({})
  useEffect(() => {
    setInterval(async () => {
      setPresence(await fetchPresence(userIds))
    }, 5000)
  }, [userIds])
  return presence
}
