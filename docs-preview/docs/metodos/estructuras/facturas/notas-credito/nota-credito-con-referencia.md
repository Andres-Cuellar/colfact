# Nota crédito con referencia a factura

Para emitir una nota crédito con referencia se parte de la [estructura base de la nota crédito](/docs/metodos/estructuras/facturas/notas-credito/nota-credito), con los ajustes que se describen a continuación.

:::warning[Factura que ya tiene aceptación]

Si la factura ya tiene registrado ante la DIAN el evento de **aceptación expresa o tácita**, la DIAN rechaza una nota con referencia a esa factura. En ese caso emita la nota **sin referencia**, con el código de operación `22` (crédito) o `32` (débito), e informe el período de facturación al que afecta (`FacFechaIni` y `FacFechaFin`). La nota con referencia (códigos `20` y `30`) se usa cuando la factura no tiene aceptación (por ejemplo, si no ha sido aceptada o fue rechazada). Colfact no valida esta regla: la decisión la toma la DIAN y el sistema que emite debe corregir y reenviar. Ver [Tipos de operación](/docs/metodos/estructuras/anexos#tipos-de-operacion-nota-credito).

:::


## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Nota Crédito: `91` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Referenciada: `20` |

## ReferenciaFactura (`ReferenciaType`)

Datos de la factura referenciada en la nota crédito.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `ConceptoNota` | Concepto de la nota crédito. | Sí | [Ver lista de conceptos](/docs/metodos/estructuras/anexos#conceptos-de-nota-credito) |
| `DescNatCorreccion` | Descripción de la naturaleza de la corrección. | Condicional | Obligatorio solo si `ConceptoNota` tiene algún valor. |
| `NumeroFactura` | Número de la factura modificada. | Sí | Número de la factura a la que se aplica esta nota. |
| `CufeFactura` | CUFE de la factura modificada. | Sí | CUFE de la factura a la que se aplica esta nota. |
| `FechaFactura` | Fecha de emisión de la factura modificada. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |

## Ejemplo mínimo

Nota crédito de anulación total de la factura de ejemplo de [Primeros pasos](/docs/primeros-pasos). Reemplace cada valor entre `<` y `>`:

```json title="nota-credito-minima.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NCR",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "<prefijo + consecutivo de la nota crédito, por ejemplo NC1>",
      "CodigoErp": "<identificador único de la nota crédito en su sistema>",
      "ClaveTecnica": "<ClaveTecnica de la resolución>"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT sin dígito de verificación>",
      "EmiDVIdentificacion": "<dígito de verificación>"
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorPrimerNombre": "CONSUMIDOR FINAL",
      "CompradorApellidos": "",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorEnviarCorreo": false
    },
    "EncabezadoData": {
      "FacTipoFactura": "91",
      "FacCodOperacion": "20",
      "FacFechaHoraFactura": "2026-11-19 10:30:00"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "10000.00",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "10000.00",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "11900.00",
      "FacTotalFactura": "11900.00"
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulación de la factura",
      "NumeroFactura": "<número de la factura que se anula>",
      "CufeFactura": "<CUFE de la factura que se anula>",
      "FechaFactura": "<aaaa-mm-dd de la factura que se anula>"
    },
    "LsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10000.00",
        "Porcentaje": "19.0",
        "ValorImpuesto": "1900.00",
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "PROD1",
        "CodigoEstandar": "PROD1",
        "Codificacion": "999",
        "Descripcion": "Producto de prueba",
        "Cantidad": "2",
        "UnidadMedida": "94",
        "PrecioUnitario": "5000.00",
        "PrecioSinImpuestos": "10000.00",
        "PrecioTotal": "11900.00"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10000.00",
        "Porcentaje": "19.0",
        "ValorImpuesto": "1900.00",
        "Redondeo": "0.00"
      }
    ]
  }
}
```

:::info[Antes de enviarla]

- `FacFechaHoraFactura` debe ser la fecha y hora actuales de Colombia. Vea [`CAD09e`](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma).
- `CufeFactura` y `NumeroFactura` deben corresponder a una factura aceptada por la DIAN.
- Los montos de la nota deben corresponder a lo que se anula. Aquí se anula la factura completa.
- Este ejemplo no incluye el bloque `AutorizacionFactura`. Si la estructura base de la nota crédito lo exige para su resolución, agréguelo.

:::


## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#nota-credito) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
