import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = () =>
  Response.json({ estado: 'ok', fecha: new Date().toISOString() }, {
    headers: { 'Cache-Control': 'no-store' },
  });
