export const API_BASE_URL = 'https://api.conexusit.com/v1'
export const SANDBOX_KEY_PLACEHOLDER = 'cxs_test_9f2a...'

export type CodeSample = {
  id: string
  label: string
  hint?: string
  code: string
}

export const quickStartSteps = [
  {
    title: 'Obtén tus credenciales Demo',
    description: 'Solicita el sandbox, confirma tu correo con el RUT y recibe GuidEmpresa, GuidOrigen, HashSeguridad y GuidSistemaIntegrado.',
    icon: 'tabler:key',
  },
  {
    title: 'Reporta con SetDocument',
    description: 'Envía el documento en JSON dentro del objeto Documento, con tu numeración y la fecha actual de Colombia (UTC-5).',
    icon: 'tabler:send',
  },
  {
    title: 'Consulta el estado',
    description: 'Usa GetTransaccion o sus variantes hasta obtener OK o ERROR; cuando la DIAN acepta, descarga el PDF y el XML.',
    icon: 'tabler:circle-check',
  },
]

export const setDocumentBody = `{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT0000001",
      "CodigoErp": "1",
      "ClaveTecnica": "<ClaveTecnica>"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT sin DV>",
      "EmiDVIdentificacion": "<DV>"
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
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
      { "FacMetodoPago": "1", "FacFormaPago": "10" }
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
    "AutorizacionFactura": {
      "AutNumAutorizacion": "<NumResolucion>",
      "AutFechaInicio": "<ValidaDesde>",
      "AutFechaFinal": "<ValidaHasta>",
      "AutPrefijo": "<Prefijo>",
      "AutSecuenciaInicio": "<NumeracionDesde>",
      "AutSecuenciaFinal": "<NumeracionHasta>"
    }
  }
}`

export const setDocumentResponse = `{
  "SetDocumentResult": {
    "CodResp": "OK",
    "TipoTransaccion": "RECIB",
    "NumeroTransaccion": "SETT0000001",
    "CodigoTransaccion": "<CUFE del documento>",
    "DetalleRespuesta": "Documento recibido para procesamiento",
    "Detalles": "..."
  }
}`

const DOCS_BASE = 'https://doc.conexusit.com'

export const setDocumentSamples: CodeSample[] = [
  {
    id: 'curl',
    label: 'cURL',
    code: `# La fecha debe ser la hora actual de Colombia (UTC-5)
FECHA=$(TZ=America/Bogota date +"%Y-%m-%d %H:%M:%S")
jq --arg f "$FECHA" '.Documento.EncabezadoData.FacFechaHoraFactura = $f' \
  factura-minima.json > factura-enviar.json

curl -sS -X POST "$COLFACT_BASE_URL/SetDocument" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  --data @factura-enviar.json`,
  },
  {
    id: 'python',
    label: 'Python',
    code: `import json, os
from datetime import datetime
from zoneinfo import ZoneInfo

import requests

base_url = os.environ["COLFACT_BASE_URL"]

with open("factura-minima.json", encoding="utf-8") as f:
    payload = json.load(f)

# La DIAN exige la hora de Colombia (UTC-5)
ahora = datetime.now(ZoneInfo("America/Bogota"))
payload["Documento"]["EncabezadoData"]["FacFechaHoraFactura"] = ahora.strftime("%Y-%m-%d %H:%M:%S")

response = requests.post(
    f"{base_url}/SetDocument",
    json=payload,
    headers={"Accept": "application/json"},
    timeout=60,
)

print(response.status_code, response.json())`,
  },
  {
    id: 'php',
    label: 'PHP',
    code: `<?php
$baseUrl = getenv("COLFACT_BASE_URL");
$payload = json_decode(file_get_contents("factura-minima.json"), true);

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
echo curl_getinfo($ch, CURLINFO_HTTP_CODE) . PHP_EOL . $response;`,
  },
  {
    id: 'csharp',
    label: 'C#',
    code: `using System.Net.Http;
using System.Text;
using System.Text.Json.Nodes;

var baseUrl = Environment.GetEnvironmentVariable("COLFACT_BASE_URL");
var json = JsonNode.Parse(File.ReadAllText("factura-minima.json"))!;

var colombia = TimeZoneInfo.FindSystemTimeZoneById("America/Bogota");
var ahora = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, colombia);
json["Documento"]!["EncabezadoData"]!["FacFechaHoraFactura"] = ahora.ToString("yyyy-MM-dd HH:mm:ss");

using var client = new HttpClient();
var content = new StringContent(json.ToJsonString(), Encoding.UTF8, "application/json");
var response = await client.PostAsync($"{baseUrl}/SetDocument", content);

Console.WriteLine(await response.Content.ReadAsStringAsync());`,
  },
]

export const docsQuickLinks = {
  firstSteps: `${DOCS_BASE}/primeros-pasos`,
  setDocument: `${DOCS_BASE}/metodos/set-document`,
  traceability: `${DOCS_BASE}/consultas/trazabilidad/get-transaccion`,
  postman: `${DOCS_BASE}/postman/colfact-api.postman_collection.json`,
}

export const createInvoiceBody = `{
  "customer": {
    "document_type": "NIT",
    "document_number": "900123456",
    "name": "Acme Colombia S.A.S.",
    "email": "facturacion@acme.co"
  },
  "items": [
    {
      "description": "Plan Smart - mensual",
      "quantity": 1,
      "unit_price": 265000,
      "tax_rate": 19
    }
  ],
  "payment_method": "CARD",
  "currency": "COP",
  "external_id": "deal_4821"
}`

export const createInvoiceRequest = `POST /v1/invoices HTTP/1.1
Host: api.conexusit.com
Authorization: Bearer ${SANDBOX_KEY_PLACEHOLDER}
Content-Type: application/json
Idempotency-Key: deal_4821

${createInvoiceBody}`

export const createInvoiceResponse = `{
  "id": "inv_01J8Z3K4M2",
  "number": "FE-1042",
  "status": "issued",
  "cufe": "8f2c91d4a7b0e3f5...c91a",
  "subtotal": 265000,
  "tax": 50350,
  "total": 315350,
  "currency": "COP",
  "pdf_url": "https://files.conexusit.com/inv_01J8Z3K4M2.pdf",
  "xml_url": "https://files.conexusit.com/inv_01J8Z3K4M2.xml",
  "created_at": "2026-11-30T15:04:05Z"
}`

export const requestSamples: CodeSample[] = [
  {
    id: 'curl',
    label: 'cURL',
    code: `curl -X POST ${API_BASE_URL}/invoices \\
  -H "Authorization: Bearer $CONEXUSIT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: deal_4821" \\
  -d '${createInvoiceBody}'`,
  },
  {
    id: 'node',
    label: 'Node.js',
    code: `const res = await fetch('${API_BASE_URL}/invoices', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer ' + process.env.CONEXUSIT_API_KEY,
    'Content-Type': 'application/json',
    'Idempotency-Key': 'deal_4821',
  },
  body: JSON.stringify({
    customer: {
      document_type: 'NIT',
      document_number: '900123456',
      name: 'Acme Colombia S.A.S.',
      email: 'facturacion@acme.co',
    },
    items: [
      { description: 'Plan Smart - mensual', quantity: 1, unit_price: 265000, tax_rate: 19 },
    ],
    payment_method: 'CARD',
    currency: 'COP',
    external_id: 'deal_4821',
  }),
})

const invoice = await res.json()
console.log(invoice.pdf_url)`,
  },
  {
    id: 'n8n',
    label: 'n8n / Make',
    hint: 'HTTP Request',
    code: `Method: POST
URL: ${API_BASE_URL}/invoices
Authentication: Header Auth
  Header: Authorization
  Value: Bearer {{ $credentials.conexusitApiKey }}
Send Body: true
Body Content Type: JSON

${createInvoiceBody}`,
  },
  {
    id: 'php',
    label: 'PHP',
    code: `<?php
$payload = [
  'customer' => [
    'document_type' => 'NIT',
    'document_number' => '900123456',
    'name' => 'Acme Colombia S.A.S.',
    'email' => 'facturacion@acme.co',
  ],
  'items' => [
    ['description' => 'Plan Smart - mensual', 'quantity' => 1, 'unit_price' => 265000, 'tax_rate' => 19],
  ],
  'payment_method' => 'CARD',
  'currency' => 'COP',
  'external_id' => 'deal_4821',
];

$ch = curl_init('${API_BASE_URL}/invoices');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    'Authorization: Bearer ' . getenv('CONEXUSIT_API_KEY'),
    'Content-Type: application/json',
    'Idempotency-Key: deal_4821',
  ],
  CURLOPT_POSTFIELDS => json_encode($payload),
]);

$invoice = json_decode(curl_exec($ch), true);
echo $invoice['pdf_url'];`,
  },
]

export type Endpoint = {
  method: 'GET' | 'POST' | 'DELETE'
  path: string
  title: string
  description: string
}

export const endpointReference: Endpoint[] = [
  { method: 'POST', path: '/v1/invoices', title: 'Emitir factura', description: 'Crea y envía una factura electrónica a la DIAN. Acepta Idempotency-Key para evitar duplicados.' },
  { method: 'GET', path: '/v1/invoices/{id}', title: 'Consultar factura', description: 'Devuelve el estado, el CUFE y los enlaces al PDF y XML de una factura.' },
  { method: 'GET', path: '/v1/invoices', title: 'Listar facturas', description: 'Filtra por estado, rango de fechas o external_id. Paginación por cursor.' },
  { method: 'POST', path: '/v1/credit-notes', title: 'Nota crédito', description: 'Anula total o parcialmente una factura emitida.' },
  { method: 'POST', path: '/v1/webhooks', title: 'Registrar webhook', description: 'Suscribe una URL a los eventos invoice.issued, invoice.rejected y invoice.accepted.' },
]

export const webhookEvents = [
  { event: 'invoice.issued', description: 'La factura fue generada y enviada a la DIAN.' },
  { event: 'invoice.accepted', description: 'La DIAN aceptó el documento. Incluye CUFE y validación.' },
  { event: 'invoice.rejected', description: 'La DIAN rechazó el documento. Incluye el motivo y las reglas incumplidas.' },
]

export const errorCodes = [
  { code: '400', title: 'Bad Request', description: 'El payload no cumple el esquema. Revisa el campo indicado en details.' },
  { code: '401', title: 'Unauthorized', description: 'API key ausente, inválida o de un entorno equivocado (sandbox vs producción).' },
  { code: '422', title: 'Unprocessable Entity', description: 'Validación fiscal fallida: NIT, resolución, impuestos o fecha de expedición.' },
  { code: '429', title: 'Too Many Requests', description: 'Límite de solicitudes alcanzado. Respeta el header Retry-After.' },
]
