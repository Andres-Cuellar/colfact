# Consultar por identificación y tipo de documento

Este método permite consultar una transacción mediante el número del documento, el período, el NIT del emisor y el tipo de documento.

Es útil cuando un emisor utiliza la misma numeración para diferentes tipos de documentos, como facturas electrónicas y notas crédito.

**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyIdentificacionType/{numeroDocumento}/{periodo}/{nitEmisor}/{tipoDocumento}`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `GET` |
| **Operación** | `GetTransaccionbyIdentificacionType` |

## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la consulta. Lo entrega Conexus IT al registrar el sistema integrado. |

### Parámetros de ruta

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `NumeroDocumento` | `string` | Sí | Número del documento electrónico, incluido el prefijo. |
| `Periodo` | `string` | Sí | Año y mes de generación del documento, en formato `yyyyMM`. |
| `NitEmisor` | `string` | Sí | NIT del emisor del documento. |
| `TipoDocumento` | `string` | Sí | Código del tipo de documento, por ejemplo `FAC`. Ver [Tipos de transacción](/docs/consultas/referencia-respuestas#tipotransaccion). |

## Ejemplo de solicitud

**Ambiente:** demostración.

```http
GET https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyIdentificacionType/SETT0000001/202610/1098721258/FAC
GuidSistemaIntegrado: <GUID del sistema integrado>
```

> **TIP**
> El navegador no envía el encabezado `GuidSistemaIntegrado`, por lo que la consulta no puede abrirse directamente desde un enlace. Use Postman, cURL o alguno de los ejemplos de código.

![Ejemplo de solicitud a GetTransaccionbyIdentificacionType](https://doc.conexusit.com/img/api/GetTransaccionbyIdentificacionType.png)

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


**GET** `https://micro.conexusit.com/corp/demo/api/Service.svc/GetTransaccionbyIdentificacionType/{numeroDocumento}/{periodo}/{nitEmisor}/{tipoDocumento}`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var numeroDocumento = "DSA32";
var guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
var periodo = "202302";
var nitEmisor = "901180226";
var tipoDocumento = "DSA";

var url = $"{baseUrl}/GetTransaccionbyIdentificacionType/{numeroDocumento}/{periodo}/{nitEmisor}/{tipoDocumento}";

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
$numeroDocumento = "DSA32";
$guidSistemaIntegrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
$periodo = "202302";
$nitEmisor = "901180226";
$tipoDocumento = "DSA";

$url = "{$baseUrl}/GetTransaccionbyIdentificacionType/{$numeroDocumento}/{$periodo}/{$nitEmisor}/{$tipoDocumento}";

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
numero_documento = "DSA32"
guid_sistema_integrado = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
periodo = "202302"
nit_emisor = "901180226"
tipo_documento = "DSA"

url = f"{base_url}/GetTransaccionbyIdentificacionType/{numero_documento}/{periodo}/{nit_emisor}/{tipo_documento}"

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
  "GetTransaccionByIdentificacionTypeResult": {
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
