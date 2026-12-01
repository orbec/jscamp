import { describe, expect, it } from 'vitest'
import jobMapper from './JobMapper'
import type { Job, JobAPI } from '../types'

const jobAPI: JobAPI = {
  id: 'job-1',
  titulo: 'Frontend Developer',
  empresa: 'Acme',
  ubicacion: 'Remoto',
  descripcion: 'Desarrollo de interfaces',
  data: {
    modalidad: 'remoto',
    nivel: 'senior',
    technology: ['react', 'typescript']
  },
  content: {
    description: 'Descripción',
    responsibilities: 'Responsabilidades',
    requirements: 'Requisitos',
    about: 'Sobre nosotros'
  }
}

describe('jobMapper', () => {
  it('convierte una oferta de la API al modelo del frontend', () => {
    const job: Job = jobMapper(jobAPI)

    expect(job).toEqual({
      id: 'job-1',
      title: 'Frontend Developer',
      company: 'Acme',
      location: 'Remoto',
      description: 'Desarrollo de interfaces',
      data: {
        mode: 'remoto',
        level: 'senior',
        technology: ['react', 'typescript']
      },
      content: {
        description: 'Descripción',
        responsibilities: 'Responsabilidades',
        requirements: 'Requisitos',
        about: 'Sobre nosotros'
      }
    })
  })

  it('no muta el objeto original', () => {
    const snapshot = structuredClone(jobAPI)
    jobMapper(jobAPI)
    expect(jobAPI).toEqual(snapshot)
  })
})
