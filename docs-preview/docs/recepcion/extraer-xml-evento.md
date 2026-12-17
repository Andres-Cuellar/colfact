# Descargar el XML de un evento

El método `ExtraerXmlEvento` devuelve el XML del evento RADIAN (`ApplicationResponse`) identificado por su CUDE, como texto. Si lo necesita codificado en Base64, use [`ExtraerXmlEventoBase64`](/docs/recepcion/extraer-xml-evento-base64).

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerXmlEvento/{cude}/{recepcion}/{periodo}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `ExtraerXmlEvento` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de ruta

Los parámetros se envían en la ruta de la URL.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `CUDE` | `string` | Sí | Código único del evento (CUDE). Se obtiene, por ejemplo, del campo `codigoTransaccion` de cada evento en [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion) o [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision). |
| `recepcion` | `string` | Sí | Indica si el evento corresponde a un documento recibido (`true`) o emitido (`false`). |
| `periodo` | `string` | Sí | Periodo del evento, en formato `aaaa-mm` (por ejemplo, `2025-01`). |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerXmlEvento/<CUDE del evento>/true/2025-01
GuidSistemaIntegrado: <GUID del sistema integrado>
```

## Estructura de la respuesta

La respuesta es un texto (`string`) con el XML completo del evento (`ApplicationResponse`).

### Ejemplo de respuesta

```json
"<?xml version=\"1.0\" encoding=\"utf-8\"?><ApplicationResponse xmlns=\"urn:oasis:names:specification:ubl:schema:xsd:ApplicationResponse-2\" ...>...</ApplicationResponse>"
```

Como la respuesta es un texto JSON, las comillas del XML llegan escapadas (`\"`); al deserializar la respuesta obtiene el XML original.

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- El XML corresponde al `ApplicationResponse` del evento validado por la DIAN.
- Para consultar el listado de eventos de un documento y obtener su CUDE, usa [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion) (documentos recibidos) o [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision) (documentos emitidos).

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerXmlEvento/{cude}/{recepcion}/{periodo}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var cude = "<CUDE del evento>";
var recepcion = "true";
var periodo = "2025-01";

var url = $"{baseUrl}/ExtraerXmlEvento/{cude}/{recepcion}/{periodo}";

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("GuidSistemaIntegrado", guidSistemaIntegrado);
var response = await client.GetAsync(url);
var result = await response.Content.ReadAsStringAsync();

Console.WriteLine((int)response.StatusCode);
Console.WriteLine(result);
```

### PHP

```php
<?php
// Ambiente de pruebas.
$baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
$guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
$cude = "<CUDE del evento>";
$recepcion = "true";
$periodo = "2025-01";

$url = "{$baseUrl}/ExtraerXmlEvento/{$cude}/{$recepcion}/{$periodo}";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "Accept: application/json",
        "GuidSistemaIntegrado: {$guidSistemaIntegrado}",
    ],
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
guid_sistema_integrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
cude = "<CUDE del evento>"
recepcion = "true"
periodo = "2025-01"

url = f"{base_url}/ExtraerXmlEvento/{cude}/{recepcion}/{periodo}"

response = requests.get(url, headers={
        "Accept": "application/json",
        "GuidSistemaIntegrado": guid_sistema_integrado,
    }, timeout=60)

print(response.status_code)
print(response.text)
```

## Respuesta de ejemplo

```json
"<?xml version=\"1.0\" encoding=\"utf-8\"?><ApplicationResponse xmlns=\"urn:oasis:names:specification:ubl:schema:xsd:ApplicationResponse-2\" ...>...</ApplicationResponse>"
```
