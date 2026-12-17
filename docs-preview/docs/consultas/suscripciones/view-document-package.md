# Consultar paquetes de documentos

Este método permite consultar los paquetes de documentos asociados a un sistema integrado, identificado mediante el encabezado `GuidSistemaIntegrado`. La respuesta incluye el socio de negocio relacionado, las cantidades contratadas y consumidas, las fechas de vigencia, el estado y los límites de consumo por tipo de servicio.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ViewDocumentPackage`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `ViewDocumentPackage` |

## Parámetros de entrada

Este método no recibe parámetros en la URL. Los datos se envían en los encabezados del mensaje.

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | Identificador único del sistema integrado cuyos paquetes se desean consultar. |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/ViewDocumentPackage
GuidSistemaIntegrado: yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
```

## Estructura de la respuesta

| Campo | Descripción |
|---|---|
| `Status` | Estado del resultado de la consulta. |
| `StatusDetails` | Información adicional sobre el resultado de la operación o los posibles errores. |
| `DocumentPackages` | Lista de paquetes de documentos asociados al sistema integrado. Ver [`DocumentPackageType`](/docs/consultas/referencia-respuestas#documentpackagetype). |

Cada paquete incluye la suscripción relacionada ([`SuscripcionType`](/docs/consultas/referencia-respuestas#suscripciontype)) y los límites por servicio ([`DocumentPackageLimitType`](/docs/consultas/referencia-respuestas#documentpackagelimittype)), identificados con los [códigos de tipo de servicio](/docs/consultas/referencia-respuestas#servicetypecode).

## Consideraciones importantes

- `TotalQuantity` indica el cupo total configurado; `ConsumedQuantity`, el consumo registrado, y `RemainingQuantity`, el saldo disponible.
- `StartDate` y `EndDate` permiten identificar el período de vigencia configurado.
- Los valores de `Status` deben interpretarse de acuerdo con las reglas y los estados definidos por el servicio.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ViewDocumentPackage`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy";

var url = $"{baseUrl}/ViewDocumentPackage";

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
$guidSistemaIntegrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy";

$url = "{$baseUrl}/ViewDocumentPackage";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Accept: application/json", "GuidSistemaIntegrado: $guidSistemaIntegrado"],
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
guid_sistema_integrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy"

url = f"{base_url}/ViewDocumentPackage"

response = requests.get(url, headers={"Accept": "application/json", "GuidSistemaIntegrado": guid_sistema_integrado}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "ViewDocumentPackageResult": {
    "Status": "...",
    "StatusDetails": "...",
    "DocumentPackages": [
      {
        "IntegratedSystemId": 0,
        "BusinessPartnerId": 0,
        "TotalQuantity": 0,
        "ConsumedQuantity": 0,
        "RemainingQuantity": 0,
        "StartDate": "yyyy-MM-dd",
        "EndDate": "yyyy-MM-dd",
        "Status": "...",
        "DocumentPackageLimit": [
          {
            "ServiceTypeCode": "FE",
            "TotalQuantity": 0,
            "ConsumedQuantity": 0,
            "RemainingQuantity": 0
          }
        ],
        "Subscription": {
          "...": "..."
        }
      }
    ]
  }
}
```
