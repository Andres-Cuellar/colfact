# Boleta de ingreso a cine

Para emitir una boleta de ingreso a cine se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `BIC` - Boleta de ingreso a cine |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `25` - Boleta de ingreso a cine |
| `FacCodOperacion` | Código del tipo de operación. | Sí | Debe ser el valor `10` |

## InformacionCine (`InformacionCineType`)

Información Adicional de la Boleta ingreso a Cine

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NombreSala` | Nombre de teatro o Sala | Sí |  |
| `DireccionSala` | Dirección del teatro en la que se encuentra la sala de exhibición | Sí |  |
| `InformacionFuncion` |  | Sí | [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/boleta-cine#InformacionFuncion)  |

## InformacionFuncion (`InformacionFuncionType`) {#InformacionFuncion}

Información de la Funcion o Pelicula

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NumeroSalaFuncion` | Número o nombre de la sala de exhibición | Sí |  |
| `NumeroSillasFuncion` | Número de sillas o silla asignada a la función | Sí |  |
| `NombreFuncion` | Nombre de la Función o Película | Sí |  |
| `LocalidadFuncion` | Ubicación o Localidad de la silla asignada | No |  |
| `FechaFuncion` | Día de la Función o Película | No | Formato: `aaaa-mm-dd` <br />Ejemplo: `2026-11-01` |
| `HoraFuncion` | Hora de la Función o Película | No | Formato: `hh:mm:ss`<br />Ejemplo: `17:40:25` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#boleta-cine) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
