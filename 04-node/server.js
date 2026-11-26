import http from 'node:http'
import crypto from 'node:crypto'
import { json } from 'node:stream/consumers'

process.loadEnvFile()

const users = [
  {
    id: crypto.randomUUID(),
    name: 'Jairo'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu1'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu2'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu3'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu4'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu5'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu6'
  },
  {
    id: crypto.randomUUID(),
    name: 'Midu7'
  }
]

const jsonResponse = (status, data, res) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  return res.end(JSON.stringify(data))
}

const server = http.createServer(async (req, res) => {
  const { url, method } = req
  const [pathname, queryString] = url.split('?')
  console.log(url)
  const searchParams = new URLSearchParams(queryString)
  if (method === 'GET') {
    if (pathname === '/users') {
      const limit = Number(searchParams.get('limit')) || users.length
      const offset = Number(searchParams.get('offset')) || 0
      if (isNaN(limit) || isNaN(offset)) {
        return jsonResponse(400, { message: 'Please check params' }, res)
      }
      return jsonResponse(200, users.slice(offset, offset + limit), res)
    }

    if (pathname === '/health') {
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      const healthInfo = {
        status: 'ok',
        uptime: Math.floor(process.uptime()), // Segundos redondeados
        timestamp: Date.now()
      }
      return jsonResponse(200, healthInfo, res)
    }

    if (pathname === '/') {
      res.statusCode = 200
      return res.end('<h1>Bienvenido al Home</h1>')
    } else {
      res.statusCode = 404
      return res.end('<h1>404 Not Found</h1>')
    }
  }

  if (method === 'POST') {
    if (pathname === '/users') {
      try {
        const body = await json(req)
        const { name } = body
        if (!body || !name) {
          return jsonResponse(400, { message: 'Name is required' }, res)
        }
        const newUser = {
          id: crypto.randomUUID(),
          name
        }
        users.push(newUser)
        return jsonResponse(201, { message: 'Usuario creado' }, res)
      } catch (error) {
        return jsonResponse(400, { message: 'request Invalid' }, res)
      }
    }
  }
  /*


      try{
        const body = await json(req)
        const {name} = body
      } catch (error){
        res.statusCode = 400
        return res.end('Invalid JSON')
      }

      // Lógica para crear un usuario
      
    }
      */

  res.statusCode = 405
  return res.end('Method Not Allowed')
})

const DESIRED_PORT = process.env.PORT ?? 3000

server.listen(DESIRED_PORT, () => {
  console.log(`Servidor escuchado en el puerto http://locahost:${DESIRED_PORT}`)
})
