import crypto from 'node:crypto'
import {
  selectJobS,
  selectJobById,
  insertJob,
  deleteJob,
  updateJob
} from '../db/namedQueries.ts'
import type {
  Job,
  JobData,
  JobContent,
  Nivel,
  Modalidad,
  Id,
  Titulo,
  Empresa,
  Ubicacion,
  Descripcion
} from '../types.ts'

export class JobModel {
  static async getAll (
    type?: Modalidad,
    level?: Nivel,
    technology?: string,
    text?: string,
    limit: string = '10',
    offset: string = '0'
  ): Promise<{ jobs: Job[]; total: number }> {
    const { jobs: filteredJobs } = await selectJobS(
      type,
      level,
      technology,
      text,
      offset
    )
    const total = filteredJobs.length

    const limitNumber = Number(limit)
    const offsetNumber = Number(offset)

    const paginatedJobs = filteredJobs.slice(
      offsetNumber,
      offsetNumber + limitNumber
    )

    return { jobs: paginatedJobs, total }
  }

  static async getById (id: Id): Promise<Job | undefined> {
    return selectJobById(id)
  }

  static async create (
    titulo: Titulo,
    empresa: Empresa,
    ubicacion: Ubicacion,
    descripcion: Descripcion,
    data: JobData,
    content: JobContent
  ): Promise<Job> {
    const newJob = await insertJob(
      titulo,
      empresa,
      ubicacion,
      descripcion,
      data,
      content
    )
    return newJob
  }

  static async update (id: Id, titulo: Titulo): Promise<Job | undefined> {
    const updatedJob = updateJob(id, titulo)

    return updatedJob
  }

  static async delete (id: Id): Promise<void> {
    await deleteJob(id)
  }
}
