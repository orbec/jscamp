# 07 - Inteligencia Artificial

Monorepo full-stack (workspaces `backend` y `frontend`) que integra generación de resúmenes de ofertas de empleo con **Inteligencia Artificial en streaming**.

## Qué se está haciendo

- **Backend (`backend/`)**:
  - API Express con el router `/api/ai` (`src/routes/ai.js`).
  - Endpoint `GET /api/ai/summary/:id` que busca la oferta en `JobModel` y genera un resumen en español y en formato Markdown usando **Vercel AI SDK** (`ai` con `streamText`, `pipeTextStreamToResponse` y `toTextStream`), incluyendo además comentarios de referencia con el SDK oficial de `openai`.
  - Protección contra abuso mediante `express-rate-limit` (máximo 5 peticiones por minuto en rutas de IA).
- **Frontend (`frontend/`)**:
  - Aplicación React + Vite conectada al backend mediante `VITE_API_URL`.
  - Hook personalizado `src/hooks/useAISummary.jsx` que lee la respuesta en streaming chunk a chunk con `response.body.getReader()` y `TextDecoder` para mostrar el resumen en tiempo real.

## Scripts desde la raíz

```bash
npm install
npm run dev:backend   # Ejecuta el backend en modo watch
npm run dev:frontend  # Ejecuta el frontend con Vite
```
