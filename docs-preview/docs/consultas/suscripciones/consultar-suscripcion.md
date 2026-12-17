# Consultar suscripciones

Este método permite consultar las suscripciones registradas para un emisor a partir de su identificador único (`GuidEmpresa`). La respuesta contiene las cantidades contratadas y consumidas, el saldo disponible, las fechas de vigencia y el estado de cada suscripción.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ConsultarSuscripcion`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `ConsultarSuscripcion` |

## Parámetros de entrada

Este método no recibe parámetros en la URL. Los datos se envían en los encabezados del mensaje.

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidEmpresa` | `string` | Sí | Identificador único de la empresa cuyas suscripciones se desean consultar. |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/ConsultarSuscripcion
GuidEmpresa: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Estructura de la respuesta

| Campo | Descripción |
|---|---|
| `Estado` | Estado del resultado de la consulta. |
| `DetalleEstado` | Información adicional sobre el resultado de la operación o los posibles errores. |
| `Suscripciones` | Lista de suscripciones asociadas al emisor. Ver [`SuscripcionType`](/docs/consultas/referencia-respuestas#suscripciontype). |

Cada suscripción incluye su paquete de documentos ([`DocumentPackageType`](/docs/consultas/referencia-respuestas#documentpackagetype)), con los límites por servicio ([`DocumentPackageLimitType`](/docs/consultas/referencia-respuestas#documentpackagelimittype)) y sus [códigos de tipo de servicio](/docs/consultas/referencia-respuestas#servicetypecode).

## Consideraciones importantes

- `TotalQuantity` indica el cupo total configurado; `ConsumedQuantity`, el consumo registrado, y `RemainingQuantity`, el saldo disponible.
- `StartDate` y `EndDate` permiten identificar el período de vigencia configurado.
- Los valores de `Status` deben interpretarse de acuerdo con las reglas y los estados definidos por el servicio.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/ConsultarSuscripcion`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

var url = $"{baseUrl}/ConsultarSuscripcion";

using var client = new HttpClient();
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
$guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

$url = "{$baseUrl}/ConsultarSuscripcion";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Accept: application/json", "GuidEmpresa: $guidEmpresa"],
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
guid_empresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

url = f"{base_url}/ConsultarSuscripcion"

response = requests.get(url, headers={"Accept": "application/json", "GuidEmpresa": guid_empresa}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "ConsultarSuscripcionResult": {
    "Estado": "...",
    "DetalleEstado": "...",
    "Suscripciones": [
      {
        "IssuerId": 0,
        "TotalQuantity": 0,
        "ConsumedQuantity": 0,
        "RemainingQuantity": 0,
        "StartDate": "yyyy-MM-dd",
        "EndDate": "yyyy-MM-dd",
        "Status": "...",
        "DocumentPackage": {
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
              "RemainingQuantity": 0,
              "StartDate": "yyyy-MM-dd",
              "EndDate": "yyyy-MM-dd",
              "Status": "..."
            }
          ]
        }
      }
    ]
  }
}
```
