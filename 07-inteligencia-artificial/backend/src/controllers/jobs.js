import { JobModel } from '../models/job.js'

export class JobController {
  static async getAll (req, res) {
    const {
      type,
      level,
      technology,
      text,
      limit = '10',
      offset = '0'
    } = req.query
    const { jobs, total } = await JobModel.getAll(
      type,
      level,
      technology,
      text,
      limit,
      offset
    )

    return res.json({
      total: total,
      limit: Number(limit),
      offset: Number(offset),
      results: jobs.length,
      data: jobs
    })
  }

  static async getById (req, res) {
    const { id } = req.params
    const job = await JobModel.getById(id)
    if (job) {
      return res.json(job)
    }
    return res.status(404).json({ message: 'Empleo no encontrado' })
  }

  static async create (req, res) {
    const { titulo, empresa, ubicacion, descripcion, data, content } = req.body
    res
      .status(201)
      .json(
        await JobModel.create(
          titulo,
          empresa,
          ubicacion,
          descripcion,
          data,
          content
        )
      )
  }

  static async replace (req, res) {}

  static async update (req, res) {
    const { id } = req.params
    const { titulo } = req.body

    return res.json(await JobModel.update(id, titulo))
  }

  static async delete (req, res) {
    const { id } = req.params
    await JobModel.delete(id)
    return res.status(204).send()
  }
}
