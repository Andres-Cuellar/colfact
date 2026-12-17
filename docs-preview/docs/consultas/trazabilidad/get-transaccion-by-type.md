# Consultar por CUFE o CUDE y tipo de documento

Este método permite consultar la información y la trazabilidad de una transacción a partir del CUFE o CUDE y el tipo de documento.

El resultado es el mismo que el de [`GetTransaccion`](/docs/consultas/trazabilidad/get-transaccion): el CUFE o CUDE identifica el documento de forma única, de modo que `Tipo` solo se envía por compatibilidad con las integraciones que ya usan este método.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionByType/{codigoTransaccion}/{periodo}/{tipo}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `GetTransaccionByType` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la consulta. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de ruta

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `CodigoTransaccion` | `string` | Sí | CUFE o CUDE del documento que se desea consultar. |
| `Periodo` | `string` | Sí | Año y mes de generación del documento, en formato `yyyyMM`. |
| `Tipo` | `string` | Sí | Código del tipo de documento, por ejemplo `FAC`. Ver [Tipos de transacción](/docs/consultas/referencia-respuestas#tipotransaccion). |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionByType/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx/202610/FAC
GuidSistemaIntegrado: <GUID del sistema integrado>
```

> **TIP**
> El navegador no envía el encabezado `GuidSistemaIntegrado`, por lo que la consulta no puede abrirse directamente desde un enlace. Use Postman, cURL o alguno de los ejemplos de código.

## Estructura de la respuesta

El método devuelve un [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype), común a todas las consultas de trazabilidad. Consulte el detalle de cada parte en la referencia de respuestas:

| Parte de la respuesta | Referencia |
|---|---|
| Campos de la respuesta | [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype) |
| Resultado de la operación | [Códigos de respuesta (`CodResp`)](/docs/consultas/referencia-respuestas#codresp) |
| Tipo de documento | [Tipos de transacción (`TipoTransaccion`)](/docs/consultas/referencia-respuestas#tipotransaccion) |
| Trazabilidad del documento | [`ProcesoType`](/docs/consultas/referencia-respuestas#procesotype) |
| Estado de los correos electrónicos | [`EmailEstadoType`](/docs/consultas/referencia-respuestas#emailestadotype) |
| Suscripciones del emisor | [`SuscripcionType`](/docs/consultas/referencia-respuestas#suscripciontype) |

:::info[Consideraciones]

- La disponibilidad de los campos depende del estado del documento y de la etapa en la que se encuentre el procesamiento.
- En caso de rechazo de la DIAN, el campo `PDFBase64` puede estar vacío.

:::


**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionByType/{codigoTransaccion}/{periodo}/{tipo}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var codigoTransaccion = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var periodo = "202306";
var tipo = "FAC";

var url = $"{baseUrl}/GetTransaccionByType/{codigoTransaccion}/{periodo}/{tipo}";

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
$codigoTransaccion = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
$periodo = "202306";
$tipo = "FAC";

$url = "{$baseUrl}/GetTransaccionByType/{$codigoTransaccion}/{$periodo}/{$tipo}";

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
codigo_transaccion = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
periodo = "202306"
tipo = "FAC"

url = f"{base_url}/GetTransaccionByType/{codigo_transaccion}/{periodo}/{tipo}"

response = requests.get(url, headers={
    "Accept": "application/json",
    "GuidSistemaIntegrado": guid_sistema_integrado,
}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "GetTransaccionByTypeResult": {
    "CodResp": "OK",
    "TipoTransaccion": "FAC",
    "NumeroTransaccion": "SETT4260029",
    "CodigoTransaccion": "<CUFE o CUDE del documento>",
    "DetalleRespuesta": "...",
    "Detalles": "...",
    "Proceso": [ { "...": "trazabilidad del documento" } ],
    "XML": "<XML enviado a la DIAN>",
    "PDFBase64": "<PDF en base64>",
    "CodQR": "..."
  }
}
```
