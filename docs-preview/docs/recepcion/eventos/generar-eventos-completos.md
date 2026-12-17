# Aceptar o rechazar un documento recibido

El método `GenerarEventosCompletos` permite **aceptar** (evento `033`) o **rechazar** (evento `031`) un documento recibido, automatizando el flujo completo que exige la DIAN: antes del evento final, genera automáticamente el acuse de recibo (`030`) y el recibo del bien o servicio (`032`).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/GenerarEventosCompletos`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `GenerarEventosCompletos` |

## Flujo del proceso

| Paso | Acción |
|---|---|
| 1 | Recepción de la solicitud. |
| 2 | Generación del evento `030` (acuse de recibo). |
| 3 | Generación del evento `032` (recibo del bien o servicio). |
| 4 | Generación del evento final: `033` (aceptación expresa) o `031` (rechazo). |
| 5 | Respuesta consolidada. |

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
| `codigoEvento` | `string` | Sí | Evento final a generar: `033` (aceptación expresa) o `031` (rechazo). |
| `periodo` | `string` | Sí | Año y mes de emisión del documento, en formato `yyyyMM` (por ejemplo, `202501`). Debe coincidir con la fecha de emisión del documento. |
| `tipoRechazo` | `string` | Condicional | Obligatorio cuando `codigoEvento` es `031`. Ver [Tipos de rechazo](/docs/recepcion/referencia-recepcion#tipos-de-rechazo). |

## Ejemplo de solicitud

Envíe el encabezado `GuidSistemaIntegrado` en la solicitud. Los ejemplos muestran el cuerpo JSON.

**Aceptación expresa (`033`)**

```json
{
  "solicitud": {
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "codigoEvento": "033",
    "periodo": "202505",
    "tipoRechazo": ""
  }
}
```

**Rechazo (`031`)**

```json
{
  "solicitud": {
    "guidEmpresa": "<GUID de la empresa receptora>",
    "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "codigoEvento": "031",
    "periodo": "202505",
    "tipoRechazo": "01"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta

```json
{
  "GenerarEventosCompletosResult": {
    "Estado": "Ok",
    "DetalleEstado": "El evento se encuentra en la Cola de procesamiento.",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "fechaInicio": null,
    "fechaFin": null,
    "identProveedor": null,
    "documentos": null,
    "periodo": "202505",
    "codigoTransaccion": "<CUFE del documento>",
    "codigoEvento": "033",
    "tipoRechazo": "",
    "nombreRechazo": "",
    "eventos": null,
    "XML": null,
    "PDF": null
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | string | Resultado de la operación: `OK` o `ERROR`. |
| `DetalleEstado` | string | Mensaje del proceso; por ejemplo, que el evento quedó en la cola de procesamiento. |
| `guidEmpresa` | string | Identificador de la empresa receptora. |
| `fechaInicio` | datetime | Inicio del procesamiento. Puede ser `null`. |
| `fechaFin` | datetime | Fin del procesamiento. Puede ser `null`. |
| `periodo` | string | Periodo del documento. |
| `codigoTransaccion` | string | CUFE o CUDE del documento. |
| `codigoEvento` | string | Evento final solicitado (`033` o `031`). |
| `tipoRechazo` | string | Código del tipo de rechazo, cuando el evento es `031`. |
| `nombreRechazo` | string | Descripción del rechazo, cuando el evento es `031`. |
| `XML` | string | XML del evento generado. Puede llegar después (proceso asíncrono). |
| `PDF` | string | Representación gráfica del evento. Puede llegar después (proceso asíncrono). |

Los campos `identProveedor`, `documentos` y `eventos` se devuelven en `null` en este método.

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- El procesamiento tarda entre **35 y 45 segundos**.
- La respuesta inicial indica que el evento fue encolado, no finalizado; el XML y el PDF pueden llegar después (proceso asíncrono).
- Para el rechazo (`031`) es obligatorio enviar `tipoRechazo`.
- Si el documento ya tiene eventos previos, valida su estado con [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion) antes de usar este método.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/GenerarEventosCompletos`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var url = $"{baseUrl}/GenerarEventosCompletos";

var json = @"{
  ""solicitud"": {
    ""guidEmpresa"": ""<GUID de la empresa receptora>"",
    ""codigoTransaccion"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""codigoEvento"": ""033"",
    ""periodo"": ""202505"",
    ""tipoRechazo"": """"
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
$url = "{$baseUrl}/GenerarEventosCompletos";

$payload = json_encode([
    "solicitud" => [
        "guidEmpresa" => "<GUID de la empresa receptora>",
        "codigoTransaccion" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoEvento" => "033",
        "periodo" => "202505",
        "tipoRechazo" => ""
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
url = f"{base_url}/GenerarEventosCompletos"

payload = {
    "solicitud": {
        "guidEmpresa": "<GUID de la empresa receptora>",
        "codigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoEvento": "033",
        "periodo": "202505",
        "tipoRechazo": ""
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
  "GenerarEventosCompletosResult": {
    "Estado": "Ok",
    "DetalleEstado": "El evento se encuentra en la Cola de procesamiento.",
    "guidEmpresa": "<GUID de la empresa receptora>",
    "fechaInicio": null,
    "fechaFin": null,
    "identProveedor": null,
    "documentos": null,
    "periodo": "202505",
    "codigoTransaccion": "<CUFE del documento>",
    "codigoEvento": "033",
    "tipoRechazo": "",
    "nombreRechazo": "",
    "eventos": null,
    "XML": null,
    "PDF": null
  }
}
```
