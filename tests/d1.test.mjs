import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { test } from 'node:test';
import { getPlatformProxy } from 'wrangler';
import { servicios } from '../src/data/servicios.ts';
import { guardarConsulta, leerConsulta, eliminarConsulta } from '../src/server/consultas.ts';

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
