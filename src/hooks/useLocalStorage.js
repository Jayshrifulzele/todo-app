import { useEffect, useState } from 'react'

// Works like useState, but also saves the value in the browser.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is blocked or full; the app still works without saving.
    }
  }, [key, value])

  return [value, setValue]
}
