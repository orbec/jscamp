import type { ReactNode } from 'react'

export type JobId = string
export type Title = string
export type Company = string
export type Description = string
export type Location = string
export type Salary = number
export type Mode = string
export type Level = string
export type Responsibilities = string
export type Requirements = string
export type About = string
export type Path = string

export type ProtectedRouteProps = {
  children: ReactNode
  redirectTo?: string
}

export type AuthState = {
  isLoggedIn: boolean
  logIn: () => void
  logOut: () => void
}

export type FavState = {
  favorites: JobId[]
  isFavorite: (jobId: JobId) => boolean
  clearFavStore: () => void
  addFavorite: (jobId: JobId) => void
  removeFavorite: (jobId: JobId) => void
  favoritesCount: () => number
  toggleFavorite: (jobId: JobId) => void
}

export type Filters = {
  technology: string | null
  location: string | null
  experience: string | null
}

export type Technology = string[]

export type JobData = {
  mode: Mode
  level: Level
  technology: Technology
}

export type JobContent = {
  description: Description
  responsibilities: Responsibilities
  requirements: Requirements
  about: About
}

export type Job = {
  id: JobId
  title: Title
  company: Company
  location: Location
  description: Description
  data: JobData
  content: JobContent
}

export type JobSearchProps = {
  onSearch: (filters: Filters) => void
  onTextChange: (value: string) => void
  searchTextValue: string
}

export type Option = {
  name: string
  value: string
}

export type FilterProps = {
  filterId: string
  defaultDisplay: string
  options: Option[]
}

export type JobAPIData = {
  modalidad: Mode
  nivel: Level
  technology: Technology
}

export type JobAPIContent = {
  description: Description
  responsibilities: Responsibilities
  requirements: Requirements
  about: About
}

export type JobAPI = {
  id: JobId
  titulo: Title
  empresa: Company
  ubicacion: Location
  descripcion: Description
  data: JobAPIData
  content: JobAPIContent
}

export type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}
