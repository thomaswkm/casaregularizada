# Directrices del proyecto

## Objetivo

Implementar una landing page de una sola página para presentar los servicios de un estudio de arquitectura, mostrar proyectos seleccionados y facilitar el contacto de potenciales clientes.

## Tecnología y publicación

- Usar HTML semántico y CSS estándar. Mantener JavaScript fuera del proyecto hasta que una interacción concreta lo justifique.
- Evitar frameworks, dependencias y pasos de compilación para conservar una implementación liviana y sencilla.
- Publicar los archivos estáticos en Cloudflare Pages o en el servicio estático de Cloudflare elegido para el proyecto.
- Mantener rutas relativas o absolutas coherentes con el dominio y la configuración de publicación.

## Estructura inicial

```text
.
├── index.html              # Documento principal de una sola página
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos globales y adaptables
│   ├── images/             # Fotografías y recursos gráficos optimizados
│   └── js/                 # Reservado para interacciones justificadas
└── docs/
    └── DIRECTRICES.md      # Alcance y criterios de implementación
```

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
- Plantilla visual implementada con HTML semántico y CSS adaptable, sin JavaScript, frameworks ni fuentes externas.
- Secciones: presentación, servicios, proyectos conceptuales, proceso, contacto y pie de página.
- Identidad inicial: fondo cálido, verde oscuro, tipografía serif del sistema para títulos e ilustraciones SVG originales guardadas en `assets/images/`.
- Correo y WhatsApp se mantienen como placeholders por instrucción del propietario. No se crean enlaces a direcciones o números ficticios. Se reemplazarán por enlaces funcionales cuando se proporcionen los datos.
- Los servicios son una propuesta editorial que debe confirmarse. Las imágenes están identificadas como conceptos y deben sustituirse por fotografías autorizadas cuando existan proyectos reales.
- Se incluyen título, descripción y metadatos sociales básicos. La extensión del dominio aún no se ha confirmado: `casaregularizada` identifica el proyecto, pero no permite deducir si el dominio será `.cl`, `.com` u otro.
- La URL canónica, `og:url`, imagen social, `robots.txt`, `sitemap.xml` y datos estructurados quedan para el cierre de contenido y dominio.
- Las instrucciones para completar datos y publicar en Cloudflare Pages están en `README.md`. El despliegue requiere acceso a la cuenta correspondiente.

## Criterio de implementación

Priorizar claridad, rapidez de carga, accesibilidad básica y facilidad de edición. Mantener cada recurso en su carpeta y actualizar estas directrices si cambia el alcance o la tecnología.
