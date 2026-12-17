# Descargar un documento recibido

El método `ExtraerDocumentoRecepcion` permite descargar el XML y el PDF (en Base64, si está disponible) de un documento electrónico recibido, identificado por su CUFE o CUDE, junto con la información detallada del documento.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerDocumentoRecepcion`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExtraerDocumentoRecepcion` |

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
| `codigoTransaccion` | `string` | Sí | CUFE o CUDE del documento. |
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
  "ExtraerDocumentoRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "<CUFE del documento>",
    "periodo": "202501",
    "XML": "<XML del documento>",
    "PDF": "<PDF en Base64>",
    "documentos": [
      {
        "idSegmento": 202501,
        "tipoTransaccion": "FAC",
        "numeroTransaccion": "FAC12345",
        "esRecibido": true,
        "eventos": "02;030;032;033"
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
| `periodo` | string | Periodo del documento. |
| `XML` | string | Contenido XML del documento. |
| `PDF` | string | PDF del documento en Base64. Puede venir vacío. |
| `documentos` | array | Información detallada del documento. Ver [`DocumentRecepcionType`](/docs/recepcion/referencia-recepcion#documentrecepciontype). |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- El XML siempre se devuelve si el documento existe.
- El campo `PDF` va vacío si el correo recibido no contenía el PDF.
- El periodo debe coincidir con la fecha de emisión del documento.
- Útil para descarga de soportes, auditoría documental e integración con sistemas contables.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerDocumentoRecepcion`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/ExtraerDocumentoRecepcion";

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
$url = "{$baseUrl}/ExtraerDocumentoRecepcion";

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
url = f"{base_url}/ExtraerDocumentoRecepcion"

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
  "ExtraerDocumentoRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "<CUFE del documento>",
    "periodo": "202501",
    "XML": "<XML del documento>",
    "PDF": "<PDF en Base64>",
    "documentos": [
      {
        "idSegmento": 202501,
        "tipoTransaccion": "FAC",
        "numeroTransaccion": "FAC12345",
        "esRecibido": true,
        "eventos": "02;030;032;033"
      }
    ]
  }
}
```
