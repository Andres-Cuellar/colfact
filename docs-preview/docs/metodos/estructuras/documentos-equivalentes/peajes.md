# Documento equivalente de cobro de peajes

Para emitir un documento expedido para el cobro de peajes se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `BCP` - Documento expedido para el cobro de peajes |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `40` - Documento expedido para el cobro de peajes |
| `FacCodOperacion` | Código del tipo de operación. | Sí | Debe ser el valor `10` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#peajes) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
