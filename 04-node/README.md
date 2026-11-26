# 04 - Node.js

Introducción al desarrollo backend con **Node.js** utilizando módulos ES (`"type": "module"`) y sus módulos nativos sin frameworks externos.

## Qué se está haciendo

- **Módulos propios**: exportación e importación de funciones matemáticas (`index.js`, `math.js`).
- **Sistema de archivos y rutas**: lectura, transformación a mayúsculas, creación recursiva de directorios y escritura de archivos con `node:fs/promises` y `node:path` (`manage-files.js`).
- **Información del sistema**: consulta de SO, arquitectura, memoria y uptime con `node:os` y el paquete `ms` (`systeminfo.js`).
- **Servidor HTTP nativo** (`server.js`):
  - Carga de variables de entorno con `process.loadEnvFile()` (`.env`).
  - Endpoints `GET /`, `GET /health`, `GET /users` (con `limit` y `offset`) y `POST /users` leyendo el body JSON con `node:stream/consumers`.
- **Pruebas de API**: colección de peticiones para Bruno en `bruno/Locahost Node Server API/`.

## Cómo ejecutar

```bash
npm install
node index.js
node manage-files.js
node systeminfo.js
node server.js
```
