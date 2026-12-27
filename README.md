# Casa Regularizada

Landing de arquitectura en Temuco, implementada en HTML, CSS y JavaScript, sin compilación.

## Vista local

Abrir `index.html` directamente en el navegador, o ejecutar desde la raíz:

```sh
python3 -m http.server 8000
```

Visitar `http://localhost:8000`. Las rutas relativas permiten abrir la página también desde una subcarpeta.

## Edición

- Contenido, navegación y metadatos: `index.html`.
- Colores, tipografías, espaciados y adaptación a móvil: `assets/css/styles.css`.
- Marca recortada del archivo `assets/images/logo.jpeg`. Fuentes locales DM Sans y Lora con sus licencias en `assets/fonts/`.
- Fotografías ilustrativas de Unsplash: [casa](https://images.unsplash.com/photo-1600585154340-be6161a56a0c), [interior](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c), [fachada](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde) y [planos](https://images.unsplash.com/photo-1503387762-592deb58ef4e).
- Alcance y decisiones: `docs/DIRECTRICES.md`.

Configurar `email` en `assets/js/site.js` para abrir la aplicación de correo con la consulta redactada. Mientras esté vacío, se descarga un TXT local. No hay reservas automáticas. Confirmar servicios y cobertura antes del lanzamiento comercial.

## Publicar en Cloudflare Pages

La página está lista para carga estática mediante [Direct Upload de Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/). No se ha desplegado desde este entorno: no hay una cuenta conectada.

1. Preparar una carpeta o ZIP con `index.html` en su raíz y `assets/` a su lado. No incluir `docs/`, archivos ocultos ni este README.
2. En la cuenta de Cloudflare, acceder a **Workers & Pages** y crear un proyecto de **Pages** con **Direct Upload**.
3. Subir la carpeta o ZIP, usar `casaregularizada` como nombre si está disponible y desplegar.
4. Comprobar el sitio en la URL asignada y configurar el dominio definitivo en el proyecto.

No requiere comando de compilación. La [guía oficial de HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) cubre también la publicación desde un repositorio.

Cuando se confirme el dominio completo y se cierre el contenido, añadir URL canónica, `og:url`, imagen social con URL absoluta, `robots.txt` y `sitemap.xml`. No se presupone una extensión para el dominio ni se publican datos de negocio inventados.

## Comprobaciones

Revisar en móvil y escritorio el menú, la galería, los detalles de servicios, la selección de servicio y la preparación de la consulta.
