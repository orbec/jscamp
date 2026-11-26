import { useParams, useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import useAuthStore from '../store/authState'
import styles from './JobDetail.module.css'
import snarkdown from 'snarkdown'

const JobSection = ({ title, content }) => {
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

function JobDetail () {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isLoggedIn } = useAuthStore()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState()

  useEffect(() => {
    if (!id) {
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(`https://jscamp-api.vercel.app/api/jobs/${id}`, {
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
        setJob(data)
      })
      .catch(error => {
        if (error.name === 'AbortError') return
        setError(error.message)
        setJob(null)
      })
      .finally(() => {
        setLoading(false)
      })

    return () => {
      controller.abort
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
      <title>{job.titulo}</title>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <a href='/search' className={styles.breadcrumbLink}>
            Empleos
          </a>
          <span className={styles.breadcrumbSeparator}>|</span>
          <span className={styles.breadcrumbTitle}>{job.titulo}</span>
        </nav>

        <header className={styles.header}>
          <h1 className={styles.title}>{job.titulo}</h1>
          <div className={styles.meta}>
            <p className={styles.company}>{job.empresa}</p>
            <p className={styles.location}>{job.ubicacion}</p>
          </div>
          <button className={styles.applyButton} disabled={!isLoggedIn}>
            {' '}
            {isLoggedIn
              ? 'Aplicar a esta oferta'
              : 'Inicia Sesion para aplicar'}
          </button>
        </header>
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
