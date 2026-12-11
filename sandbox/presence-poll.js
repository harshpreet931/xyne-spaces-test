import { useEffect, useState } from 'react'
import { fetchPresence } from './api'

export function usePresence(userIds) {
  const [presence, setPresence] = useState({})
  useEffect(() => {
    const id = setInterval(async () => {
      setPresence(await fetchPresence(userIds))
    }, 5000)
    return () => clearInterval(id)
  }, [userIds])
  return presence
}
