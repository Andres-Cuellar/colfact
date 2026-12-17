# Factura electrónica de exportación

Para emitir una factura de exportación se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

:::info[Moneda de los valores]

Es importante tener en cuenta que los valores de la información base de la factura electrónica se informan en pesos colombianos (COP), mientras que los valores de los ajustes descritos a continuación se informan en la moneda extranjera.

:::


:::tip[Cómo leer el ejemplo de exportación]

El [ejemplo JSON](/docs/ejemplos#factura-exportacion) muestra una venta de **1.000 USD**. El cuerpo del documento (`InfoMonetarioData`, `LsDetalle`, `LsImpuestos`) va en COP: 1.000 USD × tasa de cambio 4.000 (`TasaCambio.DivTasaCambio`) = 4.000.000 COP. El bloque `Exportacion` repite los totales en la moneda extranjera (`Modena` = `USD`, `TotalFactura` = 1.000,00). La tasa y los valores son de ejemplo: use la tasa vigente de la fecha de su factura.

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de Exportación: `02` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Estándar: `10` |

## lsTerminosEntrega (`List<TermEntregaType>`)

Datos de los términos de entrega.

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `DelId` | Número de la línea. | Sí | |
| `DelTerminos` | Método de pago de los costos de transporte. | No | Se utiliza para indicar cómo se pagan los costos del transporte (por ejemplo, portes debidos o portes pagados). Puede ser un texto libre que entiendan el comprador y el vendedor. |
| `DelCondEntrega` | Condiciones de entrega. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#condiciones-de-entrega) |
| `DelRiesgoPerd` | Texto descriptivo. | No | |

## TasaCambio (`TasaCambioType`)

Tasa de cambio de la divisa, en caso de usar moneda extranjera.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `DivDivisaBase` | Divisa base del documento. | Sí | |
| `DivDivisaConversion` | Divisa a la cual se hace la conversión. | Sí | |
| `DivTasaCambio` | Valor de la tasa de cambio entre las divisas. | Sí | |
| `DivFecha` | Fecha en la que se fijó la tasa de cambio. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |

## Exportacion (`ExportacionType`)

Datos de la exportación, en caso de ser una factura de tipo exportación.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `Responsable` | Nombre del responsable de la transacción. | Sí | |
| `LugarSalida` | Ciudad de salida de la mercancía. | Sí | |
| `MedioTransporte` | Medio de transporte. | Sí | |
| `TipoDocTransporte` | Tipo de documento de transporte. | Sí | |
| `NroDocTransporte` | Número del documento de transporte. | Sí | |
| `Transportadora` | Transportadora. | Sí | |
| `Origen` | Ciudad de origen de la mercancía. | Sí | |
| `Destino` | Ciudad o país de destino de la mercancía. | Sí | |
| `TerminoPago` | Término de pago. | Sí | |
| `Seguro` | Nombre del seguro contratado para la operación. | Sí | |
| `Observaciones` | Observaciones, si dan lugar. | Sí | |
| `ValorBrutoSinImpuestos` | Valor bruto antes de impuestos en la moneda diferente a pesos colombianos (COP). | Sí | |
| `Modena` | Código de la divisa diferente de COP. | Sí | |
| `SubTotal` | Subtotal de la factura en moneda extranjera. | Sí | |
| `TotalDescuentosDetalle` | Total de descuentos aplicados al detalle de la factura en moneda extranjera. | Sí | |
| `TotalRecargosDetalle` | Total de recargos aplicados al detalle de la factura en moneda extranjera. | Sí | |
| `TotalBruto` | Total del valor bruto antes de impuestos en moneda extranjera. | Sí | |
| `TotalIVA` | Total del IVA en moneda extranjera. | Sí | |
| `TotalINC` | Total del INC en moneda extranjera. | Sí | |
| `TotalBolsa` | Total del impuesto a las bolsas en moneda extranjera. | Sí | |
| `TotalOtroImpuesto` | Total de otros impuestos aplicados en moneda extranjera. | Sí | |
| `TotalImpuestos` | Total de impuestos en moneda extranjera. | Sí | |
| `TotalNeto` | Total del valor neto en moneda extranjera. | Sí | |
| `TotalDescuentos` | Total del valor de descuentos a la factura en moneda extranjera. | Sí | |
| `TotalRecargos` | Total del valor de recargos a la factura en moneda extranjera. | Sí | |
| `TotalFactura` | Total del valor de la factura en moneda extranjera. | Sí | |
| `TotalReteFuente` | Total de retefuente en moneda extranjera. | Sí | |
| `TotalReteIva` | Total de reteiva en moneda extranjera. | Sí | |
| `TotalReteIca` | Total de reteica en moneda extranjera. | Sí | |
| `TotalAnticipos` | Total del valor de anticipos en moneda extranjera. | Sí | |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura-exportacion) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
