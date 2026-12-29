# Desarrollo y pruebas

- Node 24 y npm. Para desarrollo: `npm ci` → `npm run db:local` → `npm run dev`. Para enviar el formulario localmente, usa la clave ficticia de éxito en `TURNSTILE_SECRET` en `.dev.vars` (ver README). Las pruebas simulan Turnstile.
- Instala Chromium una vez con `npx playwright install chromium`. `npm test` ejecuta, en orden, `npm run test:db`, `npm run check`, `npm run build`, las pruebas del panel y Playwright.
- Para probar solo el panel (`node --test tests/admin.test.mjs`) o un caso de Playwright (`npx playwright test --project=movil -g 'catálogo'`), ejecuta antes `npm run build`: ambos usan `dist/`. Playwright inicia Wrangler en `127.0.0.1:8787`; deja libre ese puerto. El otro proyecto es `escritorio`.
- `npm run test:db` usa D1 aislada y funciona sin compilar. Importa TypeScript directamente con Node (conserva las extensiones `.ts`) y lee `wrangler.jsonc` con `JSON.parse` (sin comentarios ni comas finales).

# Límites entre portada, Worker y D1

- `/` se prerenderiza. `Contacto.astro` resuelve Turnstile y WhatsApp al compilar; recompila al cambiar las variables de Wrangler. `Base.astro` carga `public/assets/js/site.js` directamente: revisa sus selectores y atributos `data-*` al cambiar el HTML.
- Mantén `prerender = false` en `/api/*` y `/admin/*`. `src/middleware.ts` verifica Access y entrega `locals.adminDB` al panel. Un `403` sin configurar Access es esperado (ver `docs/ADMIN.md`).
- `src/data/servicios.ts` alimenta la portada, la validación del Worker y el panel. Conserva los IDs al cambiar textos o precios. Cambiar el conjunto de IDs exige una nueva migración numerada para el `CHECK` de `servicio_id` que preserve las consultas históricas. `0001_consultas.sql` ya se aplicó.

# Cloudflare

- Publica preferentemente mediante Git. Cloudflare Workers Builds despliega automáticamente los pushes a `develop` en `pruebas.casaregularizada.cl` y los cambios que llegan a `master` en `casaregularizada.cl`. Valida primero en `develop` y fusiona en `master` solo con aprobación explícita del usuario.
- Evita los despliegues manuales con Wrangler (`wrangler deploy`, `npm run deploy:pruebas` y `npm run deploy:produccion`). Resérvalos para contingencias autorizadas. No repitas manualmente un despliegue iniciado por Git. Puedes seguir usando Wrangler para desarrollo local, pruebas y mantenimiento de D1.
- `db:pruebas` y `db:produccion` modifican D1 remota. Para desarrollo usa `npm run db:local`.
- `CLOUDFLARE_ENV` selecciona el entorno al compilar. `npm run preparar:produccion` sube una versión sin cambiar el tráfico; `npm run deploy:produccion` recompila y publica de inmediato. Revisa el procedimiento de verificación de secretos y bindings del README antes de publicar.
