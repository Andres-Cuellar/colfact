# Transporte terrestre de pasajeros

Para emitir un documento de transporte terrestre de pasajeros se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `TTD` - Documento de transporte terrestre de pasajeros |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `35` - Documento de Transporte Terrestre de pasajeros |
| `FacCodOperacion` | Código del tipo de operación. | Sí | Debe ser el valor `10` |

## TTDFactura (`TTDFacturaType`)

Información Adicional del Ticket

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TTDTipoOperacion` | Informar el modo de transporte o tipo de operación. | Sí |  |
| `TTDIDVehiculo` | Informar el ID del vehiculo o medio de transporte | Sí |  |
| `TTDMedioTransporte` | Informar sobre el medio de transporte | Sí |  |
| `TTDLugarOrigen` | Informar sobre el lugar de origen | Sí |  |
| `TTDLugarDestino` | Informar sobre el lugar de Destino | Sí |  |
| `TTDInformacionAdquirientes` | Lista de la información de los pasajeros o adquirientes | Sí | [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/transporte-pasajeros#TTDInformacionAdquirientesType) |

## TTDInformacionAdquirientes (`TTDInformacionAdquirientesType`) {#TTDInformacionAdquirientesType}

Información de los Pasajeros o Adquirientes

**Ocurrencia:** 1-N (Obligatorio por lo menos uno)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TTDAdquirienteTipoIdentificacion` | Código del tipo de identificación del adquiriente o pasajeros. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-identificacion) |
| `TTDAdquirienteIdentificacion` | Número de identificación del pasajero o Adquiriente | Sí |  |
| `TTDAdquirienteDVIdentificacion` | Digito de Verificacion del pasajero o Adquiriente | Condicional | Obligatorio solo si `TTDAdquirienteTipoIdentificacion` = `31`. |
| `TTDAdquirienteRazonSocial` | Razón social o Nombre Completo del pasajero o Adquiriente | Sí |  |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#transporte-pasajeros) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
