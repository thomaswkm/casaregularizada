# Casa Regularizada

Portada de arquitectura en Temuco. Astro prerenderiza `/` y Cloudflare Workers responde a `GET /api/estado` y `POST /api/consultas`. Se verificó la recepción de consultas ficticias con Turnstile y D1 en local y en `pruebas.casaregularizada.cl`.

## Desarrollo y pruebas

Usar Node.js 24 y npm en una terminal compatible con Bash.

```sh
npm ci
npm run db:local
npm run dev
```

- `npm run check`: diagnósticos de Astro y TypeScript.
- `npm run build`: genera `dist/client/index.html`, recursos públicos y el Worker en `dist/server/`.
- `npm run preview`: tras compilar, sirve la aplicación localmente con Wrangler.
- `npx playwright install chromium` (una vez) y `npm test`: comprueba tipos, compila y prueba con Chromium en móvil y escritorio contra Wrangler local (`127.0.0.1:8787`).

## Base de datos

- `npm run db:local`: aplica las migraciones pendientes a la base de desarrollo.
- `npm run test:db`: prueba D1 local con datos ficticios en un directorio temporal. También se ejecuta con `npm test`.
- `npm run db:pruebas`: aplica las migraciones pendientes a **D1 remoto de pruebas**. Requiere acceso autorizado. No ejecutarlo con credenciales de producción si existe una cuenta de pruebas separada.
- `npm run db:produccion`: aplica migraciones a **D1 remoto de producción**. Revisar la base y los cambios antes de ejecutar. `0001_consultas.sql` ya está aplicada.

Crear nuevas migraciones numeradas en `migrations/` sin editar las ya aplicadas. Al cambiar identificadores del catálogo, actualizar la restricción de servicios con una migración que conserve los datos históricos. Ver [privacidad, borrado y recuperación](docs/DATOS.md).

## Panel privado

`/admin` y `/admin/consultas/[id]` se renderizan en el Worker. Antes de habilitarlos, seguir [configuración de Cloudflare Access, pruebas y baja del administrador](docs/ADMIN.md). Sin los tres secretos de Access el panel devuelve `403`. La configuración local de Wrangler desactiva `workers.dev` y las vistas previas al aplicar los ajustes de despliegue. Subir una versión no aplica esos ajustes.

## Edición

- Portada: `src/pages/index.astro`. Metadatos: `src/layouts/Base.astro`. Secciones y preguntas frecuentes: `src/components/`.
- Catálogo: `src/data/servicios.ts`. Mantener estables los identificadores al modificar nombres o precios. Las tarjetas y el selector se generan durante la compilación.
- Estilos: `public/assets/css/styles.css`. Todo `public/` es público; mantener documentos internos y secretos fuera de ese directorio.
- Marca recortada del archivo `public/assets/images/logo.jpeg`. Fuentes locales DM Sans y Lora con sus licencias en `public/assets/fonts/`.
- Fotografías ilustrativas de Unsplash: [casa](https://images.unsplash.com/photo-1600585154340-be6161a56a0c), [interior](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c), [fachada](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde) y [planos](https://images.unsplash.com/photo-1503387762-592deb58ef4e).
- Fotos de catálogo de Unsplash: [vivienda](https://images.unsplash.com/photo-1568605114967-8130f3a36994), [interior](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0), [ventanal](https://images.unsplash.com/photo-1600573472591-ee6b68d14c68), [cocina](https://images.unsplash.com/photo-1600585152220-90363fe7e115) y [escalera](https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea).
- Precios, condiciones y plazos ilustrativos tomados de [Mi Casa en Regla](https://www.micasaenregla.cl/). Validarlos antes de publicar.
- Alcance y decisiones: `docs/DIRECTRICES.md`.

Para activar `wa.me`, definir `WHATSAPP_NUMBER` en las variables públicas del entorno en `wrangler.jsonc` y recompilar. Usar el número internacional con código de país, solo dígitos. Sin número, producción oculta los botones y los otros entornos permiten copiar un mensaje de prueba.

## Formulario y Turnstile

El formulario envía JSON al mismo dominio y solo confirma después de guardar en D1. «Guardar consulta» descarga el texto de la consulta en el dispositivo, sin nombre ni correo. No hay reservas ni correos automáticos. El identificador de reintento se conserva en memoria hasta modificar el envío, recibir confirmación o recargar la página.

- **Local:** en `.dev.vars` (ignorado por Git), definir `TURNSTILE_SECRET` con la [clave ficticia de éxito de Cloudflare](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). Usar `localhost` o `127.0.0.1`. Se necesita conexión para el widget y Siteverify. `npm test` simula esos servicios y no necesita el secreto.
- **Pruebas:** usar [pruebas.casaregularizada.cl](https://pruebas.casaregularizada.cl/#contacto). `npm run deploy:pruebas` incluye la clave pública del widget en la compilación. El host autorizado está en `env.pruebas.vars.CONSULTAS_HOST` en `wrangler.jsonc`. Al rotar el secreto, actualizarlo en Cloudflare o con `npx wrangler secret put TURNSTILE_SECRET --config wrangler.jsonc --env pruebas`. Verificar la acción `consulta` y un envío ficticio desde un navegador normal. Las URL alternativas de Workers no admiten envíos.
- **Producción:** `ADMIN_HOST=casaregularizada.cl` permite el panel protegido por Access. `CONSULTAS_HOST=casaregularizada.cl` permite recibir consultas en D1 de producción. El componente usa `TURNSTILE_SITE_KEY` del entorno de Wrangler al compilar. Para pausar la recepción conservando el panel, vaciar `CONSULTAS_HOST`, recompilar y desplegar. Comprobar que el formulario quede sin clave pública y que la API devuelva `503` ante un POST JSON.

El Worker acepta hasta 16 KiB por petición y limita a 10 intentos por minuto por IP y ubicación de Cloudflare. El límite es aproximado y puede afectar a visitantes que compartan IP. Los entornos tienen espacios de nombres independientes.

## Despliegue en Cloudflare Workers

**Un push a `master` puede publicar en producción automáticamente.** Cloudflare Workers Builds desplegó el commit `779b603` en `casaregularizada`. Revisar **Workers & Pages → casaregularizada → Settings → Build** y la comprobación de GitHub `Workers Builds: casaregularizada` antes de fusionar cambios. Un despliegue manual puede quedar reemplazado por la siguiente compilación de esa rama.

`wrangler.jsonc` separa local, pruebas y producción. Se usa el adaptador oficial 14.x por su compatibilidad con Wrangler. Cada comando selecciona el entorno durante la compilación y Wrangler usa la configuración generada por el adaptador. No subir un ZIP.

1. Simular con `npm run deploy:pruebas -- --dry-run`.
2. Autenticarse en la cuenta autorizada con `npx wrangler login` y comprobar `npx wrangler whoami`.
3. Ejecutar `npm run deploy:pruebas` (`casaregularizada-pruebas`). En la URL que devuelve Wrangler, comprobar `/` con JavaScript desactivado y solicitar `/api/estado` dos veces: `fecha` debe cambiar. Revisar también las interacciones con JavaScript activo.
4. `npm run preparar:produccion -- --dry-run` simula la carga. `npm run preparar:produccion` sube una versión de `casaregularizada` sin cambiar el tráfico del dominio. Las vistas previas pueden ser públicas mientras estén habilitadas en Cloudflare. No incluir datos privados en los recursos estáticos.
5. Antes de publicar, revisar los enlaces de la versión candidata con `npx wrangler versions view ID --config wrangler.jsonc --env produccion`. Deben figurar `DB` de producción, `ACCESS_ISSUER`, `ACCESS_AUD`, `ADMIN_EMAILS` y `TURNSTILE_SECRET`. Los secretos de una versión sin tráfico pueden faltar en compilaciones posteriores. Para incorporarlos sin activar la versión, usar `npm run preparar:produccion -- --secrets-file RUTA_JSON_PRIVADA` con un archivo temporal protegido fuera del repositorio. Evitar `wrangler secret put` durante la preparación: puede generar un despliegue activo.
6. Solo tras aprobar la publicación, desplegar la versión final verificada y comprobar las rutas del dominio, `workers.dev` y las vistas previas. `npm run deploy:produccion` recompila y publica directamente; no utilizarlo para preparar versiones ni para promover una versión ya revisada.

## Referencia previa a Astro

[Captura móvil](docs/capturas/antes-movil.jpg) y [escritorio](docs/capturas/antes-escritorio.jpg), tomadas en Chromium a 390 × 844 y 1440 × 900. La galería avanzaba a la segunda foto, las FAQ se desplegaban y el segundo plan preparaba una vista previa por 20 UF a 20 días. WhatsApp abría su vista previa y Escape cerraba el menú móvil. Se conserva el TXT como respaldo local mientras los canales estén pendientes.

Para recuperar la portada original sin alterar el árbol de trabajo:

```sh
git archive -o portada-anterior.zip 919e09a21687559b0ec1ce6bcf1024d0785e6bd4 index.html assets
```

Cuando se confirme el dominio completo y se cierre el contenido, añadir URL canónica, `og:url`, imagen social con URL absoluta, `robots.txt` y `sitemap.xml`. No se presupone una extensión para el dominio ni se publican datos de negocio inventados.
