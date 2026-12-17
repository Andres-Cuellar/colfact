# Primeros pasos

Esta guía lo lleva de las credenciales del ambiente Demo a su primera factura electrónica de venta aceptada por la DIAN, con su PDF y su XML. Toma unos 30 minutos.

:::info[Antes de empezar]

Necesita las credenciales y los datos de numeración del ambiente Demo (consulte [Ambientes y datos de prueba](/docs/ambientes) y [Soporte y contacto](/docs/soporte)) y una herramienta para hacer llamadas HTTPS: cURL, C#, Python o PHP.

:::


## 0. Configure su entorno

Guarde las credenciales y la URL en variables de entorno. No las escriba en el código fuente ni las comparta (consulte [Autenticación y seguridad](/docs/autenticacion)).

```bash
export COLFACT_BASE_URL="https://micro.conexusit.com/corp/demo/api/Service.svc"
export COLFACT_GUID_EMPRESA="<GuidEmpresa>"
export COLFACT_GUID_SISTEMA="<GuidSistemaIntegrado>"
export COLFACT_NIT_EMISOR="<NIT del emisor, sin dígito de verificación>"
```

## 1. Obtenga sus credenciales

Antes de seguir debe tener estos cuatro valores del ambiente Demo:

| Valor | Para qué sirve |
|---|---|
| `GuidEmpresa` | Identifica a su empresa emisora. |
| `GuidOrigen` | Identifica el origen de sus solicitudes (su ERP o su punto de venta). |
| `HashSeguridad` | Valor de seguridad entregado junto con los GUID. |
| `GuidSistemaIntegrado` | Identifica a su sistema integrado. También va en el encabezado de las consultas. |

Si todavía no los tiene, siga los pasos de [Ambientes y datos de prueba](/docs/ambientes#solicitud-de-habilitación-del-ambiente-demo) o escriba a [soporte](/docs/soporte).

## 2. Confirme su empresa y su numeración

Consulte las resoluciones de numeración de su empresa con [`ConsultarResolucionList`](/docs/consultas/resoluciones/consultar-resolucion-list):

```bash
curl -sS "$COLFACT_BASE_URL/ConsultarResolucionList" \
  -H "Accept: application/json" \
  -H "GuidEmpresa: $COLFACT_GUID_EMPRESA"
```

Si el `GuidEmpresa` es válido, la respuesta trae `Estado` = `OK` y la lista `Resoluciones`:

```json
{
  "ConsultarResolucionListResult": {
    "Estado": "OK",
    "DetalleEstado": "Operación completada con Éxito.",
    "Resoluciones": [
      {
        "NumResolucion": "<número de la resolución>",
        "Prefijo": "<prefijo>",
        "NumeracionDesde": 1,
        "NumeracionHasta": 5000000,
        "ValidaDesde": "<aaaa-mm-dd>",
        "ValidaHasta": "<aaaa-mm-dd>",
        "ClaveTecnica": "<clave técnica de la resolución>"
      }
    ]
  }
}
```

Estos datos se copian al JSON del paso 3:

| Campo de la respuesta | Campo del JSON de `SetDocument` |
|---|---|
| `NumResolucion` | `AutorizacionFactura.AutNumAutorizacion` |
| `ValidaDesde` | `AutorizacionFactura.AutFechaInicio` |
| `ValidaHasta` | `AutorizacionFactura.AutFechaFinal` |
| `Prefijo` | `AutorizacionFactura.AutPrefijo` |
| `NumeracionDesde` | `AutorizacionFactura.AutSecuenciaInicio` |
| `NumeracionHasta` | `AutorizacionFactura.AutSecuenciaFinal` |
| `ClaveTecnica` | `SoftwareSeguridad.ClaveTecnica` |

:::info[Qué confirma esta consulta]

Confirma que el `GuidEmpresa` existe y que su emisor tiene numeración. No valida `GuidOrigen`, `HashSeguridad` ni `GuidSistemaIntegrado`: esos tres se comprueban al enviar el documento en el paso 3. Si `Resoluciones` llega vacía, su emisor no tiene numeración configurada: escriba a [soporte](/docs/soporte).

:::


## 3. Emita la factura

Guarde este JSON como `factura-minima.json`. Todo el documento va dentro del objeto `Documento`. Es una factura de venta de contado a consumidor final, con un ítem y IVA del 19 %. Reemplace cada valor entre `<` y `>`:

```json title="factura-minima.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "<prefijo + consecutivo, por ejemplo SETT1>",
      "CodigoErp": "<identificador único del documento en su sistema, por ejemplo 1>",
      "ClaveTecnica": "<ClaveTecnica de la resolución>"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT sin dígito de verificación>",
      "EmiDVIdentificacion": "<dígito de verificación>"
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorPrimerNombre": "CONSUMIDOR FINAL",
      "CompradorApellidos": "",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorEnviarCorreo": false
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "2026-11-19 10:30:00"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "10000.00",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "10000.00",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "11900.00",
      "FacTotalFactura": "11900.00"
    },
    "LsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10000.00",
        "Porcentaje": "19.0",
        "ValorImpuesto": "1900.00",
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "PROD1",
        "CodigoEstandar": "PROD1",
        "Codificacion": "999",
        "Descripcion": "Producto de prueba",
        "Cantidad": "2",
        "UnidadMedida": "94",
        "PrecioUnitario": "5000.00",
        "PrecioSinImpuestos": "10000.00",
        "PrecioTotal": "11900.00"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10000.00",
        "Porcentaje": "19.0",
        "ValorImpuesto": "1900.00",
        "Redondeo": "0.00"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "<NumResolucion>",
      "AutFechaInicio": "<ValidaDesde>",
      "AutFechaFinal": "<ValidaHasta>",
      "AutPrefijo": "<Prefijo>",
      "AutSecuenciaInicio": "<NumeracionDesde>",
      "AutSecuenciaFinal": "<NumeracionHasta>"
    }
  }
}
```

Antes de enviarla, tenga en cuenta:

- **`NumeroDocumento`** debe estar dentro del rango de su resolución y no haberse usado antes. Cada número se puede transmitir una sola vez.
- **`FacFechaHoraFactura`** debe ser la fecha y hora actuales de Colombia (UTC-5). Si la fecha del documento es distinta de la fecha en que se firma, la DIAN lo rechaza con la regla `FAD09e`. Los ejemplos siguientes la reemplazan automáticamente con la hora de Colombia.
- Los totales deben cuadrar: 2 unidades por 5.000,00 dan 10.000,00; más IVA de 1.900,00 dan 11.900,00.

Envíe el documento con [`SetDocument`](/docs/metodos/set-document):

**cURL**

```bash
# Requiere jq. La fecha se toma en hora de Colombia.
FECHA=$(TZ=America/Bogota date +"%Y-%m-%d %H:%M:%S")
jq --arg f "$FECHA" '.Documento.EncabezadoData.FacFechaHoraFactura = $f' factura-minima.json > factura-enviar.json

curl -sS -X POST "$COLFACT_BASE_URL/SetDocument" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  --data @factura-enviar.json
```

**C#**

```csharp
using System.Net.Http;
using System.Text;
using System.Text.Json.Nodes;

var baseUrl = Environment.GetEnvironmentVariable("COLFACT_BASE_URL");
var json = JsonNode.Parse(File.ReadAllText("factura-minima.json"))!;

// La DIAN exige la hora de Colombia (UTC-5).
var colombia = TimeZoneInfo.FindSystemTimeZoneById("America/Bogota");
var ahora = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, colombia);
json["Documento"]!["EncabezadoData"]!["FacFechaHoraFactura"] = ahora.ToString("yyyy-MM-dd HH:mm:ss");

using var client = new HttpClient();
var content = new StringContent(json.ToJsonString(), Encoding.UTF8, "application/json");
var response = await client.PostAsync($"{baseUrl}/SetDocument", content);

Console.WriteLine((int)response.StatusCode);
Console.WriteLine(await response.Content.ReadAsStringAsync());
```

**Python**

```python
import json
import os
from datetime import datetime
from zoneinfo import ZoneInfo

import requests

base_url = os.environ["COLFACT_BASE_URL"]

with open("factura-minima.json", encoding="utf-8") as f:
    payload = json.load(f)

# La DIAN exige la hora de Colombia (UTC-5).
ahora = datetime.now(ZoneInfo("America/Bogota"))
payload["Documento"]["EncabezadoData"]["FacFechaHoraFactura"] = ahora.strftime("%Y-%m-%d %H:%M:%S")

response = requests.post(
    f"{base_url}/SetDocument",
    json=payload,
    headers={"Accept": "application/json"},
    timeout=60,
)

print(response.status_code)
print(response.json())
```

**PHP**

```php
<?php
$baseUrl = getenv("COLFACT_BASE_URL");
$payload = json_decode(file_get_contents("factura-minima.json"), true);

// La DIAN exige la hora de Colombia (UTC-5).
$ahora = new DateTime("now", new DateTimeZone("America/Bogota"));
$payload["Documento"]["EncabezadoData"]["FacFechaHoraFactura"] = $ahora->format("Y-m-d H:i:s");

$ch = curl_init("{$baseUrl}/SetDocument");
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Content-Type: application/json", "Accept: application/json"],
    CURLOPT_TIMEOUT => 60,
]);

$response = curl_exec($ch);
if ($response === false) {
    die("Error cURL: " . curl_error($ch));
}
echo curl_getinfo($ch, CURLINFO_HTTP_CODE) . PHP_EOL . $response;
curl_close($ch);
```

La respuesta confirma que Colfact **recibió** el documento. Todavía no significa que la DIAN lo haya aceptado:

```json
{
  "SetDocumentResult": {
    "CodResp": "OK",
    "TipoTransaccion": "RECIB",
    "NumeroTransaccion": "<prefijo + consecutivo>",
    "CodigoTransaccion": "<CUFE del documento>",
    "DetalleRespuesta": "...",
    "Detalles": "..."
  }
}
```

Guarde `NumeroTransaccion` (el número del documento): lo necesita en el paso siguiente. Si `CodResp` es `ERR`, el motivo está en `Detalles`; vaya a [Si algo falla](#si-algo-falla).

## 4. Siga el estado del documento

La DIAN responde de forma asíncrona. Consulte el estado con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion), usando el número del documento, el periodo (año y mes del documento, `yyyyMM`) y el NIT del emisor:

```bash
curl -sS "$COLFACT_BASE_URL/GetTransaccionbyIdentificacion/<NumeroTransaccion>/202611/$COLFACT_NIT_EMISOR" \
  -H "GuidSistemaIntegrado: $COLFACT_GUID_SISTEMA" \
  -H "Accept: application/json"
```

El campo `CodResp` de la respuesta indica en qué punto está el documento:

| `CodResp` | Significado | Qué hacer |
|---|---|---|
| `PROCE` | El documento aún no tiene respuesta de la DIAN. | Vuelva a consultar. |
| `OK` | La DIAN aceptó el documento. | Descargue el PDF y el XML (paso 5). |
| `ERROR` | La DIAN rechazó el documento o el procesamiento terminó con error. | Lea el motivo en `Detalles` y corrija el documento. |

**Frecuencia recomendada:** consulte cada 10 segundos durante el primer minuto y después cada minuto, hasta recibir `OK` o `ERROR` (vea [Cada cuánto consultar](/docs/ciclo-de-vida#cada-cuanto-consultar)). Si después de 30 minutos sigue en `PROCE`, no reenvíe el documento: escriba a [soporte](/docs/soporte). Reenviar el mismo número produce un rechazo por duplicado.

El campo `Proceso` lista cada etapa con su fecha y hora (recibido, firmado, enviado a la DIAN, verificado), útil para saber dónde se encuentra el documento.

## 5. Descargue el PDF y el XML

Cuando `CodResp` es `OK`, la misma respuesta trae el PDF (`PDFBase64`, en Base64) y el XML (`XML`, como texto):

```bash
curl -sS "$COLFACT_BASE_URL/GetTransaccionbyIdentificacion/<NumeroTransaccion>/202611/$COLFACT_NIT_EMISOR" \
  -H "GuidSistemaIntegrado: $COLFACT_GUID_SISTEMA" \
  -H "Accept: application/json" > respuesta.json

jq -r '.GetTransaccionbyIdentificacionResult.PDFBase64' respuesta.json | base64 -d > factura.pdf
jq -r '.GetTransaccionbyIdentificacionResult.XML' respuesta.json > factura.xml
```

:::note[El PDF puede tardar unos segundos]

El PDF se genera después de que la DIAN acepta el documento. Si `CodResp` es `OK` pero `PDFBase64` llega vacío, repita la consulta unos segundos después.

:::


## Si algo falla

Los errores más comunes del primer intento:

| Mensaje | Causa | Qué hacer |
|---|---|---|
| `El emisor no existe o está inactivo.` o `No se encontro el Emisor` | El `GuidEmpresa` o el NIT del emisor no corresponden a un emisor activo del ambiente Demo. | Verifique `GuidEmpresa` y `EmiIdentificacion`. Si son correctos, escriba a [soporte](/docs/soporte). |
| `El origen no ha podido ser autenticado como válido para este emisor.` | El `HashSeguridad` no coincide con los GUID enviados. | Copie de nuevo el hash, sin espacios ni saltos de línea. |
| Regla `FAD09e`: la fecha de generación es diferente a la fecha de firma | La fecha y hora del documento no son las actuales de Colombia. | Envíe la fecha y hora actuales (UTC-5). No use fechas pasadas ni futuras. |
| Regla `90`: documento procesado anteriormente | Ese número de documento ya se transmitió. | No reenvíe el mismo número. Consulte su estado con `GetTransaccion` o use el siguiente consecutivo. |
| Regla `FAD06`: el valor del CUFE no está calculado correctamente | La `ClaveTecnica`, el prefijo o la numeración no corresponden a la resolución. | Vuelva a copiar los datos del paso 2 sin modificarlos. |

Para el detalle de los errores de autenticación, consulte [Autenticación y seguridad](/docs/autenticacion#errores-de-autenticación-en-la-emisión). Si el problema continúa, escriba a [soporte](/docs/soporte) con la información indicada en esa página.

## Siguientes pasos

- Conozca todos los campos de la factura en [Factura electrónica](/docs/metodos/estructuras/facturas/factura).
- Emita una corrección con una [nota crédito](/docs/metodos/estructuras/facturas/notas-credito/nota-credito) o una [nota débito](/docs/metodos/estructuras/facturas/notas-debito/nota-debito).
- Revise cómo se autentica cada método en [Autenticación y seguridad](/docs/autenticacion).
- Prepare el paso a producción con el [checklist de Paso a producción](/docs/paso-a-produccion). Para los datos del Demo, vea [Ambientes y datos de prueba](/docs/ambientes).
- Escriba a [Soporte y contacto](/docs/soporte).
