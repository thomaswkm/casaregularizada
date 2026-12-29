declare module 'cloudflare:workers' {
  export const env: import('./server/recepcion').Entorno & import('./server/acceso').Acceso & {
    TURNSTILE_SITE_KEY?: string;
    WHATSAPP_NUMBER?: string;
  };
}

declare namespace App {
  interface Locals {
    adminDB?: import('@cloudflare/workers-types').D1Database;
  }
}
