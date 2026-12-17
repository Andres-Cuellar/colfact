# Exportar el reporte de documentos consultados

El método `ExportReport` permite consultar y exportar el detalle de los documentos electrónicos consultados ante la DIAN, aplicando filtros por sistema integrado, rango de fechas, emisor, código de respuesta de la DIAN y tipo de documento.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExportReport`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExportReport` |

## Parámetros de entrada

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la consulta. |
| `FechaInicial` | `string` | Sí | Fecha inicial del rango de búsqueda, en formato `yyyy-MM-dd`. |
| `FechaFinal` | `string` | Sí | Fecha final del rango de búsqueda, en formato `yyyy-MM-dd`. Internamente se ajusta para abarcar todo el día (hasta las 23:59:59.999). |
| `GuidIssuer` | `string` | No | GUID del emisor. Si no se envía, o se envía `null` o vacío, la búsqueda no se filtra por emisor. |
| `DianResponseCode` | `string` | No | Código de respuesta de la DIAN por el cual filtrar, por ejemplo `"100"`, `"400"` o `"401"`. Si es `null`, no se filtra. |
| `DocumentTypeCode` | `string` | No | Tipo de documento por el cual filtrar, por ejemplo `"FAC"`, `"NCR"` o `"NDB"`. Ver [Tipos de transacción](/docs/consultas/referencia-respuestas#tipotransaccion). Si es `null`, no se filtra. |

## Ejemplo de solicitud

```json
{
  "GuidSistemaIntegrado": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "GuidIssuer": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "FechaInicial": "2026-09-14",
  "FechaFinal": "2026-09-14",
  "DianResponseCode": null,
  "DocumentTypeCode": null
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa (200 OK)

```json
{
  "ExportReportResult": {
    "TotalDocuments": 1,
    "DocumentsRetrievals": [
      {
        "Id": 43,
        "NitIssuer": "900123456",
        "BusinesNameIssuer": "Empresa de ejemplo S.A.S.",
        "Cufe": "<CUFE o CUDE del documento>",
        "DocumentType": "FAC",
        "Source": "DIAN",
        "DianResponseCode": "100",
        "MessageResponseDian": "Accion completada OK",
        "QueriedAt": "2026-09-14T06:31:36.380522Z",
        "CreatedOn": "2026-09-14T06:31:36.4796Z"
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `TotalDocuments` | `int` | Cantidad total de documentos encontrados según los filtros aplicados. |
| `DocumentsRetrievals` | `array` | Listado de documentos encontrados. |
| `DocumentsRetrievals[].Id` | `long` | Identificador interno del registro. |
| `DocumentsRetrievals[].NitIssuer` | `string` | NIT del emisor relacionado con el CUFE. |
| `DocumentsRetrievals[].BusinesNameIssuer` | `string` | Razón social del emisor relacionado con el CUFE. |
| `DocumentsRetrievals[].Cufe` | `string` | CUFE o CUDE del documento electrónico. |
| `DocumentsRetrievals[].DocumentType` | `string` | Código del tipo de documento (`FAC`, `NCR`, `NDB`, etc.). |
| `DocumentsRetrievals[].Source` | `string` | Origen del documento, por ejemplo `DIAN`. |
| `DocumentsRetrievals[].DianResponseCode` | `string` | Código de respuesta devuelto por la DIAN. |
| `DocumentsRetrievals[].MessageResponseDian` | `string` | Mensaje descriptivo de la respuesta de la DIAN. |
| `DocumentsRetrievals[].QueriedAt` | `datetime` | Fecha y hora en que se consultó el documento ante la DIAN. |
| `DocumentsRetrievals[].CreatedOn` | `datetime` | Fecha y hora de creación del registro. |

### Respuestas de error

| Código HTTP | Causa | Ejemplo de respuesta |
|---|---|---|
| `400 Bad Request` | `FechaInicial` o `FechaFinal` no tienen un formato de fecha válido, o no se envía `GuidSistemaIntegrado`. | `{"ExportReportResult": "La FechaFinal no tiene un formato válido."}` |
| `401 Unauthorized` | `GuidSistemaIntegrado` no coincide con ningún sistema integrado registrado en la plataforma. | `{"ExportReportResult": {"Error": "Sistema integrado '<guid>' no encontrado."}}` |

## Consideraciones importantes

- `GuidSistemaIntegrado`, `FechaInicial` y `FechaFinal` son obligatorios.
- Los filtros opcionales que se envían en `null` o vacíos no restringen la búsqueda.
- El reporte incluye todas las consultas registradas, también las que no generaron consumo (código DIAN diferente de `100`); filtra por `DianResponseCode` para obtener solo las exitosas.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExportReport`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/ExportReport";

var json = @"{
  ""GuidSistemaIntegrado"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
  ""GuidIssuer"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
  ""FechaInicial"": ""2026-09-14"",
  ""FechaFinal"": ""2026-09-14"",
  ""DianResponseCode"": null,
  ""DocumentTypeCode"": null
}";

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
$url = "{$baseUrl}/ExportReport";

$payload = json_encode([
    "GuidSistemaIntegrado" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "GuidIssuer" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "FechaInicial" => "2026-09-14",
    "FechaFinal" => "2026-09-14",
    "DianResponseCode" => null,
    "DocumentTypeCode" => null
]);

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
url = f"{base_url}/ExportReport"

payload = {
    "GuidSistemaIntegrado": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "GuidIssuer": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "FechaInicial": "2026-09-14",
    "FechaFinal": "2026-09-14",
    "DianResponseCode": None,
    "DocumentTypeCode": None
}

response = requests.post(url, json=payload, headers={"Accept": "application/json"}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "ExportReportResult": {
    "TotalDocuments": 1,
    "DocumentsRetrievals": [
      {
        "Id": 43,
        "NitIssuer": "900123456",
        "BusinesNameIssuer": "Empresa de ejemplo S.A.S.",
        "Cufe": "<CUFE o CUDE del documento>",
        "DocumentType": "FAC",
        "Source": "DIAN",
        "DianResponseCode": "100",
        "MessageResponseDian": "Accion completada OK",
        "QueriedAt": "2026-09-14T06:31:36.380522Z",
        "CreatedOn": "2026-09-14T06:31:36.4796Z"
      }
    ]
  }
}
```
