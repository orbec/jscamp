import jobs from '../../data/jobs.json' with {type:'json'}
import crypto from 'node:crypto'

export class JobModel {
  static async getAll (
    type,
    level,
    technology,
    text,
    limit = '10',
    offset = '0'
  ) {
    let filteredJobs = jobs
    

    if (text) {
      filteredJobs = filteredJobs.filter(job =>
        job.descripcion
          .toLocaleLowerCase()
          .includes(
            text.toLocaleLowerCase() ||
              job.titulo.toLocaleLowerCase().includes(text.toLocaleLowerCase())
          )
      )
    }
    


    if (type) {
      filteredJobs = filteredJobs.filter(
        job => job.data.modalidad.toLowerCase() === type.toLowerCase()
      )
    }
    if (level) {
      filteredJobs = filteredJobs.filter(
        job => job.data.nivel.toLowerCase() === level.toLowerCase()
      )
    }

    if (technology) {
      filteredJobs = filteredJobs.filter(job =>
        job.data.technology.includes(technology.toLocaleLowerCase())
      )
    }
    const total = filteredJobs.length

    const limitNumber = Number(limit)
    const offsetNumber = Number(offset)

    const paginatedJobs = filteredJobs.slice(
      offsetNumber,
      offsetNumber + limitNumber
    )

    return {jobs: paginatedJobs, total}
  }

  static async getById (id) {
    return jobs.find(job => job.id === id)
  }

  static async create (titulo, empresa, ubicacion, descripcion, data, content) {
    const newJob = {
      id: crypto.randomUUID(),
      titulo,
      empresa,
      ubicacion,
      descripcion,
      data,
      content
    }
    jobs.push(newJob)
    return newJob
  }

  static async update (id, titulo) {
    const jobIndex = jobs.findIndex(job => job.id === id)

    jobs[jobIndex] = {
      ...jobs[jobIndex],
      titulo
    }

    return jobs[jobIndex]
  }

  static async delete (id) {
    const job = jobs.find(job => job.id !== id)
    jobs.pop(job)
  }
}
