# Referencia de respuestas

Esta página reúne las estructuras y los códigos que comparten varios métodos de la API. Cada método enlaza aquí en lugar de repetir las mismas tablas.

## Respuesta (`ResponseType`) {#responsetype}

Los métodos de trazabilidad (`GetTransaccion` y sus variantes) devuelven una respuesta de tipo `ResponseType`, que contiene información sobre el resultado de la operación, la identificación del documento, su procesamiento y la trazabilidad de las acciones ejecutadas en Colfact.

| Campo | Descripción |
|---|---|
| `CodQR` | Texto con la información asociada al código QR del documento. |
| `Base64QR` | Imagen del código QR codificada en Base64, cuando está disponible. |
| `CodResp` | Código que identifica el resultado de la operación. Ver [Códigos de respuesta](#codresp). |
| `CodigoTransaccion` | Código único de identificación del documento electrónico. Corresponde al CUFE o CUDE, según el tipo de documento y cuando esté disponible. |
| `NumeroTransaccion` | Número del documento enviado, de acuerdo con la resolución o configuración aplicable. |
| `DetalleRespuesta` | Observaciones relacionadas con el resultado de la operación y el procesamiento del documento. |
| `Detalles` | Información detallada de la respuesta recibida de la DIAN, cuando está disponible. |
| `IdTransaccion` | Identificador interno de la transacción en Colfact. Para identificar un documento en su sistema use `NumeroTransaccion` y `CodigoTransaccion` (CUFE o CUDE). |
| `PDFBase64` | Representación gráfica del documento en formato PDF, codificada en Base64, cuando está disponible. |
| `Proceso` | Lista de eventos asociados a la trazabilidad del documento. Ver [`ProcesoType`](#procesotype). |
| `Suscripciones` | Información de las suscripciones asociadas al emisor. Ver [`SuscripcionType`](#suscripciontype). |
| `EmailEstado` | Información sobre los envíos de correo electrónico asociados al documento. Ver [`EmailEstadoType`](#emailestadotype). |
| `TipoTransaccion` | Código que identifica el tipo de transacción o el contexto de la respuesta. Ver [Tipos de transacción](#tipotransaccion). |
| `XML` | XML del documento electrónico generado y enviado a la DIAN, cuando está disponible. |
| `FechaValidacion` | Fecha y hora de recepción de la respuesta de validación de la DIAN por parte de Colfact. Ver [Formato de fechas](#formato-de-fechas). |

### Códigos de respuesta (`CodResp`) {#codresp}

El campo `CodResp` identifica el resultado de la operación reportado por el servicio.

| Código | Descripción |
|---|---|
| `OK` | En `SetDocument`: el documento fue recibido satisfactoriamente por el servicio. En las consultas de trazabilidad: la DIAN aceptó el documento. |
| `ERR` | Se presentó un inconveniente relacionado con la estructura, los datos o el procesamiento del documento. |
| `PROCE` | El documento aún no cuenta con una respuesta de la DIAN. |
| `ERROR` | En las consultas de trazabilidad: la DIAN rechazó el documento o el procesamiento terminó con error. El motivo está en `Detalles`. |

### Tipos de transacción (`TipoTransaccion`) {#tipotransaccion}

| Código | Descripción |
|---|---|
| `RECIB` | Solicitud o documento recibido. |
| `FAC` | Factura electrónica. |
| `NCR` | Nota crédito electrónica. |
| `NDB` | Nota débito electrónica. |
| `NIE` | Nómina electrónica. |
| `NIA` | Nota de ajuste de nómina electrónica. |
| `DSP` | Documento soporte. |
| `DSA` | Documento soporte de ajuste. |
| `POS` | Factura POS. |
| `POA` | Nota de ajuste POS. |
| `TTD` | Documento equivalente de transporte terrestre de pasajeros. |
| `SPD` | Documento equivalente de servicios públicos domiciliarios. |
| `BCP` | Documento equivalente de boleta de cobro de peajes. |
| `BEP` | Documento equivalente de boleta de espectáculos públicos. |
| `BIC` | Documento equivalente de boleta de ingreso a cine. |
| `JLN` | Documento equivalente de boleta de juegos localizados o no localizados. |
| `NCD` | Nota de ajuste crédito a un documento equivalente distinto del POS. |
| `NDD` | Nota de ajuste débito a un documento equivalente distinto del POS. |
| `ERROR` | Se presentó un error durante la operación o la consulta de la trazabilidad. |

:::info[Consideraciones sobre la respuesta]

- La disponibilidad de los campos depende del método invocado, del estado del documento y de la etapa en la que se encuentre el procesamiento.
- `CodResp` y `TipoTransaccion` representan información diferente: el primero identifica el resultado de la operación y el segundo el tipo de transacción o contexto de la respuesta.
- `PDFBase64`, `Base64QR`, `XML` y otros campos pueden no estar disponibles en todas las consultas.
- En caso de rechazo de la DIAN, el campo `PDFBase64` puede estar vacío.

:::


### Formato de fechas {#formato-de-fechas}

Las fechas de la respuesta (`FechaValidacion` y `FechaHoraAccion`) son hora de Colombia (UTC-5), en formato de 24 horas y sin zona horaria: `dd-MM-yyyy HH:mm:ss`. Por ejemplo, `30-11-2026 14:41:01`. No use la fecha como identificador del documento.

## Trazabilidad del documento (`ProcesoType`) {#procesotype}

El campo `Proceso` contiene los eventos registrados durante el procesamiento del documento. Cada elemento permite identificar la etapa ejecutada, el mensaje asociado y la fecha y hora de la acción.

| Campo | Descripción | Observaciones |
|---|---|---|
| `Order` | Orden en que se registró o ejecutó el evento. | Permite identificar la secuencia de los eventos. |
| `Proceso` | Nombre de la etapa del procesamiento. | Ver [Etapas del proceso](#codigos-de-proceso). |
| `Mensaje` | Mensaje descriptivo asociado al evento. | Contiene la información registrada para la acción correspondiente. |
| `ProcesoDetalle` | Información adicional del evento, cuando existe. | Puede venir vacío (`null`). |
| `FechaHoraAccion` | Fecha y hora asociadas al evento. | Permite consultar cuándo ocurrió cada evento. |

### Etapas del proceso {#codigos-de-proceso}

El campo `Proceso` trae el nombre de la etapa, en texto. Estos son los valores que devuelve el servicio:

| Valor de `Proceso` | Descripción |
|---|---|
| `Validación de datos` | Colfact validó y registró el documento. |
| `Firma del XML` | Se firmó el XML. |
| `Envío a DIAN` | Se envió el XML firmado a la DIAN y se registró su respuesta. |
| `Generación del PDF` | Se generó la representación gráfica del documento. |
| `Envío de correo` | Se envió, o no fue posible enviar, el correo al adquirente. |
| `Reenvío de correo` | Se reenvió el documento por correo a solicitud del cliente. |
| `ERROR` | El procesamiento terminó con error. El motivo está en `Mensaje`. |

El texto de `Mensaje` puede cambiar; no base la lógica de su sistema en él. Use `CodResp` para decidir el estado del documento.

## Estado de los correos electrónicos (`EmailEstadoType`) {#emailestadotype}

El campo `EmailEstado` contiene información relacionada con los envíos de correo electrónico asociados al documento. Permite consultar datos de identificación del mensaje, destinatarios y eventos reportados por el proveedor de correo.

| Campo | Descripción |
|---|---|
| `MessageId` | Identificador único del mensaje asignado por el proveedor de correo electrónico. |
| `idTransaccion` | Identificador de la transacción asociada al documento en Colfact. |
| `Recipient` | Dirección de correo electrónico del destinatario. |
| `Action` | Acción o estado asociado al envío del correo electrónico, según los valores definidos por el proveedor. |
| `SmtpStatus` | Estado de la operación de envío según la información SMTP reportada. |
| `BounceCategory` | Categoría asociada al rechazo o devolución del correo electrónico, cuando se presenta. |
| `Provider` | Proveedor o servicio de correo electrónico utilizado. |
| `Dkim` | Información relacionada con la validación de DKIM (*DomainKeys Identified Mail*), cuando está disponible. |
| `SendIp` | Dirección IP de origen reportada por el proveedor. |
| `ReceivedAt` | Fecha y hora de recepción del evento por parte del proveedor. |
| `IngestedAt` | Fecha y hora en que el evento fue incorporado al sistema de seguimiento. |

:::info[Consideraciones]

- La información disponible depende de los eventos reportados por el proveedor de correo electrónico.
- Un estado de envío exitoso no necesariamente significa que el destinatario haya leído el mensaje.
- Los valores de `Action`, `SmtpStatus`, `BounceCategory` y `Dkim` deben interpretarse de acuerdo con el contrato y la documentación del proveedor utilizado.

:::


## Suscripciones (`SuscripcionType`) {#suscripciontype}

Contiene información sobre las suscripciones asociadas al emisor, incluyendo su vigencia, consumo, disponibilidad y estado actual.

| Campo | Descripción |
|---|---|
| `IssuerId` | Identificador del emisor asociado a la suscripción. |
| `TotalQuantity` | Cantidad total de documentos permitidos por la suscripción. |
| `ConsumedQuantity` | Cantidad de documentos consumidos o contabilizados. |
| `RemainingQuantity` | Cantidad de documentos disponibles para consumo. |
| `StartDate` | Fecha de inicio de vigencia de la suscripción. |
| `EndDate` | Fecha de finalización de la vigencia de la suscripción. |
| `Status` | Estado actual de la suscripción, según los valores definidos por el servicio. |
| `DocumentPackage` | Información del paquete de documentos asociado a la suscripción. Ver [`DocumentPackageType`](#documentpackagetype). |

## Paquetes de documentos (`DocumentPackageType`) {#documentpackagetype}

Contiene información del paquete de documentos asociado al sistema integrado y al socio de negocio, incluyendo las cantidades permitidas, consumidas y disponibles.

| Campo | Descripción |
|---|---|
| `IntegratedSystemId` | Identificador del sistema integrado asociado al paquete. |
| `BusinessPartnerId` | Identificador del socio de negocio relacionado con el paquete. |
| `TotalQuantity` | Cantidad total de documentos permitidos en el paquete. |
| `ConsumedQuantity` | Cantidad de documentos consumidos del paquete. |
| `RemainingQuantity` | Cantidad de documentos disponibles en el paquete. |
| `StartDate` | Fecha de inicio de vigencia del paquete. |
| `EndDate` | Fecha de finalización de la vigencia del paquete. |
| `Status` | Estado actual del paquete, según los valores definidos por el servicio. |
| `DocumentPackageLimit` | Límites de consumo del paquete. Ver [`DocumentPackageLimitType`](#documentpackagelimittype). |
| `Subscription` | Suscripción relacionada con el paquete (solo en `ViewDocumentPackage`). Ver [`SuscripcionType`](#suscripciontype). |

## Límites del paquete (`DocumentPackageLimitType`) {#documentpackagelimittype}

Contiene información sobre los límites de consumo establecidos para el paquete de documentos, por tipo de servicio.

| Campo | Descripción |
|---|---|
| `TotalQuantity` | Cantidad total permitida para el límite configurado. |
| `ConsumedQuantity` | Cantidad consumida del límite. |
| `RemainingQuantity` | Cantidad disponible para consumo dentro del límite. |
| `ServiceTypeCode` | Código del tipo de servicio al que corresponde el límite. Ver [Códigos de tipo de servicio](#servicetypecode). |
| `StartDate` | Fecha de inicio de vigencia del límite. |
| `EndDate` | Fecha de finalización de la vigencia del límite. |
| `Status` | Estado actual del límite, según las reglas definidas por el servicio. |

### Códigos de tipo de servicio (`ServiceTypeCode`) {#servicetypecode}

| Código | Descripción |
|---|---|
| `FE` | Facturación electrónica. |
| `DS` | Documento soporte. |
| `NE` | Nómina electrónica. |
| `RC` | Recepción. |
| `JL` | Boleta de juegos localizados y no localizados. |
| `BC` | Boleta de cobro de peajes. |
| `BE` | Boleta de ingreso de espectáculos públicos. |
| `TD` | Boleta de transporte terrestre de pasajeros. |
| `BI` | Boleta de ingreso a cine. |
| `SP` | Boleta de servicios públicos. |
| `PS` | Boleta de facturación POS. |
| `CD` | Consulta de documentos. |

:::info[Consideraciones sobre suscripciones y paquetes]

- `TotalQuantity` representa el cupo total configurado.
- `ConsumedQuantity` indica el consumo registrado.
- `RemainingQuantity` corresponde al saldo disponible.
- `StartDate` y `EndDate` identifican el período de vigencia configurado.
- Los valores de `Status` deben interpretarse según las reglas definidas por el servicio.
- La información de suscripciones, paquetes y límites puede variar según la configuración asociada al emisor y al sistema integrado.

:::

