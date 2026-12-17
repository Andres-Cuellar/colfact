# Registrar un emisor

El método `RegistroEmisor` permite registrar en la plataforma los datos necesarios para crear un emisor en el ambiente de demostración. Como resultado devuelve los identificadores de integración del emisor (`GuidEmpresa`, `GuidOrigen` y `HashSeguridad`), que se usan después en los demás métodos de la API.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/RegistroEmisor`

## Endpoint

| Dato | Valor |
|---|---|
| **Método HTTP** | `POST` |
| **Operación** | `RegistroEmisor` |

## Requisito previo

Por seguridad, el método exige una contraseña en el encabezado `password` de la solicitud.

:::warning[Contraseña de acceso]

La contraseña **no se publica en esta documentación**. Solicítela a [soporte de Colfact](/docs/soporte) antes de consumir el método y guárdela en un archivo de configuración o en una variable de entorno, nunca en el código fuente.

:::


## Parámetros de entrada

### Encabezados

| Encabezado | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `password` | `string` | Sí | Contraseña de seguridad para acceder al método. Solicítela a soporte. |
| `Content-Type` | `string` | Sí | Debe ser `application/json`. |

### Cuerpo de la solicitud

Los datos del emisor se envían dentro de un objeto `solicitud`.

| Campo | Descripción | Obligatorio | Observaciones |
|---|---|---|---|
| `TipoPersona` | Tipo de persona del emisor. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-persona) |
| `TipoIdentificador` | Tipo de identificación del emisor. | Sí | Debe ser **siempre** el valor `31`. |
| `Identificador` | Número de identificación del emisor. | Sí |  |
| `DvIdentificador` | Dígito de verificación del emisor. | Sí |  |
| `RazonSocial` | Razón social del emisor. | Sí |  |
| `NombreComercial` | Nombre comercial del emisor. | Sí |  |
| `TipoRegimen` | Tipo de régimen del emisor. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#tipos-de-regimen) |
| `ObligFiscales` | Obligación fiscal del emisor. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#impuestos-del-comprador-facturacion) |
| `CodImpuesto` | Detalle tributario del emisor. | Sí | [Ver lista](/docs/metodos/estructuras/anexos#impuestos-del-comprador) |
| `Departamento` | Departamento de residencia del emisor. | Sí | |
| `CodigoDepartamento` | Código del departamento del emisor. | Sí | Ver [tabla de códigos DANE](https://www.dane.gov.co/files/censo2005/provincias/subregiones.pdf). |
| `Ciudad` | Ciudad de residencia del emisor. | Sí | |
| `CodigoCiudad` | Código de la ciudad del emisor. | Sí | Ver [tabla de códigos DANE](https://www.dane.gov.co/files/censo2005/provincias/subregiones.pdf). |
| `Sector` | Sector o barrio del emisor. | Sí |  |
| `Direccion` | Dirección de residencia del emisor. | Sí |  |
| `NombreContacto` | Nombre de la persona de contacto del emisor. | Sí |  |
| `TelefonoContacto` | Teléfono de contacto del emisor. | Sí |  |
| `CorreoElecContacto` | Correo electrónico del emisor. | Sí |  |

## Ejemplo de solicitud

**Encabezados**

```http
password: <contraseña suministrada por soporte>
Content-Type: application/json
```

**Cuerpo (JSON)**

```json
{
  "solicitud": {
    "TipoPersona": "1",
    "TipoIdentificador": "31",
    "Identificador": "123456789",
    "DvIdentificador": "5",
    "RazonSocial": "Empresa XYZ",
    "NombreComercial": "Comercial XYZ",
    "TipoRegimen": "48",
    "ObligFiscales": "O-13",
    "CodImpuesto": "01",
    "Departamento": "Bogotá",
    "CodigoDepartamento": "11",
    "Ciudad": "Bogotá",
    "CodigoCiudad": "11001",
    "Sector": "Centro",
    "Direccion": "Calle 123 #45-67",
    "NombreContacto": "Juan Pérez",
    "TelefonoContacto": "3214567890",
    "CorreoElecContacto": "juanperez@example.com"
  }
}
```

## Estructura de la respuesta

### Ejemplo de respuesta exitosa (200 OK)

```json
{
  "RegistroEmisorResult": {
    "Estado": "REGISTRADO",
    "DetalleEstado": "El Emisor fue registrado con exito, pero aun no se ha asignado ningun contrato ni certificado valido.",
    "GuidEmpresa": "<GUID de la empresa>",
    "GuidOrigen": "<GUID del origen>",
    "HashSeguridad": "<hash de seguridad>",
    "Identificador": "123456789",
    "RazonSocial": "Empresa XYZ",
    "fechaHoraSolicitud": "2025-03-17T12:12:03.8982176-05:00"
  }
}
```

### Campos de la respuesta

| Campo | Descripción |
|---|---|
| `Estado` | Estado del registro. Por ejemplo, `REGISTRADO`. |
| `DetalleEstado` | Mensaje descriptivo del resultado del registro. |
| `GuidEmpresa` | Identificador de la empresa (emisor) en Colfact. |
| `GuidOrigen` | Identificador del origen de las solicitudes. |
| `HashSeguridad` | Valor de seguridad requerido para la autenticación. |
| `Identificador` | Número de identificación del emisor registrado. |
| `RazonSocial` | Razón social del emisor registrado. |
| `fechaHoraSolicitud` | Fecha y hora en que se procesó la solicitud. |

### Respuestas de error

| Código HTTP | Causa | Ejemplo de respuesta |
|---|---|---|
| `400 Bad Request` | Falta la contraseña en el encabezado `password` o es incorrecta. | `{"mensaje": "Acceso denegado. Contraseña incorrecta."}` |

## Consideraciones importantes

- **Contraseña:** solicítela a [soporte de Colfact](/docs/soporte); no la comparta ni la incluya en el código fuente ni en repositorios.
- **Registro sin contrato ni certificado:** un estado `REGISTRADO` indica que el emisor se creó, pero todavía no tiene contrato ni certificado asignados. Coordine con el equipo de Colfact la configuración pendiente antes de emitir documentos.
- **Datos de integración:** guarde de forma segura `GuidEmpresa`, `GuidOrigen` y `HashSeguridad`; son los datos de seguridad que se describen en [Ambientes y datos de prueba](/docs/ambientes).
- **Tiempo de ejecución:** el registro puede tardar algunos segundos, según la validación de los datos enviados.

**POST** `https://micro.conexusit.com/corp/demo/api/Service.svc/RegistroEmisor`

## Ejemplos de consumo

### C#

```csharp
using System.Net.Http;
using System.Text;

// Ambiente de pruebas.
var baseUrl = "https://micro.conexusit.com/corp/demo/api/Service.svc";
var url = $"{baseUrl}/RegistroEmisor";

// Solicite la contraseña al equipo de TI de Conexus IT.
var password = "<contraseña suministrada por soporte>";

var json = @"{
  ""solicitud"": {
    ""TipoPersona"": ""1"",
    ""TipoIdentificador"": ""31"",
    ""Identificador"": ""123456789"",
    ""DvIdentificador"": ""5"",
    ""RazonSocial"": ""Empresa XYZ"",
    ""NombreComercial"": ""Comercial XYZ"",
    ""TipoRegimen"": ""48"",
    ""ObligFiscales"": ""O-13"",
    ""CodImpuesto"": ""01"",
    ""Departamento"": ""Bogotá"",
    ""CodigoDepartamento"": ""11"",
    ""Ciudad"": ""Bogotá"",
    ""CodigoCiudad"": ""11001"",
    ""Sector"": ""Centro"",
    ""Direccion"": ""Calle 123 #45-67"",
    ""NombreContacto"": ""Juan Pérez"",
    ""TelefonoContacto"": ""3214567890"",
    ""CorreoElecContacto"": ""juanperez@example.com""
  }
}";

using var client = new HttpClient();
var request = new HttpRequestMessage(HttpMethod.Post, url);
request.Headers.Add("password", password);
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
$url = "{$baseUrl}/RegistroEmisor";

// Solicite la contraseña al equipo de TI de Conexus IT.
$password = "<contraseña suministrada por soporte>";

$payload = json_encode([
    "solicitud" => [
        "TipoPersona" => "1",
        "TipoIdentificador" => "31",
        "Identificador" => "123456789",
        "DvIdentificador" => "5",
        "RazonSocial" => "Empresa XYZ",
        "NombreComercial" => "Comercial XYZ",
        "TipoRegimen" => "48",
        "ObligFiscales" => "O-13",
        "CodImpuesto" => "01",
        "Departamento" => "Bogotá",
        "CodigoDepartamento" => "11",
        "Ciudad" => "Bogotá",
        "CodigoCiudad" => "11001",
        "Sector" => "Centro",
        "Direccion" => "Calle 123 #45-67",
        "NombreContacto" => "Juan Pérez",
        "TelefonoContacto" => "3214567890",
        "CorreoElecContacto" => "juanperez@example.com"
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
        "password: " . $password,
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
url = f"{base_url}/RegistroEmisor"

# Solicite la contraseña al equipo de TI de Conexus IT.
password = "<contraseña suministrada por soporte>"

payload = {
    "solicitud": {
        "TipoPersona": "1",
        "TipoIdentificador": "31",
        "Identificador": "123456789",
        "DvIdentificador": "5",
        "RazonSocial": "Empresa XYZ",
        "NombreComercial": "Comercial XYZ",
        "TipoRegimen": "48",
        "ObligFiscales": "O-13",
        "CodImpuesto": "01",
        "Departamento": "Bogotá",
        "CodigoDepartamento": "11",
        "Ciudad": "Bogotá",
        "CodigoCiudad": "11001",
        "Sector": "Centro",
        "Direccion": "Calle 123 #45-67",
        "NombreContacto": "Juan Pérez",
        "TelefonoContacto": "3214567890",
        "CorreoElecContacto": "juanperez@example.com"
    }
}

response = requests.post(
    url,
    json=payload,
    headers={"password": password, "Accept": "application/json"},
    timeout=60,
)

print(response.status_code)
print(response.json())
```

## Respuesta de ejemplo

```json
{
  "RegistroEmisorResult": {
    "Estado": "REGISTRADO",
    "DetalleEstado": "El Emisor fue registrado con exito, pero aun no se ha asignado ningun contrato ni certificado valido.",
    "GuidEmpresa": "<GUID de la empresa>",
    "GuidOrigen": "<GUID del origen>",
    "HashSeguridad": "<hash de seguridad>",
    "Identificador": "123456789",
    "RazonSocial": "Empresa XYZ",
    "fechaHoraSolicitud": "2025-03-17T12:12:03.8982176-05:00"
  }
}
```
