import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { createTestHarness } from 'wrangler';
import { guardarConsulta } from '../src/server/consultas.ts';

test('panel con JWT firmado, D1 aislada, paginación y texto escapado', async t => {
  const dir = mkdtempSync('.wrangler-test-');
  const { privateKey, publicKey } = await generateKeyPair('RS256');
  const jwk = { ...await exportJWK(publicKey), kid: 'test', alg: 'RS256' };
  const issuer = 'https://prueba.cloudflareaccess.com';
  const host = 'pruebas.example.org';
  const email = 'admin@example.org';
  // Solo el Worker temporal recibe el servidor simulado de claves públicas.
  cpSync('dist/server', dir, { recursive: true, filter: file => !file.includes('.dev.vars') });
  cpSync('migrations', `${dir}/migrations`, { recursive: true });
  writeFileSync(`${dir}/test.mjs`, `
    globalThis.fetch = async url => {
      if (String(url) !== '${issuer}/cdn-cgi/access/certs') throw new Error('URL inesperada');
      return Response.json({ keys: [${JSON.stringify(jwk)}] });
    };
    export { default } from './entry.mjs';
  `);
  const configPath = `${dir}/wrangler.json`;
  writeFileSync(configPath, JSON.stringify({
    name: 'panel-test', main: 'test.mjs', compatibility_date: '2026-06-01',
    compatibility_flags: ['nodejs_compat'], no_bundle: true,
    rules: [{ type: 'ESModule', globs: ['**/*.mjs'] }],
    d1_databases: [{ binding: 'DB', database_name: 'panel-test', database_id: 'test' }],
    vars: { ADMIN_HOST: host, CONSULTAS_HOST: '', ACCESS_ISSUER: issuer, ACCESS_AUD: 'panel',
      ADMIN_EMAILS: `${email}, Segunda@example.org` },
  }));
  const server = createTestHarness({ workers: [{ configPath }] });
  t.after(async () => {
    await server.close();
    rmSync(dir, { recursive: true, force: true });
  });
  await server.listen();
  const worker = server.getWorker();
  const now = Math.floor(Date.now() / 1000);
  const firmar = (claims = {}, key = privateKey) => new SignJWT({
    iss: issuer, aud: ['panel'], exp: now + 600, iat: now, sub: 'usuario', type: 'app', email, ...claims,
  }).setProtectedHeader({ alg: 'RS256', kid: 'test' }).sign(key);
  const valido = await firmar();
  const pedir = (ruta, token = valido, dominio = host) => worker.fetch(`https://${dominio}${ruta}`, {
    headers: token ? { 'Cf-Access-Jwt-Assertion': token } : {},
  });
  const otro = await generateKeyPair('RS256');
  for (const token of [null, 'invalido', await firmar({}, otro.privateKey),
    await firmar({ email: 'otra@example.org' }), await firmar({ email: 'min@example.org' }),
    await firmar({ email: 'admin@example.org.example.com' }), await firmar({ iss: 'https://otro.example.org' }),
    await firmar({ aud: 'otra' }), await firmar({ exp: now - 1 }), await firmar({ nbf: now + 300 }),
    await firmar({ type: 'org' }), await firmar({ exp: undefined })]) {
    for (const ruta of ['/admin', `/admin/consultas/${crypto.randomUUID()}`]) {
      assert.equal((await pedir(ruta, token)).status, 403);
    }
  }
  assert.equal((await pedir('/admin', valido, 'alternativo.workers.dev')).status, 403);
  assert.equal((await pedir('/admin')).status, 503);
  await worker.applyD1Migrations('DB');
  assert.match(await (await pedir('/admin')).text(), /No hay consultas/);
  const { DB } = await worker.getEnv();
  const envio = await worker.fetch(`https://${host}/api/consultas`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
  });
  assert.equal(envio.status, 503);
  for (let i = 0; i < 21; i++) {
    await guardarConsulta(DB, {
      envio_id: crypto.randomUUID(), nombre: `Persona ${i}`,
      correo: 'persona@example.org', mensaje: '<b>Mensaje</b>',
    });
  }
  await DB.prepare("UPDATE consultas SET creada_en = '2026-01-01T02:00:00.000Z'").run();
  const primera = await pedir('/admin');
  assert.equal(primera.status, 200);
  assert.equal(primera.headers.get('cache-control'), 'private, no-store');
  assert.match(primera.headers.get('x-robots-tag'), /noindex/);
  const html = await primera.text();
  assert.doesNotMatch(html, /persona@example.org/);
  assert.match(html, /23:00/);
  assert.match(html, /\/cdn-cgi\/access\/logout/);
  const enlaces = pagina => pagina.match(/\/admin\/consultas\/[a-f0-9-]+/g);
  assert.equal(enlaces(html).length, 20);
  const segunda = await (await pedir(html.match(/href="(\/admin\?anteriores=[^"]+)"/)[1])).text();
  assert.equal(enlaces(segunda).length, 1);
  assert.ok(!enlaces(html).includes(enlaces(segunda)[0]));
  const vuelta = await (await pedir(segunda.match(/href="(\/admin\?nuevas=[^"]+)"/)[1])).text();
  assert.deepEqual(enlaces(vuelta), enlaces(html));
  const detalle = await (await pedir(enlaces(html)[0])).text();
  const segundaCuenta = await firmar({ sub: 'usuario2', email: 'segunda@example.org' });
  assert.equal((await pedir('/admin', segundaCuenta)).status, 200);
  assert.equal(await (await pedir(enlaces(html)[0], segundaCuenta)).text(), detalle);
  assert.match(detalle, /mailto:persona@example.org/);
  assert.match(detalle, /&lt;b&gt;Mensaje&lt;\/b&gt;/);
  assert.equal((await pedir(`/admin/consultas/${crypto.randomUUID()}`)).status, 404);
});
