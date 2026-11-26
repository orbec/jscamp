import { create } from 'zustand'
import type { AuthState } from '../types'

const useAuthStore = create<AuthState>(set => ({
  isLoggedIn: false,
  logIn: () => set({ isLoggedIn: true }),
  logOut: () => set({ isLoggedIn: false })
}))

export default useAuthStore
