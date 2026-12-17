# Ambientes y datos de prueba

Colfact dispone de un ambiente de Demo para que los equipos de desarrollo puedan realizar pruebas de integración, validar el envío de documentos electrónicos y verificar las respuestas del servicio antes de utilizar el ambiente de producción.

## Ambiente disponible

### 🧪 Ambiente Demo
  
Utilice este ambiente para desarrollar y probar la integración con Colfact sin enviar solicitudes al servicio de producción.

**Servicio web**

`https://micro.conexusit.com/corp/demo/api/Service.svc`

**Documentación Swagger**

[Consultar documentación Swagger](https://micro.conexusit.com/corp/demo/api/swagger/index.html)

:::danger[Importante: horario del ambiente de demo]

El ambiente de demo **no está disponible entre las 10:00 p. m. y las 6:00 a. m.** (hora de Colombia, UTC−5). Durante ese horario no se reciben ni se procesan documentos; programe sus pruebas de integración fuera de esa franja.

:::


:::warning[Importante]

Utilice exclusivamente las URL del ambiente Demo durante las pruebas de integración. No envíe información de prueba a los servicios de producción.

:::


## Configuración de la integración

Para consumir los servicios de Colfact, se requiere configurar los datos de seguridad, la identificación del sistema integrado y la información del emisor y de sus autorizaciones.

### 1. Datos de seguridad e integración

Los siguientes identificadores y parámetros se entregan cuando su solicitud del [formulario de sandbox](/contact) es aprobada, de acuerdo con la configuración asignada a la organización en el ambiente Demo. Si tiene dudas, escriba a [soporte de Colfact](/docs/soporte).

| Parámetro | Descripción |
|---|---|
| `GuidEmpresa` | Identificador de la empresa en Colfact. |
| `GuidOrigen` | Identificador del origen de las solicitudes. |
| `HashSeguridad` | Valor de seguridad requerido para la autenticación. |
| `GuidSistemaIntegrado` | Identificador del sistema integrado registrado en Colfact. |

:::tip[Registro del emisor por API]

También puede obtener `GuidEmpresa`, `GuidOrigen` y `HashSeguridad` registrando el emisor con el método [`RegistroEmisor`](/docs/registro-emisor).

:::


:::info[Solicitud de credenciales]

Solicite a [soporte de Colfact](/docs/soporte) los GUID y los parámetros de seguridad correspondientes al ambiente Demo. Estos valores dependen de la configuración asignada a cada integración y no deben asumirse ni reutilizarse entre organizaciones.

:::


### 2. Datos del emisor

Una vez registrada y configurada la organización en el ambiente Demo, soporte de Colfact proporcionará los datos del emisor que se deben utilizar en las pruebas.

Entre los datos que pueden requerirse se encuentran:

| Parámetro | Descripción |
|---|---|
| `EmiTipoPersona` | Código del tipo de persona del emisor. |
| `EmiTipoIdentificacion` | Código del tipo de identificación del emisor. |
| `EmiIdentificacion` | Número de identificación del emisor. |
| `EmiDVIdentificacion` | Dígito de verificación del número de identificación. |

### 3. Autorizaciones de numeración

Para realizar pruebas de emisión, se debe contar con la información de numeración correspondiente al tipo de documento que se desea procesar.

Soporte de Colfact debe confirmar los parámetros aplicables a la configuración del emisor, incluyendo los prefijos y rangos de numeración que correspondan.

Para la facturación electrónica, los documentos soporte, facturación POS, según corresponda, se deben verificar los siguientes datos:

| Parámetro | Descripción |
|---|---|
| `AutNumAutorizacion` | Número de autorización de numeración. |
| `AutFechaInicio` | Fecha inicial de vigencia de la autorización. |
| `AutFechaFinal` | Fecha final de vigencia de la autorización. |
| `AutPrefijo` | Prefijo autorizado para la numeración. |
| `AutSecuenciaInicio` | Consecutivo inicial autorizado. |
| `AutSecuenciaFinal` | Consecutivo final autorizado. |
| `ClaveTecnica` | Clave técnica asociada a la autorización. |

:::note[Configuración según el documento]

Los prefijos, rangos de numeración, fechas de vigencia y claves técnicas deben corresponder a la autorización configurada para el emisor y al tipo de documento que se desea probar. No utilice valores de ejemplo sin confirmarlos previamente.

:::


> Los requisitos pueden variar según el documento electrónico, por ejemplo, factura electrónica de venta, documento soporte o documento equivalente electrónico POS. Confirme los parámetros requeridos con [soporte de Colfact](/docs/soporte) antes de iniciar las pruebas.

## Solicitud de habilitación del ambiente Demo

Antes de iniciar las pruebas de integración, solicite el acceso al ambiente Demo (sandbox) con el formulario del sitio:

1. **Complete el formulario.** Ingrese a [Solicitar sandbox](/contact) y diligencie los datos de contacto, de la empresa y los tipos de documento que va a probar.

2. **Confirme su correo y adjunte el RUT.** Recibirá un mensaje con un enlace. Ábralo, adjunte el RUT de su empresa en PDF y confirme. La solicitud solo llega a soporte después de esta confirmación.

3. **Reciba los datos de configuración.** Soporte de Colfact crea la configuración con los datos del RUT que envió y le entrega, por el mismo caso:

   - GUID de la empresa, del origen y del sistema integrado.
   - Parámetros de seguridad requeridos para la autenticación.
   - Datos de configuración del emisor.
   - Información de las autorizaciones y los rangos de numeración aplicables.

4. **Configure y ejecute las pruebas.**

   Configure su aplicación con las URL del ambiente Demo y realice pruebas de envío y consulta de documentos electrónicos para validar el funcionamiento de la integración.

:::tip[Recomendación]

Mantenga los parámetros de conexión y seguridad en archivos de configuración o variables de entorno.

:::


## Producción

Las URL, la disponibilidad y el checklist de salida están en [Paso a producción](/docs/paso-a-produccion).

## Colección de Postman {#coleccion-de-postman}

La <a href="pathname:///postman/colfact-api.postman_collection.json" download>colección de Postman</a> trae una petición `SetDocument` por cada uno de los 20 ejemplos de [Ejemplos de documentos](/docs/ejemplos), organizada en carpetas (facturación, documento soporte, documentos equivalentes y nómina), y una petición por cada método documentado en las carpetas Consultas, Resoluciones, Suscripciones, Eventos de emisión, Emisores y habilitación, Documentos externos y Recepción. Las peticiones ya traen los encabezados que cada método exige.

### Cómo importarla {#como-importar-la-coleccion}

1. **Obtenga la colección.** Descargue el archivo con el enlace anterior, o copie la URL directa: `https://doc.conexusit.com/postman/colfact-api.postman_collection.json`.
2. **Impórtela en Postman.** Elija **Import**, arrastre el archivo o pegue la URL, y confirme. La colección aparece con el nombre `Colfact API`.
3. **Configure las variables.** Abra la colección, pestaña **Variables**, y complete `baseUrl` (por defecto apunta a Demo), `guidEmpresa`, `guidSistemaIntegrado`, `guidOrigen` y `hashSeguridad`, y los valores que use la petición que va a enviar (por ejemplo `nitEmisor`, `numeroDocumento`, `periodo` en formato `aaaamm`, `cufe` o `numeroResolucion`). Guarde con **Save**.
4. **Complete el cuerpo de la petición.** En cada `SetDocument`, abra la pestaña **Body** y reemplace los valores entre `<` y `>`, en especial el número del documento, la fecha y hora actuales de Colombia y sus credenciales. Cada número de documento se puede transmitir una sola vez.
5. **Envíe y consulte.** Pulse **Send**. Para ver el estado del documento, use la petición de la carpeta Consultas con el número y el periodo.

Bruno también importa este mismo archivo desde su opción de importar colecciones. No guarde credenciales reales en una colección que comparta.
