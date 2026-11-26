import styles from './Pagination.module.css'
import type { PaginationProps } from '../types'

function Pagination ({
  currentPage = 1,
  totalPages = 1,
  onPageChange
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const isFirstPage = currentPage === 1
  const isLastPage = currentPage === totalPages

  const handlePrevPage = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (!isFirstPage) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNextPage = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (!isLastPage) {
      onPageChange(currentPage + 1)
    }
  }

  const handlePageChange = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const target = event.target as HTMLElement
    const page = Number(target.dataset.page)
    if (page !== currentPage) {
      onPageChange(page)
    }
  }

  const buildUrl = (page: number) => {
    const url = new URL(window.location.href)
    const searchParams = url.searchParams
    searchParams.set('page', String(page))
    url.search = searchParams.toString()
    return `${url.pathname}?${url.searchParams.toString()}`
  }

  return (
    <nav className={styles.pagination}>
      <a
        href={buildUrl(currentPage - 1)}
        className={isFirstPage ? styles.disabled : ''}
        onClick={handlePrevPage}
      >
        <svg
          width='16'
          height='16'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path stroke='none' d='M0 0h24v24H0z' fill='none' />
          <path d='M15 6l-6 6l6 6' />
        </svg>
      </a>
      {pages.map(page => (
        <a
          href={buildUrl(page)}
          data-page={page}
          className={currentPage === page ? styles.isActive : ''}
          key={page}
          onClick={handlePageChange}
        >
          {page}
        </a>
      ))}
      <a
        href={buildUrl(currentPage + 1)}
        className={isLastPage ? styles.disabled : ''}
        onClick={handleNextPage}
      >
        <svg
          width='16'
          height='16'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='icon icon-tabler icons-tabler-outline icon-tabler-chevron-right'
        >
          <path stroke='none' d='M0 0h24v24H0z' fill='none' />
          <path d='M9 6l6 6l-6 6' />
        </svg>
      </a>
    </nav>
  )
}

export default Pagination
