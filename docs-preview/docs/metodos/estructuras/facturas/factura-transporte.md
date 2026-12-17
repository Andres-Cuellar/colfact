# Factura electrónica de transporte de carga

Para emitir una factura de transporte de carga se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

:::note[Esta variante todavía no tiene ejemplo JSON]

La página describe los campos que cambian respecto de la [estructura base](/docs/metodos/estructuras/facturas/factura). Todavía no hay un ejemplo JSON completo de esta variante en el sitio. Si va a emitirla, solicite el ejemplo a soporte desde el [portal de la mesa de ayuda](/docs/soporte).

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de venta: `01` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Transporte: `12` |

## lsDetalleTransporteCarga (`List<DetalleTransporteCargaType>`)

Información referente al sector de transporte de carga. Se deben reportar mínimo 3 valores por cada ítem.

**Ocurrencia:** 0-N (Opcional). Obligatorio si `FacCodOperacion` = `12`.

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `DetSecuencia` | Código de la secuencia del detalle. | Sí | Se relaciona con `DetFacConsecutivo`.<br />Código del detalle (producto o servicio). |
| `TraIdentificador` | Código de identificación a nivel de línea de si el bien o servicio (B/S) reportado corresponde o no a una línea registrada en el RNDC. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#transporte-identificador-b-s) |
| `TraConcepto` | Concepto o valor del documento a reportar. | Sí | Se debe informar la descripción que corresponda al código enviado en `TraIdentificador`:<br />- Si es `0`: `Servicio adicional`<br />- Si es `1`: `Remesa de transporte registrada en el RNDC` |
| `TraValor` | Número del documento o radicación a reportar. | Sí | |
| `TraCantidad` | Cantidad del bien. | No | Se debe informar la cantidad real entregada de la mercancía de la remesa. |
| `TraUniMedida` | Unidad de medida de la cantidad del bien. | No | [Ver lista](/docs/metodos/estructuras/anexos#transporte-unidades-de-medida) |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
