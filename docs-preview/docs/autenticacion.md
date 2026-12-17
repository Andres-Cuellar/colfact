# Autenticación y seguridad

Colfact no usa tokens de sesión. Cada método exige las credenciales que le corresponden según el tipo de operación. Esta página reúne en un solo lugar cuáles son, dónde se envían y qué respuesta recibe su sistema cuando no son válidas.

## Qué credencial exige cada operación

| Operación | Credencial | Dónde se envía |
|---|---|---|
| Emisión de documentos ([`SetDocument`](/docs/metodos/set-document)) | `GuidEmpresa`, `GuidOrigen`, `HashSeguridad` y `GuidSistemaIntegrado` | Objeto `SoftwareSeguridad` del cuerpo JSON |
| Consultas de trazabilidad: `GetTransaccion`, `GetTransaccionbyIdentificacion`, `GetTransaccionbyContenedor`, `GetTransaccionbyIdentificacionType` y `GetTransaccionByType` | `GuidSistemaIntegrado` | Encabezado HTTP `GuidSistemaIntegrado` |
| Cargue de PDF y anexos: [`CargarPdf`](/docs/cargar-documentos-externos/cargar-pdf) y [`CargarAnexo`](/docs/cargar-documentos-externos/cargar-anexo) | `GuidSistemaIntegrado` | Encabezado HTTP `GuidSistemaIntegrado` |
| Eventos, recepción y cargue: `SincronizarEventosEmision`, `ExtraerEventosEmision`, `EventosCUFE`, `ExtraerRecepcion`, `ExtraerDocumentoRecepcion`, `ExtraerEventosRecepcion`, `GenerarEvento`, `GenerarEventosCompletos`, `ExtraerXmlEvento`, `ExtraerXmlEventoBase64`, `CargarDocumentoByCUFE` y `ExtraerCargueRecepcion` | `GuidSistemaIntegrado` | Encabezado HTTP `GuidSistemaIntegrado` |
| [`RegistroEmisor`](/docs/registro-emisor) y [`CargarDocumentoRecepcionMasivo`](/docs/recepcion/cargue/cargar-documento-recepcion-masivo) | Contraseña de seguridad | Encabezado HTTP `password` |

Los valores los entrega Colfact. Para el ambiente de demostración, consulte [Ambientes y datos de prueba](/docs/ambientes) o registre el emisor con [`RegistroEmisor`](/docs/registro-emisor).

## Credenciales de emisión

Todo documento enviado con `SetDocument` incluye el objeto `SoftwareSeguridad`. Estos cuatro campos identifican y autentican a su sistema:

| Campo | Qué identifica |
|---|---|
| `GuidEmpresa` | La empresa emisora en Colfact. |
| `GuidOrigen` | El origen de las solicitudes de esa empresa (por ejemplo, su ERP o su punto de venta). |
| `HashSeguridad` | Valor de seguridad que Colfact entrega junto con los dos GUID anteriores. Cópielo tal como se le entregó. |
| `GuidSistemaIntegrado` | El sistema integrado registrado en Colfact, al que se asocia la suscripción de documentos. |

Los demás campos de `SoftwareSeguridad` (`TipoDocumento`, `NumeroDocumento`, `CodigoErp`) se describen en la estructura de cada tipo de documento.

### Cómo valida Colfact estas credenciales

Colfact comprueba, en este orden:

1. Que el emisor (según su identificación, `EmiIdentificacion`) y el sistema integrado (según `GuidSistemaIntegrado`) existan.
2. Que `GuidEmpresa` corresponda al emisor y que este se encuentre activo.
3. Que `GuidOrigen` corresponda a un origen activo de ese emisor.
4. Que `HashSeguridad` sea válido para esa combinación de emisor y origen.

Si una comprobación falla, el documento **no se procesa** y la respuesta indica la causa.

### Errores de autenticación en la emisión

La respuesta lleva `CodResp` = `ERR`. El motivo está en el campo `Detalles`:

| Mensaje en `Detalles` | Causa probable | Qué hacer |
|---|---|---|
| `- No se encontro el Emisor, por favor valida los datos del emisor…` | La identificación del emisor (`EmiIdentificacion`) no está registrada. | Verifique el NIT enviado y que el emisor exista en el ambiente al que apunta. |
| `- No se encontro el Sistema Integrado, por favor valida los datos del sistema integrado…` | El `GuidSistemaIntegrado` no está registrado. | Verifique el valor entregado por Colfact. |
| `El emisor no existe o está inactivo.` | `GuidEmpresa` no corresponde al emisor, o el emisor está inactivo. | Verifique el `GuidEmpresa`; si es correcto, contacte a Colfact. |
| `El origen de transacciones del emisor no existe o está inactivo.` | `GuidOrigen` no corresponde a un origen activo del emisor. | Verifique el `GuidOrigen`; si es correcto, contacte a Colfact. |
| `El origen no ha podido ser autenticado como válido para este emisor.` | `HashSeguridad` no coincide con los GUID enviados. | Copie de nuevo el hash entregado, sin espacios ni saltos de línea. |

Los dos primeros errores se devuelven con `DetalleRespuesta`: `Error en datos de emisor o sistema integrado`. Los tres restantes se devuelven con `DetalleRespuesta`: `El Documento tiene inconvenientes en los datos, por favor revise el detalle`, y pueden acompañarse de otros errores de validación del documento en el mismo campo `Detalles`.

## Consultas de trazabilidad: encabezado `GuidSistemaIntegrado`

En las consultas de trazabilidad, envíe su `GuidSistemaIntegrado` en un encabezado HTTP:

```http
GET /corp/demo/api/Service.svc/GetTransaccion/{CUFE}/{periodo}
GuidSistemaIntegrado: <su GuidSistemaIntegrado>
```

:::info[Encabezado obligatorio]

El encabezado `GuidSistemaIntegrado` es **obligatorio** en todas las consultas de trazabilidad, en el reenvío de correo y en el cargue de PDF y anexos ([`CargarPdf`](/docs/cargar-documentos-externos/cargar-pdf) y [`CargarAnexo`](/docs/cargar-documentos-externos/cargar-anexo)). El documento consultado debe pertenecer al sistema integrado que lo envía: si el encabezado falta o el documento es de otro sistema, la respuesta es la misma que la de un documento que no existe.

:::


Si envía el encabezado con un valor que no corresponde a un sistema integrado registrado, la respuesta es la misma que la de un documento que no existe, sin indicar si el GUID existe. Ver ["No se encontró el documento"](/docs/errores#no-se-encontró-el-documento-en-una-consulta).

## Eventos, recepción y cargue: encabezado `GuidSistemaIntegrado` {#eventos-y-recepcion-encabezado-guidsistemaintegrado}

Los métodos de eventos, recepción y cargue exigen el encabezado `GuidSistemaIntegrado`, que identifica al sistema integrado que llama. El GUID de la empresa se sigue enviando donde cada método lo indica.

- **Eventos de emisión:** [`SincronizarEventosEmision`](/docs/eventos-emision/sincronizar-eventos-emision) y [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision).
- **Último evento por CUFE:** [`EventosCUFE`](/docs/consultas/eventos-cufe).
- **Recepción:** [`ExtraerRecepcion`](/docs/recepcion/extraer-recepcion), [`ExtraerDocumentoRecepcion`](/docs/recepcion/extraer-documento-recepcion) y [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion).
- **Generación de eventos:** [`GenerarEvento`](/docs/recepcion/eventos/generar-evento) y [`GenerarEventosCompletos`](/docs/recepcion/eventos/generar-eventos-completos).
- **XML de eventos:** [`ExtraerXmlEvento`](/docs/recepcion/extraer-xml-evento) y [`ExtraerXmlEventoBase64`](/docs/recepcion/extraer-xml-evento-base64).
- **Cargue:** [`CargarDocumentoByCUFE`](/docs/recepcion/cargue/cargar-documento-by-cufe) y [`ExtraerCargueRecepcion`](/docs/recepcion/cargue/extraer-cargue-recepcion).

Si el encabezado falta o su valor no corresponde a un sistema integrado registrado, el servicio responde HTTP `401` con este cuerpo:

```json
{
  "CodResp": "ERR",
  "DetalleRespuesta": "El encabezado GuidSistemaIntegrado es requerido y debe corresponder a un sistema integrado registrado.",
  "Detalles": "El encabezado GuidSistemaIntegrado es requerido y debe corresponder a un sistema integrado registrado."
}
```

[`GetXmlByCufe`](/docs/consulta-documentos/get-xml-by-cufe) también responde HTTP `401` cuando el valor de `GuidSistemaIntegrado` no corresponde a un sistema integrado registrado; el cuerpo de esa respuesta es distinto del anterior.

## Valores en encabezados, no en la URL {#valores-en-encabezados}

Los datos de identificación (GUID de la empresa o del sistema integrado y el correo de reenvío) viajan en encabezados HTTP. Lo que va en la URL queda registrado en los logs de proxies, balanceadores y servidores intermedios.

| Método | Ruta | Encabezados |
|---|---|---|
| [`ConsultarSuscripcion`](/docs/consultas/suscripciones/consultar-suscripcion) | `ConsultarSuscripcion` | `GuidEmpresa` |
| [`ViewDocumentPackage`](/docs/consultas/suscripciones/view-document-package) | `ViewDocumentPackage` | `GuidSistemaIntegrado` |
| [`ConsultarResolucionList`](/docs/consultas/resoluciones/consultar-resolucion-list) | `ConsultarResolucionList` | `GuidEmpresa` |
| [`ConsultarResolucion`](/docs/consultas/resoluciones/consultar-resolucion) | `ConsultarResolucion/{numeroResolucion}` | `GuidEmpresa` |
| [`ConsultarResolucionPrefijo`](/docs/consultas/resoluciones/consultar-resolucion-prefijo) | `ConsultarResolucionPrefijo/{numeroResolucion}/{prefijo}` | `GuidEmpresa` |
| [`GetDatosAdquirientes`](/docs/consultas/consultar-adquirientes) | `GetDatosAdquirientes/{tipoIdentificacion}/{numeroIdentificacion}` | `GuidEmpresa` |
| [`GetTransaccionbyReenvio`](/docs/consultas/reenvio) | `GetTransaccionbyReenvio/{numeroDocumento}/{periodo}` | `GuidEmpresa`, `Correo`, `GuidSistemaIntegrado` |
| [`SincronizarEventosEmision`](/docs/eventos-emision/sincronizar-eventos-emision) | `SincronizarEventosEmision/{cufe}/{periodo}` | `GuidEmpresa` |

Si falta un encabezado obligatorio, el servicio responde HTTP `400` con `CodResp` = `ERR` y el nombre del encabezado que falta.

## Contraseña de los métodos administrativos

`RegistroEmisor` y `CargarDocumentoRecepcionMasivo` exigen una contraseña de seguridad en el encabezado `password`. Solicítela a Colfact. Si falta o es incorrecta, el método responde `400 Bad Request`.

## Buenas prácticas

- **Use siempre HTTPS.** Nunca envíe credenciales por HTTP.
- **Trate las credenciales como contraseñas.** `GuidEmpresa`, `GuidOrigen`, `HashSeguridad`, `GuidSistemaIntegrado` y `password` se guardan en un gestor de secretos o en variables de entorno del servidor, no en el código fuente.
- **No las incluya en aplicaciones de cliente.** No las incruste en aplicaciones móviles, páginas web ni scripts que el usuario final pueda inspeccionar. Las llamadas a Colfact deben salir de su servidor.
- **No las comparta entre organizaciones ni las publique.** Evite pegarlas en tickets, correos, repositorios públicos, capturas de pantalla o ejemplos de código.
- **No las registre en sus logs.** Si necesita trazabilidad, registre solo el número de documento y el `CodigoTransaccion`.
- **Si sospecha que una credencial quedó expuesta,** avise de inmediato a Colfact para evaluar el reemplazo.

:::warning[Credenciales de ejemplo]

Los valores que aparecen en esta documentación (`xxxxxxxx…`) son marcadores de posición. No funcionan en ningún ambiente.

:::

