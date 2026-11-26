/// <reference types="vite/client" />

// Le enseña a TypeScript a reconocer y aceptar las importaciones de CSS
declare module '*.css' {}
declare module '*.module.css' {
  const classes: { [key: string]: string }
  export default classes
}
