# Factura electrónica AIU

Para emitir una factura AIU se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de venta: `01` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Servicios AIU: `09` |

## Base del IVA en el ejemplo

En un contrato de construcción de inmuebles, la base del IVA son los honorarios pactados o, si no hay honorarios, la **utilidad** del constructor, y no el valor total del contrato (artículo 1.3.1.7.9 del Decreto 1625 de 2016). El [ejemplo JSON](/docs/ejemplos#factura-aiu) sigue ese caso:

| Línea | Concepto | Valor |
|---|---|---|
| 1 | Costo directo del contrato | 100.000 |
| 2 | Administración (10 %) | 10.000 |
| 3 | Imprevistos (5 %) | 5.000 |
| 4 | Utilidad (5 %), con IVA del 19 % | 5.000 + 950 de IVA |

El impuesto del documento (`LsImpuestos`) y el de la línea de utilidad (`LsDetalleImpuesto`) llevan la misma base, 5.000, y el mismo valor, 950. El total de la factura es 120.950. Los porcentajes y los valores son un ejemplo: ajústelos a las condiciones de su contrato. La base del IVA cambia según el tipo de contrato; por ejemplo, en aseo, vigilancia y empleo temporal la base especial es el AIU completo (artículo 462-1 del Estatuto Tributario). Confirme la base con su contador antes de emitir.

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura-aiu) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
