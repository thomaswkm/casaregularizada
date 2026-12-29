declare module 'cloudflare:workers' {
  export const env: import('./server/recepcion').Entorno & import('./server/acceso').Acceso;
}

declare namespace App {
  interface Locals {
    adminDB?: import('@cloudflare/workers-types').D1Database;
  }
}
