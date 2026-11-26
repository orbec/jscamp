import cors from 'cors'

const ACCEPTED_ORIGINS = ['http://localhost:*']

const corsMiddleware = ({ acceptedOrigins = ACCEPTED_ORIGINS } = {}) => {
  return cors({
    origin: (origin, callback) => {
      console.log(acceptedOrigins)
      if (acceptedOrigins.includes(origin) || !origin) {
        return callback(null, true)
      }
      return callback(new Error('Origin not allowed'))
    }
  })
}

//const corsMiddleware = cors()

export default corsMiddleware
