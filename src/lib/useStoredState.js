import { useEffect, useState } from 'react'

export function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Depolama kapalıysa durum yalnızca bellekte tutulur.
    }
  }, [key, value])

  return [value, setValue]
}
