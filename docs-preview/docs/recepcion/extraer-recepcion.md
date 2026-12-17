# Consultar documentos recibidos

El método `ExtraerRecepcion` permite consultar los documentos electrónicos recibidos por un receptor configurado en Colfact, con múltiples criterios de filtro: rango de fechas, proveedor, periodo, documento específico (CUFE/CUDE) y eventos asociados. Además, permite identificar el estado de cada documento dentro del proceso de recepción.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerRecepcion`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExtraerRecepcion` |

## Requisito previo

Para que el módulo funcione, las facturas deben redireccionarse al correo único de recepción de facturas <recepcion@colfact.co>. El sistema procesa los correos que llegan e incluye las facturas electrónicas para su procesamiento.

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
| `fechaInicio` | `string` | No | Fecha inicial de la consulta, en formato `yyyy-MM-dd`. No puede ser posterior a `fechaFin`. |
| `fechaFin` | `string` | No | Fecha final de la consulta, en formato `yyyy-MM-dd`. |
| `identProveedor` | `string` | No | NIT del proveedor. Permite consultar los documentos recibidos de un mismo proveedor. |
| `periodo` | `string` | No | Periodo del documento, en formato `yyyyMM`. |
| `codigoTransaccion` | `string` | No | CUFE o CUDE de un documento específico. |
| `codigoEvento` | `string` | No | Código del evento por el cual filtrar. Ver [Códigos de evento](/docs/recepcion/referencia-recepcion#codigos-de-evento). |
| `tipoRechazo` | `string` | No | Tipo de rechazo por el cual filtrar. Ver [Tipos de rechazo](/docs/recepcion/referencia-recepcion#tipos-de-rechazo). |
| `esRecepcion` | `boolean` | No | Indica si se consultan los documentos que están en proceso de recepción. |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

```json
{
  "solicitud": {
    "guidEmpresa": "<GUID de la empresa receptora>",
    "fechaInicio": "2025-01-01",
    "fechaFin": "2025-01-31",
    "identProveedor": "",
    "periodo": "",
    "codigoTransaccion": "",
    "codigoEvento": "",
    "tipoRechazo": "",
    "esRecepcion": false
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "ExtraerRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "fechaInicio": "2025-01-01",
    "fechaFin": "2025-01-31",
    "identProveedor": null,
    "documentos": [
      {
        "idSegmento": "202501",
        "tipoTransaccion": "FAC",
        "numeroTransaccion": "FAC12345",
        "codigoTransaccion": "<CUFE del documento>",
        "identProveedor": "900123456",
        "nombreProveedor": "Proveedor de ejemplo S.A.S.",
        "monto": 150000,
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
| `fechaInicio` | string | Fecha inicial consultada. |
| `fechaFin` | string | Fecha final consultada. |
| `identProveedor` | string | NIT del proveedor consultado, si se envió. |
| `documentos` | array | Documentos recibidos. Ver [`DocumentRecepcionType`](/docs/recepcion/referencia-recepcion#documentrecepciontype). |

El estado de recepción de cada documento se interpreta con los campos `esRecibido` y `comentarioRecibido`; ver [Estado de recepción del documento](/docs/recepcion/referencia-recepcion#estado-de-recepcion).

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- Los filtros opcionales que se envían vacíos no restringen la consulta.
- El campo `eventos` de cada documento contiene los códigos separados por punto y coma, por ejemplo `"02;030;032;033"`.
- Casos de uso comunes: consultar facturas recibidas por rango de fechas, validar el estado de recepción, filtrar por proveedor y consultar los eventos de un documento.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerRecepcion`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/ExtraerRecepcion";

var json = @"{
  ""solicitud"": {
    ""guidEmpresa"": ""<GUID de la empresa receptora>"",
    ""fechaInicio"": ""2025-01-01"",
    ""fechaFin"": ""2025-01-31"",
    ""identProveedor"": """",
    ""periodo"": """",
    ""codigoTransaccion"": """",
    ""codigoEvento"": """",
    ""tipoRechazo"": """",
    ""esRecepcion"": false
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
$url = "{$baseUrl}/ExtraerRecepcion";

$payload = json_encode([
    "solicitud" => [
        "guidEmpresa" => "<GUID de la empresa receptora>",
        "fechaInicio" => "2025-01-01",
        "fechaFin" => "2025-01-31",
        "identProveedor" => "",
        "periodo" => "",
        "codigoTransaccion" => "",
        "codigoEvento" => "",
        "tipoRechazo" => "",
        "esRecepcion" => false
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
url = f"{base_url}/ExtraerRecepcion"

payload = {
    "solicitud": {
        "guidEmpresa": "<GUID de la empresa receptora>",
        "fechaInicio": "2025-01-01",
        "fechaFin": "2025-01-31",
        "identProveedor": "",
        "periodo": "",
        "codigoTransaccion": "",
        "codigoEvento": "",
        "tipoRechazo": "",
        "esRecepcion": False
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
  "ExtraerRecepcionResult": {
    "Estado": "OK",
    "DetalleEstado": "Consulta exitosa",
    "fechaInicio": "2025-01-01",
    "fechaFin": "2025-01-31",
    "identProveedor": null,
    "documentos": [
      {
        "idSegmento": "202501",
        "tipoTransaccion": "FAC",
        "numeroTransaccion": "FAC12345",
        "codigoTransaccion": "<CUFE del documento>",
        "identProveedor": "900123456",
        "nombreProveedor": "Proveedor de ejemplo S.A.S.",
        "monto": 150000,
        "esRecibido": true,
        "eventos": "02;030;032;033"
      }
    ]
  }
}
```
