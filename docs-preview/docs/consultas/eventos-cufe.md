# Consultar el último evento de un documento por CUFE

El método `EventosCUFE` permite consultar los eventos asociados a un documento electrónico a partir de su CUFE. Es útil para identificar el **último evento registrado ante la DIAN** para un documento específico.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/EventosCUFE?CUFE={cufe}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `EventosCUFE` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de consulta

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `CUFE` | `string` | Sí | CUFE de la factura que se desea consultar. Se envía en la query string. |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/EventosCUFE?CUFE=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
GuidSistemaIntegrado: <GUID del sistema integrado>
```

> **TIP**
> El navegador no envía el encabezado `GuidSistemaIntegrado`, por lo que la solicitud no puede abrirse directamente desde un enlace. Use Postman, cURL o alguno de los ejemplos de código.

## Estructura de la respuesta

El servicio devuelve un **texto simple** (`string`) con el código del último evento registrado en la DIAN para el documento.

### Ejemplo de respuesta

```json
"033"
```

**Interpretación:** el último evento registrado en la DIAN para el documento consultado es una aceptación expresa (`033`).

### Códigos de evento

| Código | Descripción |
|---|---|
| `030` | Acuse de recibo del documento. |
| `031` | Reclamo o rechazo. |
| `032` | Recibo del bien o prestación del servicio. |
| `033` | Aceptación expresa. |
| `034` | Aceptación tácita. |

Consulte el significado y la jerarquía de cada evento en [Referencia de recepción](/docs/recepcion/referencia-recepcion#codigos-de-evento).

## Consideraciones importantes

- Toda solicitud lleva el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o con un valor que no corresponda a un sistema integrado registrado, el servicio responde HTTP `401`. Ver [Autenticación](/docs/autenticacion#eventos-y-recepcion-encabezado-guidsistemaintegrado).
- La respuesta contiene únicamente el código del **último** evento; para obtener el historial completo de eventos de un documento recibido utiliza [`ExtraerEventosRecepcion`](/docs/recepcion/extraer-eventos-recepcion), y para un documento emitido, [`ExtraerEventosEmision`](/docs/eventos-emision/extraer-eventos-emision).
- El CUFE debe enviarse completo, sin espacios ni saltos de línea.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/EventosCUFE?CUFE={cufe}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var cufe = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

var url = $"{baseUrl}/EventosCUFE?CUFE={cufe}";

using var client = new HttpClient();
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
$guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
$cufe = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

$url = "{$baseUrl}/EventosCUFE?CUFE={$cufe}";

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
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
cufe = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

url = f"{base_url}/EventosCUFE?CUFE={cufe}"

response = requests.get(url, headers={
        "Accept": "application/json",
        "GuidSistemaIntegrado": guid_sistema_integrado,
    }, timeout=60)

print(response.status_code)
print(response.text)
```

## Respuesta de ejemplo

```json
"033"
```
