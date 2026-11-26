import { useEffect, useState } from 'react'
import useRouter from './useRouter'

function useFilters () {
  const MAX_RESULTS_PAGE = 5

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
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
  const [filters, setFilters] = useState(() => {
    const nextFilters = {}

    const params = new URLSearchParams(window.location.search)
    const technology = params.get('technology')
    const location = params.get('location')
    const experience = params.get('experience')

    if (technology) {
      nextFilters.technology = technology
    }
    if (location) {
      nextFilters.location = location
    }
    if (experience) {
      nextFilters.experienceLevel = experience
    }

    return nextFilters
  })
  const [textToFilter, setTextToFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const text = params.get('text')

    return text ?? ''
  })

  const { navigateTo } = useRouter()

  useEffect(() => {
    setCurrentPage(1)
  }, [
    textToFilter,
    filters.experienceLevel,
    filters.location,
    filters.technology
  ])

  useEffect(() => {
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
        if (filters.experienceLevel) {
          params.append('level', filters.experienceLevel)
        }
        if (filters.location) {
          params.append('type', filters.location)
        }

        const offset = (currentPage - 1) * MAX_RESULTS_PAGE
        params.append('limit', MAX_RESULTS_PAGE)
        params.append('offset', offset)
        const queryParams = params.toString()
        const response = await fetch(
          `https://jscamp-api.vercel.app/api/jobs?${queryParams}`
        )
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
    filters.experienceLevel,
    filters.location,
    filters.technology,
    textToFilter,
    currentPage
  ])

  useEffect(() => {
    const params = new URLSearchParams()
    if (textToFilter) {
      params.set('text', textToFilter)
    }
    if (filters.technology) {
      params.set('technology', filters.technology)
    }
    if (filters.experienceLevel) {
      params.set('experience', filters.experienceLevel)
    }
    if (filters.location) {
      params.set('location', filters.location)
    }
    if (currentPage > 1) {
      params.set('page', String(currentPage))
    }
    const paramsString = params.toString()
    const basePath = window.location.pathname

    const newUrl = paramsString ? `${basePath}?${paramsString}` : basePath

    navigateTo(newUrl)
  }, [currentPage, filters, navigateTo, textToFilter])

  const handleSearch = newFilters => {
    setFilters({
      technology: newFilters.technology,
      location: newFilters.location,
      experienceLevel: newFilters.experienceLevel
    })
    //setTextToFilter(newFilters.search)
    setCurrentPage(1)
  }

  const handlePageChange = page => {
    setCurrentPage(page)
  }

  const handleSearchTextChange = value => {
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
