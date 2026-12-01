export const API_BASE_URL = 'https://api.conexusit.com/v1'
export const SANDBOX_KEY_PLACEHOLDER = 'cxs_test_9f2a...'

export type CodeSample = {
  id: string
  label: string
  hint?: string
  code: string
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
