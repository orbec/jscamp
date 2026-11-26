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
  Descripcion,
  JobRow
} from '../types.ts'

import db from '../db/database.ts'

async function selectJobS (
  type?: Modalidad,
  level?: Nivel,
  technology?: string,
  text?: string,
  offset: string = '0'
): Promise<{ jobs: Job[] }> {
  let query =
    'SELECT j.*, jd.modalidad, jd.nivel, GROUP_CONCAT(jt.technology) AS technologies, jc.description, jc.responsibilities, jc.requirements, jc.about FROM jobs j LEFT JOIN job_data jd ON j.id = jd.job_id LEFT JOIN job_technologies jt ON j.id = jt.job_id LEFT JOIN job_content jc ON j.id = jc.job_id'
  const conditions: string[] = []
  const params: unknown[] = []

  if (type) {
    conditions.push('jd.modalidad = ?')
    params.push(type)
  }

  if (level) {
    conditions.push('jd.nivel = ?')
    params.push(level)
  }

  if (technology) {
    conditions.push('jt.technology = ?')
    params.push(technology)
  }

  if (text) {
    conditions.push('(j.descripcion LIKE ? OR j.titulo LIKE ?)')
    params.push(`%${text}%`, `%${text}%`)
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ')
  }

  query += ' GROUP BY j.id'

  const rows = db.prepare(query).all(...params) as JobRow[]

  const jobs = rows.map(row => {
    const technologies = row.technologies ? row.technologies.split(',') : []
    const job = {
      id: row.id,
      titulo: row.titulo,
      empresa: row.empresa,
      ubicacion: row.ubicacion,
      descripcion: row.descripcion,
      data: {
        modalidad: row.modalidad,
        nivel: row.nivel,
        technology: technologies
      },
      content: {
        description: row.description,
        responsibilities: row.responsibilities,
        requirements: row.requirements,
        about: row.about
      }
    }
    return job
  })

  return { jobs }
}

async function selectJobById (id: Id): Promise<Job | undefined> {
  const query =
    'SELECT j.*, jd.modalidad, jd.nivel, GROUP_CONCAT(jt.technology) AS technologies, jc.description, jc.responsibilities, jc.requirements, jc.about FROM jobs j LEFT JOIN job_data jd ON j.id = jd.job_id LEFT JOIN job_technologies jt ON j.id = jt.job_id LEFT JOIN job_content jc ON j.id = jc.job_id WHERE j.id = ? GROUP BY j.id'

  const row = db.prepare(query).get(id) as JobRow | undefined

  const technologies = row?.technologies ? row.technologies.split(',') : []

  if (row) {
    const job = {
      id: row.id,
      titulo: row.titulo,
      empresa: row.empresa,
      ubicacion: row.ubicacion,
      descripcion: row.descripcion,
      data: {
        modalidad: row.modalidad,
        nivel: row.nivel,
        technology: technologies
      },
      content: {
        description: row.description,
        responsibilities: row.responsibilities,
        requirements: row.requirements,
        about: row.about
      }
    }
    return job
  }

  return row
}

async function insertJob (
  titulo: Titulo,
  empresa: Empresa,
  ubicacion: Ubicacion,
  descripcion: Descripcion,
  data: JobData,
  content: JobContent
): Promise<Job> {
  const newJob = {
    id: crypto.randomUUID() as Id,
    titulo,
    empresa,
    ubicacion,
    descripcion,
    data,
    content
  }

  const insertJobStmt = db.prepare(
    'INSERT INTO jobs (id, titulo, empresa, ubicacion, descripcion) VALUES (?, ?, ?, ?, ?)'
  )
  insertJobStmt.run(
    newJob.id,
    newJob.titulo,
    newJob.empresa,
    newJob.ubicacion,
    newJob.descripcion
  )

  const insertDataStmt = db.prepare(
    'INSERT INTO job_data (job_id, modalidad, nivel) VALUES (?, ?, ?)'
  )
  insertDataStmt.run(newJob.id, newJob.data.modalidad, newJob.data.nivel)

  const insertContentStmt = db.prepare(
    'INSERT INTO job_content (job_id, description, responsibilities, requirements, about) VALUES (?, ?, ?, ?, ?)'
  )
  insertContentStmt.run(
    newJob.id,
    newJob.content.description,
    newJob.content.responsibilities,
    newJob.content.requirements,
    newJob.content.about
  )

  const insertTechStmt = db.prepare(
    'INSERT INTO job_technologies (job_id, technology) VALUES (?, ?)'
  )
  for (const tech of newJob.data.technology) {
    insertTechStmt.run(newJob.id, tech)
  }

  return newJob
}

async function updateJob (id: Id, titulo: Titulo): Promise<Job | undefined> {
  const updateStmt = db.prepare('UPDATE jobs SET titulo = ? WHERE id = ?')
  const result = updateStmt.run(titulo, id)

  if (result.changes === 0) {
    return undefined
  }

  const updatedJob = await selectJobById(id)
  return updatedJob
}

async function deleteJob (id: Id): Promise<void> {
  const deleteStmt = db.prepare('DELETE FROM jobs WHERE id = ?')
  deleteStmt.run(id)
}

export { selectJobS, selectJobById, insertJob, updateJob, deleteJob }
