import { useId, useState, useRef } from 'react'
import locations from '../data/locations.json'
import technologies from '../data/technologies.json'
import experienceLeves from '../data/experienceLevels.json'
import Filter from './Filter.jsx'

function JobSearch ({ onSearch, onTextChange, searchTextValue }) {
  const technologyId = useId()
  const locationId = useId()
  const experienceId = useId()
  const textId = useId()

  const timeoutId = useRef(null)

  const [searchText, setSearchText] = useState(searchTextValue)

  const handleTextSearchChange = event => {
    const newValue = event.target.value
    setSearchText(newValue)
    if (timeoutId.current) {
      clearTimeout(timeoutId.current)
    }
    timeoutId.current = setTimeout(() => {
      onTextChange(newValue)
    }, 500)
  }

  const handleChange = event => {
    const formData = new FormData(event.currentTarget)
    const filters = {
      search: formData.get(textId),
      technology: formData.get(technologyId),
      location: formData.get(locationId),
      experienceLevel: formData.get(experienceId)
    }
    onSearch(filters)
  }

  return (
    <form id='empleos-search-form' role='search' onChange={handleChange}>
      <div className='search-bar'>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='icon icon-tabler icons-tabler-outline icon-tabler-search'
        >
          <path stroke='none' d='M0 0h24v24H0z' fill='none' />
          <path d='M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0' />
          <path d='M21 21l-6 -6' />
        </svg>

        <input
          name={textId}
          id={textId}
          required
          type='text'
          defaultValue={searchText}
          onChange={handleTextSearchChange}
          placeholder='Buscar trabajos, empresas o habilidades'
        />
      </div>

      <div className='search-filters'>
        <Filter
          filterId={technologyId}
          defaultDisplay='Tecnología'
          options={technologies}
        />
        <Filter
          filterId={locationId}
          defaultDisplay='Ubicación'
          options={locations}
        />

        <Filter
          filterId={experienceId}
          defaultDisplay='Nivel de experiencia'
          options={experienceLeves}
        />
      </div>
    </form>
  )
}

export default JobSearch
