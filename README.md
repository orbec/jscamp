# JSCamp - Repositorio de Lecciones (DevJobs)

Este repositorio recopila el progreso y los ejercicios prácticos del bootcamp **JSCamp**, construyendo de forma incremental la plataforma de empleo **DevJobs** desde sus bases en HTML/CSS hasta una aplicación full-stack con React, Node.js, Express, TypeScript, Inteligencia Artificial, SQLite y CI/CD con GitHub Actions.

## Estructura del repositorio

| Carpeta / Ruta | Tema principal | Qué se construye o practica |
| --- | --- | --- |
| [`00-html-css`](./00-html-css/README.md) | HTML5 y CSS3 | Maquetación semántica y estilos de la página de inicio de DevJobs. |
| [`01-javascript`](./01-javascript/README.md) | JavaScript moderno | DOM, módulos ES, `fetch` a `data.json`, filtros y Web Component `<devjobs-avatar>`. |
| [`02-react`](./02-react/README.md) | React + Vite | Migración a componentes, estado, hooks personalizados (`useFilters`, `useRouter`), paginación y rutas. |
| [`03-router-and-zustand`](./03-router-and-zustand/README.md) | Routing avanzado y Zustand | `lazy`/`Suspense`, detalle de empleo (`/jobs/:id`), rutas protegidas y estado global con Zustand. |
| [`04-node`](./04-node/README.md) | Node.js nativo | Módulos ESM, `node:fs`, `node:os`, servidor HTTP nativo (`node:http`) con rutas y variables de entorno. |
| [`04-express`](./04-express/README.md) | Express 5 y API REST | API CRUD de empleos (`/api/jobs`) con arquitectura MVC, middleware CORS y colección Bruno. |
| [`06-typescript`](./06-typescript/README.md) | TypeScript | *(Trabajo en progreso)* Fundamentos de tipos, primitivos, arrays, objetos, tuplas, `unknown`/`never`/`void` y utility types. |
| [`07-inteligencia-artificial`](./07-inteligencia-artificial/README.md) | IA en Backend y Frontend | Monorepo con streaming de resúmenes de ofertas usando Vercel AI SDK (`ai`), rate limiting y React. |
| [`08-sql`](./08-sql/README.md) | SQL (SQLite) + TypeScript | Migración del backend y frontend a TypeScript y persistencia relacional con `better-sqlite3`. |
| [`09-ci-cd`](./09-ci-cd/README.md) | Integración y Despliegue Continuo | Proyecto de ejemplo para utilizar GitHub Actions con los workflows definidos en [`.github/workflows`](./.github/workflows). |

## Requisitos generales

- Navegador web moderno (para `00-html-css` y `01-javascript`).
- [Node.js](https://nodejs.org/) (recomendado v22+ para soporte nativo de `--watch`, `process.loadEnvFile()` y ejecución de `.ts` en backend).
- `npm` para instalar dependencias y ejecutar los workspaces en las carpetas con `package.json`.
