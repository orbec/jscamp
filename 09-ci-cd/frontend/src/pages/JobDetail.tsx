import { useParams, useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import useAuthStore from '../store/authState'
import styles from './JobDetail.module.css'
import snarkdown from 'snarkdown'
import useAISummary from '../hooks/useAISummary'
import { Streamdown } from 'streamdown'
import type { JobId, Job } from '../types'
import jobMapper from '../mappers/JobMapper'

const JobSection = ({ title, content }: { title: string; content: string }) => {
  const html = snarkdown(content ?? '')
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={`${styles.sectionContent} prose`}>
        <div dangerouslySetInnerHTML={{ __html: html }}></div>
      </div>
    </section>
  )
}

function AIsummary ({
  jobId,
  isLoggedIn
}: {
  jobId: JobId
  isLoggedIn: boolean
}) {
  const { generateSummary, summary, loading, error } = useAISummary(jobId)

  if (summary) {
    return (
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Resumen generado con AI</h2>
        <div className={styles.sectionContent}>
          <Streamdown isAnimating={loading}>{summary}</Streamdown>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Error en resumen generado con AI
        </h2>
        <div className={styles.sectionContent}>
          <p>{error}</p>
        </div>
      </section>
    )
  }

  return (
    <button
      onClick={generateSummary}
      disabled={!isLoggedIn}
      className={styles.applyButton}
    >
      {loading ? 'Generando Resumen...' : 'Generar Resumen con AI'}
    </button>
  )
}

function JobDetail () {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isLoggedIn } = useAuthStore()

  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL

    if (!id) {
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(`${apiUrl}/jobs/${id}`, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Job not found')
        }
        console.log()
        return response.json()
      })
      .then(data => {
        setJob(jobMapper(data))
      })
      .catch((error: any) => {
        if (error.name === 'AbortError') return
        setError(error.message)
        setJob(null)
      })
      .finally(() => {
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [id])

  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Cargando oferta...</p>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className={styles.notFound}>
        <h1>Oferta no encontrada</h1>
        <p>Puede que esta oferta haya caducado o que la URL no sea correcta.</p>
        <button
          className={styles.backButton}
          onClick={() => navigate('/search')}
        >
          Volver a la lista de empleos
        </button>
      </div>
    )
  }

  return (
    <>
      <title>{job.title}</title>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <a href='/search' className={styles.breadcrumbLink}>
            Empleos
          </a>
          <span className={styles.breadcrumbSeparator}>|</span>
          <span className={styles.breadcrumbTitle}>{job.title}</span>
        </nav>
        <header className={styles.header}>
          <h1 className={styles.title}>{job.title}</h1>
          <div className={styles.meta}>
            <p className={styles.company}>{job.company}</p>
            <p className={styles.location}>{job.location}</p>
          </div>
          <button className={styles.applyButton} disabled={!isLoggedIn}>
            {' '}
            {isLoggedIn
              ? 'Aplicar a esta oferta'
              : 'Inicia Sesion para aplicar'}
          </button>
        </header>
        <AIsummary jobId={job.id} isLoggedIn={isLoggedIn} />
        <JobSection
          title='Descripcion del puesto'
          content={job.content.description}
        />
        <JobSection
          title='Responsabilidades'
          content={job.content.responsibilities}
        />
        <JobSection title='Requisitos' content={job.content.requirements} />
        <JobSection title='Acerca de la empresa' content={job.content.about} />
      </div>
    </>
  )
}

export default JobDetail
