# Consultar los tests de habilitación

El método `GetHabilitationTest` devuelve el estado de **todos** los tests de habilitación del emisor: uno por cada tipo de documento registrado y, en nómina, uno por cada ranura.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetHabilitationTest`

:::info[Ambientes]

La URL de arriba es la del ambiente Demo. En producción, el método está en `https://prod.conexusit.com/corp/api/Service.svc/GetHabilitationTest` (consulte [Paso a producción](/docs/paso-a-produccion#habilitacion-por-api)). Los documentos del test de habilitación los genera Colfact y no tienen validez fiscal.

:::


## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `GetHabilitationTest` |
| **Content-Type** | `application/json` |

## Parámetros de entrada

El cuerpo de la solicitud se envía dentro de un objeto `Documento`.

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `SoftwareSeguridad` | `object` | Sí | Datos de seguridad del emisor. |
| `TestSetId` | `string` | No | No aplica para este método; si se envía, se ignora. |

### `SoftwareSeguridad`

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `TipoDocumento` | `string` | No | No aplica: se consultan todos los tipos de documento del emisor. Si se envía, se ignora. |
| `GuidEmpresa` | `string` | Sí | Código de identificación del emisor asignado al momento de la implementación. |
| `GuidOrigen` | `string` | Sí | Código de identificación del origen de los datos asignado al momento de la implementación. |
| `HashSeguridad` | `string` | Sí | Clave de seguridad asignada al momento de la implementación. |

`GuidEmpresa`, `GuidOrigen` y `HashSeguridad` son los mismos datos de seguridad que se usan para emitir documentos. Ver [Ambientes y datos de prueba](/docs/ambientes).

## Ejemplo de solicitud

```json
{
  "Documento": {
    "SoftwareSeguridad": {
      "GuidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad": "<hash de seguridad>"
    }
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa

```json
{
  "GetHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": null,
    "Items": [
      {
        "HabilitationTestId": 125,
        "TransactionTypeCode": "FAC",
        "Attempt": 2,
        "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "Status": 2,
        "Ranura": 1,
        "NumeroDocumento": "SETT206001",
        "CodigoEstadoDian": "00",
        "MensajeDian": "Procesado Correctamente."
      },
      {
        "HabilitationTestId": 131,
        "TransactionTypeCode": "NIE",
        "Attempt": 1,
        "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "Status": 1,
        "Ranura": 1,
        "NumeroDocumento": "NI1001",
        "CodigoEstadoDian": null,
        "MensajeDian": null
      }
    ]
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | `string` | `OK` si la consulta fue exitosa; `ERROR` en caso contrario. |
| `DetalleEstado` | `string` | Detalle del error cuando `Estado` es `ERROR`. |
| `Items` | `array` | Un registro por test de habilitación del emisor. |
| `Items[].HabilitationTestId` | `long` | Identificador interno del intento del test. |
| `Items[].TransactionTypeCode` | `string` | Código del tipo de documento (`FAC`, `POS`, `NIE`, `NIA`, etc.). |
| `Items[].Attempt` | `int` | Número del intento. Aumenta en 1 cada vez que se reenvía un test rechazado o con error. |
| `Items[].TestSetId` | `string` | Identificador del set de pruebas registrado. |
| `Items[].Status` | `int` | Estado del test. Ver [Estados del test](#estados-del-test-status). |
| `Items[].Ranura` | `int` | Posición del documento dentro del set. En facturación siempre es `1`; en nómina va de `1` a `4`. |
| `Items[].NumeroDocumento` | `string` | Consecutivo del documento enviado en el intento, por ejemplo `SETT206000`. Es `null` mientras no se haya generado el documento. |
| `Items[].CodigoEstadoDian` | `string` | Código de respuesta de la DIAN. `00` indica aprobado. Es `null` mientras no haya respuesta. |
| `Items[].MensajeDian` | `string` | Mensaje de la DIAN o de la etapa del proceso que falló. Es `null` mientras no haya respuesta. |

### Estados del test (`Status`)

| Valor | Estado | Descripción |
|---|---|---|
| `0` | Pendiente | El test está registrado y aún no se ha enviado. |
| `1` | En proceso | El documento fue enviado y se espera la respuesta de la DIAN. |
| `2` | Aprobado | La DIAN aprobó el documento (`CodigoEstadoDian` = `00`). Es un estado final: el test queda congelado. |
| `3` | Rechazado | La DIAN rechazó el documento. Revise `MensajeDian` y vuelva a enviarlo. |
| `4` | Error | Ocurrió un error técnico antes de obtener la respuesta de la DIAN. Revise `MensajeDian` y vuelva a enviarlo. |

### Respuestas de error

Los errores se devuelven con `Estado` = `ERROR` y el motivo en `DetalleEstado`.

| Causa | `DetalleEstado` |
|---|---|
| No se envía `SoftwareSeguridad`. | `- El objeto SoftwareSeguridad es Obligatorio.` |
| `GuidEmpresa`, `GuidOrigen` o `HashSeguridad` no son correctos. | `- Los datos de identificacion del Emisor son incorrectos (GuidOrigen, GuidEmpresa o HashSeguridad).` |
| El emisor no existe. | `- Emisor no ha sido configurado, por favor contacte con el administrador del sistema.` |

## Consideraciones importantes

- Use este método después de [`SendHabilitationTest`](/docs/habilitacion-dian/send-habilitation-test) para conocer la respuesta de la DIAN; el envío es asíncrono.
- Para cada tipo de documento y ranura se muestra el intento **vigente**: el aprobado, si existe; si no, el más reciente.
- Si el emisor no tiene tests registrados, `Items` se devuelve vacío.
- Un test está habilitado cuando `Status` es `2` y `CodigoEstadoDian` es `00`.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetHabilitationTest`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/GetHabilitationTest";

var json = @"{
  ""Documento"": {
    ""SoftwareSeguridad"": {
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
$url = "{$baseUrl}/GetHabilitationTest";

$payload = json_encode([
  "Documento" => [
    "SoftwareSeguridad" => [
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
url = f"{base_url}/GetHabilitationTest"

payload = {
  "Documento": {
    "SoftwareSeguridad": {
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
  "GetHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": null,
    "Items": [
      {
        "HabilitationTestId": 125,
        "TransactionTypeCode": "FAC",
        "Attempt": 2,
        "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "Status": 2,
        "Ranura": 1,
        "NumeroDocumento": "SETT206001",
        "CodigoEstadoDian": "00",
        "MensajeDian": "Procesado Correctamente."
      },
      {
        "HabilitationTestId": 131,
        "TransactionTypeCode": "NIE",
        "Attempt": 1,
        "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "Status": 1,
        "Ranura": 1,
        "NumeroDocumento": "NI1001",
        "CodigoEstadoDian": null,
        "MensajeDian": null
      }
    ]
  }
}
```
