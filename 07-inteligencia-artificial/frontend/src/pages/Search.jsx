import JobList from '../components/JobList'
import JobSearch from '../components/JobSearch'
import Pagination from '../components/Pagination'

import useFilters from '../hooks/useFilters'

function Search () {
  const {
    jobs,
    loading,
    total,
    currentPage,
    handleSearch,
    handleSearchTextChange,
    textToFilter,
    totalPages,
    handlePageChange
  } = useFilters()

  return (
    <>
      <title>{`Resultados: ${total}, Pagina: ${currentPage} - DevJobs`}</title>
      <main>
        <section className='jobs-search'>
          <h1>Encuentra tu próximo trabajo</h1>
          <p>Explora miles de oportunidades en el sector tecnológico.</p>

          <JobSearch
            onSearch={handleSearch}
            onTextChange={handleSearchTextChange}
            searchTextValue={textToFilter}
          />

          <span id='filter-selected-value'></span>
        </section>

        <section>
          <h2>Resultados de búsqueda</h2>
          {loading && <h3>Cargando resultados...</h3>}
          {!loading && (
            <>
              <JobList jobList={jobs} />
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </main>
    </>
  )
}

export default Search
