# Directrices del proyecto

## Objetivo

Implementar una landing page de una sola página para presentar los servicios de un estudio de arquitectura, mostrar proyectos seleccionados y facilitar el contacto de potenciales clientes.

## Tecnología y publicación

- Astro con TypeScript, HTML semántico y CSS estándar. Mantener el JavaScript de navegador limitado a las interacciones.
- Prerenderizar la portada y ejecutar rutas dinámicas en Cloudflare Workers mediante el adaptador oficial y Wrangler. Separar pruebas y producción.
- Mantener recursos públicos en `public/assets/` y excluir archivos privados del contenido estático.

## Estructura

- `src/pages/`: portada y rutas dinámicas.
- `src/layouts/` y `src/components/`: plantilla y secciones.
- `src/data/servicios.ts`: catálogo compartido por tarjetas y selector.
- `tests/`: pruebas de navegador con Playwright.
- `docs/`: plan de migración, directrices y capturas de referencia.

## Contenido y experiencia

- Organizar la página con encabezado y navegación, presentación principal, servicios, proyectos, contacto y pie de página.
- Enfocar los textos en las necesidades del cliente: tipo de proyecto, alcance del servicio, ubicación y forma de iniciar una consulta.
- Usar una llamada a la acción clara y enlaces de contacto funcionales.
- Diseñar primero para móvil; asegurar legibilidad, navegación por teclado y contraste suficiente.
- Usar imágenes propias o autorizadas, con dimensiones adecuadas y formatos eficientes. Incluir texto alternativo descriptivo cuando la imagen aporte contenido.

## SEO y rendimiento

- Escribir un único `h1` descriptivo y estructurar el resto con encabezados jerárquicos.
- Completar título, descripción, idioma del documento y metadatos sociales cuando se definan marca y contenido finales.
- Mantener el contenido principal directamente en el HTML para que sea rastreable sin ejecutar JavaScript.
- Añadir datos estructurados solo cuando los datos del estudio y su tipo de negocio estén confirmados.
- Optimizar imágenes, limitar fuentes externas y evitar scripts o recursos que no aporten valor.
- Al cerrar el contenido, incorporar `robots.txt`, `sitemap.xml` y URL canónica según el dominio definitivo.

## Estado de implementación

- Nombre confirmado: Casa Regularizada. Ubicación confirmada: Temuco, Región de La Araucanía.
- HTML semántico, CSS adaptable y JavaScript para navegación móvil, galería, detalles y consultas.
- Secciones: presentación, servicios, visita en terreno, anteproyectos, preguntas frecuentes, beneficios, contacto y pie de página.
- Identidad: blanco, azul y verde del logo, tipografías locales Lora y DM Sans.
- Formulario con Turnstile, validación en el Worker y almacenamiento en D1. Solo datos ficticios hasta aprobar la publicación. Se conserva la descarga TXT. Correo de atención y WhatsApp pendientes.
- Panel de consultas de solo lectura bajo `/admin`, con Cloudflare Access y validación de identidad en el Worker. Mantener la administración fuera de los recursos estáticos. Ver [operación del panel](ADMIN.md).
- Los servicios son una propuesta editorial que debe confirmarse. Las fotografías son ilustrativas.
- Se incluyen título, descripción y metadatos sociales básicos. La extensión del dominio aún no se ha confirmado: `casaregularizada` identifica el proyecto, pero no permite deducir si el dominio será `.cl`, `.com` u otro.
- La URL canónica, `og:url`, imagen social, `robots.txt`, `sitemap.xml` y datos estructurados quedan para el cierre de contenido y dominio.
- Las instrucciones para completar datos y publicar en Cloudflare Workers están en `README.md`. El despliegue requiere acceso a la cuenta correspondiente.

## Criterio de implementación

Priorizar claridad, rapidez de carga, accesibilidad básica y facilidad de edición. Mantener cada recurso en su carpeta y actualizar estas directrices si cambia el alcance o la tecnología.
