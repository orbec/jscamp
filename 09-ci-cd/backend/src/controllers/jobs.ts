import type { Request, Response } from 'express'
import { JobModel } from '../models/job.ts'
import type {
  GetAllRequest,
  GetByIdRequest,
  CreateRequest,
  GetAllResponse,
  UpdateRequest
} from '../types.ts'

export class JobController {
  static async getAll (req: Request, res: Response) {
    const request = req.query as GetAllRequest

    const limitStr = request.limit ?? '10'
    const offsetStr = request.offset ?? '0'

    const { jobs, total } = await JobModel.getAll(
      request.type,
      request.level,
      request.technology,
      request.text,
      limitStr,
      offsetStr
    )

    const response: GetAllResponse = {
      total: total,
      limit: Number(limitStr),
      offset: Number(offsetStr),
      results: jobs.length,
      data: jobs
    }

    return res.json(response)
  }

  static async getById (req: Request, res: Response) {
    const request = req.params as GetByIdRequest
    const job = await JobModel.getById(request.id)
    if (job) {
      return res.json(job)
    }
    return res.status(404).json({ message: 'Empleo no encontrado' })
  }

  static async create (req: Request, res: Response) {
    const request = req.body as CreateRequest
    res
      .status(201)
      .json(
        await JobModel.create(
          request.titulo,
          request.empresa,
          request.ubicacion,
          request.descripcion,
          request.data,
          request.content
        )
      )
  }

  static async replace (_req: Request, _res: Response) {}

  static async update (req: Request, res: Response) {
    const requestParam = req.params as GetByIdRequest
    const requestBody = req.body as UpdateRequest

    return res.json(await JobModel.update(requestParam.id, requestBody.titulo))
  }

  static async delete (req: Request, res: Response) {
    const request = req.params as GetByIdRequest
    await JobModel.delete(request.id)
    return res.status(204).send()
  }
}
