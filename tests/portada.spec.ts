import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('portada prerenderizada y respuesta dinámica', async ({ request }) => {
  const html = await readFile('dist/client/index.html', 'utf8');
  expect(await (await request.get('/')).text()).toBe(html);
  expect(html.match(/<summary>/g)).toHaveLength(10);
  expect(html.match(/<option /g)).toHaveLength(13);
  expect(html).toContain('Plan premium');
  const estado = await request.get('/api/estado');
  expect(estado.headers()['cache-control']).toContain('no-store');
  const primera = await estado.json();
  expect(primera.estado).toBe('ok');
  expect((await (await request.get('/api/estado')).json()).fecha).not.toBe(primera.fecha);
});

test('teclado, galería y preguntas', async ({ page }, info) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  if (info.project.name === 'movil') {
    const menu = page.locator('.toggle');
    await menu.press('Enter');
    await expect(page.locator('nav a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(page.locator('nav')).toBeHidden();
  }
  await page.getByLabel('Foto anterior').press('Enter');
  await expect(page.locator('.landscape')).toHaveAttribute('src', '/assets/images/wood.webp');
  await page.getByLabel('Foto siguiente').press('Enter');
  await expect(page.locator('.slider span')).toHaveText('01 / 03');
  for (const pregunta of await page.locator('summary').all()) {
    await pregunta.press('Enter');
  }
  await expect(page.locator('details[open] p')).toHaveCount(10);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test.beforeEach(async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/turnstile/**', route => route.fulfill({
    contentType: 'application/javascript',
    body: `window.turnstile = {
      render(id, options) { this.callback = options.callback; this.reset(); return 'widget'; },
      reset() { this.callback(crypto.randomUUID()); }
    }`,
  }));
});

test('catálogo, descarga y WhatsApp', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#proyectos h3')).toHaveText(['Plan express', 'Plan integral', 'Plan premium']);
  const links = page.locator('[data-servicio]');
  await expect(links).toHaveCount(12);
  for (const link of await links.all()) {
    const id = await link.getAttribute('data-servicio');
    await link.click();
    await expect(page.locator('select')).toHaveValue(id!);
    const precio = await page.locator('option:checked').getAttribute('data-price');
    await expect(page.locator('output')).toHaveText(`Valor referencial: ${precio}`);
  }
  await page.selectOption('select', 'plan-integral');
  await page.fill('form textarea', 'Casa en Temuco');
  const descarga = page.waitForEvent('download');
  await page.click('#save');
  expect(await readFile(await (await descarga).path(), 'utf8')).toContain('Plan integral · 20 días\nValor referencial: 20 UF\n\nCasa en Temuco');
  await page.click('.wa-float');
  await expect(page.locator('dialog .label')).toHaveText('WhatsApp');
});

test('la API solo permite POST con JSON válido', async ({ request }) => {
  const url = '/api/consultas';
  const lectura = await request.get(url);
  expect(lectura.status()).toBe(405);
  expect(lectura.headers().allow).toBe('POST');
  expect((await request.post(url, { data: 'texto' })).status()).toBe(415);
  expect((await request.post(url, { data: {} })).status()).toBe(400);
  expect((await request.post(url, { data: { mensaje: 'a'.repeat(17000) } })).status()).toBe(413);
});

test('el panel sin Access no expone datos ni permite caché', async ({ request }) => {
  for (const ruta of ['/admin', '/admin/', `/admin/consultas/${crypto.randomUUID()}`]) {
    const res = await request.get(ruta, { headers: { 'Cf-Access-Jwt-Assertion': 'invalido' } });
    expect(res.status()).toBe(403);
    expect(res.headers()['cache-control']).toBe('private, no-store');
    expect(res.headers()['x-robots-tag']).toContain('noindex');
    expect(await res.text()).toBe('Acceso denegado.');
  }
});

test('conserva el mensaje, renueva el token y evita envíos dobles', async ({ page }) => {
  const enviados: Record<string, string>[] = [];
  await page.route('**/api/consultas', async route => {
    enviados.push(route.request().postDataJSON());
    if (enviados.length === 1) return route.abort();
    if (enviados.length === 2) return route.fulfill({ status: 503 });
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/#contacto');
  const enviar = page.getByRole('button', { name: 'Enviar consulta' });
  const mensaje = page.locator('form textarea');
  const estado = page.locator('#resultado');
  await enviar.click();
  await expect(page.getByLabel('Nombre')).toBeFocused();
  await page.getByLabel('Nombre').fill('Prueba');
  await page.getByLabel('Correo electrónico').fill('prueba@example.org');
  await mensaje.fill('Casa en Temuco');
  await page.selectOption('select', 'plan-integral');
  await page.locator('form').evaluate(form => {
    if (!(form instanceof HTMLFormElement)) throw new Error();
    form.requestSubmit();
    form.requestSubmit();
  });
  await expect(estado).toContainText('No pudimos confirmar');
  expect(enviados).toHaveLength(1);
  await enviar.click();
  await expect(enviar).toBeEnabled();
  await expect(mensaje).toHaveValue('Casa en Temuco');
  expect(enviados[1].envio_id).toBe(enviados[0].envio_id);
  expect(enviados[1].token).not.toBe(enviados[0].token);
  await mensaje.fill('Casa en otra comuna');
  await enviar.click();
  await expect(estado).toContainText('se guardó');
  expect(enviados[2].envio_id).not.toBe(enviados[1].envio_id);
  await expect(mensaje).toHaveValue('');
  await expect(page.locator('select')).toHaveValue('general');
  await expect(page.locator('output')).toBeEmpty();
});
