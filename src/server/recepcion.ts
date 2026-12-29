import type { D1Database, RateLimit } from '@cloudflare/workers-types';
import { guardarConsulta, validarConsulta } from './consultas.ts';

export interface Entorno {
  DB: D1Database;
  LIMITE: RateLimit;
  CONSULTAS_HOST: string;
  TURNSTILE_SECRET?: string;
}

const maxBytes = 16 * 1024;

function respuesta(status: number) {
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (status === 405) headers.set('Allow', 'POST');
  if (status === 429) headers.set('Retry-After', '60');
  return Response.json({ ok: status === 200 }, { status, headers });
}

async function leerJSON(request: Request) {
  if (Number(request.headers.get('content-length')) > maxBytes) return respuesta(413);
  const reader = request.body?.getReader();
  if (!reader) return respuesta(400);
  const bytes = new Uint8Array(maxBytes);
  let offset = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.length > maxBytes) {
      void reader.cancel().catch(() => {});
      return respuesta(413);
    }
    bytes.set(value, offset);
    offset += value.length;
  }
  try {
    const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, offset)));
    if (!data || typeof data !== 'object' || Array.isArray(data)) return respuesta(400);
    const { nombre, correo, envio_id, mensaje, servicio_id, token } = data;
    if (typeof nombre !== 'string' || typeof correo !== 'string' || typeof envio_id !== 'string' ||
        (mensaje !== undefined && typeof mensaje !== 'string') ||
        (servicio_id !== undefined && typeof servicio_id !== 'string') ||
        typeof token !== 'string' || !token.trim() || token.length > 2048) return respuesta(400);
    const consulta = validarConsulta({ nombre, correo, envio_id, mensaje, servicio_id });
    return consulta ? { consulta, token } : respuesta(400);
  } catch {
    return respuesta(400);
  }
}

export async function recibirConsulta(request: Request, env: Entorno, verificar = fetch) {
  if (request.method !== 'POST') return respuesta(405);
  const url = new URL(request.url);
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return respuesta(403);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return respuesta(415);
  }
  const local = env.CONSULTAS_HOST === 'local' && ['127.0.0.1', 'localhost'].includes(url.hostname);
  if (!local && (!env.CONSULTAS_HOST || url.hostname !== env.CONSULTAS_HOST)) return respuesta(503);
  try {
    const key = request.headers.get('CF-Connecting-IP') || 'sin-ip';
    if (!(await env.LIMITE.limit({ key })).success) return respuesta(429);
    const datos = await leerJSON(request);
    if (datos instanceof Response) return datos;
    if (!env.TURNSTILE_SECRET) return respuesta(503);
    const resultado = await verificar('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: datos.token }),
      signal: AbortSignal.timeout(8000),
      redirect: 'manual',
    });
    if (!resultado.ok) return respuesta(503);
    const check: { success: boolean; hostname?: string; action?: string;
      metadata?: { result_with_testing_key?: boolean } } = await resultado.json();
    // Las claves ficticias devuelven example.com sin acción. Solo se admiten en loopback.
    const prueba = check.metadata?.result_with_testing_key === true;
    if (check.success !== true || (local
      ? !prueba || check.hostname !== 'example.com'
      : prueba || check.hostname !== env.CONSULTAS_HOST || check.action !== 'consulta')) {
      return respuesta(403);
    }
    await guardarConsulta(env.DB, datos.consulta);
    return respuesta(200);
  } catch {
    return respuesta(503);
  }
}
