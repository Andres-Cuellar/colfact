# Documento soporte para no residentes

Para emitir un documento soporte de un proveedor no residente se parte de la [estructura base del documento soporte](/docs/metodos/estructuras/documentos-soporte/documento-soporte), con los ajustes que se describen a continuación.

:::info[Moneda de los valores]

Es importante tener en cuenta que los valores de la información base del documento soporte se informan en pesos colombianos (COP), mientras que los valores de los ajustes descritos a continuación se informan en la moneda extranjera.

:::


## CompradorFactura (`CompradorType`)

Información completa solicitada por la DIAN relacionada con el adquiriente o comprador del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `CompradorTipoPersona` | Código del tipo de persona del comprador. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-persona) |
| `CompradorIdentProcedencia` | Identificador de procedencia de la organización. | Sí | - No residente: `02` |
| `CompradorTipoIdentificacion` | Código del tipo de identificación del comprador. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion) |
| `CompradorIdentificacion` | Número de identificación del comprador. | Sí | |
| `CompradorDVIdentificacion` | Dígito de verificación del comprador. | Condicional | Obligatorio solo si `CompradorTipoPersona` = `1`. |
| `CompradorTipoRegimen` | Código del tipo de régimen del comprador. | No | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-regimen) |
| `CompradorRespFiscal` | Código de la obligación fiscal del comprador. | No | [Ver lista](/docs/metodos/estructuras/anexos#impuestos-del-comprador-documento-soporte) |
| `CompradorImpuesto` | Códigos del detalle tributario del comprador. | No | Si debe agregar más de uno, sepárelos con `;`. [Ver lista](/docs/metodos/estructuras/anexos#impuestos-del-comprador) |
| `CompradorRazonSocial` | Razón social del comprador. | Condicional | Obligatorio solo si `CompradorTipoPersona` = `1`. |
| `CompradorPrimerNombre` | Primer nombre del comprador. | Condicional | Obligatorio solo si `CompradorTipoPersona` = `2`. |
| `CompradorSegundoNombre` | Segundo nombre del comprador. | Condicional | Puede usarse solo si `CompradorTipoPersona` = `2`. |
| `CompradorApellidos` | Apellidos del comprador. | Condicional | Obligatorio solo si `CompradorTipoPersona` = `2`. |
| `CompradorNombreCompleto` | Nombres completos del comprador. | Sí | Nombres completos o razón social del comprador. |
| `CompradorPais` | Código del país de la dirección del comprador. | Sí | Ver códigos [ISO 3166-1 (Alpha-2)](https://www.iso.org/iso-3166-country-codes.html). Ejemplo: `US` = Estados Unidos. |
| `CompradorNombrePais` | Nombre del país de la dirección del comprador. | Sí | |
| `CompradorDepartamento` | Departamento o estado de residencia del comprador. | Sí | |
| `CompradorCodDepartamento` | Código DANE del departamento del comprador. | No |  |
| `CompradorCiudad` | Ciudad de residencia del comprador. | Sí | |
| `CompradorCodCiudad` | Código DANE de la ciudad del comprador. | No |  |
| `CompradorCodPostal` | Código postal del comprador. | No | |
| `CompradorDireccion` | Dirección de residencia del comprador. | No | |
| `CompradorEnviarCorreo` | Indicador de si se debe enviar un correo electrónico de notificación. | Sí | - `True`: sí se envía correo electrónico al comprador<br />- `False`: no se envía correo electrónico al comprador |
| `CompradorTelefonoCont` | Teléfono de contacto del comprador. | No | |
| `CompradorNotaCont` | Nota de contacto del comprador. | No | |
| `CompradorCorreoElectronico` | Correo electrónico del comprador. | Condicional | Obligatorio si `CompradorEnviarCorreo` = `True`. Pueden indicarse varios correos separados por punto y coma (`;`), máximo 5. |

## EncabezadoData (`EncabezadoType`)

Datos generales de la factura.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de factura que se está emitiendo. | Sí | - Documento Soporte No obligado: `05` |
| `FacCodOperacion` | Código del tipo de operación. | Sí | - No residente: `11` |

## TasaCambio (`TasaCambioType`)

Tasa de cambio de la divisa, en caso de usar moneda extranjera.

**Ocurrencia:** 1-1 (Opcional)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `DivDivisaBase` | Divisa base del documento. | Sí | |
| `DivDivisaConversion` | Divisa a la cual se hace la conversión. | Sí | |
| `DivTasaCambio` | Valor de la tasa de cambio entre las divisas. | Sí | |
| `DivFecha` | Fecha en la que se fijó la tasa de cambio. | Sí | Formato: `aaaa-mm-dd`. Ejemplo: `2026-11-01` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#documento-soporte) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
