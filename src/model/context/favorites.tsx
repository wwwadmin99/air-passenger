import { useContext, createContext } from 'react'
import { useFavorites } from '../favorites/use-favorites.ts'

type FavoritesContextProps = {
  children: React.ReactNode
}

const favoritesContext = createContext(null)

export const FavoritesContext = ({ children }: FavoritesContextProps) => (
  <favoritesContext.Provider value={useFavorites()}> {children} </favoritesContext.Provider>
)

export const useFavoritesContext = () => {}
