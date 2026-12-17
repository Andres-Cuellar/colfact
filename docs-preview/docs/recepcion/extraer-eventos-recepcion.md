# Consultar los eventos de un documento recibido

El método `ExtraerEventosRecepcion` permite consultar y descargar los eventos generados para un documento electrónico recibido, identificado por su CUFE o CUDE. Es útil para conocer el estado del documento en el proceso de recepción (acuse, aceptación, rechazo, etc.).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerEventosRecepcion`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExtraerEventosRecepcion` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Cuerpo de la solicitud

La solicitud se envía dentro de un objeto `solicitud`.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `guidEmpresa` | `string` | Sí | Identificador único de la empresa receptora. Se asigna al configurar e implementar el cliente. |
| `codigoTransaccion` | `string` | Sí | CUFE o CUDE del documento cuyos eventos se desean consultar. |
| `periodo` | `string` | Sí | Año y mes de emisión del documento, en formato `yyyyMM` (por ejemplo, `202501`). Debe coincidir con la fecha de emisión del documento. |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

```json
{
  "solicitud": {
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "periodo": "202501"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "ExtraerEventosRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "<CUFE del documento>",
    "periodo": "202501",
    "eventos": [
      {
        "idSegmento": 202501,
        "tipoTransaccion": "R_FAC",
        "codigoEvento": "030",
        "descripcionEvento": "Acuse de recibo del documento",
        "estado": "EXITO",
        "codigoTransaccion": "<CUDE del evento>",
        "XML": "<ApplicationResponse>"
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | string | Resultado de la operación: `OK` o `ERROR`. |
| `DetalleEstado` | string | Mensaje descriptivo del resultado o del error presentado. |
| `guidEmpresa` | string | Identificador de la empresa receptora. |
| `codigoTransaccion` | string | CUFE o CUDE del documento. |
| `periodo` | string | Periodo consultado. |
| `eventos` | array | Eventos del documento. Ver [`EventoDocumentoType`](/docs/recepcion/referencia-recepcion#eventodocumentotype). |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- Permite consultar tanto eventos en proceso como finalizados.
- El campo `XML` de cada evento contiene el `ApplicationResponse` generado.
- Para los eventos de rechazo (`031`) se devuelven los campos `tipoRechazo` y `nombreRechazo`.
- Para conocer solo el último evento de un documento, usa [`EventosCUFE`](/docs/consultas/eventos-cufe).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerEventosRecepcion`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/ExtraerEventosRecepcion";

var json = @"{
  ""solicitud"": {
    ""guidEmpresa"": ""<GUID de la empresa receptora>"",
    ""codigoTransaccion"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""periodo"": ""202501""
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
$url = "{$baseUrl}/ExtraerEventosRecepcion";

$payload = json_encode([
    "solicitud" => [
        "guidEmpresa" => "<GUID de la empresa receptora>",
        "codigoTransaccion" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "periodo" => "202501"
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
url = f"{base_url}/ExtraerEventosRecepcion"

payload = {
    "solicitud": {
        "guidEmpresa": "<GUID de la empresa receptora>",
        "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "periodo": "202501"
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
  "ExtraerEventosRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "<CUFE del documento>",
    "periodo": "202501",
    "eventos": [
      {
        "idSegmento": 202501,
        "tipoTransaccion": "R_FAC",
        "codigoEvento": "030",
        "descripcionEvento": "Acuse de recibo del documento",
        "estado": "EXITO",
        "codigoTransaccion": "<CUDE del evento>",
        "XML": "<ApplicationResponse>"
      }
    ]
  }
}
```
