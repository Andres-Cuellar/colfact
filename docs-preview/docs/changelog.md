# Changelog y versionado

## Versionado

El servicio no incluye un número de versión en su URL. Los cambios que afecten a los integradores se anuncian en esta página, con la fecha, el impacto y lo que debe hacer su sistema.

Cada entrada tiene tres campos:

- **Qué cambió.** Descripción del cambio.
- **Impacto.** Si es compatible o si puede romper integraciones existentes.
- **Qué hacer.** La acción que debe tomar su sistema, si corresponde.

## Cambios

### 2026-12-10 · GetXmlByCufe recibe GuidSistemaIntegrado en el encabezado
- **Qué cambió.** La página de [GetXmlByCufe](/docs/consulta-documentos/get-xml-by-cufe) y la colección de Postman indican que el `GuidSistemaIntegrado` se envía en el encabezado, como en las demás consultas, y no en la URL.
- **Impacto.** Compatible. El servicio ya recibe el encabezado; la forma anterior, con el GUID en la URL, queda obsoleta.
- **Qué hacer.** Envíe `GuidSistemaIntegrado` como encabezado y retire el GUID de la URL.

### 2026-12-09 · Ejemplos de compra y venta de divisas y ejemplo AIU corregido
- **Qué cambió.** La página de [ejemplos](/docs/ejemplos) suma las facturas de [compra de divisas](/docs/ejemplos#factura-compra-divisas) (operación `15`) y de [venta de divisas](/docs/ejemplos#factura-venta-divisas) (operación `16`), también incluidas en la colección de Postman. El ejemplo de [factura AIU](/docs/ejemplos#factura-aiu) ahora informa la administración, los imprevistos y la utilidad en líneas separadas, con el IVA calculado sobre la utilidad.
- **Impacto.** Compatible. Solo cambia la documentación y los ejemplos; el servicio no cambió.
- **Qué hacer.** Si emite compra o venta de divisas, parta de los nuevos ejemplos y recuerde que el bloque `DebidaDiligencia` es obligatorio.

### 2026-12-09 · GuidSistemaIntegrado obligatorio en eventos, recepción y cargue
- **Qué cambió.** Los métodos de eventos, recepción y cargue exigen el encabezado `GuidSistemaIntegrado`: `SincronizarEventosEmision`, `ExtraerEventosEmision`, `EventosCUFE`, `ExtraerRecepcion`, `ExtraerDocumentoRecepcion`, `ExtraerEventosRecepcion`, `GenerarEvento`, `GenerarEventosCompletos`, `ExtraerXmlEvento`, `ExtraerXmlEventoBase64`, `CargarDocumentoByCUFE` y `ExtraerCargueRecepcion`. Cada página lo indica en sus encabezados y [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado) describe la respuesta.
- **Impacto.** Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, la respuesta es HTTP `401`.
- **Qué hacer.** Envíe `GuidSistemaIntegrado` en todas las solicitudes a estos métodos.

### 2026-12-04 · GetTransaccionByType exige el encabezado GuidSistemaIntegrado
- **Qué cambió.** [`GetTransaccionByType`](/docs/consultas/trazabilidad/get-transaccion-by-type) ahora exige el encabezado `GuidSistemaIntegrado`, igual que las demás consultas de trazabilidad, y tiene su propia página en la documentación.
- **Impacto.** Si su sistema consulta con este método sin enviar el encabezado, la respuesta es de error.
- **Qué hacer.** Envíe `GuidSistemaIntegrado` en todas las consultas. Ver [Autenticación](/docs/autenticacion#consultas-de-trazabilidad-encabezado-guidsistemaintegrado).

### 2026-12-03 · Ejemplos de AIU, exportación y salud, y corrección de los códigos de operación de salud
- **Qué cambió.** La página de [ejemplos](/docs/ejemplos) pasó de 17 a 20 ejemplos con las facturas [AIU](/docs/ejemplos#factura-aiu), de [exportación](/docs/ejemplos#factura-exportacion) y del [sector salud](/docs/ejemplos#factura-salud), también incluidas en la colección de Postman. [`SetDocumentTir`](/docs/metodos/set-document-tir) suma un ejemplo de respuesta. Los métodos de [Habilitación DIAN](/docs/category/habilitacion-dian) indican la URL de producción. En la lista de [tipos de operación del sector salud](/docs/metodos/estructuras/anexos#tipos-de-operacion-sector-salud) los códigos (`SS-CUFE`, `SS-CUDE`, `SS-POS`, `SS-SNum`, `SS-Recaudo`, `SS-Reporte` y `SS-SinAporte`) estaban escritos con un guion distinto del guion normal, y ahora se muestran con el guion normal.
- **Impacto.** Compatible. El servicio siempre ha esperado el guion normal.
- **Qué hacer.** Si copió un código de operación de salud de la lista anterior, revise que use el guion normal (`-`).

### 2026-12-01 · Valores de identificación en encabezados en lugar de la URL
- **Qué cambió.** Ocho métodos reciben el GUID de la empresa, el GUID del sistema integrado y el correo en encabezados HTTP y no en la URL: `ConsultarSuscripcion`, `ConsultarResolucion`, `ConsultarResolucionPrefijo`, `ConsultarResolucionList`, `GetDatosAdquirientes`, `GetTransaccionbyReenvio`, `SincronizarEventosEmision` y `ViewDocumentPackage`. Cada método tiene una ruta nueva, sin esos valores. Ver [Autenticación](/docs/autenticacion#valores-en-encabezados). Además, la respuesta de `SincronizarEventosEmision` y de las operaciones de recepción ya no incluye detalles internos del servicio cuando ocurre un error.
- **Impacto.** Compatible: las rutas con los valores en la URL siguen respondiendo. Las rutas nuevas responden HTTP `400` si falta un encabezado obligatorio.
- **Qué hacer.** Use las rutas nuevas en las integraciones nuevas.

### 2026-11-30 · Encabezado GuidSistemaIntegrado en consultas y reenvío
- **Qué cambió.** Las consultas de trazabilidad (`GetTransaccion`, `GetTransaccionbyIdentificacion`, `GetTransaccionbyContenedor`, `GetTransaccionbyIdentificacionType`) y el [reenvío de correo](/docs/consultas/reenvio) identifican al sistema integrado con el encabezado HTTP `GuidSistemaIntegrado`, y el documento consultado debe pertenecer a ese sistema. Si no pertenece, la respuesta es la misma que la de un documento que no existe. Además, las respuestas de error de estas consultas ya no incluyen detalles internos del servicio.
- **Impacto.** El encabezado es obligatorio en todas las consultas de trazabilidad y en el reenvío. Las consultas que ya envían el encabezado no cambian.
- **Qué hacer.** Envíe `GuidSistemaIntegrado` en todas las consultas y en el reenvío. Ver [Autenticación](/docs/autenticacion#consultas-de-trazabilidad-encabezado-guidsistemaintegrado).

### 2026-11-27 · SetDocumentTir: fechas opcionales y fallo de la tirilla
- **Qué cambió.** [`SetDocumentTir`](/docs/metodos/set-document-tir) acepta las fechas opcionales vacías (por ejemplo, el periodo de facturación `FacFechaIni` y `FacFechaFin`) y, cuando una fecha tiene un formato inválido, la respuesta indica el campo exacto. Si el documento se recibe pero no es posible generar la tirilla, la respuesta es `OK` con `PDFBase64` vacío y una advertencia en `Detalles`, en lugar de `ERR`. La tirilla se genera solo para facturas (`FAC`) y documentos equivalentes POS (`POS`).
- **Impacto.** Corrige un caso en el que la respuesta era `ERR` aunque el documento ya se había recibido, lo que podía llevar a reenviarlo. Es compatible con las integraciones actuales.
- **Qué hacer.** Si `PDFBase64` llega vacío con `CodResp` = `OK`, no reenvíe el documento: consulte su estado con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion).

### 2026-11-24 · Documentación: ejemplos de documentos equivalentes
- **Qué cambió.** La página de [ejemplos](/docs/ejemplos) pasó de 10 a 17 ejemplos: se agregaron boleta de cine, boleta de espectáculos, peajes, juegos localizados, transporte terrestre y las notas de ajuste crédito y débito a documentos equivalentes. Los ejemplos de factura, documento soporte y POS traen la resolución y la clave técnica del ambiente de habilitación de la DIAN.
- **Colección de Postman.** La [colección de Postman](/docs/ambientes#coleccion-de-postman) trae ahora una petición `SetDocument` por cada uno de los 17 ejemplos, en lugar de tres versiones mínimas, y la página de Ambientes explica [cómo importarla](/docs/ambientes#como-importar-la-coleccion).
- **Impacto.** Ninguno en la API. Solo cambió la documentación.
- **Qué hacer.** Nada.

### 2026-11-23 · Documentación: catálogo de rechazos
- **Qué cambió.** Se agregó el [catálogo de rechazos por tipo de documento](/docs/errores-por-documento) y un botón para descargar cada página en Markdown.
- **Impacto.** Ninguno en la API. Solo cambió la documentación.
- **Qué hacer.** Nada.

### 2026-11-23 · Documentación: ejemplos completos de documentos
- **Qué cambió.** Se agregó la página [Ejemplos de documentos](/docs/ejemplos) con JSON completos de factura, notas, documento soporte, documento equivalente POS, servicios públicos y nómina. Los ejemplos de consulta usan ahora `GetTransaccionbyIdentificacion`.
- **Impacto.** Ninguno en la API. Solo cambió la documentación.
- **Qué hacer.** Nada. Reemplace los valores entre `<` y `>` antes de usar un ejemplo.

### 2026-11-20 · Documentación: casos de prueba, límites y recursos para IA
- **Qué cambió.** Se agregaron [Casos de prueba en Demo](/docs/casos-de-prueba), [Límites de uso](/docs/limites-de-uso), ejemplos de nota crédito y nota débito, una colección de Postman y archivos para asistentes de IA. El cuerpo de `SetDocument` se documenta dentro del objeto `Documento`.
- **Impacto.** Ninguno en la API. Solo cambió la documentación.
- **Qué hacer.** Si copió el ejemplo de `SetDocument` antes de esta fecha, verifique que su JSON esté dentro de `Documento`.

### 2026-11-19 · Documentación ampliada
- **Qué cambió.** Se publicaron guías de [Primeros pasos](/docs/primeros-pasos), [Paso a producción](/docs/paso-a-produccion), [Ciclo de vida del documento](/docs/ciclo-de-vida), [Errores](/docs/errores), [Buenas prácticas](/docs/buenas-practicas), [Preguntas frecuentes](/docs/faq), [Glosario](/docs/glosario) y [Soporte y contacto](/docs/soporte). Cada página muestra su fecha de última actualización.
- **Impacto.** Ninguno en la API. Solo cambió la documentación.
- **Qué hacer.** Nada.
