import { create } from 'zustand'
import type { FavState, JobId } from '../types'

export const useFavStore = create<FavState>((set, get, store) => ({
  favorites: [],

  clearFavStore: () => set(store.getInitialState()),
  addFavorite: (jobId: JobId) =>
    set(state => ({
      favorites: state.favorites.includes(jobId)
        ? state.favorites
        : [...state.favorites, jobId]
    })),

  removeFavorite: (jobId: JobId) =>
    set(state => ({ favorites: state.favorites.filter(id => id !== jobId) })),

  isFavorite: (jobId: JobId) => {
    const { favorites } = get()
    return favorites.includes(jobId)
  },

  toggleFavorite: (jobId: JobId) => {
    const { isFavorite, addFavorite, removeFavorite } = get()
    isFavorite(jobId) ? removeFavorite(jobId) : addFavorite(jobId)
  },

  favoritesCount: () => get().favorites.length
}))
