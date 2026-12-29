import type { D1Database } from '@cloudflare/workers-types';
import { servicios } from '../data/servicios.ts';

type Resumen = { id: string; creada_en: string; nombre: string; servicio_id: string };
const formato = new Intl.DateTimeFormat('es-CL', {
  timeZone: 'America/Santiago', dateStyle: 'medium', timeStyle: 'short', hourCycle: 'h23',
});
export const fechaChile = (fecha: string) => formato.format(new Date(fecha));
export const servicio = (id: string) => id === 'general' ? 'Consulta general' :
  servicios.find(s => s.id === id)?.nombre ?? id;

function enlace(sentido: string, fila: Resumen) {
  return `/admin?${sentido}=${encodeURIComponent(`${fila.creada_en}_${fila.id}`)}`;
}

export async function listarConsultas(db: D1Database, params: URLSearchParams) {
  const volver = params.has('nuevas');
  const cursor = params.get(volver ? 'nuevas' : 'anteriores');
  const partes = cursor?.match(/^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z)_([a-f0-9-]{36})$/);
  if (cursor !== null && !partes) return null;

  const orden = volver ? 'ASC' : 'DESC';
  const filtro = partes ? `WHERE (creada_en, id) ${volver ? '>' : '<'} (?, ?)` : '';
  const query = db.prepare(`SELECT id, creada_en, nombre, servicio_id FROM consultas
    ${filtro} ORDER BY creada_en ${orden}, id ${orden} LIMIT 21`);
  const { results } = await (partes ? query.bind(partes[1], partes[2]) : query).all<Resumen>();
  const filas = results.slice(0, 20);
  if (volver) filas.reverse();
  const primera = filas[0], ultima = filas.at(-1);
  return {
    filas,
    nuevas: primera && (volver ? results.length > 20 : partes) ? enlace('nuevas', primera) : null,
    anteriores: ultima && (volver ? partes : results.length > 20) ? enlace('anteriores', ultima) : null,
  };
}
