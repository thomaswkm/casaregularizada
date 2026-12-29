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

test('catálogo, correo, descarga y WhatsApp', async ({ page }) => {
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
  await page.click('form .button');
  await expect(page.locator('dialog textarea')).toHaveValue(/Plan integral · 20 días\nValor referencial: 20 UF\n\nCasa en Temuco/);
  await page.keyboard.press('Escape');
  const descarga = page.waitForEvent('download');
  await page.click('#save');
  expect(await readFile(await (await descarga).path(), 'utf8')).toContain('Casa en Temuco');
  await page.click('.wa-float');
  await expect(page.locator('dialog .label')).toHaveText('WhatsApp');
});
