# Cargar anexos o documentos adicionales

El método `CargarAnexo` permite adjuntar archivos adicionales a un documento electrónico existente en la plataforma. Estos archivos pueden enviarse al adquiriente junto con la factura, ya sea incluidos dentro del archivo ZIP del documento electrónico o como archivos adjuntos independientes en el correo electrónico.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarAnexo`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `CargarAnexo` |

## Requisito previo

Para utilizar este método, es necesario indicar al generar el documento electrónico que se incluirá un anexo.

### Campo de configuración en la factura

El campo `EncabezadoData.AdjuntarAnexo` debe configurarse de acuerdo con el comportamiento esperado para el envío del documento.

| Valor | Comportamiento |
|---|---|
| `true` | El sistema dejará el envío del correo en espera hasta que se cargue el anexo mediante el método `CargarAnexo`. |
| `false` | El sistema enviará el documento sin esperar la carga de un anexo. |

:::warning[Importante]

Si el documento se genera con `EncabezadoData.AdjuntarAnexo = true`, el envío del correo electrónico quedará pendiente hasta que se ejecute correctamente el método `CargarAnexo`.

:::


## Parámetros de entrada

El método recibe la información de un archivo anexo y lo asocia a un documento electrónico previamente generado en la plataforma.

El archivo puede suministrarse de las siguientes formas:

- **Contenido en Base64:** se envía el archivo codificado en Base64 en el campo `contenido`.
- **URL de descarga:** se proporciona una dirección desde la cual el servicio puede obtener el archivo mediante el campo `urlDescarga`.

Además, el parámetro `externo` determina cómo se incorporará el archivo al envío del documento electrónico.

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `GuidSistemaIntegrado` | `string` | Sí | GUID del sistema integrado que realiza la solicitud. Lo entrega Conexus IT al registrar el sistema integrado. |

El documento debe pertenecer al sistema integrado que lo envía: si el encabezado falta, no corresponde a un sistema registrado o el documento es de otro sistema, la respuesta es la misma que la de un documento que no existe. Ver [Autenticación](/docs/autenticacion).

### Estructura de la solicitud

La solicitud debe enviarse con la siguiente estructura:

```json
{
  "documento": {
    "guidEmpresa": "string",
    "codigoTransaccion": "string",
    "periodo": "string",
    "extension": "string",
    "externo": true,
    "contenido": "string",
    "urlDescarga": "string",
    "nombreArchivo": "string",
    "IsBilling": true
  }
}
```

### Descripción de los parámetros

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `guidEmpresa` | `string` | Sí | Identificador GUID de la empresa emisora del documento. |
| `codigoTransaccion` | `string` | Sí | Código que identifica el documento electrónico, como el CUFE, CUDE o identificador válido de la transacción. |
| `periodo` | `string` | Sí | Período asociado al documento, en formato `yyyyMM`. |
| `extension` | `string` | Sí | Extensión del archivo sin el punto inicial. Por ejemplo: `pdf`, `zip`, `json` o `txt`. |
| `externo` | `boolean` | Sí | Indica si el archivo se enviará como adjunto independiente (`true`) o dentro del ZIP del documento electrónico (`false`). |
| `contenido` | `string` | Condicional | Archivo anexo codificado en Base64. Obligatorio si no se envía `urlDescarga`. |
| `urlDescarga` | `string` | Condicional | URL desde la cual el servicio puede descargar el archivo anexo. Obligatorio si no se envía `contenido`. |
| `nombreArchivo` | `string` | Sí | Nombre del archivo que se adjuntará al documento electrónico. |
| `IsBilling` | `boolean` | Sí | `true`: facturación y documentos equivalentes. `false`: nómina electrónica. |

:::info[Contenido del archivo]

Se debe proporcionar al menos uno de los siguientes campos:

:::


> - `contenido`: archivo codificado en Base64.
> - `urlDescarga`: URL desde la cual se obtiene el archivo.

> No es necesario enviar ambos campos con información simultáneamente.

### Comportamiento del campo `externo`

El valor del parámetro `externo` determina cómo se incorpora el anexo al documento electrónico y a su envío.

| Valor | Comportamiento |
|---|---|
| `false` | El archivo se incluye dentro del ZIP del documento electrónico. |
| `true` | El archivo se envía como un adjunto independiente al correo electrónico. |

## Ejemplo de solicitud

### Envío del anexo mediante Base64

En este ejemplo, el archivo se envía codificado en Base64 y se incluye dentro del ZIP del documento electrónico, ya que `externo` está configurado en `false`.

```json
{
  "documento": {
    "guidEmpresa": "12345678-ABCD-1234-ABCD-123456789ABC",
    "codigoTransaccion": "CUFE123456789",
    "periodo": "202401",
    "extension": "pdf",
    "externo": false,
    "contenido": "JVBERi0xLjQKJcfs...",
    "urlDescarga": "",
    "nombreArchivo": "soporte.pdf",
    "IsBilling": true
  }
}
```

### Envío de un archivo como adjunto independiente

En este ejemplo, el archivo se envía codificado en Base64 y se incorpora como adjunto independiente al correo electrónico, ya que `externo` está configurado en `true`.

```json
{
  "documento": {
    "guidEmpresa": "12345678-ABCD-1234-ABCD-123456789ABC",
    "codigoTransaccion": "CUFE123456789",
    "periodo": "202401",
    "extension": "zip",
    "externo": true,
    "contenido": "UEsDBBQAAAA...",
    "urlDescarga": "",
    "nombreArchivo": "anexos_salud.zip",
    "IsBilling": true
  }
}
```

## Estructura de la respuesta

El método devuelve un [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype). En la carga del anexo los campos relevantes son `CodResp`, `CodigoTransaccion`, `DetalleRespuesta`, `Detalles` y `TipoTransaccion`.

### Ejemplo de respuesta

```json
{
  "CargarAnexoResult": {
    "CodQR": null,
    "Base64QR": null,
    "CodResp": "OK",
    "CodigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "NumeroTransaccion": "",
    "DetalleRespuesta": "El archivo Anexo fue registrado correctamente.",
    "Detalles": "El Anexo fue registrado correctamente, lo adjuntará al correo enviado al cliente.",
    "IdTransaccion": 0,
    "PDFBase64": "",
    "Proceso": [],
    "Suscripciones": null,
    "EmailEstado": null,
    "TipoTransaccion": "RECIB",
    "XML": "",
    "FechaValidacion": null
  }
}
```

### Campos de la respuesta

| Campo | Descripción |
|---|---|
| `CodResp` | Código de respuesta de la operación. En el ejemplo, `OK` indica que el anexo fue registrado correctamente. |
| `CodigoTransaccion` | Identificador asociado al documento procesado. |
| `DetalleRespuesta` | Mensaje resumido con el resultado de la operación. |
| `Detalles` | Descripción detallada del resultado del registro del anexo. |
| `TipoTransaccion` | Tipo de transacción reportado por el servicio. |
| `EmailEstado` | Información sobre el estado del envío del correo electrónico, si aplica. |
| `CodQR` | Campo relacionado con el código QR del documento. |
| `Base64QR` | Campo relacionado con el contenido del código QR en Base64. |
| `NumeroTransaccion` | Número de transacción reportado por el servicio. |
| `IdTransaccion` | Identificador numérico de la transacción. |
| `PDFBase64` | Contenido PDF en Base64, si es retornado por el servicio. |
| `Proceso` | Lista de procesos reportados por el servicio. |
| `Suscripciones` | Información de suscripciones, si aplica. |
| `XML` | Contenido XML reportado por el servicio, si aplica. |
| `FechaValidacion` | Fecha de validación reportada por el servicio, si aplica. |

## Comportamiento del método

### Registro exitoso del anexo

Cuando el anexo se registra correctamente:

- El archivo queda asociado al documento electrónico correspondiente.
- Si el documento fue generado con `AdjuntarAnexo = true`, el sistema podrá continuar con el flujo de envío del correo una vez cargado el anexo.
- El archivo se incorpora al envío de acuerdo con el valor del parámetro `externo`:
  - Dentro del ZIP del documento electrónico, si `externo = false`.
  - Como adjunto independiente del correo electrónico, si `externo = true`.

### Error en la operación

Si ocurre un error durante el registro del anexo, se deben revisar los campos `CodResp`, `DetalleRespuesta` y `Detalles` de la respuesta para identificar el resultado reportado por el servicio.

## Consideraciones importantes

- **Credencial del sistema integrado:** envíe siempre el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o si el documento pertenece a otro sistema integrado, el servicio responde como si el documento no existiera.
- **Documento existente:** el documento electrónico debe estar registrado previamente en la plataforma.
- **Configuración del anexo:** para que el envío del correo quede pendiente hasta la carga del archivo, la factura debe generarse con `EncabezadoData.AdjuntarAnexo = true`.
- **Continuidad del envío:** si el documento está pendiente por la carga del anexo, se debe ejecutar `CargarAnexo` para permitir que continúe el flujo de envío.
- **Codificación:** cuando se utiliza `contenido`, el archivo debe estar correctamente codificado en Base64.
- **Acceso a la URL:** si se utiliza `urlDescarga`, la dirección debe ser accesible desde el servicio que realiza la descarga.
- **Nombre y extensión:** `nombreArchivo` y `extension` deben corresponder al archivo suministrado.
- **Tipo de adjunto:** se debe configurar correctamente `externo` según se requiera incluir el archivo dentro del ZIP o enviarlo como adjunto independiente.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarAnexo`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/CargarAnexo";

var json = @"{
  ""documento"": {
    ""guidEmpresa"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""codigoTransaccion"": ""<CUFE o CUDE del documento>"",
    ""periodo"": ""202401"",
    ""extension"": ""pdf"",
    ""externo"": false,
    ""contenido"": ""<archivo en base64>"",
    ""urlDescarga"": """",
    ""nombreArchivo"": ""soporte.pdf"",
    ""IsBilling"": true
  }
}";

using var client = new HttpClient();
client.DefaultRequestHeaders.Add("GuidSistemaIntegrado", "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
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
$url = "{$baseUrl}/CargarAnexo";

$payload = json_encode([
    "documento" => [
        "guidEmpresa" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoTransaccion" => "<CUFE o CUDE del documento>",
        "periodo" => "202401",
        "extension" => "pdf",
        "externo" => false,
        "contenido" => "<archivo en base64>",
        "urlDescarga" => "",
        "nombreArchivo" => "soporte.pdf",
        "IsBilling" => true,
    ],
]);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "Accept: application/json",
        "GuidSistemaIntegrado: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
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
url = f"{base_url}/CargarAnexo"

payload = {
    "documento": {
        "guidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoTransaccion": "<CUFE o CUDE del documento>",
        "periodo": "202401",
        "extension": "pdf",
        "externo": False,
        "contenido": "<archivo en base64>",
        "urlDescarga": "",
        "nombreArchivo": "soporte.pdf",
        "IsBilling": True,
    }
}

response = requests.post(url, json=payload, headers={
    "Accept": "application/json",
    "GuidSistemaIntegrado": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
}, timeout=60)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "CargarAnexoResult": {
    "CodQR": null,
    "Base64QR": null,
    "CodResp": "OK",
    "CodigoTransaccion": "<CUFE o CUDE del documento>",
    "NumeroTransaccion": "",
    "DetalleRespuesta": "El archivo Anexo fue registrado correctamente.",
    "Detalles": "El Anexo fue registrado correctamente, lo adjuntará al correo enviado al cliente.",
    "IdTransaccion": 0,
    "PDFBase64": "",
    "Proceso": [],
    "Suscripciones": null,
    "EmailEstado": null,
    "TipoTransaccion": "RECIB",
    "XML": "",
    "FechaValidacion": null
  }
}
```
