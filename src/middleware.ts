import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';
import { autorizado } from './server/acceso';

export const onRequest = defineMiddleware(async (context, next) => {
  if (!/^\/admin(?:\/|$)/.test(context.routePattern) &&
      !/^\/admin(?:\/|$)/.test(context.url.pathname)) return next();

  const headers = {
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  };
  if (!['GET', 'HEAD'].includes(context.request.method) || !await autorizado(context.request, env)) {
    return new Response('Acceso denegado.', { status: 403, headers });
  }
  context.locals.adminDB = env.DB;
  const response = await next();
  for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
  return response;
});
