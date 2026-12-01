import { CodeBlock } from '@/components/code/CodeBlock'
import { CodeTabs } from '@/components/code/CodeTabs'
import { DocsSidebar } from '@/components/docs/DocsSidebar'
import { ScalarReference } from '@/components/docs/ScalarReference'
import { createInvoiceBody, createInvoiceResponse, endpointReference, errorCodes, requestSamples, webhookEvents } from '@/config/apiExamples'
import { Icon } from '@iconify/react'
import { Metadata } from 'next'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Documentación',
  description: 'Inicio rápido, autenticación, endpoints y webhooks de la API de facturación electrónica de Conexus-IT.',
  alternates: { canonical: '/docs' },
}

const quickStart = [
  { title: 'Solicita tu API key', description: 'Pide acceso al sandbox y recibe una llave de prueba aislada de producción.', icon: 'tabler:key' },
  { title: 'Emite tu primera factura', description: 'Haz un POST /v1/invoices con un cliente y un ítem de prueba.', icon: 'tabler:send' },
  { title: 'Verifica el resultado', description: 'Consulta el estado, el CUFE y los enlaces al PDF y al XML.', icon: 'tabler:circle-check' },
]

const tokenSample = `curl https://api.conexusit.com/v1/invoices \\
  -H "Authorization: Bearer cxs_test_9f2a..."`

const webhookPayload = `{
  "event": "invoice.accepted",
  "id": "evt_01J8Z5Q7R1",
  "created_at": "2026-11-30T15:04:10Z",
  "data": {
    "invoice_id": "inv_01J8Z3K4M2",
    "number": "FE-1042",
    "status": "accepted",
    "cufe": "8f2c91d4a7b0e3f5...c91a"
  }
}`

const methodStyles: Record<string, string> = {
  GET: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  POST: 'bg-brand-soft text-brand-dark border-primary/20',
  DELETE: 'bg-red-50 text-red-700 border-red-200',
}

const CodePanel = ({ title, code, status }: { title: string; code: string; status?: ReactNode }) => (
  <div className="overflow-hidden rounded-xl border border-default-200 bg-navy-950">
    <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
      <span className="truncate font-mono text-[11px] text-slate-400">{title}</span>
      {status}
    </div>
    <div className="px-4 py-4">
      <CodeBlock code={code} />
    </div>
  </div>
)

const SectionTitle = ({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) => (
  <div className="scroll-mt-28" id={id}>
    <span className="font-mono text-[11px] font-semibold tracking-wider text-brand-dark uppercase">{eyebrow}</span>
    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-default-900 md:text-3xl">{title}</h2>
    {children && <div className="mt-3 max-w-2xl text-sm leading-relaxed text-default-500 md:text-base">{children}</div>}
  </div>
)

const DocsPage = () => {
  return (
    <main className="pt-20 md:pt-24">
      <div className="border-b border-default-200 bg-white">
        <div className="container py-10 md:py-14">
          <nav className="flex items-center gap-2 font-mono text-xs text-default-400" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-default-700">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-default-700">Docs</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-default-900 md:text-5xl">Documentación</h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-default-500 md:text-lg">
                Todo lo necesario para emitir, consultar y automatizar facturas electrónicas desde tu stack. Si puedes hacer un POST, puedes facturar.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                {['API v1', 'REST · JSON', 'Webhooks', 'Sandbox incluido'].map((item) => (
                  <span key={item} className="rounded-full border border-default-200 bg-default-50 px-2.5 py-1 text-default-500">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="/postman/conexusit-sandbox.postman_collection.json"
                download
                className="inline-flex items-center gap-2 rounded-full border border-default-200 px-4 py-2.5 text-sm font-semibold text-default-700 transition-colors hover:bg-default-50"
              >
                <Icon icon="tabler:download" className="size-4" />
                Postman
              </a>
              <a
                href="/openapi/conexusit.json"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-default-200 px-4 py-2.5 text-sm font-semibold text-default-700 transition-colors hover:bg-default-50"
              >
                <Icon icon="tabler:file-code" className="size-4" />
                OpenAPI
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-colors hover:bg-brand-dark"
              >
                Pedir sandbox
                <Icon icon="tabler:arrow-right" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <DocsSidebar />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-10 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {['inicio-rapido', 'autenticacion', 'emitir-factura', 'consultar-factura', 'webhooks', 'errores', 'referencia'].map((id) => (
                <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-default-200 bg-white px-3 py-1.5 text-xs font-medium text-default-600">
                  {id.replace(/-/g, ' ')}
                </a>
              ))}
            </div>

            <div className="space-y-14 md:space-y-18">
              <section>
                <SectionTitle id="inicio-rapido" eyebrow="Inicio rápido" title="Tu primera factura en 5 minutos">
                  Tres pasos, sin leer teoría. El sandbox emite documentos de prueba ilimitados y no afecta tu operación real.
                </SectionTitle>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {quickStart.map((step, index) => (
                    <div key={step.title} className="rounded-xl border border-default-200 bg-white p-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
                          <Icon icon={step.icon} className="size-4.5" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-default-300">0{index + 1}</span>
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-default-900">{step.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-default-500 md:text-sm">{step.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <CodeTabs tabs={requestSamples} title="POST /v1/invoices" download={{ href: '/postman/conexusit-sandbox.postman_collection.json', label: 'Postman' }} />
                </div>
              </section>

              <section>
                <SectionTitle id="autenticacion" eyebrow="Autenticación" title="Una llave por entorno">
                  Envía tu API key en el header <span className="font-mono text-default-700">Authorization</span> como Bearer token. Las llaves de sandbox y producción son independientes.
                </SectionTitle>

                <div className="mt-6 overflow-hidden rounded-xl border border-default-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-default-100/70 font-mono text-[11px] tracking-wide text-default-500 uppercase">
                      <tr>
                        <th className="px-4 py-3 font-medium">Entorno</th>
                        <th className="px-4 py-3 font-medium">Base URL</th>
                        <th className="px-4 py-3 font-medium">Prefijo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-default-200 bg-white">
                      <tr>
                        <td className="px-4 py-3 font-medium text-default-800">Sandbox</td>
                        <td className="px-4 py-3 font-mono text-xs text-default-600">https://api-sandbox.conexusit.com/v1</td>
                        <td className="px-4 py-3 font-mono text-xs text-default-600">cxs_test_</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-default-800">Producción</td>
                        <td className="px-4 py-3 font-mono text-xs text-default-600">https://api.conexusit.com/v1</td>
                        <td className="px-4 py-3 font-mono text-xs text-default-600">cxs_live_</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-5">
                  <CodePanel title="Header de autenticación" code={tokenSample} />
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                  <Icon icon="tabler:alert-triangle" className="mt-0.5 size-4 shrink-0 text-amber-600" />
                  <p className="text-xs leading-relaxed text-amber-800 md:text-sm">Nunca expongas una llave de producción en el frontend. Usa un backend o variables de entorno en tu automatización.</p>
                </div>
              </section>

              <section>
                <SectionTitle id="emitir-factura" eyebrow="Endpoint" title="Emitir una factura">
                  Crea y envía una factura electrónica. Usa <span className="font-mono text-default-700">Idempotency-Key</span> para que los reintentos no generen documentos duplicados.
                </SectionTitle>

                <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-default-200 bg-white px-4 py-3">
                  <span className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${methodStyles.POST}`}>POST</span>
                  <code className="font-mono text-sm text-default-800">/v1/invoices</code>
                </div>

                <div className="mt-4 grid gap-4 xl:grid-cols-2">
                  <CodePanel title="Request body" code={createInvoiceBody} />
                  <CodePanel
                    title="Response"
                    code={createInvoiceResponse}
                    status={<span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">200 OK</span>}
                  />
                </div>
              </section>

              <section>
                <SectionTitle id="consultar-factura" eyebrow="Endpoint" title="Consultar una factura">
                  Recupera el estado actual de un documento, su CUFE y los enlaces de descarga.
                </SectionTitle>

                <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-default-200 bg-white px-4 py-3">
                  <span className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${methodStyles.GET}`}>GET</span>
                  <code className="font-mono text-sm text-default-800">/v1/invoices/{'{id}'}</code>
                </div>

                <div className="mt-4">
                  <CodePanel
                    title="GET /v1/invoices/inv_01J8Z3K4M2"
                    code={`{
  "id": "inv_01J8Z3K4M2",
  "number": "FE-1042",
  "status": "accepted",
  "cufe": "8f2c91d4a7b0e3f5...c91a",
  "pdf_url": "https://files.conexusit.com/inv_01J8Z3K4M2.pdf",
  "xml_url": "https://files.conexusit.com/inv_01J8Z3K4M2.xml"
}`}
                  />
                </div>
              </section>

              <section>
                <SectionTitle id="webhooks" eyebrow="Webhooks" title="Eventos en tiempo real">
                  Registra una URL y recibe una notificación firmada cuando el estado de una factura cambie. Responde 2xx en menos de 5 segundos.
                </SectionTitle>

                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {webhookEvents.map((event) => (
                    <div key={event.event} className="rounded-xl border border-default-200 bg-white p-4">
                      <code className="font-mono text-xs font-semibold text-brand-dark">{event.event}</code>
                      <p className="mt-2 text-xs leading-relaxed text-default-500 md:text-sm">{event.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <CodePanel title="Payload · header X-ConexusIT-Signature" code={webhookPayload} />
                </div>
              </section>

              <section>
                <SectionTitle id="errores" eyebrow="Errores" title="Errores descriptivos, no cajas negras">
                  Todas las respuestas de error incluyen un <span className="font-mono text-default-700">code</span>, un <span className="font-mono text-default-700">message</span> y un <span className="font-mono text-default-700">details</span> con el campo exacto.
                </SectionTitle>

                <div className="mt-6 overflow-hidden rounded-xl border border-default-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-default-100/70 font-mono text-[11px] tracking-wide text-default-500 uppercase">
                      <tr>
                        <th className="px-4 py-3 font-medium">HTTP</th>
                        <th className="px-4 py-3 font-medium">Significado</th>
                        <th className="px-4 py-3 font-medium">Qué revisar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-default-200 bg-white">
                      {errorCodes.map((error) => (
                        <tr key={error.code}>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-default-800">{error.code}</td>
                          <td className="px-4 py-3 font-medium text-default-800">{error.title}</td>
                          <td className="px-4 py-3 text-xs text-default-500 md:text-sm">{error.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <SectionTitle id="referencia" eyebrow="Referencia" title="Explora cada endpoint">
                  Referencia interactiva generada desde la especificación OpenAPI. Prueba requests directamente contra el sandbox.
                </SectionTitle>

                <div className="mt-6 grid gap-2.5">
                  {endpointReference.map((endpoint) => (
                    <div key={`${endpoint.method}-${endpoint.path}`} className="flex flex-col gap-2 rounded-xl border border-default-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                      <span className={`w-fit rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${methodStyles[endpoint.method]}`}>{endpoint.method}</span>
                      <code className="font-mono text-xs text-default-800 sm:w-56 sm:shrink-0">{endpoint.path}</code>
                      <p className="text-xs text-default-500 md:text-sm">{endpoint.title} — {endpoint.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-default-200 bg-white p-2 md:p-4">
                  <ScalarReference />
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DocsPage
