# Cargar la representación gráfica PDF

El método `CargarPDF` permite cargar el archivo PDF correspondiente a un documento electrónico existente en la plataforma. Este archivo se asocia a la transacción para que pueda utilizarse como representación gráfica y adjuntarse automáticamente al correo electrónico enviado al adquiriente.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarPdf`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `CargarPdf` |

## Requisito previo

Para utilizar este método, es necesario tener habilitada la opción `externoPDF`.

Esta configuración indica que el sistema utilizará un archivo PDF externo como representación gráfica del documento, en lugar de generar dicha representación internamente.

## Parámetros de entrada

El método recibe la información necesaria para asociar un archivo PDF a una transacción existente. El archivo puede suministrarse de una de las siguientes formas:

- **Contenido en Base64:** se envía el archivo PDF codificado en Base64.
- **URL de descarga:** se proporciona una dirección desde la cual el servicio puede descargar el archivo PDF.

Se debe enviar al menos una de estas dos opciones: `contenido` o `urlDescarga`.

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
    "guidEmpresa": "",
    "codigoTransaccion": "",
    "periodo": "",
    "contenido": "",
    "urlDescarga": "",
    "nombreArchivo": "",
    "IsBilling": true
  }
}
```

### Descripción de los parámetros

| Parámetro | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `guidEmpresa` | `string` | Sí | GUID que identifica a la empresa emisora. |
| `codigoTransaccion` | `string` | Sí | Código que identifica el documento electrónico, como el CUFE, CUDE o un identificador interno válido. |
| `periodo` | `string` | Sí | Período asociado al documento, en formato `yyyyMM`. |
| `contenido` | `string` | Condicional | Archivo PDF codificado en Base64. Obligatorio si no se envía `urlDescarga`. |
| `urlDescarga` | `string` | Condicional | URL desde la cual el servicio puede descargar el archivo PDF. Obligatorio si no se envía `contenido`. |
| `nombreArchivo` | `string` | No | Nombre del archivo PDF. |
| `IsBilling` | `boolean` | Sí | `true`: facturación y documentos equivalentes. `false`: nómina electrónica. |

:::warning[Importante]

Se debe informar al menos uno de los siguientes campos:

:::


> - `contenido`: archivo PDF codificado en Base64.
> - `urlDescarga`: URL de descarga del archivo PDF.

> No es necesario enviar ambos campos con información al mismo tiempo.

## Ejemplo de solicitud

### Envío mediante Base64

En este ejemplo, el archivo PDF se envía codificado en Base64 en el campo `contenido`.

```json
{
  "documento": {
    "guidEmpresa": "12345678-ABCD-1234-ABCD-123456789ABC",
    "codigoTransaccion": "CUFE123456789",
    "periodo": "202401",
    "contenido": "JVBERi0xLjQKJcfs...",
    "urlDescarga": "",
    "nombreArchivo": "factura_123.pdf",
    "IsBilling": true
  }
}
```

### Envío mediante URL

En este ejemplo, el servicio obtiene el archivo PDF desde la URL indicada en `urlDescarga`.

```json
{
  "documento": {
    "guidEmpresa": "12345678-ABCD-1234-ABCD-123456789ABC",
    "codigoTransaccion": "CUFE123456789",
    "periodo": "202401",
    "contenido": "",
    "urlDescarga": "https://midominio.com/factura_123.pdf",
    "nombreArchivo": "factura_123.pdf",
    "IsBilling": true
  }
}
```

## Estructura de la respuesta

El método devuelve un [`ResponseType`](/docs/consultas/referencia-respuestas#responsetype). En la carga del PDF los campos relevantes son `CodResp`, `CodigoTransaccion`, `DetalleRespuesta`, `Detalles` y `TipoTransaccion`.

### Ejemplo de respuesta

```json
{
  "CargarPDFResult": {
    "CodQR": null,
    "Base64QR": null,
    "CodResp": "OK",
    "CodigoTransaccion": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "NumeroTransaccion": "",
    "DetalleRespuesta": "El archivo PDF fue actualizado correctamente.",
    "Detalles": "El PDF fue actualizado correctamente, el sistema enviara esa representación grafica al comprador.",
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
| `CodResp` | Código de respuesta de la operación. En el ejemplo, `OK` indica que la carga se realizó correctamente. |
| `CodigoTransaccion` | Identificador asociado al documento procesado. |
| `DetalleRespuesta` | Mensaje resumido con el resultado de la operación. |
| `Detalles` | Descripción detallada del resultado de la operación. |
| `TipoTransaccion` | Tipo de transacción reportado en la respuesta. |
| `PDFBase64` | Contenido PDF codificado en Base64, si es retornado por el servicio. Puede venir vacío. |
| `EmailEstado` | Información sobre el estado del envío de correo, si aplica. |
| `CodQR` | Campo relacionado con el código QR de la representación gráfica. |
| `Base64QR` | Campo relacionado con el contenido del código QR en Base64. |
| `NumeroTransaccion` | Número de transacción reportado por el servicio. |
| `IdTransaccion` | Identificador numérico de la transacción. |
| `Proceso` | Lista de procesos reportados por el servicio. |
| `Suscripciones` | Información de suscripciones, si aplica. |
| `XML` | Contenido XML reportado por el servicio, si aplica. |
| `FechaValidacion` | Fecha de validación reportada por el servicio, si aplica. |

## Comportamiento del método

### Carga exitosa

Cuando la operación se completa correctamente:

- El archivo PDF queda asociado al documento correspondiente.
- El sistema utiliza el archivo cargado como representación gráfica, de acuerdo con la configuración `externoPDF`.
- El PDF queda disponible para ser adjuntado al correo electrónico enviado al adquiriente, según el flujo de procesamiento del sistema.

### Error en la operación

Si ocurre un error durante la carga o asociación del archivo, el resultado debe revisarse en los campos `CodResp`, `DetalleRespuesta` y `Detalles`.

## Consideraciones importantes

- **Credencial del sistema integrado:** envíe siempre el encabezado `GuidSistemaIntegrado`. Sin el encabezado, o si el documento pertenece a otro sistema integrado, el servicio responde como si el documento no existiera.
- **Identificación del documento:** el campo `codigoTransaccion` debe corresponder a un documento válido y coincidir con la transacción a la que se asociará el PDF.
- **Formato del archivo:** el contenido suministrado debe corresponder a un archivo PDF válido.
- **Tamaño del request:** el envío del archivo en Base64 incrementa el tamaño de la solicitud. Según la especificación suministrada, se debe considerar un tamaño máximo de 10 MB.
- **Acceso a la URL:** si se utiliza `urlDescarga`, la dirección debe ser accesible desde el servicio que realiza la descarga.
- **Configuración previa:** se debe verificar que la opción `externoPDF` esté habilitada para la empresa o el contexto correspondiente.
- **Envío al adquiriente:** la carga del PDF permite utilizarlo como representación gráfica para el correo electrónico; el envío efectivo depende del flujo de procesamiento y de la configuración del sistema.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/CargarPdf`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas. 
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/CargarPdf";

var json = @"{
  ""documento"": {
    ""guidEmpresa"": ""xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"",
    ""codigoTransaccion"": ""<CUFE o CUDE del documento>"",
    ""periodo"": ""202401"",
    ""contenido"": ""<archivo PDF en base64>"",
    ""urlDescarga"": """",
    ""nombreArchivo"": ""factura_123.pdf"",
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
$url = "{$baseUrl}/CargarPdf";

$payload = json_encode([
    "documento" => [
        "guidEmpresa" => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoTransaccion" => "<CUFE o CUDE del documento>",
        "periodo" => "202401",
        "contenido" => "<archivo PDF en base64>",
        "urlDescarga" => "",
        "nombreArchivo" => "factura_123.pdf",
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
url = f"{base_url}/CargarPdf"

payload = {
    "documento": {
        "guidEmpresa": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "codigoTransaccion": "<CUFE o CUDE del documento>",
        "periodo": "202401",
        "contenido": "<archivo PDF en base64>",
        "urlDescarga": "",
        "nombreArchivo": "factura_123.pdf",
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
  "CargarPDFResult": {
    "CodQR": null,
    "Base64QR": null,
    "CodResp": "OK",
    "CodigoTransaccion": "<CUFE o CUDE del documento>",
    "NumeroTransaccion": "",
    "DetalleRespuesta": "El archivo PDF fue actualizado correctamente.",
    "Detalles": "El PDF fue actualizado correctamente, el sistema enviara esa representación grafica al comprador.",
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
