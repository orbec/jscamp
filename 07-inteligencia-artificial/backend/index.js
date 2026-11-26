import express from 'express'
import jobs from './jobs.json' with {type:'json'}
import crypto from 'node:crypto'
import cors from 'cors'

const PORT = process.env.PORT ?? 1234

const app = express()
const ACCEPTED_ORIGINS = ['https://localhost:5173']

app.use(
  cors({
    origin: (origin, callback) => {
      if (ACCEPTED_ORIGINS.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Origin not allowed'))
    }
  })
)

app.use((req, res, next) => {
  console.log('--- new request received ---')
  console.log('Method: ', req.method)
  console.log('URL: ', req.url)

  next()
})

app.get('/', (request, response) => {
  response.send('Hello world!')
})

app.get('/health', (request, response) => {
  const healthInfo = {
    status: 'ok',
    uptime: Math.floor(process.uptime()), // Segundos redondeados
    timestamp: Date.now()
  }
  response.json(healthInfo)
})

app.get('/jobs', (request, response) => {
  const {
    type,
    level,
    technology,
    text,
    limit = '10',
    offset = '0'
  } = request.query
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

  const limitNumber = Number(limit)
  const offsetNumber = Number(offset)

  const paginatedJobs = filteredJobs.slice(
    offsetNumber,
    offsetNumber + limitNumber
  )

  return response.json(paginatedJobs)
})

app.get('/jobs/:id', (req, res) => {
  const { id } = req.params
  const job = jobs.find(job => job.id === id)
  if (job) {
    return res.json(job)
  }
  return res.status(404).json({ message: 'Empleo no encontrado' })
})

app.use(express.json())

app.post('/jobs', (req, res) => {
  const { titulo, empresa, ubicacion, descripcion, data, content } = req.body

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

  res.status(201).json(newJob)
})

app.put('/jobs/:id', (req, res) => {})

app.patch('/jobs/:id', (req, res) => {
  const { id } = req.params
  const { titulo } = req.body
  const jobIndex = jobs.findIndex(job => job.id === id)

  jobs[jobIndex] = {
    ...jobs[jobIndex],
    titulo
  }

  return res.json(jobs[jobIndex])
})

app.delete('/jobs/:id', (req, res) => {
  const { id } = req.params

  const job = jobs.find(job => job.id !== id)
  jobs.pop(job)
  return res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`Server started at http://locahost:${PORT}`)
})
