# 04 - Express

Construcción de una API REST para **DevJobs** utilizando **Express 5** y una arquitectura por capas (MVC).

## Qué se está haciendo

- **Servidor y middlewares** (`app.js`):
  - Configuración de CORS personalizado (`src/middlewares/cors.js` con el paquete `cors`).
  - Parseo de JSON (`express.json()`) y middleware de logging de peticiones.
  - Endpoints base `GET /` y `GET /health`.
- **Arquitectura MVC para `/api/jobs`**:
  - `src/routes/jobs.js`: definición de rutas CRUD (`GET /`, `GET /:id`, `POST /`, `PUT /:id`, `PATCH /:id`, `DELETE /:id`).
  - `src/controllers/jobs.js`: manejo de peticiones y respuestas HTTP.
  - `src/models/job.js`: lógica de acceso y manipulación sobre `data/jobs.json`.
- **Pruebas de API**: colección de Bruno en `bruno/locahost express/` (`listJobs`, `getJob`, `createJob`, `patchJob`, `deleteJob`).

## Cómo ejecutar

```bash
npm install
node app.js
```
