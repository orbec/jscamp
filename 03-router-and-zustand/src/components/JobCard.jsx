import { useState } from 'react'
import { Link } from 'react-router'
import styles from './JobCard.module.css'
import useAuthStore from '../store/authState'
import { useFavStore } from '../store/favStore'

function JobCardFavoriteButton ({ jobId }) {
  const { isLoggedIn } = useAuthStore()
  const { toggleFavorite, isFavorite } = useFavStore()

  return (
    <button
      disabled={!isLoggedIn}
      onClick={() => toggleFavorite(jobId)}
      aria-label={
        isFavorite(jobId) ? 'Remove from favorites' : 'Add to favorites'
      }
    >
      {isFavorite(jobId) ? '❤️' : '🤍'}
    </button>
  )
}

function JobCardApplyButton ({ jobId }) {
  const [isApplied, setIsApplied] = useState(false)
  const { isLoggedIn } = useAuthStore()

  const buttonClasses = isApplied
    ? 'button-apply-job is-applied'
    : 'button-apply-job'
  const buttonText = isApplied ? 'Aplicado' : 'Aplicar'

  const handleApplyClick = () => {
    console.log('Aplicando al trabajo con id:', jobId)
    setIsApplied(!isApplied)
  }

  return (
    <button
      disabled={!isLoggedIn}
      className={buttonClasses}
      onClick={handleApplyClick}
    >
      {buttonText}
    </button>
  )
}

function JobCard ({ job }) {
  const { id, data, title, company, description, country, salary, tags } = job

  return (
    <>
      <article
        className='job-listing-card'
        data-modalidad={data?.modalidad}
        data-nivel={data?.nivel}
        data-technology={tags}
      >
        <div>
          <h3>
            <Link className={styles.title} to={`/jobs/${id}`}>
              {title}
            </Link>
          </h3>
          <small>
            {company} | {country} | {salary}
          </small>
          <p>{description}</p>
        </div>
        <div className={styles.actions}>
          <Link to={`/jobs/${id}`}>Ver detalles</Link>
          <JobCardApplyButton jobId={id} />
          <JobCardFavoriteButton jobId={id} />
        </div>
      </article>
    </>
  )
}

export default JobCard
