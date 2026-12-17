# Sincronizar los eventos de un documento emitido

El método `SincronizarEventosEmision` crea una **cola de sincronización** con los eventos registrados en la DIAN para una factura electrónica emitida. Es el paso previo para consultar esos eventos con [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision).

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/SincronizarEventosEmision/{cufe}/{periodo}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `SincronizarEventosEmision` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidEmpresa` | `string` | Sí | GUID de la empresa emisora registrada en Colfact. |
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de ruta

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `CUFE` | `string` | Sí | Código único de facturación electrónica del documento. |
| `Periodo` | `string` | Sí | Periodo de la fecha de emisión del documento, en formato `yyyyMM` (por ejemplo, `202503`). |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/SincronizarEventosEmision/<CUFE del documento>/202503
GuidEmpresa: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
GuidSistemaIntegrado: <GUID del sistema integrado>
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "SincronizarEventosEmisionResult": {
    "Estado": "OK",
    "DetalleEstado": "Se registro exitosamente en la cola",
    "guidEmpresa": "<GUID de la empresa emisora>",
    "CUFE": "<CUFE del documento>",
    "periodo": "202503"
  }
}
```

### Ejemplo de respuesta con error

```json
{
  "SincronizarEventosEmisionResult": {
    "Estado": "ERROR",
    "DetalleEstado": "<descripción del error presentado>"
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | `string` | Resultado de la operación: `OK` o `ERROR`. |
| `DetalleEstado` | `string` | Mensaje explicativo del resultado. |
| `guidEmpresa` | `string` | GUID de la empresa emisora. |
| `CUFE` | `string` | Código único de facturación electrónica del documento. |
| `periodo` | `string` | Periodo de emisión del documento, en formato `yyyyMM`. |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- Este método **no devuelve los eventos**: solo crea la solicitud de sincronización con la DIAN. Una vez procesada, consulta los eventos con [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision).
- La sincronización se procesa en cola; puede pasar un tiempo antes de que los eventos estén disponibles para su consulta.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/SincronizarEventosEmision/{cufe}/{periodo}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var cufe = "<CUFE del documento>";
var periodo = "202503";
var guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

var url = $"{baseUrl}/SincronizarEventosEmision/{cufe}/{periodo}";

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("GuidSistemaIntegrado", guidSistemaIntegrado);
client.DefaultRequestHeaders.Add("GuidEmpresa", guidEmpresa);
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
$cufe = "<CUFE del documento>";
$periodo = "202503";
$guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

$url = "{$baseUrl}/SincronizarEventosEmision/{$cufe}/{$periodo}";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Accept: application/json",
        "GuidSistemaIntegrado: {$guidSistemaIntegrado}", "GuidEmpresa: $guidEmpresa"],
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
cufe = "<CUFE del documento>"
periodo = "202503"
guid_empresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

url = f"{base_url}/SincronizarEventosEmision/{cufe}/{periodo}"

response = requests.get(url, headers={"Accept": "application/json", "GuidEmpresa": guid_empresa}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "SincronizarEventosEmisionResult": {
    "Estado": "OK",
    "DetalleEstado": "Se registro exitosamente en la cola",
    "guidEmpresa": "<GUID de la empresa emisora>",
    "CUFE": "<CUFE del documento>",
    "periodo": "202503"
  }
}
```
