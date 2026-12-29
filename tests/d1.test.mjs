import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { test } from 'node:test';
import { getPlatformProxy } from 'wrangler';
import { servicios } from '../src/data/servicios.ts';
import { guardarConsulta, leerConsulta, eliminarConsulta } from '../src/server/consultas.ts';
import { recibirConsulta } from '../src/server/recepcion.ts';

test('recepción: validación, Siteverify, límite, fallo de D1 y reintento', async t => {
  const proxy = await getPlatformProxy({ configPath: 'wrangler.jsonc', persist: false });
  t.after(() => proxy.dispose());
  const db = proxy.env.DB;
  const host = 'pruebas.example.org';
  const env = {
    DB: db, CONSULTAS_HOST: host, TURNSTILE_SECRET: 'ficticia',
    LIMITE: { limit: async () => ({ success: true }) },
  };
  const datos = {
    nombre: 'Prueba', correo: 'prueba@example.org', envio_id: crypto.randomUUID(),
    token: 'primero', servicio_id: 'plan-integral', mensaje: '<b>texto</b>', precio: 1,
  };
  const tokens = [];
  function enviar(cambios = {}, resultado = {}, entorno = env) {
    const request = new Request(`https://${host}/api/consultas`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...datos, ...cambios }),
    });
    return recibirConsulta(request, entorno, async (_, options) => {
      tokens.push(options.body.get('response'));
      return Response.json({ success: true, hostname: host, action: 'consulta', ...resultado });
    });
  }
  for (const caso of [{ correo: 'sin-arroba' }, { servicio_id: 'otro' }, { nombre: [] },
    { mensaje: null }, { token: '' }, { mensaje: 'x'.repeat(2001) }]) {
    assert.equal((await enviar(caso)).status, 400);
  }
  assert.equal((await enviar({}, {}, { ...env, TURNSTILE_SECRET: '' })).status, 503);
  const limitado = { ...env, LIMITE: { limit: async () => ({ success: false }) } };
  assert.equal((await enviar({}, {}, limitado)).status, 429);
  assert.deepEqual(tokens, []);
  // Sin migración, la escritura falla y no debe confirmarse.
  assert.equal((await enviar()).status, 503);
  await db.prepare(readFileSync('migrations/0001_consultas.sql', 'utf8').split(';')[0]).run();
  for (const caso of [{ success: false }, { action: 'otra' }, { hostname: 'otro.example.org' },
    { metadata: { result_with_testing_key: true } }]) {
    assert.equal((await enviar({}, caso)).status, 403);
  }
  assert.equal(await db.prepare('SELECT count(*) FROM consultas').first('count(*)'), 0);
  for (const token of ['segundo', 'tercero']) {
    const response = await enviar({ token });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  }
  assert.deepEqual(tokens.slice(-2), ['segundo', 'tercero']);
  const { results } = await db.prepare('SELECT * FROM consultas').all();
  assert.equal(results.length, 1);
  assert.equal(results[0].mensaje, datos.mensaje);
  assert.equal(results[0].servicio_id, datos.servicio_id);
  assert.ok(!('precio' in results[0]) && !('token' in results[0]));
});

test('cada entorno tiene una sola DB y pruebas no tiene acceso a producción', () => {
  const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  const ids = [config, config.env.pruebas, config.env.produccion].map(entorno => {
    assert.equal(entorno.d1_databases.length, 1);
    const [db] = entorno.d1_databases;
    assert.equal(db.binding, 'DB');
    assert.ok(!db.remote);
    return db.database_id;
  });
  assert.deepEqual(ids, ['local-only', 'bb887cac-a63c-451f-b6c1-bd2a212f8535', '37c34914-c5a1-4a09-97a6-5526c38152b5']);
});

test('producción y pruebas separan Workers, límites y widgets de Turnstile', () => {
  const { env } = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.notEqual(env.produccion.name, env.pruebas.name);
  assert.notEqual(env.produccion.ratelimits[0].namespace_id, env.pruebas.ratelimits[0].namespace_id);
  const claves = [env.pruebas.vars.TURNSTILE_SITE_KEY, env.produccion.vars.TURNSTILE_SITE_KEY];
  assert.equal(env.produccion.vars.CONSULTAS_HOST, 'casaregularizada.cl');
  assert.equal(env.produccion.vars.ADMIN_HOST, 'casaregularizada.cl');
  assert.ok(claves.every(Boolean));
  assert.notEqual(claves[0], claves[1]);
  assert.match(scripts['preparar:produccion'], /wrangler versions upload$/);
  assert.equal(env.produccion.workers_dev, false);
  assert.equal(env.produccion.preview_urls, false);
});

test('migración desde cero, integridad, reintentos y recuperación local', async t => {
  const dir = mkdtempSync('.wrangler-test-');
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync('wrangler.jsonc', `${dir}/wrangler.jsonc`);
  cpSync('migrations', `${dir}/migrations`, { recursive: true });
  const ruta = `${dir}/.wrangler/state`;
  const copia = 'copia.sql';
  const ejecutar = (path, ...args) => execFileSync('wrangler', [
    'd1', ...args, '--local', '--config', 'wrangler.jsonc', '--env', '',
    ...(path === ruta ? [] : ['--persist-to', path]),
  ], { cwd: dir, env: { ...process.env, WRANGLER_HIDE_BANNER: 'true' } });
  async function conBase(path, prueba) {
    const proxy = await getPlatformProxy({ configPath: 'wrangler.jsonc', persist: { path: `${path}/v3` } });
    try { await prueba(proxy.env.DB); } finally { await proxy.dispose(); }
  }

  ejecutar(ruta, 'migrations', 'apply', 'DB');
  const datos = { envio_id: crypto.randomUUID(), nombre: '  Prueba  ', correo: 'prueba@example.org' };
  let id;
  await conBase(ruta, async db => {
    assert.deepEqual(await guardarConsulta(db, datos), { creada: true });
    assert.deepEqual(await guardarConsulta(db, { ...datos, nombre: 'Cambio' }), { creada: false });
    assert.equal(await db.prepare('SELECT count(*) FROM consultas').first('count(*)'), 1);
    id = await db.prepare('SELECT id FROM consultas').first('id');
    const registro = await leerConsulta(db, id);
    assert.equal(registro.nombre, 'Prueba');
    assert.equal(registro.servicio_id, 'general');
    assert.equal(registro.mensaje, '');
    assert.equal(new Date(registro.creada_en).toISOString(), registro.creada_en);
    assert.equal(await leerConsulta(db, "' OR 1=1 --"), null);
    for (const { id: servicio_id } of servicios) {
      await guardarConsulta(db, { ...datos, envio_id: crypto.randomUUID(), servicio_id });
    }
    for (const [campo, valor] of Object.entries({
      nombre: ' ', correo: 'sin-arroba', servicio_id: 'inexistente', mensaje: 'a'.repeat(2001), envio_id: 'x',
    })) {
      await assert.rejects(guardarConsulta(db, { ...datos, [campo]: valor }), /inválida/);
      await assert.rejects(db.prepare(`UPDATE consultas SET ${campo} = ? WHERE id = ?`).bind(valor, id).run(), /CHECK/);
    }
  });
  ejecutar(ruta, 'export', 'DB', '--output', copia);
  async function borrar(db) {
    assert.ok(await leerConsulta(db, id));
    assert.equal(await eliminarConsulta(db, id), true);
    assert.equal(await leerConsulta(db, id), null);
  }
  await conBase(ruta, borrar);
  ejecutar('restaurada', 'execute', 'DB', '--file', copia);
  await conBase(`${dir}/restaurada`, borrar);
});
