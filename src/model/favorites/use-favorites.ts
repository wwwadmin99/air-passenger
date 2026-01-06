import { useEffect, useState, useMemo } from 'react'
import { toggleValue } from '../../lib/toggle.ts'
import type { TicketProps } from '../tickets/tickets.ts'
import { safeParseJson } from '../../lib/safe-parse-json.ts'
import { isSameFavorite, sumFavorite } from './helpers.ts'
import { getTotalSumm } from '../../lib/total.ts'

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<TicketProps[]>(() => {
    const storageFavorites = localStorage.getItem('favorites')

    if (storageFavorites) {
      return safeParseJson(storageFavorites, [])
    }
    return []
  })

  const del = (id: number) => {
    const newFavorites = favorites.filter((favorite) => favorite.id !== id)
    setFavorites(newFavorites)
  }

  const getFavorite = (id: number): TicketProps | null => {
    const favorite = favorites.find((favorite) => favorite.id === id)

    if (!favorite) return null
    return favorite
  }

  const refresh = () => localStorage.setItem('favorites', JSON.stringify(favorites))

  const toggleFavorite = (favorite: TicketProps): TicketProps[] =>
    toggleValue(favorites, favorite, isSameFavorite)

  const setFavorite = (newFavorite: TicketProps) => {
    const newFavorites = toggleFavorite(newFavorite)

    setFavorites(newFavorites)
  }

  const costTotal: number = useMemo(() => {
    return getTotalSumm(favorites, sumFavorite)
  }, [favorites])

  useEffect(() => {
    refresh()
  }, [favorites])

  return { favorites, setFavorite, del, getFavorite, costTotal }
}
