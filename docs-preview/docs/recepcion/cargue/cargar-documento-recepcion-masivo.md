# Cargar documentos recibidos de forma masiva

El método `CargarDocumentoRecepcionMasivo` permite cargar de forma masiva las facturas electrónicas recibidas, a partir del archivo Excel que se descarga del portal de la DIAN, enviado en Base64.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarDocumentoRecepcionMasivo`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `CargarDocumentoRecepcionMasivo` |

## Requisito previo

El método exige una contraseña en el encabezado `password` de la solicitud.

:::warning[Contraseña de acceso]

La contraseña **no se publica en esta documentación**. Solicítela a [soporte de Colfact](/docs/soporte) y guárdela en un archivo de configuración o en una variable de entorno, nunca en el código fuente.

:::


## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `password` | `string` | Sí | Contraseña de seguridad para consumir el servicio. Solicítela a soporte. |
| `Content-Type` | `string` | Sí | Debe ser `application/json`. |

### Cuerpo de la solicitud

La solicitud se envía dentro de un objeto `solicitudMasiva`.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidEmpresa` | `string` | Sí | GUID de la empresa registrada en Colfact. |
| `NombreArchivo` | `string` | Sí | Nombre del archivo Excel exportado desde la DIAN. |
| `Archivo` | `string` | Sí | Archivo Excel descargado de la DIAN, codificado en Base64. |

## Ejemplo de solicitud

**Encabezados**

```http
password: <contraseña suministrada por soporte>
Content-Type: application/json
```

**Cuerpo (JSON)**

```json
{
  "solicitudMasiva": {
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "NombreArchivo": "reporte_dian.xlsx",
    "Archivo": "UEsDBBQAAAAIAA..."
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "CargarDocumentoRecepcionMasivoResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:30:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "NombreArchivo": "reporte_dian.xlsx",
    "IdArchivoExcel": 125,
    "DocumentosRecibidos": [
      {
        "CUFE": "<CUFE del documento>",
        "NumeroDocumento": "FAC12345"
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
| `FechaHoraSolicitud` | datetime | Fecha y hora del procesamiento. |
| `GuidEmpresa` | string | GUID de la empresa. |
| `NombreArchivo` | string | Nombre del archivo procesado. |
| `IdArchivoExcel` | int | Identificador interno del archivo cargado. Se usa para consultar el resultado del cargue. |
| `DocumentosRecibidos` | array | Documentos encontrados en el archivo, con su `CUFE` y `NumeroDocumento`. |

## Consideraciones importantes

- Guarde el `IdArchivoExcel` de la respuesta: con él consulta el estado de cada documento en [`ExtraerCargueRecepcion`](/docs/recepcion/cargue/extraer-cargue-recepcion).
- Flujo recomendado: cargar el archivo, obtener `IdArchivoExcel`, consultar `ExtraerCargueRecepcion` y validar el estado de cada documento.
- No comparta la contraseña ni la incluya en el código fuente ni en repositorios.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarDocumentoRecepcionMasivo`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/CargarDocumentoRecepcionMasivo";

// Solicite la contraseña a su asesor comercial.
var password = "<contraseña suministrada por soporte>";

var json = @"{
  ""solicitudMasiva"": {
    ""GuidEmpresa"": ""<GUID de la empresa receptora>"",
    ""NombreArchivo"": ""reporte_dian.xlsx"",
    ""Archivo"": ""UEsDBBQAAAAIAA...""
  }
}";

using var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Post, url);
request.Headers.Add("password", password);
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
$url = "{$baseUrl}/CargarDocumentoRecepcionMasivo";

// Solicite la contraseña a su asesor comercial.
$password = "<contraseña suministrada por soporte>";

$payload = json_encode([
    "solicitudMasiva" => [
        "GuidEmpresa" => "<GUID de la empresa receptora>",
        "NombreArchivo" => "reporte_dian.xlsx",
        "Archivo" => "UEsDBBQAAAAIAA..."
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
        "password: " . $password,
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
url = f"{base_url}/CargarDocumentoRecepcionMasivo"

# Solicite la contraseña a su asesor comercial.
password = "<contraseña suministrada por soporte>"

payload = {
    "solicitudMasiva": {
        "GuidEmpresa": "<GUID de la empresa receptora>",
        "NombreArchivo": "reporte_dian.xlsx",
        "Archivo": "UEsDBBQAAAAIAA..."
    }
}

response = requests.post(
    url,
    json=payload,
    headers={"password": password, "Accept": "application/json"},
    timeout=60,
)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "CargarDocumentoRecepcionMasivoResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:30:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "NombreArchivo": "reporte_dian.xlsx",
    "IdArchivoExcel": 125,
    "DocumentosRecibidos": [
      {
        "CUFE": "<CUFE del documento>",
        "NumeroDocumento": "FAC12345"
      }
    ]
  }
}
```
