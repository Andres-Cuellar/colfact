# Consultar los eventos de un documento emitido

El método `ExtraerEventosEmision` permite extraer los eventos registrados en la DIAN (validación, acuse, recibo del bien o servicio, aceptación expresa o tácita, o rechazo) sobre una factura electrónica **emitida**, que hayan sido sincronizados previamente.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerEventosEmision`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `ExtraerEventosEmision` |

## Requisito previo

Los eventos del documento deben haberse sincronizado antes con [`SincronizarEventosEmision`](/docs/eventos-emision/sincronizar-eventos-emision).

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Cuerpo de la solicitud

La solicitud se envía dentro de un objeto `solicitud`.

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `guidEmpresa` | `string` | Sí | GUID de la empresa emisora registrada en Colfact. |
| `periodo` | `string` | Sí | Periodo de la fecha de emisión del documento, en formato `yyyyMM` (por ejemplo, `202503`). |
| `codigoTransaccion` | `string` | Sí | CUFE del documento registrado en la DIAN. |
| `codigoEvento` | `string` | No | Código del evento que se desea buscar: `02` (validación DIAN), `030` (acuse de recibo), `032` (recibo del bien o servicio), `033` (aceptación expresa), `031` (rechazo) o `034` (aceptación tácita). Si se envía vacío, se devuelven todos los eventos. |
| `esRecepcion` | `boolean` | No | Indica si el documento es recibido. Para documentos emitidos se envía `false`. |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

```json
{
  "solicitud": {
    "guidEmpresa": "<GUID de la empresa emisora>",
    "periodo": "202503",
    "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "codigoEvento": "",
    "esRecepcion": false
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "ExtraerEventosEmisionResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "guidEmpresa": "<GUID de la empresa emisora>",
    "periodo": "202503",
    "codigoTransaccion": "<CUFE del documento>",
    "eventos": [
      {
        "idTransaccion": 123456,
        "idSegmento": 202503,
        "tipoTransaccion": "E_FAC",
        "numeroTransaccion": "<número del evento>",
        "fechaEmision": "2025-03-10T09:15:00",
        "codigoTransaccion": "<CUDE del evento>",
        "estado": "EXITO",
        "descripcionEstado": "<descripción del resultado>",
        "codigoEvento": "030",
        "descripcionEvento": "Acuse de recibo de la factura",
        "tipoRechazo": null,
        "nombreRechazo": null,
        "fechaHoraIngreso": "2025-03-10T09:16:00",
        "fechaHoraEnvioAutoridad": "2025-03-10T09:16:05",
        "fechaHoraUltProceso": "2025-03-10T09:16:10",
        "XML": "<XML del evento>"
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | string | Resultado de la operación: `OK` o `ERROR`. |
| `DetalleEstado` | string | Mensaje explicativo del resultado. |
| `guidEmpresa` | string | GUID de la empresa emisora. |
| `periodo` | string | Periodo consultado, en formato `yyyyMM`. |
| `codigoTransaccion` | string | CUFE del documento. |
| `eventos` | array | Eventos sincronizados del documento (ver tabla siguiente). |

### Estructura de cada evento

| Campo | Tipo | Descripción |
|---|---|---|
| `idTransaccion` | int | Identificador interno del documento en la plataforma. |
| `idSegmento` | int | Periodo del evento, en formato `yyyyMM`. |
| `tipoTransaccion` | string | Tipo de transacción. Para eventos de documentos emitidos es `E_FAC`. |
| `numeroTransaccion` | string | Número del documento del evento. |
| `fechaEmision` | datetime | Fecha y hora de emisión del evento. |
| `codigoTransaccion` | string | Código de la transacción registrada en el sistema. |
| `estado` | string | Estado del procesamiento: `RECIB`, `EXITO` o `ERROR`. |
| `descripcionEstado` | string | Descripción del resultado del procesamiento. |
| `codigoEvento` | string | Código del evento. Ver [Códigos de evento](/docs/recepcion/referencia-recepcion#codigos-de-evento). |
| `descripcionEvento` | string | Nombre del evento. |
| `tipoRechazo` | string | Tipo de rechazo, cuando el evento es `031`. Ver [Tipos de rechazo](/docs/recepcion/referencia-recepcion#tipos-de-rechazo). |
| `nombreRechazo` | string | Descripción del rechazo, cuando el evento es `031`. |
| `fechaHoraIngreso` | datetime | Fecha y hora de registro en la plataforma. |
| `fechaHoraEnvioAutoridad` | datetime | Fecha y hora de envío a la DIAN. |
| `fechaHoraUltProceso` | datetime | Fecha y hora de la última actualización. |
| `XML` | string | XML del evento. |

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- Después de generar la aceptación tácita (`034`), vuelve a consultar este método para confirmar que el evento `034` aparece con estado `EXITO`; ver [Aceptación tácita (evento 034)](/docs/eventos-emision/aceptacion-tacita).
- Si el documento no se ha sincronizado, ejecuta primero [`SincronizarEventosEmision`](/docs/eventos-emision/sincronizar-eventos-emision).
- Use `codigoEvento` para obtener un evento específico; vacío devuelve todos los eventos sincronizados.
- Para conocer solo el último evento registrado en la DIAN, usa [`EventosCUFE`](/docs/consultas/eventos-cufe).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/ExtraerEventosEmision`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/ExtraerEventosEmision";

var json = @"{
  ""solicitud"": {
    ""guidEmpresa"": ""<GUID de la empresa emisora>"",
    ""periodo"": ""202503"",
    ""codigoTransaccion"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""codigoEvento"": """",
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
$url = "{$baseUrl}/ExtraerEventosEmision";

$payload = json_encode([
    "solicitud" => [
        "guidEmpresa" => "<GUID de la empresa emisora>",
        "periodo" => "202503",
        "codigoTransaccion" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoEvento" => "",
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
url = f"{base_url}/ExtraerEventosEmision"

payload = {
    "solicitud": {
        "guidEmpresa": "<GUID de la empresa emisora>",
        "periodo": "202503",
        "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoEvento": "",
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
  "ExtraerEventosEmisionResult": {
    "Estado": "OK",
    "DetalleEstado": "<mensaje del resultado>",
    "guidEmpresa": "<GUID de la empresa emisora>",
    "periodo": "202503",
    "codigoTransaccion": "<CUFE del documento>",
    "eventos": [
      {
        "idTransaccion": 123456,
        "idSegmento": 202503,
        "tipoTransaccion": "E_FAC",
        "numeroTransaccion": "<número del evento>",
        "fechaEmision": "2025-03-10T09:15:00",
        "codigoTransaccion": "<CUDE del evento>",
        "estado": "EXITO",
        "descripcionEstado": "<descripción del resultado>",
        "codigoEvento": "030",
        "descripcionEvento": "Acuse de recibo de la factura",
        "tipoRechazo": null,
        "nombreRechazo": null,
        "fechaHoraIngreso": "2025-03-10T09:16:00",
        "fechaHoraEnvioAutoridad": "2025-03-10T09:16:05",
        "fechaHoraUltProceso": "2025-03-10T09:16:10",
        "XML": "<XML del evento>"
      }
    ]
  }
}
```
