import { useState } from 'react'
import styles from './JobCard.module.css'

function JobCard ({ job }) {
  const { data, title, company, description, country, salary, tags } = job
  const [isApplied, setIsApplied] = useState(false)
  const applyJobButtonClass = isApplied
    ? `${styles.applyJob} ${styles.isApplied}`
    : styles.applyJob
  const applyJobButtonText = isApplied ? 'Aplicado' : 'Aplicar'
  const handleSubmit = () => {
    setIsApplied(!isApplied)
  }
  return (
    <>
      <article
        className='job-listing-card'
        data-modalidad={data?.modalidad}
        data-nivel={data?.nivel}
        data-technology={tags}
      >
        <div>
          <h3>{title}</h3>
          <small>
            {company} | {country} | {salary}
          </small>
          <p className='job-description'>{description}</p>
        </div>
        <button className={applyJobButtonClass} onClick={handleSubmit}>
          {applyJobButtonText}
        </button>
      </article>
    </>
  )
}

export default JobCard
