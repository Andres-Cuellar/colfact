# Nota crédito sin referencia a factura

Para emitir una nota crédito sin referencia se parte de la [estructura base de la nota crédito](/docs/metodos/estructuras/facturas/notas-credito/nota-credito), con los ajustes que se describen a continuación.

:::warning[Factura que ya tiene aceptación]

Si la factura ya tiene registrado ante la DIAN el evento de **aceptación expresa o tácita**, la DIAN rechaza una nota con referencia a esa factura. En ese caso emita la nota **sin referencia**, con el código de operación `22` (crédito) o `32` (débito), e informe el período de facturación al que afecta (`FacFechaIni` y `FacFechaFin`). La nota con referencia (códigos `20` y `30`) se usa cuando la factura no tiene aceptación (por ejemplo, si no ha sido aceptada o fue rechazada). Colfact no valida esta regla: la decisión la toma la DIAN y el sistema que emite debe corregir y reenviar. Ver [Tipos de operación](/docs/metodos/estructuras/anexos#tipos-de-operacion-nota-credito).

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Nota Crédito: `91` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - No Referenciada: `22` |
| `FacFechaIni` | Fecha de inicio del período de facturación. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |
| `FacFechaFin` | Fecha de finalización del período de facturación. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-30` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#nota-credito) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
