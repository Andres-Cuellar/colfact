# Factura electrónica de compra o venta de divisas

Para emitir una factura de compra o venta de divisas se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de venta: `01` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Compra de divisas: `15`<br />- Venta de divisas: `16` |

## DebidaDiligencia (`DebidaDiligenciaType`)

Información de la debida diligencia aplicada al cliente en operaciones de compra y venta de divisas.

**Ocurrencia:** 1-1 (Obligatorio si `FacCodOperacion` = `15` o `16`)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `CodDiligencia` | Código del tipo de debida diligencia aplicada al cliente. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#debida-diligencia-del-cliente) |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del ejemplo JSON de la [compra de divisas](/docs/ejemplos#factura-compra-divisas) o de la [venta de divisas](/docs/ejemplos#factura-venta-divisas) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
