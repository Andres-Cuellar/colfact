# Reenvío de documentos electrónicos por correo electrónico

El servicio permite solicitar el reenvío de un documento electrónico a una dirección de correo electrónico específica, utilizando la información de identificación del documento y de la empresa emisora.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyReenvio/{numeroDocumento}/{periodo}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `GetTransaccionbyReenvio` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidEmpresa` | `string` | Sí | Identificador único de la empresa emisora del documento electrónico. |
| `Correo` | `string` | Sí | Dirección de correo electrónico a la que se desea reenviar el documento. |
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que solicita el reenvío. Debe ser el sistema con el que se emitió el documento. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de ruta

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `NumeroDocumento` | `string` | Sí | Número del documento electrónico que se desea reenviar, incluido el prefijo. |
| `Periodo` | `string` | Sí | Período de generación del documento, en formato `yyyyMM`. |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyReenvio/SETT0000001/202610
GuidEmpresa: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Correo: correo@ejemplo.com
GuidSistemaIntegrado: yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
```

## Estructura de la respuesta

El método devuelve un [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype). En una solicitud de reenvío solo se diligencian los campos de resultado; los demás (`CodQR`, `Base64QR`, `PDFBase64`, `Proceso`, `Suscripciones`, `EmailEstado` y `XML`) se devuelven en `null`.

| Campo | Descripción |
|---|---|
| `CodResp` | Resultado de la operación. Ver [Códigos de respuesta](/docs/consultas/referencia-respuestas#codresp). |
| `CodigoTransaccion` | CUFE o CUDE del documento, cuando está disponible. |
| `NumeroTransaccion` | Número del documento asociado a la transacción. |
| `DetalleRespuesta` | Información adicional sobre el resultado de la operación. |
| `Detalles` | Información detallada del resultado de la solicitud. |
| `IdTransaccion` | Identificador interno de la transacción en Colfact. |
| `TipoTransaccion` | Contexto de la respuesta para la operación de reenvío (ver tabla siguiente). |
| `FechaValidacion` | Fecha y hora asociadas a la recepción de la solicitud en Colfact. |

### Tipos de transacción en el reenvío

| Código | Descripción |
|---|---|
| `RECIB` | La solicitud fue recibida. |
| `ERROR` | Se presentó un error durante el registro de la solicitud. |

## Consideraciones importantes

- El número del documento debe incluir el prefijo.
- El período debe expresarse en formato `yyyyMM`.
- Verifique que el `GuidEmpresa` corresponda a la empresa emisora del documento. Se envía, igual que el `Correo`, en un encabezado y no en la URL, para que no queden registrados en los logs de proxies y balanceadores.
- Envíe siempre el encabezado `GuidSistemaIntegrado`. Si el documento no pertenece al sistema integrado indicado, o el encabezado falta o no es válido, el servicio responde como si la transacción no existiera (`Transaccion no encontrada`) y no se genera el reenvío.
- La recepción de la solicitud no confirma, por sí sola, que el correo haya sido entregado al destinatario.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyReenvio/{numeroDocumento}/{periodo}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var numeroDocumento = "SETT0000001";
var periodo = "202610";
var guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var correo = "correo@ejemplo.com";
var guidSistemaIntegrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy";

var url = $"{baseUrl}/GetTransaccionbyReenvio/{numeroDocumento}/{periodo}";

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("GuidEmpresa", guidEmpresa);
client.DefaultRequestHeaders.Add("Correo", correo);
client.DefaultRequestHeaders.Add("GuidSistemaIntegrado", guidSistemaIntegrado);
var response = await client.GetAsync(url);
var result = await response.Content.ReadAsStringAsync();

Console.WriteLine((int)response.StatusCode);
Console.WriteLine(result);
```

### PHP

```php
<?php
// Ambiente de pruebas. 
$baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
$numeroDocumento = "SETT0000001";
$periodo = "202610";
$guidEmpresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
$correo = "correo@ejemplo.com";
$guidSistemaIntegrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy";

$url = "{$baseUrl}/GetTransaccionbyReenvio/{$numeroDocumento}/{$periodo}";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Accept: application/json", "GuidEmpresa: $guidEmpresa", "Correo: $correo", "GuidSistemaIntegrado: $guidSistemaIntegrado"],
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
numero_documento = "SETT0000001"
periodo = "202610"
guid_empresa = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
correo = "correo@ejemplo.com"
guid_sistema_integrado = "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy"

url = f"{base_url}/GetTransaccionbyReenvio/{numero_documento}/{periodo}"

response = requests.get(url, headers={"Accept": "application/json", "GuidEmpresa": guid_empresa, "Correo": correo, "GuidSistemaIntegrado": guid_sistema_integrado}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "GetTransaccionbyReenvioResult": {
    "CodQR": null,
    "Base64QR": null,
    "CodResp": "OK",
    "CodigoTransaccion": "<CUFE o CUDE del documento>",
    "NumeroTransaccion": "SETT0000001",
    "DetalleRespuesta": "...",
    "Detalles": "...",
    "IdTransaccion": "<identificador interno de la transacción>",
    "PDFBase64": null,
    "Proceso": null,
    "Suscripciones": null,
    "EmailEstado": null,
    "TipoTransaccion": "RECIB",
    "XML": null,
    "FechaValidacion": "<fecha y hora de recepción de la solicitud>"
  }
}
```
