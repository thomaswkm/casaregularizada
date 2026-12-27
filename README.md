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
- Fotos de catálogo de Unsplash: [vivienda](https://images.unsplash.com/photo-1568605114967-8130f3a36994), [interior](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0), [ventanal](https://images.unsplash.com/photo-1600573472591-ee6b68d14c68), [cocina](https://images.unsplash.com/photo-1600585152220-90363fe7e115) y [escalera](https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea).
- Precios, condiciones y plazos ilustrativos tomados de [Mi Casa en Regla](https://www.micasaenregla.cl/). Validarlos antes de publicar. En `index.html` los totales del catálogo se leen desde `strong`. Para asesorías actualizar el texto y `data-price`.
- Alcance y decisiones: `docs/DIRECTRICES.md`.

En `assets/js/site.js`, dejar `whatsappNumber` vacío para probar la vista previa y copiar el mensaje localmente. Para activar `wa.me`, indicar el número internacional con código de país, solo dígitos. El usuario confirma el envío en WhatsApp.

El formulario funciona por separado: `email` activa la aplicación de correo y, si está vacío, se muestra una vista previa. «Guardar consulta» descarga un TXT local. No hay reservas automáticas. Confirmar servicios y cobertura antes del lanzamiento comercial.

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
