import { useEffect, useState } from 'react'
import { toggleItems } from '../lib/toggle.ts'
import type { Tickets } from '../App.tsx'

export const useFovorites = () => {
  const [fovorites, setFovorites] = useState<Tickets | null>(() => {
    const storaged = localStorage.getItem('fovorites')
    if (storaged) return JSON.parse(storaged)
    return null
  })

  const del = (id: number) => {
    if (!id) return console.error('require  id')
    const newFovorites = fovorites.filter((fovorite) => fovorite.id !== id)
    setFovorites(newFovorites)
  }

  const refresh = () => localStorage.setItem('fovorites', JSON.stringify(fovorites))

  const add = (newFovorite: Tickets) => {
    if (!newFovorite) return console.error('require fovorite')

    const newFovorites = toggleItems(fovorites, newFovorite)

    setFovorites(newFovorites)
  }

  useEffect(() => {
    refresh()
  }, [fovorites])

  return { fovorites, add, del }
}
