# 08 - SQL (SQLite) y TypeScript

Evolución del monorepo de **DevJobs** (`backend` y `frontend`) migrando el proyecto a **TypeScript** y reemplazando el almacenamiento en JSON por una base de datos relacional **SQLite**.

## Qué se está haciendo

- **Base de datos relacional (`backend/src/db/`)**:
  - `database.ts`: conexión a `jobs.db` con `better-sqlite3`, habilitando `journal_mode = WAL` y `foreign_keys = ON`.
  - `seed.ts`: creación de tablas normalizadas (`jobs`, `job_data`, `job_technologies`, `job_content`) con claves foráneas `ON DELETE CASCADE` y migración transaccional desde `data/jobs.json`.
  - `namedQueries.ts`: consultas SQL parametrizadas para listar, filtrar, obtener por ID, crear, actualizar y eliminar empleos.
- **Backend en TypeScript (`backend/`)**:
  - Migración de rutas, controladores, modelos, middlewares y configuración a `.ts` con tipos compartidos en `src/types.ts`.
- **Frontend en TypeScript (`frontend/`)**:
  - Migración de componentes, hooks, stores y páginas a `.tsx` / `.ts` (`src/types.ts`, `src/mappers/JobMapper.ts`) e integración de `streamdown` para renderizar el streaming Markdown de la IA.

## Scripts desde la raíz

```bash
npm install
npm run dev:backend   # Inicia backend con node --watch app.ts
npm run dev:frontend  # Inicia frontend con Vite
```
