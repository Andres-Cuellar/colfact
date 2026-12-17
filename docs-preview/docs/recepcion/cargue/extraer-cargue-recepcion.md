# Consultar el resultado de un cargue

El método `ExtraerCargueRecepcion` permite consultar el estado de los documentos cargados al módulo de recepción, tanto los de un cargue masivo ([`CargarDocumentoRecepcionMasivo`](/docs/recepcion/cargue/cargar-documento-recepcion-masivo)) como los de un cargue individual ([`CargarDocumentoByCUFE`](/docs/recepcion/cargue/cargar-documento-by-cufe)).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerCargueRecepcion`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExtraerCargueRecepcion` |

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
| `IdArchivoExcel` | `int` | Condicional | Identificador devuelto por `CargarDocumentoRecepcionMasivo`. Obligatorio para consultar un cargue masivo. |
| `CUFE` | `string` | Condicional | CUFE del documento. Obligatorio para consultar un cargue individual; en un cargue masivo permite filtrar un documento específico. |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

**Cargue masivo (por `IdArchivoExcel`)**

```json
{
  "solicitud": {
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "CUFE": "",
    "IdArchivoExcel": 125
  }
}
```

**Cargue individual (por `CUFE`)**

```json
{
  "solicitud": {
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "CUFE": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "ExtraerCargueRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:35:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "IdArchivoExcel": 125,
    "DocumentosRecibidos": [
      {
        "CodigoTransaccion": "<CUFE del documento>",
        "NumeroTransaccion": "FAC12345",
        "IdentEmisor": "900123456",
        "NombreEmisor": "Proveedor de ejemplo S.A.S.",
        "Iva": 23950,
        "Total": 150000,
        "Estado": "EXITO",
        "Observacion": "<detalle del procesamiento>",
        "FechaHoraEmision": "2025-01-10T14:30:00",
        "FechaHoraCreacion": "2025-01-15T10:31:00"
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
| `FechaHoraSolicitud` | datetime | Fecha y hora de la consulta. |
| `GuidEmpresa` | string | GUID de la empresa. |
| `IdArchivoExcel` | int | Identificador del archivo procesado. |
| `DocumentosRecibidos` | array | Documentos del cargue (ver tabla siguiente). |

### Documentos del cargue (`DocumentosRecibidos`)

| Campo | Tipo | Descripción |
|---|---|---|
| `CodigoTransaccion` | string | Código de la transacción (CUFE) del documento. |
| `NumeroTransaccion` | string | Número del documento. |
| `IdentEmisor` | string | NIT del emisor. |
| `NombreEmisor` | string | Nombre del emisor. |
| `Iva` | decimal | Valor del IVA. |
| `Total` | decimal | Valor total del documento. |
| `Estado` | string | Estado del proceso (ver tabla siguiente). |
| `Observacion` | string | Mensaje o detalle del procesamiento. |
| `FechaHoraEmision` | datetime | Fecha de emisión del documento. |
| `FechaHoraCreacion` | datetime | Fecha de registro en el sistema. |

### Estados del cargue

| Estado | Descripción |
|---|---|
| `RECIB` | Documento recibido. |
| `PROCE` | En proceso. |
| `EXITO` | Procesado correctamente. |
| `ERROR` | Falla en el procesamiento; revise `Observacion`. |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- Puede haber un tiempo de procesamiento antes de obtener el estado final; consulta periódicamente hasta obtener `EXITO` o `ERROR`.
- El campo `Observacion` contiene el detalle del resultado de cada documento.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerCargueRecepcion`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/ExtraerCargueRecepcion";

var json = @"{
  ""solicitud"": {
    ""GuidEmpresa"": ""<GUID de la empresa receptora>"",
    ""CUFE"": """",
    ""IdArchivoExcel"": 125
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
$url = "{$baseUrl}/ExtraerCargueRecepcion";

$payload = json_encode([
    "solicitud" => [
        "GuidEmpresa" => "<GUID de la empresa receptora>",
        "CUFE" => "",
        "IdArchivoExcel" => 125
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
url = f"{base_url}/ExtraerCargueRecepcion"

payload = {
    "solicitud": {
        "GuidEmpresa": "<GUID de la empresa receptora>",
        "CUFE": "",
        "IdArchivoExcel": 125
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
  "ExtraerCargueRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "FechaHoraSolicitud": "2025-01-15T10:35:00-05:00",
    "GuidEmpresa": "<GUID de la empresa receptora>",
    "IdArchivoExcel": 125,
    "DocumentosRecibidos": [
      {
        "CodigoTransaccion": "<CUFE del documento>",
        "NumeroTransaccion": "FAC12345",
        "IdentEmisor": "900123456",
        "NombreEmisor": "Proveedor de ejemplo S.A.S.",
        "Iva": 23950,
        "Total": 150000,
        "Estado": "EXITO",
        "Observacion": "<detalle del procesamiento>",
        "FechaHoraEmision": "2025-01-10T14:30:00",
        "FechaHoraCreacion": "2025-01-15T10:31:00"
      }
    ]
  }
}
```
