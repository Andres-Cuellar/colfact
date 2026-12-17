# API de Documentos Electrónicos Colfact

Esta documentación describe cómo integrar su sistema (ERP, POS u otro software) con el **Web Service de Colfact** para emitir y consultar documentos electrónicos ante la DIAN.

:::info[Flujo de integración en dos pasos]

1. **Reportar** el documento con el método [`SetDocument`](/docs/metodos/set-document). Solo registra y valida los datos del documento e inicia su procesamiento.
2. **Consultar** Utilice cualquiera de los métodos de consulta disponibles en [consultas de trazabilidad](/docs/category/consultas-trazabilidad) para verificar el estado del documento y conocer el resultado del procesamiento ante la DIAN.
En caso de rechazo, la respuesta incluye información sobre la causa del rechazo. Adicionalmente, se proporciona la trazabilidad del documento consultado para facilitar el seguimiento y análisis del proceso.

:::


## Qué encontrará aquí

| Sección | Contenido |
|---|---|
| [Generalidades](/docs/generalidades) | Módulos del API (emisión, recepción y consulta), flujo de integración de cada uno, documentos soportados, moneda y notas crédito sobre facturas aceptadas. |
| [Ambientes y datos de prueba](/docs/ambientes) | URL del ambiente de demostración, Swagger y datos de configuración. |
| [Registro del emisor](/docs/registro-emisor) | Método `RegistroEmisor` para crear el emisor en el ambiente de demostración. |
| [Envío del documento](/docs/category/envio-documento) | Método `SetDocument` y estructuras de facturas (incluidos los impuestos saludables), documento soporte, nómina y documentos equivalentes, con sus catálogos y anexos. |
| [Consultas](/docs/category/consultas) | Datos de adquirientes, eventos por CUFE, trazabilidad, resoluciones, suscripciones, reenvío y referencia de respuestas. |
| [Consulta de documentos](/docs/category/consulta-documentos) | Extracción de CUFE del reporte de la DIAN, XML por CUFE y reporte de consultas. |
| [Cargar documentos externos](/docs/category/cargar-documentos-externos) | Carga de PDF y anexos adicionales. |
| [Extraer emisión](/docs/extraer-emision) | Método `ExtraerEmision` para consultar los documentos emitidos en un rango de fechas. |
| [Eventos de emisión](/docs/category/eventos-documentos-emitidos) | Para el emisor: eventos registrados sobre las facturas emitidas y aceptación tácita (034). |
| [Recepción de documentos](/docs/category/recepcion-eventos) | Para el receptor: facturas recibidas de proveedores, descarga de XML y PDF, eventos RADIAN (030, 031, 032, 033) y cargue de documentos. |

## Ambientes

| | Demo | Producción |
|---|---|---|
| **URL del servicio** | `https://micro.conexusit.com/corp/demo/api/Service.svc` | `https://prod.conexusit.com/corp/api/Service.svc` |
| **Validez fiscal** | No | Sí |

Vea [Ambientes](/docs/ambientes) y [Paso a producción](/docs/paso-a-produccion).

## Autenticación

Cada solicitud se identifica con las credenciales que Colfact asigna a su emisor y a su sistema integrado. Vea [Autenticación y seguridad](/docs/autenticacion).

## Por dónde empezar

| Si usted… | Empiece por |
|---|---|
| Es nuevo en la facturación electrónica colombiana | [Conceptos básicos](#conceptos-basicos) y el [Glosario](/docs/glosario) |
| Es desarrollador y quiere su primera factura | [Primeros pasos](/docs/primeros-pasos) |
| Integra un POS | [Factura POS](/docs/metodos/estructuras/documentos-equivalentes/factura-pos) |
| Emite nómina electrónica | [Nómina electrónica](/docs/metodos/estructuras/nomina/nomina-individual) |
| Prepara la salida a producción | [Paso a producción](/docs/paso-a-produccion) |
| Busca la causa de un error o un rechazo | [Errores](/docs/errores) y [Ciclo de vida](/docs/ciclo-de-vida) |
| Necesita ayuda | [Soporte y contacto](/docs/soporte) y las [Preguntas frecuentes](/docs/faq) |

## Conceptos básicos {#conceptos-basicos}

- **DIAN.** Autoridad tributaria que valida cada documento electrónico.
- **Proveedor tecnológico.** Empresa autorizada por la DIAN para prestar el servicio de facturación electrónica. Colfact es la plataforma de **Conexus IT SAS**.
- **CUFE y CUDE.** Códigos únicos que identifican cada factura (CUFE) y cada nota u otro documento (CUDE) aceptados por la DIAN.
- **Resolución de numeración.** Autorización de la DIAN para usar un rango de números, con su prefijo y su clave técnica.
- **Representación gráfica.** Versión en PDF del documento.
- **RADIAN.** Registro de facturas como título valor y de los eventos que sobre ellas registra el adquiriente.

El [Glosario](/docs/glosario) reúne estos términos y los de la API.

:::note[Sobre los nombres]

**Colfact** es el nombre de la plataforma y **Conexus IT SAS** es la empresa que la opera. Por eso verá los dominios `conexusit.com` y `colfact.co`.

:::

