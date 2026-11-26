import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import type { Filters, JobAPI } from '../types'

function useFilters () {
  const MAX_RESULTS_PAGE = 5

  const [jobs, setJobs] = useState<JobAPI[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()
  const [currentPage, setCurrentPage] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const pageParam = params.get('page')
    if (!pageParam) return 1
    const page = Number(pageParam)
    if (Number.isNaN(page) || page < 1) {
      return 1
    }

    return page
  })
  const [filters, setFilters] = useState<Filters>(() => {
    return {
      technology: searchParams.get('technology'),
      location: searchParams.get('location'),
      experience: searchParams.get('experience')
    }
  })
  const [textToFilter, setTextToFilter] = useState(() => {
    const text = searchParams.get('text')

    return text ?? ''
  })

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL

    async function fetchJobs () {
      try {
        setLoading(true)
        const params = new URLSearchParams()
        if (textToFilter) {
          params.append('text', textToFilter)
        }
        if (filters.technology) {
          params.append('technology', filters.technology)
        }
        if (filters.experience) {
          params.append('level', filters.experience)
        }
        if (filters.location) {
          params.append('type', filters.location)
        }

        const offset = (currentPage - 1) * MAX_RESULTS_PAGE
        params.append('limit', MAX_RESULTS_PAGE.toString())
        params.append('offset', offset.toString())
        const queryParams = params.toString()
        const response = await fetch(`${apiUrl}/jobs?${queryParams}`)
        const json = await response.json()
        setJobs(json.data)
        setTotal(json.total)
      } catch (error) {
        console.error('Error al cargar empleos: ', error)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [
    filters.experience,
    filters.location,
    filters.technology,
    textToFilter,
    currentPage
  ])

  useEffect(() => {
    setSearchParams(params => {
      if (textToFilter) {
        params.set('text', textToFilter)
      }
      if (filters.technology) {
        params.set('technology', filters.technology)
      }
      if (filters.experience) {
        params.set('experience', filters.experience)
      }
      if (filters.location) {
        params.set('location', filters.location)
      }
      if (currentPage > 1) {
        params.set('page', String(currentPage))
      }

      return params
    })
  }, [
    currentPage,
    filters.experience,
    filters.location,
    filters.technology,
    setSearchParams,
    textToFilter
  ])

  const handleSearch = (newFilters: Filters) => {
    setFilters({
      technology: newFilters.technology,
      location: newFilters.location,
      experience: newFilters.experience
    })
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleSearchTextChange = (value: string) => {
    setTextToFilter(value)
    setCurrentPage(1)
  }
  /*
  const jobsFilteredByFilter = jobList.filter(job => {
    return (
      (filters.technology === '' ||
        job.data.technology.includes(filters.technology)) &&
      (filters.location === '' || job.data.modalidad === filters.location) &&
      (filters.experienceLevel === '' ||
        job.data.nivel === filters.experienceLevel)
    )
  })

  const jobsFilteredByText =
    textToFilter === ''
      ? jobsFilteredByFilter
      : jobsFilteredByFilter.filter(job => {
          return job.titulo.toLowerCase().includes(textToFilter.toLowerCase())
        })
*/
  const totalPages = Math.ceil(total / MAX_RESULTS_PAGE)

  return {
    jobs,
    loading,
    total,
    currentPage,
    handleSearch,
    handleSearchTextChange,
    textToFilter,
    totalPages,
    handlePageChange
  }
}

export default useFilters
