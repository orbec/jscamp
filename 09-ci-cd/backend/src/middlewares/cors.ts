import cors from 'cors'
import type { CorsOptions } from '../types.ts'

const ACCEPTED_ORIGINS = ['http://localhost:*']

const corsMiddleware = ({
  acceptedOrigins = ACCEPTED_ORIGINS
}: CorsOptions = {}) => {
  return cors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void
    ) => {
      if (acceptedOrigins.includes(origin) || !origin) {
        return callback(null, true)
      }
      return callback(new Error('Origin not allowed'))
    }
  })
}

export default corsMiddleware
