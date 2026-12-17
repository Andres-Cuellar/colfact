# Servicios públicos domiciliarios

Para emitir un documento expedido para los servicios públicos domiciliarios se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `SPD` - Documento de servicios públicos domiciliarios |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `60` - Documento Expedido para los servicios publicos |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - Facturación normal: `601`<br />- Facturación en sitio: `602` |

## SPDFactura (`SPDFacturaType`)

Información propia del documento de servicios públicos domiciliarios.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NroReferenciaPago` | Corresponde a la referencia de pago del servicio publico | Sí |  |
| `FechaLimitePago` | Corresponde a la fecha limite o vencimiento del pago del servicio publico | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-12-01` |
| `ExtensionServicio` | Corresponde a los datos del servicio publico domiciliario (Lista) | Sí | [Ver SPDExtensionServicioType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDExtensionServicioType) |
| `ExtensionOtraEmpresa` | Corresponde a los datos del servicio publico domiciliario de recaudo de un tercero (Lista) | Sí | [Ver SPDExtensionServicioType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDExtensionServicioType) |

## Extensión del servicio

`ExtensionServicio` y `ExtensionOtraEmpresa` usan la misma estructura (`SPDExtensionServicioType`); `ExtensionOtraEmpresa` aplica al recaudo de un tercero.

### ExtensionServicio y ExtensionOtraEmpresa (`SPDExtensionServicioType`) {#SPDExtensionServicioType}

Información de los prestadores de servicios publicos

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NombreServicio` | Nombre del servicio prestado | Sí |  |
| `EmpresaEmite` | Nombre de la empresa que emite la factura SPD | Sí |  |
| `EmpresaRecauda` | Nombre de la empresa que recauda | Sí |  |
| `Servicio_SPD` | Estructura de datos con la información del servicio prestado (Lista) | Sí | [Ver SPDServicioType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDServicioType) |

### Servicio_SPD (`SPDServicioType`) {#SPDServicioType}

En este grupo se detalla la información del servicio publico que no se muestra a nivel de item

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `ContratoSPD` | Numero de contrato del SPD | Sí |  |
| `FechaContrato` | fecha del contrato SPD | Sí |  |
| `NotaContrato` | Listado de notas adicionales (Lista) | No | Es un listado de string |
| `Tercero` | Información del tercero | Sí | Aplica solo para ExtensionOtraEmpresa<br />[Ver SPDTerceroType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDTerceroType) |
| `Suscriptor` | Información del Suscriptor | Sí | [Ver SPDSuscriptorType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDSuscriptorType) |
| `SuscriptorConsumo` | Información del consumo (Lista) | Sí | [Ver SPDConsumoType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDConsumoType) |

### Tercero (`SPDTerceroType`) {#SPDTerceroType}

Información de la caja de venta

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `tipoIdentificacionTercero` | Tipo de identificacion del tercero | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion) |
| `identificacionTercero` | Numero de identificacion del tercero | Sí |  |
| `dvIdentificacionTercero` | Digito de verificacion del tercero | Condicional | `tipoIdentificacionTercero`: 31 |
| `nombreTercero` | Nombre del tercero | Sí |  |

### Suscriptor (`SPDSuscriptorType`) {#SPDSuscriptorType}

Grupo para informar los datos del suscriptor y/o usuario del servicio prestado por parte de un tercero.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NombreSuscriptor` | Nombre del Suscriptor | Sí |  |
| `DireccionSuscriptor` | Direccion del Suscriptor | Sí |  |
| `DirAdicionalSuscriptor` | Direccion adicional del suscriptor | Sí |  |
| `CiudadSuscriptor` | Nombre de la Ciudad de residencia del Suscriptor | Sí |  |
| `DepartamentoSuscriptor` | Nombre del departamento de residencia del suscriptor | Sí |  |
| `EstratoSuscriptor` | Estrato del Suscriptor | Sí | [Ver lista](/docs/metodos/estructuras/anexos#estrato) |
| `EmailSuscriptor` | Correo electrónico del suscriptor | Sí |  |

### SuscriptorConsumo (`SPDConsumoType`) {#SPDConsumoType}

Grupo para informar valores del servicio que no sean expresados a nivel de línea de producto

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `CicloConsumo` | Campo para informar el ciclo o cantidad del servicio facturado. | Sí |  |
| `UndTiempoCicloConsumo` | Corresponde al ciclo de facturación de cada empresa de servicios públicos. Ejemplo: Mes, Trimestral, Anual. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#periodicidad) |
| `NotaConsumo` | Listado de notas adicionales  (Lista) | No | Es un listado de string |
| `Servicio` | Grupo para informar el servicio facturado (Lista) | Sí |  |

### Servicio (`SPDMedidasConsumoType`)

Grupo para informar el servicio facturado de las empresas de servicios públicos

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TotalConsumo` | Cantidad medida total | Sí |  |
| `UndConsumo` | Unidad de medida de la medida total | Sí |  |
| `ValorTotalConsumo` | Valor total del servicio consumido, incluyendo debitos (subsidios y/o beneficios) y creditos (recargos bajo cualquier concepto) | Sí |  |
| `CantidadConsumo` | Cantidad de unidades del consumo | Sí |  |
| `UndCantConsumo` | Unidad de medida de la cantidad de consumo | Sí |  |
| `VlrParcialConsumo` | Valor parcial del consumo, sin aplicar debitos y creditos. | Sí |  |
| `DescuentosCargosConsumo` | Listado de descuentos y/o recargos aplicados (Lista) | Sí | [Ver SPDDescuentosCargosType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDDescuentosCargosType) |
| `VlrUnitario` | Valor por unidad del producto o servicio | Sí |  |
| `CantidadReal` | Cantidad real sobre la cual se aplica el precio | Sí |  |
| `UnidadReal` | Unidad de medida de la cantidad real | Sí |  |
| `Medidor` | Grupo para informar la lectura del contador (Lista) | Sí | [Ver SPDMedidorType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDMedidorType) |
| `HistoricoConsumo` | Grupo de elemento para Información del histórico del consumo del servicio en lo Ultimos meses | Sí | [Ver SPDHistoricoConsumoType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDHistoricoConsumoType) |
| `Residuos` | Grupo de elementos para informar residuos del periodo facturado. (Lista) | Sí | [Ver SPDResiduosType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDResiduosType) |
| `AcuerdosPago` | Grupo para informar acuerdos de pago (Lista) | Sí | [Ver SPDRAcuerdosPagoType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDRAcuerdosPagoType) |

### DescuentosCargosConsumo (`SPDDescuentosCargosType`) {#SPDDescuentosCargosType}

Grupo para informar los descuentos y recargos aplicados

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `isCargo` | Especifica si se trata de un débito (descuento o subsidio) o un recargo | Sí | `True` - Recargo<br />`False` - Descuento |
| `Razon` | Texto con la descripción del descuento o recargo | Sí |  |
| `Valor` | Valor del descuento o recargo | Sí |  |

### Medidor (`SPDMedidorType`) {#SPDMedidorType}

Grupo para informar la lectura del contador

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `datosMedidor` | Datos del medidor, Campo de texto libre para informar el los datos del medidor, como por ejemplo la referencia y serial | Sí |  |
| `unidMedida` | Unidad de medida de la lectura | Sí |  |
| `fechaLecturaAnterior` | Fecha de lectura anterior del medidor | Sí |  |
| `cantidadLecturaAnterior` | Unidades de la lectura anterior del medidor | Sí |  |
| `fechaLecturaActual` | Fecha actual de lectura del medidor | Sí |  |
| `cantidadLecturaActual` | unidades obtenidas en la lectura del medidor | Sí |  |
| `metodoLectura` | Método de lectura del medidor | Sí |  |
| `duracionServicio` | Duracion del servicio sobre el periodo facturado. | Sí |  |
| `unidMedidaDuracionServicio` | Unidad de medida de la duracion del servicio | Sí | [Ver lista](/docs/metodos/estructuras/anexos#unidades-de-medida) |

### HistoricoConsumo (`SPDHistoricoConsumoType`) {#SPDHistoricoConsumoType}

Grupo de elemento para Información del histórico del consumo del servicio en lo Ultimos meses

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `pagoAnterior` | Campo para informar el pago anterior | Sí |  |
| `consumoMensual` | Grupo de elemento para Información del historico de valores facturados Ultimos 6 meses (Lista) | Sí | [Ver SPDConsumoMensualType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDConsumoMensualType) |
| `promConsumo` | promedio de unidades consumida | Sí |  |
| `unidCodigo` | Código de la unidad de medida del promedio | Sí |  |

### consumoMensual (`SPDConsumoMensualType`) {#SPDConsumoMensualType}

Grupo de elemento para Información del histórico del consumo del servicio en lo Ultimos meses

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `unidMedida` | Unidad de medida de los consumos mensuales | Sí |  |
| `cantidadConsumido` | Cantidad de unidades consumidas | Sí |  |
| `fechaInicial` | Fecha inicial del periodo facturado | Sí | Formato: `aaaa-mm-dd` <br />Ejemplo: `2026-11-01` |
| `fechaFinal` | Fecha Final del periodo facturado | Sí | Formato: `aaaa-mm-dd` <br />Ejemplo: `2026-11-30` |
| `diasFacturados` | Numero de dias facturados | Sí |  |
| `pagoMensual` | Monto a pagar | Sí |  |

### Residuos (`SPDResiduosType`) {#SPDResiduosType}

Grupo de elementos para informar residuos del periodo facturado.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `HistoricoResiduos` | Grupo de elementos para informar el histórico de residuos del periodo facturado (Lista) | Sí | [Ver SPDHistoricoResiduosType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDHistoricoResiduosType) |
| `ToneladasResiduos` | Grupo para informar toneladas por suscriptor por mes. (Lista) | Sí | [Ver SPDToneladasMesType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDToneladasMesType) |

### HistoricoResiduos (`SPDHistoricoResiduosType`) {#SPDHistoricoResiduosType}

Grupo de elementos para informar residuos del periodo facturado.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `cantResiduosTotales` | Campo para informar la cantidad de Residuos aprovechables y no aprovechables | Sí |  |
| `unidResiduos` | Código de la unidad de residuos | Sí |  |
| `periodo` | Grupo de elementos para informar el periodo de Residuos aprovechables y no aprovechables (Lista) | Sí | [Ver SPDPeriodoHistoricoType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDPeriodoHistoricoType) |

### periodo (`SPDPeriodoHistoricoType`) {#SPDPeriodoHistoricoType}

Grupo de elementos para informar residuos del periodo facturado.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `cantResiduosTotal` | Corresponde a la cantidad de Residuos Usable y NotUsable | Sí |  |
| `fechaInicial` | Fecha de generación del contenedor | Sí |  |
| `fechaFinal` | Fecha de fin de recolección del contenedor | Sí |  |

### ToneladasResiduos (`SPDToneladasMesType`) {#SPDToneladasMesType}

Grupo de elementos para informar residuos del periodo facturado.

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `unidMedida` | Unidad de medida de los residuos | Sí |  |
| `residuosNoAprovechables` | Campo para informar el total de residuos no aprovechables | Sí |  |
| `limpiezaBarrido` | Campo para informar el total de residuos no aprovechables | Sí |  |
| `limpiezaUrbana` | Campo para informar el total Limpieza urbana | Sí |  |
| `residuosInutiles` | Campo para informar el total se residuos inutiles | Sí |  |

### AcuerdosPago (`SPDRAcuerdosPagoType`) {#SPDRAcuerdosPagoType}

Grupo para informar acuerdos de pago

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FinanciacionDeuda` | Grupo utilizado para financiaciones de la deuda de la factura de SPD. (Lista) | Sí | [Ver SPDFinanciacionType](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos#SPDFinanciacionType) |

### FinanciacionDeuda (`SPDFinanciacionType`) {#SPDFinanciacionType}

Grupo para informar acuerdos de pago

**Ocurrencia:** 0-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `nroContrato` | Campo para informar numero del contrato del servicio facturado | Sí |  |
| `nombreServicio` | Campo para informar nombre del producto | Sí |  |
| `descripcionServicio` | Campo para informar Descripción Del Producto | Sí |  |
| `cuotasPagar` | Campo para informar cuotasAPagar | Sí |  |
| `cuotasPagadas` | Campo para informar cuotas Pagadas | Sí |  |
| `porcIntereses` | Tarifa de los intereses | Sí |  |
| `SaldoPagar` | Campo para informar Saldo a pagar | Sí |  |
| `nroCuotaPagar` | Campo para informar numero de cuota a cancelar | Sí |  |
| `vlrCuotaPagar` | Campo para informar valor de la cuota a pagar | Sí |  |
| `descuento` | Campo para informar descuentos | Sí |  |
| `saldoFavor` | Campo para informar saldos a favor de acuerdos de pago | Sí |  |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#spd) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
