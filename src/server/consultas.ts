import type { D1Database } from '@cloudflare/workers-types';
import { servicios } from '../data/servicios.ts';

export type Consulta = {
  envio_id: string;
  nombre: string;
  correo: string;
  servicio_id?: string;
  mensaje?: string;
};

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const catalogo = new Set(['general', ...servicios.map(s => s.id)]);

export function validarConsulta(datos: Consulta) {
  const nombre = datos.nombre.trim();
  const correo = datos.correo.trim();
  const servicio = datos.servicio_id ?? 'general';
  const mensaje = datos.mensaje ?? '';
  if (!uuid.test(datos.envio_id) || !nombre || [...nombre].length > 100 ||
      /[\x00-\x1f]/.test(nombre + correo) || [...correo].length > 254 ||
      correo.split('@')[0].length > 64 ||
      !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(correo) ||
      !catalogo.has(servicio) || mensaje.includes('\0') || [...mensaje].length > 2000) {
    return null;
  }
  return { envio_id: datos.envio_id, nombre, correo, servicio_id: servicio, mensaje };
}

export async function guardarConsulta(db: D1Database, datos: Consulta) {
  const consulta = validarConsulta(datos);
  if (!consulta) throw new Error('Consulta inválida');
  const { nombre, correo, servicio_id: servicio, mensaje } = consulta;
  const resultado = await db.prepare(`
    INSERT INTO consultas (id, envio_id, nombre, correo, servicio_id, mensaje)
    VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(envio_id) DO NOTHING
  `).bind(crypto.randomUUID(), datos.envio_id, nombre, correo, servicio, mensaje).run();
  if (!resultado.success) throw new Error('Error de escritura');
  return { creada: resultado.meta.changes === 1 };
}

export function leerConsulta(db: D1Database, id: string) {
  return db.prepare('SELECT * FROM consultas WHERE id = ?').bind(id)
    .first<Required<Consulta> & { id: string; creada_en: string }>();
}

export async function eliminarConsulta(db: D1Database, id: string) {
  const resultado = await db.prepare('DELETE FROM consultas WHERE id = ?').bind(id).run();
  return resultado.meta.changes === 1;
}
