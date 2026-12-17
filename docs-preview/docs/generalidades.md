# Generalidades

El API de Colfact se organiza en tres módulos. Cada módulo tiene su propio flujo de integración y su propio grupo de métodos:

- **Emisión:** reporta a la Dirección de Impuestos y Aduanas Nacionales (DIAN) los documentos electrónicos que genera el emisor y permite consultar su estado y trazabilidad.
- **Recepción:** gestiona las facturas a crédito que el emisor recibe de sus proveedores y los eventos RADIAN asociados.
- **Consulta:** obtiene ante la DIAN el XML de documentos electrónicos a partir de su CUFE.

:::danger[Importante: horario del ambiente de demo]

El [ambiente de demo](/docs/ambientes) **no está disponible entre las 10:00 p. m. y las 6:00 a. m.** (hora de Colombia, UTC−5). Durante ese horario no se reciben ni se procesan documentos; programe sus pruebas de integración fuera de esa franja.

:::


## Módulos del API

    ### Emisión de documentos
  
    <p>Facturación electrónica, documento soporte, nómina electrónica y documentos equivalentes.</p>
    <p><a href="#emision">Ver el módulo de emisión</a></p>
  
    ### Recepción de documentos
  
    <p>Facturas electrónicas a crédito recibidas de los proveedores y sus eventos RADIAN.</p>
    <p><a href="#recepcion">Ver el módulo de recepción</a></p>
  
    ### Consulta
  
    <p>XML de documentos electrónicos consultados ante la DIAN por CUFE y reporte de las consultas.</p>
    <p><a href="#consulta">Ver el módulo de consulta</a></p>
  
:::info[Antes de integrar cualquier módulo]

1. Revise los [ambientes y datos de prueba](/docs/ambientes) y la [autenticación](/docs/autenticacion) que exige cada método.
2. En el ambiente de demo, registre el emisor con [`RegistroEmisor`](/docs/registro-emisor) para obtener `GuidEmpresa`, `GuidOrigen` y `HashSeguridad`.
3. Si el emisor debe habilitarse ante la DIAN, use los métodos de [Habilitación DIAN](/docs/category/habilitacion-dian).

:::


## Módulo de emisión {#emision}

El módulo de emisión registra los documentos electrónicos que genera el emisor, los valida, los envía a la DIAN y los entrega al adquiriente.

### Flujo de integración

La integración se realiza en dos pasos:

    ### 1. Reportar el documento
  
    <p>Envíe el documento electrónico mediante el método <a href="/docs/metodos/set-document"><code>SetDocument</code></a>.</p>
    <p>Este método registra el documento en Colfact, valida la información recibida e inicia su procesamiento. Una respuesta exitosa indica que el documento fue <strong>recibido</strong>, no que la DIAN lo aprobó.</p>
  
    ### 2. Consultar el estado
  
    <p>Consulte el documento mediante los métodos de <a href="/docs/category/consultas-trazabilidad">consultas de trazabilidad</a>.</p>
    <p>La respuesta permite conocer el estado del procesamiento, el resultado de la validación ante la DIAN y, cuando corresponda, la causa del rechazo y la trazabilidad del documento.</p>
  
Los códigos y las estructuras que devuelven las consultas se describen en la [referencia de respuestas](/docs/consultas/referencia-respuestas).

### Métodos del módulo de emisión

| Sección | Métodos | Uso |
|---|---|---|
| [Envío del documento](/docs/category/envio-documento) | `SetDocument` | Reportar el documento electrónico a Colfact. |
| [Consultas de trazabilidad](/docs/category/consultas-trazabilidad) | `GetTransaccion`, `GetTransaccionbyIdentificacion`, `GetTransaccionbyIdentificacionType`, `GetTransaccionbyContenedor`, `GetTransaccionByType` | Estado del documento reportado, resultado de la validación ante la DIAN y trazabilidad del proceso. |
| [Consultas](/docs/category/consultas) | `GetDatosAdquirientes`, `EventosCUFE`, `GetTransaccionbyReenvio` | Datos del adquiriente, último evento registrado en la DIAN y reenvío del documento por correo. |
| [Resoluciones](/docs/category/consultas-resoluciones) | `ConsultarResolucion`, `ConsultarResolucionPrefijo`, `ConsultarResolucionList` | Resoluciones de numeración del emisor registradas ante la DIAN. |
| [Suscripciones](/docs/category/consultas-suscripciones) | `ConsultarSuscripcion`, `ViewDocumentPackage` | Suscripciones del emisor y paquetes de documentos del sistema integrado. |
| [Cargar documentos externos](/docs/category/cargar-documentos-externos) | `CargarPdf`, `CargarAnexo` | Adjuntar el PDF o anexos adicionales a un documento existente. |
| [Extraer emisión](/docs/extraer-emision) | `ExtraerEmision` | Consultar los documentos emitidos en un rango de fechas. |
| [Eventos de emisión](/docs/category/eventos-documentos-emitidos) | `SincronizarEventosEmision`, `ExtraerEventosEmision` | Consultar los eventos que el adquiriente registró sobre las facturas emitidas y generar la [aceptación tácita (034)](/docs/eventos-emision/aceptacion-tacita). |

### Tipos de documentos electrónicos soportados

Colfact permite emitir diferentes tipos de documentos electrónicos, de acuerdo con la normativa vigente y las especificaciones técnicas aplicables. La estructura de cada uno se describe en [Estructuras de documentos](/docs/category/estructuras-documentos).

    ### Facturación electrónica
  
    <ul>
      <li>Factura electrónica de venta.</li>
      <li>Nota crédito electrónica.</li>
      <li>Nota débito electrónica.</li>
    </ul>
  
    ### Nómina electrónica
  
    <ul>
      <li>Documento soporte de pago de nómina electrónica.</li>
      <li>Nota de ajuste al documento soporte de pago de nómina electrónica.</li>
    </ul>
  
    ### Documentos soporte
  
    <ul>
      <li>Documento soporte en adquisiciones efectuadas a sujetos no obligados a expedir factura de venta o documento equivalente.</li>
      <li>Nota de ajuste al documento soporte.</li>
    </ul>
  
    ### Documentos equivalentes electrónicos
  
    <ul>
      <li>Documento equivalente electrónico generado por máquinas registradoras con sistema POS.</li>
      <li>Documento equivalente electrónico de servicios públicos domiciliarios.</li>
      <li>Documento equivalente electrónico de transporte terrestre de pasajeros.</li>
      <li>Boleta de ingreso a espectáculos públicos.</li>
      <li>Boleta de ingreso a cine.</li>
      <li>Documento equivalente electrónico de juegos de suerte y azar en establecimientos de juegos localizados.</li>
      <li>Documento equivalente electrónico de cobro de peajes.</li>
      <li>Nota crédito de documentos equivalentes.</li>
      <li>Nota débito de documentos equivalentes.</li>
    </ul>
  
:::warning[Consideraciones normativas]

La disponibilidad y los requisitos de emisión de cada tipo de documento dependen de las disposiciones vigentes de la DIAN y de las especificaciones técnicas implementadas en Colfact.

:::


### Moneda de emisión

:::info[Moneda base: COP]

La moneda base para la emisión de documentos electrónicos en Colfact es el peso colombiano (COP).

:::


Cuando una operación se realice en moneda extranjera, el documento debe generarse conforme a las reglas fiscales aplicables. Se deben incluir los valores en pesos colombianos y la información de la tasa de cambio que corresponda, según las especificaciones técnicas del documento.

### Notas crédito sobre facturas aceptadas

Colfact no valida si la factura referenciada ya fue aceptada: esa validación la hace la DIAN. Si la factura ya tiene el evento de aceptación (expresa o tácita) registrado en la DIAN, la DIAN rechaza la nota crédito o débito que la referencia. En ese caso, emita la nota **sin referencia** a la factura, con el código de operación `22` (nota crédito) o `32` (nota débito). La nota con referencia corresponde solo cuando la factura no está aceptada o fue rechazada.

Vea la [nota crédito sin referencia](/docs/metodos/estructuras/facturas/notas-credito/nota-credito), la [nota crédito con referencia](/docs/metodos/estructuras/facturas/notas-credito/nota-credito-con-referencia) y la pregunta [¿Cómo anulo una factura?](/docs/faq#cómo-anulo-una-factura).

## Módulo de recepción {#recepcion}

El módulo de recepción gestiona las facturas electrónicas que el emisor recibe de sus proveedores. Desde este módulo el receptor consulta las facturas, descarga su XML y PDF, y registra ante la DIAN los eventos RADIAN que exige la normativa.

:::warning[Solo facturas a crédito]

El módulo de recepción funciona únicamente para **facturas electrónicas de proveedores con forma de pago a crédito**. Las facturas de contado no se gestionan en este módulo.

:::


:::info[Requisito previo]

Las facturas de los proveedores deben redireccionarse al correo único de recepción <recepcion@colfact.co>. Colfact procesa los correos que llegan y registra los documentos en el módulo. Si un documento no llegó por correo, puede cargarse con los métodos de [cargue de documentos](/docs/category/cargue-documentos-recepcion).

:::


### Flujo de integración

| Paso | Acción | Métodos |
|---|---|---|
| 1 | Registrar las facturas a crédito recibidas. Llegan por correo o se cargan por CUFE o de forma masiva desde el reporte de la DIAN. | [`CargarDocumentoByCUFE`](/docs/recepcion/cargue/cargar-documento-by-cufe), [`CargarDocumentoRecepcionMasivo`](/docs/recepcion/cargue/cargar-documento-recepcion-masivo), [`ExtraerCargueRecepcion`](/docs/recepcion/cargue/extraer-cargue-recepcion) |
| 2 | Consultar los documentos recibidos y descargar su XML y PDF. | [`ExtraerRecepcion`](/docs/recepcion/extraer-recepcion), [`ExtraerDocumentoRecepcion`](/docs/recepcion/extraer-documento-recepcion) |
| 3 | Generar los eventos RADIAN: acuse de recibo (`030`), recibo del bien o servicio (`032`) y aceptación expresa (`033`) o reclamo (`031`). | [`GenerarEvento`](/docs/recepcion/eventos/generar-evento), [`GenerarEventosCompletos`](/docs/recepcion/eventos/generar-eventos-completos) |
| 4 | Consultar los eventos generados y descargar su XML. | [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion), [`ExtraerXmlEvento`](/docs/recepcion/extraer-xml-evento), [`ExtraerXmlEventoBase64`](/docs/recepcion/extraer-xml-evento-base64) |

> **TIP**
> `GenerarEventosCompletos` genera automáticamente los eventos previos `030` y `032` antes del evento final (`033` o `031`). Las estructuras y los códigos comunes del módulo se describen en la [referencia de recepción](/docs/recepcion/referencia-recepcion).

## Módulo de consulta {#consulta}

El módulo de consulta, descrito en [Consulta de documentos](/docs/category/consulta-documentos), permite obtener ante la DIAN el XML de documentos electrónicos a partir de su CUFE. Funciona con el paquete de consultas contratado por el sistema integrado: cada consulta exitosa (código de respuesta DIAN `100`) descuenta una unidad del paquete.

### Flujo de integración

| Paso | Acción | Método |
|---|---|---|
| 1 | Extraer los CUFE del reporte Excel descargado del portal de la DIAN. | [`ParseDianReport`](/docs/consulta-documentos/parse-dian-report) |
| 2 | Consultar ante la DIAN el XML de cada documento por su CUFE. | [`GetXmlByCufe`](/docs/consulta-documentos/get-xml-by-cufe) |
| 3 | Exportar el detalle de los documentos consultados, con filtros por fechas, emisor, código de respuesta y tipo de documento. | [`ExportReport`](/docs/consulta-documentos/export-report) |

> **TIP**
> Si ya tiene los CUFE, puede omitir el paso 1 y llamar directamente a `GetXmlByCufe`. Los métodos de este módulo se autentican con el `GuidSistemaIntegrado`.
