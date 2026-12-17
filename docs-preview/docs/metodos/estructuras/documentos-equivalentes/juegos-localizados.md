# Juegos localizados y no localizados

Para emitir un documento de juegos localizados y no localizados se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `JLN` - Documento de juegos localizados y no localizados |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `32` -  Documento de juegos localizados y no localizados |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Reporte Diario: `321`<br />- Reporte Diario Final: `322` |

## Establecimiento (`JLNEstablecimientoType`)

Beneficios que se otorgan al comprador, como sistema de puntos

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `Direccion` | Dirección de establecimiento o dirección de internet e IP cuando es virtual | Sí |  |
| `DepositoDinero` | Valor de la base o depósito de dinero | Sí |  |
| `InfoJuegos` | Grupo para informar la información de las maquinas autorizadas por COLJUEGOS | Sí | [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/juegos-localizados#JLNInfoJuegosType) |
| `lsValorCredito` | Grupo para informar valor diario crédito de un instrumento de juego | No | Aplica para las maquinas reportadas en el detalle con valor en el subtotal 0. <br /> [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/juegos-localizados#JLNValorCreditoType) |

## InfoJuegos (`JLNInfoJuegosType`) {#JLNInfoJuegosType}

Información de la caja de venta

**Ocurrencia:** 1-N (Obligatorio por lo menos uno)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoJuego` | Tipo de juego – o documento | Sí | Indicar alguno de los literales “Mesa” o “Bingo” “boleta” “fracción” “formulario” |
| `NumeroMaquinas` | Número de instrumentos de juegos | Sí | Indicar los números de máquinas autorizadas por COLJUEGOS por cada tipo de máquina |

## lsValorCredito (`JLNValorCreditoType`) {#JLNValorCreditoType}

Información de la caja de venta

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `SerialMaquina` | Número del serial de la máquina o instrumento de juego con reporte diario crédito | Sí | Indicar el CodigoEstandar de la máquina o instrumento de juego con valor crédito, el cual, en el elemento lsDetalle.PrecioTotal se informa con valor cero (0.00). |
| `ValorCredito` | Valor crédito de la máquina o instrumento de juego | Sí | Valor crédito (sin el símbolo menos (-)) de la máquina o instrumento de juego que para el elemento  lsDetalle.PrecioTotal se informa con valor cero (0.00).<br />El valor debe ser en Pesos Colombianos (COP) |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#juegos-localizados) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
