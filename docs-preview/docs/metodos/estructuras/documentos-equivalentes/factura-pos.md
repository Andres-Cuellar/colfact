# Documento equivalente POS

Para emitir una factura POS (tiquete de máquina registradora con sistema P.O.S.) se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí |  `POS` - Documento equivalente POS |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `20` - Documento equivalente POS |
| `FacCodOperacion` | Código del tipo de operación. | Sí | Debe ser el valor `10` |

## BeneficioComprador (`BeneficioCompradorType`)

Beneficios que se otorgan al comprador, como sistema de puntos.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `BeneficioCodigo` | Código del comprador (documento de identidad). | Sí | |
| `BeneficioNombreCompleto` | Nombres y apellidos del comprador. | Sí | |
| `BeneficioPuntos` | Cantidad de puntos acumulados por el comprador. | Sí | |

## CajaVenta (`CajaVentaType`)

Información de la caja de venta.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `CajaVentaPlaca` | Placa de inventario de la caja. | Sí | |
| `CajaVentaUbicacion` | Ubicación de la caja (por ejemplo, almacén). | Sí | |
| `CajaVentaCajero` | Nombres y apellidos del cajero o vendedor. | Sí | |
| `CajaVentaTipo` | Tipo de caja. | Sí | |
| `CajaVentaCodigo` | Código de la venta. | Sí | |
| `CajaVentaSubtotal` | Valor del subtotal de la venta. | Sí | |

## AutorizacionFactura (`AutorizacionType`)

Información de la resolución y autorización de la DIAN.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `AutFechaInicio` | Fecha de inicio de la autorización de la secuencia del documento. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-01-01` |
| `AutFechaFinal` | Fecha de fin de la autorización de la secuencia del documento. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2027-12-31` |
| `AutNumAutorizacion` | Número de autorización de la secuencia del documento. | Sí | |
| `AutPrefijo` | Prefijo de la secuencia del documento. | Sí | |
| `AutSecuenciaInicio` | Número inicial de la secuencia del documento. | Sí | |
| `AutSecuenciaFinal` | Número final de la secuencia del documento. | Sí | |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#documento-equivalente-pos) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
