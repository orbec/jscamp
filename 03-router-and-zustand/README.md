# 03 - React Router y Zustand

Ampliación de la aplicación React de **DevJobs** incorporando carga diferida de rutas, vistas dinámicas de detalle, rutas protegidas y gestión de estado global con **Zustand**.

## Qué se está haciendo

- **Code Splitting y Lazy Loading**: carga bajo demanda de las páginas (`Home`, `Search`, `JobDetail`, `Profile`, `NotFound`) con `React.lazy` y `<Suspense>`.
- **Rutas dinámicas y protegidas**:
  - `/jobs/:id` (`JobDetail.jsx`) para ver el detalle completo de una oferta (renderizando Markdown con `snarkdown`).
  - `/profile` (`Profile.jsx`) protegida mediante `<ProtectedRoute>`.
- **Estado global con Zustand** (`src/store/`):
  - `favStore.js` (`useFavStore`): gestión de empleos favoritos (`addFavorite`, `removeFavorite`, `toggleFavorite`, `favoritesCount`).
  - `authState.js` (`useAuthStore`): estado básico de autenticación (`isLoggedIn`, `logIn`, `logOut`).

## Scripts disponibles

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```
