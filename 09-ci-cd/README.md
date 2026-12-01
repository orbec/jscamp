# 09 - CI/CD (Integración y Despliegue Continuo)

Proyecto de ejemplo para utilizar **GitHub Actions** en la lección de integración y despliegue continuo (CI/CD), incluso cuando los archivos de workflows están ubicados en la raíz del repositorio (`/.github/workflows`). Toma como aplicación base el monorepo de la lección anterior (`08-sql`).

## Qué se está haciendo

- **Aplicación base (`backend/` y `frontend/`)**: proyecto de ejemplo full-stack en TypeScript con Express, SQLite (`better-sqlite3`), IA en streaming y React + Vite sobre el cual practicar pipelines de CI/CD.
- **Workflows de GitHub Actions (en [`/.github/workflows`](../.github/workflows))**:
  - `01-hello.yml`: ejecución automática en `push` a `main` con múltiples jobs y uso de `actions/checkout`.
  - `02-manual.yml`: disparo manual (`workflow_dispatch`) con `inputs` tipados (`choice`, `environment`, `boolean`, `string`) y pasos condicionales (`dry_run`).
  - `03-schedule.yml`: ejecución programada mediante `cron` (`0 9 * * MON`).
  - `04-events.yml`: inspección de eventos, permisos de repositorio (`issues: write`) y automatización de comentarios en issues con `gh` CLI y tokens (`GITHUB_TOKEN` / secrets).

## Scripts desde la raíz

```bash
npm install
npm run dev:backend   # Backend (watch)
npm run dev:frontend  # Frontend (Vite)

# Lint (ESLint)
npm run lint:backend   # Solo backend
npm run lint:frontend  # Solo frontend
npm run lint           # Los dos en serie

# Tests
npm run test:backend   # Solo backend (node:test)
npm run test:frontend  # Solo frontend (vitest)
npm run test           # Los dos en serie
```

> Los comandos `lint` y `test` están pensados para usarse en CI/CD: si cualquiera de las partes falla, el script termina con código de error distinto de 0.
