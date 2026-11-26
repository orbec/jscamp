# 02 - React

Migración de **DevJobs** a una Single Page Application (SPA) con **React 19** y **Vite**, consumiendo datos reales desde API y gestionando navegación y filtros desde hooks personalizados.

## Qué se está haciendo

- **Componentización**: división de la UI en componentes reutilizables (`Header`, `Footer`, `JobSearch`, `Filter`, `JobList`, `JobCard`, `Pagination`).
- **Enrutamiento**: navegación entre páginas (`Home`, `Search`, `NotFound`) usando `react-router-dom` junto con componentes/hooks propios (`Link`, `Route`, `useRouter`).
- **Custom Hook `useFilters`**: petición de empleos a `https://jscamp-api.vercel.app/api/jobs` con filtros por texto, tecnología, nivel de experiencia y modalidad, paginación y sincronización con los query params de la URL.
- **Estilos modulares**: uso de CSS Modules (`JobCard.module.css`, `Pagination.module.css`) y estilos globales en `src/index.css`.

## Scripts disponibles

```bash
npm install
npm run dev      # Inicia el servidor de desarrollo con Vite
npm run build    # Genera la build de producción
npm run lint     # Ejecuta ESLint
npm run preview  # Previsualiza la build de producción
```
