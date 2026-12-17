# Factura electrónica del sector salud

Para emitir una factura del sector salud se parte de la [estructura base de la factura electrónica](/docs/metodos/estructuras/facturas/factura), con los ajustes que se describen a continuación.

## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Factura de venta: `01` |
| `FacCodOperacion` | Código del tipo de operación del sector salud. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-operacion-sector-salud) |
| `FacFechaIni` | Fecha de inicio del período de facturación. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |
| `FacFechaFin` | Fecha de finalización del período de facturación. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-30` |

## CompradorFactura (`CompradorType`)

Información completa solicitada por la DIAN sobre el adquiriente o comprador. Para el sector salud se adiciona un objeto llamado `Beneficiario`.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `Beneficiario` | Contiene la información del beneficiario. | Sí | Si se incluye, debe tener la estructura de la clase `BeneficiarioType`. |

## Beneficiario (`BeneficiarioType`)

Información completa del beneficiario del servicio de salud.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `BeneficiarioTipoIdentificacion` | Tipo de identificación del beneficiario. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion-del-sector-salud) |
| `BeneficiarioIdentificacion` | Número de identificación del beneficiario. | Sí | |
| `BeneficiarioNombres` | Nombres del beneficiario. | Sí | |
| `BeneficiarioApellidos` | Apellidos del beneficiario. | Sí | |

## SectorSalud (`SectorSaludType`)

Datos adicionales que se requieren para las facturas del sector salud.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `ActoAdminstrativo` | Identificador asignado al acto administrativo. | Sí | Resolución, circular, directriz, etc. |
| `URLAdjuntos` | URL para la descarga de los documentos complementarios a los documentos electrónicos e instrumentos electrónicos. | No | Corresponde a una dirección web donde el emisor dispone de la información complementaria a los documentos electrónicos, que el adquiriente puede ingresar y descargar. |
| `ParametrosUrl` | Se usa para informar características adicionales a la URL informada. | No | Se deben informar las características adicionales con la estructura `NOMBRE_PARAMETRO:VALOR_PARAMETRO`.<br />Si existe más de un parámetro, deben separarse por `;` (punto y coma). |
| `WSReceptor` | Web service informado por el facturador electrónico al adquiriente. | No | El web service se utiliza para la recepción de los eventos que genere el adquiriente. Corresponde a un acuerdo o formalidad entre las partes (emisor y receptor). |
| `ParametrosWS` | Se usa para informar características adicionales o parámetros de conexión del web service. | No | Se deben informar las características adicionales con la estructura `NOMBRE_PARAMETRO:VALOR_PARAMETRO`.<br />Si existe más de un parámetro, deben separarse por `;` (punto y coma). |

## lsUsuarioSalud (`List<UsuarioSaludType>`)

Datos de los usuarios del servicio de salud asociados a la factura.

**Ocurrencia:** 1-N (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `CodigoPrestador` | Código asignado en el Sistema General de Seguridad Social en Salud (SGSSS) a los prestadores de servicios de salud inscritos en el Registro Especial de Prestadores de Servicios de Salud (REPS), o código asignado por el Ministerio de Salud y Protección Social para los laboratorios de salud pública y demás casos de excepción. | Condicional | Obligatorio cuando se facture por usuario o multiusuario. En el caso de otros facturadores electrónicos no inscritos en el REPS, este campo no se diligencia.<br />Valores permitidos: texto. Diligenciar con los valores de la tabla de prestadores de servicios de salud y de la tabla de laboratorios de salud pública. |
| `ModalidadPago` | Modalidad de contratación y de pago pactada. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#modalidad-de-pago-salud) |
| `CoberturaPlanBeneficios` | Entidad responsable de financiar la cobertura o plan de beneficios y de pagar la prestación de los servicios y tecnologías de salud incluidas en la factura de venta. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#cobertura-o-plan-de-beneficios) |
| `NumContrato` | Número del contrato objeto de facturación. | Condicional | Obligatorio cuando exista contrato; en caso contrario va vacío. Se reporta solo si se ha suscrito un contrato que cubra los ítems. |
| `NumPoliza` | Número de la póliza SOAT o de la póliza de planes voluntarios de salud. | Condicional | Obligatorio cuando se trate de atenciones SOAT o de planes voluntarios de salud. Se diligencia en atenciones por accidente de tránsito o por atención como particular con una póliza de salud. En los demás casos no debe diligenciarse (vacío). |

:::info[Condiciones adicionales a la factura electrónica]

1. El período de facturación debe reportarse de forma obligatoria en la sección `EncabezadoData`.
2. El código de operación de las facturas electrónicas debe corresponder a las opciones descritas en `FacCodOperacion`.
3. El campo `CompradorTipoPersona` de `CompradorFactura` debe informarse con el valor `2`, para identificar al comprador como persona natural.
4. Se deben informar nombres y apellidos completos en los datos de `CompradorFactura`.

:::


## lsReferenciasSalud (`List<ReferenciasSaludType>`)

Listado de los documentos electrónicos referenciados del sector salud.

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoRef` | Especifica si la referencia corresponde a una factura electrónica, una nota crédito o un documento de talonario no electrónico. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-referencia-sector-salud) |
| `NumDoc` | Número del documento referenciado. | Sí | Incluye prefijo + consecutivo. |
| `IdentUserSalud` | Identificador del usuario del servicio de salud. El tipo de documento de identificación depende de la tabla del MinSalud. | Sí | Número de documento del usuario.<br />Ruta en el XML: `invoice/UBLExtension[1]/ublExtension[x]/ExtensionContent[1]/CustomTagGeneral[1]/Interoperabilidad[1]/Group[1]/Collection[1]/AdditionalInformation[3]/Value[1]` |
| `IsCUFE` | Especifica si el valor enviado en el campo `CUFE` es un CUFE/CUDE o el ID de autorización DIAN de una factura POS. | Sí | - CUFE/CUDE: `True`<br />- Factura POS: `False` |
| `CUFE` | Código CUFE/CUDE, o ID de autorización DIAN para factura POS, del documento relacionado. | Sí | |
| `FechaFac` | Fecha de emisión del documento referenciado. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |
| `TipoDocumentoCod` | Código del tipo de documento, según tabla. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion-del-sector-salud) |
| `TipoDocumento` | Descripción del tipo de documento, según tabla. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion-del-sector-salud) |
| `RefLines` | Líneas de los documentos referenciados. | No | Listado según el objeto `RefLineType`. |

## RefLines (`List<RefLineType>`)

Listado de líneas de referencia.

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NumDoc` | Número del documento referenciado. | Sí | Incluye prefijo + consecutivo. |
| `IdentUserSalud` | Identificador del usuario del servicio de salud. El tipo de documento de identificación depende de la tabla del MinSalud. | Sí | Número de documento del usuario.<br />Ruta en el XML: `invoice/UBLExtension[1]/ublExtension[x]/ExtensionContent[1]/CustomTagGeneral[1]/Interoperabilidad[1]/Group[1]/Collection[1]/AdditionalInformation[3]/Value[1]` |
| `Valor` | Valor total. | Sí | Corresponde al valor de los recaudos informados. |

## LsAnticipos (`List<AnticipoType>`)

Listado de los anticipos relacionados con la factura.

**Ocurrencia:** 0-N (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacAnticipoSec` | Número de secuencia del anticipo. | Sí | |
| `FacAnticipoTotal` | Total del anticipo. | Sí | |
| `FacAnticipoFecha` | Fecha en que se realizó el pago del anticipo. | Sí | Formato: `aaaa-mm-dd`. |
| `ConcRecaudo` | Identificador del concepto recaudado. | Sí |  [Ver lista](/docs/metodos/estructuras/anexos#concepto-de-recaudo-salud) |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#factura-salud) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
