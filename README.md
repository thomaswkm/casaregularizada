# Casa Regularizada

Portada de arquitectura en Temuco. Astro prerenderiza `/` y Cloudflare Workers responde a `GET /api/estado` con la hora UTC de cada petición. D1 está preparado para pruebas. El formulario todavía funciona en el dispositivo del visitante.

## Desarrollo y pruebas

Usar Node.js 24 y npm en una terminal compatible con Bash.

```sh
npm ci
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

Crear nuevas migraciones numeradas en `migrations/` sin editar las ya aplicadas. Al cambiar identificadores del catálogo, actualizar la restricción de servicios con una migración que conserve los datos históricos. Producción se migra en la etapa 5. Ver [privacidad, borrado y recuperación](docs/DATOS.md).

## Edición

- Portada: `src/pages/index.astro`. Metadatos: `src/layouts/Base.astro`. Secciones y preguntas frecuentes: `src/components/`.
- Catálogo: `src/data/servicios.ts`. Mantener estables los identificadores al modificar nombres o precios. Las tarjetas y el selector se generan durante la compilación.
- Estilos: `public/assets/css/styles.css`. Todo `public/` es público; mantener documentos internos y secretos fuera de ese directorio.
- Marca recortada del archivo `public/assets/images/logo.jpeg`. Fuentes locales DM Sans y Lora con sus licencias en `public/assets/fonts/`.
- Fotografías ilustrativas de Unsplash: [casa](https://images.unsplash.com/photo-1600585154340-be6161a56a0c), [interior](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c), [fachada](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde) y [planos](https://images.unsplash.com/photo-1503387762-592deb58ef4e).
- Fotos de catálogo de Unsplash: [vivienda](https://images.unsplash.com/photo-1568605114967-8130f3a36994), [interior](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0), [ventanal](https://images.unsplash.com/photo-1600573472591-ee6b68d14c68), [cocina](https://images.unsplash.com/photo-1600585152220-90363fe7e115) y [escalera](https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea).
- Precios, condiciones y plazos ilustrativos tomados de [Mi Casa en Regla](https://www.micasaenregla.cl/). Validarlos antes de publicar.
- Alcance y decisiones: `docs/DIRECTRICES.md`.

En `public/assets/js/site.js`, dejar `whatsappNumber` vacío para probar la vista previa y copiar el mensaje localmente. Para activar `wa.me`, indicar el número internacional con código de país, solo dígitos. El usuario confirma el envío en WhatsApp.

El formulario funciona por separado: `email` activa la aplicación de correo y, si está vacío, se muestra una vista previa. «Guardar consulta» descarga un TXT local. No hay reservas automáticas. Confirmar servicios y cobertura antes del lanzamiento comercial.

## Despliegue en Cloudflare Workers

`wrangler.jsonc` separa local, pruebas y producción. Se usa el adaptador oficial 14.x por su compatibilidad con Wrangler. Cada comando selecciona el entorno durante la compilación y Wrangler usa la configuración generada por el adaptador. No subir un ZIP.

1. Simular con `npm run deploy:pruebas -- --dry-run`.
2. Autenticarse en la cuenta autorizada con `npx wrangler login` y comprobar `npx wrangler whoami`.
3. Ejecutar `npm run deploy:pruebas` (`casaregularizada-pruebas`). En la URL que devuelve Wrangler, comprobar `/` con JavaScript desactivado y solicitar `/api/estado` dos veces: `fecha` debe cambiar. Revisar también las interacciones con JavaScript activo.
4. Solo tras aprobar la publicación, `npm run deploy:produccion` (`casaregularizada`).

## Referencia previa a Astro

[Captura móvil](docs/capturas/antes-movil.jpg) y [escritorio](docs/capturas/antes-escritorio.jpg), tomadas en Chromium a 390 × 844 y 1440 × 900. La galería avanzaba a la segunda foto, las FAQ se desplegaban y el segundo plan preparaba una vista previa por 20 UF a 20 días. WhatsApp abría su vista previa y Escape cerraba el menú móvil. Se conserva el TXT como respaldo local mientras los canales estén pendientes.

Para recuperar la portada original sin alterar el árbol de trabajo:

```sh
git archive -o portada-anterior.zip 919e09a21687559b0ec1ce6bcf1024d0785e6bd4 index.html assets
```

Cuando se confirme el dominio completo y se cierre el contenido, añadir URL canónica, `og:url`, imagen social con URL absoluta, `robots.txt` y `sitemap.xml`. No se presupone una extensión para el dominio ni se publican datos de negocio inventados.
