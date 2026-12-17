# Errores

Un documento puede fallar en tres momentos distintos. Identificar cuál es le dice qué hacer.

| Momento | Cómo se manifiesta | Quién lo detecta | Qué hacer |
|---|---|---|---|
| Al autenticar | `SetDocument` o la consulta responden con error de credenciales. | Colfact | Revise las credenciales. Consulte [Autenticación y seguridad](/docs/autenticacion). |
| Al enviar | `SetDocument` devuelve `CodResp` = `ERR`. | Colfact | Lea `DetalleRespuesta`, corrija la estructura o los datos y reenvíe. |
| Al validar ante la DIAN | La consulta devuelve `CodResp` = `ERROR`. | DIAN | Lea `Detalles`, corrija la causa y reenvíe. |

Si la consulta devuelve `PROCE`, no es un error: la DIAN aún no ha respondido. Consulte el [ciclo de vida](/docs/ciclo-de-vida).

## Dónde está el motivo

| Campo | Contiene |
|---|---|
| `DetalleRespuesta` | Observaciones del servicio sobre el resultado de la operación. |
| `Detalles` | Respuesta detallada de la DIAN, con la regla que no se cumplió, cuando está disponible. |
| `Proceso` | Etapas ejecutadas, con su mensaje y fecha. Permite saber en qué etapa ocurrió el problema. |

La estructura completa de la respuesta está en la [referencia de respuestas](/docs/consultas/referencia-respuestas).

## "No se encontró el documento" en una consulta

Las consultas de trazabilidad responden con este mensaje cuando no pueden devolver el documento para el encabezado `GuidSistemaIntegrado` que usted envió:

> No se encontró el documento. Verifique el número o CUFE, el NIT del emisor (en las consultas que lo incluyen) y que el encabezado GuidSistemaIntegrado sea el del sistema integrado que emitió el documento.

Por seguridad, Colfact responde **exactamente igual** en cuatro situaciones distintas: el documento no existe, la consulta no trae el encabezado, el GUID no es válido o el documento pertenece a otro sistema integrado. La respuesta no permite distinguirlas, para que nadie pueda averiguar qué documentos existen.

- **Causas típicas.**
  - El número o el CUFE están mal escritos, o el NIT del emisor, en las consultas que lo incluyen. El periodo no interviene en la búsqueda: un periodo equivocado no causa este mensaje.
  - La consulta no envía el encabezado `GuidSistemaIntegrado`.
  - El GUID corresponde a otro sistema integrado, por ejemplo el de otro ERP o el de otro ambiente (Demo y Producción tienen GUID distintos).
  - El documento todavía no se ha enviado.
- **Qué hacer.** Revise en este orden: el número o CUFE (y el NIT del emisor, si la consulta lo incluye), que la consulta envíe el encabezado y que el GUID sea el del sistema que emitió el documento. Si el problema continúa, escriba a [soporte](/docs/soporte) con el número o CUFE, la hora aproximada de la consulta y los **últimos 4 caracteres** del GUID. No envíe el GUID completo por correo. Con esos datos, soporte identifica la causa real en el registro del servicio.

## Rechazos frecuentes de la DIAN

Cada rechazo de la DIAN identifica la regla que no se cumplió, por ejemplo `FAD09e`. Las reglas están definidas en el Anexo Técnico de la DIAN. Esta lista recoge las más comunes y crecerá con el uso. Para los rechazos por tipo de documento (facturas, notas, POS, nómina, servicios públicos y documento soporte), vea el [catálogo de rechazos](/docs/errores-por-documento).

### FAD09e y CAD09e: la fecha del documento no coincide con la fecha de firma

- **Qué significa.** La fecha de emisión del documento (`FacFechaHoraFactura`) debe ser igual a la fecha en que se firma. `FAD09e` aplica a facturas y `CAD09e` a notas crédito y débito.
- **Causas típicas.**
  - Su sistema envía una fecha de otro día, por ejemplo un documento creado ayer y enviado hoy.
  - Su servidor usa UTC y envía una fecha que en Colombia ya cambió de día.
  - Un documento rechazado se reenvía con la fecha original.
- **Qué hacer.** Use la fecha y hora actuales de Colombia (UTC−5) al enviar o reenviar. Al corregir un rechazo, actualice `FacFechaHoraFactura`.

### Regla 90: el número del documento ya fue transmitido

- **Qué significa.** Un número de documento solo puede transmitirse una vez a la DIAN. Si ya fue transmitido, la DIAN rechaza el segundo intento.
- **Causas típicas.**
  - Su sistema reenvió un documento que aún estaba en `PROCE`.
  - Su sistema reenvió un documento que la DIAN ya había aceptado, por ejemplo tras perder la respuesta por un corte de red.
- **Qué hacer.** Antes de reenviar, consulte el estado del documento. Si está en `OK` o en `PROCE`, no lo reenvíe. Consulte [Buenas prácticas](/docs/buenas-practicas#evite-los-duplicados).

### Notificaciones de la DIAN

Un documento aceptado puede incluir notificaciones de la DIAN en `Detalles`. Son advertencias sobre datos que conviene corregir. No impiden la aceptación y no requieren reenvío.

## Cuándo escribir a soporte

Escriba a [soporte](/docs/soporte) si:

- El documento lleva mucho tiempo en `PROCE`.
- El rechazo no corresponde a ninguna regla que pueda corregir.
- Recibe un error que no está en esta página.

Incluya el `NumeroTransaccion`, el `CodigoErp`, la fecha y hora del envío y la respuesta completa, sin credenciales.
