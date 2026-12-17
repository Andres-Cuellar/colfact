# Extraer los CUFE de un reporte de la DIAN

El método `ParseDianReport` recibe, codificado en Base64, el reporte Excel de documentos que se descarga del portal de la DIAN y devuelve la lista de CUFE encontrados, con información complementaria de cada documento (número, fecha, NIT y razón social del emisor) cuando el reporte la incluye.

Es el primer paso para descargar los XML de los documentos: con los CUFE obtenidos puede llamar a [`GetXmlByCufe`](/docs/consulta-documentos/get-xml-by-cufe).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ParseDianReport`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ParseDianReport` |

## Parámetros de entrada

La autenticación se hace con el campo `GuidSistemaIntegrado` del cuerpo de la solicitud; no se requiere token ni API Key en los encabezados. El GUID lo entrega Conexus IT al registrar el sistema integrado.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `ExcelBase64` | `string` | Sí | Contenido del archivo Excel (`.xlsx`) codificado en Base64. Es el reporte de documentos descargado del portal de la DIAN. |
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado registrado en Colfact. |

**Encabezado requerido:** `Content-Type: application/json`.

### Cómo obtener el Excel en Base64

1. Descargue el reporte de documentos desde el portal de la DIAN (<https://catalogo-vpfe.dian.gov.co>) en formato `.xlsx`.
2. Codifica el archivo en Base64:

```csharp
// C#
var bytes = File.ReadAllBytes("reporte_dian.xlsx");
var base64 = Convert.ToBase64String(bytes);
```

```js
// Node.js
const base64 = fs.readFileSync("reporte_dian.xlsx").toString("base64");

// Navegador (FileReader)
const reader = new FileReader();
reader.readAsDataURL(file);
reader.onload = () => {
  const base64 = reader.result.split(",")[1];
};
```

## Ejemplo de solicitud

```json
{
  "ExcelBase64": "UEsDBBQAAAAIAA...",
  "GuidSistemaIntegrado": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa (200 OK)

```json
{
  "ParseDianReportResult": {
    "TotalEncontrados": 3,
    "Errores": [],
    "Cufes": [
      {
        "Cufe": "<CUFE de 96 caracteres>",
        "TipoDocumento": "FAC",
        "NumeroDocumento": "PREF-000123",
        "NitEmisor": "900123456",
        "RazonSocial": "Empresa Ejemplo SAS",
        "FechaEmision": "2026-06-15T00:00:00",
        "Grupo": "Emitido"
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `TotalEncontrados` | `int` | Número total de CUFE extraídos del reporte. |
| `Errores` | `string[]` | Filas que no pudieron procesarse, con el motivo del error. Vacía si todo fue exitoso. |
| `Cufes` | `array` | Lista de documentos encontrados. |
| `Cufes[].Cufe` | `string` | CUFE o CUNE del documento. Mínimo 32 caracteres. |
| `Cufes[].TipoDocumento` | `string` | Tipo de documento (`FAC`, `NC`, `ND`, `NE`, etc.). Puede ser `null` si el reporte no incluye esta columna. |
| `Cufes[].NumeroDocumento` | `string` | Número o prefijo del documento. Puede ser `null`. |
| `Cufes[].NitEmisor` | `string` | NIT del emisor del documento. Puede ser `null`. |
| `Cufes[].RazonSocial` | `string` | Razón social del emisor. Puede ser `null`. |
| `Cufes[].FechaEmision` | `datetime` | Fecha de emisión del documento. Puede ser `null`. |
| `Cufes[].Grupo` | `string` | Grupo del documento según la clasificación de la DIAN (por ejemplo, `Emitido` o `Recibido`). Puede ser `null`. |

### Respuestas de error

| Código HTTP | Causa | Ejemplo de respuesta |
|---|---|---|
| `400 Bad Request` | `ExcelBase64` falta o no es válido, o `GuidSistemaIntegrado` está vacío. | `{"ParseDianReportResult": {"Error": "ExcelBase64 es requerido."}}` |
| `401 Unauthorized` | `GuidSistemaIntegrado` no está registrado en el sistema. | `{"ParseDianReportResult": {"Error": "Sistema integrado '<guid>' no encontrado."}}` |

## Flujo de integración recomendado

Para descargar los XML de los documentos de un reporte de la DIAN:

| Paso | Acción | Método |
|---|---|---|
| 1 | El usuario descarga el reporte de documentos desde el portal de la DIAN (`.xlsx`). | Portal DIAN (externo) |
| 2 | El sistema convierte el archivo a Base64 y llama a `ParseDianReport`. | `POST /ParseDianReport` |
| 3 | El sistema recibe la lista de CUFE con la información de cada documento. | — |
| 4 | Para cada CUFE de interés, el sistema llama a `GetXmlByCufe`. | [`GET /GetXmlByCufe/{cufe}`](/docs/consulta-documentos/get-xml-by-cufe) |
| 5 | El sistema recibe el XML firmado, lo decodifica y lo almacena o procesa. | — |

## Consideraciones importantes

- Revise la lista `Errores`: un reporte puede procesarse parcialmente y devolver CUFE junto con filas que no se pudieron leer.
- Procese los CUFE de forma **secuencial**, no en paralelo masivo: cada llamada a `GetXmlByCufe` consulta la DIAN en tiempo real y un volumen alto de consultas simultáneas puede generar tiempos de respuesta elevados o rechazos por límite de peticiones.
- Las consultas a `GetXmlByCufe` pueden tardar entre 2 y 15 segundos; configure un timeout mínimo de 30 segundos en el cliente HTTP.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ParseDianReport`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/ParseDianReport";

var json = @"{
  ""ExcelBase64"": ""UEsDBBQAAAAIAA..."",
  ""GuidSistemaIntegrado"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx""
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
$url = "{$baseUrl}/ParseDianReport";

$payload = json_encode([
    "ExcelBase64" => "UEsDBBQAAAAIAA...",
    "GuidSistemaIntegrado" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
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
url = f"{base_url}/ParseDianReport"

payload = {
    "ExcelBase64": "UEsDBBQAAAAIAA...",
    "GuidSistemaIntegrado": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
}

response = requests.post(url, json=payload, headers={"Accept": "application/json"}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "ParseDianReportResult": {
    "TotalEncontrados": 3,
    "Errores": [],
    "Cufes": [
      {
        "Cufe": "<CUFE de 96 caracteres>",
        "TipoDocumento": "FAC",
        "NumeroDocumento": "PREF-000123",
        "NitEmisor": "900123456",
        "RazonSocial": "Empresa Ejemplo SAS",
        "FechaEmision": "2026-06-15T00:00:00",
        "Grupo": "Emitido"
      }
    ]
  }
}
```
