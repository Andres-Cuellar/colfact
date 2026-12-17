# Factura electrónica de mandato

Para emitir una factura de mandato se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

:::note[Esta variante todavía no tiene ejemplo JSON]

La página describe los campos que cambian respecto de la [estructura base](/docs/metodos/estructuras/facturas/factura). Todavía no hay un ejemplo JSON completo de esta variante en el sitio. Si va a emitirla, solicite el ejemplo a soporte desde el [portal de la mesa de ayuda](/docs/soporte).

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de venta: `01` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Mandatos bienes: `11` |

## lsDetalleMandantes (`List<DetalleMandanteType>`)

Datos del mandante, únicamente para el tipo de documento mandante.

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `DetSecuencia` | Código de la secuencia del detalle. | Sí | Se relaciona con `DetFacConsecutivo`.<br />Código del detalle (producto o servicio) al que se relaciona el mandante. |
| `ManNombre` | Nombre o razón social del mandante. | Sí | |
| `ManIdentificacion` | Número de identificación del mandante. | Sí | |
| `ManDVIdentificacion` | Dígito de verificación del mandante. | Sí | |
| `ManIdentificador` | Identificación a nivel de línea de si el bien o servicio (B/S) reportado corresponde a un ingreso propio o a un ingreso recibido para terceros. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#mandato-identificador-bs) |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
