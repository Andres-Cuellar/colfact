# Registro de documentos con tirilla (SetDocumentTir)

El método `SetDocumentTir` reporta un documento electrónico a Colfact con el mismo procesamiento de [`SetDocument`](/docs/metodos/set-document) y, además, **devuelve siempre en la misma respuesta** la representación gráfica de la factura en formato tirilla, codificada en Base64.

Está pensado para sistemas de punto de venta (POS) que necesitan entregar la tirilla al cliente en el momento de la venta, sin esperar a que el documento sea procesado ni hacer una consulta posterior.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SetDocumentTir`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `SetDocumentTir` |

## Parámetros de entrada

El cuerpo de la solicitud es el mismo de [`SetDocument`](/docs/metodos/set-document): un objeto `Documento` con la información del documento electrónico. Consulte esa página para la estructura, los campos obligatorios y las validaciones aplicables.

## Estructura de la respuesta

Devuelve un objeto [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype), con los mismos campos que `SetDocument`. La diferencia es el campo `PDFBase64`:

| Campo | `SetDocument` | `SetDocumentTir` |
|---|---|---|
| `PDFBase64` | No se devuelve. | Se devuelve con la tirilla de la factura en Base64. |

El Base64 recibido en `PDFBase64` debe decodificarse en el sistema POS para imprimirlo o mostrarlo.

## Tipos de documento

La tirilla se genera **solo para facturas** (`TipoDocumento` = `FAC`) y **documentos equivalentes POS** (`TipoDocumento` = `POS`). Si envía otro tipo de documento (nota crédito, nota débito, documento soporte, nómina, etc.), el documento se procesa igual que con [`SetDocument`](/docs/metodos/set-document) y `PDFBase64` se devuelve vacío.

## Consideraciones importantes

- La tirilla se genera en el momento de la recepción, **antes de la validación de la DIAN**. Por esa razón no incluye la fecha de validación del documento.
- La recepción del documento no confirma su aceptación por la DIAN. Consulte el estado con [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion) o con los demás métodos de consulta.
- Envíe el encabezado `GuidSistemaIntegrado` en las consultas posteriores. Ver [Autenticación](/docs/autenticacion).
- Si el documento no supera las validaciones, la respuesta devuelve `CodResp` con `ERR` y no incluye la tirilla.

## Fechas en la tirilla

- Las fechas opcionales que se envíen vacías (por ejemplo, `FacFechaIni` y `FacFechaFin`, el periodo de facturación) se aceptan y la tirilla las omite.
- Las fechas enviadas deben usar uno de estos formatos: `yyyy-MM-dd`, `yyyy-MM-dd HH:mm:ss`, `yyyy-MM-ddTHH:mm:ss` o `yyyy-MM-ddTHH:mm:ss.fffZ`.
- Si una fecha tiene un formato inválido, la respuesta devuelve `CodResp` con `ERR` y en `DetalleRespuesta` indica el campo exacto y el valor recibido, por ejemplo: `El campo EncabezadoData.FacFechaIni no tiene un formato de fecha válido (valor recibido: 'xx')`. En este caso el documento **no se registra**: corrija el campo y vuelva a enviarlo.

## Si la tirilla no se puede generar

Si el documento se recibe correctamente pero no es posible generar la tirilla, la respuesta devuelve `CodResp` con `OK`, `PDFBase64` vacío y una advertencia al final de `Detalles` (`Advertencia tirilla: ...`). El documento **sí fue registrado y se procesa normalmente**, así que no lo reenvíe: de hacerlo, se duplicaría. Consulte su estado con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion).

## Contenido de la tirilla

`PDFBase64` contiene un archivo PDF codificado en Base64. La tirilla incluye el CUFE del documento y el código QR de la DIAN, que Colfact calcula en el momento de la recepción. El código QR también se devuelve por separado en `Base64QR`.

Para guardar la tirilla como archivo:

```bash
curl -s -X POST "https://micro.conexusit.com/corp/demo/api/Service.svc/SetDocumentTir" \
  -H "Content-Type: application/json" \
  -d @documento-equivalente-pos.json > respuesta.json

jq -r '.SetDocumentTirResult.PDFBase64' respuesta.json | base64 -d > tirilla.pdf
```

## Si la DIAN rechaza el documento después de entregar la tirilla

La tirilla se entrega antes de que la DIAN valide el documento, así que **no es una prueba de aceptación**: el CUFE y el código QR impresos corresponden a un documento que todavía puede ser rechazado.

1. Consulte el estado con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion) hasta que la DIAN responda. Ver [Ciclo de vida de un documento](/docs/ciclo-de-vida).
2. Si el documento queda rechazado, corrija las causas con los [rechazos frecuentes de la DIAN](/docs/errores#rechazos-frecuentes-de-la-dian) y reenvíe el documento corregido desde su sistema. Colfact no lo corrige ni lo reenvía.
3. Una tirilla ya entregada de un documento rechazado no tiene validez como factura electrónica. Su sistema debe decidir cómo informar al cliente.

## Ejemplo de solicitud

El cuerpo es el de [`SetDocument`](/docs/metodos/set-document). Puede partir del ejemplo de documento equivalente POS de la página [Ejemplos](/docs/ejemplos) (`documento-equivalente-pos.json`) y cambiar solo la ruta.

## Ejemplo de respuesta

La respuesta tiene la misma estructura que la de [`SetDocument`](/docs/metodos/set-document#estructura-de-la-respuesta), con `PDFBase64` lleno. Los valores entre `<...>` son marcadores.

```json
{
  "SetDocumentTirResult": {
    "CodQR": "<texto para el código QR del documento>",
    "Base64QR": "<imagen del código QR en base64>",
    "CodResp": "OK",
    "CodigoTransaccion": "<CUFE del documento>",
    "NumeroTransaccion": "SETT0000001",
    "DetalleRespuesta": "...",
    "Detalles": "...",
    "IdTransaccion": "<identificador interno de la transacción>",
    "PDFBase64": "<PDF de la tirilla codificado en Base64>",
    "Proceso": [
      {
        "Order": 1,
        "Proceso": "RECIB",
        "Mensaje": "...",
        "FechaHoraAccion": "<fecha y hora del evento>"
      }
    ],
    "Suscripciones": null,
    "EmailEstado": null,
    "TipoTransaccion": "RECIB",
    "XML": null,
    "FechaValidacion": "<fecha y hora de recepción>"
  }
}
```

Si la tirilla no se pudo generar, `CodResp` sigue en `OK` (el documento sí fue recibido), `PDFBase64` llega vacío y `Detalles` incluye un texto que empieza por `Advertencia tirilla:`. En ese caso consulte el documento con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion).

## Siguientes pasos

- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
- Reenvíe el documento al cliente por correo: [Reenvío](/docs/consultas/reenvio).
