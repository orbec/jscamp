import express from 'express'
import corsMiddleware from './src/middlewares/cors.js'
import jobsRouter from './src/routes/jobs.js'
import { aiRouter } from './src/routes/ai.js'

import { CONFIG } from './config.js'
const PORT = CONFIG.PORT

const app = express()

app.set('trust proxy', 1)

const ACCEPTED_ORIGINS = CONFIG.ACCEPTED_ORIGINS

app.use(corsMiddleware({ acceptedOrigins: ACCEPTED_ORIGINS }))

app.use(express.json())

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

app.use('/api/jobs', jobsRouter)
app.use('/api/ai', aiRouter)

app.listen(PORT, () => {
  console.log(`Server started at http://locahost:${PORT}`)
})
