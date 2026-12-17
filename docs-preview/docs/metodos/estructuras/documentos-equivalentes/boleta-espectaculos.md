# Boleta de espectáculos públicos

Para emitir una boleta de ingreso a espectáculos públicos se parte de la [estructura base del documento equivalente](/docs/metodos/estructuras/documentos-equivalentes/documento-equivalente), con los ajustes que se describen a continuación.

## SoftwareSeguridad (`SeguridadSoftwareType`)

Datos para que el sistema valide la identificación y autorización del sistema que se está integrando.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoDocumento` | Tipo de documento enviado | Sí | `BEP` - Boleta de ingreso a espectáculos públicos |

## EncabezadoData (`EncabezadoType`)

Datos generales del documento.

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `FacTipoFactura` | Código del tipo de documento que se está emitiendo. | Sí | `27` - Documento Equivalente Boleta de Espectaculos Publicos |
| `FacCodOperacion` | Código del tipo de operación. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#codigo-de-operacion-espectaculos-publicos) |

## InformacionEspectaculos (`InformacionEspectaculosType`)

Información Adicional del Espectaculos Publicos

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `Productor` | Informar los datos del producto del espectaculos Publicos | Sí | [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/boleta-espectaculos#ProductorType) |
| `InformacionEvento` | Informar los datos del Evento. | Sí |  [Ver lista](/docs/metodos/estructuras/documentos-equivalentes/boleta-espectaculos#InformacionEventoType) |

## Productor (`ProductorType`) {#ProductorType}

Información del productor del evento Publico

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NombreProductor` | Apellidos y nombre o razón social del productor u organizador del espectáculo público | Sí |  |
| `NitProductor` | NIT del productor u organizador del espectáculo público | Sí |  |
| `CodigoProductor` | Código LEP de productor de espectáculos públicos de acuerdo a su categoría | No | Aplica únicamente cuando el tipo de operación corresponde a `271` o `272` |

## InformacionEvento (`InformacionEventoType`) {#InformacionEventoType}

Información del Evento

**Ocurrencia:** 1-1 (Obligatorio)

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `NombreEvento` | Nombre del evento | Sí |  |
| `UbicacionEvento` | Sala, escenario, puesto y/o localidad asignada | Sí |  |
| `CodigoEvento` | Código único del evento – PULEP | No | Aplica únicamente cuando el tipo de operación corresponde a `271` o `272` |
| `TipoEvento` | Tipo de venta | No | Aplica únicamente cuando el tipo de operación corresponde a `271` o `272` |
| `EtapaVenta` | Etapa de la venta | No | Ejemplo: Preventa, Full Precio |
| `CategoriaEvento` | Indicar la categoría del evento. | No | Ejemplo: Mayores de edad, Ingreso Mayores |
| `DepartamentoEvento` | Nombre del departamento donde se realizará el evento | No |  |
| `CodigoDepartamentoEvento` | Código del departamento donde se realizará el evento | No | Ver [tabla de códigos DANE](https://www.dane.gov.co/files/censo2005/provincias/subregiones.pdf). |
| `CiudadEvento` | Nombre de la Ciudad o Municipio donde se realizará el evento | No |  |
| `CodigoCiudadEvento` | Código de la Ciudad o Municipio donde se realizará el evento | No | Ver [tabla de códigos DANE](https://www.dane.gov.co/files/censo2005/provincias/subregiones.pdf). |
| `DireccionEvento` | Nombre del sitio, dirección o ubicación donde se realizará el evento | No |  |
| `FechaEvento` | Fecha del evento | No | Formato: `aaaa-mm-dd` <br />Ejemplo: `2026-11-01` |
| `HoraEvento` | Hora del evento | No | Formato: `hh:mm:ss`<br />Ejemplo: `17:40:25` |

## Siguientes pasos

- Envíe el documento con [`SetDocument`](/docs/metodos/set-document).
- Si necesita la tirilla en la misma respuesta, use [`SetDocumentTir`](/docs/metodos/set-document-tir).
- Parta del [ejemplo JSON de este documento](/docs/ejemplos#boleta-espectaculos) y reemplace los valores entre `<...>`.
- Consulte el estado del documento: [Ciclo de vida](/docs/ciclo-de-vida).
- Si la DIAN lo rechaza: [Errores y rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).
