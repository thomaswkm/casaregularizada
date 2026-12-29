# Consultas: privacidad y operación de D1

## Recepción y asuntos pendientes

El formulario de producción guarda las consultas en D1 y permite descargar una copia local. Turnstile verifica cada intento de envío válido y el Worker utiliza la IP para limitar la frecuencia, sin guardarla en D1. El sitio permite solicitar acceso, corrección o borrado mediante el formulario. Revisar la bandeja manualmente y confirmar con el titular:

- Responsable propuesto: titular de Casa Regularizada. Faltan nombre o razón social y correo verificado para solicitudes de acceso, corrección y borrado.
- Finalidad: responder consultas y preparar cotizaciones. Solicitar nombre y correo, servicio y mensaje opcionales. Evitar documentos, RUT y datos sensibles.
- Plazo propuesto: 12 meses desde la recepción, sujeto a confirmación. Una vez aprobado, el responsable revisará mensualmente las consultas vencidas y ejecutará el borrado. No hay borrado automático.
- Revisar ubicación y condiciones de tratamiento de Cloudflare, plazos de recuperación y requisitos aplicables antes de publicar.

## Separación y acceso

El Worker usa el enlace `DB` de su entorno en `wrangler.jsonc`. Desarrollo usa almacenamiento local; `casaregularizada-pruebas` usa `casaregularizada-pruebas-db`; `casaregularizada` usa `casaregularizada-prod-db`. Solo datos ficticios en desarrollo y pruebas. El código de `src/server/` no se importa desde scripts del navegador.

El aislamiento del Worker depende de sus bindings. Las credenciales de despliegue pueden tener permisos más amplios. Revisar miembros y tokens en Cloudflare, exigir segundo factor, reservar la administración de D1 al personal autorizado y evitar credenciales de gestión en los Workers. Si se requiere separar también a los operadores y los roles abarcan toda la cuenta, usar cuentas separadas. El responsable del negocio utilizará el panel de lectura protegido por Access.

No registrar cuerpos, parámetros SQL, nombres, correos, mensajes, cabeceras de autenticación ni tokens en logs, analítica o errores. Usar únicamente códigos de resultado y métricas agregadas. Evitar datos personales en URL. Antes de publicar revisar también integraciones externas y registros del proveedor.

## Borrado y recuperación

1. Verificar la identidad del solicitante y el alcance del borrado. Un operador autorizado comprueba entorno, base e identificador antes de usar `leerConsulta` y `eliminarConsulta` de `src/server/consultas.ts` desde un proceso privado. No hay ruta pública de administración. En la consola D1 también se puede verificar el UUID y ejecutar `DELETE FROM consultas WHERE id = 'UUID_VERIFICADO'` sustituyendo solo un UUID validado. Confirmar que el registro ya no existe.
2. Conservar temporalmente un registro restringido de los UUID eliminados y la fecha fuera de la base restaurable, sin contenido ni contacto. Eliminarlo cuando expiren las copias y la ventana de recuperación que puedan reintroducir esas filas. Incluir en el procedimiento las copias de correo u otros sistemas que correspondan.
3. Ante un incidente, detener lecturas y escrituras. Identificar la base y el instante UTC correcto; revisar la ventana de [Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/). Registrar el punto actual y evaluar qué cambios posteriores deben recuperarse antes de autorizar una restauración. Nunca copiar datos reales a pruebas.
4. Tras restaurar, reconciliar los cambios posteriores, volver a borrar los UUID afectados, comprobar migraciones, recuentos e integridad y reabrir el servicio solo después de verificar las bajas.

**Ensayo reproducible:** `npm run test:db` crea una D1 local vacía, aplica migraciones, inserta datos ficticios, exporta una copia SQL y elimina un registro. Importa la copia en otra D1 local, confirma que el registro reaparece, repite su eliminación y comprueba su ausencia. El ensayo no ejecuta Time Travel remoto.
