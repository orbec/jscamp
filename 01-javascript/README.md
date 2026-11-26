# 01 - JavaScript

Evolución del proyecto **DevJobs** añadiendo interactividad en el navegador con JavaScript moderno y módulos ES (`type="module"`), además de la página de listado de empleos.

## Qué se está haciendo

- **Carga dinámica de datos**: lectura asíncrona de ofertas desde `data.json` usando `fetch` (`fetch-data.js`) y renderizado en el DOM.
- **Módulos ES y estado compartido**: organización en archivos independientes importados desde `main.js` con estado en `config.js`.
- **Filtros interactivos**: filtrado de tarjetas por modalidad mediante atributos `data-*` (`filters.js`).
- **Eventos de usuario**: lógica para el botón de aplicar a ofertas (`apply-button.js`).
- **Web Components**: componente personalizado `<devjobs-avatar>` con Shadow DOM (`devjobs-avatar-element.js`) que obtiene avatares desde `unavatar.io`.

## Archivos principales

- `index.html`: Página de inicio.
- `empleos.html`: Página de búsqueda y listado de empleos.
- `main.js`: Punto de entrada que importa los módulos de la aplicación.
- `fetch-data.js`, `filters.js`, `apply-button.js`, `config.js`: Módulos funcionales.
- `devjobs-avatar-element.js`: Custom Element `<devjobs-avatar>`.
- `data.json`: Datos locales de ofertas de empleo.
- `styles.css` y `background.webp`: Estilos e imagen de fondo.
