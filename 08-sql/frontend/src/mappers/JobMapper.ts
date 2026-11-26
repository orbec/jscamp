import type { JobAPI, Job } from '../types'

function jobMapper (JobAPI: JobAPI): Job {
  const JobData = {
    mode: JobAPI.data.modalidad,
    level: JobAPI.data.nivel,
    technology: JobAPI.data.technology
  }

  const newJob = {
    id: JobAPI.id,
    title: JobAPI.titulo,
    company: JobAPI.empresa,
    location: JobAPI.ubicacion,
    description: JobAPI.descripcion,
    data: JobData,
    content: JobAPI.content
  }

  return newJob
}

export default jobMapper
