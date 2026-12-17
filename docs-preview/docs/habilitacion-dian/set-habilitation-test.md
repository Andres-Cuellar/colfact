# Registrar el test de habilitación

El método `SetHabilitationTest` registra el `TestSetId` que la DIAN asigna en su portal para el test de habilitación de **un** tipo de documento. Si el test ya está registrado y aún no ha sido aprobado, el método corrige el `TestSetId`.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SetHabilitationTest`

:::info[Ambientes]

La URL de arriba es la del ambiente Demo. En producción, el método está en `https://prod.conexusit.com/corp/api/Service.svc/SetHabilitationTest` (consulte [Paso a producción](/docs/paso-a-produccion#habilitacion-por-api)). Los documentos del test de habilitación los genera Colfact y no tienen validez fiscal.

:::


## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `SetHabilitationTest` |
| **Content-Type** | `application/json` |

## Flujo de habilitación

1. En el portal de la DIAN, el emisor configura el software y copia el **TestSetId** de cada tipo de documento.
2. [`SetHabilitationTest`](/docs/habilitacion-dian/set-habilitation-test): registra el `TestSetId` de cada tipo de documento (una llamada por tipo).
3. [`SendHabilitationTest`](/docs/habilitacion-dian/send-habilitation-test): Colfact genera el documento de prueba, lo firma y lo envía a la DIAN. El proceso es asíncrono.
4. [`GetHabilitationTest`](/docs/habilitacion-dian/get-habilitation-test): consulte el resultado. Si el test fue rechazado, corrija la causa y vuelva al paso 3.

## Parámetros de entrada

El cuerpo de la solicitud se envía dentro de un objeto `Documento`.

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `SoftwareSeguridad` | `object` | Sí | Datos de seguridad del emisor y tipo de documento. |
| `TestSetId` | `string` | Sí | Identificador del set de pruebas que entrega la DIAN en su portal para el tipo de documento. |

### `SoftwareSeguridad`

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `TipoDocumento` | `string` | Sí | Código del tipo de documento que se registra. Ver [Tipos de documento permitidos](#tipos-de-documento-permitidos). |
| `GuidEmpresa` | `string` | Sí | Código de identificación del emisor asignado al momento de la implementación. |
| `GuidOrigen` | `string` | Sí | Código de identificación del origen de los datos asignado al momento de la implementación. |
| `HashSeguridad` | `string` | Sí | Clave de seguridad asignada al momento de la implementación. |

`GuidEmpresa`, `GuidOrigen` y `HashSeguridad` son los mismos datos de seguridad que se usan para emitir documentos. Ver [Ambientes y datos de prueba](/docs/ambientes).

### Tipos de documento permitidos

| Código | Documento |
|---|---|
| `FAC` | Factura electrónica de venta. |
| `POS` | Documento equivalente POS. |
| `SPD` | Documento equivalente de servicios públicos. |
| `BCP` | Documento equivalente boleta de cobro de peajes. |
| `TTD` | Documento equivalente de transporte terrestre. |
| `BEP` | Documento equivalente boleta de espectáculos públicos. |
| `BIC` | Documento equivalente boleta de ingreso a cine. |
| `JLN` | Documento equivalente boleta de juegos localizados y no localizados. |
| `NIE` | Nómina electrónica individual (set de 4 documentos). |

:::note[Nómina electrónica]

- Al registrar `NIE` se crea el set completo de **4 documentos** (ranuras 1 a 4) con el mismo `TestSetId`. La respuesta muestra la ranura 1; consulte las demás con [`GetHabilitationTest`](/docs/habilitacion-dian/get-habilitation-test).
- `NIA` (nota de ajuste de nómina) **no se registra**: se genera automáticamente al enviar el test con [`SendHabilitationTest`](/docs/habilitacion-dian/send-habilitation-test).

:::


## Ejemplo de solicitud

```json
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad": "<hash de seguridad>"
    },
    "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa

```json
{
  "SetHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": null,
    "HabilitationTestId": 125,
    "TransactionTypeCode": "FAC",
    "Attempt": 1,
    "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "Status": 0,
    "Ranura": 1,
    "NumeroDocumento": null,
    "CodigoEstadoDian": null,
    "MensajeDian": null
  }
}
```

### Campos de la respuesta

| Campo | Tipo | Descripción |
|---|---|---|
| `Estado` | `string` | `OK` si el test se registró o corrigió; `ERROR` en caso contrario. |
| `DetalleEstado` | `string` | Detalle del error cuando `Estado` es `ERROR`. |
| `HabilitationTestId` | `long` | Identificador interno del intento del test. |
| `TransactionTypeCode` | `string` | Código del tipo de documento (`FAC`, `POS`, `NIE`, `NIA`, etc.). |
| `Attempt` | `int` | Número del intento. Aumenta en 1 cada vez que se reenvía un test rechazado o con error. |
| `TestSetId` | `string` | Identificador del set de pruebas registrado. |
| `Status` | `int` | Estado del test. Ver [Estados del test](#estados-del-test-status). |
| `Ranura` | `int` | Posición del documento dentro del set. En facturación siempre es `1`; en nómina va de `1` a `4`. |
| `NumeroDocumento` | `string` | Consecutivo del documento enviado en el intento, por ejemplo `SETT206000`. Es `null` mientras no se haya generado el documento. |
| `CodigoEstadoDian` | `string` | Código de respuesta de la DIAN. `00` indica aprobado. Es `null` mientras no haya respuesta. |
| `MensajeDian` | `string` | Mensaje de la DIAN o de la etapa del proceso que falló. Es `null` mientras no haya respuesta. |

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
| No se envía `TipoDocumento` o `TestSetId`. | `- Los campos TipoDocumento y TestSetId son obligatorios.` |
| `GuidEmpresa`, `GuidOrigen` o `HashSeguridad` no son correctos. | `- Los datos de identificacion del Emisor son incorrectos (GuidOrigen, GuidEmpresa o HashSeguridad).` |
| El emisor no existe. | `- Emisor no ha sido configurado, por favor contacte con el administrador del sistema.` |
| `TipoDocumento` no es un tipo permitido o es `NIA`. | Mensaje con la lista de tipos permitidos. |
| El test de ese tipo de documento ya fue aprobado. | `El test de habilitación del tipo FAC ya está aprobado por la DIAN; el test queda congelado y no admite un nuevo testSetId.` |
| El emisor no tiene configurado el código de software de facturación o de nómina. | `El emisor ... no tiene configurado el código de software ...` |

## Consideraciones importantes

- Cada tipo de documento tiene su propio `TestSetId`: registrar cuatro tipos son cuatro llamadas.
- Volver a llamar el método para un tipo ya registrado **corrige** el `TestSetId` sin crear un intento nuevo. Use esta opción si copió mal el valor del portal de la DIAN.
- Un test **aprobado** queda congelado y no admite cambios.
- En nómina, si alguna de las 4 NIE ya fue aprobada, el `TestSetId` del set no se puede corregir.
- Registrar el test **no lo envía** a la DIAN; para hacerlo use [`SendHabilitationTest`](/docs/habilitacion-dian/send-habilitation-test).

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/SetHabilitationTest`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/SetHabilitationTest";

var json = @"{
  ""Documento"": {
    ""SoftwareSeguridad"": {
      ""TipoDocumento"": ""FAC"",
      ""GuidEmpresa"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
      ""GuidOrigen"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
      ""HashSeguridad"": ""<hash de seguridad>""
    },
    ""TestSetId"": ""xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx""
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
$url = "{$baseUrl}/SetHabilitationTest";

$payload = json_encode([
  "Documento" => [
    "SoftwareSeguridad" => [
      "TipoDocumento" => "FAC",
      "GuidEmpresa" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad" => "<hash de seguridad>"
    ],
    "TestSetId" => "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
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
url = f"{base_url}/SetHabilitationTest"

payload = {
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "GuidOrigen": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "HashSeguridad": "<hash de seguridad>"
    },
    "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  }
}

response = requests.post(url, json=payload, headers={"Accept": "application/json"}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "SetHabilitationTestResult": {
    "Estado": "OK",
    "DetalleEstado": null,
    "HabilitationTestId": 125,
    "TransactionTypeCode": "FAC",
    "Attempt": 1,
    "TestSetId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "Status": 0,
    "Ranura": 1,
    "NumeroDocumento": null,
    "CodigoEstadoDian": null,
    "MensajeDian": null
  }
}
```
