# Panel privado de consultas

La bandeja está en `https://pruebas.casaregularizada.cl/admin`. La portada y el formulario siguen siendo públicos. El panel es de solo lectura: muestra 20 consultas por página en hora de Santiago. «Responder por correo» abre la aplicación de correo del dispositivo. La respuesta se envía manualmente y no se guarda en D1. Para borrar una consulta, seguir [el procedimiento de privacidad](DATOS.md).

## Activar en pruebas

1. Confirmar las cuentas administradoras. Se recomienda activar la verificación en dos pasos de Google en cada cuenta. En Cloudflare Zero Trust, configurar Google en **Integrations → Identity providers**. Para esta aplicación habilitar solo ese proveedor. No ofrecer un código por correo como vía alternativa. Usar exclusivamente datos ficticios en pruebas.
2. En **Access controls → Applications → Add an application → Self-hosted**, crear `Casa Regularizada · Panel de pruebas`. En la misma aplicación, proteger `pruebas.casaregularizada.cl/admin` y `pruebas.casaregularizada.cl/admin/*` (subdominio `pruebas`, dominio `casaregularizada.cl`, rutas `admin` y `admin/*`). El comodín por sí solo no cubre la ruta raíz. Revisar que no haya aplicaciones más específicas con políticas distintas.
3. Asignar una sola política **Allow → Include → Emails** con las direcciones exactas confirmadas. No usar dominios completos, `Everyone`, `Bypass` ni tokens de servicio. El resto queda denegado por defecto. Se recomienda una sesión de una hora. Verificar el segundo factor y el rechazo de otra cuenta antes de utilizar datos reales.
4. Copiar el dominio del equipo de Zero Trust y el **Application Audience (AUD) Tag** de la aplicación. En **Workers & Pages → casaregularizada-pruebas → Settings → Variables and Secrets**, añadir estos valores como **Secret** y desplegar. No usar variables `PUBLIC_` ni guardar valores en Git.

   | Nombre | Valor |
   | --- | --- |
   | `ACCESS_ISSUER` | `https://NOMBRE-DEL-EQUIPO.cloudflareaccess.com` en minúsculas, sin barra final |
   | `ACCESS_AUD` | AUD de esta aplicación, sin comillas |
   | `ADMIN_EMAILS` | Correos completos de la política separados por comas, por ejemplo `uno@example.org,dos@example.org` |

   Como alternativa, usar `npx wrangler secret put NOMBRE --env pruebas --config wrangler.jsonc` para cada valor. No modificar `TURNSTILE_SECRET`. El Worker rechaza solicitudes sin configuración, fuera del host HTTPS de `ADMIN_HOST` o sin un JWT válido de la aplicación y del administrador. `CONSULTAS_HOST` controla únicamente la recepción del formulario.
5. En ventana privada comprobar que tanto `/admin` como `/admin/consultas/identificador` exigen inicio de sesión. Verificar que `/` y `/api/estado` siguen siendo públicos. Entrar con cada cuenta permitida, abrir una consulta ficticia, verificar la dirección de respuesta y pulsar **Cerrar sesión**. Volver a solicitar el detalle: debe requerir autenticación. Probar también una cuenta no autorizada y una sesión vencida. No compartir cookies, JWT ni capturas con datos de consultas.

## Acceso en producción

La aplicación de producción protege `/admin` y `/admin/*` con su propio AUD. El Worker valida el JWT y la lista `ADMIN_EMAILS`. El MFA independiente se gestiona en Cloudflare Access. Verificar la política efectiva antes de recibir datos reales. Si se vuelve a exigir MFA independiente:

1. En **Zero Trust → Access controls → Access settings**, habilitar **Allow multi-factor authentication (MFA)** con los métodos permitidos (aplicación de autenticación, biometría o llave de seguridad). Para exigir un factor independiente, dejar desactivado **Use identity provider MFA**. Revisar el impacto en las demás aplicaciones antes de modificar ajustes globales.
2. Habilitar **Access settings → Manage your App Launcher** con una política limitada a los administradores para que puedan registrar sus dispositivos. En **Applications → aplicación de producción → Edit → Authentication → MFA**, revisar **Customize MFA settings** y elegir la duración. La sesión de la aplicación y la vigencia del MFA son independientes.
3. Registrar los factores de cada administrador. Sin una verificación MFA vigente, comprobar que cancelar el segundo factor impide entrar y que completarlo permite continuar. Durante las 24 horas siguientes, Cloudflare puede recordar ese factor. Verificar el cierre de sesión y el rechazo de una cuenta ajena antes de admitir datos reales.

Referencia: [MFA independiente en Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/mfa-requirements/).

## Baja, cambio de administrador y revocación

- Para retirar una cuenta, actualizar `ADMIN_EMAILS` con la lista completa de las que conservan acceso y desplegar. Eliminar también el correo de la política de Access y desactivar su acceso en el proveedor si procede. Si era la última cuenta, retirar el secreto para bloquear el panel. No eliminar la aplicación que protege las rutas.
- En **Access controls → Applications → Edit**, seleccionar **Revoke existing tokens**. Para revocar todas las sesiones de la identidad, en la lista de usuarios de Zero Trust seleccionar al usuario y **Action → Revoke**. Revocar también sesiones del proveedor ante pérdida de dispositivo. Cerrar sesión en el panel no cierra necesariamente la sesión del proveedor.
- Para añadir una cuenta, confirmar su segundo factor y actualizar la política y `ADMIN_EMAILS`. Se exige coincidencia exacta en ambas listas, sin distinguir mayúsculas. No incluir comodines ni comas finales: una entrada inválida bloquea la lista. Para sustituir una cuenta, completar primero la baja y probar el rechazo de la cuenta anterior. Si se recrea la aplicación, actualizar también el AUD.

## Pruebas locales

`npm test` ejecuta la compilación y prueba el Worker en un entorno efímero con D1 local, claves generadas para el ensayo y una respuesta simulada del servidor de claves de Access. No hay credenciales especiales para entrar desde el navegador local. Sin Access el resultado esperado es `403`. Un error de lectura autorizado devuelve `503`.

Referencias: [rutas](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/app-paths/), [validación JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/), [revocación](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/).
