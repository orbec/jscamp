export type Id = string
export type Titulo = string
export type Empresa = string
export type Ubicacion = string
export type Descripcion = string
export type Modalidad = string
export type Nivel = string
export type Technology = string[]
export type Responsibilities = string
export type Requirements = string
export type About = string

export type JobData = {
  modalidad: Modalidad
  nivel: Nivel
  technology: Technology
}

export type JobContent = {
  description: Descripcion
  responsibilities: Responsibilities
  requirements: Requirements
  about: About
}

export type Job = {
  id: Id
  titulo: Titulo
  empresa: Empresa
  ubicacion: Ubicacion
  descripcion: Descripcion
  data: JobData
  content: JobContent
}

export type GetAllRequest = {
  type?: Modalidad
  level?: Nivel
  technology?: string
  text?: string
  limit?: string
  offset?: string
}
export type GetAllResponse = {
  total: number
  limit: number
  offset: number
  results: number
  data: Job[]
}

export type GetByIdRequest = {
  id: Id
}

export type CreateRequest = {
  titulo: Titulo
  empresa: Empresa
  ubicacion: Ubicacion
  descripcion: Descripcion
  data: JobData
  content: JobContent
}

export type UpdateRequest = {
  titulo: Titulo
  empresa: Empresa
  ubicacion: Ubicacion
  descripcion: Descripcion
  data: JobData
  content: JobContent
}

export type CorsOptions = {
  acceptedOrigins?: string[] | readonly string[]
}

export type JobRow = {
  id: Id
  titulo: Titulo
  empresa: Empresa
  ubicacion: Ubicacion
  descripcion: Descripcion
  modalidad: Modalidad
  nivel: Nivel
  technologies: string
  description: Descripcion
  responsibilities: Responsibilities
  requirements: Requirements
  about: About
}
