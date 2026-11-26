import { useState } from 'react'
import { Link } from 'react-router'
import styles from './JobCard.module.css'
import useAuthStore from '../store/authState'
import { useFavStore } from '../store/favStore'
import type { JobId, Job } from '../types'

function JobCardFavoriteButton ({ jobId }: { jobId: JobId }) {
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

function JobCardApplyButton ({ jobId }: { jobId: JobId }) {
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

function JobCard ({ job }: { job: Job }) {
  console.log(job)
  const { id, data, title, company, description, location } = job

  return (
    <>
      <article
        className='job-listing-card'
        data-modalidad={data?.mode}
        data-nivel={data?.level}
        data-technology={data?.technology}
      >
        <div>
          <h3>
            <Link className={styles.title} to={`/jobs/${id}`}>
              {title}
            </Link>
          </h3>
          <small>
            {company} | {location}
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
