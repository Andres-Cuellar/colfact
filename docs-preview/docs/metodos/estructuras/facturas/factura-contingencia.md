# Factura electrónica de contingencia

Para emitir una factura de contingencia se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

:::note[Esta variante todavía no tiene ejemplo JSON]

La página describe los campos que cambian respecto de la [estructura base](/docs/metodos/estructuras/facturas/factura). Todavía no hay un ejemplo JSON completo de esta variante en el sitio. Si va a emitirla, solicite el ejemplo a soporte desde el [portal de la mesa de ayuda](/docs/soporte).

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-factura-contigencia) |
| `FacCodOperacion` | Código del tipo de operación. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-operacion-facturacion) |
| `FacRefContingencia` | Prefijo y número del documento referenciado. | Sí |  |
| `FacTipoRefContingencia` | Identificador del tipo de referencia. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-contingencia) |
| `FacFechaContingencia` | Fecha de la emision del documento contingencia. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
