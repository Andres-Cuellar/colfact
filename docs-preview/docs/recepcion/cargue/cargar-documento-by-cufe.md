# Cargar un documento recibido por CUFE

El método `CargarDocumentoByCUFE` permite registrar en el módulo de recepción una factura electrónica a partir de su CUFE, previamente registrado en la DIAN. Es útil para mitigar inconvenientes en el cargue de facturas que no llegaron por correo.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarDocumentoByCUFE`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `CargarDocumentoByCUFE` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Cuerpo de la solicitud

La solicitud se envía dentro de un objeto `solicitud`.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidEmpresa` | `string` | Sí | GUID de la empresa registrada en Colfact. |
| `CUFE` | `string` | Sí | Código único de la factura electrónica. |
| `NumeroDocumento` | `string` | Sí | Número del documento (prefijo y consecutivo). |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

```json
{
  "solicitud": {
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "CUFE": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "NumeroDocumento": "FAC12345"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "CargarDocumentoByCUFEResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:30:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "CUFE": "<CUFE del documento>",
    "NumeroDocumento": "FAC12345"
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | string | Resultado de la operación: `OK` o `ERROR`. |
| `DetalleEstado` | string | Mensaje descriptivo del resultado o del error presentado. |
| `FechaHoraSolicitud` | datetime | Fecha y hora de la operación. |
| `GuidEmpresa` | string | Empresa que realizó el cargue. |
| `CUFE` | string | CUFE del documento. |
| `NumeroDocumento` | string | Número del documento procesado. |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- El CUFE debe existir previamente en la DIAN y el documento debe estar correctamente registrado.
- Este método solo realiza el cargue inicial; no valida el estado final. Consulte el resultado con [`ExtraerCargueRecepcion`](/docs/recepcion/cargue/extraer-cargue-recepcion) enviando el mismo `CUFE`.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarDocumentoByCUFE`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/CargarDocumentoByCUFE";

var json = @"{
  ""solicitud"": {
    ""GuidEmpresa"": ""<GUID de la empresa receptora>"",
    ""CUFE"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""NumeroDocumento"": ""FAC12345""
  }
}";

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("GuidSistemaIntegrado", guidSistemaIntegrado);
var request = new HttpRequestMessage(HttpMethod.Post, url);
request.Content = new StringContent(json, Encoding.UTF8, "application/json");

var response = await client.SendAsync(request);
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
$url = "{$baseUrl}/CargarDocumentoByCUFE";

$payload = json_encode([
    "solicitud" => [
        "GuidEmpresa" => "<GUID de la empresa receptora>",
        "CUFE" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "NumeroDocumento" => "FAC12345"
    ]
]);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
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
url = f"{base_url}/CargarDocumentoByCUFE"

payload = {
    "solicitud": {
        "GuidEmpresa": "<GUID de la empresa receptora>",
        "CUFE": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "NumeroDocumento": "FAC12345"
    }
}

response = requests.post(
    url,
    json=payload,
    headers={
        "Accept": "application/json",
        "GuidSistemaIntegrado": guid_sistema_integrado,
    },
    timeout=60,
)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "CargarDocumentoByCUFEResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:30:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "CUFE": "<CUFE del documento>",
    "NumeroDocumento": "FAC12345"
  }
}
```
