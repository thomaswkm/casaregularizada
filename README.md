# Casa Regularizada

Landing de arquitectura en Temuco, implementada en HTML y CSS, sin dependencias ni compilación.

## Vista local

Abrir `index.html` directamente en el navegador, o ejecutar desde la raíz:

```sh
python3 -m http.server 8000
```

Visitar `http://localhost:8000`. Las rutas relativas permiten abrir la página también desde una subcarpeta.

## Edición

- Contenido, navegación y metadatos: `index.html`.
- Colores, tipografías, espaciados y adaptación a móvil: `assets/css/styles.css`.
- Ilustraciones vectoriales originales creadas para este proyecto: `assets/images/`. No son fotografías ni proyectos construidos. No incluyen recursos de terceros.
- Alcance y decisiones: `docs/DIRECTRICES.md`.

Buscar `[CORREO POR CONFIRMAR]` y `[WHATSAPP POR CONFIRMAR]` en el HTML. Al completar los datos, convertir cada valor en un enlace:

```html
<!-- Reemplazar TODOS los valores de ejemplo antes de publicar. -->
<a href="mailto:CORREO_REAL">CORREO_REAL</a>
<a href="https://wa.me/NUMERO_INTERNACIONAL">Escríbenos por WhatsApp</a>
```

En `wa.me`, usar el número internacional solo con dígitos, sin `+`, espacios ni guiones. Actualizar también el texto «Estamos preparando nuestros canales de atención» cuando los canales estén activos. No hay un formulario que aparente enviar consultas.

Confirmar servicios, cobertura fuera de Temuco y proyectos antes del lanzamiento comercial. Sustituir los conceptos por fotos autorizadas en WebP o AVIF, conservando dimensiones y textos alternativos adecuados.

## Publicar en Cloudflare Pages

La página está lista para carga estática mediante [Direct Upload de Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/). No se ha desplegado desde este entorno: no hay una cuenta conectada.

1. Preparar una carpeta o ZIP con `index.html` en su raíz y `assets/` a su lado. No incluir `docs/`, archivos ocultos ni este README.
2. En la cuenta de Cloudflare, acceder a **Workers & Pages** y crear un proyecto de **Pages** con **Direct Upload**.
3. Subir la carpeta o ZIP, usar `casaregularizada` como nombre si está disponible y desplegar.
4. Comprobar el sitio en la URL asignada y configurar el dominio definitivo en el proyecto.

No requiere comando de compilación. La [guía oficial de HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) cubre también la publicación desde un repositorio.

Cuando se confirme el dominio completo y se cierre el contenido, añadir URL canónica, `og:url`, imagen social con URL absoluta, `robots.txt` y `sitemap.xml`. No se presupone una extensión para el dominio ni se publican datos de negocio inventados.

## Comprobaciones

Se verificaron estructura de etiquetas, un solo `h1`, IDs únicos, destinos de navegación, existencia de recursos locales, XML de las ilustraciones y contraste de los pares principales de texto (al menos 4.5:1). El HTML, CSS e imágenes suman aproximadamente 24 KB sin compresión.

La navegación queda visible en móvil, hay enlace para saltar al contenido, foco de teclado visible y respeto por la preferencia de movimiento reducido. Queda pendiente la inspección visual en navegador: este entorno no tiene uno instalado. Revisar al menos 320, 375, 768 y 1440 px y navegación con Tab antes de publicar.
