# Enviar el test de habilitación

El método `SendHabilitationTest` envía a la DIAN el test de habilitación de un tipo de documento previamente registrado con [`SetHabilitationTest`](/docs/habilitacion-dian/set-habilitation-test). Colfact genera el documento de prueba con el rango de numeración de pruebas, lo firma y lo envía a la DIAN.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SendHabilitationTest`

:::info[Ambientes]

La URL de arriba es la del ambiente Demo. En producción, el método está en `https://prod.conexusit.com/corp/api/Service.svc/SendHabilitationTest` (consulte [Paso a producción](/docs/paso-a-produccion#habilitacion-por-api)). Los documentos del test de habilitación los genera Colfact y no tienen validez fiscal.

:::


## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `SendHabilitationTest` |
| **Content-Type** | `application/json` |

:::info[Proceso asíncrono]

El método solo **encola** el envío y responde de inmediato; no espera la respuesta de la DIAN. Consulte el resultado con [`GetHabilitationTest`](/docs/habilitacion-dian/get-habilitation-test).

:::


## Parámetros de entrada

El cuerpo de la solicitud se envía dentro de un objeto `Documento`.

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `SoftwareSeguridad` | `object` | Sí | Datos de seguridad del emisor y tipo de documento. |
| `TestSetId` | `string` | No | No aplica para este método; si se envía, se ignora. |

### `SoftwareSeguridad`

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `TipoDocumento` | `string` | Sí | Código del tipo de documento que se envía: cualquiera de los [tipos permitidos en el registro](/docs/habilitacion-dian/set-habilitation-test#tipos-de-documento-permitidos), o `NIA` para las notas de ajuste de nómina. |
| `GuidEmpresa` | `string` | Sí | Código de identificación del emisor asignado al momento de la implementación. |
| `GuidOrigen` | `string` | Sí | Código de identificación del origen de los datos asignado al momento de la implementación. |
| `HashSeguridad` | `string` | Sí | Clave de seguridad asignada al momento de la implementación. |

`GuidEmpresa`, `GuidOrigen` y `HashSeguridad` son los mismos datos de seguridad que se usan para emitir documentos. Ver [Ambientes y datos de prueba](/docs/ambientes).

### Envío según el tipo de documento

| Tipo | Qué se envía |
|---|---|
| Facturación y documentos equivalentes (`FAC`, `POS`, `SPD`, `BCP`, `TTD`, `BEP`, `BIC`, `JLN`) | Un documento. La respuesta trae su `RequestId` y `Ranuras` vacío. |
| `NIE` | Las ranuras del set de 4 nóminas que estén pendientes. Se omiten las ya aprobadas o en proceso. |
| `NIA` | Una nota de ajuste por cada ranura cuya `NIE` ya esté **aprobada**. Se omiten las demás. |

## Ejemplo de solicitud

```json
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad": "<hash de seguridad>"
    }
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa (facturación)

```json
{
  "SendHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": "El test de habilitación quedó encolado.",
    "RequestId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "Ranuras": []
  }
}
```

### Ejemplo de respuesta exitosa (nómina)

```json
{
  "SendHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": "Se encolaron 3 documento(s) NIE del set de habilitación.",
    "RequestId": null,
    "Ranuras": [
      {
        "Ranura": 1,
        "Estado": "OMITIDA",
        "Detalle": "la NIE ya está aprobada por la DIAN",
        "RequestId": null
      },
      {
        "Ranura": 2,
        "Estado": "LANZADA",
        "Detalle": "Encolada.",
        "RequestId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
      },
      {
        "Ranura": 3,
        "Estado": "LANZADA",
        "Detalle": "Encolada.",
        "RequestId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
      },
      {
        "Ranura": 4,
        "Estado": "LANZADA",
        "Detalle": "Encolada.",
        "RequestId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | `string` | `OK` si todos los documentos quedaron encolados; `ERROR` en caso contrario. |
| `DetalleEstado` | `string` | Detalle del resultado o del error. |
| `RequestId` | `string` | Identificador de la orden de envío. Solo aplica a facturación; en nómina es `null`. |
| `Ranuras` | `array` | Solo en nómina (`NIE` o `NIA`): una fila por ranura del set. |
| `Ranuras[].Ranura` | `int` | Número de la ranura (1 a 4). |
| `Ranuras[].Estado` | `string` | `LANZADA` (encolada), `OMITIDA` (no se envió; ver `Detalle`) o `ERROR` (no se pudo encolar). |
| `Ranuras[].Detalle` | `string` | Motivo por el que la ranura se omitió o falló. |
| `Ranuras[].RequestId` | `string` | Identificador de la orden de envío de la ranura lanzada. |

### Respuestas de error

Los errores se devuelven con `Estado` = `ERROR` y el motivo en `DetalleEstado`.

| Causa | `DetalleEstado` |
|---|---|
| No se envía `SoftwareSeguridad`. | `- El objeto SoftwareSeguridad es Obligatorio.` |
| No se envía `TipoDocumento`. | `- El campo TipoDocumento es obligatorio.` |
| `TipoDocumento` no es un código válido. | `- El campo TipoDocumento no corresponde a un tipo de transacción válido.` |
| `GuidEmpresa`, `GuidOrigen` o `HashSeguridad` no son correctos. | `- Los datos de identificacion del Emisor son incorrectos (GuidOrigen, GuidEmpresa o HashSeguridad).` |
| El test de ese tipo no está registrado. | `No hay un test de habilitación registrado para el tipo FAC. Regístrelo antes de lanzarlo.` |
| El test ya fue aprobado. | `El test de habilitación del tipo FAC ya fue aprobado por la DIAN; no admite un nuevo lanzamiento.` |
| El test está en proceso. | `El test de habilitación del tipo FAC ya está en proceso; espere la respuesta de la DIAN antes de volver a lanzarlo.` |
| Nómina: no hay ninguna ranura pendiente por enviar. | `No hay ninguna ranura de NIE pendiente por lanzar: ranura 1: ...` |
| El intento quedó registrado, pero no se pudo encolar. | `El test quedó registrado (intento N) pero no se pudo encolar. Intente de nuevo más tarde.` |

## Consideraciones importantes

- El test debe estar registrado con [`SetHabilitationTest`](/docs/habilitacion-dian/set-habilitation-test) antes de enviarlo.
- Si el test fue **rechazado** o terminó con **error**, al volver a enviarlo se crea un nuevo intento (`Attempt` + 1). Los intentos anteriores se conservan con su respuesta de la DIAN. No hay límite de reintentos.
- Un test **en proceso** no se puede volver a enviar hasta que la DIAN responda.
- Un test **aprobado** es definitivo y no se puede volver a enviar.
- En nómina, las `NIA` solo se envían para las ranuras cuya `NIE` ya fue aprobada.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SendHabilitationTest`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/SendHabilitationTest";

var json = @"{
  ""Documento"": {
    ""SoftwareSeguridad"": {
      ""TipoDocumento"": ""FAC"",
      ""GuidEmpresa"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
      ""GuidOrigen"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
      ""HashSeguridad"": ""<hash de seguridad>""
    }
  }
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
$url = "{$baseUrl}/SendHabilitationTest";

$payload = json_encode([
  "Documento" => [
    "SoftwareSeguridad" => [
      "TipoDocumento" => "FAC",
      "GuidEmpresa" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad" => "<hash de seguridad>"
    ]
  ]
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
url = f"{base_url}/SendHabilitationTest"

payload = {
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad": "<hash de seguridad>"
    }
  }
}

response = requests.post(url, json=payload, headers={"Accept": "application/json"}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "SendHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": "El test de habilitación quedó encolado.",
    "RequestId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "Ranuras": []
  }
}
```
