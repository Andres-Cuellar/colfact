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
  isActive?: boolean
}

const usecaseTabsData: UsecaseTabType[] = [
  {
    id: 'tabs-item-1',
    targetId: '#tabs-1',
    label: 'CRM → Factura',
    icon: 'lucide:database',
    nodes: [
      { icon: 'lucide:user-check', title: 'Deal ganado', subtitle: 'Tu CRM' },
      { icon: 'lucide:webhook', title: 'Webhook', subtitle: 'deal.won' },
      { icon: 'tabler:file-invoice', title: 'Factura', subtitle: 'FE-1042 · DIAN' },
    ],
    description: 'El lead pasa a "Ganado" en tu CRM y recibe su factura por correo o SMS al instante.',
    statValue: '1 POST',
    statLabel: 'para emitir la factura',
    isActive: true,
  },
  {
    id: 'tabs-item-2',
    targetId: '#tabs-2',
    label: 'Pago → DIAN',
    icon: 'lucide:credit-card',
    nodes: [
      { icon: 'lucide:credit-card', title: 'Pago confirmado', subtitle: 'Stripe' },
      { icon: 'lucide:webhook', title: 'invoice.paid', subtitle: 'Evento' },
      { icon: 'lucide:landmark', title: 'DIAN', subtitle: 'Aceptada' },
    ],
    description: 'Al confirmarse el cobro en Stripe o tu pasarela, el webhook dispara la emisión fiscal sin intervención humana.',
    statValue: '100%',
    statLabel: 'emisión automática',
  },
  {
    id: 'tabs-item-3',
    targetId: '#tabs-3',
    label: 'Agencias',
    icon: 'lucide:building-2',
    nodes: [
      { icon: 'lucide:building', title: 'Cliente A', subtitle: 'API key' },
      { icon: 'lucide:building', title: 'Cliente B', subtitle: 'API key' },
      { icon: 'lucide:layout-dashboard', title: 'Un panel', subtitle: 'Todas las empresas' },
    ],
    description: 'Gestiona 10 o 50 clientes con llaves de API separadas, cuotas y estados por empresa.',
    statValue: '50+',
    statLabel: 'clientes por panel',
  },
  {
    id: 'tabs-item-4',
    targetId: '#tabs-4',
    label: 'Webhooks',
    icon: 'lucide:webhook',
    nodes: [
      { icon: 'lucide:send', title: 'Evento', subtitle: 'invoice.accepted' },
      { icon: 'lucide:shield-check', title: 'Firma', subtitle: 'X-Signature' },
      { icon: 'lucide:refresh-cw', title: 'Tu CRM', subtitle: 'Actualizado' },
    ],
    description: 'Recibe invoice.accepted o invoice.rejected al instante y actualiza tu CRM sin polling.',
    statValue: '< 1 s',
    statLabel: 'de latencia',
  },
]

const hashtagsData: string[] = ['#n8n', '#Make', '#Zapier', '#GoHighLevel', '#HubSpot', '#Node.js']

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
          Flujos que resuelven{' '}
          <br className="hidden md:block" />
          dolores reales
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

                <div className="relative z-10 flex h-120 flex-col items-center justify-start gap-2 px-4 pt-6 pb-44 md:h-138 md:flex-row md:items-start md:justify-center md:gap-4 md:px-10 md:pt-16 md:pb-0">
                  {tab.nodes.map((node, idx) => (
                    <Fragment key={node.title}>
                      <div className="flex w-full max-w-70 items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-2.5 text-left backdrop-blur-md md:w-auto md:min-w-52 md:flex-col md:items-start md:gap-3 md:p-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-cyan/15 text-brand-cyan md:size-10">
                          <Icon icon={node.icon} className="size-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white md:text-base">{node.title}</p>
                          <p className="truncate font-mono text-[10px] text-slate-400 md:text-xs">{node.subtitle}</p>
                        </div>
                      </div>

                      {idx < tab.nodes.length - 1 && (
                        <span className="shrink-0 text-brand-cyan/70">
                          <Icon icon="tabler:arrow-down" className="size-4 md:hidden" />
                          <Icon icon="tabler:arrow-narrow-right" className="hidden size-5 md:block" />
                        </span>
                      )}
                    </Fragment>
                  ))}
                </div>

                <div className="absolute bottom-8 left-8 z-10 hidden w-64 rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur-md md:block">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white/80">FE-1042</span>
                    <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">Aceptada</span>
                  </div>
                  <p className="mt-3 text-[10px] text-slate-400">Total</p>
                  <p className="text-xl font-semibold text-white">$315.350</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[9px] text-slate-400">
                    <span className="rounded bg-white/10 px-1.5 py-0.5">PDF</span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5">XML</span>
                    <span className="ml-auto font-mono text-emerald-300">200 OK</span>
                  </div>
                </div>

                <div className="absolute right-2 bottom-2 z-20 w-70 rounded-3xl border border-white/10 bg-navy-950/80 p-3.5 text-left backdrop-blur-md md:right-4 md:bottom-4 md:w-100 md:p-5 lg:right-8 lg:bottom-8 lg:p-7.5">
                  <p className="text-default-300 mb-7.5 text-sm font-medium tracking-normal md:text-lg">{tab.description}</p>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl leading-none font-bold text-white md:text-4xl">{tab.statValue}</h3>
                    <p className="text-default-400 text-sm font-medium tracking-tighter">{tab.statLabel}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 md:mt-12.5">
          <p className="text-default-800 mb-2.5 text-sm font-medium">Compatible con tu stack actual</p>
          <div className="flex flex-wrap justify-center gap-2.5 md:gap-6.5">
            {hashtagsData.map((tag, idx) => (
              <span key={idx} className="text-default-900 text-sm font-medium transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Work
