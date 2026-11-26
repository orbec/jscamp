import { Router } from 'express'
import type { Request, Response } from 'express'
import type { Id } from '../types.ts'
/* Use OpenAI API
import OpenAI from 'openai'
import { CONFIG } from '../../config.js'
*/
import { streamText, pipeTextStreamToResponse, toTextStream } from 'ai'
import { JobModel } from '../models/job.ts'

import rateLimit from 'express-rate-limit'

const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Too many requests, please try again later.' },
  legacyHeaders: false,
  standardHeaders: 'draft-8'
})

export const aiRouter = Router()

aiRouter.use(aiRateLimiter)
/*use OpeanAI API
const openaiClient = new OpenAI({
  apiKey: CONFIG.OPENAI_API_KEY
})
*/

aiRouter.get('/summary/:id', async (req: Request, res: Response) => {
  const { id } = req.params as { id: Id }
  const job = await JobModel.getById(id)

  if (!job) {
    return res.status(404).json({ error: 'Job not found' })
  }

  const prompt = `You are a job ffoering assistant who helps the users to understand the job offerings. You cannot respond to anything that i not the jobs offerings we provide in our site.
  Summarize in 4/6 sentnces the following job offering:
  Include: role, compnay, location, and key requisites
  Use a clear tone nd straightforward in Spanish
  titulo: ${job.titulo}
  Empresa: ${job.empresa}
  Ubicación: ${job.ubicacion}
  Descripción: ${job.descripcion}
  always respond in spanush and in markdown format, do not include any other text or information.`

  try {
    /* Use OpenAI API
    res.setHeader('Content-Type', 'text/plain, charset=utf-8')
    res.setHeader('Transfer-Encoding', 'chunked')
    
    const stream = await openaiClient.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: prompt
        }
      ],
      model: CONFIG.MODEL_AI,
      stream: true
    })
    

    for await (const part of stream) {
      const content = part.choices[0].delta.content
      if (content) {
        res.write(content)
      }
    }
    */

    const result = streamText({
      prompt,
      model: 'openai/gpt-5.4-nano'
    })

    return pipeTextStreamToResponse({
      response: res,
      stream: toTextStream({ stream: result.stream })
    })
  } catch (error: any) {
    console.log(error)

    return res.status(500).json({ error: 'Error generating summary' })
  }
})
