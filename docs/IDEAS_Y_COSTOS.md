# Casa Regularizada: ideas y costos de implementación y producción

Estimación al 29 de diciembre de 2026 · Temuco, Chile · Pesos chilenos (CLP)

**Lectura rápida:** [Presupuesto](#cuánto-tendría-que-pagar) · [Ideas en detalle](#6-ideas-en-detalle) · [Portada propuesta](#7-cómo-se-vería-la-portada) · [Modelo de negocio](#8-modelo-de-negocio-y-retorno) · [Arquitectura técnica](#9-arquitectura-técnica-propuesta)

## ¿Cuánto tendría que pagar?

**Para empezar, reservaría $9.990 al año para el dominio y $0 mensuales en servicios adicionales.** Con el dominio ya pagado, el siguiente desembolso previsto es su renovación. La portada, el formulario y el panel pueden funcionar dentro de las cuotas gratuitas de Cloudflare. También se pueden agregar un diagnóstico guiado, un cotizador y una calculadora sin contratar una API de inteligencia artificial.

**Codex se usa para desarrollar.** Una vez publicado el código, la web funciona aunque cierres el computador o canceles tu suscripción. Si los visitantes generan imágenes o conversan con un asistente, ese consumo se paga por separado.

| Escenario de producción | Servicios fijos al mes | Consumo estimado al mes | Promedio mensual con dominio | Total anual con dominio |
|---|---:|---:|---:|---:|
| Sitio actual o primera etapa sin IA | $0 | $0 | $833 | $9.990 |
| Portal y agenda con Workers de pago, si se necesita | $5.000 | $0 | $5.833 | $69.990 |
| Anterior + 500 respuestas de IA y 50 documentos de texto | $5.000 | $2.850 | $8.683 | $104.190 |
| Anterior + 100 propuestas visuales | $5.000 | $10.850 | $16.683 | $200.190 |

Los escenarios son **alternativas**. Cada fila ya incluye lo indicado en las anteriores. El dominio se paga anualmente; los promedios se redondean después de calcular el total. Los ejemplos con IA incluyen Workers de pago por prudencia: si alcanza el plan gratuito, se restan $5.000 al mes. Las comisiones por ventas se calculan aparte.

### Supuestos

- Una persona desarrolla, prueba, mantiene la web y actualiza los contenidos. Sueldo y contratación de terceros: **$0**. Se cuenta con computador, conexión, teléfono y herramientas habituales.
- Se estima el gasto adicional atribuible al proyecto. Se supone una cuenta con cuotas gratuitas disponibles, tráfico inicial bajo y materiales propios o con licencia gratuita. No se revisaron facturas ni consumos reales de las cuentas.
- Conversión para presupuestar: **US$1 = $1.000 CLP**. Sustituir por el tipo de cambio efectivo de la tarjeta. Las cifras en dólares excluyen posibles impuestos y recargos bancarios. Si un proveedor aplica 19% de IVA, por ejemplo, US$5 pasan de $5.000 a $5.950. NIC Chile publica la tarifa en CLP exenta de IVA.
- Se excluyen publicidad, costos propios de ejecutar una obra o visita, certificados municipales de cada cliente y servicios profesionales externos. Si se compran licencias, datos o material gráfico, se suma su precio efectivo.

## 1. Implementación: dinero que sale antes de publicar

| Insumo | Desembolso adicional | Cuándo se paga |
|---|---:|---|
| Desarrollo, pruebas locales y mantención propia | $0 | Se usa el proyecto existente con Astro, Node, Wrangler y Playwright. |
| Codex con el cupo disponible del plan actual | $0 adicionales | Mientras alcance el cupo. Si se usa una clave de API, se factura el consumo. |
| ChatGPT Plus como ejemplo de plan opcional | $20.000 por mes contratado | Solo si se contrata para desarrollar. Dos meses sumarían $40.000. Si ya se paga, no volver a sumarlo al proyecto. |
| Dominio `.cl` directo en NIC Chile | $9.990 por un año | Solo si toca inscribir o renovar. Ya está incluido en los totales anuales. |
| Pruebas reales de IA | Reservar $5.000–$10.000 en total | Presupuesto compartido para probar texto, documentos e imágenes. Depende del proveedor y de la recarga mínima. |
| Mapas, fotografías, texturas y modelos 3D | $0 con recursos propios o abiertos | Cotizar aparte si se requieren datos comerciales, fotografías o modelos de pago. |

**Ejemplos con dominio vigente:** construir la primera etapa con el cupo actual puede costar $0 adicionales. Probar también IA con ese mismo plan implica reservar $5.000–$10.000. Si además se contrata Plus exclusivamente para dos meses de trabajo, el presupuesto conjunto sería $45.000–$50.000. Un saldo prepago que quede disponible para producción se descuenta de la próxima recarga.

## 2. Ideas para Chile y costo adicional por funcionalidad

Los $0 indican que existe una primera versión viable con los recursos anteriores. Las cuotas son compartidas entre funcionalidades, pruebas y producción. El esfuerzo ayuda a ordenar el trabajo de una sola persona: **bajo** para formularios y cálculos locales, **medio** para integraciones o reglas que requieren validación y **alto** para datos sensibles, cartografía o modelos complejos.

| Idea y primera versión | Insumos de implementación | Producción adicional al mes | Esfuerzo |
|---|---:|---:|---|
| **Diagnóstico de regularización:** preguntar comuna, antigüedad, superficie, permisos y recepción; entregar documentos pendientes y alternativas para revisar. | $0 | $0 con reglas propias | Medio |
| **Cotizador en UF y CLP:** detallar honorarios, visita, pagos por etapa y PDF imprimible. Registrar fecha y fuente de la UF. | $0 | $0 con UF ingresada manualmente y PDF en el navegador | Bajo |
| **Calculadora de construcción:** comparar rangos por m², materialidad y terminaciones en La Araucanía. | $0 con precios propios | $0 actualizando la tabla local | Medio |
| **Agenda y reservas:** ofrecer bloques de visita o asesoría y confirmar por correo. | $0 con agenda propia | $0 dentro de la cuota de correo | Medio |
| **Pagos:** comenzar con transferencia y conciliación manual; incorporar Webpay o Flow al validar demanda. | $0 con transferencia o pruebas en entorno de integración gratuito | $0 por la web con transferencia; con pasarela, tarifa del contrato | Medio |
| **CRM:** guardar diagnósticos y cotizaciones en el panel, con estados y fechas de seguimiento. | $0 | $0 dentro de D1 | Medio |
| **Portal de clientes:** mostrar hitos, observaciones y pagos. Actualizar manualmente el avance ante la Dirección de Obras Municipales (DOM). | $0 con autenticación propia basada en enlaces temporales | $0 dentro de las cuotas de correo, Workers y D1 | Alto |
| **Pasaporte digital:** expediente privado con planos, permisos, recepciones y enlaces revocables. | $0 con almacenamiento privado R2 dentro de cuota | $0 hasta el límite; luego almacenamiento y operaciones | Alto |
| **Evaluador de parcelas:** revisar acceso, agua, saneamiento, subdivisión y restricciones rurales antes de comprar. | $0 con cuestionario | $0 sin consultas externas pagadas | Medio |
| **Simulador térmico:** orientar sobre aislación, ventilación y calefacción en Temuco y Padre Las Casas. | $0 con guía y datos propios | $0 con cálculos locales | Medio |
| **Mapa de factibilidad:** seleccionar un punto en Temuco y consultar la zona, restricciones y fuente municipal. | $0 si las capas permiten reutilización y se preparan localmente | $0 con capas propias pequeñas; cotizar mapas o geocodificación externos | Alto |
| **Asistente normativo:** responder con fragmentos seleccionados de fuentes oficiales y fecha de revisión. | Pruebas de IA compartidas | $2.250 por 500 respuestas | Alto |
| **Lectura de observaciones DOM:** extraer tareas de PDF con texto para revisión del arquitecto. | Pruebas de IA compartidas | $600 por 50 documentos de texto | Medio |
| **Remodelación visual:** usar una foto autorizada para proponer fachadas o interiores con materiales del sur. | Pruebas de IA compartidas | Reservar $8.000 por 100 propuestas | Medio |
| **Portafolio visual:** comparar antes/después, explorar recorridos 360° y filtrar obras por comuna. | $0 con fotos y panoramas propios | $0 con archivos estáticos dentro de límites | Bajo a medio |
| **Configurador 3D:** partir con una vivienda en Blender y cambiar revestimientos en el navegador. Luego evaluar sombras, realidad aumentada y edición 2D. | $0 con modelos propios y bibliotecas abiertas | $0 con procesamiento local y archivos dentro de cuota | Alto |

### Qué conviene validar antes de ofrecerlo

- **Precios y normativa:** el [README](../README.md) identifica los precios y plazos del catálogo como ilustrativos. Validarlos antes de cotizar. Para regularizaciones, comprobar requisitos y vigencia de cada procedimiento, incluida la Ley 20.898, antes de activarlo.
- **Terrenos:** partir por el [Plan Regulador de Temuco](https://www.temuco.cl/municipio/informacion-de-interes/plan-regulador). Verificar licencias de reutilización y vigencia de las capas. Derivar los casos dudosos a revisión del [Certificado de Informaciones Previas](https://www.temuco.cl/tramites-servicios/certificado-de-informaciones-previas). La zonificación por sí sola no determina cuánto se puede construir.
- **Clima:** usar el [plan ambiental de Temuco y Padre Las Casas](https://ppda.mma.gob.cl/araucania/pda-para-las-comunas-de-temuco-y-padre-las-casas) como contexto. Publicar cifras de ahorro solo con un modelo térmico validado.
- **Privacidad:** para planos y expedientes, seguir las [directrices de datos](DATOS.md), separar el acceso por cliente, probar la recuperación de respaldos y fijar plazos de borrado. Antes de enviar antecedentes a una API, revisar autorización, tratamiento de datos y retención. Usar documentos ficticios en desarrollo.

## 3. Qué servicios pueden empezar a cobrar en producción

| Servicio | Punto de partida | Cuándo revisar el gasto |
|---|---|---|
| [NIC Chile](https://www.nic.cl/dominios/tarifas.html) | $9.990 al año por un `.cl` | Al renovar. El subdominio de pruebas usa el mismo dominio. |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) | Gratis hasta 100.000 solicitudes dinámicas diarias y 10 ms de CPU por invocación | Si falta CPU o capacidad, el plan de pago parte en US$5 al mes por cuenta, más eventuales excedentes. Medir antes de contratar. |
| [Cloudflare D1](https://developers.cloudflare.com/d1/platform/limits/) | Gratis: 500 MB por base, 5 GB por cuenta, 5 millones de filas leídas y 100.000 escritas al día | Medir filas y tamaño. Los archivos van en almacenamiento de objetos. Evitar sumar otra mensualidad fija por D1. |
| [Cloudflare R2 Standard](https://developers.cloudflare.com/r2/pricing/) | 10 GB-mes, 1 millón de operaciones clase A y 10 millones clase B gratis al mes | Requiere activar la facturación de R2. Revisar el volumen acumulado de fotos, planos, versiones y respaldos. |
| [Turnstile](https://www.cloudflare.com/plans/turnstile/) y [Access](https://www.cloudflare.com/zero-trust/products/access/) | $0 para el formulario y un administrador dentro de los planes gratuitos | Revisar límites si se amplía el equipo o cambian los requisitos de acceso. |
| [Resend](https://resend.com/pricing) | Plan gratuito transaccional: 3.000 correos al mes, hasta 100 al día | Contar confirmaciones, enlaces de acceso, recordatorios y avisos al administrador. Una casilla de correo comercial sería otro servicio. |
| WhatsApp | $0 por enlaces `wa.me` y atención manual con el teléfono disponible | Para mensajes automáticos consultar las [tarifas de Meta](https://business.whatsapp.com/products/platform-pricing) y el eventual recargo del intermediario. |
| [Codex](https://developers.openai.com/codex/pricing/) y [ChatGPT Plus](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) | $0 necesarios para mantener la web publicada | Si conservas Plus para mantención, suma $20.000 al presupuesto personal cada mes contratado. La [API se factura aparte](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform). |

Superar una cuota gratuita puede interrumpir el servicio hasta que se restablezca o se cambie de plan. Revisar el consumo de toda la cuenta, incluidos otros proyectos y el entorno de pruebas.

## 4. Cómo recalcular los consumos variables

### Texto y documentos

Ejemplo con [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini), usando US$0,75 por millón de tokens de entrada y US$4,50 por millón de salida. Los tokens son las unidades de texto que factura el modelo.

| Uso | Entrada por solicitud | Salida por solicitud | Costo unitario CLP | Consumo mensual |
|---|---:|---:|---:|---:|
| Respuesta del asistente | 3.000 tokens | 500 tokens | $4,50 | 500 × $4,50 = $2.250 |
| Documento con texto extraíble | 10.000 tokens | 1.000 tokens | $12 | 50 × $12 = $600 |

Una conversación de cinco respuestas consume cinco solicitudes. El ejemplo supone búsqueda local de fragmentos y extracción local de texto. Los escaneos, el reconocimiento óptico externo, las herramientas de búsqueda pagadas, el historial largo y los reintentos pueden elevar el costo.

### Imágenes

Como referencia, [GPT Image 2](https://developers.openai.com/api/docs/guides/image-generation) estima US$0,05268 por **salida** cuadrada de 1.024 × 1.024 en calidad media. La foto de entrada y las instrucciones se cobran adicionalmente. Para presupuestar, reservaría **$80 por propuesta** y mediría el costo de las primeras 20 ediciones. Es una provisión, no un tope garantizado.

- 20 propuestas: $1.600.
- 100 propuestas: $8.000.
- 500 propuestas: $40.000.

### Pagos y control de gasto

Si una pasarela cobrara **3% final** y se recaudaran $600.000 en el mes, se pagarían $18.000. Es un ejemplo aritmético. Para presupuestar una pasarela real, sustituir el porcentaje por la tarifa contratada, incluidos impuestos y posibles cargos fijos.

**Fórmula mensual en CLP**, usando los supuestos anteriores:

```text
Servicios fijos contratados
+ 4,50 × respuestas
+ 12 × documentos de texto
+ 80 × propuestas visuales
+ comisiones de pagos, mensajes y otros excedentes
+ 832,50 de reserva para renovar el dominio
```

Para controlar el gasto de IA, empezaría con un límite interno de $15.000 mensuales, alertas al 50% y al 80%, cuotas por usuario y un bloqueo de nuevas solicitudes al agotar el presupuesto. El formulario de contacto debe seguir disponible aunque se suspendan las funciones de IA.

## 5. Orden de implementación recomendado

1. **Captar consultas con $0 adicionales:** diagnóstico, cotizador, PDF y calculadora regional. Medir cuántas personas completan el diagnóstico y cuántas solicitan una visita.
2. **Reducir trabajo manual:** conectar esos resultados al panel, agregar agenda, correos y seguimiento. Incorporar pagos cuando se conozca la comisión efectiva por venta.
3. **Probar IA con un presupuesto acotado:** empezar por documentos de texto de uso interno. Comparar el tiempo ahorrado con el de corregir errores. Después, probar imágenes con una cuota pequeña por cliente.
4. **Invertir tiempo según la demanda:** priorizar el portal y el pasaporte si hay muchos expedientes activos, o el mapa de Temuco y la evaluación rural si predominan las consultas sobre terrenos. Validar una comuna antes de ampliar la cobertura.

## 6. Ideas en detalle

La propuesta es acompañar al propietario desde la primera duda hasta la entrega de los planos y certificados de su vivienda. Para empezar en Temuco, organizaría los servicios alrededor de tres momentos: **antes de comprar, antes de construir y después de ampliar**. Cada herramienta debería entregar algo útil aunque la persona todavía no esté lista para contratar.

Los ejemplos de pantallas, precios, predios y resultados que siguen son ilustrativos. Los precios de venta sugeridos en esta sección son independientes del presupuesto de implementación y operación.

### 6.1. «¿Puedo regularizar mi casa?» — diagnóstico guiado

Un propietario sabe que cerró la terraza o construyó un quincho, pero puede desconocer qué trámite debe elegir en el catálogo. La portada le ofrecería un diagnóstico de unos tres minutos, sin exigirle conocer el nombre del procedimiento.

```text
Paso 3 de 6 · Tu vivienda

¿En qué comuna está?                    [ Temuco        ▾ ]
¿Cuántos m² tiene la casa original?     [ 90              ]
¿Cuántos m² agregaste?                  [ 25              ]
¿En qué año terminaste la ampliación?   [ 2014            ]
¿Tienes recepción definitiva original?  ( ) Sí  ( ) No  (•) No sé

[ Volver ]                                   [ Continuar ]
```

El cuestionario se adaptaría según las respuestas. Para una ampliación preguntaría por el destino, la ubicación urbana o rural, los deslindes, el permiso original, el avalúo fiscal y los planos disponibles. Para quien busca vender, daría prioridad a comparar la superficie existente con los antecedentes municipales.

**Ejemplo de resultado:**

> **Hay antecedentes por confirmar.** Declaraste 115 m² construidos, de los cuales 25 m² corresponden a una ampliación. Falta saber qué superficie tiene recepción definitiva.
>
> 1. Busca el permiso y la recepción de la vivienda original.
> 2. Reúne los planos disponibles y un antecedente de la fecha de ampliación.
> 3. Solicita una revisión para identificar el procedimiento aplicable.
>
> [Descargar mi lista en PDF] · [Consultar al arquitecto]

**Primera versión:** reglas revisables y una opción «No sé» en las preguntas técnicas. Mostrar el resumen antes de pedir datos personales. Si el cliente decide contactar al estudio, adjuntar las respuestas a su consulta para evitar que repita la historia por WhatsApp.

**Evolución:** permitir guardar el avance y retomar el diagnóstico al encontrar un certificado. Registrar qué preguntas se responden con «No sé» para producir guías útiles.

### 6.2. Cotizador con pagos por etapa

El cliente podría probar cómo cambia el presupuesto al modificar la superficie, agregar una visita o elegir un plan de diseño. El cotizador reutilizaría el [catálogo del sitio](../src/data/servicios.ts) para mantener los precios sincronizados.

```text
Cotización CR-0048 · Ejemplo
Temuco · 110 m² · Servicio sujeto a revisión de antecedentes

Honorarios de regularización                 $1.050.000
Visita en terreno adicional                     $95.000
                                             ──────────
Total referencial                            $1.145.000

¿Cuándo pagaría?
Visita          Inicio           Ingreso DOM     Recepción
$95.000         $400.000         $400.000        $250.000

[ Descargar PDF ]  [ Compartir por WhatsApp ]  [ Reservar visita ]
```

El PDF indicaría qué incluye el servicio, exclusiones, vigencia y gastos de terceros pendientes de confirmar. Una visita ya incluida en el servicio no debería volver a cobrarse. Para los planes de diseño de 10, 20 y 30 UF, mostrar la equivalencia en pesos y la fecha del valor utilizado.

**Desde el panel:** buscar por número de cotización, duplicar una propuesta para cambiar su alcance y conservar las versiones anteriores con sus valores originales. Si se acepta una propuesta, convertirla en proyecto sin volver a ingresar los datos.

### 6.3. «¿Cuánto cuesta construir en mi comuna?»

Una calculadora gratuita para comparar decisiones antes de encargar el diseño. El usuario elegiría región, comuna, superficie, pisos, materialidad, terminaciones, baños, pendiente del terreno, calefacción y aislación.

**Ejemplo de desglose para 100 m² en Temuco.** Estas cifras sirven para diseñar la vista; falta levantar costos locales para usarlas como referencia comercial.

| Partida | Ejemplo |
|---|---:|
| Obra gruesa | $35.000.000 |
| Terminaciones | $24.000.000 |
| Instalaciones | $9.000.000 |
| Arquitectura y especialidades | $4.500.000 |
| Permisos y trámites | $1.500.000 |
| Imprevistos (10%) | $7.400.000 |
| **Total** | **$81.400.000** |

El resultado real mostraría un rango, la fecha de actualización y las partidas excluidas, como terreno o habilitación de accesos. La función más útil sería **duplicar el escenario**: comparar 100 m² con terminaciones estándar frente a 85 m² con mejor aislación, manteniendo el mismo presupuesto.

**Captación desde buscadores:** publicar ejemplos locales que expliquen cuánto cuesta ampliar 30 m² o construir en madera en La Araucanía. Cada ejemplo abriría la calculadora con datos editables. Al terminar, ofrecer una asesoría o un plan de diseño acorde con el proyecto.

### 6.4. Mapa interactivo: «¿Qué puedo construir en mi terreno?»

Un comprador selecciona el terreno en un mapa y obtiene una explicación sencilla de las normas que conviene confirmar antes de hacer una oferta. La primera versión cubriría una zona acotada de Temuco.

```text
Predio de ejemplo · 500 m²                  [ Ver ordenanza ]
Zona ficticia Z-1                           [ Ver plano     ]

Uso residencial                             Permitido en el ejemplo
Coeficiente de ocupación de suelo           0,60
Coeficiente de constructibilidad            1,20
Altura máxima                               10,5 m
Antejardín                                  3 m

Ocupación teórica de suelo                  500 × 0,60 = 300 m²
Superficie edificable teórica               500 × 1,20 = 600 m²

[ Revisar restricciones ]   [ Solicitar estudio de factibilidad ]
```

La vista explicaría por qué los 600 m² teóricos podrían reducirse: forma del terreno, rasantes, distanciamientos, altura, afectaciones o áreas de riesgo. Si el punto está cerca de un límite de zona, se pediría confirmar el polígono y revisar el CIP antes de calcular.

| Fuente por evaluar | Uso posible |
|---|---|
| Municipalidad y DOM | Ordenanza, planos, enmiendas y certificados |
| MINVU e IDE Chile | Instrumentos de planificación y capas territoriales |
| SII | Antecedentes prediales de consulta permitida o aportados por el interesado |
| SENAPRED | Información disponible sobre amenazas |
| OpenStreetMap | Calles y referencias para orientarse, respetando licencias y condiciones de servicio |

**Cómo partir:** preparar una capa local, asociar cada zona con los artículos de su ordenanza, mostrar fuente y fecha, y contrastar una muestra de resultados con antecedentes municipales. Agregar búsqueda por dirección o rol cuando se confirme el acceso autorizado a esos datos.

**Producto comercial:** consulta básica gratuita, informe preliminar descargable y estudio firmado tras revisión profesional. Una corredora podría guardar varios terrenos y comparar las dudas pendientes antes de mostrarlos a sus clientes.

### 6.5. Remodelación visual a partir de una fotografía

El propietario sube una foto tomada con el celular, selecciona qué quiere cambiar y marca qué elementos desea conservar. Para una fachada en el sur podría elegir madera, cubierta metálica, aleros amplios o una combinación de revestimientos.

```text
¿Qué espacio quieres transformar?   [ Fachada ▾ ]
Estilo                             [ Contemporáneo del sur ▾ ]
Conservar                          [✓] Ventanas  [✓] Acceso  [✓] Cubierta

      FOTO ORIGINAL             ↔             PROPUESTA
                   Desliza para comparar

[ Probar otro estilo ]  [ Guardar favorita ]  [ Cotizar diseño ]
```

**Variantes:** cocina, baño, terraza, quincho, ampliación o segundo piso. Ofrecer estilos nórdico, mediterráneo, industrial y patagónico. Advertir que el generador puede alterar proporciones o elementos que se pidió conservar. La factibilidad estructural y municipal se revisa después.

**Para controlar el gasto:** comenzar con una galería de ejemplos propios y habilitar la generación personalizada mediante invitación. Luego probar una imagen gratuita por usuario verificado y paquetes de tres propuestas. Borrar los originales según el plazo informado y pedir autorización independiente antes de publicar un caso.

### 6.6. Asistente de normativa chilena con fuentes

> **Propietario:** Tengo una casa de 90 m² en Temuco y construí un quincho de 25 m² sin permiso. ¿Puedo regularizarlo?
>
> **Asistente:** ¿El quincho es abierto o cerrado? ¿Está junto al deslinde del vecino? ¿Cuándo lo construiste? Si tienes la recepción de la casa original, podemos revisar qué superficie quedó registrada.

La conversación terminaría con una lista de antecedentes, enlaces a las fuentes utilizadas y una opción para compartir el resumen con el arquitecto.

**Base documental:** LGUC, OGUC, circulares DDU, procedimientos especiales vigentes, plan regulador y trámites municipales. Mantener por separado las tarifas y condiciones del estudio. Indexar los documentos por comuna, materia y vigencia; recuperar los fragmentos relevantes antes de responder. Este método se conoce como generación aumentada por recuperación (RAG).

**Primera versión:** responder las preguntas frecuentes de Temuco. Si falta una fuente, hay documentos contradictorios o se requiere interpretar un plano, indicar qué falta comprobar y derivar la consulta. Probar las respuestas con casos conocidos antes de abrir el chat al público.

### 6.7. Lector de certificados y observaciones municipales

El mayor ahorro de tiempo para una persona que trabaja sola podría estar en pasar de un oficio extenso a una lista de tareas. Empezaría dentro del panel privado, con PDF de texto y revisión obligatoria.

| Fragmento ilustrativo del oficio | Tarea propuesta | Referencia | Estado |
|---|---|---|---|
| «Aclarar superficie ampliada» | Contrastar planta y cuadro de superficies | Pág. 1, punto 2 | Por revisar |
| «Adjuntar antecedente de recepción» | Solicitar copia al propietario | Pág. 2, punto 4 | Pendiente del cliente |

El arquitecto podría abrir el documento en la página indicada, corregir el texto y aceptar las tareas seleccionadas. Las fechas límite solo se agregarían cuando estén respaldadas por el oficio y hayan sido confirmadas.

**Después:** extraer zona y condiciones de un CIP; comparar superficies entre permiso y recepción; detectar diferencias con los antecedentes declarados. Incorporar OCR para escaneos cuando el volumen lo justifique. Dejar la interpretación de planos complejos para revisión profesional.

### 6.8. Portal privado: «¿En qué va mi trámite?»

El cliente recibe un enlace de acceso y ve, desde el celular, el último cambio, quién debe actuar y cuándo se espera la siguiente actualización.

```text
Proyecto CR-0048 · Regularización en Temuco

✓ Contratación y pago inicial
✓ Visita y levantamiento
✓ Preparación de planos
● Expediente ingresado a la DOM       [ Ver comprobante ]
○ Revisión municipal
○ Respuesta a observaciones, si corresponde
○ Resolución y entrega

Ahora: esperando revisión municipal.
Tu próxima acción: ninguna por el momento.
Próxima actualización del estudio: 15 de enero.

[ Documentos ]   [ Pagos ]   [ Consultar al arquitecto ]
```

Usaría hitos verificables para evitar que un porcentaje sugiera una fecha de aprobación. El arquitecto actualizaría el estado en el panel y elegiría si corresponde enviar un aviso. Las notas internas quedarían separadas de los mensajes visibles para el cliente.

**Evolución:** historial de pagos, aceptación de propuestas, solicitudes de antecedentes, fotos de avance y recordatorios. Si una municipalidad ofrece integración autorizada, evaluar la sincronización de estados.

### 6.9. Pasaporte digital de la vivienda

Al cerrar el proyecto, el cliente conservaría una carpeta ordenada por propiedad. Años después, al vender o volver a ampliar, podría localizar la última recepción y saber qué planos corresponden a esa etapa.

| Sección | Contenido |
|---|---|
| Ficha del inmueble | Comuna, dirección, rol y superficies con fuente y fecha |
| Arquitectura | Plantas, elevaciones, cortes y versiones anteriores |
| Expediente municipal | Permisos, resoluciones y recepciones |
| Instalaciones | Certificados eléctricos y sanitarios disponibles |
| Historial | Ampliaciones, remodelaciones, reparaciones y mantenciones |

**Ejemplo:** compartir con un tasador solo la planta y la recepción durante siete días. El propietario podría revocar el enlace y ver el registro de accesos. Para corredores, permitir gestionar varias propiedades con permisos separados.

**Primera versión:** entregar un expediente descargable al cierre. Antes de ofrecer almacenamiento de largo plazo, definir condiciones de renovación, exportación, eliminación y transferencia al cambiar de dueño.

### 6.10. Agenda, reservas, pagos y seguimiento comercial

```text
Diagnóstico → Cotización → Elegir horario → Confirmar pago
      → Recibir invitación → Recordatorio → Reunión o visita
      → Registrar resultado → Abrir proyecto o programar seguimiento
```

Para visitas en terreno, agrupar horarios por comuna y dejar margen de traslado. Para asesorías en línea, incorporar un enlace de reunión y pedir previamente los antecedentes mínimos. Mostrar condiciones de reprogramación antes del pago.

**Panel para una sola persona:** una vista «Hoy» con visitas, cotizaciones que requieren respuesta, documentos pendientes y próximos cobros. Cada consulta conservaría su origen: diagnóstico, mapa, calculadora o formulario.

**Implementación gradual:** transferencia con verificación manual, luego sincronización con Google Calendar y Meet, y finalmente Webpay, Flow o Mercado Pago. Confirmar pagos con el proveedor antes de liberar una reserva y evitar duplicados si llega dos veces la misma notificación.

### 6.11. Simulador térmico para el sur de Chile

La pregunta inicial sería «¿En qué conviene invertir primero para pasar menos frío?». Pedir superficie, antigüedad, tipo de muro, aislación de cubierta, ventanas, calefacción, combustible y gasto durante el invierno.

| Lo que observa el propietario | Qué revisar en una visita |
|---|---|
| Corrientes de aire junto a puertas | Sellos, encuentros y ventilación necesaria |
| Condensación en ventanas | Humedad interior, ventilación y desempeño del vidrio y marco |
| Pérdida rápida de calor | Continuidad de aislación en cubierta, muros y piso |

**Primera versión:** entregar una pauta de inspección y enlaces a convocatorias oficiales vigentes para Temuco y Padre Las Casas. **Versión avanzada:** comparar costo, ahorro anual estimado y plazo de recuperación de paquetes de mejoras. Calcular las medidas en conjunto para evitar contar dos veces el mismo ahorro.

### 6.12. Evaluador de parcelas antes de comprar

Pensado para compradores de La Araucanía, Los Ríos y Los Lagos. El usuario selecciona «Quiero comprar una parcela» y registra qué antecedentes recibió del vendedor.

| Tema | Pregunta que debe resolver | Resultado posible |
|---|---|---|
| Identificación | ¿Coinciden rol, título y plano de subdivisión? | Falta contrastar antecedentes |
| Acceso | ¿Existe acceso legal acreditado o servidumbre? | Solicitar respaldo |
| Servicios | ¿Hay factibilidad de agua, electricidad y solución sanitaria? | Factibilidad pendiente |
| Restricciones | ¿Existen riesgos, restricciones rurales o antecedentes de tierras indígenas? | Derivar a revisión especializada |
| Proyecto | ¿Qué autorizaciones requiere el uso previsto? | Consultar a los organismos competentes |

El resultado sería una lista de preguntas para enviar al vendedor y una carpeta de antecedentes para la visita. Tener rol propio por sí solo no acredita que se pueda edificar. Ofrecer una revisión previa a la compra con alcance y exclusiones explícitos.

### 6.13. Configurador de vivienda 3D y experiencias visuales

Partiría con una vivienda pequeña de un piso. El usuario podría girarla en el navegador, cambiar la fachada entre madera y metal, activar una terraza y comparar dos propuestas lado a lado. Cada cambio actualizaría las partidas afectadas del presupuesto.

**Entrega al arquitecto:** guardar una captura, materiales elegidos, superficie y rango de inversión. Así la primera reunión comienza con preferencias concretas.

| Experiencia | Uso concreto | Orden sugerido |
|---|---|---|
| Comparador antes/después | Mostrar una obra real desde el mismo ángulo | Primero |
| Portafolio por comuna | Filtrar por tipo de proyecto y superficie, sin revelar direcciones | Primero |
| Recorrido 360° | Explorar ambientes desde el celular | Con panoramas propios |
| Selector de materiales | Comparar apariencia, mantención y precio | Con el primer modelo 3D |
| Asoleamiento y sombras | Comparar invierno y verano según orientación y ubicación | Tras validar el cálculo solar |
| Realidad aumentada | Visualizar el volumen a escala aproximada | Tras probar dispositivos compatibles |
| Editor de planta 2D | Ensayar distribuciones y enviar un croquis | Cuando exista demanda de diseño personalizado |

## 7. Cómo se vería la portada

Mantendría el estilo visual actual. El primer bloque permitiría elegir una tarea sin tener que identificar de antemano el servicio profesional adecuado.

```text
CASA REGULARIZADA                 Servicios · Herramientas · Mi proyecto

Tu casa en regla. Tu próximo proyecto, más cerca.
Arquitectura, regularización y diseño en Temuco.

[ Evaluar mi vivienda ]                         [ Cotizar proyecto ]

¿Qué quieres hacer hoy?
┌──────────────────────┬──────────────────────┬──────────────────────┐
│ Regularizar mi casa  │ Construir una casa   │ Remodelar un espacio │
├──────────────────────┼──────────────────────┼──────────────────────┤
│ Evaluar un terreno   │ Calcular costos      │ Agendar una asesoría │
└──────────────────────┴──────────────────────┴──────────────────────┘

Antes y después de una remodelación               [ Ver proyectos ]
¿Qué puedo construir en mi terreno?               [ Explorar mapa ]

Servicios y tarifas · Casos reales · Preguntas frecuentes · Contacto
```

En móvil, destacar primero el diagnóstico y la cotización. Publicar cada acceso cuando su herramienta esté operativa. Cargar el mapa y el visor 3D solo al abrirlos para mantener rápida la portada.

## 8. Modelo de negocio y retorno

### Precios de venta para probar

| Producto | Acceso inicial | Hipótesis de precio de venta |
|---|---|---:|
| Factibilidad territorial | Consulta básica gratuita | $5.000–$15.000 por informe automatizado |
| Estudio profesional de factibilidad | Revisión del alcance | $80.000–$200.000 por estudio |
| Remodelación visual | Una prueba limitada | $4.990 por tres propuestas |
| Pasaporte digital | Expediente básico para clientes | $19.990 al año por propiedad |
| Cuenta profesional | Gestión de varios expedientes | $14.990 al mes |
| Cuenta para corredoras | Cartera y permisos por propiedad | Desde $39.990 al mes |

Antes de vender suscripciones, comprobar cuántos clientes vuelven a consultar documentos y cuánto soporte solicitan. Para una sola persona, el tiempo de atención puede limitar la cantidad de clientes mucho antes de agotar el almacenamiento.

### Ejemplo de facturación adicional

Si las herramientas atrajeran cuatro asesorías de $60.000, tres visitas de $95.000, dos regularizaciones de $1.050.000 y un encargo de planos de $200.000, sumarían **$2.825.000 en servicios contratados**. Repetir ese volumen cada mes equivaldría a $33.900.000 anuales. Es un ejercicio con precios ilustrativos, sin pronóstico de demanda. Los pagos por etapas pueden entrar en meses distintos.

Para evaluar el retorno, registrar por herramienta: diagnósticos terminados, consultas recibidas, contratos, dinero efectivamente cobrado, gastos directos y horas de atención. Aunque el sueldo presupuestado sea $0, esas horas permiten saber cuántos proyectos se pueden atender simultáneamente.

**Ejemplo de decisión:** 100 propuestas visuales consumirían los $8.000 presupuestados. Si originan una asesoría cobrada a $60.000, quedan $52.000 antes de comisiones, impuestos y otros gastos. Si solo generan descargas, conviene limitar la prueba gratuita o cambiar el momento en que se ofrece.

## 9. Arquitectura técnica propuesta

```text
Celular o computador
  └─ Astro: portada, cuestionarios, cálculos y PDF local
      └─ Cloudflare Workers: validación, permisos y API
          ├─ D1: consultas, cotizaciones, reservas, proyectos e hitos
          ├─ R2 privado: documentos, fotos y modelos de clientes
          ├─ Tareas en segundo plano: informes y recordatorios
          └─ Integraciones opcionales: correo, pagos, calendario e IA
```

**Ya existe:** portada Astro, formulario protegido con Turnstile, almacenamiento de consultas en D1 y panel privado protegido con Access. Los módulos adicionales son propuestas.

**Cómo crecer:** reutilizar los identificadores del catálogo y enlazar cada cotización con su consulta original. Incorporar R2 al recibir archivos, colas cuando haya trabajos largos y caché para consultas repetidas como la UF. Para el primer mapa, usar MapLibre con capas locales; evaluar PostGIS cuando sea necesario cruzar muchos predios y zonas. Para 3D, preparar modelos GLB con Blender y mostrarlos con Three.js.

Si un proveedor de IA, mapas o pagos deja de responder, conservar el acceso al formulario y al expediente. Las tareas esenciales del estudio deben poder continuar manualmente.
