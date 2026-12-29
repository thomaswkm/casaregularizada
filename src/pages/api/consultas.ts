import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { recibirConsulta } from '../../server/recepcion';

export const prerender = false;
export const ALL: APIRoute = ({ request }) => recibirConsulta(request, env);
