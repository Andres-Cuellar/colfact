'use client'

import { Icon } from '@iconify/react'
import { Fragment, useState } from 'react'

import vector10 from '@/assets/images/icons/vector-10.png'

export type FlowNode = {
  icon: string
  title: string
  subtitle: string
}

export type UsecaseTabType = {
  id: string
  targetId: string
  label: string
  icon: string
  nodes: FlowNode[]
  description: string
  statValue: string
  statLabel: string
  preview: {
    title: string
    badge: string
    label: string
    value: string
    chips: string[]
  }
  isActive?: boolean
}

const usecaseTabsData: UsecaseTabType[] = [
  {
    id: 'tabs-item-1',
    targetId: '#tabs-1',
    label: 'Factura electrónica',
    icon: 'lucide:file-invoice',
    nodes: [
      { icon: 'lucide:file-text', title: 'Tu ERP o POS', subtitle: 'Documento JSON' },
      { icon: 'lucide:send', title: 'SetDocument', subtitle: 'POST Service.svc' },
      { icon: 'lucide:landmark', title: 'DIAN', subtitle: 'Consulta de estado' },
    ],
    description: 'Reporta la factura con SetDocument y consulta su estado con GetTransaccionbyIdentificacion: PROCE mientras la DIAN responde, OK si fue aceptada o ERROR con el motivo en Detalles.',
    statValue: '2 pasos',
    statLabel: 'reportar y consultar',
    preview: {
      title: 'SETT0000001',
      badge: 'CodResp OK',
      label: 'Total',
      value: '$11.900',
      chips: ['PDFBase64', 'XML', 'CUFE'],
    },
    isActive: true,
  },
  {
    id: 'tabs-item-2',
    targetId: '#tabs-2',
    label: 'POS y tirilla',
    icon: 'lucide:store',
    nodes: [
      { icon: 'lucide:store', title: 'Venta POS', subtitle: 'Punto de venta' },
      { icon: 'lucide:printer', title: 'SetDocumentTir', subtitle: 'PDFBase64' },
      { icon: 'lucide:landmark', title: 'DIAN', subtitle: 'Proceso asíncrono' },
    ],
    description: 'SetDocumentTir reporta el documento igual que SetDocument y devuelve en la misma respuesta la tirilla en PDFBase64 para entregarla al cliente sin esperar a la DIAN.',
    statValue: '1 llamada',
    statLabel: 'tirilla incluida',
    preview: {
      title: 'SetDocumentTir',
      badge: 'PDFBase64',
      label: 'Tirilla POS',
      value: 'Incluida',
      chips: ['Base64', 'PDF', 'Tirilla'],
    },
  },
  {
    id: 'tabs-item-3',
    targetId: '#tabs-3',
    label: 'Notas crédito',
    icon: 'lucide:file-minus',
    nodes: [
      { icon: 'lucide:file-invoice', title: 'Factura emitida', subtitle: 'FAC' },
      { icon: 'lucide:file-minus', title: 'Nota crédito', subtitle: 'Con referencia' },
      { icon: 'lucide:refresh-cw', title: 'Sin referencia', subtitle: 'Operación 22 / 32' },
    ],
    description: 'Anula total o parcialmente una factura con nota crédito. Si la factura ya tiene aceptación expresa o tácita ante la DIAN, emite la nota sin referencia con código de operación 22 (crédito) o 32 (débito).',
    statValue: '22 / 32',
    statLabel: 'operación sin referencia',
    preview: {
      title: 'Nota crédito',
      badge: 'Operación 22',
      label: 'Referencia',
      value: 'Sin referencia',
      chips: ['NCR', 'CUDE', 'DIAN'],
    },
  },
  {
    id: 'tabs-item-4',
    targetId: '#tabs-4',
    label: 'Recepción RADIAN',
    icon: 'lucide:inbox',
    nodes: [
      { icon: 'lucide:inbox', title: 'Proveedor', subtitle: 'Factura a crédito' },
      { icon: 'lucide:mail', title: 'Recepción', subtitle: 'recepcion@colfact.co' },
      { icon: 'lucide:landmark', title: 'RADIAN', subtitle: 'Eventos 030–033' },
    ],
    description: 'Recibe facturas a crédito de proveedores y registra los eventos RADIAN: acuse de recibo (030), recibo del bien o servicio (032), aceptación expresa (033) o reclamo (031).',
    statValue: '030–033',
    statLabel: 'eventos RADIAN',
    preview: {
      title: 'Eventos RADIAN',
      badge: '030–033',
      label: 'Documentos',
      value: 'Facturas a crédito',
      chips: ['030', '032', '033'],
    },
  },
]

const stackItems: string[] = ['n8n', 'Make', 'Zapier', 'Claude', 'Codex', 'Postman', 'Swagger', 'cURL', 'C#', 'Python', 'PHP']

const Work = () => {
  const [activeTab, setActiveTab] = useState('tabs-1')

  return (
    <section className="relative scroll-mt-24 lg:scroll-mt-28" id="usecase">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(#e5e7eb 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      <div className="relative z-10 container rounded-2xl bg-white object-cover p-8.5 text-center lg:mx-auto lg:p-25" style={{ backgroundImage: `url(${vector10.src})` }}>
        <span className="border-default-200 text-default-800 mb-3.5 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Casos de uso reales</span>

        <h2 className="text-default-900 mb-8 text-2xl leading-[1.1] font-medium tracking-normal md:mb-12.5 md:text-4xl lg:text-5xl">
          Flujos reales,
          <br className="hidden md:block" />
          documentados paso a paso
        </h2>

        <nav className="mb-7.5 flex flex-wrap justify-center gap-2.5 md:gap-5" aria-label="Tabs" role="tablist">
          {usecaseTabsData.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.targetId.substring(1))}
              className={`inline-flex items-center gap-x-2.5 rounded-xl border px-5 py-2.5 text-base font-medium transition-all md:text-lg ${
                activeTab === tab.targetId.substring(1)
                  ? 'border-default-800 bg-default-100 text-default-900'
                  : 'border-default-200 bg-default-100 text-default-500 hover:bg-default-100'
              }`}
              id={tab.id}
              aria-controls={tab.targetId.substring(1)}
              role="tab"
              aria-selected={activeTab === tab.targetId.substring(1)}
            >
              <Icon icon={tab.icon} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="relative mx-auto mt-8 max-w-5xl">
          {usecaseTabsData.map((tab) => (
            <div key={tab.targetId} id={tab.targetId.substring(1)} role="tabpanel" aria-labelledby={tab.id} className={`transition-all duration-300 ${activeTab === tab.targetId.substring(1) ? '' : 'hidden'}`}>
              <div className="relative overflow-hidden rounded-2xl bg-brand-deep shadow-2xl shadow-default-200/50">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_35%,rgba(26,231,226,0.16),transparent_70%)]"></div>
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage: 'linear-gradient(to right, #1ae7e2 1px, transparent 1px), linear-gradient(to bottom, #1ae7e2 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                ></div>

                <div className="relative z-10 flex flex-col gap-6 p-4 md:gap-8 md:p-8 lg:p-10">
                  <div className="flex flex-col items-center justify-center gap-2.5 md:flex-row md:items-stretch md:gap-3 lg:gap-4">
                    {tab.nodes.map((node, idx) => (
                      <Fragment key={node.title}>
                        <div className="flex w-full max-w-72 items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-3 text-left backdrop-blur-md md:w-52 md:flex-col md:items-start md:gap-3 md:p-4 lg:w-56">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-cyan/15 text-brand-cyan md:size-10">
                            <Icon icon={node.icon} className="size-4.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white md:text-base">{node.title}</p>
                            <p className="truncate font-mono text-[10px] text-slate-400 md:text-xs">{node.subtitle}</p>
                          </div>
                        </div>

                        {idx < tab.nodes.length - 1 && (
                          <span className="flex shrink-0 items-center justify-center self-center text-brand-cyan/70">
                            <Icon icon="tabler:arrow-down" className="size-4 md:hidden" />
                            <Icon icon="tabler:arrow-narrow-right" className="hidden size-5 md:block" />
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-left md:grid-cols-5 md:gap-4 lg:gap-5">
                    <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md md:col-span-2 md:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate font-mono text-xs text-white/80">{tab.preview.title}</span>
                        <span className="shrink-0 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">{tab.preview.badge}</span>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">{tab.preview.label}</p>
                        <p className="mt-0.5 text-xl leading-tight font-semibold text-white lg:text-2xl">{tab.preview.value}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                        {tab.preview.chips.map((chip) => (
                          <span key={chip} className="rounded bg-white/10 px-1.5 py-0.5">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-navy-950/80 p-4 backdrop-blur-md md:col-span-3 md:p-5 lg:p-6">
                      <p className="text-sm leading-relaxed font-medium text-default-300 md:text-base lg:text-lg">{tab.description}</p>
                      <div className="flex items-end justify-between gap-4">
                        <h3 className="text-2xl leading-none font-bold text-white md:text-3xl lg:text-4xl">{tab.statValue}</h3>
                        <p className="text-default-400 text-xs font-medium md:text-sm">{tab.statLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 md:mt-12.5">
          <p className="text-default-800 mb-2.5 text-sm font-medium">Automatización, asistentes de IA, ejemplos oficiales y herramientas documentadas</p>
          <div className="flex flex-wrap justify-center gap-2.5 md:gap-6.5">
            {stackItems.map((item, idx) => (
              <span key={idx} className="text-default-900 text-sm font-medium transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Work
