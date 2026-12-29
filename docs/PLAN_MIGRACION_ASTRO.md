# Plan de migración a Astro y gestión de consultas

**Estado:** etapa 4 cerrada en pruebas. Infraestructura de producción preparada sin sustituir la portada. Antes de recibir datos reales, confirmar responsable, contacto, conservación y permisos de cuenta, y comprobar el MFA en el panel de producción. Ver [datos y recuperación](DATOS.md) y [operación del panel](ADMIN.md).

**Objetivo de la primera versión:** una persona envía una consulta desde la web, recibe confirmación de que se guardó y el responsable del estudio puede leerla en un panel privado desde el teléfono o el computador.

## Arquitectura propuesta

Un repositorio y un despliegue en Cloudflare Workers con recursos estáticos, mediante el adaptador oficial `@astrojs/cloudflare` y Wrangler. Astro genera la portada durante la compilación. El mismo Worker ejecuta las rutas dinámicas de recepción y administración. D1 se conecta al Worker mediante un enlace privado (`DB`). No hace falta contratar ni administrar un servidor.

| Ruta | Acceso | Función |
| --- | --- | --- |
| `GET /` | Público | Portada estática con formulario y catálogo |
| `POST /api/consultas` | Público con controles de abuso | Validar y guardar una consulta |
| `GET /admin` | Administrador | Listar consultas desde D1, con paginación |
| `GET /admin/consultas/[id]` | Administrador | Leer una consulta completa |

El panel se renderiza en el servidor. Así se puede consultar D1 sin crear una API pública de lectura. Cloudflare Access gestiona el inicio de sesión de las cuentas autorizadas y el Worker comprueba la lista de correos. No se guardarán contraseñas en D1.

**Costos:** comenzar con los planes gratuitos, comprobar cuotas y requisitos de Workers, D1, Access y Turnstile antes de publicar y configurar avisos de consumo donde estén disponibles. Presupuestar el dominio por separado. Si se agota una cuota, el formulario debe informar del fallo y ofrecer un canal alternativo confirmado.

## 1. Preparar la migración y reproducir la portada

- [x] Registrar capturas y comportamiento de la versión actual en móvil y escritorio. Conservar una versión recuperable antes del cambio.
- [x] Crear el proyecto Astro con TypeScript, adaptador de Cloudflare, Wrangler y comandos de desarrollo, compilación, pruebas y despliegue. Separar configuración local, pruebas y producción.
- [x] Migrar `index.html` a `src/pages/index.astro`, con una plantilla base y componentes para navegación, galería, servicios, preguntas frecuentes, contacto y pie. Conservar textos, anclas, metadatos, CSS, fuentes, imágenes y licencias.
- [x] Extraer el catálogo a `src/data/servicios.ts` con identificadores estables, nombre y precio referencial. Generar desde ahí las tarjetas y el selector. Eliminar la lectura de precios desde etiquetas `strong` de `assets/js/site.js`.
- [x] Conservar la navegación móvil, galería, detalles, selección de servicio y WhatsApp. Mantener el flujo actual de contacto hasta que el nuevo esté probado. Revisar la utilidad de la descarga TXT antes de retirarla.
- [x] Verificar en una URL de pruebas que la portada está prerenderizada y que una ruta dinámica puede ejecutarse en Workers. Reemplazar la carga manual del ZIP por un despliegue reproducible con Wrangler.

**Aceptación:** la portada conserva su diseño y funciones, se puede navegar con teclado y el contenido principal está en el HTML inicial. Ningún recurso privado se incluye en los archivos estáticos.

## 2. Preparar D1 y definir el tratamiento de datos

- [x] Crear bases independientes para pruebas y producción, con una base local para desarrollo. Usar datos ficticios fuera de producción. Versionar el esquema en `migrations/` y probarlo desde una base vacía.
- [x] Crear la tabla `consultas` con los siguientes campos:

| Campo | Regla propuesta |
| --- | --- |
| `id` | UUID generado en el servidor, clave primaria |
| `envio_id` | Identificador único de envío para evitar duplicados en reintentos |
| `nombre` | Obligatorio, 1–100 caracteres después de recortar espacios |
| `correo` | Obligatorio, formato válido, hasta 254 caracteres |
| `servicio_id` | Identificador del catálogo o `general` |
| `mensaje` | Opcional, hasta 2.000 caracteres, texto plano |
| `creada_en` | Fecha y hora UTC asignadas por el servidor |

- [x] Indexar por fecha e identificador para paginar de forma estable. Usar consultas parametrizadas y restricciones de integridad en D1.
- [ ] Definir responsable, finalidad, plazo de conservación, procedimiento de borrado y contacto para solicitudes de privacidad. Incluir un aviso junto al formulario. Evitar pedir documentos, RUT o datos sensibles en el mensaje.
- [ ] Excluir nombres, correos, mensajes y tokens de los registros de aplicación y analítica. Limitar el acceso a D1 y documentar una prueba de recuperación y el tratamiento de datos eliminados tras una restauración.

**Aceptación:** se puede insertar, consultar y eliminar un registro ficticio. Repetir el identificador de envío no genera una segunda fila. El entorno de pruebas no puede escribir en producción.

## 3. Recibir consultas desde el formulario

- [x] Añadir nombre y correo obligatorios al formulario actual. Mantener servicio y consulta opcional. Cambiar «Enviar por correo» por «Enviar consulta» y sustituir el flujo `mailto:` y su vista previa por un envío al mismo dominio.
- [x] Implementar `src/pages/api/consultas.ts` como ruta dinámica. Aceptar solo `POST`, limitar el tamaño del cuerpo, validar el formato, los campos y el servicio en el servidor y descartar datos inesperados. No aceptar precios del navegador.
- [x] Integrar Turnstile, verificar cada token en el Worker con Siteverify y comprobar el dominio y la acción esperados. Mantener la clave secreta fuera del repositorio y del navegador. Limitar la frecuencia de envíos.
- [x] Insertar en D1 y confirmar solo después de una escritura correcta. Mantener el mismo `envio_id` durante un reintento del mismo envío, renovar el token de Turnstile y gestionar duplicados sin revelar datos almacenados.
- [x] Mostrar estados accesibles de envío, éxito, validación y fallo. Evitar el doble clic, conservar los datos ante errores y limpiar el formulario tras confirmar. No prometer un correo automático.

**Aceptación:** un envío válido aparece una sola vez en D1, incluso si se pierde la respuesta y se reintenta. Un correo inválido, un servicio desconocido o un token rechazado no producen registros. Ante un fallo de D1, la página permite reintentar y conserva el texto.

## 4. Habilitar un administrador y el panel privado

**Estado:** cerrada. Funcionamiento confirmado en `pruebas.casaregularizada.cl/admin`. Cloudflare Access y el Worker están configurados para dos cuentas. Las pruebas usan solo datos ficticios. El MFA independiente obligatorio se verificará en producción antes del lanzamiento.

- [x] Proteger `/admin` y sus subrutas con Cloudflare Access y Google. Comprobar en pruebas automatizadas que el Worker admite las dos identidades autorizadas y rechaza otras cuentas.
- [x] Verificar en el servidor la firma, emisor, audiencia y vigencia del JWT de Access y la identidad permitida antes de leer D1. Usar una biblioteca mantenida. Rechazar accesos si falta configuración. Deshabilitar o proteger URLs alternativas de Workers y vistas previas para impedir accesos directos.
- [x] Crear páginas dinámicas bajo `src/pages/admin/`. Mostrar primero las consultas recientes, 20 por página, con fecha local de Chile, nombre y servicio. En el detalle mostrar correo, mensaje y enlace para responder desde la aplicación de correo.
- [x] Escapar el contenido recibido, impedir caché de respuestas privadas (`Cache-Control: private, no-store`), excluir el panel de la indexación y ofrecer cierre de sesión. Incluir estados de lista vacía, consulta inexistente y error de lectura.
- [x] Documentar cómo dar de baja al administrador, revocar sesiones y cambiar la identidad autorizada. El panel inicial será de solo lectura. El borrado por privacidad se realizará mediante un procedimiento restringido de administración de D1.

**Aceptación:** el administrador puede iniciar sesión, leer una consulta y cerrar sesión. Un visitante anónimo, otra cuenta o una sesión vencida no pueden acceder ni por enlace directo ni por una URL alternativa. Un mensaje con etiquetas HTML se muestra como texto.

## 5. Verificar y publicar

### 5.1. Infraestructura de producción

- [x] Aplicar `0001_consultas.sql` en D1 de producción y comprobar tabla, índice y separación de las bases.
- [x] Preparar la versión `2c70e393-a3bc-4037-96f9-86c6882b3ac5` con la clave pública de producción y los secretos de Access. El host de consultas permanece vacío. La versión `b5577804-1b90-4238-bb55-d35a7d107d76` conserva el tráfico del dominio.
- [x] Comprobar la redirección a Access con el AUD de producción en la bandeja y el detalle. La vista previa pública rechaza lecturas y escrituras.
- [x] El titular confirmó que `TURNSTILE_SECRET` corresponde al widget de producción.
- [ ] Verificar con ambas cuentas el MFA independiente de 24 horas y que ninguna política lo desactiva. Ver [configuración de producción](ADMIN.md#mfa-obligatorio-en-producción).

### Validación y lanzamiento

- [ ] Revisar los secretos de la versión final, deshabilitar las URL alternativas y verificar Turnstile con el envío de prueba en el dominio definitivo.
- [ ] Automatizar pruebas de validación, inserción, duplicados y autorización. Probar de extremo a extremo en un entorno aislado: formulario → D1 → panel → respuesta manual.
- [ ] Revisar en móvil y escritorio el flujo completo, los errores de red, los límites de envío y la protección de todas las rutas privadas. Confirmar que `GET /api/consultas` no devuelve registros.
- [ ] Confirmar dominio, responsable, política de privacidad, servicios, precios referenciales y contacto alternativo. Verificar cuotas y alertas. Configurar secretos y permisos mínimos de despliegue.
- [ ] Revisar si hay nuevas migraciones, comprobar Access antes de exponer el panel y publicar. Realizar un envío de prueba, comprobar su lectura y eliminarlo. Supervisar errores sin registrar datos personales.
- [ ] Actualizar `README.md` y `docs/DIRECTRICES.md` con el flujo real de desarrollo, despliegue, administración y recuperación. Si falla el lanzamiento, restaurar la portada anterior y conservar D1 y las consultas recibidas.

**Fin de la primera versión:** el responsable puede recibir y consultar mensajes sin abrir herramientas de desarrollo ni acceder directamente a la base de datos. La revisión de la bandeja es manual; las notificaciones automáticas por correo quedan para una mejora posterior.

## Tentativa futura: carrito de compras

Evaluar después del lanzamiento qué servicios admiten precio fijo y cuáles requieren cotización. Los identificadores del catálogo permitirán reutilizar los servicios. Si se aprueba la venta en línea, definir pedidos, precios verificados en servidor y confirmación de pagos con la pasarela. Esta versión no incluye carrito, tablas de pedidos, cuentas de clientes ni integraciones de pago.

## Referencias técnicas

- [Astro en Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/)
- [Migraciones de D1](https://developers.cloudflare.com/d1/reference/migrations/)
- [Validación de Turnstile en el servidor](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Validación de tokens de Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/validating-json/)
