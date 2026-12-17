# Nota crédito de documento equivalente

Para emitir una nota crédito de documento equivalente se parte de la [estructura base de la nota de ajuste a documentos equivalentes](/docs/metodos/estructuras/documentos-equivalentes/notas-ajuste/nota-ajuste-base), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Estos datos serán usados para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Código del tipo de documento enviado. | Sí | - Nota Crédito de Documento Equivalente: `NCD` |

## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Nota Crédito de Documento Equivalente: `94` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | [Ver lista de tipos de operación](/docs/metodos/estructuras/anexos#codigo-de-operacion-ajustes-equivalentes) |

## ReferenciaFactura (`ReferenciaType`)

Datos de la factura referenciada en la nota crédito.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `ConceptoNota` | Concepto de la nota crédito. | Sí | [Ver lista de conceptos](/docs/metodos/estructuras/anexos#conceptos-de-notas-de) |
| `DescNatCorreccion` | Descripción de la naturaleza de la corrección. | Condicional | Obligatorio solo si `ConceptoNota` tiene algún valor. |
| `NumeroFactura` | Número de la factura modificada. | Sí | Número de la factura a la que se aplica esta nota. |
| `CufeFactura` | CUFE de la factura modificada. | Sí | CUFE de la factura a la que se aplica esta nota. |
| `FechaFactura` | Fecha de emisión de la factura modificada. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#nota-ajuste-credito-equivalente) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
