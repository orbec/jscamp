import db from './database.js'

import fs from 'node:fs'
import type { Job } from '../types.js'

const seedDatabase = () => {
  // ==========================================
  // 1. CREACIÓN DE TABLAS
  // ==========================================
  db.exec(`
  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    titulo TEXT NOT NULL,
    empresa TEXT NOT NULL,
    ubicacion TEXT NOT NULL,
    descripcion TEXT
  );

  CREATE TABLE IF NOT EXISTS job_data (
    job_id TEXT PRIMARY KEY,
    modalidad TEXT,
    nivel TEXT,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS job_technologies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id TEXT,
    technology TEXT NOT NULL,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS job_content (
    job_id TEXT PRIMARY KEY,
    description TEXT,
    responsibilities TEXT,
    requirements TEXT,
    about TEXT,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
  );
`)

  // ==========================================
  // 2. SEEDING DE DATOS
  // ==========================================

  const rawData = fs.readFileSync('./data/jobs.json', 'utf-8')
  const jobsList: Job[] = JSON.parse(rawData)

  const insertJob = db.prepare(
    'INSERT INTO jobs (id, titulo, empresa, ubicacion, descripcion) VALUES (?, ?, ?, ?, ?)'
  )
  const insertData = db.prepare(
    'INSERT INTO job_data (job_id, modalidad, nivel) VALUES (?, ?, ?)'
  )
  const insertTech = db.prepare(
    'INSERT INTO job_technologies (job_id, technology) VALUES (?, ?)'
  )
  const insertContent = db.prepare(
    'INSERT INTO job_content (job_id, description, responsibilities, requirements, about) VALUES (?, ?, ?, ?, ?)'
  )

  const migration = db.transaction((jobs: Job[]) => {
    db.prepare('DELETE FROM jobs').run()

    for (const job of jobs) {
      insertJob.run(
        job.id,
        job.titulo,
        job.empresa,
        job.ubicacion,
        job.descripcion
      )
      insertData.run(job.id, job.data.modalidad, job.data.nivel)
      insertContent.run(
        job.id,
        job.content.description,
        job.content.responsibilities,
        job.content.requirements,
        job.content.about
      )

      for (const tech of job.data.technology) {
        insertTech.run(job.id, tech)
      }
    }
  })

  migration(jobsList)
  console.log(`🚀 Base de datos poblada con ${jobsList.length} ofertas.\n`)
}

seedDatabase()

console.log('📦 Base de datos inicializada con éxito.\n')
