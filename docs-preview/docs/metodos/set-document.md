# Registro de documentos electrónicos

El método `SetDocument` permite reportar documentos electrónicos a Colfact para registrar la información recibida, ejecutar las validaciones correspondientes e iniciar el procesamiento del documento.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SetDocument`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `SetDocument` |

:::tip[Explorar el servicio]

Puede consultar la definición del servicio y sus operaciones en el [Swagger del ambiente de demostración](https://micro.conexusit.com/corp/demo/api/swagger).

:::


## Parámetros de entrada

El cuerpo de la solicitud se envía dentro de un objeto `Documento`, que contiene un `DocumentType` con la información necesaria para registrar y procesar el documento electrónico:

```json
{
  "Documento": {
    "SoftwareSeguridad": { },
    "EmisorData": { }
  }
}
```

La estructura de la solicitud, los campos obligatorios y las validaciones aplicables dependen del tipo de documento que se desea reportar.

![Estructura de la solicitud del método SetDocument](https://doc.conexusit.com/img/api/SetDocument.png)

### Estructuras por tipo de documento

Consulte la documentación específica para conocer los campos y la estructura requerida en cada tipo de documento:

| Tipo de documento | Documentación |
|---|---|
| Factura electrónica | [Consultar estructura](/docs/metodos/estructuras/facturas/factura) |
| Nota crédito | [Consultar estructura](/docs/metodos/estructuras/facturas/notas-credito/nota-credito) |
| Nota débito | [Consultar estructura](/docs/metodos/estructuras/facturas/notas-debito/nota-debito) |
| Nómina electrónica | [Consultar estructura](/docs/metodos/estructuras/nomina/nomina-individual) |
| Nómina electrónica de ajuste | [Consultar estructura](/docs/metodos/estructuras/nomina/nota-ajuste-nomina) |
| Documento soporte | [Consultar estructura](/docs/metodos/estructuras/documentos-soporte/documento-soporte) |
| Documento equivalente POS | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/factura-pos) |
| Documento equivalente de servicios públicos | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/servicios-publicos) |
| Documento equivalente de cobro de peajes | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/peajes) |
| Documento equivalente de transporte terrestre de pasajeros | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/transporte-pasajeros) |
| Documento equivalente de ingreso a cine | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/boleta-cine) |
| Documento equivalente de ingreso a espectáculos públicos | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/boleta-espectaculos) |
| Documento equivalente de juegos de azar | [Consultar estructura](/docs/metodos/estructuras/documentos-equivalentes/juegos-localizados) |

:::info[Consideraciones]

- La estructura de `DocumentType` debe corresponder al tipo de documento que se desea registrar.
- Antes de realizar la solicitud, verifique los campos requeridos y las reglas de validación descritas en la documentación específica del documento.

:::


## Estructura de la respuesta

Al recibir la solicitud, el servicio devuelve un objeto de tipo `ResponseType` con información relacionada con la recepción, el resultado de la operación y la trazabilidad del documento.

### Respuesta (`ResponseType`)

| Campo | Descripción | Observaciones |
|---|---|---|
| `CodQR` | Texto que debe incluirse en el código QR del documento. | Contiene la información requerida para generar el código QR, cuando está disponible. |
| `Base64QR` | Representación de la imagen del código QR en formato Base64. | Permite obtener la imagen del código QR cuando el dato está disponible. |
| `CodResp` | Código que identifica el resultado de la operación. | `OK`: el documento fue recibido satisfactoriamente. `ERR`: se presentó un inconveniente relacionado con la estructura, los datos o el procesamiento. |
| `CodigoTransaccion` | Código CUFE o CUDE del documento electrónico. | Su contenido depende del tipo de documento y de la disponibilidad del código durante el procesamiento. |
| `NumeroTransaccion` | Número del documento enviado. | Corresponde al número del documento que se va a procesar, de acuerdo con la resolución y la configuración aplicables. |
| `DetalleRespuesta` | Observaciones relacionadas con el resultado de la operación. | Puede incluir observaciones o correcciones identificadas durante las validaciones de Colfact. |
| `Detalles` | Información adicional sobre el resultado de la operación. | Complementa la descripción del resultado obtenido. |
| `IdTransaccion` | Identificador interno de la transacción. | Permite identificar la transacción dentro de Colfact y facilitar su seguimiento. |
| `PDFBase64` | Representación del documento PDF en formato Base64. | No se devuelve en `SetDocument`. Consúltelo con [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion) cuando el documento esté procesado. |
| `Proceso` | Listado de eventos relacionados con el procesamiento del documento. | Contiene registros con la estructura [`ProcesoType`](/docs/consultas/referencia-respuestas#procesotype). |
| `Suscripciones` | Información de las suscripciones asociadas al emisor. | No se devuelve en `SetDocument`. Consúltelo con [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion) cuando el documento esté procesado. |
| `EmailEstado` | Información relacionada con el estado de los envíos electrónicos. | No se devuelve en `SetDocument`. Consúltelo con [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion) cuando el documento esté procesado. |
| `TipoTransaccion` | Código que identifica el tipo de transacción o el resultado asociado. | Puede incluir `RECIB` para recepción del documento, `FAC` para factura, `NCR` para nota crédito, `NDB` para nota débito o `ERROR` para un error relacionado con la consulta de trazabilidad. |
| `XML` | Contenido XML del documento electrónico. | No se devuelve en `SetDocument`. Consúltelo con [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion) cuando el documento esté procesado. |
| `FechaValidacion` | Fecha y hora registradas para la recepción o validación del documento. | El significado específico depende del momento del proceso en que se genera la respuesta. |

### Trazabilidad del documento

El campo `Proceso` contiene los eventos registrados durante el procesamiento del documento. Consulte su estructura en [`ProcesoType`](/docs/consultas/referencia-respuestas#procesotype) y los valores posibles en [Códigos de proceso](/docs/consultas/referencia-respuestas#codigos-de-proceso).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SetDocument`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/SetDocument";

// Reemplaza por el JSON del objeto DocumentType según el tipo de documento
var json = "{\"Documento\": {}}";

using var client = new HttpClient();
var content = new StringContent(json, Encoding.UTF8, "application/json");
var response = await client.PostAsync(url, content);
var result = await response.Content.ReadAsStringAsync();

Console.WriteLine((int)response.StatusCode);
Console.WriteLine(result);
```

### PHP

```php
<?php
// Ambiente de pruebas. 
$baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
$url = "{$baseUrl}/SetDocument";

// Reemplaza por el JSON del objeto DocumentType según el tipo de documento
$payload = "{\"Documento\": {}}";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Content-Type: application/json", "Accept: application/json"],
    CURLOPT_TIMEOUT => 60,
]);

$response = curl_exec($ch);
if ($response === false) {
    die("Error cURL: " . curl_error($ch));
}
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo $status . PHP_EOL;
echo $response;
```

### Python

```python
import requests

# Ambiente de pruebas. 
base_url = "https://micro.conexusit.com/corp/demo/api/Service.svc"
url = f"{base_url}/SetDocument"

# Reemplaza por el objeto DocumentType según el tipo de documento
payload = {"Documento": {}}

response = requests.post(url, json=payload, headers={"Accept": "application/json"}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "SetDocumentResult": {
    "CodQR": "<texto para el código QR del documento>",
    "Base64QR": "<imagen del código QR en base64>",
    "CodResp": "OK",
    "CodigoTransaccion": "<CUFE o CUDE del documento>",
    "NumeroTransaccion": "SETT0000001",
    "DetalleRespuesta": "...",
    "Detalles": "...",
    "IdTransaccion": "<identificador interno de la transacción>",
    "PDFBase64": null,
    "Proceso": [
      {
        "Order": 1,
        "Proceso": "RECIB",
        "Mensaje": "...",
        "FechaHoraAccion": "<fecha y hora del evento>"
      }
    ],
    "Suscripciones": null,
    "EmailEstado": null,
    "TipoTransaccion": "RECIB",
    "XML": null,
    "FechaValidacion": "<fecha y hora de recepción>"
  }
}
```
